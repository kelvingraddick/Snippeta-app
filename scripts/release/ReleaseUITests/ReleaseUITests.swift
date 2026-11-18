import XCTest
import UIKit

final class ReleaseUITests: XCTestCase {
  let app = XCUIApplication(bundleIdentifier: "com.wavelinkllc.snippeta")
  let springboard = XCUIApplication(bundleIdentifier: "com.apple.springboard")
  lazy var documents = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
  var pose = "outer"

  func tapInnerDisplay(_ point: CGPoint) {
    // UIKit accessibility uses the complete 669 x 951 inner canvas, including
    // its system area. Route those coordinates through the rotated raw surface.
    // SwiftUI's local probe excludes an 80-point safe area and is not this space.
    let routed = CGPoint(x: 669 - point.x, y: 951 - point.y)
    XCTAssertTrue(ReleaseDisplayEvents.touch(from: routed, to: routed, duration: 0, displayID: 3))
  }

  func closeOtherFixtureTabs(_ safari: XCUIApplication) {
    guard pose == "inner" else { return }
    let tabs = safari.buttons.matching(NSPredicate(format: "identifier BEGINSWITH %@", "TabBarTab?"))
    guard tabs.count > 1 else { return }
    let close = safari.buttons["CloseOtherTabsButton"]
    if !close.exists {
      let active = safari.buttons.matching(NSPredicate(format: "identifier BEGINSWITH %@", "TabBarTab?isActive=true")).firstMatch
      active.press(forDuration: 1.2)
    }
    XCTAssertTrue(close.waitForExistence(timeout: 5))
    tapInnerDisplay(CGPoint(x: close.frame.midX, y: close.frame.midY))
    // Safari hides its separate tab bar when only one tab remains.
    let onlyCurrent = XCTNSPredicateExpectation(predicate: NSPredicate(format: "count <= 1"), object: tabs)
    XCTAssertEqual(XCTWaiter.wait(for: [onlyCurrent], timeout: 8), .completed)
  }

  func request(_ action: String, _ parameters: [String: Any] = [:]) throws -> [String: Any] {
    let id = UUID().uuidString
    let payload: [String: Any] = ["id": id, "action": action, "parameters": parameters]
    try JSONSerialization.data(withJSONObject: payload).write(to: documents.appendingPathComponent("capture-request.json"), options: .atomic)
    let reply = documents.appendingPathComponent("capture-reply-\(id).json")
    let deadline = Date().addingTimeInterval(90)
    while !FileManager.default.fileExists(atPath: reply.path) && Date() < deadline { Thread.sleep(forTimeInterval: 0.1) }
    let result = try JSONSerialization.jsonObject(with: Data(contentsOf: reply)) as! [String: Any]
    XCTAssertNil(result["error"], "Fixture driver error: \(result)")
    return result
  }

  func row(_ title: String) -> XCUIElement {
    app.otherElements.matching(NSPredicate(format: "label BEGINSWITH %@", "\u{00a0}\u{00a0}" + title)).firstMatch
  }

  func dismissKnownAlerts(_ active: XCUIApplication? = nil) {
    for owner in [active ?? app, springboard] {
      let alert = owner.alerts.firstMatch
      if alert.waitForExistence(timeout: 2) {
        if alert.buttons["Open"].exists { alert.buttons["Open"].tap() }
        else if alert.buttons["Cancel"].exists { alert.buttons["Cancel"].tap() }
        else if alert.buttons["Don’t Allow"].exists { alert.buttons["Don’t Allow"].tap() }
      }
    }
  }

  func waitForRoot(_ copy: [String: Any]) {
    let first = (copy["titles"] as! [String])[0]
    XCTAssertTrue(row(first).waitForExistence(timeout: 45), "Missing localized root row: \(first)")
    // Root data has loaded. Wait for copy/error banners to clear before capture.
    Thread.sleep(forTimeInterval: 1)
    dismissKnownAlerts()
  }

