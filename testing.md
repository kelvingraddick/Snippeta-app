# **Snippeta - Regression Test Checklist**

## **1. App launch and initialization**
- [ ] App launches without crashes
- [ ] Splash screen displays correctly
- [ ] App initializes i18n and loads correct language
- [ ] Theme/appearance loads from storage
- [ ] App handles no stored credentials
- [ ] No initialization issues with critical 3rd parties (RevenueCat, OneSignal, Sentry, Firebase)
- [ ] Deep link handling on app launch works

## **2. Navigation and screens**

### **2.1 Snippets Screen**
- [ ] Main snippets list displays correctly
- [ ] Navigate into group (shows sub-snippets)
- [ ] Navigate into sub-group
- [ ] Back navigation works
- [ ] Pull-to-refresh works
- [ ] Section visibility toggle (On Device/Cloud) works
- [ ] Empty state displays when no snippets
- [ ] Tutorial snippets display for new users

### **2.2 Search Screen**
- [ ] Search opens from navigation
- [ ] Search filters snippets correctly
- [ ] Search works across groups
- [ ] Search works for cloud snippets
- [ ] Search works for on-device snippets
- [ ] Search results navigate correctly
- [ ] Deep link to search works

### **2.3 Settings Screen**
- [ ] Settings screen opens
- [ ] All settings sections display
- [ ] Settings persist after app restart

### **2.4 User Account Screens**
- [ ] Login screen displays
- [ ] Register screen displays (with subscription)
- [ ] Forgot password screen displays
- [ ] User screen displays when logged in

## **3. Snippet management (core features)**

**Test both ***On Device*** and ***Cloud*** snippets*

### **3.1 Create Snippets**
- [ ] Create single snippet from main screen
- [ ] Create group snippet from main screen
- [ ] Create sub-group within a group
- [ ] Snippet saves with correct title/content
- [ ] Snippet saves with selected color
- [ ] Snippet appears in correct order
- [ ] Snippet appears in correct section
- [ ] Widget updates after snippet creation
- [ ] Keyboard updates after snippet creation

### **3.2 Edit Snippets**
- [ ] Edit single snippet (title, content, color)
- [ ] Edit group snippet (title, color)
- [ ] Edit sub-group snippet
- [ ] Changes persist after app restart
- [ ] Widget updates after edit
- [ ] Keyboard updates after edit

### **3.3 Organize Snippets**
- [ ] Move snippet to top
- [ ] Move snippet up
- [ ] Move snippet down
- [ ] Move snippet to bottom
- [ ] Reordering persists after app restart
- [ ] Reordering works for groups and sub-groups

### **3.4 Copy & Share**
- [ ] Tap snippet copies to clipboard
- [ ] Copy confirmation banner appears
- [ ] Share snippet works
- [ ] Copied text is correct

### **3.5 Delete Snippets**
- [ ] Delete single snippet
- [ ] Delete group snippet (with confirmation)
- [ ] Delete sub-group snippet
- [ ] Deletion removes from list immediately
- [ ] Widget updates after deletion
- [ ] Keyboard updates after deletion
- [ ] Deletion persists after app restart

## **4. Authentication and user account**

### **4.1 Login**
- [ ] Login with email works
- [ ] Login with phone works
- [ ] Login with correct password works
- [ ] Login with incorrect password shows error
- [ ] Login credentials persist (auto-login)
- [ ] Login updates RevenueCat user ID
- [ ] Login updates OneSignal user ID
- [ ] Login updates Sentry user context
- [ ] Login updates analytics user ID

### **4.2 Registration**
- [ ] Register with email works
- [ ] Register with phone works
- [ ] Registration validation works
- [ ] Registration creates account successfully
- [ ] Registration auto-logs in user

### **4.3 Password Reset**
- [ ] Forgot password link works
- [ ] Password reset email sends
- [ ] Error handling for invalid email/phone

### **4.4 Logout**
- [ ] Logout clears credentials
- [ ] Logout clears OneSignal user
- [ ] Logout clears Sentry user
- [ ] Logout resets analytics
- [ ] Logout returns to snippets screen
- [ ] Logout persists (no auto-login)

## **5. Custom keyboard**

### **5.1 Keyboard Setup**
- [ ] Keyboard installation instructions display
- [ ] Keyboard can be enabled in iOS Settings
- [ ] Keyboard can be enabled in Android Settings
- [ ] Keyboard appears when switching to it

### **5.2 Keyboard Functionality**
- [ ] Keyboard displays snippets correctly
- [ ] Tap snippet pastes text
- [ ] Navigate groups/sub-groups in keyboard
- [ ] Space button works
- [ ] Delete button works
- [ ] Keyboard theme matches app theme
- [ ] Keyboard updates when snippets change
- [ ] Keyboard works in different apps (Messages, Notes, etc.)

### **5.3 Keyboard Screen (In-App)**
- [ ] Keyboard screen opens as modal
- [ ] Keyboard screen shows snippets
- [ ] Navigation in keyboard screen works
- [ ] Copy from keyboard screen works

## **6. Widgets**

### **6.1 Widget Setup**
- [ ] Widget installation instructions display
- [ ] Widget can be added to home screen (iOS)
- [ ] Widget can be added to home screen (Android)
- [ ] Widget displays correctly

### **6.2 Widget Functionality**
- [ ] Widget shows snippets
- [ ] Tap snippet in widget copies to clipboard
- [ ] Widget updates when snippets change
- [ ] Widget theme matches app theme
- [ ] Widget works after app restart
- [ ] Widget screen (in-app) displays correctly

## **7. Snippeta Pro subscription**

- [ ] Cloud view (ad) displays when not subscribed
- [ ] Can only create sub-groups if subscribed
- [ ] Can only create account if subscribed
- [ ] Subscription status displays correctly
- [ ] Pro features gated correctly
- [ ] RevenueCat paywall displays
- [ ] Purchase subscription works
- [ ] Restore purchases works
- [ ] Subscription status updates after purchase
- [ ] Entitlements update correctly
- [ ] Snippeta Cloud subscription detection works

## **8. Themes and appearance**

### **8.1 Theme Selection**
- [ ] All themes display in settings
- [ ] Select theme applies immediately
- [ ] Theme persists after app restart
- [ ] Pro themes require subscription
- [ ] Theme preview works (60-second timer)
- [ ] Theme preview auto-reverts

### **8.2 Appearance Mode**
- [ ] System appearance mode works
- [ ] Light appearance mode works
- [ ] Dark appearance mode works
- [ ] Appearance mode persists after app restart
- [ ] Appearance mode syncs with system (when set to System)

## **9. Internationalization (i18n)**

### **9.1 Language Support**
- [ ] English displays correctly
- [ ] German displays correctly
- [ ] Spanish displays correctly
- [ ] French displays correctly
- [ ] Portuguese displays correctly
- [ ] Language change applies immediately
- [ ] Language persists after app restart
- [ ] Device language auto-detection works

## **10. Deep links**

### **10.1 Deep Link Handling**
- [ ] Deep link to snippet (`snippeta://snippets/{id}`) works
- [ ] Deep link to copy (`snippeta://copy/{id}`) works
- [ ] Deep link to search (`snippeta://search`) works
- [ ] Deep link to add (`snippeta://add`) works
- [ ] Deep link from app launch works
- [ ] Deep link while app running works
- [ ] Invalid deep link handled gracefully

## **11. Push notifications**

### **11.1 Notification Handling**
- [ ] Notification permission request works
- [ ] Notification click navigates to snippet
- [ ] Notification click opens settings
- [ ] Notification click opens search
- [ ] Notification click opens add snippet
- [ ] Foreground notification handling works
- [ ] Notification analytics tracked

## **12. Error handling and edge cases**

### **12.1 Network Errors**
- [ ] App handles API errors gracefully
- [ ] Error messages display correctly
- [ ] App works offline (on-device snippets)
- [ ] Sync resumes when network returns

### **12.2 Data Integrity**
- [ ] App handles corrupted storage gracefully
- [ ] App handles missing data gracefully
- [ ] App handles invalid snippet data
- [ ] App handles empty states

### **12.3 Performance**
- [ ] App handles large number of snippets
- [ ] App handles deep nesting of groups
- [ ] App doesn't freeze during operations
- [ ] Memory usage is reasonable

## **13. Analytics and monitoring**

### **13.1 Analytics**
- [ ] Screen views tracked
- [ ] User events tracked
- [ ] User properties set correctly
- [ ] Analytics reset on logout

### **13.2 Error Tracking**
- [ ] Sentry captures errors
- [ ] Sentry captures exceptions
- [ ] User context set in Sentry
- [ ] Error attachments work

## **14. Platform-specific**

