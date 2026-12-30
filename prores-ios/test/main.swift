import AVFoundation
import Foundation

// Kjører den samme konverteringskoden som appen, på ekte ProRes-filer.
let dir = URL(fileURLWithPath: CommandLine.arguments[1])
var failures = 0
for name in ["sdr4k", "hdr", "alfa", "staaende"] {
    for q in Quality.allCases {
        let asset = AVURLAsset(url: dir.appendingPathComponent(name + ".mov"))
        let out = dir.appendingPathComponent("\(name)-\(q.rawValue).mp4")
        do {
            let info = try await Converter.inspect(asset)
            let t = Date()
            try await Converter.convert(asset, info: info, quality: q, to: out) { _ in }
            print("OK \(name) \(q.rawValue) | \(info.summary) | \(String(format: "%.1f", Date().timeIntervalSince(t))) s")
        } catch {
            failures += 1
            print("FEIL \(name) \(q.rawValue): \(error)")
        }
    }
}
do {
    _ = try await Converter.inspect(AVURLAsset(url: dir.appendingPathComponent("ikkeprores.mov")))
    failures += 1; print("FEIL: H.264 ble godtatt som ProRes")
} catch { print("OK avvist: \(error.localizedDescription)") }
exit(failures == 0 ? 0 : 1)
