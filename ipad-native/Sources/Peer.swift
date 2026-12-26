// WebRTC M159 (BSD)
import Foundation
import WebRTC

// Én forbindelse per seer eller samtale. Alle tilstandsendringer går på hovedkøen.
final class Peer: NSObject, RTCPeerConnectionDelegate {
    private let pc: RTCPeerConnection
    private let constraints: RTCMediaConstraints
    private var pending: [RTCIceCandidate] = []
    private var localICE: [JSON] = []
    private var sentSDP = false
    private var closed = false
    private var timeout: Timer?
    private var recovery: Timer?
    var initiateRestart = false
    private(set) var connected = false
    private(set) var remote: RTCVideoTrack?
    var show = false
    var name = ""
    var signal: ((JSON) -> Void)?
    var changed: (() -> Void)?
    var failed: (() -> Void)?

    init?(media: Media, video: Bool) {
        let config = RTCConfiguration()
        config.sdpSemantics = .unifiedPlan
        config.enableImplicitRollback = true
        config.iceServers = [
            "stun:stun.l.google.com:19302",
            "stun:stun1.l.google.com:19302",
            "stun:stun.cloudflare.com:3478"
        ].map { RTCIceServer(urlStrings: [$0]) }
        let options = RTCMediaConstraints(mandatoryConstraints: nil, optionalConstraints: nil)
        constraints = options
        guard let connection = media.factory.peerConnection(with: config, constraints: options,
                                                             delegate: nil) else { return nil }
        pc = connection
        super.init()
        pc.delegate = self
        pc.add(media.audio, streamIds: ["station"])
        if video { pc.add(media.video, streamIds: ["station"]) }
        expire(after: 30)
    }

    private func expire(after seconds: TimeInterval) {
        timeout?.invalidate()
        timeout = Timer.scheduledTimer(withTimeInterval: seconds, repeats: false) { [weak self] _ in
            self?.failed?()
        }
    }

    func close() {
        guard !closed else { return }
        closed = true
        timeout?.invalidate()
        recovery?.invalidate()
        pc.delegate = nil
        pc.close()
        remote = nil
    }

    func offer(restart: Bool = false) {
        guard !closed, pc.signalingState == .stable else { return }
        if restart {
            recovery?.invalidate()
            pc.restartIce()
        }
        sentSDP = false
        pc.offer(for: constraints) { [weak self] sdp, _ in
            DispatchQueue.main.async { self?.publish(sdp, "offer") }
        }
    }

    private func publish(_ sdp: RTCSessionDescription?, _ type: String) {
        guard !closed else { return }
        guard let sdp = sdp else { failed?(); return }
        pc.setLocalDescription(sdp) { [weak self] error in
            DispatchQueue.main.async {
                guard let self = self, !self.closed else { return }
                guard error == nil else { self.failed?(); return }
                self.signal?(["t": type, "sdp": ["type": type, "sdp": sdp.sdp]])
                self.sentSDP = true
                self.localICE.forEach { self.signal?($0) }
                self.localICE.removeAll()
            }
        }
    }

    func receive(_ p: JSON) {
        guard !closed, let type = p["t"] as? String else { return }
        if type == "ice" {
            guard let c = p["c"] as? JSON, let line = c["candidate"] as? String, !line.isEmpty else { return }
            let ice = RTCIceCandidate(sdp: line, sdpMLineIndex: (c["sdpMLineIndex"] as? NSNumber)?.int32Value ?? 0,
                                      sdpMid: c["sdpMid"] as? String)
            if pc.remoteDescription != nil { pc.add(ice) { _ in } }
            else if pending.count < 128 { pending.append(ice) }
            return
        }
        guard type == "offer" || type == "answer", let body = p["sdp"] as? JSON,
              body["type"] as? String == type, let text = body["sdp"] as? String else { return }
        let offer = type == "offer"
        if offer { sentSDP = false }
        let sdp = RTCSessionDescription(type: offer ? .offer : .answer, sdp: text)
        pc.setRemoteDescription(sdp) { [weak self] error in
            DispatchQueue.main.async {
                guard let self = self, !self.closed else { return }
                guard error == nil else { self.failed?(); return }
                self.pending.forEach { ice in self.pc.add(ice) { _ in } }
                self.pending.removeAll()
                if offer {
                    self.pc.answer(for: self.constraints) { [weak self] answer, _ in
                        DispatchQueue.main.async { self?.publish(answer, "answer") }
                    }
                }
            }
        }
    }

    func peerConnection(_ pc: RTCPeerConnection, didGenerate candidate: RTCIceCandidate) {
        DispatchQueue.main.async { [weak self] in
            guard let self = self, !self.closed else { return }
            let c: JSON = ["candidate": candidate.sdp, "sdpMid": candidate.sdpMid as Any? ?? NSNull(),
                           "sdpMLineIndex": candidate.sdpMLineIndex]
            let p: JSON = ["t": "ice", "c": c]
            if self.sentSDP { self.signal?(p) } else { self.localICE.append(p) }
        }
    }

    func peerConnection(_ pc: RTCPeerConnection, didChange newState: RTCIceConnectionState) {
        DispatchQueue.main.async { [weak self] in
            guard let self = self, !self.closed else { return }
            switch newState {
            case .completed, .connected:
                self.connected = true
                self.recovery?.invalidate()
                self.timeout?.invalidate()
            case .disconnected, .failed:
                self.connected = false
                self.expire(after: 15)
                if self.initiateRestart {
                    self.recovery?.invalidate()
                    self.recovery = Timer.scheduledTimer(withTimeInterval: 4, repeats: false) { [weak self] _ in
                        self?.offer(restart: true)
                    }
                }
            default: return
            }
            self.changed?()
        }
    }

    private func display(_ track: RTCVideoTrack?) {
        DispatchQueue.main.async { [weak self] in
            guard let self = self, !self.closed, let track = track else { return }
            self.remote = track
            self.changed?()
        }
    }

    func peerConnection(_ pc: RTCPeerConnection, didAdd receiver: RTCRtpReceiver, streams: [RTCMediaStream]) {
        display(receiver.track as? RTCVideoTrack)
    }

    func peerConnection(_ pc: RTCPeerConnection, didAdd stream: RTCMediaStream) {
        display(stream.videoTracks.first)
    }

    func peerConnection(_ pc: RTCPeerConnection, didRemove stream: RTCMediaStream) {}
    func peerConnectionShouldNegotiate(_ pc: RTCPeerConnection) {}
    func peerConnection(_ pc: RTCPeerConnection, didChange stateChanged: RTCSignalingState) {}
    func peerConnection(_ pc: RTCPeerConnection, didChange newState: RTCIceGatheringState) {}
    func peerConnection(_ pc: RTCPeerConnection, didRemove candidates: [RTCIceCandidate]) {}
    func peerConnection(_ pc: RTCPeerConnection, didOpen dataChannel: RTCDataChannel) {}
}
