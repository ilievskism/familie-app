import AVFoundation
import Foundation
import VideoToolbox

enum Quality: String, CaseIterable, Identifiable {
    case best, everywhere, small
    var id: String { rawValue }
    var title: String {
        switch self {
        case .best: return "Best kvalitet"
        case .everywhere: return "Spiller overalt"
        case .small: return "Liten fil"
        }
    }
    var detail: String {
        switch self {
        case .best: return "H.265, 10-bit. Beholder HDR og log."
        case .everywhere: return "H.264, 8-bit. For Instagram og eldre utstyr. HDR gjøres om til vanlig bilde."
        case .small: return "H.265, 10-bit, hardere komprimert. For å sende eller spare plass."
        }
    }
    func bitrate(pixels: Double, fps: Double) -> Int {
        let perPixel: Double = self == .small ? 0.06 : 0.25
        let cap: Double = self == .everywhere ? 135_000_000 : 200_000_000
        return Int(min(max(pixels * fps * perPixel, 2_000_000), cap))
    }
}

struct Problem: LocalizedError {
    let text: String
    init(_ text: String) { self.text = text }
    var errorDescription: String? { text }
}

struct VideoInfo {
    let track: AVAssetTrack
    let audio: [(track: AVAssetTrack, channels: Int)]
    let skippedAudio: Int
    let size: CGSize
    let transform: CGAffineTransform
    let fps: Double
    let duration: Double
    let isHDR: Bool
    let hasAlpha: Bool
    let codecName: String

    var summary: String {
        let s = Int(duration.rounded())
        let rate = String(format: "%.4g", fps)
        let time = String(format: "%d:%02d", s / 60, s % 60)
        return "\(codecName) · \(Int(size.width))×\(Int(size.height)) · \(rate) b/s · \(time)" + (isHDR ? " · HDR" : "")
    }

    func outputBytes(_ q: Quality) -> Int64 {
        let bits = Double(q.bitrate(pixels: Double(size.width * size.height), fps: fps)) + Double(audio.count) * 256_000
        return Int64(bits * duration / 8)
    }
}

private func fourCC(_ s: String) -> FourCharCode { s.utf8.reduce(0) { $0 << 8 | FourCharCode($1) } }

enum Converter {
    private static let proRes: [FourCharCode: String] = [
        fourCC("apco"): "ProRes 422 Proxy", fourCC("apcs"): "ProRes 422 LT", fourCC("apcn"): "ProRes 422",
        fourCC("apch"): "ProRes 422 HQ", fourCC("ap4h"): "ProRes 4444", fourCC("ap4x"): "ProRes 4444 XQ",
    ]

    static func inspect(_ asset: AVAsset) async throws -> VideoInfo {
        guard let track = try await asset.loadTracks(withMediaType: .video).first,
              let format = try await track.load(.formatDescriptions).first
        else { throw Problem("Filen har ikke noe bilde") }
        let code = CMFormatDescriptionGetMediaSubType(format)
        if code == fourCC("aprn") || code == fourCC("aprh") {
            throw Problem("ProRes RAW må fremkalles i DaVinci Resolve først")
        }
        guard let name = proRes[code] else { throw Problem("Dette er ikke en ProRes-video") }

        let (size, transform, fps) = try await track.load(.naturalSize, .preferredTransform, .nominalFrameRate)
        let duration = try await asset.load(.duration).seconds
        guard duration.isFinite, duration > 0 else { throw Problem("Kan ikke lese lengden på videoen") }

        let transfer = CMFormatDescriptionGetExtension(format, extensionKey: kCMFormatDescriptionExtension_TransferFunction) as? String
        let hdr = transfer == (kCMFormatDescriptionTransferFunction_ITU_R_2100_HLG as String)
            || transfer == (kCMFormatDescriptionTransferFunction_SMPTE_ST_2084_PQ as String)

        var audio: [(track: AVAssetTrack, channels: Int)] = []
        var skipped = 0
        for a in try await asset.loadTracks(withMediaType: .audio) {
            guard let f = try await a.load(.formatDescriptions).first,
                  CMFormatDescriptionGetMediaSubType(f) != fourCC("apac"),  // romlyd kan ikke ligge som AAC
                  let d = CMAudioFormatDescriptionGetStreamBasicDescription(f)?.pointee
            else { skipped += 1; continue }
            audio.append((a, max(1, Int(d.mChannelsPerFrame))))
        }
        return VideoInfo(track: track, audio: audio, skippedAudio: skipped, size: size, transform: transform,
                         fps: fps > 0 ? Double(fps) : 30, duration: duration, isHDR: hdr,
                         hasAlpha: code == fourCC("ap4h") || code == fourCC("ap4x"), codecName: name)
    }

