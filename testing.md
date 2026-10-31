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
