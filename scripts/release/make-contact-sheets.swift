import AppKit
import ImageIO
import UniformTypeIdentifiers

let root = URL(fileURLWithPath: CommandLine.arguments[1])
let metadata = try JSONSerialization.jsonObject(with: Data(contentsOf: root.appendingPathComponent("metadata/metadata.json"))) as! [String: Any]
let scenes = ["01-saved-text", "02-keyboard", "03-organize", "04-search", "05-widgets", "06-editor"]
let locales = metadata.keys.sorted()
let preview = CommandLine.arguments.contains("--preview")
let displays = preview ? ["outer"] : ["outer", "inner"]
let width = 1926, sectionHeight = preview ? 550 : 1100
let folder = root.appendingPathComponent("contact-sheets")
try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)

func sheet(height: Int, draw: () throws -> Void) throws -> CGImage {
  let bitmap = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width * 4, space: CGColorSpace(name: CGColorSpace.sRGB)!, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)!
  NSGraphicsContext.saveGraphicsState()
  NSGraphicsContext.current = NSGraphicsContext(cgContext: bitmap, flipped: true)
  bitmap.translateBy(x: 0, y: CGFloat(height))
  bitmap.scaleBy(x: 1, y: -1)
  NSColor(srgbRed: 0.96, green: 0.95, blue: 0.93, alpha: 1).setFill()
  CGRect(x: 0, y: 0, width: width, height: height).fill()
  try draw()
  NSGraphicsContext.restoreGraphicsState()
  return bitmap.makeImage()!
}

func label(_ value: String, x: CGFloat, y: CGFloat, size: CGFloat = 20, bold: Bool = false) {
  (value as NSString).draw(at: CGPoint(x: x, y: y), withAttributes: [.font: NSFont.systemFont(ofSize: size, weight: bold ? .bold : .regular), .foregroundColor: NSColor.darkGray])
}

func drawLocale(_ locale: String, y: CGFloat) throws {
  label("Snippeta 2.10 · \(locale)" + (preview ? " · outer-display preview" : ""), x: 24, y: y + 14, size: 28, bold: true)
  for (row, pose) in displays.enumerated() {
    label(pose == "outer" ? "Outer display · 1398 × 2034" : "Inner display · 2007 × 2853", x: 24, y: y + 54 + CGFloat(row) * 510, size: 18)
    for (column, scene) in scenes.enumerated() {
      let source = root.appendingPathComponent("screenshots/\(locale)/\(pose)/\(scene).png")
      guard let image = NSImage(contentsOf: source) else { throw NSError(domain: "Missing final image \(source.path)", code: 1) }
      let rect = CGRect(x: 18 + CGFloat(column) * 318, y: y + 84 + CGFloat(row) * 510, width: 300, height: 430)
      let ratio = image.size.width / image.size.height
      let scaled = CGSize(width: min(rect.width, rect.height * ratio), height: min(rect.height, rect.width / ratio))
      image.draw(in: CGRect(x: rect.midX - scaled.width / 2, y: rect.minY, width: scaled.width, height: scaled.height), from: .zero, operation: .copy, fraction: 1, respectFlipped: true, hints: [.interpolation: NSImageInterpolation.high])
      label("\(column + 1). \(scene.dropFirst(3))", x: rect.minX, y: rect.maxY + 8, size: 17, bold: true)
    }
  }
}

func save(_ image: CGImage, url: URL) {
  let destination = CGImageDestinationCreateWithURL(url as CFURL, UTType.png.identifier as CFString, 1, nil)!
  CGImageDestinationAddImage(destination, image, nil)
  precondition(CGImageDestinationFinalize(destination))
}

for locale in locales {
  let image = try sheet(height: sectionHeight) { try drawLocale(locale, y: 0) }
  save(image, url: folder.appendingPathComponent(locale + (preview ? "-preview.png" : ".png")))
}
let master = try sheet(height: sectionHeight * locales.count) {
  for (index, locale) in locales.enumerated() { try drawLocale(locale, y: CGFloat(index * sectionHeight)) }
}
save(master, url: folder.appendingPathComponent(preview ? "outer-54-preview.png" : "all-108.png"))
print(preview ? "Created nine outer-display preview contact sheets, 54 images." : "Created nine locale contact sheets and the 108-image master.")