### **14.0 iPhone Duo compatibility**
- Build with Xcode 27.1 or later and the iOS 27.1 SDK. Keep the app deployment target at iOS 18.
- After installing JavaScript dependencies, run `pod install` in `ios/`. Postinstall scripts maintain the file-access and animated image patches; the Podfile maintains Xcode compatibility for the locked dependencies. Action-sheet resizing is implemented in the upstream library.
- [ ] On the Duo simulator, open, partially fold, close, and rotate without relaunching. Confirm that lists, headers, loading placeholders, banners, and action menus stay within each edge's safe area.
- [ ] Create and edit an on-device snippet, resize with the keyboard open, then save. Confirm that text, selected color, and navigation state survive.
- [ ] Open Search, Settings, Import/Export, Login, Register, Forgot Password, and the account screen at narrow widths and short heights. Confirm that controls remain reachable by scrolling.
- [ ] Open Keyboard and Widget help, resize the modal while it is open, and scroll to the final instructions.
- [ ] Confirm the full widget image, keyboard demo, and keyboard installation animation fit their preview bounds. Reopen Keyboard help and switch to installation repeatedly while folding and rotating; GIFs must keep their detail and animate rather than becoming a solid tinted rectangle.
- [ ] Keep the eight-action snippet menu open while folding and rotating. On the cover in portrait, verify the full Delete button and its separation from Close. In short landscape layouts, scroll to the final action and confirm Close remains reachable without overlapping the options.
- [ ] Scroll the snippet, search, settings, import/export, and move lists mid-content. Rows should scroll to the bottom display edge without a fixed blank band; final controls should retain scrolling space above the bottom safe area.
- [ ] Enable Snippeta's keyboard and verify paste, space, delete, group navigation, and switching keyboards in another app across poses.
- [ ] Verify cold and warm `snippeta://search` and `snippeta://add` links after the scene lifecycle migration.
- [ ] Repeat a launch/navigation check on a conventional iPhone and iPad.
- [ ] Before claiming full optimization or submitting a release, verify on physical iPhone Duo hardware and capture actual Duo App Store screenshots.

Local validation on October 26, 2026:
- Release simulator build passed with Xcode 27.1 / iOS 27.1 SDK, iOS 18 minimum, all four orientations, and no full-screen opt-out.
- Duo launch, closed/open/partial resizing, draft preservation, local save/copy/search, Settings, keyboard instructions, widget help, and action-menu navigation passed in the first simulator pass.
- Final build cold and warm `/add` and `/search` links reached their correct destinations. Launch and home layout also passed on iPhone 17 Pro / iOS 26.5.
- All 16 data tests passed. The existing app-render Jest test still fails on React Navigation's untransformed ES module; lint retains its eight existing errors with no new errors introduced.
- The Mac locked during final QA. Final-build folding/menu interactions were not repeated; deep-link destinations were confirmed from simulator screenshots behind the existing notifications-disabled prompt. Physical Duo, keyboard extension in a host app, installed home-screen widgets, authenticated flows, and extreme-size scrolling remain unverified. No TestFlight or App Store upload was performed.

Preview regression follow-up on October 27, 2026:
- Clear bundled image intrinsic heights and cap both preview dimensions at 500 points. The widget uses `contain` to preserve the complete image.
- Reset UIKit rendering state when React Native 0.77.3 reuses a tinted image view for a GIF. The guarded postinstall patch prevents solid gray keyboard previews after reopening or folding.
- Release build and focused lint passed with no errors. Widget previews and instruction scrolling rendered correctly; both keyboard GIFs visibly animated after repeated reopen, installation, and cover/inner-display transitions without turning gray.

Bottom-gap follow-up on October 27, 2026:
- Move viewport padding and the bottom safe-area spacing into scroll content for Snippets, Search, Settings, Import/Export, and Move. Preserve horizontal safe areas and existing end-of-list breathing room.
- Release build passed with no new lint errors. Before/after cover screenshots confirmed the fixed bottom band was removed. Main-list bottom controls, Search, Settings, Import/Export, folding, and rotation passed simulator checks. Move was source-checked only.

Action-menu follow-up on October 27, 2026 (superseded by the upstream migration below):
- Patch v2 adds space between the scrolling options and the fixed 44-point Close button, removes redundant footer margin, and uses compact option padding with a 44-point minimum height.
- Release build passed. Fresh installation, migration from patch v1, repeated application, and corrupted-patch rejection checks passed. Simulator QA confirmed all eight actions fit on the portrait cover, Delete remains fully visible, folding/rotation preserve the menu, and short landscape scrolling exposes the final actions while Close remains accessible and dismisses the menu. No destructive actions were tested.

Upstream action-sheet migration on October 27, 2026:
- Merged responsive safe areas, scrolling, orientation support, accessible Close sizing, and public export repair into `kelvingraddick/react-native-fancy-action-sheet` through PRs #1 and #2. Version 2.0.0 requires `react-native-safe-area-context`, which Snippeta already includes.
- Removed the Snippeta action-sheet patch script and its postinstall invocation. Snippeta now depends on the published npm release `^2.0.0`; its lockfile resolves the official registry tarball with the published integrity hash.
- Upstream PR #3 migrated the manual release workflow to npm Trusted Publishing and passed CI. Release workflow [40468698120](https://github.com/kelvingraddick/react-native-fancy-action-sheet/actions/runs/40468698120) published 2.0.0 with signed provenance and created [GitHub release v2.0.0](https://github.com/kelvingraddick/react-native-fancy-action-sheet/releases/tag/v2.0.0). npm marks the repository's `deploy.yml` trusted publisher Valid; the workflow no longer uses an npm token.
- All nine upstream behavioral tests and GitHub CI passed. A clean Git dependency install built the distribution successfully. The final npm registry install changed only the root and action-sheet lock entries, and its compiled JavaScript and Close asset exactly match the tested upstream build. All 16 app data tests passed.
- Release simulator build passed with the upstream package. Duo checks passed for all eight actions, full Delete visibility, spacing above Close, live folding and rotation, landscape scrolling to the final action, repeated reopen, and Edit navigation followed by cancellation. No destructive actions were tested. Android and physical Duo validation remain unverified.

Device validation on October 30, 2026:

- Fresh Release 2.9 (2) built with Xcode 27.1 / iOS 27.1 SDK. The same ad-hoc-signed simulator app was installed on iPhone Duo / iOS 27.1 first and iPhone 18 Pro / iOS 27.0 second. Shared App Group entitlements were verified for the app, keyboard and widget. Initial unsigned simulator setup was superseded by the signed build without source changes.
- App binary SHA-256: `e51d886a74cb4876f3949ff2e1febc8c65c13ec3c299262176f445a6e1fece1f`. JavaScript bundle SHA-256: `d75efaaa001cabf993ed28ccab9fec7f9e5ae5581fe6dbb360c88b7e2a36941e`.
- Installed and locked action-sheet dependency: published npm `react-native-fancy-action-sheet@2.0.0`.
- Automated results: library 9/9 passed; app data 16/16 passed. Full Jest: two suites passed, `App.test.tsx` failed before running because React Navigation's ES module is not transformed (`Unexpected token 'export'`). This matches the previously documented baseline failure. No newly failing executed assertion was found. No baseline build was installed for comparative native-widget crash testing.
- Dedicated Pro test login was verified on both simulators. QA prefix: `QA-20261030-0114`. Credentials and tokens were omitted from saved evidence. Appearance and text size were restored after tests.

