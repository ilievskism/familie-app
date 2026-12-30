import AVFoundation
import Photos
import PhotosUI
import SwiftUI

struct Item: Identifiable {
    enum State: Equatable { case loading, ready, running, saving, done, failed(String) }
    let id = UUID()
    var name: String
    var state: State = .loading
    var progress = 0.0
    var note = ""
    var asset: AVAsset?
    var info: VideoInfo?
    var photo: PHAsset?
    var scopedURL: URL?
    var output: URL?
    var savedToPhotos = false
}

@MainActor
final class Model: ObservableObject {
    @Published var items: [Item] = []
    @Published var message = ""
    @Published private(set) var isRunning = false
    @AppStorage("quality") var quality: Quality = .best
    private var job: Task<Void, Never>?
    private var resumeWhenActive = false
    private static let folder = FileManager.default.temporaryDirectory.appendingPathComponent("ferdige", isDirectory: true)

    init() {
        try? FileManager.default.removeItem(at: Self.folder)
        try? FileManager.default.createDirectory(at: Self.folder, withIntermediateDirectories: true)
    }

    var readyCount: Int { items.filter { $0.state == .ready }.count }
    private func update(_ id: UUID, _ change: (inout Item) -> Void) {
        if let i = items.firstIndex(where: { $0.id == id }) { change(&items[i]) }
    }

    // MARK: Hente videoer

    func addPhotos(_ picked: [PhotosPickerItem]) async {
        let access = await PHPhotoLibrary.requestAuthorization(for: .readWrite)
        guard access == .authorized || access == .limited else {
            message = "Gi appen tilgang til Bilder i Innstillinger, eller bruk «Fra Filer»."
            return
        }
        var missing = 0
        for id in picked.compactMap(\.itemIdentifier) {
            guard let photo = PHAsset.fetchAssets(withLocalIdentifiers: [id], options: nil).firstObject else { missing += 1; continue }
            let name = PHAssetResource.assetResources(for: photo).first?.originalFilename ?? "Video"
            let item = Item(name: name, photo: photo)
            items.append(item)
            Task { await load(item.id) { try await Self.fetch(photo) } }
        }
        message = missing > 0 ? "\(missing) video(er) er sperret. Gi full tilgang til Bilder i Innstillinger." : ""
    }

    private static func fetch(_ photo: PHAsset) async throws -> AVAsset {
        let o = PHVideoRequestOptions()
        o.version = .original
        o.deliveryMode = .highQualityFormat
        o.isNetworkAccessAllowed = true  // henter fra iCloud hvis originalen ikke ligger på telefonen
        return try await withCheckedThrowingContinuation { done in
            PHImageManager.default().requestAVAsset(forVideo: photo, options: o) { asset, _, info in
                if let asset { done.resume(returning: asset) } else {
                    done.resume(throwing: info?[PHImageErrorKey] as? Error ?? Problem("Kan ikke hente videoen fra Bilder"))
                }
            }
        }
    }

    func addFiles(_ urls: [URL]) {
        for url in urls {
            let scoped = url.startAccessingSecurityScopedResource()
            let item = Item(name: url.lastPathComponent, scopedURL: scoped ? url : nil)
            items.append(item)
            Task { await load(item.id) { AVURLAsset(url: url, options: [AVURLAssetPreferPreciseDurationAndTimingKey: true]) } }
        }
    }

    private func load(_ id: UUID, _ get: () async throws -> AVAsset) async {
        do {
            let asset = try await get()
            let info = try await Converter.inspect(asset)
            update(id) {
                $0.asset = asset; $0.info = info; $0.state = .ready
                var notes: [String] = []
                if info.skippedAudio > 0 { notes.append("Romlyd-sporet tas ikke med. Vanlig lyd er med.") }
                if info.hasAlpha { notes.append("Gjennomsiktig bakgrunn finnes ikke i MP4 og forsvinner.") }
                $0.note = notes.joined(separator: " ")
            }
        } catch {
            update(id) { $0.state = .failed(error.localizedDescription) }
        }
    }

    // MARK: Konvertere

    func start() {
        guard job == nil else { return }
        message = ""
        isRunning = true
        UIApplication.shared.isIdleTimerDisabled = true
        job = Task {
            while !Task.isCancelled, let next = items.first(where: { $0.state == .ready }) { await run(next) }
            job = nil
            isRunning = false
            UIApplication.shared.isIdleTimerDisabled = false
        }
    }

    func stop() { resumeWhenActive = false; job?.cancel() }

    func becameActive() {
        if resumeWhenActive { resumeWhenActive = false; start() }
    }

    private func run(_ item: Item) async {
        guard let asset = item.asset, let info = item.info else { return }
        let id = item.id, quality = quality
        let values = try? Self.folder.resourceValues(forKeys: [.volumeAvailableCapacityForImportantUsageKey])
        // Filen ligger både i appen og i Bilder en stund, derfor dobbel plass
        if let free = values?.volumeAvailableCapacityForImportantUsage, free < info.outputBytes(quality) * 2 + 200_000_000 {
            update(id) { $0.state = .failed("For lite ledig plass på telefonen") }
            return
        }
        update(id) { $0.state = .running; $0.progress = 0 }
        do {
            let dir = Self.folder.appendingPathComponent(id.uuidString, isDirectory: true)
            try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
            let url = dir.appendingPathComponent((item.name as NSString).deletingPathExtension + ".mp4")
            try await Converter.convert(asset, info: info, quality: quality, to: url) { p in
                Task { @MainActor [weak self] in self?.update(id) { if $0.state == .running { $0.progress = p } } }
            }
            update(id) { $0.state = .saving }
            let saved = await save(url, item: item)
            update(id) {
                $0.output = url; $0.savedToPhotos = saved; $0.state = .done
                $0.asset = nil
                $0.scopedURL?.stopAccessingSecurityScopedResource(); $0.scopedURL = nil
            }
        } catch {
            if error is CancellationError || Task.isCancelled {
                update(id) { $0.state = .ready; $0.progress = 0 }
            } else if (error as? AVError)?.code == .operationInterrupted || UIApplication.shared.applicationState == .background {
                // iOS stopper videokoding når appen legges bort. Start på nytt når den åpnes igjen.
                update(id) { $0.state = .ready; $0.progress = 0 }
                message = "Satt på pause fordi appen ble lagt bort. Den starter igjen av seg selv når appen er åpen."
                resumeWhenActive = true
                job?.cancel()
            } else {
                update(id) { $0.state = .failed(error.localizedDescription) }
            }
        }
    }

    private func save(_ url: URL, item: Item) async -> Bool {
        let access = await PHPhotoLibrary.requestAuthorization(for: .addOnly)
        guard access == .authorized || access == .limited else { return false }
        var date = item.photo?.creationDate
        if date == nil, let d = try? await item.asset?.load(.creationDate) { date = try? await d.load(.dateValue) }
        let created = date, place = item.photo?.location
        do {
            try await PHPhotoLibrary.shared().performChanges {
                let r = PHAssetCreationRequest.forAsset()
                r.addResource(with: .video, fileURL: url, options: nil)
                r.creationDate = created
                r.location = place
            }
            return true
        } catch { return false }
    }

    func remove(_ item: Item) {
        guard item.state != .running, item.state != .saving else { return }
        item.scopedURL?.stopAccessingSecurityScopedResource()
        try? FileManager.default.removeItem(at: Self.folder.appendingPathComponent(item.id.uuidString))
        items.removeAll { $0.id == item.id }
    }
}
