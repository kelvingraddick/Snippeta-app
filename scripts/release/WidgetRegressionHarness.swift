import SwiftUI
import UIKit
import WidgetKit

// Compiled alongside the production widget views and models by test-widgets.py.
// Render the actual SwiftUI bodies so the historical nil and empty-range traps execute.
@main
struct WidgetRegressionHarness: App {
  var body: some Scene {
    WindowGroup {
      Text("Snippeta widget regression checks")
        .task { await runChecks() }
    }
  }

  @MainActor
  func runChecks() async {
    let directory = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
    var checks = [String]()
    let themer = Themer()
    let families: [(WidgetFamily, CGSize)] = [
      (.systemSmall, CGSize(width: 170, height: 170)),
      (.systemMedium, CGSize(width: 364, height: 170)),
      (.systemLarge, CGSize(width: 364, height: 382)),
      (.systemExtraLarge, CGSize(width: 748, height: 382))
    ]
    func group(_ id: String, children: [SnippetGroup]?) -> SnippetGroup {
      SnippetGroup(id: id, type: 1, source: "On device", title: "Saved replies", content: "", color_id: 1, order_index: 0, snippets: children)
    }
    let populated = GroupWidgetConfigurationIntent.defaultValue.snippetGroup!
    let variants: [(String, SnippetGroup?)] = [
      ("unconfigured", nil), ("missing-children", group("empty", children: nil)),
      ("empty", group("empty", children: [])),
      ("one", group("one", children: Array(populated.snippets!.prefix(1)))),
      ("populated", populated)
    ]
    for (family, size) in families {
      for (name, selected) in variants {
        var configuration = GroupWidgetConfigurationIntent()
        configuration.snippetGroup = selected
        let entry = GroupWidgetTimelineEntry(date: .now, configuration: configuration, themer: themer)
        let view = GroupWidgetContent(entry: entry, widgetFamily: family)
          .padding(12)
          .frame(width: size.width, height: size.height)
        let renderer = ImageRenderer(content: view)
        renderer.scale = 2
        guard let png = renderer.uiImage?.pngData() else { fatalError("Could not render group \(name)") }
        try! png.write(to: directory.appendingPathComponent("group-\(family.rawValue)-\(name).png"))
        checks.append("group/\(family.rawValue)/\(name)")
      }
      for mask in 0..<16 {
        var configuration = ShortcutWidgetConfigurationIntent()
        configuration.snippetGroup1 = mask & 1 != 0 ? populated : nil
        configuration.snippetGroup2 = mask & 2 != 0 ? populated : nil
        configuration.snippetGroup3 = mask & 4 != 0 ? populated : nil
        configuration.snippetGroup4 = mask & 8 != 0 ? populated : nil
        let entry = ShortcutWidgetTimelineEntry(date: .now, configuration: configuration, themer: themer)
        let view = ShortcutWidgetContent(entry: entry, widgetFamily: family)
          .padding(12)
          .frame(width: size.width, height: size.height)
        let renderer = ImageRenderer(content: view)
        renderer.scale = 2
        guard let png = renderer.uiImage?.pngData() else { fatalError("Could not render shortcuts \(mask)") }
        if mask == 0 || mask == 15 {
          try! png.write(to: directory.appendingPathComponent("shortcuts-\(family.rawValue)-\(mask).png"))
        }
        checks.append("shortcuts/\(family.rawValue)/mask-\(mask)")
      }
    }
    let defaults = UserDefaults(suiteName: "group.com.wavelinkllc.snippeta.shared")!
    let oldValue = defaults.string(forKey: "snippetGroups")
    defer { if let oldValue { defaults.set(oldValue, forKey: "snippetGroups") } else { defaults.removeObject(forKey: "snippetGroups") } }
    defaults.set("[{\"id\":\"keep\",\"type\":1,\"source\":\"On device\",\"title\":\"Saved replies\",\"content\":\"\",\"color_id\":1,\"order_index\":0},{\"id\":\"other\",\"type\":1,\"source\":\"On device\",\"title\":\"Other\",\"content\":\"\",\"color_id\":2,\"order_index\":1}]", forKey: "snippetGroups")
    let query = SnippetGroupQuery()
    let selected = try! await query.entities(for: ["keep"])
    precondition(selected.map(\.id) == ["keep"])
    checks.append("query/only-requested-group")
    let deleted = try! await query.entities(for: ["deleted"])
    precondition(deleted.isEmpty)
    checks.append("query/deleted-group")
    let empty = try! await query.entities(for: [])
    precondition(empty.isEmpty)
    checks.append("query/empty-identifiers")
    let result: [String: Any] = ["passed": checks.count, "checks": checks, "scope": "Production SwiftUI body rendering and entity resolution; WidgetKit gallery and timeline integration require separate checks."]
    try! JSONSerialization.data(withJSONObject: result, options: [.prettyPrinted, .sortedKeys])
      .write(to: directory.appendingPathComponent("widget-tests.json"))
  }
}