  func capture(_ locale: String, _ scene: String, expectedText: String? = nil) throws {
    let folder = documents.appendingPathComponent("captures/\(locale)/\(pose)")
    try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
    if pose == "inner" {
      // simctl explicitly selects the inner display, including on runtimes whose
      // XCUIScreen.main still refers to the outer display.
      _ = try request("capture-display", ["locale": locale, "pose": pose, "scene": scene])
    } else {
      let image = XCUIScreen.main.screenshot()
      if pose == "outer" {
        XCTAssertEqual(image.image.cgImage?.width, 1398)
        XCTAssertEqual(image.image.cgImage?.height, 2034)
      }
      try image.pngRepresentation.write(to: folder.appendingPathComponent(scene + ".png"), options: .atomic)
    }
    if let expectedText { _ = try request("verify-capture", ["locale": locale, "pose": pose, "scene": scene, "expectedText": expectedText]) }
    print("CAPTURE_SAVED \(locale)/\(pose)/\(scene)")
  }

  func warmURL(_ value: String) throws {
    _ = try request("url", ["url": value])
    dismissKnownAlerts()
    XCTAssertTrue(app.wait(for: .runningForeground, timeout: 20))
  }

  // Uses only the dedicated Safari data-URL editor and public tutorial text.
  // No fixture driver or account/app data writes are used on the physical device.
  func testPhysicalSafariKeyboardAcceptance() throws {
    continueAfterFailure = false
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    safari.activate()
    let draft = safari.textViews["Release keyboard draft"]
    XCTAssertTrue(draft.waitForExistence(timeout: 15), "Only use the isolated release-check tab")
    XCTAssertEqual(draft.value as? String ?? "", "")
    draft.tap()
    let switcher = safari.buttons["Next keyboard"].firstMatch
    XCTAssertTrue(switcher.waitForExistence(timeout: 8))
    switcher.press(forDuration: 1.2)
    let snippeta = safari.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS[c] 'Snippeta'")).firstMatch
    XCTAssertTrue(snippeta.waitForExistence(timeout: 8))
    snippeta.tap()
    let reply = safari.cells.containing(NSPredicate(format: "label CONTAINS %@", "Getting started")).firstMatch
    XCTAssertTrue(reply.waitForExistence(timeout: 15), "The real Snippeta keyboard must load existing on-device snippets")
    print("PHYSICAL_SNIPPETA_KEYBOARD_LOADED")
    reply.tap()
    let expected = "Tap here to copy this snippet to your clipboard, or tap the \"Add snippet\" button above to create a new snippet!"
    let inserted = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", expected), object: draft)
    XCTAssertEqual(XCTWaiter.wait(for: [inserted], timeout: 10), .completed)
    print("PHYSICAL_SAFARI_KEYBOARD_INSERTION_PASSED")
    print("PHYSICAL_KEYBOARD_INSERTED_BEGIN\n\(safari.debugDescription)\nPHYSICAL_KEYBOARD_INSERTED_END")
  }

