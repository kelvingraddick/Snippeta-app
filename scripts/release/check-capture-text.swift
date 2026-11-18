import Foundation
import Vision

let input = URL(fileURLWithPath: CommandLine.arguments[1])
let language = CommandLine.arguments[2]
let languages = ["en": "en-US", "fr": "fr-FR", "de": "de-DE", "ja": "ja-JP", "pt": "pt-BR", "es": "es-ES"]
let request = VNRecognizeTextRequest()
request.recognitionLevel = .accurate
request.usesLanguageCorrection = false
request.recognitionLanguages = language == "en" ? ["en-US"] : [languages[language]!, "en-US"]
try VNImageRequestHandler(url: input).perform([request])
let results = (request.results ?? []).compactMap { observation -> [String: Any]? in
  guard let text = observation.topCandidates(1).first else { return nil }
  return ["text": text.string, "confidence": text.confidence,
          "x": observation.boundingBox.minX, "y": observation.boundingBox.minY,
          "width": observation.boundingBox.width, "height": observation.boundingBox.height]
}
let data = try JSONSerialization.data(withJSONObject: results, options: [.sortedKeys])
print(String(data: data, encoding: .utf8)!)
