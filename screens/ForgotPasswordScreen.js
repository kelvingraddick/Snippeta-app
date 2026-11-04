import useScreenLayout from '../layout/useScreenLayout';
import React, { useContext, useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useTranslation } from 'react-i18next';
import { ApplicationContext } from '../ApplicationContext';
import banner from '../helpers/banner';
import ActionButton from '../components/ActionButton';
import api from '../helpers/api';
import analytics from '../helpers/analytics';
const ForgotPasswordScreen = ({ navigation }) => {
  const { t } = useTranslation(['common', 'auth', 'errors']);
  const { themer } = useContext(ApplicationContext);

  const safeAreaInsets = useSafeAreaInsets();
  const screenLayout = useScreenLayout();

  const [isLoading, setIsLoading] = useState(false);
  const [emailOrPhone, setEmailOrPhone] = useState();

  const onBackTapped = async () => {
    navigation.goBack();
  };

  const onSendPasswordResetEmailTapped = async () => {
    try {
      setIsLoading(true);
      const response = await api.sendPasswordResetEmail(emailOrPhone);
      if (!response?.ok) { throw new Error(`HTTP error with status ${response?.status}`); }
      let responseJson = await response.json();
      if (responseJson && responseJson.success) {
        analytics.logEvent('password_reset_email_sent');
        console.log(`ForgotPasswordScreen.js -> onSubmitTapped: Password reset email sent. Going back to Login screen..`);
        navigation.goBack();
        banner.showSuccessMessage(t('auth:forgotPassword.emailSent'));
      } else {
        console.log(responseJson);
        banner.showErrorMessage(responseJson?.error_code ? t('auth:forgotPassword.failed', { error: t(`errors:errorCodes.${responseJson.error_code}`) }) : t('auth:forgotPassword.failedUnknown'));
      }
      setIsLoading(false);
    } catch(error) {
      console.error('ForgotPasswordScreen.js -> onSubmitTapped: Password reset request failed with error: ' + error.message);
      banner.showErrorMessage(t('auth:forgotPassword.failedError', { error: error.message }));
      setIsLoading(false);
    }
  };

  const onEmailOrPhoneChangeText = async (text) => {
    setEmailOrPhone(text);
  };

  return (
    <SafeAreaView edges={screenLayout.fullWidth ? [] : ['left', 'right', 'bottom']} style={[styles.container, { backgroundColor: themer.getColor('background1') }]}>
      <View style={[styles.headerView, { backgroundColor: themer.getColor('screenHeader1.background'), paddingTop: safeAreaInsets.top + 17.5 }, screenLayout.headerInsets ]}>
        <View style={styles.titleView}>
          <Pressable onPress={onBackTapped} hitSlop={20}>
            <Image source={require('../assets/images/back-arrow.png')} style={styles.backIcon} tintColor={themer.getColor('screenHeader1.foreground')} />
          </Pressable>
          <Text style={[styles.title, { color: themer.getColor('screenHeader1.foreground') }]}>{t('auth:forgotPassword.title')}</Text>
          <View style={styles.placeholderIcon} />
        </View>
      </View>
      <KeyboardAwareScrollView contentContainerStyle={[styles.formView, screenLayout.fullWidth && { paddingBottom: 20 + screenLayout.bottomInset }]} keyboardShouldPersistTaps="handled">
        <View style={styles.inputsView}>
          <View style={[styles.inputView, { backgroundColor: themer.getColor('textInput1.background') }]}>
            <TextInput style={[styles.input, { color: themer.getColor('textInput1.foreground') }]} placeholder={t('common:placeholders.emailOrPhone')} placeholderTextColor={themer.getPlaceholderTextColor('textInput1.foreground')} maxLength={50} keyboardType='email-address' textContentType='username' autoCapitalize='none' onChangeText={onEmailOrPhoneChangeText} />
          </View>
        </View>
        <ActionButton iconImageSource={require('../assets/images/gear-gray.png')} text={t('common:buttons.sendPasswordResetEmail')} foregroundColor={themer.getColor('button2.foreground')} backgroundColor={themer.getColor('button2.background')} disabled={isLoading} onTapped={() => onSendPasswordResetEmailTapped()} />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerView: {
    paddingHorizontal: 20,
  },
  titleView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },
  title: {
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 10,
    fontSize: 20,
    fontWeight: 'bold',
  },
  backIcon: {
    height: 25,
    width: 25,
    marginTop: 2,
  },
  placeholderIcon: {
    height: 25,
    width: 25,
    marginTop: 2,
  },
  formView: {
    flexGrow: 1,
    padding: 20,
  },
  inputsView: {
    marginBottom: 10,
  },
  inputView: {
    paddingHorizontal: 20,
    paddingVertical: Platform.OS === 'ios' ? 20 : 10,
    borderRadius: 30,
    marginBottom: 10,
  },
  input: {
    fontSize: 17,
    fontWeight: 'bold',
  },
});

export default ForgotPasswordScreen;