  func testConventionalRelease() throws {
    continueAfterFailure = false
    addUIInterruptionMonitor(withDescription: "Release QA dialogs") { alert in
      for label in ["Open", "Cancel", "Don’t Allow", "Don't Allow"] {
        if alert.buttons[label].exists { alert.buttons[label].tap(); return true }
      }
      return false
    }
    let config = try request("config")
    pose = config["pose"] as! String
    let copy = (config["copy"] as! [String: [String: Any]])["en-US"]!
    _ = try request("fixture", ["locale": "en-US", "dark": false])
    XCUIDevice.shared.orientation = .portrait
    app.launch()
    waitForRoot(copy)
    let firstTitle = (copy["titles"] as! [String])[0]
    XCTAssertGreaterThan(row(firstTitle).frame.width, app.frame.width * 0.75)
    try capture("en-US", "qa-portrait-library")
    row(firstTitle).tap()
    _ = try request("verify-clipboard", ["expectedText": (copy["contents"] as! [String])[0]])
    try warmURL("snippeta://search")
    let search = app.textFields.firstMatch
    XCTAssertTrue(search.waitForExistence(timeout: 15))
    for character in copy["search"] as! String {
      search.typeText(String(character)); Thread.sleep(forTimeInterval: 0.35)
    }
    search.typeText("\n")
    XCTAssertTrue(row((copy["titles"] as! [String])[1]).waitForExistence(timeout: 15))
    try capture("en-US", "qa-search")
    app.terminate()
    XCUIDevice.shared.orientation = .landscapeLeft
    app.launch()
    waitForRoot(copy)
    XCTAssertGreaterThan(row(firstTitle).frame.width, app.frame.width * 0.75)
    // Device Hub may leave the canvas in portrait after this sensor request.
    // Inspect the captured geometry; this smoke test does not certify rotation.
    print("QA_ROTATION_REQUEST_FRAME \(app.frame)")
    try capture("en-US", "qa-after-rotation-request-library")
    app.terminate()
    XCUIDevice.shared.orientation = .portrait
    app.launch()
    waitForRoot(copy)
    row(firstTitle).coordinate(withNormalizedOffset: CGVector(dx: 0.95, dy: 0.45)).tap()
    let edit = app.descendants(matching: .any).matching(NSPredicate(format: "label MATCHES %@", "\\s*Edit\\s*")).firstMatch
    XCTAssertTrue(edit.waitForExistence(timeout: 10))
    edit.tap()
    XCTAssertTrue(app.textViews.firstMatch.waitForExistence(timeout: 10))
    app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.18)).tap()
    try capture("en-US", "qa-editor")
    app.terminate()
    _ = try request("complete")
  }

  func testConventionalLandscapeRelease() throws {
    continueAfterFailure = false
    let config = try request("config")
    pose = config["pose"] as! String
    XCTAssertTrue(["phone", "tablet"].contains(pose))
    let copy = (config["copy"] as! [String: [String: Any]])["en-US"]!
    _ = try request("fixture", ["locale": "en-US", "dark": false])
    // Device Hub sets the actual display orientation before this test starts.
    // Keep that orientation and require landscape geometry, rather than treating
    // an accepted sensor rotation request as evidence that the UI rotated.
    app.launch()
    waitForRoot(copy)
    XCTAssertGreaterThan(app.frame.width, app.frame.height, "The display must actually be in landscape")
    print("QA_VERIFIED_LANDSCAPE_FRAME \(app.frame)")
    let first = row((copy["titles"] as! [String])[0])
    XCTAssertGreaterThan(first.frame.width, app.frame.width * 0.75)
    XCTAssertGreaterThanOrEqual(first.frame.minX, app.frame.minX)
    XCTAssertLessThanOrEqual(first.frame.maxX, app.frame.maxX)
    try capture("en-US", "qa-landscape-library")
    first.tap()
    _ = try request("verify-clipboard", ["expectedText": (copy["contents"] as! [String])[0]])
    try warmURL("snippeta://search")
    let search = app.textFields.firstMatch
    XCTAssertTrue(search.waitForExistence(timeout: 15))
    for character in copy["search"] as! String {
      search.typeText(String(character))
      Thread.sleep(forTimeInterval: 0.35)
    }
    search.typeText("\n")
    XCTAssertTrue(row((copy["titles"] as! [String])[1]).waitForExistence(timeout: 15))
    XCTAssertGreaterThan(app.frame.width, app.frame.height)
    try capture("en-US", "qa-landscape-search")
    app.terminate()
    app.launch()
    waitForRoot(copy)
    row((copy["titles"] as! [String])[0]).coordinate(withNormalizedOffset: CGVector(dx: 0.95, dy: 0.45)).tap()
    let edit = app.descendants(matching: .any).matching(NSPredicate(format: "label MATCHES %@", "\\s*Edit\\s*")).firstMatch
    XCTAssertTrue(edit.waitForExistence(timeout: 10))
    edit.tap()
    let editor = app.textViews.firstMatch
    XCTAssertTrue(editor.waitForExistence(timeout: 10))
    XCTAssertGreaterThan(app.frame.width, app.frame.height)
    XCTAssertGreaterThanOrEqual(editor.frame.minX, app.frame.minX)
    XCTAssertLessThanOrEqual(editor.frame.maxX, app.frame.maxX)
    try capture("en-US", "qa-landscape-editor")
    editor.tap()
    XCTAssertTrue(app.keyboards.firstMatch.waitForExistence(timeout: 10))
    try capture("en-US", "qa-landscape-editor-keyboard")
    app.terminate()
    _ = try request("complete")
  }

  func testCleanWidgetPage() throws {
    continueAfterFailure = false
    springboard.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 210, dy: 410)).press(forDuration: 1.5)
    XCTAssertTrue(springboard.buttons["Edit"].firstMatch.waitForExistence(timeout: 5))
    let origin = springboard.coordinate(withNormalizedOffset: .zero)
    origin.withOffset(CGVector(dx: 320, dy: 410)).press(forDuration: 0.1, thenDragTo: origin.withOffset(CGVector(dx: 70, dy: 410)))
    springboard.buttons["Edit"].firstMatch.tap()
    let addMenu = springboard.buttons["Add Widget"].firstMatch
    XCTAssertTrue(addMenu.waitForExistence(timeout: 5))
    addMenu.tap()
    let cell = springboard.cells["Snippeta"].firstMatch
    XCTAssertTrue(cell.waitForExistence(timeout: 10))
    cell.tap()
    let preview = springboard.buttons["Snippeta, Snippet Group"].firstMatch
    XCTAssertTrue(preview.waitForExistence(timeout: 10))
    preview.swipeLeft()
    let add = springboard.buttons.matching(NSPredicate(format: "label CONTAINS 'Add Widget'")).firstMatch
    XCTAssertTrue(add.waitForExistence(timeout: 5))
    add.tap()
    let done = springboard.buttons["Done"].firstMatch
    if done.waitForExistence(timeout: 5) { done.tap() }
    Thread.sleep(forTimeInterval: 2)
    print("CLEAN_WIDGET_BEGIN\n\(springboard.debugDescription)\nCLEAN_WIDGET_END")
  }

  func testInspectWidget() throws {
    continueAfterFailure = false
    let preview = springboard.buttons["Snippeta, Snippet Group"].firstMatch
    XCTAssertTrue(preview.waitForExistence(timeout: 10))
    preview.swipeLeft()
    print("WIDGET_SIZE_BEGIN\n\(springboard.debugDescription)\nWIDGET_SIZE_END")
    let add = springboard.buttons.matching(NSPredicate(format: "label CONTAINS 'Add Widget'")).firstMatch
    XCTAssertTrue(add.waitForExistence(timeout: 5))
    add.tap()
    let done = springboard.buttons["Done"].firstMatch
    if done.waitForExistence(timeout: 5) { done.tap() }
    Thread.sleep(forTimeInterval: 2)
    print("WIDGET_HOME_BEGIN\n\(springboard.debugDescription)\nWIDGET_HOME_END")
  }

  func testSetupWidgets() throws {
    continueAfterFailure = false
    XCUIDevice.shared.press(.home)
    Thread.sleep(forTimeInterval: 2)
    springboard.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 210, dy: 410)).press(forDuration: 1.5)
    _ = springboard.buttons["Edit"].waitForExistence(timeout: 5)
    print("WIDGET_MENU_BEGIN\n\(springboard.debugDescription)\nWIDGET_MENU_END")
    let edit = springboard.buttons["Edit"].firstMatch
    XCTAssertTrue(edit.waitForExistence(timeout: 5))
    edit.tap()
    let add = springboard.buttons["Add Widget"].firstMatch
    if add.waitForExistence(timeout: 5) { add.tap() }
    print("WIDGET_EDIT_BEGIN\n\(springboard.debugDescription)\nWIDGET_EDIT_END")
  }

  func testInspectSafari() throws {
    _ = try request("config")
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    safari.activate()
    print("SAFARI_INSPECTION_BEGIN\n\(safari.debugDescription)\nSAFARI_INSPECTION_END")
    _ = try request("complete")
  }

  func testEnableReleaseKeyboard() throws {
    continueAfterFailure = false
    _ = try request("config")
    let settings = XCUIApplication(bundleIdentifier: "com.apple.Preferences")
    settings.activate()
    let keyboardSettings = settings.buttons["com.apple.settings.general.keyboard"].firstMatch
    if keyboardSettings.exists {
      keyboardSettings.tap()
      let keyboards = settings.buttons.matching(NSPredicate(format: "label BEGINSWITH 'Keyboards'")).firstMatch
      XCTAssertTrue(keyboards.waitForExistence(timeout: 10))
      keyboards.tap()
    }
    print("KEYBOARD_SETTINGS_BEGIN\n\(settings.debugDescription)\nKEYBOARD_SETTINGS_END")
    let add = settings.buttons["Add New Keyboard…"].firstMatch
    let cell = settings.cells["Add New Keyboard…"].firstMatch
    if add.exists { add.tap() }
    else if cell.exists { cell.tap() }
    else {
      let candidate = settings.descendants(matching: .any).matching(NSPredicate(format: "label BEGINSWITH 'Add New Keyboard'")).firstMatch
      XCTAssertTrue(candidate.waitForExistence(timeout: 10))
      candidate.tap()
    }
    let snippeta = settings.staticTexts["Snippeta"].firstMatch
    XCTAssertTrue(snippeta.waitForExistence(timeout: 10))
    snippeta.tap()
    print("KEYBOARD_ENABLED_BEGIN\n\(settings.debugDescription)\nKEYBOARD_ENABLED_END")
    _ = try request("complete")
  }

  func testInnerWidgetPage() throws {
    continueAfterFailure = false
    _ = try request("config")
    let helper = XCUIApplication(bundleIdentifier: "codes.kg.snippeta.SeedSharedFixtures")
    helper.launchArguments = ["probe"]
    helper.launch()
    Thread.sleep(forTimeInterval: 2)
    print("PROBE_FRAME \(helper.frame)")
    for (point, orientation) in [(CGPoint(x: 100, y: 200), 1), (CGPoint(x: 300, y: 400), 1), (CGPoint(x: 100, y: 200), 4)] {
      XCTAssertTrue(ReleaseDisplayEvents.touch(from: point, to: point, duration: 0, displayID: 3, orientation: Int64(orientation)))
      Thread.sleep(forTimeInterval: 1)
      print("PROBE_RESULT input \(point) orientation \(orientation) " + String(describing: try request("probe-result")))
    }
    _ = try request("complete")
  }

  func testCaptureRelease() throws {
    continueAfterFailure = false
    addUIInterruptionMonitor(withDescription: "Release Studio system dialogs") { alert in
      if alert.buttons["Open"].exists { alert.buttons["Open"].tap(); return true }
      if alert.buttons["Cancel"].exists { alert.buttons["Cancel"].tap(); return true }
      return false
    }
    let config = try request("config")
    pose = config["pose"] as! String
    let copies = config["copy"] as! [String: [String: Any]]
    let locales = config["locales"] as! [String]
    let scenes = config["scenes"] as! [String]
    XCUIDevice.shared.orientation = pose == "outer" ? .portrait : .landscapeRight
    for locale in locales {
      let copy = copies[locale]!
      app.terminate()
      _ = try request("fixture", ["locale": locale, "dark": false])
      app.launch()
      waitForRoot(copy)
      if scenes.contains("01-saved-text") { try capture(locale, "01-saved-text") }

      if scenes.contains("03-organize") {
      let group = row((copy["groups"] as! [String])[0])
      for _ in 0..<5 {
        if group.isHittable { break }
        app.swipeUp()
      }
      XCTAssertTrue(group.isHittable)
      group.tap()
      XCTAssertTrue(row((copy["groupTitles"] as! [String])[0]).waitForExistence(timeout: 20))
      try capture(locale, "03-organize")
      }

      if scenes.contains("04-search") {
      try warmURL("snippeta://search")
      let search = app.textFields.firstMatch
      XCTAssertTrue(search.waitForExistence(timeout: 15))
      search.tap()
      for character in copy["search"] as! String {
        search.typeText(String(character))
        Thread.sleep(forTimeInterval: 0.35)
      }
      search.typeText("\n")
      XCTAssertEqual(search.value as? String, copy["search"] as? String)
      XCTAssertTrue(row((copy["titles"] as! [String])[1]).waitForExistence(timeout: 15))
      try capture(locale, "04-search")
      }

      if scenes.contains("02-keyboard") {
      // Capture the actual installed extension in Safari's local disposable editor.
      let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
      safari.activate()
      let editorURL = "http://127.0.0.1:8765/?locale=\(locale)&capture=\(UUID().uuidString)"
      // Open a fresh localized editor, then remove other disposable fixture
      // tabs so the capture has the same uncluttered chrome in every locale.
      _ = try request("url", ["url": editorURL])
      dismissKnownAlerts(safari)
      XCTAssertTrue(safari.wait(for: .runningForeground, timeout: 20))
      closeOtherFixtureTabs(safari)
      let draft = safari.textViews.firstMatch
      if !draft.waitForExistence(timeout: 15) {
        // WebKit can delay its accessibility tree after navigation. Focus the
        // textarea at the position verified in the native outer-display capture.
        if pose == "outer" { safari.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 150, dy: 180)).tap() }
        XCTAssertTrue(draft.waitForExistence(timeout: 30))
      }
      if pose == "inner" && safari.buttons["Done"].exists {
        safari.buttons["Done"].tap()
      }
      print("KEYBOARD_DRAFT_FRAME \(draft.frame) SAFARI_FRAME \(safari.frame)")
      if pose == "inner" { tapInnerDisplay(CGPoint(x: draft.frame.midX, y: draft.frame.midY)) }
      else { draft.tap() }
      if !safari.staticTexts["Snippets"].waitForExistence(timeout: 8) {
        let switcher = safari.buttons.matching(NSPredicate(format: "label CONTAINS[c] 'Next keyboard' OR label == 'Emoji' OR label == 'globe' OR label == 'Next Keyboard'")).firstMatch
        XCTAssertTrue(switcher.waitForExistence(timeout: 10), "No keyboard switcher found")
        switcher.press(forDuration: 1.2)
        let snippeta = safari.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS[c] 'Snippeta'")).firstMatch
        XCTAssertTrue(snippeta.waitForExistence(timeout: 10))
        snippeta.tap()
      }
      let savedReply = safari.cells.containing(NSPredicate(format: "label CONTAINS %@", (copy["titles"] as! [String])[0])).firstMatch
      XCTAssertTrue(savedReply.waitForExistence(timeout: 15), "Snippeta keyboard did not load localized fixtures")
      let expectedReply = (copy["contents"] as! [String])[0]
      XCTAssertFalse((draft.value as? String ?? "").contains(expectedReply), "The editor must start with a fresh draft")
      print("KEYBOARD_REPLY_FRAME \(savedReply.frame)")
      if pose == "inner" { tapInnerDisplay(CGPoint(x: savedReply.frame.midX, y: savedReply.frame.midY)) }
      else { savedReply.tap() }
      let inserted = XCTNSPredicateExpectation(predicate: NSPredicate(format: "value == %@", expectedReply), object: draft)
      XCTAssertEqual(XCTWaiter.wait(for: [inserted], timeout: 10), .completed)
      try capture(locale, "02-keyboard")
      if pose == "outer" && locale == "en-US" {
        safari.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 45, dy: 621)).tap()
        XCTAssertTrue(safari.keys["q"].waitForExistence(timeout: 5) || safari.keys["Q"].waitForExistence(timeout: 5), "The Snippeta globe did not switch back to the system keyboard")
        print("KEYBOARD_SWITCH_BACK_PASSED")
      }

      // The installed widget must be configured on the disposable Home Screen.
      if safari.buttons["Done"].exists { safari.buttons["Done"].tap() }
      safari.terminate()
      }

      if scenes.contains("05-widgets") {
      app.terminate()
      XCUIDevice.shared.press(.home)
      XCTAssertTrue(springboard.wait(for: .runningForeground, timeout: 15))
      Thread.sleep(forTimeInterval: 2)
      let pageIndicators = springboard.descendants(matching: .pageIndicator).allElementsBoundByIndex
      let page = pageIndicators.first { $0.frame.width > 40 }
      print("WIDGET_CAPTURE_PAGE_BEFORE \(String(describing: page?.value)) FRAME \(springboard.frame)")
      if pose == "inner" {
        XCTAssertTrue(ReleaseDisplayEvents.touch(from: CGPoint(x: 90, y: 600), to: CGPoint(x: 580, y: 600), duration: 0.5, displayID: 3))
        Thread.sleep(forTimeInterval: 2)
      } else if (page?.value as? String)?.contains("Page 2 of 3") == true {
        let origin = springboard.coordinate(withNormalizedOffset: .zero)
        origin.withOffset(CGVector(dx: 320, dy: 410)).press(forDuration: 0.1, thenDragTo: origin.withOffset(CGVector(dx: 70, dy: 410)))
        Thread.sleep(forTimeInterval: 2)
      }
      Thread.sleep(forTimeInterval: 2)
      try capture(locale, "05-widgets", expectedText: (copy["titles"] as! [String])[0])
      if pose == "outer" {
        let origin = springboard.coordinate(withNormalizedOffset: .zero)
        origin.withOffset(CGVector(dx: 150, dy: 112)).tap()
        let open = springboard.alerts.buttons["Open"].firstMatch
        if open.waitForExistence(timeout: 2) { open.tap() }
        dismissKnownAlerts()
        XCTAssertTrue(app.wait(for: .runningForeground, timeout: 15))
        _ = try request("verify-clipboard", ["expectedText": (copy["contents"] as! [String])[0]])
      }

      }

      if scenes.contains("06-editor") {
      app.terminate()
      _ = try request("fixture", ["locale": locale, "dark": true])
      app.launch()
      waitForRoot(copy)
      let firstRow = row((copy["titles"] as! [String])[0])
      firstRow.coordinate(withNormalizedOffset: CGVector(dx: 0.95, dy: 0.45)).tap()
      let editWords = ["en":"Edit", "fr":"Modifier", "de":"Bearbeiten", "ja":"編集", "pt":"Editar", "es":"Editar"]
      let edit = app.descendants(matching: .any).matching(NSPredicate(format: "label MATCHES %@", "\\s*" + editWords[copy["language"] as! String]! + "\\s*")).firstMatch
      XCTAssertTrue(edit.waitForExistence(timeout: 10))
      edit.tap()
      XCTAssertTrue(app.textViews.firstMatch.waitForExistence(timeout: 10))
      // Dismiss via the non-interactive title, avoiding the palette controls.
      if pose == "outer" {
        app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: 200, dy: 30)).tap()
      } else {
        tapInnerDisplay(CGPoint(x: 334, y: 114))
      }
      Thread.sleep(forTimeInterval: 1.5)
      try capture(locale, "06-editor")
      }
      app.terminate()
    }
    _ = try request("complete")
  }
}
