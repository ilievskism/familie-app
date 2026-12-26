// Starscream 4.0.8 (Apache-2.0). Egen WebSocket-motor over TLS på iOS 12.
import Foundation
import Starscream

enum Channel: String, CaseIterable {
    case cam, call
}

// Phoenix v1 som web/live.js og web/call.js, begge private temaer på én forbindelse.
final class Realtime {
    private var socket: WebSocket?
    private var family = ""
    private var token = ""
    private var ref = 0
    private var joins: [Channel: String] = [:]
    private var heartbeat: String?
    private var deadline = Date.distantFuture
    private var retryAt = Date.distantPast
    private var backoff = 1
    private var queue: [(Channel, JSON, Date)] = []
    private let keys = Dictionary(uniqueKeysWithValues: Channel.allCases.map { channel in
        (channel, String(UUID().uuidString.prefix(8)).lowercased())
    })
    private(set) var online = false
    var changed: (() -> Void)?
    var received: ((Channel, JSON) -> Void)?

    private func topic(_ channel: Channel) -> String {
        "realtime:" + channel.rawValue + ":" + family
    }

    func start(family: String, token: String) {
        if self.family != family { stop() }
        self.family = family
        let updated = token != self.token
        self.token = token
        if online && updated {
            for channel in Channel.allCases {
                send(topic(channel), "access_token", ["access_token": token])
            }
        } else if updated && socket != nil {
            reset()
        }
        tick()
    }

    func stop() {
        family = ""
        token = ""
        queue.removeAll()
        reset()
        retryAt = .distantPast
        backoff = 1
    }

    private func reset() {
        let old = socket
        socket = nil
        old?.onEvent = nil
        old?.disconnect()
        heartbeat = nil
        joins.removeAll()
        retryAt = Date().addingTimeInterval(Double(backoff))
        backoff = min(backoff * 2, 15)
        if online { online = false; changed?() }
    }

    func tick() {
        guard !family.isEmpty else { return }
        if socket == nil {
            guard Date() >= retryAt else { return }
            let path = "wss://\(Backend.host)/realtime/v1/websocket?apikey=\(Backend.key)&vsn=1.0.0"
            guard let url = URL(string: path) else { return }
            let ws = WebSocket(request: URLRequest(url: url, timeoutInterval: 12), useCustomEngine: true)
            socket = ws
            deadline = Date().addingTimeInterval(16)
            ws.onEvent = { [weak self, weak ws] event in
                guard let self = self, let ws = ws, self.socket === ws else { return }
                switch event {
                case .connected:
                    let config: JSON = ["broadcast": ["self": false, "ack": false],
                                        "presence": ["key": ""], "private": true]
                    for channel in Channel.allCases {
                        self.joins[channel] = self.send(self.topic(channel), "phx_join",
                                                       ["config": config, "access_token": self.token])
                    }
                case .text(let text): self.read(Data(text.utf8))
                case .binary(let data): self.read(data)
                case .cancelled, .disconnected, .error, .peerClosed, .viabilityChanged(false):
                    self.reset()
                default: break
                }
            }
            ws.connect()
        } else if Date() >= deadline {
            guard online, heartbeat == nil else { reset(); return }
            heartbeat = send("phoenix", "heartbeat", [:])
            deadline = Date().addingTimeInterval(25)
        }
    }

    @discardableResult
    private func send(_ topic: String, _ event: String, _ payload: JSON) -> String {
        ref += 1
        let id = String(ref)
        var message: JSON = ["topic": topic, "event": event, "payload": payload, "ref": id]
        if event == "phx_join" { message["join_ref"] = id }
        if let data = try? JSONSerialization.data(withJSONObject: message),
           let text = String(data: data, encoding: .utf8) { socket?.write(string: text) }
        return id
    }

    func broadcast(_ channel: Channel, _ payload: JSON) {
        guard !family.isEmpty else { return }
        guard online else {
            // Behold kortvarige ICE/SDP-meldinger ved nettbytte, aldri gamle anrop.
            if queue.count < 128 { queue.append((channel, payload, Date())) }
            return
        }
        var signal = payload
        signal["from"] = keys[channel]
        send(topic(channel), "broadcast", ["type": "broadcast", "event": "sig", "payload": signal])
    }

    func discard(_ channel: Channel) {
        queue.removeAll { $0.0 == channel }
    }

    private func read(_ data: Data) {
        guard let m = try? JSONSerialization.jsonObject(with: data) as? JSON,
              let event = m["event"] as? String, let name = m["topic"] as? String,
              let body = m["payload"] as? JSON else { return }
        let id = m["ref"] as? String
        if name == "phoenix" && event == "phx_reply" && id == heartbeat {
            heartbeat = nil
            return
        }
        guard let channel = Channel.allCases.first(where: { topic($0) == name }) else { return }
        switch event {
        case "phx_error", "phx_close": reset()
        case "system":
            if body["status"] as? String == "error" { reset() }
        case "phx_reply":
            guard body["status"] as? String == "ok" else { reset(); return }
            guard let id = id, joins[channel] == id else { return }
            joins.removeValue(forKey: channel)
            if joins.isEmpty {
                online = true
                backoff = 1
                deadline = Date().addingTimeInterval(25)
                for (key, payload, time) in queue where Date().timeIntervalSince(time) < 15 {
                    broadcast(key, payload)
                }
                queue.removeAll()
                changed?()
            }
        case "broadcast":
            guard body["event"] as? String == "sig", let p = body["payload"] as? JSON,
                  let from = p["from"] as? String, !from.isEmpty, from != keys[channel] else { return }
            let to = p["to"] as? String ?? "*"
            if to == "*" || to == keys[channel] { received?(channel, p) }
        default: break
        }
    }
}