| Case | Device | Result | Observation and evidence |
| --- | --- | --- | --- |
| D01 | Duo | PASSED | Signed Release installation and launch preserved existing local snippets, the saved QA fixture, and the test-account sign-in. |
| D02 | Duo | PASSED | Signed Release recheck: edited title/content/color stayed intact through partial/open/rotated/closed layouts with the software keyboard. Short landscape scrolled the editor to keep the caret visible; dismissing keyboard restored Save. Saved the edited QA snippet. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-11-signed-partial-edited-draft.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-12-signed-rotated-editor.png) [Evidence 3](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-13-signed-short-keyboard.png) |
| D03 | Duo | PASSED | Signed-build relaunch retained the saved QA snippet, title, multiline text and emoji. The main list scrolls through the bottom controls without the former fixed blank band. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-06-bottom-scroll.png) |
| D04 | Duo | PASSED | Eight options, full Delete and separated Close fit on the portrait cover and open display. The menu stayed open through unfolding/rotation; swiping from a gap between actions reached all final actions in short cover landscape while Close remained fixed. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-07-menu-cover.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-08-menu-open.png) [Evidence 3](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-09-menu-landscape-final-actions.png) |
| D05 | Duo | PASSED | Tapping the saved QA snippet displayed the copy confirmation banner with the expected multiline Unicode content. Simulator clipboard contents exactly matched the expected text, including Unicode and the line break. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-10-copy-banner.png) |
| D06 | Duo | PASSED | Widget help reopened twice; the complete preview renders at contained size unfolded and all installation steps remain reachable by scrolling on the short cover. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-14-widget-instructions.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-15-widget-full-preview.png) |
| D07 | Duo | PASSED | Keyboard demo and install GIFs rendered complete previews and visibly progressed between frames. Install instructions and System settings are reachable on the short cover. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-16-keyboard-gif-frame-a.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-17-keyboard-install-frame-a.png) [Evidence 3](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-18-keyboard-instructions-short.png) |
| D08 | Duo | PASSED | Warm and cold snippeta://add and snippeta://search opened the correct empty editor/Search screen. Cold launch requires dismissing the existing notifications-disabled alert. Home/background/resume preserved the open route, and relaunch retained QA local data/login. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-19-warm-add.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-21-cold-add.png) |
| P01 | 18 Pro | PASSED | Dedicated test-account sign-in and Pro entitlement confirmed on iPhone 18 Pro. Account screen opens and returns without edits. Login and entitlement persisted after terminating and relaunching the signed Release app. |
| P02 | 18 Pro | PASSED | Created a timestamped local group and two snippets; edited group title and Alpha content/color, reordered Beta above Alpha, moved Alpha to root and back to its group, copied exact multiline Unicode content, and found Alpha using Search. Native text-entry automation required committing a normal key event after accessibility value entry. Local hierarchy, order and edited text survived app relaunch and simulator restart, and were verified in the exported backup. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-01-local-ordering.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-04-search.png) |
| P03 | 18 Pro | PASSED | Native share sheet opened with QA text and dismissed by tapping outside; no sharing destination submitted. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-03-share-sheet.png) |
| P04 | 18 Pro | PASSED | Action selection, Close dismissal and orientation changes worked. Full eight-action menu scrolls to fully visible Delete with fixed reachable Close in short landscape at accessibility-large text. Light and dark layouts render without overlapping controls; long list text truncates as designed. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-07-menu-final-actions-large.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-08-portrait-large-dark.png) |
| P04b | 18 Pro | BLOCKED | At accessibility-large text in portrait, Delete is below the initial viewport. Several CUA drag/scroll attempts did not move the menu, although the same menu scrolled successfully in landscape. Portrait scrolling remains unverified; keep this as an unresolved manual check rather than a confirmed app regression. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-09-portrait-menu-large-final.png) |
| P05 | 18 Pro | PASSED | Cloud group and snippet created on iPhone 18 Pro appeared on Duo after refresh/relaunch. Editing the QA snippet on Duo returned the exact new text and emoji to iPhone 18 Pro after relaunch. Both retained the same Pro test login. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/duo-22-cloud-received.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-11-cloud-round-trip.png) |
| P06 | 18 Pro | PASSED | Enabled Snippeta Keyboard and used it in Safari on a local disposable textarea. Navigated into QA Local, inserted edited multiline Unicode Alpha content, inserted a space and Beta, deleted the final character, navigated back, and switched to the system keyboard. QA data was available without enabling Full Access. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-12-keyboard-insertion.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-13-keyboard-space.png) [Evidence 3](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-14-keyboard-backspace.png) [Evidence 4](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-15-keyboard-switched-back.png) |
| P07 | 18 Pro | PASSED | Exported On Device backup through the native picker to simulator-local storage. Parsed saved JSON: format/version correct, 8 rows including QA hierarchy and exact edited multiline Unicode content. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-16-backup-export.png) |
| P08 | 18 Pro | PASSED | Selected locally placed disposable 3-row QA fixture through normal Files picker; chose On Device and Merge with existing library. Success banner reported 3 imported rows. Existing tutorial/local QA content remained, imported group contains both children, and clipboard exactly matched imported accented/emoji multiline content. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-17-merge-import.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-18-merged-group.png) |
| P09 | 18 Pro | PASSED | Deleted only disposable QA-20261030-0114 Import Beta through its action menu. It disappeared while Import Alpha and the parent group remained. |
| P10 | 18 Pro | PASSED | Added a small Snippet Group widget, selected QA Local, confirmed both QA items display, tapped Alpha to open Snippeta and copy the exact text, then renamed Alpha to QA Updated Alpha and observed the home-screen widget refresh. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-20-widget-qa-group.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-21-widget-open-copy.png) [Evidence 3](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-22-widget-updated.png) |
| F01 | 18 Pro | FAILED | Widget-extension diagnostics on iPhone 18 Pro show repeated EXC_BREAKPOINT/SIGTRAP crashes from force-unwrapping nil configuration in GroupWidgetEntryView and ShortcutWidgetEntryView during initial/system snapshot rendering. Widget rendering sources are unchanged in this worktree. A configured home-screen widget passed display, update and opening checks. Regression status against a baseline build was not established. See sanitized crash index and summary. Initial gallery preview was temporarily blank, but this alone does not prove a persistent gallery failure. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-19-widget-gallery-blank.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/widget-crash-summary.json) [Evidence 3](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/widget-crash-index.json) |
| P11 | 18 Pro | PASSED | Logout succeeded: cloud items and Pro entitlement disappeared while local QA groups remained. User signed back into the same test account; SNIPPETA-CLOUD entitlement, QA Cloud group and the exact Duo-edited Sync text returned. [Evidence 1](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-23-logged-out.png) [Evidence 2](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-24-signed-back-in.png) [Evidence 3](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/pro-25-cloud-after-relogin.png) |

Failure F01, widget extension snapshot rendering:

1. Install and launch the signed Release app on iPhone 18 Pro / iOS 27.0 with the widget extension present. Allow WidgetKit to request initial/background snapshots before assigning a group to a home-screen widget.
2. Inspect `SnippetaWidgetExtension` diagnostic reports. Repeated reports at 02:06, 02:07, 02:42 and 02:45 local time show `EXC_BREAKPOINT` / `SIGTRAP`, with Swift's unexpected-nil failure in `GroupWidgetEntryView.body` and `ShortcutWidgetEntryView.body`.
3. The group view force-unwraps `entry.configuration.snippetGroup` at `ios/SnippetaWidget/GroupWidget.swift:31`; the shortcut view also force-unwraps optional configured groups. Missing configuration is the source-supported explanation for the stack traces, rather than a controlled isolation of the exact WidgetKit request. Rendering source files are unchanged. The crash index also contains earlier Duo reports; their preliminary-build provenance is not used to claim a signed-build Duo regression.
4. Adding a small Snippet Group widget, selecting QA Local, opening an item and observing a title update all passed. The initial gallery preview was temporarily blank; this alone does not establish a persistent gallery defect. Exact on-demand reproduction and comparison with an older build remain unverified. No fix was made during this pass.

Blocked P04b, portrait menu at accessibility-large text:

1. On iPhone 18 Pro, select accessibility-large text, open a local snippet's eight-action menu in portrait.
2. Delete falls below the initial viewport. CUA drag and scroll attempts did not move the portrait menu. The same automation also failed to move an ordinary portrait list, so an app defect cannot be established from those attempts.
3. Rotate to landscape and drag from a gap between actions: Delete becomes fully visible and Close stays accessible. Manual portrait touch-scroll verification remains required.

Comparison and boundaries:

- Duo passed the requested folding, rotation, draft, bottom-spacing, eight-action menu, animated help, lifecycle and deep-link smoke cases. Cloud updates from 18 Pro appeared on Duo and edits returned successfully.
- iPhone 18 Pro passed local management, search/copy/order/move, persistence, sharing cancellation, light/dark and landscape large-text checks, cloud round-trip, the custom keyboard, configured widget display/update/opening, backup export, merge import and disposable QA deletion. Logout and signing back in passed; the Pro entitlement and exact Duo-edited cloud content returned.
- Keyboard host was a local Safari textarea. Full Access was not enabled. A localhost-only fixture server was stopped after use. The import fixture was placed in simulator-local Files storage, then selected through the normal picker; the app's normal Merge flow imported three QA rows. The exported version-1 backup parsed successfully with eight rows and the expected hierarchy and Unicode content.
- Existing local simulator data was retained. Only disposable `QA-20261030-0114 Import Beta` was deleted. QA local/cloud groups, the configured widget, enabled keyboard and simulator-local backup/fixture remain available for inspection.
- One 18 Pro simulator launch stalled while another native build heavily loaded the host. Restarting that simulator without erasing data recovered it; local data, login and sync were rechecked. Device Hub window interference and text-entry/scroll automation limitations were treated as tooling limitations, not app failures.
- Only `testing.md` changed relative to the preserved dirty-worktree file hashes during this pass. No app code, APIs or dependencies were changed. Existing worktree changes were preserved. Purchases, password reset, account deletion, replacement import and physical-device validation were excluded.

Case records and sanitized diagnostics: [results.json](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/results.json), [widget crash summary](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/widget-crash-summary.json), [widget crash index](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/widget-crash-index.json), [full Jest log](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/jest-full.log), [library test log](/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/qa-2026-10-30/library-tests.log).

### **14.1 iOS Specific**
- [ ] iOS keyboard extension works
- [ ] iOS widget extension works
- [ ] iOS appearance modes work
- [ ] iOS safe area handling works
- [ ] iOS haptic feedback works
- [ ] iOS review prompt works (at milestones)

### **14.2 Android Specific**
- [ ] Android keyboard works
- [ ] Android widget works
- [ ] Android back button handling works
- [ ] Android notification handling works

## **15. Integration points**

### **15.1 RevenueCat**
- [ ] RevenueCat initializes
- [ ] RevenueCat login works
- [ ] Entitlements fetch works
- [ ] Package fetching works
- [ ] Purchase flow works

### **15.2 OneSignal**
- [ ] OneSignal initializes
- [ ] OneSignal login works
- [ ] OneSignal logout works
- [ ] User tags update correctly

### **15.3 Firebase Analytics**
- [ ] Firebase initializes
- [ ] Events tracked correctly
- [ ] User properties set correctly

## **16. UI/UX elements**

### **16.1 Visual Elements**
- [ ] All buttons are tappable
- [ ] All text is readable
- [ ] Colors display correctly
- [ ] Icons display correctly
- [ ] Loading states display
- [ ] Skeleton placeholders display

### **16.2 Interactions**
- [ ] Haptic feedback works
- [ ] Action sheets display correctly
- [ ] Flash messages display correctly
- [ ] Banner messages display correctly
- [ ] Pull-to-refresh works
- [ ] Scroll behavior is smooth

## **17. Data persistence**

### **17.1 Storage**
- [ ] Snippets persist after app restart
- [ ] Settings persist after app restart
- [ ] User preferences persist
- [ ] Theme selection persists
- [ ] Language selection persists

### **17.2 Sync**
- [ ] Cloud snippets sync correctly
- [ ] On-device snippets remain local
- [ ] Combined view works correctly
- [ ] Sync handles conflicts gracefully

## **18. Security and privacy**

### **18.1 Credentials**
- [ ] Credentials stored securely
- [ ] Credentials cleared on logout
- [ ] Authorization tokens work

### **18.2 Permissions**
- [ ] Keyboard permission request works
- [ ] Notification permission request works
- [ ] Widget permission request works

---

## **Additional testing notes**

**Test Environment:**
- iOS: Test on multiple iOS versions (latest and one previous)
- Android: Test on multiple Android versions (latest and one previous)
- Devices: Test on phones and tablets (iPad for iOS)

