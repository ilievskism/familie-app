import Foundation
import AudioToolbox
import WebRTC

final class Call {
    enum Phase { case incoming, outgoing, live }
    let id: String
    let name: String
    let caller: Bool
    var address: String
    var phase: Phase
    var video: Bool
    var peer: Peer?
    let expires = Date().addingTimeInterval(45)

    init(id: String, name: String, video: Bool, from: String? = nil) {
        self.id = id
        self.name = name
        self.video = video
        address = from ?? "*"
        caller = from == nil
        phase = caller ? .outgoing : .incoming
    }
}

final class Station {
    let media = Media()
    let family = Family()
    let rt = Realtime()
    private var active = false
    private var timer: Timer?
    private var nextHere = Date.distantPast
    private var nextRoster = Date.distantPast
    private var nextCameraRetry = Date.distantPast
    private var disconnected: Date?
    private(set) var viewers: [String: Peer] = [:]
    private(set) var monitor = false
    private(set) var muted = false
    private(set) var call: Call?
    private(set) var problem: CopyKey?
    var changed: (() -> Void)?
    var reaction: ((String) -> Void)?
    var sharing: Bool { monitor && call?.phase != .live }
    var remote: RTCVideoTrack? {
        if let call = call { return call.peer?.remote }
        return viewers.values.first { $0.show && $0.remote != nil }?.remote
    }

    init() {
        family.completed = { [weak self] error in
            guard let self = self else { return }
            self.problem = error
            self.nextRoster = Date().addingTimeInterval(error == nil ? 180 : 15)
            if self.family.me == nil {
                self.monitor = false
                self.teardown()
            } else if self.active, let id = self.family.family, let token = self.family.token {
                self.rt.start(family: id, token: token)
            }
            self.changed?()
        }
        media.changed = { [weak self] in
            guard let self = self else { return }
            if !self.media.ready {
                self.nextCameraRetry = Date().addingTimeInterval(12)
                self.monitor = false
                self.stopViewers()
                self.end()
            } else { self.announce() }
            self.changed?()
        }
        rt.changed = { [weak self] in
            guard let self = self else { return }
            if self.rt.online {
                self.disconnected = nil
                self.announce()
                if let call = self.call, call.caller, call.peer?.connected == false {
                    call.peer?.offer(restart: true)
                }
            } else { self.disconnected = Date() }
            self.changed?()
        }
        rt.received = { [weak self] channel, message in
            guard let self = self, self.active, self.media.ready, self.family.me != nil,
                  let type = message["t"] as? String, let from = message["from"] as? String else { return }
            switch channel {
            case .cam: self.cameraSignal(type, from, message)
            case .call: self.callSignal(type, from, message)
            }
        }
    }

    func resume() {
        media.resume()
        guard !active else { return }
        active = true
        nextRoster = .distantPast
        tick()
        timer = Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { [weak self] _ in self?.tick() }
        changed?()
    }

    func suspend() {
        active = false
        timer?.invalidate()
        teardown()
        media.suspend()
    }

    private func teardown() {
        if call != nil { end() }
        stopViewers()
        rt.stop()
    }

    private func tick() {
        let now = Date()
        if media.unavailable && now >= nextCameraRetry { media.resume() }
        if now >= nextRoster || (family.expiring && problem == nil) {
            family.open()
        }
        rt.tick()
        if let lost = disconnected, now.timeIntervalSince(lost) > 20 {
            disconnected = nil
            stopViewers()
            if call != nil { end() }
        }
        if now >= nextHere { announce() }
        if let call = call, call.phase != .live && now >= call.expires { end() }
    }

    func join(_ raw: String) {
        let code = raw.trimmingCharacters(in: .whitespacesAndNewlines).uppercased()
        guard (6...16).contains(code.count) else { problem = .badCode; changed?(); return }
        problem = nil
        family.open(code: code)
        changed?()
    }

    func toggleMonitor() {
        guard call == nil, media.ready else { return }
        monitor.toggle()
        muted = false
        if monitor { announce() } else { stopViewers() }
        updateAudio()
        changed?()
    }

    private func updateAudio() {
        media.audio.isEnabled = !muted && active && (call?.phase == .live || (sharing && !viewers.isEmpty))
    }

    func mute() {
        muted.toggle()
        updateAudio()
        changed?()
    }

    private func announce(_ to: String = "*") {
        guard active, sharing, media.ready, rt.online, let me = family.me else { return }
        if to == "*" { nextHere = Date().addingTimeInterval(4) }
        rt.broadcast(.cam, ["t": "here", "to": to, "member": me.id, "name": me.name, "mode": "sleep"])
    }

