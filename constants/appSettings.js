import { Platform } from 'react-native';
import { LOG_LEVEL as REVENUE_CAT_LOG_LEVEL } from 'react-native-purchases';
import { LogLevel as ONESIGNAL_LOG_LEVEL } from 'react-native-onesignal';
import localSettings from './appSettings.local.json';

export const appSettings = {
  VERSION_NUMBER: Platform.OS === 'ios' && !Platform.constants?.isMacCatalyst ? '2.10.1' : '2.10',
  BUILD_NUMBER: Platform.select({
    android: 21001,
    ios: Platform.constants?.isMacCatalyst ? 48 : 4,
    default: 4,
  }),
  SENTRY_ENABLED: true,
  SENTRY_DSN_URL: localSettings.SENTRY_DSN_URL,
  REVENUE_CAT_APPLE_API_KEY: localSettings.REVENUE_CAT_APPLE_API_KEY,
  REVENUE_CAT_GOOGLE_API_KEY: localSettings.REVENUE_CAT_GOOGLE_API_KEY,
  REVENUE_CAT_LOG_LEVEL: REVENUE_CAT_LOG_LEVEL.WARN,
  ONESIGNAL_APP_ID: localSettings.ONESIGNAL_APP_ID,
  ONESIGNAL_LOG_LEVEL: ONESIGNAL_LOG_LEVEL.Warn,
};
