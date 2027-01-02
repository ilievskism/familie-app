import Foundation

enum Language: String, CaseIterable {
    case no, mk, en

    static var current: Language {
        get { Language(rawValue: UserDefaults.standard.string(forKey: "language") ?? "") ?? .no }
        set { UserDefaults.standard.set(newValue.rawValue, forKey: "language") }
    }
}

enum CopyKey: CaseIterable {
    case home, welcome, setup, code, join, working, expired, badCode, storage, network
    case ready, offline, permissions, settings, retry, preview, baby, calls, everyone
    case video, audio, back, ringing, incoming, decline, answer, soundOnly, hang
    case mute, unmute, flip, stop, watching, waiting, live, connecting, failed, paused, loading
    case cameraError

    // Alle nøkler må ha tre tekster før Swift godtar bygget.
    var words: (String, String, String) {
        switch self {
        case .home: return ("Hjemme-iPad", "Домашен iPad", "Home iPad")
        case .welcome: return ("Familie Hjem", "Семеен дом", "Family Home")
        case .setup: return ("Skriv inn familiekoden fra en voksen.", "Внеси го семејниот код од возрасен.", "Enter the family code from a grown-up.")
        case .code: return ("Familiekode", "Семеен код", "Family code")
        case .join: return ("Koble til familien", "Поврзи се со семејството", "Join the family")
        case .working: return ("Kobler til familien …", "Се поврзувам со семејството …", "Joining the family …")
        case .expired: return ("Logg inn med familiekoden igjen.", "Внеси го семејниот код повторно.", "Enter the family code again.")
        case .badCode: return ("Sjekk familiekoden og prøv igjen.", "Провери го кодот и пробај пак.", "Check the family code and try again.")
        case .storage: return ("Kunne ikke lagre innloggingen.", "Најавата не е зачувана.", "Could not save your login.")
        case .network: return ("Får ikke kontakt. Sjekk nettet.", "Нема врска. Провери ја мрежата.", "Can't connect. Check your network.")
        case .ready: return ("Klar", "Подготвено", "Ready")
        case .offline: return ("Kobler til igjen …", "Повторно се поврзувам …", "Reconnecting …")
        case .permissions: return ("Gi tilgang til kamera og mikrofon i Innstillinger.", "Дозволи камера и микрофон во Поставки.", "Allow camera and microphone access in Settings.")
        case .settings: return ("Åpne Innstillinger", "Отвори Поставки", "Open Settings")
        case .retry: return ("Prøv igjen", "Пробај пак", "Try again")
        case .preview: return ("Bare på denne iPaden", "Само на овој iPad", "Only on this iPad")
        case .baby: return ("Start babymonitor", "Вклучи бебе монитор", "Start baby monitor")
        case .calls: return ("Ring familien", "Повикај го семејството", "Call the family")
        case .everyone: return ("Hele familien", "Целото семејство", "Whole family")
        case .video: return ("Video", "Видео", "Video")
        case .audio: return ("Kun lyd", "Само звук", "Audio only")
        case .back: return ("Tilbake", "Назад", "Back")
        case .ringing: return ("Ringer …", "Ѕвони …", "Calling …")
        case .incoming: return ("Innkommende anrop", "Дојдовен повик", "Incoming call")
        case .decline: return ("Avslå", "Одбиј", "Decline")
        case .answer: return ("Svar med video", "Јави се со видео", "Answer with video")
        case .soundOnly: return ("Svar med lyd", "Јави се со звук", "Answer with audio")
        case .hang: return ("Legg på", "Спушти", "Hang up")
        case .mute: return ("Demp", "Исклучи микрофон", "Mute")
        case .unmute: return ("Slå på lyd", "Вклучи микрофон", "Unmute")
        case .flip: return ("Bytt kamera", "Смени камера", "Flip camera")
        case .stop: return ("Stopp monitor", "Исклучи монитор", "Stop monitor")
        case .watching: return ("Ser på nå", "Гледаат сега", "Watching now")
        case .waiting: return ("Monitoren er på · Ingen ser på ennå", "Мониторот е вклучен · Никој не гледа", "Monitor on · No one watching yet")
        case .live: return ("Direkte", "Во живо", "Live")
        case .connecting: return ("Kobler til …", "Се поврзувам …", "Connecting …")
        case .failed: return ("Ingen forbindelse. Prøv igjen.", "Нема врска. Пробај пак.", "Connection failed. Try again.")
        case .paused: return ("Monitoren er satt på pause", "Мониторот е паузиран", "Monitor paused")
        case .loading: return ("Starter kameraet …", "Ја вклучувам камерата …", "Starting camera …")
        case .cameraError: return ("Kameraet er opptatt. Prøver igjen …", "Камерата е зафатена. Пробувам пак …", "Camera unavailable. Retrying …")
        }
    }
}

func tr(_ key: CopyKey) -> String {
    let words = key.words
    switch Language.current {
    case .no: return words.0
    case .mk: return words.1
    case .en: return words.2
    }
}
