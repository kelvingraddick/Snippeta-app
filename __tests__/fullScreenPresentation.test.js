import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { Pressable, StyleSheet } from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';
import { ApplicationContext } from '../ApplicationContext';
import SnippetsScreen from '../screens/SnippetsScreen';
import SnippetScreen from '../screens/SnippetScreen';
import useScreenLayout from '../layout/useScreenLayout';
import { useFancyActionSheet } from 'react-native-fancy-action-sheet';

jest.mock('../layout/useScreenLayout', () => jest.fn());
jest.mock('@react-native-clipboard/clipboard', () => ({ setString: jest.fn() }));
jest.mock('react-native-fancy-action-sheet', () => ({ useFancyActionSheet: jest.fn() }));
jest.mock('react-native-haptic-feedback', () => ({ trigger: jest.fn() }));
jest.mock('react-i18next', () => ({ useTranslation: () => ({ t: key => key }) }));
jest.mock('react-native-safe-area-context', () => ({ SafeAreaView: 'SafeAreaView', useSafeAreaInsets: () => ({ top: 0, bottom: 34, left: 0, right: 84 }) }));
jest.mock('react-native-keyboard-aware-scroll-view', () => ({ KeyboardAwareScrollView: 'KeyboardAwareScrollView' }));
jest.mock('react-native-linear-gradient', () => require('react-native').View);
jest.mock('react-native-skeleton-placeholder', () => {
  const Placeholder = 'SkeletonPlaceholder';
  return Object.assign(({ children }) => children, { Item: Placeholder });
});
jest.mock('../helpers/api', () => ({ getSnippets: jest.fn(async () => ({ ok: true, json: async () => ({ child_snippets: [] }) })) }));
jest.mock('../helpers/storage', () => ({ getSnippets: jest.fn(async () => [{ id: 'qa', type: 0, title: 'QA', content: 'Text' }]), getAuthorizationToken: jest.fn() }));
jest.mock('../helpers/banner', () => ({ showSuccessMessage: jest.fn() }));
jest.mock('../helpers/analytics', () => ({ logEvent: jest.fn() }));
jest.mock('../helpers/style', () => ({ getFancyActionSheetStyles: () => ({}) }));
jest.mock('../components/ActionButton', () => 'ActionButton');
jest.mock('../components/SnippetView', () => 'SnippetView');
jest.mock('../components/SnippetaCloudView', () => 'SnippetaCloudView');
jest.mock('../components/FeatureAlertsView', () => 'FeatureAlertsView');
jest.mock('../components/PromotedAppCard', () => 'PromotedAppCard');

const app = { themer: { getColor: () => '#222222', getPlaceholderTextColor: () => '#777777' }, isUserLoading: false };
const full = { fullWidth: true, bottomInset: 34, contentWidth: 951, headerInsets: { paddingLeft: 20, paddingRight: 104 } };
const show = jest.fn();
beforeEach(() => { global.options = {}; useScreenLayout.mockReturnValue(full); useFancyActionSheet.mockReturnValue({ showFancyActionSheet: show }); jest.clearAllMocks(); });
afterEach(() => { delete global.options; });

test('full-width list keeps copy-and-stay, group pushes, and explicit Edit in the original stack', async () => {
  const navigation = { navigate: jest.fn(), push: jest.fn() };
  let screen;
  await act(async () => { screen = renderer.create(<ApplicationContext.Provider value={app}><SnippetsScreen route={{}} navigation={navigation} /></ApplicationContext.Provider>); });
  expect(screen.root.findByType('SafeAreaView').props.edges).toEqual([]);
  const row = screen.root.findAllByType('SnippetView')[0];
  expect(screen.root.findAllByType('PromotedAppCard')).toHaveLength(1);
  const snippet = row.props.snippet;
  act(() => row.props.onSnippetTapped(snippet));
  expect(Clipboard.setString).toHaveBeenLastCalledWith('Text');
  expect(navigation.navigate).not.toHaveBeenCalled();
  expect(navigation.push).not.toHaveBeenCalled();
  act(() => row.props.onSnippetTapped({ ...snippet, type: 1 }));
  expect(navigation.push).toHaveBeenLastCalledWith('Snippets', expect.objectContaining({ parentSnippet: expect.objectContaining({ type: 1 }) }));
  act(() => row.props.onSnippetMenuTapped(snippet));
  await act(async () => show.mock.calls[0][0].onOptionPress({ id: 'Edit' }));
  expect(navigation.navigate).toHaveBeenLastCalledWith('Snippet', expect.objectContaining({ snippet }));
  const actions = screen.root.findAllByType('ActionButton');
  expect(actions[0].props.isLeft).toBe(true);
  expect(actions[1].props.isRight).toBe(true);
  expect(actions[0].props.flexibleLabel).toBeUndefined();
  act(() => screen.unmount());
});

test('group lists do not contain the Home promotion', async () => {
  let screen;
  await act(async () => { screen = renderer.create(<ApplicationContext.Provider value={app}><SnippetsScreen route={{ params: { parentSnippet: { id: 'group', type: 1, source: 0 } } }} navigation={{ navigate: jest.fn(), push: jest.fn() }} /></ApplicationContext.Provider>); });
  expect(screen.root.findAllByType('PromotedAppCard')).toHaveLength(0);
  act(() => screen.unmount());
});

test.each([true, false])('editor is a standalone phone-style screen, full width = %s', fullWidth => {
  useScreenLayout.mockReturnValue({ ...full, fullWidth, headerInsets: fullWidth ? full.headerInsets : undefined });
  const navigation = { goBack: jest.fn() };
  let screen;
  act(() => { screen = renderer.create(<ApplicationContext.Provider value={app}><SnippetScreen route={{ params: { snippet: { id: 'qa', type: 0, title: 'QA', content: 'Text' } } }} navigation={navigation} /></ApplicationContext.Provider>); });
  expect(screen.root.findByType('SafeAreaView').props.edges).toEqual(fullWidth ? [] : ['left', 'right', 'bottom']);
  expect(screen.root.findAllByType(Pressable)).toHaveLength(2); // Original Back and Save only.
  expect(screen.root.findByType('KeyboardAwareScrollView').props.stickyHeaderIndices).toBeUndefined();
  expect(screen.root.findByType('KeyboardAwareScrollView').props.contentContainerStyle).toEqual(fullWidth ? { paddingBottom: 34 } : undefined);
  if (fullWidth) expect(screen.root.findAll(node => node.props.style && StyleSheet.flatten(node.props.style).paddingRight === 104).length).toBeGreaterThan(0);
  act(() => screen.root.findAllByType(Pressable)[0].props.onPress());
  expect(navigation.goBack).toHaveBeenCalledTimes(1);
  act(() => screen.unmount());
});
