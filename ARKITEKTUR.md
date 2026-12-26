# Arkitektur – Familie Hjem

Oppdatert 26.12.2026. Dette er kartet over hvordan appen henger sammen.

**Viktigst først:** iPhone-Hjem *er* nettversjonen i en WebView. Hjem-kortene skal åpne ekte iPhone-skjermer, ikke bytte fane inne i Hjem. Middag, utfordring og finn på vises som egne WebView-ruter – de skrives ikke om i React Native.

---

## 1. Tre deler, én database

| Del | Mapper | Hva den er |
|---|---|---|
| Nettversjon | `web/` | iPad mini 2 (Safari 12), Android, PC. Speiles til `hjemmemonitor-` → https://ilievskism.github.io/hjemmemonitor-/familie/ |
| iPhone-app | `app/`, `lib/`, `components/` | Expo SDK 58. Hjem og kamera er WebView. Middag, utfordring og finn på er også WebView. Resten er native der telefonen kan mer. |
| Database | `supabase/` | Anonym innlogging, RLS på alt. |

Alle enheter logger inn anonymt. Familien bindes med 8-tegns kode (`families.invite_code`).

---

## 2. Skjermer

| Skjerm | Nett (`web/`) | iPhone (`app/`) | Merknad |
|---|---|---|---|
| Oppstart / bli med | `onboarding()` | `components/Onboarding.js` | Nettlenke `?kode=` og `som=` virker overalt. QR i appen peker på samme nettlenke. |
| Hjem | `home()` | `WebScreen mode="home"` | Samme skjerm. Kortene kaller `goNative`. |
| Chat | `chat()` | `app/(tabs)/chat.js` | Native chat. Ulest-prikk på fanen. |
| Kamera / søvnmonitor | `live.js` | `WebScreen mode="cam"` | Samme skjerm. Søvnfeil vises, ikke som «rolig natt». |
| Søvnrapport | `sleepInner()` | `app/(tabs)/sleep.js` | Stille netter med kurve vises i arkivet. iPad-kurven kan trykkes. «Hørt» settes først når lyden spiller. |
| Kart | Leaflet | native maps | Appen kan dele posisjon i bakgrunnen. |
| Lister | `lists()` + segment | hub-kort + handle/gjøremål | iPhone-Lister er oversikt over alle familiefunksjoner. |
| Kalender / stjerner / i kveld / lykta | under Lister | skjulte faner med tilbake-lenke | Nås fra Lister-kort og Hjem. |
| Himmelen | `skyView()` + Stjernejakten | native `sky.js` + `Hunt.js` | 16 kort, `sky_finds`. Hjem-kortet åpner native på iPhone. |
| Lykta | `lampView()` | native `lamp.js` + widget | Widget på Hjem-/låseskjerm (iOS 17+). |
| Middag / utfordring / finn på | ferdige web-skjermer | `dinner.js` / `challenge.js` / `tips.js` som WebView | Ikke skrevet på nytt. |
| Album | `albumList()` | native `album.js` | |
| Innstillinger | `settings()` | `app/settings.js` | Profilbilde kan lagres begge steder. Sikkerhetspanel og ny invitasjonskode. |
| Fokus | `web/focus.js` | `app/(tabs)/focus.js` | Én ting nå, hjernedump, barnerutiner. |
| Ring familien | `web/call.js` | `app/(tabs)/call.js` (WebView) | Video og lyd over `call:<familie-id>`. FaceTime er reserve. |
| Spill | `web/games.js` | `app/(tabs)/games.js` | Snake og ping pong. Rekorder i `game_scores`. |
| Lydarkiv | `web/archive.js` | `app/(tabs)/sleep.js` | Bølgeform, hastighet, boost, tagger. |

Faner nederst: **Hjem · Chat · Kamera · Kart · Lister**.

---

## 3. Hybrid på iPhone-Hjem

`WebScreen.js` `GO` kjenner blant annet `sky`, `tips`, `chall`, `dinner`, `album`, `cal`, `stars`, `home`.

Hjem-kortene kaller `goNative` først. På iPad (ingen WebView-bro) faller de tilbake til vanlig fane-bytte i nettversjonen.

Nettversjonen godtar `#embed=dinner|chall|tips|sky|album|cal|tv|lamp|stars|focus|call|games|sleep` i tillegg til `home|cam|map`.

---

## 4. Tid – ikke bland klokkene

| Klokke | Regel |
|---|---|
| Søvn-natt | kl. 12 → kl. 12 |
| Tema | 19–07 |
| Hilsen | natt før 05 og fra 22; morgen før 10; kveld fra 18 |
| Utfordring avsløres | kl. 20 |
| «I morgen» på I kveld | `setDate(+1)`, ikke `+24 timer` |

Hjem-kortene sorteres etter tid på døgnet: morgen = kalender og utfordring først, kveld = middag og himmel først, natt = himmelen først.

---

## 5. Tester

`node --test tests/*.mjs`

- `safari12.test.mjs` – skanner `web/` for syntaks som gir hvit skjerm på iPad mini 2
- `dato.test.mjs` – lokal dato, sommertid, hilsen
- `natt.test.mjs` – søvn-natt og stille netter i arkivet
- `nav.test.mjs` – Hjem-kort og WebScreen-snarveier
- `tekster.test.mjs` – tre språk
- `runde2.test.mjs` – `som=`, hørt-etter-avspilling, trykkbar nattkurve
- `sky.test.mjs` / `sleep.test.mjs` – himmel og søvnkurve
- `hunt.test.mjs` / `places.test.mjs` / `runde3.test.mjs` – Stjernejakten, OSM-steder, dB og oppvåkninger
- `kamera.test.mjs` – WebRTC mellom to faner over falsk Phoenix-kanal
- `medlemmer.test.mjs` – nye medlemmer og hjemme-iPad vises og synkes
- `focus.test.mjs` / `games.test.mjs` / `archive.test.mjs` / `mission.test.mjs` – Fokus, arkade, lydarkiv, samtale og Safari 12
