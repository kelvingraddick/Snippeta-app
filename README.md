# Snippeta

Snippeta is a clipboard manager with a powerful custom keyboard that lets you paste snippets directly into any app. The Snippeta keyboard replaces your default keyboard and displays your organized snippets, allowing you to tap any snippet to instantly paste it wherever you're typing. Navigate through groups and nested sub-groups, use dedicated space and delete buttons, and access your snippets without ever leaving the app you're working in. Whether you're drafting emails, coding, or managing notes, Snippeta enhances productivity by putting your text snippets at your fingertips, right when you need them.

## Key Features

- **Custom Keyboard**: Replace your default keyboard with Snippeta to access and paste snippets directly into any app. Simply tap a snippet to paste it instantly.
- **In-App Snippet Access**: Browse and select from your organized snippets without switching apps. Navigate through groups and nested sub-groups right from the keyboard.
- **Dedicated Controls**: Built-in space and delete buttons for seamless text editing without switching keyboards.
- **Quick Access**: Utilize home screen widgets to swiftly copy snippet text without opening the app.
- **Organized Management**: Create groups and nested sub-groups to logically organize your snippets within the app.
- **Customizable Interface**: Choose from various themes to personalize your Snippeta experience.

For more information, visit [Snippeta.com](https://snippeta.com) or download the app from the [App Store](https://apps.apple.com/us/app/snippeta-copy-manage-paste/id1282250868).

---

This is a [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

## Step 1: Complete the React Native environment setup

>**Note**: This React Native project *does not* use [Expo](https://reactnative.dev/docs/environment-setup#start-a-new-react-native-project-with-expo)

1. Follow the instructions at [React Native - "Set Up Your Environment"](https://reactnative.dev/docs/environment-setup)
2. Run the following command to install the Node packages (*dependencies*)
```bash
# using npm
npm ci --legacy-peer-deps

# OR using Yarn
yarn install
```

### Local service configuration

Dependency installation creates the files below from tracked examples when they are missing. `npm run setup:config` also creates missing files and preserves existing values.

| Local file | What to add before building |
| --- | --- |
| `constants/appSettings.local.json` | Sentry DSN, RevenueCat Apple and Google SDK keys, and the OneSignal app ID |
| `ios/GoogleService-Info.plist` | The Firebase Apple configuration for the Snippeta bundle ID. iOS and Mac Catalyst share this file. |
| `android/app/google-services.json` | The Firebase Android configuration for the Snippeta application ID |

Git ignores the local files. Keep another copy in your password manager for new checkouts or machines. Configure Sentry symbol and source map uploads through Sentry CLI credentials or the `SENTRY_AUTH_TOKEN` environment variable. [Sentry CLI configuration](https://cli.sentry.dev/configuration/)

## Step 2: Start the app

Run the following command in the console to start your Android or iOS app:

### For Android

```bash
# using npm
npm run android

# OR using Yarn
yarn android
```

### For iOS

```bash
# using npm
npm run ios
# using npm and specific device
npm run ios --device "iPhone 16 Pro"

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in your Android Emulator or iOS Simulator shortly, provided you have set up your emulator/simulator correctly.

This is one way to run your app — you can also run it directly from within Android Studio and Xcode respectively.

## Step 3: Modifying and debugging the app

Now that you have successfully run the app, you can modify and debug it.

### React Native DevTools

**React Native DevTools** is a debugging experience built on Chrome DevTools that opens directly in your browser.

#### To open:
1. **From Metro Terminal**: Press <kbd>j</kbd> while Metro is running to open DevTools in your browser
2. **From Developer Menu**: Open the Developer Menu (<kbd>Ctrl</kbd> + <kbd>M</kbd> / <kbd>Cmd ⌘</kbd> + <kbd>M</kbd>) and select **"Debug"**

#### Features:
- **Console Panel**: View and filter console messages, evaluate JavaScript expressions, and inspect object properties
- **Sources & Breakpoints**: Access your source files and set breakpoints for step-through debugging
- **Memory Inspection**: Monitor memory usage to identify potential leaks
- **React Components Inspector**: Examine and modify component props and state at runtime
- **React Profiler**: Record performance profiles to analyze component render times

#### Console logging:

> **Note**: To view console logs, use the **Console panel** in React Native DevTools instead.

## Step 4: Publishing your App

### For Android

Keep the Play upload keystore at `android/app/my-upload-key.keystore` and back up the encrypted keystore in private storage. Keep its password separately in a password manager. See the [React Native Android signing guide](https://reactnative.dev/docs/signed-apk-android).

1. Bump the version and build number in `android/app/build.gradle`.
2. On the Mac with the Snippeta upload password in Keychain, build the signed bundle from the repository root.

   ```sh
   (
     upload_password=$(security find-generic-password -a "$USER" -s 'Snippeta Google Play upload keystore' -w) || exit 1
     export ORG_GRADLE_PROJECT_SNIPPETA_UPLOAD_STORE_PASSWORD="$upload_password"
     cd android && ./gradlew :app:bundleRelease
   )
   ```

   Release machines can also provide `SNIPPETA_UPLOAD_STORE_PASSWORD` through local Gradle properties. Set `SNIPPETA_UPLOAD_KEY_PASSWORD` separately if the keystore uses a different key password.

3. Upload `android/app/build/outputs/bundle/release/app-release.aab` to the intended Google Play track.

### For iOS

1. Open iOS project in Xcode
2. Bump the version and/or build number under the General settings on the main app target
3. In the menu, go to "Product", then "Archive"
4. Once built successfully, the new version will show in the Organizer; select it
5. Click "Distribute App" and follow the wizard
6. The app will be uploaded to App Store Connect, where it can be used as a release or beta test build

### For macOS (Mac Catalyst)

Install the locked dependencies with `npm ci --legacy-peer-deps` and `cd ios && pod install`. Apply your local release configuration, then open `Snippeta.xcworkspace` from `main`. Select the **Snippeta** scheme and **Any Mac (Mac Catalyst)**, choose **Product > Archive**, and use the macOS distribution workflow in Organizer.

The app and widget use the shared marketing version and the macOS-specific `CURRENT_PROJECT_VERSION[sdk=macosx*]` in the Xcode project. Keep `appSettings.BUILD_NUMBER` in sync with that value for Catalyst.

## Congratulations! 🎉

You've successfully run, modified, and published this React Native app. 🎊

### Now what?

- If you're curious to learn more about React Native, check out the [Introduction to React Native](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you can't get this to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how to set up your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [React Native DevTools](https://reactnative.dev/docs/react-native-devtools) - comprehensive guide to using React Native DevTools for debugging.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
