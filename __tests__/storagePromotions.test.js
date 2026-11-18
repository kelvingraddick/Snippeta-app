jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn() }));

import AsyncStorage from '@react-native-async-storage/async-storage';
import storage from '../helpers/storage';
import { storageKeys } from '../constants/storageKeys';

beforeEach(async () => {
  await AsyncStorage.clear();
  jest.clearAllMocks();
});

test('promotion retirement survives sign-out and feature alert reset without changing snippets', async () => {
  const snippet = JSON.stringify({ id: 'SNIPPET_keep', content: 'Saved snippet' });
  await AsyncStorage.setItem('SNIPPET_keep', snippet);
  await storage.savePromotionLaunchCount(1);
  await storage.retirePromotion('hoyst');
  await storage.saveCredentials('test@example.com', 'test-only');
  await storage.deleteCredentials();
  await storage.saveIsFeatureAlertDismissed('keyboard', true);
  await storage.resetAllFeatureAlerts();

  expect(await storage.getPromotionLaunchCount()).toBe(1);
  expect(await storage.getIsPromotionRetired('hoyst')).toBe(true);
  expect(await storage.getIsPromotionRetired('future-app')).toBe(false);
  expect(await storage.getIsFeatureAlertDismissed('keyboard')).toBe(false);
  expect(await AsyncStorage.getItem('SNIPPET_keep')).toBe(snippet);
});

test.each([null, 'bad', '-1', '1.5'])('invalid or absent promotion count %s starts at zero', async value => {
  if (value !== null) { await AsyncStorage.setItem(storageKeys.PROMOTION_LAUNCH_COUNT, value); }
  expect(await storage.getPromotionLaunchCount()).toBe(0);
});