    private func stopViewers() {
        rt.discard(.cam)
        if rt.online { rt.broadcast(.cam, ["t": "gone", "to": "*"]) }
        viewers.values.forEach { $0.close() }
        viewers.removeAll()
        updateAudio()
    }

    private func drop(_ from: String) {
        viewers.removeValue(forKey: from)?.close()
        updateAudio()
        changed?()
    }

    private func cameraSignal(_ type: String, _ from: String, _ p: JSON) {
        guard sharing else { return }
        switch type {
        case "who": announce(from)
        case "offer":
            drop(from)
            guard let peer = Peer(media: media, video: true) else { return }
            viewers[from] = peer
            peer.name = p["name"] as? String ?? ""
            peer.changed = { [weak self] in self?.changed?() }
            peer.failed = { [weak self] in self?.drop(from) }
            peer.signal = { [weak self] signal in
                var out = signal
                out["to"] = from
                self?.rt.broadcast(.cam, out)
            }
            updateAudio()
            peer.receive(p)
            changed?()
        case "ice": viewers[from]?.receive(p)
        case "bye": drop(from)
        case "show":
            viewers[from]?.show = p["on"] as? Bool ?? false
            changed?()
        case "talk":
            // Web aktiverer selv lydsporet med replaceTrack.
            if p["on"] as? Bool == true { reaction?("🎙 " + (viewers[from]?.name ?? "")) }
        case "ping":
            AudioServicesPlaySystemSound(1007)
            reaction?("📣 " + (p["name"] as? String ?? ""))
        case "react": reaction?(p["e"] as? String ?? "💜")
        default: break
        }
    }

    func dial(_ target: Member?, video: Bool) {
        guard call == nil, !monitor, rt.online, media.ready, let me = family.me else { return }
        let id = "c" + String(Int64(Date().timeIntervalSince1970 * 1000), radix: 36)
        call = Call(id: id, name: target?.name ?? tr(.everyone), video: video)
        rt.broadcast(.call, ["t": "ring", "to": "*", "callId": id, "fromId": me.id,
                             "fromName": me.name, "toId": target?.id ?? "*", "video": video])
        changed?()
    }

    func answer(video: Bool) {
        guard let call = call, call.phase == .incoming, rt.online else { return }
        call.video = video && call.video
        guard connect(call) else { return }
        send(["t": "accept", "video": call.video])
        send(["t": "ready"])
    }

    private func send(_ p: JSON) {
        guard let call = call else { return }
        var out = p
        out["to"] = call.address
        out["callId"] = call.id
        rt.broadcast(.call, out)
    }

    private var monitorMuted = false

    private func connect(_ call: Call) -> Bool {
        guard let peer = Peer(media: media, video: call.video) else { end(); return false }
        monitorMuted = muted
        if monitor { stopViewers() }
        call.phase = .live
        call.peer = peer
        peer.initiateRestart = call.caller
        muted = false
        updateAudio()
        peer.signal = { [weak self] in self?.send($0) }
        peer.failed = { [weak self] in
            self?.end()
            self?.reaction?(tr(.failed))
        }
        peer.changed = { [weak self] in self?.changed?() }
        changed?()
        return true
    }

    func end(silent: Bool = false) {
        guard let ending = call else { return }
        rt.discard(.call)
        if !silent { send(["t": ending.phase == .incoming ? "reject" : "hangup"]) }
        ending.peer?.close()
        call = nil
        if ending.phase == .live { muted = monitor && monitorMuted }
        updateAudio()
        announce()
        changed?()
    }

    private func callSignal(_ type: String, _ from: String, _ p: JSON) {
        guard let id = p["callId"] as? String, !id.isEmpty, let me = family.me else { return }
        if type == "ring" {
            let target = p["toId"] as? String ?? "*"
            guard call == nil, p["fromId"] as? String != me.id, target == "*" || target == me.id else { return }
            call = Call(id: id, name: p["fromName"] as? String ?? tr(.everyone),
                        video: p["video"] as? Bool ?? false, from: from)
            AudioServicesPlaySystemSound(1007)
            changed?()
            return
        }
        guard let call = call, id == call.id, call.address == "*" || call.address == from else { return }
        switch type {
        case "accept" where call.phase == .outgoing:
            call.address = from
            if p["video"] as? Bool == false { call.video = false }
            if connect(call) { call.peer?.offer() }
        case "reject", "hangup": end(silent: true)
        case "ice", "answer", "offer": call.peer?.receive(p)
        // accept starter tilbudet med én gang, så ready skal ikke utløse et ekstra tilbud.
        default: break
        }
    }
}
