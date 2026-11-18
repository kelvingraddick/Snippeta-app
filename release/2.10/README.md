# Snippeta 2.10 release preparation

Historical snapshot from November 5–6, 2026. Store status, publication results, and approvals below describe that checkpoint. The Hoyst promotion was added afterward and is documented in `testing.md`.

Build 2.10 (3) has processed and is attached to the unsubmitted App Store draft. All nine localized metadata sets are saved and reopened against the prepared copy. Thirteen privacy data types and the approved public privacy policy are published, including Device ID analytics without tracking. All eighteen Canva sources are approved and saved, and all 108 final native PNG exports passed dimension, RGB, and visual checks. All 90 selected Duo screenshots are uploaded, reopened in the correct order, and visually verified in App Store Connect. Final submission remains with Kelvin. The owner accepted the reviewer-access and older-artwork items and then stopped further physical-device testing. The completed checks and remaining limits are recorded below.

## Release and source

- Both Group and Shortcuts widgets handle absent configuration. Group widgets handle empty child lists safely, and requested group IDs resolve without returning deleted groups.
- The existing full-screen navigation and unrelated configuration changes are preserved. No new backend API, schema, or product feature was added.
- The app and three extensions report 2.10 (3). The signed archive passed verification, uploaded successfully, processed, and is selected in the 2.10 draft.
- The Hermes dSYM upload warning remains. Final App Review submission belongs to Kelvin.
- Service configuration changes are excluded from the release commits. The build-number metadata is committed separately from environment and credential values.

## Metadata and account audit

- en-US, fr-FR, fr-CA, de-DE, ja, pt-BR, pt-PT, es-MX, and es-ES: release notes, descriptions, promotional text, keywords, and subtitles were saved and reopened. Support and privacy URLs were verified in every locale, and every description includes Apple's standard EULA.
- At the owner’s request, all nine subtitles were restored to the exact published wording. Published 2.9 keyword phrases were retained after review of the original sets and aggregate acquisition data. Only delimiter punctuation and adjacent spaces were normalized, including Japanese commas. No terms were added or removed, and no reach improvement is claimed. See keyword-review.json and the keyword/subtitle readback evidence.
- Published 2.9 already includes library backup/import/export. The new notes lead with Duo and iPad layout improvements, then verified usability and widget fixes.
- Public support, privacy, Terms & Conditions, and Apple EULA links responded successfully.
- Monthly and yearly subscriptions are Approved, each with nine localizations and review artwork. App name and pricing were preserved. Availability remains all selected countries or regions.
- Export compliance is answered for OS-provided encryption, and build 3 no longer shows Missing Compliance. Age rating and trader status were checked. Automatic release and immediate availability were preserved.
- Review notes explain offline core use and keyboard/widget setup. Full Pro/cloud reviewer access still needs final verification.

## Privacy

Thirteen data types are now published as linked to identity and not used for tracking. Owner confirmation establishes no advertising integrations or cross-app tracking. Existing backend registration code confirms optional phone-number retention. No precise-location request was found in app source; coarse IP-derived analytics location is disclosed.

The approved privacy-policy update, including app-instance and device vendor identifiers, was published at https://www.snippeta.com/privacy-policy/ and verified byte for byte against the draft. Only privacy-policy/index.html was uploaded. The previous public policy is backed up in the ignored evidence folder. The archive retains Firebase's default vendor-ID collection. Device ID was subsequently declared for linked analytics without tracking, explicitly approved by the owner, published, and read back in App Store Connect. Firebase dashboard settings were inaccessible to the current browser account, which is recorded rather than presented as inspected.

See privacy-review.json and build/release-2.10/evidence/privacy-policy-publish.json for the declarations, source evidence, and publication result.

## Validation

- 87 native widget rendering/entity-query checks passed across supported families and absent, partial, deleted, empty, and populated configurations. This harness does not certify every WidgetKit gallery or installed timeline scenario.
- Focused JavaScript checks passed: 29 assertions in five suites. The complete suite retains its preexisting React Navigation ESM import failure in App.test.tsx. Lint retains 15 errors in unchanged JavaScript files.
- Release simulator build, device archive, deep signature verification, and upload passed.
- Dedicated conventional iPhone and iPad smoke tests and actual landscape XCTest checks passed. Landscape frames were 874 x 402 and 1376 x 1032 points. Library width/bounds, exact clipboard contents, matching search results, editor bounds, and software keyboard display were checked. All eight landscape captures were visually inspected. Evidence: conventional-landscape-checks.json.
- Organizer's matching 2.10 crash groups were widget-extension groups. Downloaded build 2 reports symbolicate to the nil group access fixed in GroupWidget.swift. The main-app view showed no matching logs for its selected scope. Absence of feedback is not proof of zero remote crashes.
- The exact archive was first checked with development signing. Subsequently TestFlight installed build 2 briefly and then build 3 without launching build 2. Build 3 opened with the existing library, sign-in, and Pro access retained. All eight pre-existing AsyncStorage values were unchanged. The real Snippeta keyboard inserted the exact public Getting started text into an isolated Safari data-URL editor on the physical inner display. The Small Group widget gallery preview rendered, and XCTest identified the eight-page gallery. Installed-widget configuration, tap links, and all physical gallery sizes were not completed before the owner stopped real-device testing. Earlier owner folding/rotation checks passed. Five fresh widget crash logs during the brief older-build install all identify build 2; no build 3 crash appeared in the inspected inventory. No final post-gallery crash sweep was performed after the stop request.