**Test Accounts:**
- New user (no account)
- Free user (logged in, no subscription)
- Pro user (with active subscription)
- Cloud user (Snippeta Cloud account)

**Priority Levels:**
- **P0 (Critical):** Core snippet management, keyboard, authentication
- **P1 (High):** Widgets, cloud sync, subscriptions
- **P2 (Medium):** Themes, i18n, deep links
- **P3 (Low):** Analytics, error tracking, edge cases

**Regression Test Frequency:**
- Before each release
- After major feature changes
- After dependency updates
- Monthly for critical paths


## 2026-11-03: Adaptive Duo and iPad workspace

Implemented the approved workspace in the current worktree. Candidate: Snippeta 2.10 (1), fresh Release simulator build with Xcode 27.1. The final native executable and bundled JavaScript match the build product on all four simulators, verified after in-place installation. Simulator data was preserved. The action-sheet dependency remains published 2.0.0. No dependencies, backend endpoints, or snippet schemas changed. The three preexisting configuration edits match their recorded baseline hashes.

Evidence: `/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/workspace-2026-11-03/`. Open `comparison.html` for approved source concepts beside final native captures, or project-root `design-qa.md` for the visual findings and fixes. `final-install-verification.json` records candidate identity. Screenshots and reports exclude credentials and tokens.

### Automated and build checks

| Case | Result | Evidence / scope |
| --- | --- | --- |
| Release build | Passed | `build-accessibility-final.log`: BUILD SUCCEEDED. Final candidate includes native window-control insets, banner insets, source-qualified row keys, and accessibility labels. |
| Controller, geometry, persistence, navigation, presentation, rows, banners, backup, import | Passed | 52 tests in eight runnable suites. `jest-all-final-52.log`. |
| Full Jest suite | Failed, preexisting | App.test.tsx cannot parse React Navigation ESM, Unexpected token export at App.js:3. Reproduced from isolated unchanged HEAD with the same dependencies. Reproduce with npm test -- --runInBand. Nine suites total, eight pass; no failing runnable assertions. `jest-baseline.log`. |
| Lint | Passed with warnings | 0 errors, 103 warnings in the checked implementation/test files, mostly inline-style and curly rules. `eslint-complete.log`. |
| Whitespace and configuration preservation | Passed | git diff --check; SHA256 comparisons against the three preexisting configuration edits. |
| Source plus ID collisions and clone isolation | Passed | Automated controller and row-key tests keep local/cloud identities distinct and typing separate from list data. |
| All draft-guard choices and failed saves | Passed | Save, Discard, Keep Editing, canceled destination choice, and failed cloud save. Failed saves retain the draft and cancel navigation. Native Keep Editing and explicit saves also exercised. |
| Duplicate submissions | Passed | Automated delayed persistence confirms one in-flight Save cannot create a second record. |
| Stale search responses | Passed | Automated generation gate discards old responses. Native local/cloud results show source labels. |
| Move/order metadata followed by Save | Passed | Automated regression preserves changed parent/order metadata while retaining typed fields. Native Move to group followed by Save retained the new parent in shared persisted data. |

Logs named above are under `/tmp/snippeta-workspace-2026-11-03/`. Xcode also reports the project's existing extension short-version mismatch (1.0 versus app 2.10); project version configuration was not modified in this workspace change.

### Native simulator cases

| Case | Result | Evidence / scope |
| --- | --- | --- |
| Duo iOS 27.1 inner portrait and landscape | Passed | Final candidate: duo-final-portrait.png and duo-landscape-editor.png. Correct split, assigned gradients, selected outline, full editor, native safe areas. Launch starts with Select a snippet, without an automatic copy or selection. |
| Duo launch, background/resume and relaunch | Passed | Workspace activation and local persisted content checked across iterative builds and final cold launch. In-memory draft preservation covers the running session, not termination recovery. |
| Tap copy/select without keyboard | Passed | Row selects and copies while editor stays unfocused. Visible Copy and repeated selected-row tap use the current draft. Clipboard matched exact disposable QA content. |
| Copy unsaved draft | Passed | Copied unsaved draft banner appeared; simulator clipboard matched the changed draft. Groups hide Copy. |
| Duo folding and rotation with software keyboard visible | Passed | Software keyboard was actually shown through Device > Keyboard. Changed cloud text survived Closed, Partially Open, Open, and rotation, then saved. Folding dismissed the software keyboard; draft and editing task were retained. |
| Already-open compact editor promotion | Passed | Cold closed Duo opened legacy Add. Typed QA compact promotion 20261103 and body, then unfolded. Workspace retained both fields and unsaved state. Canceling save-location choice preserved the draft; On device then saved it. |
| Temporary search/settings and focused editing | Passed | Search, Back to list, settings categories, Back to snippet, Hide List and Show List preserved the active editor and list context. Final duo-search.png and duo-settings.png. |
| Hardware commands | Passed | Command-F opened search, Command-N requested creation, Command-S saved QA content. Normal selection/editing shortcuts remained available. |
| Local group and child creation | Passed | QA workspace 20261103, QA child 20261103, and promoted compact snippet persisted. Opening the group shows children left and its own editor right, without Copy. Automated breadcrumb-path and parent/back guards also pass. |
| Cloud create/edit and two-way sync | Passed | QA workspace cloud 20261103 created and edited on Duo; regular iPhone 18 Pro saw it, edited it, and Duo then saw the return edit. Exact clipboard content verified on both devices. Numeric-string API types now render Copy correctly. duo-final-cloud.png. |
| Changed cloud draft before logout | Passed | Logout invoked the draft guard; Keep Editing canceled logout and retained draft/session. Guard registration and cancellation are tested automatically. Actual account switching with changed drafts was not separately repeated natively. |
| Cold/warm Add and Search links | Passed | Exercised during implementation; final compact Add/promotion repeated. Active-workspace routing and guard dispatch covered automatically. |
| Final group and Copy deep-link launches | Blocked, not repeated | Controller guards and active/inactive dispatch pass automatically, but final end-to-end native group/Copy launches were not separately verified. |
| Eight-action menu, expanded Duo | Passed | Portrait and landscape show Delete fully and Close accessible; menu persisted through fold/open/rotation. duo-final-action-menu.png. No action-sheet package patch was introduced. |
| Short folded action-menu scrolling | Blocked | Short viewport and persistent Close observed, but CUA drag/wheel did not establish reaching Delete. Manual touch scrolling is still required; this is an unverified gesture, not a confirmed app defect. |
| Duo dark appearance | Passed | duo-final-dark.png shows editor/list contrast and assigned gradients. Original light system appearance restored. |
| iPad mini iPadOS 27.0 split and larger text | Passed | Final candidate selected-state and Color preset 1 through 6 labels verified in native AX. Accessibility Large collapses to full-width editor; restoring original Large text size restores split/selection. ipad-mini-editor.png and ipad-mini-large-text.png. |
| iPad mini actual narrow window | Passed | Window > Move & Resize > Left tiles to about 372 points, collapses the split, and retains selection. Enter Full Screen restores split. Native window controls previously covered Search; corner-adapted toolbar insets fixed it. ipad-mini-final-narrow.png versus ipad-mini-final-narrow-fixed.png. |
| Narrow-window copy banner | Passed | Native copy banner previously overlapped window controls. iPad geometry insets now keep its full wrapped text clear. ipad-mini-final-banner.png; banner tests pass. |
| iPad Pro 13-inch M5 landscape | Passed | Final candidate: ipad-pro-landscape.png. Sidebar clamps to 360 points; editor fields are centered with a 640-point maximum. |
| Native share anchoring and cancellation | Passed | iPad sharing popover anchored to initiating Options control, then canceled without sending. ipad-share-anchor.png. |
| Accessible controls and pointer clicks | Passed | Native AX exposes selected snippet, separate named Options, Search, Settings, Save, Copy, panel controls, title/content fields, and selected color buttons. Workspace actions have 44-point minimum targets; pointer clicks exercised. Group-navigation labels covered automatically. |
| Full VoiceOver traversal and pointer hover | Blocked | Simulator VoiceOver command was invoked, but visible/spoken traversal could not be established through CUA. Native labels are verified; this is not equivalent to a spoken traversal pass. Pointer clicks passed; hover-specific feedback remains unverified. |
| Regular iPhone 18 Pro iOS 27.0 | Passed | Final candidate retains legacy list in portrait and landscape, legacy row-copy behavior and full-screen editor/settings/search. Cloud edits and persistence verified. Duplicate-heading regression found during implementation was corrected and covered by presentation test. iphone18-portrait.png and iphone18-landscape.png. |
| Keyboard/widget data refresh | Passed | Filtered shared app-group inspection found QA group, child, and cloud data on Duo, and cloud data on iPhone 18 Pro after existing refresh mechanisms ran. Credentials were not printed. This verifies shared data, not a new rendered extension snapshot. |
| Full custom-keyboard host insertion and widget rendering | Blocked, not repeated | Existing extension mechanisms reused. This adaptive pass did not repeat the separate previous host-app insertion/home-screen widget matrix. The earlier widget snapshot failure remains recorded in the 2026-10-30 report; it is not claimed fixed here. |
| Physical devices | Blocked, separate release check | No physical-device validation was performed, as specified in the plan. |

### Comparison and remaining acceptance checks

Duo gains the adaptive workspace on its expanded built-in display and keeps the same task when folded. Both iPads use the same workspace, including narrow-window and Dynamic Type collapse. Regular iPhone 18 Pro continues to use the legacy single-pane path in both orientations. Final source/native visual review passed with no remaining actionable P0/P1/P2 visual finding. A category-selector disclosure indicator is optional P3 polish.

