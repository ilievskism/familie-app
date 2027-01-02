// WebRTC M159 (BSD)
import UIKit
import WebRTC

private extension UIColor {
    convenience init(rgb: Int) {
        self.init(red: CGFloat(rgb >> 16) / 255, green: CGFloat((rgb >> 8) & 255) / 255,
                  blue: CGFloat(rgb & 255) / 255, alpha: 1)
    }
    static let midnight = UIColor(rgb: 0x0B0F1A)
    static let panel = UIColor(rgb: 0x1B2438)
    static let iris = UIColor(rgb: 0xA4ACFF)
    static let mint = UIColor(rgb: 0x74E7C0)
    static let coral = UIColor(rgb: 0xFF998A)
    static let mist = UIColor(rgb: 0xBCC6E1)
}

private final class TouchButton: UIButton {
    var action: (() -> Void)?
    override var isHighlighted: Bool {
        didSet { alpha = isHighlighted ? 0.65 : 1 }
    }
    @objc func tap() { action?() }
}

final class StationController: UIViewController, UITextFieldDelegate {
    private let station: Station
    private let sky = CAGradientLayer()
    private let head = UIStackView()
    private let scroll = UIScrollView()
    private let body = UIStackView()
    private let language = UISegmentedControl(items: ["Norsk", "Македонски", "English"])
    private let code = UITextField()
    private let clock = UILabel()
    private let local = RTCMTLVideoView(frame: .zero)
    private let distant = RTCMTLVideoView(frame: .zero)
    private var rendered: RTCVideoTrack?
    private var picker = false
    private var video = true
    private var clockTimer: Timer?
    private var keyboardInset: NSLayoutConstraint!
    private var stageHeight: NSLayoutConstraint?
    private var stageIsLarge = false
    private let timeFormat: DateFormatter = {
        let date = DateFormatter()
        date.locale = Locale(identifier: "nb_NO")
        date.dateFormat = "HH:mm"
        return date
    }()

    init(station: Station) {
        self.station = station
        super.init(nibName: nil, bundle: nil)
    }
    required init?(coder: NSCoder) { fatalError() }
    override var preferredStatusBarStyle: UIStatusBarStyle { .lightContent }

