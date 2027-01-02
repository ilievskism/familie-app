// WebRTC M159 (BSD)
import AVFoundation
import WebRTC

final class Media {
    let factory: RTCPeerConnectionFactory
    let video: RTCVideoTrack
    let audio: RTCAudioTrack
    private let camera: RTCCameraVideoCapturer
    private(set) var front = true
    private(set) var ready = false
    private(set) var denied = false
    private(set) var unavailable = false
    private var asking = false
    private var starting = false
    private var generation = 0
    private var active = false
    var changed: (() -> Void)?

    init() {
        RTCInitializeSSL()
        let f = RTCPeerConnectionFactory(encoderFactory: RTCDefaultVideoEncoderFactory(),
                                         decoderFactory: RTCDefaultVideoDecoderFactory())
        factory = f
        let source = f.videoSource()
        camera = RTCCameraVideoCapturer(delegate: source)
        video = f.videoTrack(with: source, trackId: "video0")
        audio = f.audioTrack(withTrackId: "audio0")
        audio.isEnabled = false
        video.isEnabled = false
    }

    func resume() {
        active = true
        guard !asking else { return }
        for kind in [AVMediaType.video, .audio] where AVCaptureDevice.authorizationStatus(for: kind) == .notDetermined {
            asking = true
            AVCaptureDevice.requestAccess(for: kind) { [weak self] _ in
                DispatchQueue.main.async {
                    guard let self = self else { return }
                    self.asking = false
                    if self.active { self.resume() }
                }
            }
            return
        }
        denied = AVCaptureDevice.authorizationStatus(for: .video) != .authorized ||
                 AVCaptureDevice.authorizationStatus(for: .audio) != .authorized
        if denied { ready = false; changed?(); return }
        if !ready && !starting { start() }
    }

    private func start() {
        unavailable = false
        generation += 1
        let request = generation
        let position: AVCaptureDevice.Position = front ? .front : .back
        guard let device = RTCCameraVideoCapturer.captureDevices().first(where: { $0.position == position }) else {
            failed()
            return
        }
        func distance(_ format: AVCaptureDevice.Format) -> Int {
            let size = CMVideoFormatDescriptionGetDimensions(format.formatDescription)
            return abs(Int(size.width) - 640) + abs(Int(size.height) - 480)
        }
        let formats = RTCCameraVideoCapturer.supportedFormats(for: device).filter {
            $0.videoSupportedFrameRateRanges.contains { $0.minFrameRate <= 20 && $0.maxFrameRate >= 20 }
        }
        guard let format = formats.min(by: { distance($0) < distance($1) }) else { failed(); return }
        starting = true
        camera.startCapture(with: device, format: format, fps: 20) { [weak self] error in
            DispatchQueue.main.async {
                guard let self = self, self.generation == request else { return }
                self.starting = false
                guard self.active else { return }
                guard error == nil else { self.failed(); return }
                self.ready = true
                self.video.isEnabled = true
                self.changed?()
            }
        }
    }

    private func failed() {
        ready = false
        unavailable = true
        video.isEnabled = false
        camera.stopCapture()
        changed?()
    }

    func flip() {
        guard ready, !starting else { return }
        front.toggle()
        start()
    }

    func suspend() {
        active = false
        generation += 1
        starting = false
        ready = false
        audio.isEnabled = false
        video.isEnabled = false
        camera.stopCapture()
    }
}