The source implementation and simulator checks above are complete. Full acceptance is still limited by the specifically blocked manual VoiceOver, folded-menu scroll, hover, extension-rendering, final group/Copy deep-link launches, and physical-device cases. No new confirmed failing app case remains in the tested workspace paths. The unrelated App.test.tsx setup failure is separate from runnable test results. Purchases, password-reset emails, account deletion, replacement import, and unrelated deletion were not performed.

Disposable QA records retained: QA workspace 20261103, QA child 20261103, QA compact promotion 20261103 (moved into the QA group), and QA workspace cloud 20261103. The preexisting disposable Duo QA local body was restored to its original Fold test 123 after testing; saved state and exact Copy were verified. No unrelated records were edited. Device Hub was released to the authorized Hoyst chat after native checks.

## 2026-11-03: Workspace refinement, horizontal actions and full-screen utility screens

Implemented the approved refinement on top of the adaptive workspace. Add snippet and New group remain in one joined horizontal row, wrapping their labels in narrow sidebars. Workspace backgrounds and scrolling content extend beneath the home indicator; bottom padding belongs to scroll content, so final rows and editor lines remain reachable. The editor uses Apple's native sidebar.left symbol, with Hide List/Show List labels, expanded state and a 44-point target. Search and Settings use the existing full-screen root routes with the workspace mounted underneath.

Adaptive Search retains source-qualified identities, source headings, 250 ms debounce, stale-response protection, query/scroll state, partial results and retry. Snippet taps copy displayed saved results and stay in Search. Edit and group navigation use Save/Discard/Keep Editing before replacing a changed draft. Settings restores all original sections and full-screen subpages. iPad root-stack headers clear native window controls. Regular iPhones use the original presentation and copy/navigation path.

Candidate: Release 2.10 (1), built with Xcode 27.1 and installed in place on all four simulators. Native executable and bundled JavaScript hashes match the final build on each device. No dependencies, APIs or schemas changed. Existing simulator data and worktree edits were preserved. The three preexisting configuration files still match the hashes recorded at the start of this refinement. Native editing used an unsaved QA draft only; it was explicitly discarded and the original saved text confirmed before completion.

| Case | Result | Evidence / scope |
| --- | --- | --- |
| Fresh Release build and identical installations | Passed | build-final.log: BUILD SUCCEEDED; final-install-verification.json verifies all four native/JS hashes. |
| Runnable automated suites | Passed | 64 tests in 11 suites, including source/ID collisions, horizontal joined controls, internal bottom insets, sidebar semantics, full-screen routing, every draft-guard choice, failed saves, debounce, stale responses and partial-failure retry. jest-final.log. |
| Full Jest run | Failed, preexisting | App.test.tsx fails before assertions on the unchanged React Navigation ESM import, Unexpected token export. Reproduced in isolated unchanged HEAD. No runnable test assertion fails. |
| Lint comparison and whitespace | Passed for changes | Zero new lint errors. Five existing errors remain in SettingsScreen, SnippetsScreen and UserScreen and match isolated HEAD. The touched ActionButton now imports Platform. git diff --check passes. |
| Duo joined actions and native sidebar | Passed | Portrait and landscape keep joined left/right shapes with readable two-line labels; Hide List expands the editor and Show List restores the list and selection. duo-landscape-editor.png, duo-portrait-editor.png, duo-list-hidden.png. |
| Home-indicator coverage and scroll reachability | Passed | White pane backgrounds reach behind the indicator. Native drags reveal the final cloud QA row and QA END 20261103 editor line above it. Save/Copy toolbar stays accessible. duo-list-end.png, duo-editor-end.png, focus-final-bottom.png. |
| Duo rotation, folding and software keyboard | Passed | An unsaved QA draft survived portrait/landscape and Closed, Partially Open, Open transitions with the software keyboard active. Copy matched the complete visible draft, including the long 25-line QA text. Changes discarded afterward; saved Fold test 123 remained intact. duo-portrait-keyboard.png. |
| Full-screen Search copy-and-stay | Passed | Native Duo QA result tap copied exact saved content, remained in Search and retained the original workspace selection on Back. Local/cloud results have source headings. duo-search-fullscreen.png, duo-portrait-search.png. |
| Search Edit and changed drafts | Passed, native and automated | Native Edit offered Save/Discard/Keep Editing; Keep Editing returned to the original dirty editor. Native Discard restored saved content during subsequent selection. Automated route/controller tests cover Save success, every choice, failed Save preservation, group ancestry failure and stale group lookups. |
| Search query and position | Passed | Scrolled qa results to lower cloud entries, left with Back, reopened Search and observed the same query and offset. duo-search-position-before.png and duo-search-position-after.png. |
| Settings and return to draft | Passed | Full-screen Settings opened without a draft prompt, all original sections remained present, footer was reachable and Back restored unsaved editor content. iPad Keyboard subpage Back returned through Settings to the same editor. duo-settings-fullscreen.png, ipad-mini-narrow-keyboard-help.png. |
| Command-F and Search deep links | Passed | Command-F opened the full-screen route with retained query. Warm and cold snippeta://search launches reached full-screen Search. Existing startup notification notice was canceled without changing permissions. |
| iPad mini standard and narrow windows | Passed | Joined controls/native sidebar render at 744 x 1133 pt. Actual left-half app window at about 372 pt collapses to the selected editor. Full-screen Search, Settings and Keyboard help headers clear traffic-light controls, and Back remains usable. Returning to full screen restores the split and selection. ipad-mini-editor.png and ipad-mini-narrow-*.png. |
| iPad mini larger text | Passed | Accessibility Large collapses to readable full-width selected editor; standard Large restores split and selection. Original text size and full-screen window restored. ipad-mini-large-text.png. |
| iPad Pro 13-inch | Passed | Landscape 1376 x 1032 pt keeps joined actions on one line, a clamped sidebar, native sidebar icon and centered editor fields. Full-screen Search and Back preserve selection. ipad-pro-landscape.png. |
| Light/dark | Passed | Clean Duo editor checked and captured in both appearances; original light system appearance restored. duo-portrait-editor.png and duo-dark.png. |
| Regular iPhone 18 Pro | Passed | Portrait and landscape remain single-pane, original joined action row. Row tap copies without opening an editor; Search result copies and stays; Settings and Edit use original full-screen routes/back arrows. Options/Edit/dismissal passed without saved edits. Clipboard contents matched. iphone18-portrait.png, iphone18-landscape.png. |
| Final source/rendered visual comparison | Passed | Full source/current views and focused controls opened together. comparison.html embeds references, final renders, focus crops and responsive states. No new actionable P0/P1/P2 mismatch found in these revised surfaces. See design-qa.md. |

Evidence directory: `/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/workspace-refinement-2026-11-03/`. Current captures, not the preceding candidate's captures, establish this refinement's native pass. Measured regular-iPhone screenshot bounds are 1206 x 2622 px and 2622 x 1206 px, or 402 x 874 pt and 874 x 402 pt at @3; earlier 440 x 956 annotations did not describe these captures.

Remaining release checks: physical devices and full spoken VoiceOver traversal. This UI refinement did not repeat the previous complete cloud account/logout, extension insertion/widget rendering, sharing/picker/purchase, and backup/import matrices. The earlier dated results remain separate evidence; automated account guards and source-qualified draft/data refresh tests passed. Cursor/selection and editor scroll persistence are retained by keeping the same editor mounted and have automated coverage, but no exhaustive native cursor-range matrix is claimed. No credentials or tokens appear in the new captures or reports. No purchase, password-reset, credential change, account deletion or replacement import was performed. Device Hub was released to the authorized Hoyst chat after checks.

## 2026-11-03: Balanced portrait workspace and aligned headers

Follow-up to the user's Duo portrait screenshot. Narrow portrait windows below 800 points now favor a 50/50 split, with the existing 360-point sidebar cap. Duo inner portrait uses 334.5 points per side instead of a 260-point list. iPad mini portrait uses a 360-point list and 384-point editor. Landscape and large-iPad proportions retain the existing policy. Regular iPhones remain in the legacy layout.

Removed the gray divider. Both pane headers now use the taller natural header height and center their own controls vertically; measurement does not use the shared minimum, so heights can shrink after rotation, hiding the list, group navigation or removal of the unsaved indicator. Empty selection has a matching header background. The narrower editor uses an icon-only named Copy control and six 44-point color controls in one row. Wider editors and regular iPhones retain the existing Copy presentation and 50-point color controls. Action labels use explicit spacing in the workspace and remain readable without font shrinking.

