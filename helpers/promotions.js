import { Linking } from 'react-native';
import storage from './storage';
import analytics from './analytics';

let sessionPromise;
const impressions = new Set();
const retiredApps = new Set();

// One count per JS process, even if Home remounts or initialization overlaps.
export const initializePromotionSession = () => {
  if (!sessionPromise) {
    sessionPromise = (async () => {
      const count = Math.min(2, (await storage.getPromotionLaunchCount()) + 1);
      await storage.savePromotionLaunchCount(count);
      return count;
    })().catch(error => {
      console.error('Unable to initialize app promotions:', error);
      return 0;
    });
  }
  return sessionPromise;
};

export const isHomePromotionEligible = async appId => {
  const [count, retired] = await Promise.all([
    initializePromotionSession(),
    storage.getIsPromotionRetired(appId),
  ]);
  return count >= 2 && !retired && !retiredApps.has(appId);
};

export const getPromotionUrl = (app, placement) => `${app.website}?utm_source=snippeta&utm_medium=in_app&utm_campaign=more_from_us&utm_content=${placement}`;

export const openPromotedApp = async (app, placement) => {
  await analytics.logEvent('app_promotion_tapped', { app_id: app.id, placement });
  // Only retire after the OS accepts the URL. A failed open stays retryable.
  await Linking.openURL(getPromotionUrl(app, placement));
  retiredApps.add(app.id);
  try {
    await storage.retirePromotion(app.id);
  } catch (error) {
    console.error('Unable to save app promotion state:', error);
  }
};

export const dismissPromotedApp = async app => {
  await storage.retirePromotion(app.id);
  retiredApps.add(app.id);
  await analytics.logEvent('app_promotion_dismissed', { app_id: app.id, placement: 'home' });
};

export const recordPromotionImpression = (appId, placement) => {
  const key = `${appId}:${placement}`;
  if (!impressions.has(key)) {
    impressions.add(key);
    analytics.logEvent('app_promotion_viewed', { app_id: appId, placement });
  }
};

// SectionList footers may mount offscreen. Count only a substantially visible card.
export const isPromotionVisible = (card, viewport) => {
  if (card.width <= 0 || card.height <= 0) { return false; }
  const width = Math.max(0, Math.min(card.x + card.width, viewport.x + viewport.width) - Math.max(card.x, viewport.x));
  const height = Math.max(0, Math.min(card.y + card.height, viewport.y + viewport.height) - Math.max(card.y, viewport.y));
  return width >= card.width / 2 && height >= card.height / 2;
};
