import SwiftUI

@main
struct SeedSharedFixtures: App {
  var body: some Scene {
    WindowGroup {
      if CommandLine.arguments.contains("probe") {
        CoordinateProbe()
      } else {
        Text("Release screenshot fixtures")
          .task { seed() }
      }
    }
  }
  func seed() {
    let root = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
    do {
      let payload = try JSONSerialization.jsonObject(with: Data(contentsOf: root.appendingPathComponent("seed.json"))) as! [String: Any]
      let defaults = UserDefaults(suiteName: "group.com.wavelinkllc.snippeta.shared")!
      for (key, value) in payload { defaults.set(value, forKey: key) }
      defaults.synchronize()
      try Data("ready".utf8).write(to: root.appendingPathComponent("ready"))
    } catch {
      try? Data(String(describing: error).utf8).write(to: root.appendingPathComponent("error"))
    }
  }
}

struct CoordinateProbe: View {
  @State var message = "Release Studio touch probe"
  var body: some View {
    ZStack { Color.white; Text(message).foregroundStyle(.black) }
      .ignoresSafeArea()
      .contentShape(Rectangle())
      .gesture(DragGesture(minimumDistance: 0, coordinateSpace: .global).onEnded { value in
        let point = value.location
        message = "Received \(point.x), \(point.y)"
        let root = FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0]
        let result: [String: Double] = ["x": point.x, "y": point.y]
        try? JSONSerialization.data(withJSONObject: result).write(to: root.appendingPathComponent("probe-result.json"), options: .atomic)
      })
  }
}