| Case | Result | Evidence |
| --- | --- | --- |
| Release build | Passed | build-balanced-final.log, BUILD SUCCEEDED, Xcode 27.1. Local simulator build uses SENTRY_DISABLE_AUTO_UPLOAD=true because the existing Sentry upload token returns 401; no credential or production configuration changed. |
| Automated tests | Passed for runnable suites | 67 tests in 12 suites. Geometry includes balanced portrait, iPad cap, landscape, regular phones and large-text collapse. Header tests cover matching, growth, shrink, natural measurement, minimum touch sizes and legacy presentation. |
| Full Jest run | Failed, same preexisting suite | App.test.tsx fails before assertions at the existing React Navigation ESM import. All 67 runnable assertions pass. jest-balanced.log. |
| Changed helper/component lint and whitespace | Passed for errors | Zero errors in focused lint, existing style warnings retained. git diff --check passes. No dependencies, APIs or schemas changed. |
| Final installation | Passed | Same native executable and JS hashes verified on Duo, iPad mini, iPad Pro 13 and regular iPhone 18 Pro. install-verification.json. |
| Duo portrait, more list content | Passed | Before/after same saved Duo QA local selection and Fold test 123. Welcome to Snippeta! and Getting started titles now fit completely; New group fits one line and Add snippet remains readable on two lines. duo-portrait-before.png / duo-portrait-final.png. |
| Gray divider and consistent header edges | Passed | Divider removed. Pixel sampling of the white-content transition shows before left/right y=760/890, final y=872/872 at @3. header-edges.json and focused crops. |
| Dirty and group headers | Passed | Unsaved indicator grows both headers to the same edge. Removing the one unsaved QA character shrinks both again; clipboard confirms original Fold test 123. Group navigation also aligns both header edges, with Copy correctly absent for groups. duo-unsaved-headers.png, duo-group-headers.png. No data was saved or deleted. |
| Rotation and Hide/Show List | Passed | Clean selection survives rotation and list hiding/restoration. Portrait returns to 50/50; landscape retains the original sidebar proportions and Copy label. duo-landscape-final.png. |
| iPad mini and Accessibility Large | Passed | Near-balanced panes, one-line joined action labels, complete palette, named Copy/Save/sidebar controls. Larger text collapses to the retained full-width editor; original Large size restored and split returns. ipad-mini-final.png, ipad-mini-large-text.png. |
| iPad Pro 13 | Passed | Original 360-point sidebar and centered editor fields retained; header bottoms align without a line between panes. ipad-pro-final.png. |
| Regular iPhone 18 Pro | Passed | Original root list, tap-to-copy behavior, joined actions, full-screen editor/back arrow and 50-point palette. Landscape stays single-pane. Original portrait orientation restored. iphone18-portrait.png, iphone18-editor.png, iphone18-landscape.png. |
| Source/rendered visual comparison | Passed | Same-state before/final full views and focused header crops opened together. First-pass palette wrapping was corrected and recaptured. comparison.html and current design-qa.md. |

Evidence: `/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/workspace-balanced-2026-11-03/`. This was a focused layout follow-up, not a repeat of the prior full account/cloud, extensions, document-picker, import/export, deep-link or physical-device matrices. No credentials/tokens appear in the evidence. Existing simulator data and the three prior configuration edits are preserved. Device Hub was released to the authorized Hoyst chat after native checks.

## 2026-11-03: Single-line workspace action labels

User clarified that Add snippet and New group should stay side by side with single-line labels that shrink to fit. Workspace labels now use one line and native font fitting, with a 75 percent minimum font scale. The regular-iPhone path keeps its existing one-line fitting, 70 percent floor, spacing, joined shapes and behavior. Minimum touch targets and shared header alignment remain unchanged.

- Passed: fresh Release build with local Sentry upload disabled, matching native/JS installations verified on all four simulators.
- Passed: 67 runnable tests across 12 suites. App.test.tsx still fails before assertions on the same preexisting React Navigation ESM import. No failing runnable assertion.
- Passed: ActionButton lint has zero errors with existing style warnings; whitespace check passes.
- Passed, native: Duo portrait shows both complete labels on one line, retaining the 50/50 split and aligned headers. Same saved Duo QA local / Fold test 123 state as before.
- Passed, native: iPad mini portrait shows both complete labels on one line. Regular iPhone 18 Pro retains its original action row and typography.
- Passed, visual: full native before/final images and equal focused crops opened together. No new actionable visual mismatch.

Evidence: `/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/workspace-button-labels-2026-11-03/`. duo-before.png and duo-final.png are 2007 x 2853 px at @3 (669 x 951 pt). focus-before.png and focus-final.png are equal 1004 x 330 px crops at x=0, y=480. ipad-mini.png is 1488 x 2266 px at @2; iphone18.png is 1206 x 2622 px at @3. Logs and install-verification.json are saved alongside them. This small follow-up did not repeat the full device/feature matrix. Simulator data, dependencies and previous configuration edits remain preserved; Device Hub was released after checks.

## 2026-11-03: Sidebar alignment and Duo front-display copy behavior

The sidebar image now aligns to the editor's left content inset while its 44-point touch target remains intact. Copy/Save alignment and regular-iPhone back-arrow styling are unchanged. The retained workspace distinguishes a phone-sized active display using native scene screen geometry, rather than window width. This prevents the closed Duo from splitting even in a wide landscape window and avoids treating a narrow iPad or constrained inner-display window as a phone display.

On the closed Duo, a row tap copies the saved displayed snippet without selecting it, opening the editor, prompting, or replacing a retained draft. Group taps open their children in the full-width list. Explicit Edit continues through the existing draft guard and editor. Reopening the inner display restores the selected draft and the existing workspace behavior.

| Check | Result | Evidence |
| --- | --- | --- |
| Release build | Passed | Xcode 27.1, build.log ends BUILD SUCCEEDED. Local Sentry upload disabled for this simulator build, as in prior passes; credentials/configuration untouched. |
| Tests | Passed for runnable suites | 70 assertions across 12 suites. New coverage includes phone-display geometry in both orientations, retained draft identity during front copy, saved rather than unsaved copying, guarded explicit Edit, group children, and unchanged inner/iPad selection. Existing guard/save-failure tests remain passing. |
| Full Jest baseline | Existing failure | App.test.tsx still stops before assertions at React Navigation's ESM import. No failing runnable assertions; jest.log. |
| Lint / whitespace | Passed for errors | Focused lint has zero errors, existing style warnings remain. git diff --check passes. |
| Installation identity | Passed | Matching Release native executable and JS hashes on Duo, iPad mini and iPhone 18 Pro; install-verification.json. Installed in place, preserving simulator data. |
| Duo inner portrait alignment | Passed | Same saved Duo QA local / Fold test 123 selection before/final. Sidebar glyph moved left by 28.5 native pixels, or 9.5 points; the target remains 44 points. Header edges, palette, buttons, gradients and type otherwise unchanged. duo-before.png / duo-final.png and sidebar-before.png / sidebar-final.png. |
| Warm fold, front landscape and portrait | Passed | Edited disposable QA draft by appending x, folded, returned to list and tapped Getting started. Clipboard matched the saved result and the list stayed visible. Rotated upright and tapped Duo QA local: clipboard was Fold test 123, while reopening showed the retained Fold test 123x draft and Unsaved changes. duo-front-landscape-copy.png, duo-front-portrait-copy.png, duo-draft-restored.png. |
| Front explicit Edit / Keep Editing | Passed | Options > Edit on a different saved row displayed Save/Discard/Keep Editing. Keep Editing restored the original Duo QA local draft. Removed the temporary x without saving and confirmed the unsaved indicator disappeared. Save/Discard/failed-save choices have automated coverage; not repeated natively in this focused pass. |
| Front group navigation | Passed | Organize by creating groups opens its child list without showing the group editor. duo-front-group.png. |
| Cold front launch | Passed | Relaunch while closed uses the existing phone screen. Duo QA local tap copied Fold test 123 and stayed in the list. duo-front-cold-copy.png. Opening the inner display promoted back into the workspace; row selection opened the editor. |
| iPad mini | Passed | Row selects and copies into editor, sidebar glyph aligns left. Native AX reports Hide List with expanded state, Copy and Save separately. Hide/Show List works and preserves the selected editor. ipad-mini.png. |
| Regular iPhone 18 Pro | Passed | Getting started copied its saved content and stayed in the original list. Landscape remains single-pane; portrait restored afterward. iphone18-copy.png, iphone18-landscape.png. |
| Final visual comparison | Passed | Opened full native before/final images together and compared equal focused crops. No remaining visual mismatch for the requested alignment change. |

Evidence: `/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/workspace-front-screen-2026-11-03/`. Duo inner before/final are 2007 x 2853 px at @3 (669 x 951 points). Focus crops are equal 970 x 500 px at x=1020, y=450. Front portrait is 1398 x 2034 px at @3 (466 x 678 points). iPad mini is 1488 x 2266 at @2; regular iPhone is 1206 x 2622 portrait and 2622 x 1206 landscape at @3.

Scope: this focused follow-up did not repeat cloud/account, keyboard/widget extensions, imports, full deep links, Dynamic Type, spoken VoiceOver, iPad window resizing or physical-device validation. No saved QA data was edited or deleted. Previous worktree changes and three configuration-file hashes were preserved. Dependencies, APIs and schemas were unchanged. Device Hub was released to the authorized Hoyst chat after checks.

## 2026-11-03: Full-screen editor on the closed Duo display

The retained workspace now presents a dedicated native-stack WorkspaceEditor screen when its selected editor is shown on the Duo front display. This removes the home wordmark, Search/Settings controls, sidebar toggle and workspace Copy button from the editor. It reuses SnippetScreen with the existing phone back-arrow asset, title, palette, checkmark, field typography and native safe areas. Regular iPhones keep their existing Snippet route. iPads and the Duo inner display keep their existing workspace.

The workspace remains mounted underneath. Both presentations share the controlled draft and editor session. Back returns to the full-width list without discarding the draft; opening a different item still uses the existing guard. Unfolding pops the front-only editor and restores the split workspace. Successful front saves return to the list; failed saves retain the editor and draft. Search/Settings can be pushed above the front editor without replacing it. Command-S also handles the front editor route.