## Screenshot deliverables

Six benefits are captured on each display across all nine locales: saved text, the real Snippeta keyboard, groups and nested groups, search, working widgets, and the full-width dark editor. Fictional localized text is isolated in named disposable simulators. Native labels that remain English in the actual product are preserved. Nested groups carry a readable Pro requirement.

Final exports total 108 opaque RGB PNGs: outer 1398 x 2034, inner 2007 x 2853. The App Store has one shared Duo slot with a ten-image limit per locale. Kelvin selected all six benefits plus four alternate-display views, for 90 uploads. The ordered selection is generated by prepare-screenshot-upload.py. The first six cover all six benefits, with five images from each display in the complete upload set.

Generated images, original captures, contact sheets, metadata, manifests, and the editable gallery are under the ignored build/release-2.10 folder. All 108 native localized captures exist. Four inner keyboard captures were retaken with a single Safari editor tab; actual insertion checks passed. Editable Canva sources are organized at https://www.canva.com/folder/FAHaGLbgl54. The original source design remains unchanged. The older outer-preview ZIP and AppKit-rendered screenshots were rejected and must not be used as the final package. package-screenshots.py requires the strict 108-image validator to pass and excludes credentials, archives, and device logs.

The final package is build/release-2.10/Snippeta-2.10-screenshots.zip, containing 108 native Canva exports, 108 original captures, nine locale contact sheets and their combined sheet, localized metadata, editable source references and layer snapshots, and the two licensed official frames. ZIP integrity passed. SHA-256: b13c258d1ab7fdbce3e5895f9a9c5ac99a4c3caa9e015a3ae4f44cd2e3b583cb.

All nine App Store Duo sets contain the exact ten filenames in upload-selection.json. Both ends of each set were visually inspected, covering all ninety thumbnails. English and Spanish cloud placeholders resolved after refreshing the editor cache. The Spanish search asset was also verified as a rendered 1398 x 2034 image in Asset Library, with recent usage assigned to iOS 2.10 Spanish (Spain). Evidence is in evidence/approved-upload-progress.json and canva-final-reopen-*/canva-final-end-* files. No Add for Review action was taken.

## Regeneration

```sh
python3 scripts/release/test-release-tools.py
mkdir -p build/release-2.10/evidence
xcrun swiftc scripts/release/check-capture-text.swift -o build/release-2.10/check-capture-text
xcrun swiftc scripts/release/make-contact-sheets.swift -o build/release-2.10/make-contact-sheets
python3 scripts/release/prepare-copy.py
python3 scripts/release/make-ui-test-project.py
python3 scripts/release/drive-capture.py --pose inner --locales en-US fr-FR fr-CA de-DE ja pt-BR pt-PT es-MX es-ES
python3 scripts/release/import-canva-exports.py --install
python3 scripts/release/review-screenshots.py
build/release-2.10/make-contact-sheets "$PWD/build/release-2.10"
python3 scripts/release/prepare-screenshot-upload.py --source canva-final
python3 scripts/release/package-screenshots.py
```

The dedicated Studio ID is stored in evidence/studio-device.txt. Never seed a physical or personal device. Open Studio's inner display in portrait before capture, then verify display 3 is 2007 x 2853. Native XCTest event routing for this runtime is confined to the disposable test runner and is never linked into the shipping app. ReleaseUITests/testEnableReleaseKeyboard enables the real extension through Settings if it is missing.

Install Snippeta on the selected release simulator before running fixture capture. The shared-fixture helper reads that installed app's entitlements. Generated screenshots, device IDs, reports, archives, and licensed frame downloads stay under the ignored `build/` directory. The rejected AppKit screenshot renderer and incomplete-preview ZIP packager are archived locally under `build/release-2.10/legacy-tools/` and excluded from the maintained release tools.

Export each approved six-page Canva source as PNG at 1x, all pages, before running the import command. The importer reads only the eighteen expected ZIP names, requires six 8-bit RGB images at the correct dimensions, and installs the final set only after every source is committed and all 108 exports exist. It preserves Canva's pixels instead of re-rendering the approved artwork.

## Final submission and validation limits

- Kelvin performs the final App Review submission. No Add for Review action was taken.
- The owner said the missing dedicated Pro/cloud reviewer login and the older conventional screenshot wording are not concerns. Those items were retained as accepted listing risks.
- The owner stopped further real-device testing. Physical installed-widget configuration and tap links remain unverified; the 87 synthetic widget checks cover absent, partial, deleted, empty, and populated states separately. Physical keyboard insertion was checked on the open inner display only.
- The owner confirmed TestFlight automatic updates remain on and believes the temporary XCTest runner was deleted. Runner removal was not independently verified. The isolated Safari test tab was left on the device when testing stopped. No temporary widget was installed, and no personal Home Screen icons were rearranged.
- The temporary Mac keep-awake process was stopped. Private device backups and detailed XCTest logs remain in the ignored physical folder and are excluded from the screenshot package.
