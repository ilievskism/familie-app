import Foundation
import Security

typealias JSON = [String: Any]

enum Backend {
    static let host = "bmldxyvrnuyvcpzphruz.supabase.co"
    // Offentlig klientnøkkel fra lib/config.js. Privat kanal krever også brukerens JWT.
    static let key = "sb_publishable_kgHR0Fiq38KhLXf-ofukDg_RdZX1BHA"
}

struct Member: Decodable {
    let id: String
    let name: String
    let role: String
    let user_id: String?
}

private struct Login: Codable {
    let token: String
    let refresh: String
    let expires: TimeInterval
    let uid: String
    var family: String?

    static let query: JSON = [
        kSecClass as String: kSecClassGenericPassword,
        kSecAttrService as String: "com.ilievskism.familie.ipad",
        kSecAttrAccount as String: "station"
    ]

    static func load() -> Login? {
        var q = query
        q[kSecReturnData as String] = true
        var value: CFTypeRef?
        guard SecItemCopyMatching(q as CFDictionary, &value) == errSecSuccess,
              let data = value as? Data else { return nil }
        return try? JSONDecoder().decode(Login.self, from: data)
    }

    func save() -> Bool {
        guard let data = try? JSONEncoder().encode(self) else { return false }
        let attributes: JSON = [kSecValueData as String: data,
                                kSecAttrAccessible as String: kSecAttrAccessibleWhenUnlockedThisDeviceOnly]
        let result = SecItemUpdate(Login.query as CFDictionary, attributes as CFDictionary)
        if result == errSecItemNotFound {
            let item = Login.query.merging(attributes) { _, new in new }
            return SecItemAdd(item as CFDictionary, nil) == errSecSuccess
        }
        return result == errSecSuccess
    }
}

// Kun én operasjon om gangen, også ved rotering av refresh_token.
final class Family {
    private var login = Login.load()
    private let http = URLSession(configuration: .ephemeral)
    private(set) var busy = false
    private(set) var members: [Member] = []
    private(set) var me: Member?
    var family: String? { login?.family }
    var token: String? { login?.token }
    var expiring: Bool { (login?.expires ?? 0) < Date().timeIntervalSince1970 + 120 }
    var completed: ((CopyKey?) -> Void)?

    func open(code: String? = nil) {
        guard !busy, code != nil || family != nil else { return }
        busy = true
        authenticate(force: false) { [weak self] in
            guard let self = self else { return }
            if let code = code { self.peek(code) } else { self.roster() }
        }
    }

    private func finish(_ error: CopyKey? = nil) {
        busy = false
        completed?(error)
    }

    private func forget() {
        login = nil
        SecItemDelete(Login.query as CFDictionary)
        me = nil
        members = []
        finish(.expired)
    }

    private func authenticate(force: Bool, then: @escaping () -> Void) {
        if !force && !expiring { then(); return }
        let path: String
        let body: JSON
        if let login = login {
            path = "/auth/v1/token?grant_type=refresh_token"
            body = ["refresh_token": login.refresh]
        } else {
            path = "/auth/v1/signup"
            body = ["data": ["client": "web"]]
        }
        request(path, body) { data in
            guard let obj = try? JSONSerialization.jsonObject(with: data) as? JSON,
                  let access = obj["access_token"] as? String,
                  let refresh = obj["refresh_token"] as? String,
                  let id = (obj["user"] as? JSON)?["id"] as? String ?? self.login?.uid else {
                self.finish(.network)
                return
            }
            let expiry = obj["expires_at"] as? Double ??
                (Date().timeIntervalSince1970 + (obj["expires_in"] as? Double ?? 3600))
            self.login = Login(token: access, refresh: refresh, expires: expiry,
                               uid: id, family: self.family)
            guard self.login?.save() == true else { self.finish(.storage); return }
            then()
        }
    }

    private func peek(_ code: String) {
        request("/rest/v1/rpc/peek_invite", ["p_code": code]) { data in
            guard let peek = try? JSONSerialization.jsonObject(with: data) as? JSON else {
                self.finish(.badCode)
                return
            }
            let open = peek["open"] as? [JSON] ?? []
            var args: JSON = ["p_code": code, "p_member_id": NSNull(), "p_me": NSNull()]
            if let slot = open.first(where: { $0["role"] as? String == "home" })?["id"] as? String {
                args["p_member_id"] = slot
            } else {
                args["p_me"] = ["name": tr(.home), "role": "home", "avatar": "🏠",
                                "lang": Language.current.rawValue, "color": "#d6f3df"]
            }
            self.request("/rest/v1/rpc/join_family", args) { data in
                guard let id = try? JSONDecoder().decode(String.self, from: data),
                      UUID(uuidString: id) != nil else { self.finish(.badCode); return }
                self.login?.family = id
                guard self.login?.save() == true else { self.finish(.storage); return }
                self.roster()
            }
        }
    }

    private func roster() {
        guard let id = family, let uid = login?.uid else { finish(.expired); return }
        request("/rest/v1/members?family_id=eq.\(id)&select=id,name,role,user_id&order=created_at") { data in
            guard let rows = try? JSONDecoder().decode([Member].self, from: data) else {
                self.finish(.network)
                return
            }
            guard let home = rows.first(where: { $0.user_id == uid && $0.role == "home" }) else {
                self.forget()
                return
            }
            self.members = rows.filter { $0.role != "home" }
            self.me = home
            self.finish()
        }
    }

    private func request(_ path: String, _ body: JSON? = nil, retry: Bool = true,
                         success: @escaping (Data) -> Void) {
        guard let url = URL(string: "https://" + Backend.host + path) else { finish(.network); return }
        var req = URLRequest(url: url, timeoutInterval: 18)
        req.setValue(Backend.key, forHTTPHeaderField: "apikey")
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        let auth = path.hasPrefix("/auth/")
        if !auth, let token = token { req.setValue("Bearer " + token, forHTTPHeaderField: "Authorization") }
        if let body = body {
            req.httpMethod = "POST"
            req.httpBody = try? JSONSerialization.data(withJSONObject: body)
        }
        http.dataTask(with: req) { data, response, _ in
            DispatchQueue.main.async {
                let status = (response as? HTTPURLResponse)?.statusCode ?? 0
                if (200..<300).contains(status), let data = data {
                    success(data)
                } else if !auth && status == 401 && retry {
                    self.authenticate(force: true) { self.request(path, body, retry: false, success: success) }
                } else if auth && self.login != nil && [400, 401, 403].contains(status) {
                    self.forget()
                } else {
                    self.finish(!auth && status == 400 ? .badCode : .network)
                }
            }
        }.resume()
    }
}