| Check | Result | Evidence / limits |
| --- | --- | --- |
| Release build | Passed | Xcode 27.1, build.log ends BUILD SUCCEEDED. Local simulator Sentry upload disabled as in prior runs; no credential/config changes. |
| Tests | Passed for runnable suites | 75 assertions across 14 suites. Includes actual front stack-route dispatch, hidden parent toolbar, phone back control without sidebar/Copy, safe areas, draft/session preservation, unfolding, successful/failed saves, and native-back action handling. |
| Full Jest baseline | Existing failure | App.test.tsx still fails before assertions at the React Navigation ESM import. No failing runnable assertions; jest.log. |
| Lint and whitespace | Passed for errors | Focused lint has zero errors; style warnings remain. git diff --check passes. |
| Identical installation | Passed | Same Release native and JS hashes verified on Duo, iPad mini and regular iPhone 18 Pro. Installed in place without clearing data; install-verification.json. |
| Reproduce reported issue | Confirmed before fix | Warm active workspace on front display retained the Snippeta/Search/Settings toolbar, sidebar and Copy above the editor. duo-before.png matches the user's Welcome to Snippeta! selection. |
| Closed front portrait | Passed | Separate editor screen has Back, Edit snippet and checkmark, with no home toolbar, sidebar or Copy. Existing full-size phone palette is retained, including wrapping at the front display's narrower safe width. duo-final.png. |
| Explicit Edit and Back | Passed, native | Back returns to the full-width front list and stays there. Options > Edit on Duo QA local opens the standalone editor. No automatic copy/selection on Back. |
| Draft preservation | Passed, native | A temporary unsaved QA draft remained after Back and reopening the inner workspace. Direct fold into the standalone dirty editor and unfold returned to the split editor with the same content and Unsaved changes. duo-draft-restored.png. Temporary changes were discarded through the existing prompt; no saved content changed. |
| Landscape and Search return | Passed, native | Front landscape retains standalone editing with six original palette controls in one row. Command-F opens full-screen Search, and Back restores the standalone Welcome editor. duo-front-landscape.png. |
| iPad mini | Passed, native | Selection still shows the right editor and left list with native Hide List, Copy and Save controls. No front-editor route activated. ipad-mini.png. |
| Regular iPhone 18 Pro | Passed, native | Tap copied Getting started and stayed in its list, verified by clipboard. Options > Edit opens the unchanged regular phone editor/back arrow; Back returns to its list. iphone18-editor.png. No saved edit. |
| Native edge-swipe | Unverified | Two Device Hub drag attempts did not reliably trigger native back navigation and interacted with the active text editor. This is not recorded as a passing gesture test. The existing back button passed and POP/GO_BACK action handling has automated coverage; physical/manual gesture validation remains required. |
| Save success/failure | Passed, automated | Successful standalone save returns to list; failed save keeps the complete draft and screen. No native persistence write was performed in this focused pass. |
| Before/final visual review | Passed for requested scope | Full same-state native before/final views and equal focused header crops opened together, plus the current regular-iPhone reference. Home toolbar is removed and phone editor controls are restored. |

Evidence: `/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/workspace-front-editor-2026-11-03/`. Duo before/final are 1398 x 2034 px at @3 (466 x 678 points), same light appearance, saved Welcome to Snippeta! content and dismissed keyboard. Equal header crops are 1398 x 700 px from x=0, y=0. Regular-iPhone reference is 1206 x 2622 at @3 (402 x 874 points); iPad mini is 1488 x 2266 at @2. Native safe-area geometry differs between the front camera region and regular iPhone status bar. The phone's existing palette size/wrapping was preserved, not shrunk to match the prior workspace.

This follow-up did not repeat the full cloud/account, keyboard/widget extensions, deep-link, import/export, Dynamic Type, iPad window-resizing or spoken VoiceOver matrix. Physical devices, reliable edge-swipe interaction and exhaustive native cursor-range restoration remain release checks. The shared field-session identity has automated coverage, but no exhaustive native cursor claim is made. Previous configuration hashes and worktree edits remain preserved. No dependency, API or schema changes. Device Hub was released after checks, left on the closed Duo's clean full-screen Welcome editor with keyboard capture off.

## 2026-11-03: Full-width section background on closed Duo

Moved the side safe-area protection from the retained workspace's outer frame into the closed-display list's header and scrollable content. The section background now fills the window below the header. Snippet cards, Options buttons, group controls and the home toolbar retain the same camera-safe horizontal clearance. The native camera/status region remains legible after rotation. The standalone editor, Duo inner workspace, iPad layout and regular-iPhone path retain their existing framing.

- Passed, build: Xcode 27.1 Release; same native/JS installation hashes on Duo, iPad mini and regular iPhone 18 Pro. Local simulator Sentry upload disabled as before; configuration credentials untouched.
- Passed, runnable tests: 75 assertions in 14 suites, including front-list background edges, internal horizontal insets, protected toolbar spacing, editor transition and restored inner-display framing. Full Jest retains the existing App.test.tsx React Navigation ESM import failure before assertions.
- Lint: workspace layout/test lint has zero errors. SnippetsScreen.js retains two existing errors, missing useEffect dependencies and undefined options. Both reproduced from HEAD via eslint stdin; current and baseline logs saved. No new lint error introduced. git diff --check passes.
- Passed, native Duo: portrait and landscape backgrounds fill the width. Tap Duo QA local copies Fold test 123 and stays in list. Group navigation retains the full-width background. Options > Edit still opens the standalone phone editor; Back returns to the widened list. No content was saved or deleted.
- Passed, regular iPhone: original root presentation and Getting started tap-to-copy retained, verified through clipboard. iPad framing is covered by existing presentation tests; its native feature matrix was not repeated for this scoped background change.
- Passed, visual: same root list/position/appearance before and final native images inspected together, plus equal right-edge crops. Body sample at x=1260/y=1000 changed from RGB 39/43/52 to 255/255/255. Header sample at x=1260/y=200 remained RGB 37/43/52. This verifies the background fills the former strip while the camera/header region stays dark.

Evidence: `/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/workspace-front-width-2026-11-03/`. duo-before.png / duo-final.png are 1398 x 2034 pixels at @3, or 466 x 678 native points. edge-before.png / edge-final.png are equal 318 x 1400 pixel crops at x=1080/y=400; pixel samples in edge-samples.json. Other captures: duo-landscape.png, duo-group.png, iphone18.png. Logs and install-verification.json are alongside them.

This change extends the section background. It preserves the existing card/text widths and horizontal safe padding to keep interactive content clear of the camera in every orientation. Previous worktree/configuration edits, saved simulator data, dependencies, APIs and schemas remain unchanged. Broader cloud/extensions, imports, themes, physical-device and manual edge-swipe release checks were not repeated. Device Hub was released afterward and left on the closed Duo's root list with capture keyboard off.


## 2026-11-03: Closed-Duo full-width section content

Follow-up to the background-only extension: section headings, collapse controls, cards, Options controls, footer content and loading placeholders now use the full closed-display body width with the original 20-point content margin. The app toolbar and Add/New/group header controls retain camera clearance. The retained workspace passes this presentation explicitly; cold legacy navigation recognizes the wide built-in phone display from native display geometry (466 x 678 points in portrait), without enabling a workspace on a regular iPhone. Landscape reserves the larger camera/home inset inside the scrolling content so final rows can move above the camera corner.

| Check | Result | Evidence |
| --- | --- | --- |
| Fresh Release and matching installs | Passed | Xcode 27.1, BUILD SUCCEEDED; native executable and JS hashes match on Duo and iPhone 18 Pro. Installed in place. Local Sentry upload disabled as in prior simulator builds; configuration untouched. |
| Automated checks | Passed for runnable tests | 77 assertions across 14 suites. Added cold-front geometry isolation and list/header inset coverage; retained draft, group and front interaction tests pass. Focused lint has zero errors; git diff --check passes. |
| Existing failures | Unchanged | App.test.tsx fails before assertions on React Navigation ESM parsing. SnippetsScreen retains its two HEAD-baseline lint errors: missing effect dependencies and undefined options. Baseline and current logs saved. |
| Duo cold launch, closed portrait | Passed | Full-width section chevron and cards before opening inner display; duo-cold.png. QA snippet tap copied Fold test 123 to the clipboard and stayed in the list. Section collapse/expand, widened Options button and explicit full-screen Edit/Back passed. |
| Duo inner to closed transition | Passed | Inner display retains split layout; folding restores full-width front headings/cards, with camera-safe top controls. Same-state before/final captures. |
| Group child list | Passed | Child card fills body width; group heading/back/edit/Add/New remain camera safe; duo-group.png. |
| Closed landscape, scrolling and final Options | Passed | Section collapse works. Scrolled through the list to the final QA cloud row, whose Options button moved above the lower camera and opened its menu; duo-landscape-bottom.png. No content was edited or saved. |
| Regular iPhone regression | Passed for scoped checks | iPhone 18 Pro portrait/landscape root layout remains single-pane with original safe-area treatment. Row tap copies and stays; copy banner observed. iphone18.png and iphone18-landscape.png. |

Evidence: `/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/workspace-front-content-2026-11-03/`. duo-before.png and duo-final.png show the same root list at 1398 x 2034 px (@3, 466 x 678 points). focus-before.png and focus-final.png are matching 1398 x 720 px crops at x=0/y=420. Full views and focused crops were visually reviewed. Cards gain 84 points on the right while keeping typography, gradients and margins. Cold and retained routes use their existing row designs.

This scoped follow-up did not repeat the full iPad, Dynamic Type, theme, keyboard/widget, cloud mutation or physical-device acceptance matrix. iPad exclusion and normal-phone geometry have automated coverage. Existing data/worktree changes and the three configuration-file hashes remain preserved. Left Device Hub on the expanded local section in closed portrait, keyboard capture off, and released the coordination slot.


## 2026-11-03: Open-Duo landscape body fills the right camera gutter

