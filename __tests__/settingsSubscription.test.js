import React from 'react';
import renderer, { act } from 'react-test-renderer';
import Purchases from 'react-native-purchases';
import RevenueCatUI, { PAYWALL_RESULT } from 'react-native-purchases-ui';
import { ApplicationContext } from '../ApplicationContext';
import banner from '../helpers/banner';
import SettingsScreen from '../screens/SettingsScreen';

jest.mock('react-native-purchases', () => ({
  isConfigured: jest.fn(async () => true),
  getOfferings: jest.fn(),
}));
jest.mock('react-native-purchases-ui', () => ({
  __esModule: true,
  default: { presentPaywallIfNeeded: jest.fn() },
  PAYWALL_RESULT: { ERROR: 'ERROR', PURCHASED: 'PURCHASED', RESTORED: 'RESTORED' },
}));
jest.mock('react-native-fancy-action-sheet', () => ({ useFancyActionSheet: () => ({}) }));
jest.mock('react-native-haptic-feedback', () => ({}));
jest.mock('react-native-safe-area-context', () => ({ SafeAreaView: 'SafeAreaView', useSafeAreaInsets: () => ({ top: 0 }) }));
jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key, values) => values?.price ? `${key} ${values.price}` : key }),
  Trans: 'Trans',
}));
jest.mock('../layout/useScreenLayout', () => () => ({ bottomInset: 0 }));
jest.mock('../helpers/i18n', () => ({ getDeviceLanguage: () => 'en' }));
jest.mock('../helpers/banner', () => ({ showErrorMessage: jest.fn() }));
jest.mock('../helpers/storage', () => ({ getLanguage: jest.fn(async () => null) }));
jest.mock('../helpers/analytics', () => ({ logEvent: jest.fn(async () => {}) }));
jest.mock('../constants/appSettings', () => ({ appSettings: {} }));
jest.mock('../components/ActionButton', () => 'ActionButton');
jest.mock('../components/PromotedAppCard', () => 'PromotedAppCard');
jest.mock('../components/SettingView', () => 'SettingView');
jest.mock('../components/SnippetaCloudView', () => 'SnippetaCloudView');

const app = { themer: { getColor: () => '#222222' } };
let screen;

const renderSettings = async () => {
  await act(async () => {
    screen = renderer.create(
      <ApplicationContext.Provider value={app}>
        <SettingsScreen route={{}} navigation={{}} />
      </ApplicationContext.Provider>
    );
  });
};

const subscriptionButton = () => screen.root.findAllByType('ActionButton')
  .find(button => /^settings:(freeTrial|proThemeUnlocked\.subscribe)/.test(button.props.text));

afterEach(() => {
  act(() => screen?.unmount());
  jest.clearAllMocks();
});

test('a failed price lookup leaves Settings usable and only reports explicit paywall errors', async () => {
  const warning = jest.spyOn(console, 'warn').mockImplementation(() => {});
  const error = jest.spyOn(console, 'error').mockImplementation(() => {});
  Purchases.getOfferings.mockRejectedValueOnce(new Error('Offline')).mockRejectedValueOnce(new Error('Offline'));

  try {
    await renderSettings();
    expect(subscriptionButton().props.text).toBe('settings:proThemeUnlocked.subscribe');
    expect(banner.showErrorMessage).not.toHaveBeenCalled();

    await act(async () => { await subscriptionButton().props.onTapped(); });
    expect(RevenueCatUI.presentPaywallIfNeeded).not.toHaveBeenCalled();
    expect(banner.showErrorMessage).toHaveBeenCalledWith('errors:getPurchaseDataError');
    expect(subscriptionButton().props.disabled).toBe(false);
  } finally {
    warning.mockRestore();
    error.mockRestore();
  }
});

test('the current offering is passed to the paywall and a returned error is translated', async () => {
  const offering = { availablePackages: [{ identifier: '$rc_monthly' }] };
  Purchases.getOfferings.mockResolvedValueOnce({ current: offering }).mockResolvedValueOnce({ current: offering });
  RevenueCatUI.presentPaywallIfNeeded.mockResolvedValueOnce(PAYWALL_RESULT.ERROR);

  await renderSettings();
  await act(async () => { await subscriptionButton().props.onTapped(); });

  expect(RevenueCatUI.presentPaywallIfNeeded).toHaveBeenCalledWith(expect.objectContaining({ offering }));
  expect(banner.showErrorMessage).toHaveBeenCalledWith('errors:getPurchaseDataError');
});

test.each([
  { pricePerMonthString: '€3.49' },
  { pricePerMonthString: null, subscriptionPeriod: 'P1M', priceString: '€3.49' },
])('shows the localized price for the current monthly package', async product => {
  Purchases.getOfferings.mockResolvedValueOnce({
    all: { default: { monthly: { product: { pricePerMonthString: '$1.99' } } } },
    current: { monthly: { product } },
  });

  await renderSettings();
  expect(subscriptionButton().props.text).toBe('settings:freeTrial €3.49');
  expect(banner.showErrorMessage).not.toHaveBeenCalled();
});

test('an offering without a monthly package uses the generic subscription button', async () => {
  Purchases.getOfferings.mockResolvedValueOnce({ current: { monthly: null } });

  await renderSettings();
  expect(subscriptionButton().props.text).toBe('settings:proThemeUnlocked.subscribe');
  expect(banner.showErrorMessage).not.toHaveBeenCalled();
});