    override func viewDidLoad() {
        super.viewDidLoad()
        view.backgroundColor = .midnight
        sky.colors = [UIColor(rgb: 0x262956).cgColor, UIColor.midnight.cgColor, UIColor(rgb: 0x102335).cgColor]
        sky.startPoint = CGPoint(x: 0, y: 0)
        sky.endPoint = CGPoint(x: 0.9, y: 1)
        view.layer.insertSublayer(sky, at: 0)
        head.alignment = .center
        head.spacing = 16
        body.axis = .vertical
        body.spacing = 16
        scroll.keyboardDismissMode = .onDrag
        view.addSubview(head)
        view.addSubview(scroll)
        scroll.addSubview(body)
        [head, scroll, body].forEach { $0.translatesAutoresizingMaskIntoConstraints = false }
        let safe = view.safeAreaLayoutGuide
        let frame = scroll.frameLayoutGuide
        let content = scroll.contentLayoutGuide
        keyboardInset = scroll.bottomAnchor.constraint(equalTo: safe.bottomAnchor, constant: -14)
        let center = body.centerYAnchor.constraint(equalTo: frame.centerYAnchor)
        center.priority = .defaultLow
        let height = content.heightAnchor.constraint(equalTo: frame.heightAnchor)
        height.priority = UILayoutPriority(700)
        let top = body.topAnchor.constraint(equalTo: content.topAnchor, constant: 12)
        top.priority = UILayoutPriority(200)
        NSLayoutConstraint.activate([
            head.leadingAnchor.constraint(equalTo: safe.leadingAnchor, constant: 30),
            head.trailingAnchor.constraint(equalTo: safe.trailingAnchor, constant: -30),
            head.topAnchor.constraint(equalTo: safe.topAnchor, constant: 16),
            head.heightAnchor.constraint(equalToConstant: 54),
            scroll.topAnchor.constraint(equalTo: head.bottomAnchor, constant: 10),
            scroll.leadingAnchor.constraint(equalTo: safe.leadingAnchor, constant: 32),
            scroll.trailingAnchor.constraint(equalTo: safe.trailingAnchor, constant: -32),
            keyboardInset, content.widthAnchor.constraint(equalTo: frame.widthAnchor),
            body.leadingAnchor.constraint(equalTo: content.leadingAnchor),
            body.trailingAnchor.constraint(equalTo: content.trailingAnchor),
            body.topAnchor.constraint(greaterThanOrEqualTo: content.topAnchor, constant: 12),
            body.bottomAnchor.constraint(lessThanOrEqualTo: content.bottomAnchor, constant: -12),
            center, height, top
        ])

        language.tintColor = .iris
        language.setTitleTextAttributes([.foregroundColor: UIColor.white], for: .normal)
        language.setTitleTextAttributes([.foregroundColor: UIColor.midnight], for: .selected)
        language.selectedSegmentIndex = Language.allCases.firstIndex(of: Language.current) ?? 0
        language.addTarget(self, action: #selector(changeLanguage), for: .valueChanged)
        language.widthAnchor.constraint(equalToConstant: 308).isActive = true
        language.heightAnchor.constraint(equalToConstant: 46).isActive = true

        code.backgroundColor = .panel
        code.layer.cornerRadius = 20
        code.textColor = .white
        code.textAlignment = .center
        code.keyboardType = .asciiCapable
        code.autocorrectionType = .no
        code.autocapitalizationType = .allCharacters
        code.returnKeyType = .join
        code.keyboardAppearance = .dark
        code.font = .monospacedDigitSystemFont(ofSize: 30, weight: .semibold)
        code.delegate = self
        code.heightAnchor.constraint(equalToConstant: 76).isActive = true
        for note in [UIResponder.keyboardWillChangeFrameNotification, UIResponder.keyboardWillHideNotification] {
            NotificationCenter.default.addObserver(self, selector: #selector(keyboard(_:)), name: note, object: nil)
        }
        clock.font = .monospacedDigitSystemFont(ofSize: 76, weight: .thin)
        clock.textAlignment = .center
        clock.textColor = .white
        clock.text = timeFormat.string(from: Date())
        clockTimer = Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { [weak self] _ in
            guard let self = self else { return }
            self.clock.text = self.timeFormat.string(from: Date())
        }
        local.videoContentMode = .scaleAspectFill
        distant.videoContentMode = .scaleAspectFit
        station.media.video.add(local)
        station.changed = { [weak self] in self?.render() }
        station.reaction = { [weak self] in self?.celebrate($0) }
        render()
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        sky.frame = view.bounds
        let room = view.bounds.height - (stageIsLarge ? 320 : 400)
        stageHeight?.constant = max(230, min(view.bounds.width * 0.68, room))
    }

    @objc private func keyboard(_ note: Notification) {
        guard let rect = note.userInfo?[UIResponder.keyboardFrameEndUserInfoKey] as? CGRect else { return }
        keyboardInset.constant = note.name == UIResponder.keyboardWillHideNotification ? -14 :
            -max(14, view.bounds.height - view.convert(rect, from: nil).minY)
        view.layoutIfNeeded()
        if code.isFirstResponder { scroll.scrollRectToVisible(code.convert(code.bounds, to: scroll), animated: true) }
    }

    @objc private func changeLanguage() {
        Language.current = Language.allCases[language.selectedSegmentIndex]
        render()
    }

    func textFieldShouldReturn(_ textField: UITextField) -> Bool { join(); return true }

    private func join() {
        code.resignFirstResponder()
        station.join(code.text ?? "")
    }

    private func label(_ text: String, _ size: CGFloat = 21, _ color: UIColor = .white) -> UILabel {
        let result = UILabel()
        result.text = text
        result.textColor = color
        result.font = .systemFont(ofSize: size, weight: size >= 30 ? .bold : .medium)
        result.textAlignment = .center
        result.numberOfLines = 2
        result.adjustsFontSizeToFitWidth = true
        result.minimumScaleFactor = 0.7
        return result
    }

    private func button(_ title: String, _ tint: UIColor = .panel, enabled: Bool = true,
                        action: @escaping () -> Void) -> UIButton {
        let b = TouchButton(frame: .zero)
        b.backgroundColor = tint
        b.layer.cornerRadius = 21
        b.setTitle(title, for: .normal)
        b.setTitleColor(tint == .panel ? .white : .midnight, for: .normal)
        b.titleLabel?.font = .systemFont(ofSize: 23, weight: .bold)
        b.titleLabel?.adjustsFontSizeToFitWidth = true
        b.titleLabel?.minimumScaleFactor = 0.58
        b.contentEdgeInsets = UIEdgeInsets(top: 10, left: 14, bottom: 10, right: 14)
        b.heightAnchor.constraint(equalToConstant: 74).isActive = true
        b.action = action
        b.isEnabled = enabled
        b.alpha = enabled ? 1 : 0.45
        b.addTarget(b, action: #selector(TouchButton.tap), for: .touchUpInside)
        return b
    }

    private func row(_ items: [UIView]) {
        let stack = UIStackView(arrangedSubviews: items)
        stack.spacing = 14
        stack.distribution = .fillEqually
        body.addArrangedSubview(stack)
    }

    private func render() {
        let s = station
        let ready = s.rt.online && s.media.ready
        [body, head].forEach { stack in stack.arrangedSubviews.forEach { $0.removeFromSuperview() } }
        let brand = label("🌙  " + tr(.welcome), 24)
        brand.textAlignment = .left
        brand.setContentHuggingPriority(.defaultLow, for: .horizontal)
        head.addArrangedSubview(brand)
        if s.family.me != nil {
            code.text = nil
            let state: CopyKey = ready ? .ready : (s.rt.online ? .home : .offline)
            let status = label("  ●  " + tr(state) + "  ", 17, ready ? .mint : .coral)
            status.backgroundColor = .panel
            status.layer.cornerRadius = 19
            status.clipsToBounds = true
            status.heightAnchor.constraint(equalToConstant: 38).isActive = true
            status.setContentHuggingPriority(.required, for: .horizontal)
            head.addArrangedSubview(status)
        }
        head.addArrangedSubview(language)
        stageHeight = nil
        local.removeFromSuperview()
        distant.removeFromSuperview()
        if rendered !== s.remote {
            rendered?.remove(distant)
            rendered = s.remote
            rendered?.add(distant)
        }
        if s.family.me == nil {
            setup()
        } else if !s.media.ready {
            let reason: CopyKey = s.media.denied ? .permissions : (s.media.unavailable ? .cameraError : .loading)
            body.addArrangedSubview(label(tr(reason), 28))
            if s.media.denied {
                row([button(tr(.settings), .iris) {
                    if let url = URL(string: UIApplication.openSettingsURLString) { UIApplication.shared.open(url) }
                }])
            } else if s.media.unavailable { row([button(tr(.retry)) { s.media.resume() }]) }
        } else if let call = s.call {
            picker = false
            callScreen(call)
        } else if s.monitor {
            let names = s.viewers.values.map { $0.name }.filter { !$0.isEmpty }.sorted()
            let who = names.isEmpty ? String(s.viewers.count) : names.joined(separator: ", ")
            body.addArrangedSubview(label(s.viewers.isEmpty ? tr(.waiting) : "👀  " + tr(.watching) + " · " + who, 25, .mint))
            stage(large: true)
            row([muteButton(), flipButton(), button(tr(.stop), .coral) { s.toggleMonitor() }])
        } else if picker {
            contacts()
        } else {
            body.addArrangedSubview(clock)
            stage(large: false)
            body.addArrangedSubview(label("⌂  " + tr(.preview), 18, .mist))
            row([button("🌙  " + tr(.baby), .iris, enabled: ready) { s.toggleMonitor() },
                 button("📞  " + tr(.calls), .mint, enabled: ready) { [weak self] in
                    self?.picker = true
                    self?.render()
                 }])
        }
        view.setNeedsLayout()
    }

    private func setup() {
        let s = station
        let restoring = s.family.family != nil
        body.addArrangedSubview(label("🏠", 64))
        body.addArrangedSubview(label(tr(.home), 42))
        if let problem = s.problem { body.addArrangedSubview(label(tr(problem), 22, .coral)) }
        if !restoring {
            body.addArrangedSubview(label(tr(.setup), 23, .mist))
            code.attributedPlaceholder = NSAttributedString(string: tr(.code), attributes: [.foregroundColor: UIColor.mist])
            code.isEnabled = !s.family.busy
            body.addArrangedSubview(code)
        }
        let title: CopyKey = s.family.busy ? .working : (restoring ? .retry : .join)
        row([button(tr(title), .iris, enabled: !s.family.busy) { [weak self] in
            if restoring { s.family.open(); self?.render() } else { self?.join() }
        }])
    }

    private func contacts() {
        let s = station
        body.addArrangedSubview(label(tr(.calls), 36))
        row([button(tr(.video), video ? .iris : .panel) { [weak self] in self?.video = true; self?.render() },
             button(tr(.audio), video ? .panel : .iris) { [weak self] in self?.video = false; self?.render() }])
        let wantsVideo = video
        row([button("💜  " + tr(.everyone), .mint, enabled: s.rt.online) { s.dial(nil, video: wantsVideo) }])
        for member in s.family.members {
            row([button(member.name, enabled: s.rt.online) { s.dial(member, video: wantsVideo) }])
        }
        row([button("‹  " + tr(.back)) { [weak self] in self?.picker = false; self?.render() }])
    }

    private func muteButton() -> UIButton {
        let s = station
        return button(tr(s.muted ? .unmute : .mute), s.muted ? .iris : .panel) { s.mute() }
    }

    private func flipButton() -> UIButton {
        let media = station.media
        return button(tr(.flip)) { media.flip() }
    }

    private func callScreen(_ call: Call) {
        let s = station
        let hang = button(tr(.hang), .coral) { s.end() }
        if s.monitor {
            body.addArrangedSubview(label(tr(s.sharing ? .live : .paused), 19, .coral))
        }
        switch call.phase {
        case .incoming:
            body.addArrangedSubview(label("📞", 84))
            body.addArrangedSubview(label(tr(.incoming), 24, .mist))
            body.addArrangedSubview(label(call.name, 46))
            if call.video {
                row([button(tr(.answer), .mint, enabled: s.rt.online) { s.answer(video: true) }])
            }
            row([button(tr(.soundOnly), .iris, enabled: s.rt.online) { s.answer(video: false) },
                 button(tr(.decline), .coral) { s.end() }])
        case .outgoing:
            body.addArrangedSubview(label("📡  " + tr(.ringing), 26, .mist))
            body.addArrangedSubview(label(call.name, 46))
            row([hang])
        case .live:
            let live = call.peer?.connected == true
            body.addArrangedSubview(label(call.name + "  ·  " + tr(live ? .live : .connecting), 25, .mint))
            if call.video {
                stage(large: true)
                row([muteButton(), flipButton(), hang])
            } else {
                body.addArrangedSubview(label("🎧", 90))
                row([muteButton(), hang])
            }
        }
    }

    private func stage(large: Bool) {
        let box = UIView()
        box.layer.cornerRadius = 30
        box.clipsToBounds = true
        box.backgroundColor = .panel
        stageIsLarge = large
        stageHeight = box.heightAnchor.constraint(equalToConstant: 300)
        stageHeight?.isActive = true
        body.addArrangedSubview(box)
        local.transform = .identity
        let main = rendered == nil ? local : distant
        box.addSubview(main)
        main.frame = box.bounds
        main.autoresizingMask = [.flexibleWidth, .flexibleHeight]
        main.layer.cornerRadius = 0
        if rendered != nil {
            box.addSubview(local)
            local.frame = CGRect(x: 16, y: 16, width: 152, height: 114)
            local.autoresizingMask = []
            local.layer.cornerRadius = 18
            local.clipsToBounds = true
        }
        local.transform = CGAffineTransform(scaleX: station.media.front ? -1 : 1, y: 1)
        let glow = label(large ? "●" : "✦", 27, large ? .mint : .iris)
        glow.frame = CGRect(x: box.bounds.width - 62, y: 14, width: 48, height: 48)
        glow.autoresizingMask = .flexibleLeftMargin
        glow.backgroundColor = UIColor.midnight.withAlphaComponent(0.72)
        glow.layer.cornerRadius = 24
        glow.clipsToBounds = true
        box.addSubview(glow)
        if !UIAccessibility.isReduceMotionEnabled {
            UIView.animate(withDuration: 1.7, delay: 0, options: [.autoreverse, .repeat, .allowUserInteraction],
                           animations: { glow.transform = CGAffineTransform(scaleX: 1.15, y: 1.15); glow.alpha = 0.66 })
        }
    }

    private func celebrate(_ text: String) {
        let toast = label(text, text.count < 5 ? 58 : 26)
        toast.backgroundColor = .panel
        toast.layer.cornerRadius = 24
        toast.clipsToBounds = true
        toast.frame = CGRect(x: 60, y: view.bounds.midY, width: view.bounds.width - 120, height: 96)
        toast.isUserInteractionEnabled = false
        view.addSubview(toast)
        UIView.animate(withDuration: 1.4, delay: 1, options: [], animations: {
            if !UIAccessibility.isReduceMotionEnabled { toast.center.y -= 90 }
            toast.alpha = 0
        }, completion: { _ in toast.removeFromSuperview() })
    }
}
