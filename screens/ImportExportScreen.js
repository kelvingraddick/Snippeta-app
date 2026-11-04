import useScreenLayout from '../layout/useScreenLayout';
import React, { useContext, useState } from 'react';
import { ActivityIndicator, Image, Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFancyActionSheet } from 'react-native-fancy-action-sheet';
import { useTranslation } from 'react-i18next';
import { ApplicationContext } from '../ApplicationContext';
import SettingView from '../components/SettingView';
import analytics from '../helpers/analytics';
import api from '../helpers/api';
import banner from '../helpers/banner';
import libraryBackup, { LibraryTransferError } from '../helpers/libraryBackup';
import storage from '../helpers/storage';
import style from '../helpers/style';

const LOCAL = 'on-device';
const CLOUD = 'cloud';

const ImportExportScreen = ({ route, navigation }) => {
  const { t } = useTranslation(['settings']);
  const callbacks = route.params?.callbacks || [];
  const { themer, user, onSnippetChanged } = useContext(ApplicationContext);
  const safeAreaInsets = useSafeAreaInsets();
  const screenLayout = useScreenLayout();
  const { showFancyActionSheet } = useFancyActionSheet();
  const [isLoading, setIsLoading] = useState(false);

  const sourceLabel = source => source === CLOUD ? t('settings:importExport.sources.cloud') : t('settings:importExport.sources.onDevice');

  const showChoice = ({ title, message, options, destructiveOptionId }) => new Promise(resolve => {
    showFancyActionSheet({
      title,
      message,
      ...style.getFancyActionSheetStyles(themer),
      options,
      destructiveOptionId,
      onOptionPress: option => resolve(option?.id || null),
    });
  });

  const requireCloudUser = () => {
    if (user) return true;
    banner.showErrorMessage(t('settings:importExport.messages.loginRequired'));
    navigation.navigate('Login');
    return false;
  };

  const getLocalLibrary = async () => libraryBackup.createLibrary(LOCAL, await storage.getAllSnippets());

  const getCloudLibrary = async () => {
    if (!requireCloudUser()) throw new LibraryTransferError('CANCELED');
    const response = await api.exportLibrary(await storage.getAuthorizationToken());
    let responseJson;
    try { responseJson = await response.json(); }
    catch (error) { throw new LibraryTransferError('CLOUD_RESPONSE_INVALID'); }
    if (!response?.ok || responseJson?.success === false) {
      if (response?.status === 401 || responseJson?.error_code === 5) throw new LibraryTransferError('AUTHENTICATION_FAILED');
      throw new LibraryTransferError(responseJson?.error_reason || 'CLOUD_EXPORT_FAILED');
    }
    return libraryBackup.validateLibrary(responseJson.library || responseJson);
  };

  const getLibrary = async source => source === CLOUD ? await getCloudLibrary() : await getLocalLibrary();

  const chooseDestination = async () => {
    const options = [
      { id: LOCAL, name: sourceLabel(LOCAL) },
      { id: CLOUD, name: `${sourceLabel(CLOUD)}${user ? '' : t('settings:importExport.actions.loginSuffix')}` },
    ];
    return await showChoice({
      title: t('settings:importExport.sheets.destinationTitle'),
      message: t('settings:importExport.sheets.destinationMessage'),
      options,
    });
  };

  const chooseMode = async (library, destination, destinationLibrary) => {
    const sourceSummary = libraryBackup.getLibrarySummary(library);
    const destinationSummary = libraryBackup.getLibrarySummary(destinationLibrary);
    return await showChoice({
      title: t('settings:importExport.sheets.modeTitle'),
      message: t('settings:importExport.sheets.modeMessage', {
        source: sourceLabel(library.source),
        destination: sourceLabel(destination),
        snippetCount: sourceSummary.snippetCount,
        groupCount: sourceSummary.groupCount,
        existingSnippetCount: destinationSummary.snippetCount,
        existingGroupCount: destinationSummary.groupCount,
      }),
      options: [
        { id: 'merge', name: t('settings:importExport.actions.merge') },
        { id: 'replace', name: t('settings:importExport.actions.replace') },
      ],
    });
  };

  const confirmReplace = async (library, destinationLibrary, destination) => {
    const sourceSummary = libraryBackup.getLibrarySummary(library);
    const destinationSummary = libraryBackup.getLibrarySummary(destinationLibrary);
    const choice = await showChoice({
      title: t('settings:importExport.sheets.replaceTitle', {
        destination: sourceLabel(destination),
      }),
      message: t('settings:importExport.sheets.replaceMessage', {
        destination: sourceLabel(destination),
        deleteCount: destinationSummary.snippetCount,
        importCount: sourceSummary.snippetCount,
      }),
      options: [{ id: 'replace', name: t('settings:importExport.actions.confirmReplace') }],
      destructiveOptionId: 'replace',
    });
    return choice === 'replace';
  };

  const importIntoLocal = async (library, mode) => {
    const currentSnippets = await storage.getAllSnippets();
    const importedSnippets = libraryBackup.prepareLocalImport(library, currentSnippets, mode);
    await storage.importSnippets(importedSnippets, mode);
  };

  const importIntoCloud = async (library, mode) => {
    if (!requireCloudUser()) throw new LibraryTransferError('CANCELED');
    const operationId = libraryBackup.createOperationId();
    const authorizationToken = await storage.getAuthorizationToken();
    let lastRequestError;

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const response = await api.importLibrary(operationId, mode, library, authorizationToken);
        let responseJson;
        try { responseJson = await response.json(); }
        catch (error) { throw new LibraryTransferError('CLOUD_RESPONSE_INVALID'); }
        if (!response?.ok || !responseJson?.success) {
          if (response?.status === 401 || responseJson?.error_code === 5) throw new LibraryTransferError('AUTHENTICATION_FAILED');
          throw new LibraryTransferError(responseJson?.error_reason || 'CLOUD_IMPORT_FAILED');
        }
        return responseJson;
      } catch (error) {
        if (error instanceof LibraryTransferError) throw error;
        lastRequestError = error;
      }
    }
    if (lastRequestError?.code === 'TIMEOUT') throw new LibraryTransferError('TIMEOUT');
    throw new LibraryTransferError('CLOUD_UNAVAILABLE');
  };

  const importIntoDestination = async (library, destination) => {
    const destinationLibrary = await getLibrary(destination);
    const mode = await chooseMode(library, destination, destinationLibrary);
    if (!mode) return false;
    if (mode === 'replace' && !(await confirmReplace(library, destinationLibrary, destination))) return false;

    if (destination === CLOUD) await importIntoCloud(library, mode);
    else await importIntoLocal(library, mode);

    await Promise.all(callbacks.map(callback => callback()));
    await onSnippetChanged();
    const summary = libraryBackup.getLibrarySummary(library);
    await analytics.logEvent('library_imported', {
      destination,
      mode,
      snippet_count: summary.snippetCount,
      group_count: summary.groupCount,
    });
    banner.showSuccessMessage(t('settings:importExport.messages.importSuccess', {
      count: summary.snippetCount,
      destination: sourceLabel(destination),
    }));
    return true;
  };

  const exportBackup = async source => {
    const library = await getLibrary(source);
    const fileName = await libraryBackup.saveLibraryFile(library);
    const summary = libraryBackup.getLibrarySummary(library);
    await analytics.logEvent('library_exported', { source, snippet_count: summary.snippetCount, group_count: summary.groupCount });
    banner.showSuccessMessage(t('settings:importExport.messages.exportSuccess'), fileName);
  };

  const importBackup = async () => {
    const library = await libraryBackup.pickLibraryFile();
    const destination = await chooseDestination();
    if (destination) await importIntoDestination(library, destination);
  };

  const copyLibrary = async (source, destination) => {
    const library = await getLibrary(source);
    if (await importIntoDestination(library, destination)) {
      const summary = libraryBackup.getLibrarySummary(library);
      await analytics.logEvent('library_copied', {
        source,
        destination,
        snippet_count: summary.snippetCount,
        group_count: summary.groupCount,
      });
    }
  };

  const errorMessage = error => {
    const errorCode = error?.code || (error?.message === 'The request timed out.' ? 'TIMEOUT' : 'UNKNOWN');
    return t(`settings:importExport.errors.${errorCode}`, { defaultValue: t('settings:importExport.errors.UNKNOWN') });
  };

  const runAction = async action => {
    if (isLoading) return;
    setIsLoading(true);
    try { await action(); }
    catch (error) {
      if (error?.code !== 'CANCELED') {
        console.error('ImportExportScreen: library operation failed:', error?.code || error?.message);
        banner.showErrorMessage(errorMessage(error));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const cloudSuffix = user ? '' : t('settings:importExport.actions.loginSuffix');
  const sections = [
    {
      title: t('settings:importExport.sections.export'),
      data: [
        { label: t('settings:importExport.actions.exportOnDevice'), action: () => runAction(() => exportBackup(LOCAL)) },
        { label: t('settings:importExport.actions.exportCloud', { suffix: cloudSuffix }), action: () => runAction(() => exportBackup(CLOUD)) },
      ],
    },
    {
      title: t('settings:importExport.sections.import'),
      data: [{ label: t('settings:importExport.actions.importBackup'), action: () => runAction(importBackup) }],
    },
    {
      title: t('settings:importExport.sections.copy'),
      data: [
        { label: t('settings:importExport.actions.copyOnDeviceToCloud', { suffix: cloudSuffix }), action: () => runAction(() => copyLibrary(LOCAL, CLOUD)) },
        { label: t('settings:importExport.actions.copyCloudToOnDevice', { suffix: cloudSuffix }), action: () => runAction(() => copyLibrary(CLOUD, LOCAL)) },
      ],
    },
  ];

  return (
    <SafeAreaView edges={screenLayout.fullWidth ? [] : ['left', 'right']} style={[styles.container, { backgroundColor: themer.getColor('background1') }]}>
      <View style={[styles.headerView, { backgroundColor: themer.getColor('screenHeader1.background'), paddingTop: safeAreaInsets.top + 17.5 }]}>
        <View style={styles.titleView}>
          <Pressable onPress={() => navigation.goBack()} hitSlop={20} disabled={isLoading}>
            <Image source={require('../assets/images/back-arrow.png')} style={styles.backIcon} tintColor={themer.getColor('screenHeader1.foreground')} />
          </Pressable>
          <Text style={[styles.title, { color: themer.getColor('screenHeader1.foreground') }]}>{t('settings:importExport.title')}</Text>
          <View style={styles.placeholderIcon} />
        </View>
        <Text style={[styles.description, { color: themer.getColor('screenHeader1.foreground') }]}>{t('settings:importExport.description')}</Text>
      </View>
      <SectionList
        style={styles.list}
        contentContainerStyle={[styles.listContent, { paddingBottom: 20 + screenLayout.bottomInset }]}
        sections={sections}
        keyExtractor={(item, index) => `${item.label}-${index}`}
        stickySectionHeadersEnabled={false}
        ListHeaderComponent={<Text style={[styles.warning, { color: themer.getColor('listHeader1.foreground') }]}>{t('settings:importExport.warning')}</Text>}
        renderSectionHeader={({ section: { title } }) => <Text style={[styles.sectionHeader, { color: themer.getColor('listHeader1.foreground') }]}>{title}</Text>}
        renderItem={({ item, index, section }) => <SettingView label={item.label} onTapped={item.action} isTop={index === 0} isBottom={index === section.data.length - 1} themer={themer} />}
        renderSectionFooter={() => <View style={styles.sectionFooter} />}
        ListFooterComponent={<View style={styles.listFooter} />}
      />
      {isLoading && <View style={styles.loadingView}><ActivityIndicator size='large' color='#ffffff' /></View>}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  headerView: { paddingHorizontal: 20, paddingBottom: 18 },
  titleView: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { flex: 1, textAlign: 'center', marginHorizontal: 10, fontSize: 20, fontWeight: 'bold' },
  backIcon: { height: 25, width: 25, marginTop: 2 },
  placeholderIcon: { height: 25, width: 25, marginTop: 2 },
  description: { fontSize: 15, textAlign: 'center' },
  list: { flex: 1 },
  listContent: { padding: 20 },
  warning: { fontSize: 14, lineHeight: 20, marginBottom: 24, opacity: 0.8 },
  sectionHeader: { fontSize: 17, fontWeight: 'bold', marginBottom: 15 },
  sectionFooter: { height: 20 },
  listFooter: { height: 60 },
  loadingView: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, .5)' },
});

export default ImportExportScreen;