    static func convert(_ asset: AVAsset, info: VideoInfo, quality: Quality, to url: URL,
                        progress: @escaping @Sendable (Double) -> Void) async throws {
        try? FileManager.default.removeItem(at: url)
        let reader = try AVAssetReader(asset: asset)
        let writer = try AVAssetWriter(outputURL: url, fileType: .mp4)
        writer.shouldOptimizeForNetworkUse = true

        let h264 = quality == .everywhere
        let pixelFormat = h264 ? kCVPixelFormatType_420YpCbCr8BiPlanarVideoRange : kCVPixelFormatType_420YpCbCr10BiPlanarVideoRange
        let readSettings: [String: Any] = [kCVPixelBufferPixelFormatTypeKey as String: Int(pixelFormat)]

        var outSize = info.size
        var outTransform = info.transform
        let videoOut: AVAssetReaderOutput
        if h264 && info.isHDR {
            // iOS gjør selv HDR om til SDR når komposisjonen er satt til Rec. 709
            let comp = try await AVMutableVideoComposition.videoComposition(withPropertiesOf: asset)
            comp.colorPrimaries = AVVideoColorPrimaries_ITU_R_709_2
            comp.colorTransferFunction = AVVideoTransferFunction_ITU_R_709_2
            comp.colorYCbCrMatrix = AVVideoYCbCrMatrix_ITU_R_709_2
            let o = AVAssetReaderVideoCompositionOutput(videoTracks: [info.track], videoSettings: readSettings)
            o.videoComposition = comp
            outSize = comp.renderSize
            outTransform = .identity
            videoOut = o
        } else {
            videoOut = AVAssetReaderTrackOutput(track: info.track, outputSettings: readSettings)
        }
        videoOut.alwaysCopiesSampleData = false
        guard reader.canAdd(videoOut) else { throw Problem("Telefonen kan ikke lese denne videoen") }
        reader.add(videoOut)

        let width = Int(outSize.width) / 2 * 2, height = Int(outSize.height) / 2 * 2
        let videoSettings: [String: Any] = [
            AVVideoCodecKey: h264 ? AVVideoCodecType.h264 : AVVideoCodecType.hevc,
            AVVideoWidthKey: width,
            AVVideoHeightKey: height,
            AVVideoCompressionPropertiesKey: [
                AVVideoAverageBitRateKey: quality.bitrate(pixels: Double(width * height), fps: info.fps),
                AVVideoExpectedSourceFrameRateKey: Int(info.fps.rounded()),
                AVVideoProfileLevelKey: h264 ? AVVideoProfileLevelH264HighAutoLevel : (kVTProfileLevel_HEVC_Main10_AutoLevel as String),
            ] as [String: Any],
        ]
        guard writer.canApply(outputSettings: videoSettings, forMediaType: .video) else {
            throw Problem("Telefonen støtter ikke denne kvaliteten for videoen. Prøv «Best kvalitet»")
        }
        let videoIn = AVAssetWriterInput(mediaType: .video, outputSettings: videoSettings)
        videoIn.transform = outTransform
        videoIn.expectsMediaDataInRealTime = false
        guard writer.canAdd(videoIn) else { throw Problem("Kan ikke lage MP4 av denne videoen") }
        writer.add(videoIn)

        var lanes = [Lane(output: videoOut, input: videoIn, isVideo: true)]
        for a in info.audio {
            let channels = min(2, a.channels)
            let out = AVAssetReaderTrackOutput(track: a.track, outputSettings: [
                AVFormatIDKey: kAudioFormatLinearPCM, AVSampleRateKey: 48_000, AVNumberOfChannelsKey: channels,
                AVLinearPCMBitDepthKey: 32, AVLinearPCMIsFloatKey: true,
                AVLinearPCMIsBigEndianKey: false, AVLinearPCMIsNonInterleaved: false,
            ])
            out.alwaysCopiesSampleData = false
            let input = AVAssetWriterInput(mediaType: .audio, outputSettings: [
                AVFormatIDKey: kAudioFormatMPEG4AAC, AVSampleRateKey: 48_000, AVNumberOfChannelsKey: channels,
                AVEncoderBitRateKey: channels == 1 ? 128_000 : 256_000,
            ])
            input.expectsMediaDataInRealTime = false
            guard reader.canAdd(out), writer.canAdd(input) else { throw Problem("Kan ikke lese lyden i videoen") }
            reader.add(out)
            writer.add(input)
            lanes.append(Lane(output: out, input: input, isVideo: false))
        }

        let stop = StopFlag()
        do {
            try await withTaskCancellationHandler {
                try await pump(reader: reader, writer: writer, lanes: lanes, duration: info.duration, stop: stop, progress: progress)
            } onCancel: { stop.set() }
            try await verify(url, info: info)
        } catch {
            try? FileManager.default.removeItem(at: url)
            throw error
        }
    }