Removed the outer horizontal safe-area restriction for the Duo inner landscape workspace body. Split eligibility and sidebar sizing still use safe-area-adjusted width, so the list panel retains its existing proportions. Camera insets now apply to the app toolbar and the relevant list/editor headers, including when the list is hidden or the camera side is reversed. The editor fields keep their centered 640-point maximum. iPad and regular-phone presentation paths remain unchanged.

| Check | Result | Evidence |
| --- | --- | --- |
| Release build and installation | Passed | Xcode 27.1 Release; BUILD SUCCEEDED; Duo executable and JS bundle hashes match the build. In-place installation preserved data. Local Sentry upload disabled as in prior simulator builds. |
| Automated tests | Passed for runnable suites | 79 assertions in 14 suites. Added inner-landscape body width, retained sidebar sizing, left/right header clearance, Hide List draft retention, and embedded editor header/body inset coverage. Existing iPad and standalone phone presentation tests pass. |
| Lint / whitespace | Passed for scoped files | WorkspaceScreen, SnippetScreen and changed tests have zero lint errors. git diff --check passes. |
| Existing Jest baseline | Unchanged | App.test.tsx still fails before assertions at React Navigation's ESM import; no failing runnable assertions. |
| Inner landscape empty state | Passed | Right body fills the former 84-point dark strip; same root list in duo-before.png / duo-final.png. Header and top controls retain camera clearance. |
| Selected editor, Hide/Show List | Passed | Duo QA local / Fold test 123 remains visible; full-width body with sidebar shown and hidden, controls clear of status ornament. duo-editor.png. |
| Copy and folding | Passed | Explicit Copy produced Fold test 123 in the simulator clipboard. Closing switched to the standalone phone editor; reopening restored the selected split editor and full-width body. No typing or saves. |

Evidence: `/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/workspace-inner-width-2026-11-03/`. Before/final native captures are 2853 x 2007 pixels (@3, 951 x 669 points). Full views and matching 403 x 1400 crops at x=2450/y=300 were reviewed. The gutter body sample at x=2750/y=1100 changes from RGB 39/43/52 to 255/255/255; the header sample at x=2750/y=350 remains RGB 39/43/52. See edge-samples.json.

This scoped follow-up did not repeat the full iPad/iPhone native matrix, larger text, themes, keyboard/widget, cloud mutations or physical-device checks. No dependencies, APIs, saved content or prior configuration edits changed; configuration-file hashes match the previous pass. Left the selected Duo workspace open in landscape, Capture Keyboard off, and released Device Hub coordination.


## 2026-11-04: Remove adaptive workspace, retain full-width screens

This supersedes the workspace behavior described in the earlier entries. Restored the pre-workspace React Navigation stack, original snippet copy behavior, joined Add/New buttons, group navigation, Search, Settings, account routes and standalone editor on every device. Removed the workspace controller/provider, draft guards, sidebar, embedded content adapters, workspace search and keyboard commands. App.js, RootNavigation.js, shared action/color buttons, snippet row and English strings match the pre-workspace HEAD exactly. Kept only layout geometry for full-width Duo/iPad content, safe header controls, iPad window-control clearance and scrollable bottom clearance. Earlier committed preview/GIF sizing, scene/deep-link support and published action-sheet 2.0.0 remain intact. No dependency, API or schema changes.

| Check | Result | Evidence / scope |
| --- | --- | --- |
| Release build / installs | Passed | Xcode 27.1 Release; BUILD SUCCEEDED. Same native executable and JS bundle hashes verified on Duo iOS 27.1, iPad mini iPadOS 27.0 and iPhone 18 Pro iOS 27.0. Installed in place, no data reset. Local simulator Sentry upload disabled as in prior builds; credentials untouched. |
| Automated tests | Passed for runnable suites | 29 assertions in 5 suites, including library backup/storage import, normal-screen navigation, joined actions, standalone editor, native layout boundaries and iPad banner clearance. Workspace-specific tests removed with that implementation. |
| Existing Jest failure | Unchanged | App.test.tsx fails before assertions on React Navigation ESM parsing (Unexpected token export). No failing runnable assertions. |
| Lint / whitespace | No new errors | Six errors in Move, Settings, Snippets and User reproduce exactly from HEAD: effect dependencies and undefined options. Comparison saved. New layout/tests/banner have zero lint errors. git diff --check passes. |
| Duo inner portrait / landscape | Passed, scoped native check | One full-width list or editor, original joined Add/New, no sidebar or home toolbar in editor. Copy-only tap verified through clipboard. Options > Edit, Back, rotation and folding retain the normal route. Body reaches the right edge and beneath home indicator. |
| Duo front display | Passed, scoped native check | Original standalone editor with Back/title/checkmark and full-width fields; Back returns to full-width headings and snippet rows. No workspace controls. |
| Duo Search / Settings / groups | Passed, scoped native check | Original full-screen Search yellow field and local/cloud QA results. Tapping result copies and stays in Search. Unfolding keeps Search full-screen. Back, original Settings sections and full-screen group child navigation verified. Existing login persisted. |
| Duo Add deep link / action menu | Passed, scoped native check | Warm snippeta://add opens original blank New snippet route; Back returns normally. All eight actions visible, Delete and Close accessible. No destructive action used. |
| iPad mini | Passed, scoped native check | Portrait copy-and-stay, Options > Edit and Back. Landscape retains one full-window list with original joined buttons, no split workspace. |
| iPhone 18 Pro | Passed, scoped regression | Original portrait list, copy-and-stay verified through clipboard, action-menu Edit opens original editor, Back returns. Landscape retains original single-pane safe-area treatment. |
| Data/worktree preservation | Passed for this scope | No snippet saved/deleted, imports, logout or purchases performed. Existing configuration hashes preserved. Pre-removal dirty/untracked work backed up at /tmp/snippeta-remove-workspace-2026-11-04/before-removal.tar.gz with before-removal.diff. |

Evidence: `/Users/kelvin/.codex/visualizations/2026/10/27/01a17b56-11b9-7ac0-b435-07ae379fc2c2/full-screen-restore-2026-11-04/`. Native captures: duo-list-landscape.png, duo-editor-landscape.png (2853 x 2007 @3), duo-list-front.png, duo-editor-front.png, duo-search.png (1398 x 2034 @3), ipad-editor.png (1488 x 2266 @2), ipad-list-landscape.png, iphone18-editor.png and iphone18-landscape.png. duo-before.png records the superseded split group/editor state; it is an architectural reference, not an identical-content comparison. Full final captures were visually inspected in Device Hub. Build, Jest, lint and install-identity evidence is alongside them.

This scoped rollback does not claim a fresh complete cloud/account mutation, keyboard/widget extension, import/export, Dynamic Type, theme, iPad resizing, VoiceOver, edge-swipe or physical-device pass. Earlier preview fixes are preserved in source; GIF animation was not retested in this pass. Regular-iPhone behavior is intentionally the original behavior, including original saving/dismissal semantics. Left Device Hub on the Duo inner landscape root list, Capture Keyboard off; iPad mini and iPhone 18 Pro restored to portrait. Device Hub coordination released after checks.

## 2026-11-13: Hoyst cross-promotion

Settings has a permanent "More from us" section immediately before "Get in touch." Home features Hoyst below the root snippet list starting on the second cold launch after this feature is installed. Groups, Search and the editor do not feature it. Closing the Home card or successfully opening Hoyst retires that card locally; Settings remains available. Credentials deletion and "Reset feature alerts" preserve retirement. Reinstallation can reset it.

Both placements share localized copy, Hoyst's official icon layer on its native white backing, browser-opening/error handling and campaign attribution. Promotions use separate local storage keys. Actual visible impressions are deduplicated per app and placement per process; measurements use the native scroll view rather than its responder.

Verification:
- 45 assertions passed in the promotion helper/card, storage import/persistence, full-screen navigation and screen geometry suites. These include first/second launch eligibility, overlapping initialization, dismissal/reset independence, failed-open retries, duplicate-tap prevention, foreground/focus visibility and a missing native scroll ref.
- iOS Release simulator build and Android production JavaScript/asset bundle passed. Scoped new files have no ESLint errors; the seven errors across touched existing files match their HEAD baselines.
- Four native XCTest cases passed in isolated simulators: the complete iPhone promotion flow, iPad Settings, iPhone dark Settings at the largest standard text size, and Duo dark Home at accessibility-medium text size. The iPhone flow checks cold launches, dismissal persistence, the permanent Settings card, browser handoff and return to Settings.
- Screenshots, native test summaries, the native test driver and build/test logs are saved under `build/promotions-2026-11-13/`. This is a scoped simulator pass. Physical devices, Android native UI, VoiceOver operation and the full Duo folding/orientation matrix were not repeated.

## 2026-11-17: Commit review and validation

Promotion persistence coverage now lives in `__tests__/storagePromotions.test.js`, separate from import recovery. The focused promotion, persistence, navigation and geometry checks passed 45 assertions across six suites. ESLint error signatures across the touched existing files match their seven-error baseline; no new errors were introduced.

The production widget-body/entity harness passed 87 fresh native checks in the dedicated Snippeta 2.10 Phone QA simulator. Three release-tool tests verify device restrictions, discarding stale widget reports and revalidating exports before packaging. All nine metadata sets and 108 screenshot exports passed the existing validators; the OCR and contact-sheet Swift utilities compile. These checks do not repeat physical-device or App Store submission acceptance.

Credential and service-environment changes remain outside the commits. Build-number metadata is staged separately. Superseded screenshot-rendering and incomplete-preview scripts are archived under the ignored `build/release-2.10/legacy-tools/` directory.
