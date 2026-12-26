# Familie iPad · iOS 12

UIKit-stasjon for iPad mini 2. Åpne appen, gi iOS tilgang til kamera og mikrofon og bruk familiens invitasjonskode. Hjem viser bare lokal video. Start babymonitoren for å dele. En besvart samtale kobler fra seerne og setter monitoren på pause. Etter samtalen annonseres monitoren igjen. Seerne kan da koble til på nytt.

## Filer og bygg

- `project.yml`, `Info.plist`, `Resources/` og `.gitignore` dekker XcodeGen, iPad-oppsett, startskjerm, språk og lokale bygg.
- `Sources/` inneholder AppDelegate, StationController, Language, Family, Realtime, Media, Peer og Station. Én fabrikk og ett par spor deles av forhåndsvisning, monitor og samtaler. Kameraet sikter mot 640 × 480 ved 20 bilder/s.
- `../.github/workflows/build-ipad-ios12.yml` og `ci/prepare.sh` velger Xcode 16.4, installerer XcodeGen, sjekker SHA-256 for WebRTC M159 (BSD) og genererer prosjektet. Starscream 4.0.8 (Apache-2.0) bruker sin egen WebSocket-motor på iOS 12. Ingen binærfiler er sjekket inn.
- Start lokalt på Mac med `bash ci/prepare.sh` fra `ipad-native/`. Åpne `FamilieIPad.xcodeproj` og velg en fysisk iPad. CI bygger usignert Release og kontrollerer arm64 og minimum iOS 12.0 i både appen og rammeverket. Den usignerte ZIP-filen kan ikke installeres direkte.

## Samspill med web og iPhone

- `web/app.js` og `lib/config.js` gir offentlig vertsnavn og klientnøkkel. Anonym `signup`, `peek_invite`, deretter `join_family` med første ledige `home` eller ny 🏠-profil. Medlemmet identifiseres med `user_id`. Økten og familie-ID lagres i enhetsbundet nøkkelring. Familiekoden lagres ikke. Fornyelse starter 120 sekunder før utløp.
- `web/live.js` og `web/call.js` brukes også av iPhone via WebView. Phoenix `vsn=1.0.0`, private `realtime:cam:<familie-id>` og `realtime:call:<familie-id>` på samme WSS-forbindelse med hver sin tilfeldige avsender. `phx_join` har JWT i `access_token`, tom presence-nøkkel og `self/ack=false`. Hjerteslag på `phoenix` hvert 25. sekund. Fornyet JWT sendes til begge temaer. Signalene er `broadcast` med hendelsen `sig`.
- Monitoren sender `here` med medlem, navn og `mode=sleep` ved tilkobling, hvert fjerde sekund og ved `who`. Den sender `gone` ved stopp. Seeren tilbyr SDP, iPaden svarer per seer. Støtter `bye`, `show`, `talk`, `ping` og `react`. Ingen opptak, søvnlogg eller gråtvarsler.
- Anrop følger `ring → accept/ready → offer → answer`. Innringer tilbyr. `callId` knytter meldingene sammen, `toId` velger familiemedlem eller alle. Ett svar starter én samtale. Begge moduser bruker `sdp={type,sdp}` og løpende `ice` med `c={candidate,sdpMid,sdpMLineIndex}`. Samme tre STUN-adresser som på web. Ingen aktiv TURN-konfigurasjon i arbeidstreet. Restriktive nett kan blokkere media.

## Valgfri Ad Hoc og OTA

Kjør arbeidsflyten manuelt med `sign=true`. Uten `IPAD_UDID` og `ASC_KEY_P8` hoppes signeringen over. Nøkkel-ID, utsteder og team er de offentlige verdiene fra `ios.yml`. `ci/ota.py` registrerer enheten om nødvendig. `ci/sign.sh` bruker Apples automatiske signering og `release-testing` (Ad Hoc). Apple-nøkkelen trenger tilgang til enheter, sertifikater og profiler. Xcode kan inkludere flere registrerte enheter. Før opplasting sjekkes iPadens UDID, team, app-ID og at feilsøking er av.

Sett repo-variabelen `IPAD_OTA_BASE_URL` til den faktiske HTTPS-mappen før signering. Standard er `https://ilievskism.github.io/familie-app/ipad`. Jobben leverer kun artefakter. Ved eventuell publisering legges `FamilieIPad.ipa` og `manifest.plist` i samme mappe med riktige MIME-typer. Bruk en lenke som `itms-services://?action=download-manifest&url=https://ilievskism.github.io/familie-app/ipad/manifest.plist`. En offentlig Pages-mappe gjør også den innebygde profilen med enhets-ID-er tilgjengelig. Velg distribusjonssted med omtanke.

## Må prøves på enhet

Windows-sjekkene dekker syntaks, filformater, WebRTC-arkiv og simulerte OTA-profiler. Xcode-bygg, Apple-signering og samspill med ekte telefon er ikke kjørt her.

1. Test begge tillatelser ved første start, avslag og retur fra Innstillinger. iOS husker normalt hvert valg til det endres eller nullstilles. Sjekk at språk og innlogging overlever omstart.
2. Se etter Hjemme-iPad på iPhone med kamerafanen åpen. Prøv lyd begge veier, «Vis meg», kamerabytte og stopp. Sjekk temperatur og strømbruk over tid.
3. Prøv anrop begge veier med samtalefanen åpen på iPhone, også avslag, demping og lydsvar uten utgående bilde. Kontroller at monitorseere kobles fra under samtalen.
4. Slå Wi-Fi av og på, roter iPaden og gå ut og inn av appen. I bakgrunnen stoppes kamera, samtale og nettforbindelse. Ved retur starter monitoren igjen hvis den var aktiv. Det er ingen bakgrunnsringing.