    private static func pump(reader: AVAssetReader, writer: AVAssetWriter, lanes: [Lane], duration: Double,
                             stop: StopFlag, progress: @escaping @Sendable (Double) -> Void) async throws {
        try await withCheckedThrowingContinuation { (done: CheckedContinuation<Void, Error>) in
            DispatchQueue(label: "konvertering", qos: .userInitiated).async {
                func fail(_ e: Error) {
                    reader.cancelReading()
                    if writer.status == .writing { writer.cancelWriting() }
                    done.resume(throwing: e)
                }
                guard writer.startWriting() else { return fail(writer.error ?? Problem("Kan ikke starte skrivingen")) }
                guard reader.startReading() else { return fail(reader.error ?? Problem("Kan ikke starte lesingen")) }
                writer.startSession(atSourceTime: .zero)
                var lastReport = 0.0
                while lanes.contains(where: { !$0.finished }) {
                    if stop.isSet { return fail(CancellationError()) }
                    if writer.status != .writing { return fail(writer.error ?? Problem("Skrivingen stoppet")) }
                    var moved = false
                    for lane in lanes where !lane.finished && lane.input.isReadyForMoreMediaData {
                        moved = true
                        autoreleasepool {
                            guard let buffer = lane.output.copyNextSampleBuffer() else {
                                lane.finished = true
                                lane.input.markAsFinished()
                                return
                            }
                            _ = lane.input.append(buffer)
                            if lane.isVideo {
                                let p = min(1, max(0, CMSampleBufferGetPresentationTimeStamp(buffer).seconds / duration))
                                if p - lastReport >= 0.005 { lastReport = p; progress(p) }
                            }
                        }
                    }
                    if !moved { usleep(3_000) }
                }
                if reader.status == .failed { return fail(reader.error ?? Problem("Lesingen stoppet")) }
                writer.finishWriting {
                    if writer.status == .completed {
                        done.resume()
                    } else {
                        done.resume(throwing: writer.error ?? Problem("Filen ble ikke ferdig"))
                    }
                }
            }
        }
    }

    /// Leser den ferdige filen og sammenligner den med originalen.
    private static func verify(_ url: URL, info: VideoInfo) async throws {
        let out = AVURLAsset(url: url)
        let duration = try await out.load(.duration).seconds
        guard abs(duration - info.duration) <= max(0.5, info.duration * 0.005) else { throw Problem("Lengden på den ferdige filen stemmer ikke") }
        guard try await out.loadTracks(withMediaType: .video).count == 1,
              try await out.loadTracks(withMediaType: .audio).count == info.audio.count
        else { throw Problem("Et spor mangler i den ferdige filen") }
    }
}

private final class Lane: @unchecked Sendable {
    let output: AVAssetReaderOutput
    let input: AVAssetWriterInput
    let isVideo: Bool
    var finished = false
    init(output: AVAssetReaderOutput, input: AVAssetWriterInput, isVideo: Bool) {
        self.output = output; self.input = input; self.isVideo = isVideo
    }
}

private final class StopFlag: @unchecked Sendable {
    private let lock = NSLock()
    private var value = false
    var isSet: Bool { lock.lock(); defer { lock.unlock() }; return value }
    func set() { lock.lock(); value = true; lock.unlock() }
}
