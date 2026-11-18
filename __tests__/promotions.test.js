jest.mock('react-native', () => ({ Linking: { openURL: jest.fn() } }));
jest.mock('../helpers/analytics', () => ({ logEvent: jest.fn(async () => {}) }));
jest.mock('../helpers/storage', () => ({
  getPromotionLaunchCount: jest.fn(async () => 0),
  savePromotionLaunchCount: jest.fn(async () => {}),
  getIsPromotionRetired: jest.fn(async () => false),
  retirePromotion: jest.fn(async () => {}),
}));

let promotions;
let storage;
let analytics;
let Linking;
const app = { id: 'hoyst', website: 'https://hoyst.app/' };

beforeEach(() => {
  jest.resetModules();
  promotions = require('../helpers/promotions');
  storage = require('../helpers/storage');
  analytics = require('../helpers/analytics');
  Linking = require('react-native').Linking;
});

test('first launch stays suppressed and overlapping initialization or Home remounts do not count again', async () => {
  const [first, second, eligible] = await Promise.all([
    promotions.initializePromotionSession(),
    promotions.initializePromotionSession(),
    promotions.isHomePromotionEligible(app.id),
  ]);
  expect([first, second, eligible]).toEqual([1, 1, false]);
  expect(await promotions.isHomePromotionEligible(app.id)).toBe(false);
  expect(storage.savePromotionLaunchCount).toHaveBeenCalledTimes(1);
  expect(storage.savePromotionLaunchCount).toHaveBeenCalledWith(1);
});

test('second launch is eligible, and a later retirement is re-read when returning to Home', async () => {
  storage.getPromotionLaunchCount.mockResolvedValue(1);
  expect(await promotions.isHomePromotionEligible(app.id)).toBe(true);
  storage.getIsPromotionRetired.mockResolvedValue(true);
  expect(await promotions.isHomePromotionEligible(app.id)).toBe(false);
  expect(storage.savePromotionLaunchCount).toHaveBeenCalledWith(2);
});

test('storage failure suppresses Home without rejecting app startup', async () => {
  const log = jest.spyOn(console, 'error').mockImplementation(() => {});
  storage.savePromotionLaunchCount.mockRejectedValue(new Error('Disk unavailable'));
  expect(await promotions.initializePromotionSession()).toBe(0);
  expect(await promotions.isHomePromotionEligible(app.id)).toBe(false);
  log.mockRestore();
});

test.each(['home', 'settings'])('website opening carries %s attribution and retires only after opening', async placement => {
  let finishOpen;
  Linking.openURL.mockImplementation(() => new Promise(resolve => { finishOpen = resolve; }));
  const opening = promotions.openPromotedApp(app, placement);
  await Promise.resolve();
  expect(storage.retirePromotion).not.toHaveBeenCalled();
  expect(Linking.openURL).toHaveBeenCalledWith(`https://hoyst.app/?utm_source=snippeta&utm_medium=in_app&utm_campaign=more_from_us&utm_content=${placement}`);
  finishOpen();
  await opening;
  expect(storage.retirePromotion).toHaveBeenCalledWith('hoyst');
  expect(analytics.logEvent).toHaveBeenCalledWith('app_promotion_tapped', { app_id: 'hoyst', placement });
});

test('failed website opening remains retryable and does not retire the promotion', async () => {
  Linking.openURL.mockRejectedValueOnce(new Error('No browser'));
  await expect(promotions.openPromotedApp(app, 'home')).rejects.toThrow('No browser');
  expect(storage.retirePromotion).not.toHaveBeenCalled();
  Linking.openURL.mockResolvedValueOnce(undefined);
  await promotions.openPromotedApp(app, 'home');
  expect(storage.retirePromotion).toHaveBeenCalledWith('hoyst');
});

test('successful website opening suppresses Home for this session even if persistence fails', async () => {
  const log = jest.spyOn(console, 'error').mockImplementation(() => {});
  storage.getPromotionLaunchCount.mockResolvedValue(1);
  storage.retirePromotion.mockRejectedValueOnce(new Error('Disk unavailable'));
  await expect(promotions.openPromotedApp(app, 'settings')).resolves.toBeUndefined();
  expect(await promotions.isHomePromotionEligible(app.id)).toBe(false);
  log.mockRestore();
});

test('dismissal saves before logging, and failed persistence remains retryable', async () => {
  storage.retirePromotion.mockRejectedValueOnce(new Error('Disk unavailable'));
  await expect(promotions.dismissPromotedApp(app)).rejects.toThrow('Disk unavailable');
  expect(analytics.logEvent).not.toHaveBeenCalled();
  await promotions.dismissPromotedApp(app);
  expect(analytics.logEvent).toHaveBeenCalledWith('app_promotion_dismissed', { app_id: 'hoyst', placement: 'home' });
});

test('impressions are deduplicated per app and placement for a session', () => {
  promotions.recordPromotionImpression('hoyst', 'home');
  promotions.recordPromotionImpression('hoyst', 'home');
  promotions.recordPromotionImpression('hoyst', 'settings');
  expect(analytics.logEvent.mock.calls.map(call => call[0])).toEqual(['app_promotion_viewed', 'app_promotion_viewed']);
});

test.each([
  [900, 180, false], // Mounted footer below the viewport.
  [750, 180, false], // Only a sliver is visible.
  [700, 180, true], // Half the card is visible.
  [200, 180, true],
  [-180, 180, false],
  [200, 0, false],
])('card at y=%i, height=%i has visible impression eligibility %s', (y, height, expected) => {
  expect(promotions.isPromotionVisible({ x: 20, y, width: 350, height }, { x: 0, y: 160, width: 390, height: 630 })).toBe(expected);
});
