import React from 'react';
import renderer, { act } from 'react-test-renderer';
import { AppState, Pressable } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import PromotedAppCard from '../components/PromotedAppCard';
import { dismissPromotedApp, isHomePromotionEligible, openPromotedApp, recordPromotionImpression } from '../helpers/promotions';
import banner from '../helpers/banner';

jest.mock('@react-navigation/native', () => ({ useIsFocused: jest.fn(() => true) }));
jest.mock('react-i18next', () => ({ useTranslation: () => ({ t: (key, values) => `${key}${values?.app ? ` ${values.app}` : ''}` }) }));
jest.mock('../helpers/promotions', () => ({
  dismissPromotedApp: jest.fn(async () => {}),
  isHomePromotionEligible: jest.fn(async () => true),
  openPromotedApp: jest.fn(async () => {}),
  recordPromotionImpression: jest.fn(),
  isPromotionVisible: jest.requireActual('../helpers/promotions').isPromotionVisible,
}));
jest.mock('../helpers/storage', () => ({}));
jest.mock('../helpers/analytics', () => ({}));
jest.mock('../helpers/banner', () => ({ showErrorMessage: jest.fn() }));

const app = { id: 'hoyst', name: 'Hoyst', icon: 1, website: 'https://hoyst.app/' };
const themer = { getColor: () => '#222222' };
const listRef = { current: { getScrollResponder: () => ({ getNativeScrollRef: () => ({ measureInWindow: callback => callback(0, 160, 390, 630) }) }) } };
let screen;
let cardY;
let cardRef;

const renderCard = placement => renderer.create(
  <PromotedAppCard ref={cardRef} app={app} placement={placement} themer={themer} listRef={listRef} />,
  { createNodeMock: () => ({ measureInWindow: callback => callback(20, cardY, 350, 180) }) },
);
const links = () => screen.root.findAllByType(Pressable).filter(node => node.props.accessibilityRole === 'link');
const dismissButtons = () => screen.root.findAllByType(Pressable).filter(node => node.props.accessibilityRole === 'button');
const press = node => node.props.onPress();

beforeEach(() => {
  jest.clearAllMocks();
  useIsFocused.mockReturnValue(true);
  isHomePromotionEligible.mockResolvedValue(true);
  AppState.currentState = 'active';
  cardY = 900;
  cardRef = React.createRef();
});
afterEach(() => { if (screen) { act(() => screen.unmount()); screen = undefined; } });

test('Home suppresses an ineligible promotion while Settings always keeps its link', async () => {
  isHomePromotionEligible.mockResolvedValue(false);
  await act(async () => { screen = renderCard('home'); });
  expect(screen.toJSON()).toBeNull();
  act(() => screen.unmount());
  await act(async () => { screen = renderCard('settings'); });
  expect(links()).toHaveLength(1);
  expect(dismissButtons()).toHaveLength(0);
});

test('Home exposes a labeled close action, and dismissal hides the card', async () => {
  await act(async () => { screen = renderCard('home'); });
  expect(dismissButtons()[0].props.accessibilityLabel).toBe('promotions.dismiss Hoyst');
  await act(async () => { await press(dismissButtons()[0]); });
  expect(dismissPromotedApp).toHaveBeenCalledWith(app);
  expect(screen.toJSON()).toBeNull();
});

test.each(['home', 'settings'])('a failed open stays retryable in %s; successful open retires only Home', async placement => {
  openPromotedApp.mockRejectedValueOnce(new Error('Offline'));
  await act(async () => { screen = renderCard(placement); });
  await act(async () => { await press(links()[0]); });
  expect(banner.showErrorMessage).toHaveBeenCalledWith('promotions.openFailed');
  expect(links()).toHaveLength(1);
  await act(async () => { await press(links()[0]); });
  expect(openPromotedApp).toHaveBeenLastCalledWith(app, placement);
  expect(links()).toHaveLength(placement === 'home' ? 0 : 1);
});

test('failed dismissal retains the card and reports a retryable error', async () => {
  dismissPromotedApp.mockRejectedValueOnce(new Error('Disk unavailable'));
  await act(async () => { screen = renderCard('home'); });
  await act(async () => { await press(dismissButtons()[0]); });
  expect(links()).toHaveLength(1);
  expect(banner.showErrorMessage).toHaveBeenCalledWith('promotions.dismissFailed');
});

test('repeated taps cannot open multiple browser windows or dismiss during an open', async () => {
  let finishOpen;
  openPromotedApp.mockImplementationOnce(() => new Promise(resolve => { finishOpen = resolve; }));
  await act(async () => { screen = renderCard('home'); });
  const link = links()[0];
  const close = dismissButtons()[0];
  let opening;
  act(() => {
    opening = press(link);
    press(link);
    press(close);
  });
  expect(openPromotedApp).toHaveBeenCalledTimes(1);
  expect(dismissPromotedApp).not.toHaveBeenCalled();
  expect(links()[0].props.accessibilityState.disabled).toBe(true);
  await act(async () => { finishOpen(); await opening; });
  expect(screen.toJSON()).toBeNull();
});

test('only onscreen, focused, foreground cards record impressions', async () => {
  await act(async () => { screen = renderCard('settings'); });
  screen.root.findByProps({ testID: 'promotion-hoyst-settings' }).instance.measureInWindow = callback => callback(20, cardY, 350, 180);
  act(() => cardRef.current.checkVisibility());
  expect(recordPromotionImpression).not.toHaveBeenCalled();
  cardY = 400;
  AppState.currentState = 'background';
  act(() => cardRef.current.checkVisibility());
  expect(recordPromotionImpression).not.toHaveBeenCalled();
  AppState.currentState = 'active';
  useIsFocused.mockReturnValue(false);
  await act(async () => { screen.update(<PromotedAppCard ref={cardRef} app={app} placement="settings" themer={themer} listRef={listRef} />); });
  act(() => cardRef.current.checkVisibility());
  expect(recordPromotionImpression).not.toHaveBeenCalled();
  useIsFocused.mockReturnValue(true);
  await act(async () => { screen.update(<PromotedAppCard ref={cardRef} app={app} placement="settings" themer={themer} listRef={listRef} />); });
  act(() => cardRef.current.checkVisibility());
  expect(recordPromotionImpression).toHaveBeenCalledWith('hoyst', 'settings');
});

test('an unavailable native scroll ref during mounting cannot crash the promotion', async () => {
  const mountingList = { current: { getScrollResponder: () => ({ getNativeScrollRef: () => null }) } };
  await act(async () => {
    screen = renderer.create(<PromotedAppCard ref={cardRef} app={app} placement="settings" themer={themer} listRef={mountingList} />);
  });
  expect(() => cardRef.current.checkVisibility()).not.toThrow();
  expect(recordPromotionImpression).not.toHaveBeenCalled();
});
