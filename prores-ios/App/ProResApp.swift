import PhotosUI
import SwiftUI
import UniformTypeIdentifiers

@main
struct ProResApp: App {
    @StateObject private var model = Model()
    @Environment(\.scenePhase) private var phase
    var body: some Scene {
        WindowGroup {
            ContentView().environmentObject(model).tint(Color(red: 0.95, green: 0.72, blue: 0.29))
        }
        .onChange(of: phase) { _, now in if now == .active { model.becameActive() } }
    }
}

struct ContentView: View {
    @EnvironmentObject private var model: Model
    @State private var picked: [PhotosPickerItem] = []
    @State private var showFiles = false

    var body: some View {
        NavigationStack {
            List {
                Section {
                    PhotosPicker(selection: $picked, matching: .videos, preferredItemEncoding: .current, photoLibrary: .shared()) {
                        Label("Fra Bilder", systemImage: "photo.on.rectangle")
                    }
                    Button { showFiles = true } label: { Label("Fra Filer eller ekstern disk", systemImage: "folder") }
                } header: { Text("1. Velg ProRes-videoer") } footer: { Text("Originalene blir aldri endret eller slettet.") }

                if !model.items.isEmpty {
                    Section("Videoer") {
                        ForEach(model.items) { item in
                            Row(item: item).swipeActions {
                                if item.state != .running && item.state != .saving {
                                    Button("Fjern", role: .destructive) { model.remove(item) }
                                }
                            }
                        }
                    }
                }

                Section("2. Velg kvalitet") {
                    ForEach(Quality.allCases) { q in
                        Button { model.quality = q } label: {
                            HStack {
                                VStack(alignment: .leading, spacing: 3) {
                                    Text(q.title).font(.headline).foregroundStyle(Color.primary)
                                    Text(q.detail).font(.subheadline).foregroundStyle(Color.secondary)
                                }
                                Spacer()
                                Image(systemName: model.quality == q ? "checkmark.circle.fill" : "circle").imageScale(.large)
                            }
                        }
                        .accessibilityAddTraits(model.quality == q ? .isSelected : [])
                    }
                    .disabled(model.isRunning)
                }
            }
            .navigationTitle("ProRes til MP4")
            .safeAreaInset(edge: .bottom) { bottomBar }
            .onChange(of: picked) { _, now in
                guard !now.isEmpty else { return }
                picked = []
                Task { await model.addPhotos(now) }
            }
            .fileImporter(isPresented: $showFiles, allowedContentTypes: [.movie], allowsMultipleSelection: true) { result in
                switch result {
                case .success(let urls): model.addFiles(urls)
                case .failure(let e): model.message = e.localizedDescription
                }
            }
        }
    }

    private var bottomBar: some View {
        VStack(spacing: 8) {
            if !model.message.isEmpty { Text(model.message).font(.footnote).multilineTextAlignment(.center) }
            if model.isRunning {
                Text("La appen være åpen til den er ferdig.").font(.footnote).foregroundStyle(.secondary)
                Button(role: .cancel) { model.stop() } label: { Text("Stopp").frame(maxWidth: .infinity) }
                    .buttonStyle(.bordered)
            } else {
                Button { model.start() } label: {
                    Text(model.readyCount > 0 ? "3. Start (\(model.readyCount))" : "3. Start")
                        .fontWeight(.semibold).foregroundStyle(.black).frame(maxWidth: .infinity)
                }
                .buttonStyle(.borderedProminent).disabled(model.readyCount == 0)
            }
        }
        .controlSize(.large).padding().background(.bar)
    }
}

private struct Row: View {
    let item: Item
    var body: some View {
        VStack(alignment: .leading, spacing: 5) {
            Text(item.name).font(.headline)
            if let info = item.info { Text(info.summary).font(.subheadline).foregroundStyle(.secondary) }
            if !item.note.isEmpty { Text(item.note).font(.footnote).foregroundStyle(.secondary) }
            switch item.state {
            case .loading: Label("Henter videoen …", systemImage: "arrow.down.circle").font(.subheadline)
            case .ready: EmptyView()
            case .running:
                ProgressView(value: item.progress) { Text("\(Int(item.progress * 100)) %").font(.subheadline).monospacedDigit() }
            case .saving: Label("Lagrer i Bilder …", systemImage: "square.and.arrow.down").font(.subheadline)
            case .done:
                Label(item.savedToPhotos ? "Ferdig og lagret i Bilder" : "Ferdig, men ikke lagret i Bilder. Trykk Del.",
                      systemImage: item.savedToPhotos ? "checkmark.circle.fill" : "exclamationmark.circle")
                    .font(.subheadline).foregroundStyle(item.savedToPhotos ? Color.green : Color.orange)
                if let url = item.output {
                    ShareLink(item: url) { Label("Del eller lagre i Filer", systemImage: "square.and.arrow.up") }.buttonStyle(.borderless)
                }
            case .failed(let why): Label(why, systemImage: "xmark.circle").font(.subheadline).foregroundStyle(Color.red)
            }
        }
        .padding(.vertical, 4)
    }
}
