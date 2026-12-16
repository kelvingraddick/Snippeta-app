import { Platform } from 'react-native';
import { LOG_LEVEL as REVENUE_CAT_LOG_LEVEL } from 'react-native-purchases';
import { LogLevel as ONESIGNAL_LOG_LEVEL } from 'react-native-onesignal';
export const appSettings = {
  VERSION_NUMBER: '2.10',
  BUILD_NUMBER: Platform.constants?.isMacCatalyst ? 47 : 3,
  SENTRY_ENABLED: true,
  SENTRY_DSN_URL: '{{SENTRY_DSN_URL}}',
  SENTRY_AUTH_TOKEN: '{{SENTRY_AUTH_TOKEN}}',
  REVENUE_CAT_APPLE_API_KEY: '{{REVENUE_CAT_APPLE_API_KEY}}',
  REVENUE_CAT_GOOGLE_API_KEY: '{{REVENUE_CAT_GOOGLE_API_KEY}}',
  REVENUE_CAT_LOG_LEVEL: REVENUE_CAT_LOG_LEVEL.WARN,
  ONESIGNAL_APP_ID: '{{ONESIGNAL_APP_ID}}',
  ONESIGNAL_LOG_LEVEL: ONESIGNAL_LOG_LEVEL.Warn,
};
