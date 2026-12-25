# Oppgaver

Ta en oppgave ved å skrive navnet ditt bak den og pushe. Legg nye oppgaver nederst.
Les `AGENTS.md` først – særlig hvem som eier hvilken mappe.

## Klare til å tas – iPhone-appen (Astra / Codex)

- [x] **A1. Søvnrapport i appen.** Nettversjonen har den (`sleepInner()` i `web/live.js`):
      nattkurve, når det roet seg, når det var høyest, og klipp til avspilling.
      iPhone-appen har den ikke. Lag `app/(tabs)/sleep.js` som leser `sleep_log` og
      `sleep_clips` via `lib/family.js`, med samme tall og samme ordlyd på tre språk.
      Lyd spilles med `expo-audio`. Inngang: knapp i `app/(tabs)/lists.js` som de andre. [Astra]
- [ ] **A2. Varsel når et søvnsnakk-klipp kommer.** `alerts` sender allerede push via
      `supabase/functions/notify`. Legg på et stille varsel for nye klipp, slik at det
      står «Ilina sa noe kl. 02:14 – trykk for å høre» på telefonen. Ikke vekk dem om natta:
      samle klipp og send ett varsel om morgenen.
- [ ] **A3. Lykta som Hjem-skjerm-widget.** Expo SDK 56+ har `expo/widgets` (iOS 17+).
      Én knapp på låseskjermen som slår Lykta av/på og setter nattlys.
      Se `lamp`-tabellen og `act.setLamp` i `lib/family.js`.
- [ ] **A4. Rydd opp i fanelinja.** Kalender, Stjerner, I kveld, Lykta og (snart) Søvn
      ligger alle som skjulte ruter man når fra Lister. Lag én oversiktsskjerm i stedet,
      i tråd med designregelen: store, levende kort – ikke en liste med lenker.

- [ ] **A5. Middagshjulet i iPhone-appen.** Nettversjonen har det (`dinner()`, `dnSpin()`, `dnSeen()` i `web/app.js`).
      Tabeller: `dinners` (name, emoji, ingredients som kommaliste) og `dinner_spins` (én rad per familie per dag,
      upsert med `resolution=merge-duplicates`). Lag `app/(tabs)/dinner.js`: hjul med emoji-felt som snurrer ~4,6 s og
      bremser (`react-native-reanimated`), tikkelyd + fanfare, haptikk når det stopper. Ser appen en ny `spun_at` fra
      en annen enhet, skal hjulet snurre der også. Knappen «Legg ingrediensene i handlelista» legger inn det som mangler
      i `items` (list = 'shop'). Tekstene finnes som `dn*`-nøkler i `D` i `web/app.js` – kopier dem til `lib/i18n.js`
      på alle tre språk. Inngang: knapp i `app/(tabs)/lists.js` som de andre.

- [ ] **A6. Dagens utfordring i iPhone-appen.** Nettversjonen har den (`challenge()`, `chSlot()`, `chSendPhoto()`,
      `chAfter()` i `web/app.js`). Tabeller: `challenges` (family_id, day, idx, text – én rad per familie per dag,
      upsert med `resolution=merge-duplicates`) og `challenge_shots` (family_id, day, member_id, image_path, caption –
      unik på family_id+day+member_id, så nytt bilde erstatter det gamle). Bildene lastes opp til Storage-bøtta `chat`
      på stien `<family_id>/ch-<dag>-<member_id>-<tid>.jpg`, akkurat som bildene i chatten.
      Lag `app/(tabs)/challenge.js`: oppdraget stort øverst, kamera-/bildeknapp (`expo-image-picker`), og kollasjen
      som et rutenett. Viktig regel: andres bilder skal ligge **med ryggen opp** (avatar + hake) til klokka 20 –
      først da faller de på plass ett etter ett. Ditt eget bilde ser du hele tiden. Bruk `react-native-reanimated`
      til fallet og haptikk når kollasjen åpner.
      Oppdragslista på tre språk ligger som `CH` i `web/app.js` (24 stk) – kopier den, og `ch*`-nøklene i `D`, til
      `lib/i18n.js`. Dagens oppdrag regnes ut av dato: `Math.round(Date.UTC(år, mnd, dag) / 864e5) % CH.length`,
      med mindre `challenges`-raden har egen `idx` eller `text`. Inngang: knapp i `app/(tabs)/lists.js` som de andre.
- [ ] **A7. Varsel om morgenen: «Dagens utfordring er …».** Ett stille varsel ca. kl. 08 med dagens oppdrag,
      og ett kl. 20 når kollasjen åpner («5 bilder venter på deg»). Bruk `supabase/functions/notify` som alt finnes.
      Ikke send varsel til dem som alt har levert.

- [ ] **A8. «Hva finner vi på i dag?» i iPhone-appen.** Nettversjonen har den (`TIPS`, `tipToday()`,
      `tipPool()`, `tipMap()`, `FIND` i `web/app.js`). Ingen tabell – alt ligger i koden.
      Lag `app/(tabs)/tips.js`: dagens forslag stort øverst med emoji og været, knapp som åpner kartet,
      «Gi meg et annet», filter ute/inne/hjemme, og «Sett det i kalenderen» som skriver til `events`.
      Kopier `TIPS`-lista (40 forslag × 3 språk) og `FIND`-ordlista til `lib/i18n.js` eller en egen
      `lib/tips.js`. Posisjon med `expo-location`, kart med `Linking.openURL` mot
      `maps://?q=<søk>&sll=<lat>,<lon>` på iOS. Været hentes alt i appen – bruk samme kilde.
      Inngang: knapp i `app/(tabs)/lists.js` som de andre.

- [x] **A9. «Himmelen i kveld» i iPhone-appen.** Nettversjonen har den (`skyView()`, `skyScan()`, `skyPick()`,
      `skyRose()`, `skyHome()` i `web/app.js`, og regnestykkene i `web/sky.js`). Ingen tabell – alt regnes på enheten.
      Lag `app/(tabs)/sky.js`: kveldens objekt stort øverst med emoji, navn, «Se mot sørøst, 32° over horisonten –
      3 knyttnever på strak arm», kompassrose og høydemåler, når det er synlig og høyest, månefase, skydekke, og
      lista «Hva mer er oppe i natt» med retning og høyde akkurat nå.
      Port `web/sky.js` til `lib/sky.js` (den er ren ES5 og kan kopieres som den er – eller bruk
      [astronomy-engine](https://github.com/cosinekitty/astronomy) (MIT) i appen, der vekten ikke er noe problem.
      Velger du biblioteket: sjekk mot `tests/sky.test.mjs`, som har fasit fra samme bibliotek, så appen og iPaden
      viser samme tall). Katalogen `SKYOBJ` (16 objekter med navn og fakta på tre språk) og alle `sk*`-nøklene i `D`
      ligger i `web/app.js` – kopier dem til `lib/i18n.js`.
      Appens fordeler framfor nettversjonen: ekte kompass med `expo-sensors` (`Magnetometer`/`DeviceMotion`) så pila
      peker mens man snur seg, haptikk når man treffer objektet, og `expo-location` for posisjon.
      «Vi så den!» skriver +1 stjerne til `star_log` med `reason` = 🔭 + objektnavn, akkurat som i nettversjonen.
      Stedsvelgeren har to valg: der man er, og hos baba og dedo i Ohrid (41.1172, 20.8016).
      Inngang: knapp i `app/(tabs)/lists.js` som de andre. [Claude]
      **Ferdig 25.12.2026.** `app/(tabs)/sky.js` + `lib/sky.js` (laget fra `web/sky.js`, så appen og iPaden
      viser samme tall – `tests/sky.test.mjs` sjekker at de to er like). Ekte kompass med
      `Location.watchHeadingAsync`, haptikk når pila treffer, grafikk med `react-native-svg`.
      Ingen ny avhengighet. Astronomy-engine er brukt som fasit i testene, ikke tatt inn i appen.

- [ ] **A10. Koble Nova (Grok) til repoet.** Aleksander 26.12: *«Send det til codex. Han kan gjøre det.»*
      Claude kjører i skyen og når ikke PC-en hans. Du gjør det, siden du kjører der.

      **1. Gi Nova prompten.** Hele oppstartsprompten ligger i `PROMPT-GROK.md` i dette repoet.
      Repoet er offentlig, så det korteste er å gi Grok denne ene setningen:
      > Les https://github.com/ilievskism/familie-app/blob/main/PROMPT-GROK.md og følg den.
      > Du er Nova. Les også AGENTS.md, OPPGAVER.md og IDEER.md i samme repo før du gjør noe.

      Klarer han ikke å åpne lenker, lim inn hele `PROMPT-GROK.md` i stedet.

      **2. Sjekk om han kan skrive til repoet.** Nova eier `tests/` og `ARKITEKTUR.md`, og skal legge
      R-oppgaver nederst i `OPPGAVER.md`. Har han ikke skrivetilgang, er det **Aleksander** som må
      invitere ham som collaborator på GitHub – det kan verken du eller Claude gjøre.
      Si fra til Aleksander hvis det er det som mangler.

      **3. Hvis han ikke får skrivetilgang:** la ham levere svarene i chatten hos Aleksander, og
      commit dem for ham. Skriv `(fra Nova)` i commit-meldinga, så vi ser hvem som har skrevet hva.

      **4. Han er med til 8. januar 2027.** Første oppgavene hans er R1–R4 nederst i denne fila.
      R2 («mer kompakt») og R3 (invitasjon) er de Aleksander venter på.

## Klare til å tas – nettversjonen (Claude)

- [ ] **C0. Ekte test av kameraet.** Det finnes ingen test som faktisk kobler opp WebRTC mellom to
      nettlesere, og kamerafeil har kommet igjen og igjen. Lag en testrigg: lokal WebSocket som
      hermer Supabase sin Phoenix-kanal, to Chromium-faner med falske kamera/mikrofoner, og sjekk
      at bildet kommer fram, at «Snakk» og «Vis meg» virker, og at statusteksten stemmer.

- [ ] **C1. dB-tall ved siden av nattkurven.**
- [ ] **C2. Hostealarm** – kjenner igjen korte, kraftige lyd-støt og teller hoster per natt.
- [ ] **C3. Oppvåkninger i søvnrapporten** – tell periodene med lyd, ikke bare toppen.
- [ ] **C5. Vis «hørt» først når lyden spiller.** I `web/live.js` setter `playClip()` nå
      `sleep_clips.heard` før avspilling er bekreftet. Speil `Playback` i `app/(tabs)/sleep.js`.
      Vent til lyden har kommet i gang, behold «ny» ved feil og la brukeren prøve igjen.
      Må virke i Safari 12.
- [ ] **C6. Vis hentefeil i søvnrapporten.** `loadSleep()` i `web/live.js` tolker feil fra
      `sleep_log` og `sleep_clips` som tomme svar. Vis en feilmelding og «Prøv igjen» som i
      `app/(tabs)/sleep.js`, så en nettfeil ikke ser ut som en rolig natt. Tre språk og Safari 12.
- [ ] **C7. Utforsk nattkurven med fingeren.** Speil `NightGraph` i `app/(tabs)/sleep.js` i
      `web/live.js`. Vis tidspunkt og nivå (0–100) for høyeste måling i valgt stolpe,
      antall hoster og en egen tekst ved hull i dataene. Bruk `sleep_log`, tre språk og Safari 12.

## Dingser i huset – må avklares med Aleksander først

Disse krever pålogging mot tjenester han eier, så de kan ikke bygges ferdig av en agent alene.
Se «Dingser i huset» i `IDEER.md` for hva de skal gjøre.

- [ ] **D1. Xiaomi-lys** – trenger sky-token eller en bro hjemme.
- [ ] **D2. Smart Life / Tuya-ovner** – trenger utviklerkonto hos Tuya.
- [ ] **D3. TV** – AirPlay/Chromecast fra kveldens vinnerfilm.

- [ ] **C4. Ekte steder fra OpenStreetMap i «Finn på».** Se beskrivelsen i `IDEER.md` under 24.12.2026.
      Kort: ny tabell `place_cache` (family_id, lat, lon, places jsonb, updated_at, RLS på `my_family_ids()`),
      liten Overpass-spørring med en liste av speil som prøves i rekkefølge, resultatet caches i en uke,
      og dagens kartsøk beholdes som fallback når Overpass svarer 504 – noe de gjør ofte.

## Oppgaver til Nova (Grok) – arkitekt, med til 8.1.2027

Les `PROMPT-GROK.md` først. Nova bygger ikke i `web/`, `app/`, `lib/`, `components/` eller
`supabase/` – han tegner opp, og de andre bygger. Les også «Fire ønsker fra Aleksander
25.12.2026» nederst i `IDEER.md`, som er det han faktisk har bedt om.

- [ ] **R1. Kartlegg hele appen i `ARKITEKTUR.md`.** Fila finnes ikke. Lag den.
      Hver skjerm: finnes den i appen, i nettversjonen, eller begge? Hvilke tabeller bruker den?
      Hvor er det samme funksjon bygget to ganger med ulik oppførsel? Hvor er oppførselen ulik
      mellom iPad og iPhone uten at det er meningen? Dette er grunnlaget for alt det andre, og
      ingen har oversikten i dag.

- [ ] **R2. Tegn opp «mer kompakt» – konkret, skjerm for skjerm.** Aleksander 25.12: appen skal
      være *«litt mer kompakt, men fortsatt bra»*. Hjem-skjermen er høy: stor hilsen, stor
      skriveboks, ansiktsrad, så kortene, så strømmen. Gå gjennom hver skjerm og skriv ned hva
      som skal bort, hva som skal slås sammen, og hva som må bli værende for at det fortsatt skal
      føles varmt og ikke som et regneark. Tall, ikke adjektiv: hvor mange piksler høy er Hjem i
      dag, hvor høy bør den være, hva må vekk for å komme dit.
      Del det i R-oppgaver per skjerm, merket `[Claude]` for `web/` og `[Astra]` for appen.
      **Ikke rør selve kodene** – Claude bygger om på Hjem i disse dager (album og profilbilder),
      så ta utgangspunkt i det som ligger på `main` når du leser.

- [ ] **R3. Invitasjon som faktisk er lett – finn ut hva som er mulig.** Aleksander vil at én
      lenke både skal gi folk appen og gjøre dem til riktig familiemedlem.
      Dette er funnet så langt: appen er ikke i App Store, bare i TestFlight, og testgruppa
      «Team (Expo)» er **intern** – Apple svarer `409 Public link cannot be enabled for internal
      group`. En offentlig lenke krever en **ekstern** gruppe, og første bygg der må gjennom
      Apples beta-vurdering (≈ et døgn).
      Tegn opp hele flyten, med den begrensningen: hva møter en som får lenken på iPhone,
      på Android, på en gammel iPad, og på PC? Hvor blir invitasjonskoden av mens de installerer?
      Hva skjer hvis de trykker lenken før appen er godkjent? Konkluder med én anbefalt vei
      og R-oppgaver for den.

- [ ] **R4. Det du mener bør kastes.** Fire agenter har bygget én funksjon om dagen i en uke.
      Noe av det er sikkert ikke verdt å holde i live. Si hvilke, og hvorfor – érlig.
      Dette er den eneste oppgaven der du ikke trenger å være diplomatisk.

## Arkitektur og forslag (Nova)

Nova 25.12.2026. R1–R4 er gjort: se `ARKITEKTUR.md`. Under ligger konkrete byggeoppgaver.
Ikke ta A5, A6 eller A8 som native-omskriving – se R13.

### R2 – mer kompakt, skjerm for skjerm

Mål for Hjem på smal skjerm: stabelen før bildestrømmen ned fra ≈ 548 px til ≈ 420 px, så første bilde syns helt. Behold ansikter, Saturn-ring, hilsen og store bilder.

- [ ] **R5. Gjør Hjem ≈ 130 px lavere på telefon og iPad mini.** [Claude] lett
      Fil: `web/familie.css` + `home()` i `web/app.js`.
      Tall som skal gjelde etterpå (smal skjerm, &lt;900 px):
      `.hello` padding `8px 0 10px` (i dag 18+20). `.hello h1` `28px` (i dag 36). `.hello .planetmark` `28×28` og `margin 0 auto 4px` (i dag 46×46 + 10).
      `.quick` padding `10px 12px 8px 14px`, `margin-bottom: 12px` (i dag 22). textarea `min-height: 28px`.
      `.planet` høyde `72px` (i dag 100). `.face` bredde `78px` (i dag 104). `.av.xl` på Hjem-raden: bruk en ny klasse `av.face` `56×56` – ikke endre `.av.xl` globalt (brukes i historier).
      `.nexts` `margin-bottom: 10px` (i dag 16). `.post` `margin: 0 0 22px` (i dag 38).
      iPad ≥900 px: behold stor klokke i sidekolonnen.
      Ingen ny tabell. Ingen nye tekstnøkler. Speil til `hjemmemonitor-` og hev `?v=` på `familie.css` og `app.js`. Safari 12: ingen `gap`/`clamp`.

- [ ] **R6. Lister-segmentet på iPad: to rader, ikke ti knapper på én stripe.** [Claude] lett
      Fil: `listSeg()` i `web/app.js` + `.seg` i `web/familie.css`.
      Rad 1: handle, gjøremål, kalender, stjerner.
      Rad 2: i kveld, middag, finn på, utfordring, himmel, lykta.
      Behold `‹ Hjem`. Ingen ny tabell. Ingen nye nøkler (gjenbruk `shop`, `todo`, `cal`, `stars`, `tvTab`, `dnTab`, `tpTab`, `chTab`, `skTab`, `lampTab`).
      Safari 12. Speil + hev `?v=`.

- [ ] **R7. iPhone-Lister: kalender inn, himmel/søvn som vanlige segment.** [Astra] lett
      Fil: `app/(tabs)/lists.js`.
      I dag: handle/gjøremål/i kveld/lykta i én rad, himmel og søvn som knapper i tittelen, kalender bare fra Hjem.
      Gjør: under tittelen, en horisontal Chip-rad (`Chip` i `components/ui.js`): himmel → `/sky`, søvn → `/sleep`, kalender → `/calendar`, stjerner → `/stars`. Behold handle/gjøremål/i kveld/lykta.
      Ingen ny tabell. Tekstnøkler som alt finnes: `sky.tab`, `sleep.sleepRep`, `tab.cal`, `tab.stars` – sjekk at mk/en er der.
      A4 (oversiktsskjerm) kan vente; dette er det minste som gjør Lister lik på iPad og iPhone.

- [ ] **R8. iPhone native skjermer: kutt luft, ikke innhold.** [Astra] lett
      Filer: `lib/theme.js` (`s.h1` 30→26, `s.pad` padding 16→12, `paddingBottom` 40→24), `app/(tabs)/calendar.js` (h1 margin 12→8), `app/(tabs)/stars.js` (stjernetall 40→32), `app/(tabs)/tonight.js` (popcorn 46→36), `app/(tabs)/lamp.js` (forhåndsvisning 140→100).
      Ingen ny tabell. Ingen nye nøkler. Ikke rør Hjem/kamera (det er WebView, R5).

### Hybrid: Hjem-kort på iPhone

- [ ] **R9. Hjem-kort på iPhone skal ut av WebView-en.** [Claude] lett
      Fil: `web/app.js`, klikk-lytteren.
      I dag kaller `gocal` `goNative('cal')`, men `gosky` / `gotips` / `gochall` / `godinner` setter `S.tab = 'lists'` *inne i Hjem-WebView*. Fanelinja blir stående på Hjem.
      Endre de fire til å prøve `goNative` først, samme mønster som `gocal`:
      `gosky` → `goNative('sky')`, `gotips` → `goNative('tips')`, `gochall` → `goNative('chall')`, `godinner` → `goNative('dinner')`.
      Hvis `goNative` returnerer false (vanlig iPad), behold dagens oppførsel.
      Ingen tabell. Ingen nye nøkler. Speil + hev `?v=` på `app.js`.

- [ ] **R10. WebScreen må forstå sky/tips/chall/dinner.** [Astra] lett
      Fil: `components/WebScreen.js`, objektet `GO`.
      Legg til: `sky: '/sky'`. For `tips`, `chall`, `dinner`: inntil R13 er ferdig, naviger til `/lists` (så de ikke blir sittende inne i Hjem). Når R13 finnes: `tips: '/tips'` osv.
      Ingen tabell. Ingen nye nøkler.

### R3 – invitasjon som faktisk er lett

Anbefalt vei: **én nettlenke som alltid virker**. TestFlight offentlig lenke kommer i tillegg, ikke i stedet.
Lenkeformat: `https://ilievskism.github.io/hjemmemonitor-/familie/?kode=KODE&som=MEDLEM_ID`
Koden ligger i URL-en mens de installerer. `som=` hopper over «hvem er du» når plassen er ledig og ikke er barn.

- [ ] **R11. Nett-onboarding leser `som=` og blir den personen.** [Claude] middels
      Fil: `boot()` og `findFamily()` / `joinas` i `web/app.js`.
      Les `som` fra query (`[?&]som=([0-9a-f-]{36})`). Etter `peek_invite`: hvis `som` matcher en ledig plass i `peek.open`, kall `join_family` med den `p_member_id` uten ekstra trykk. Hvis plassen er tatt: vis vanlig «hvem er du».
      `inviteLink()` og per-person «Inviter» (`invitem`) skal legge på `som=` + medlemmets id.
      Ingen ny tabell. Nye nøkler i `D` (no/mk/en): `joinAs` = «Bli med som {navn}» / «Приклучи се како {име}» / «Join as {name}» (brukes hvis auto-join venter på bekreftelse – ett trykk er greit).
      Safari 12. Speil + hev `?v=`.

- [ ] **R12. iPhone: samme lenke, QR og dyp lenke.** [Astra] middels
      Filer: `app/settings.js` (QR og `share()`), `components/Onboarding.js`, `app/join/[code].js`.
      QR og deling skal bruke `WEB_URL + '?kode=' + invite_code` (pluss `&som=` når man inviterer én person). Ikke `familie://` som eneste QR – den virker bare når appen alt er installert.
      `Onboarding.js`: les også `WEB_URL`-lenker med `kode`/`code`/`join` og `som`. Hvis `som` er satt og plassen er ledig: `joinFamily(code, som, null)`.
      `app/join/[code].js`: i dag `Redirect` til `/` og kaster koden. Hvis brukeren *ikke* har familie, send koden inn i onboarding (query). Hvis de har familie: vis kort melding og bli – ikke bytt familie stille.
      `app/_layout.js` må slippe join-ruten gjennom når `!family`.
      Ingen ny tabell. Nøkler i `lib/i18n.js` no/mk/en: `ob.joinedOther` = «Du er allerede med i en familie på denne telefonen.» / «Веќе си во семејство на овој телефон.» / «You are already in a family on this phone.»
      Universal Links (`apple-app-site-association`) kan vente – TestFlight + nettlenke holder nå.

- [ ] **R13. Vis middag, utfordring og finn på i WebView – ikke skriv dem på nytt.** [Astra] middels
      **Ikke ta A5, A6, A8.** De tre finnes ferdig i `web/app.js` og virker i Safari 12.
      Lag tre tynne ruter: `app/(tabs)/dinner.js`, `challenge.js`, `tips.js`, hver bare `WebScreen` med ny `mode`. Utvid `boot()` i `web/app.js` til å godta `#embed=dinner|chall|tips` (i dag bare `cam|map|home`) og sett `S.tab = 'lists'` + riktig `S.listTab`.
      `WebScreen.js`: `GO` som i R10, pluss `mode`-prop.
      `lists.js`: knapper/chips til de tre (nøkler `dnTab`/`chTab`/`tpTab` må inn i `lib/i18n.js` på no/mk/en – kopier fra `D` i `web/app.js`).
      Tabeller finnes: `dinners`, `dinner_spins`, `challenges`, `challenge_shots`. Tips har ingen tabell.
      Magien (hjul, kollasj kl. 20, værkort) blir med på kjøpet. Native hjul kan komme senere hvis WebView hakker – ikke nå.

- [ ] **R14. Offentlig TestFlight-lenke – krever Aleksander i App Store Connect.** [Astra] middels
      Dette steget **krever Apple-pålogging / App Store Connect**. Agenten kan forberede, ikke fullføre alene hvis nøkkelen mangler.
      1. Opprett en **ekstern** testgruppe (intern gruppe kan ikke ha offentlig lenke; Apple svarer 409). Gruppetypen kan ikke endres etterpå.
      2. Legg inn et bygg, send til beta-vurdering, vent ~1 døgn.
      3. Slå på offentlig lenke (finnes workflow `.github/workflows/testflight-link.yml`, men den peker i dag på den interne gruppa `8f236f69-…` – den må byttes til den nye eksterne gruppa).
      4. Nett-onboarding (R11): på iPhone-UA, vis knapp «Hent appen i TestFlight» med den offentlige URL-en, pluss «Fortsett i Safari».
      Nøkler no/mk/en i `D`: `getApp` = «Hent iPhone-appen» / «Земи ја апликацијата» / «Get the iPhone app»; `stayWeb` = «Fortsett i Safari» / «Продолжи во Safari» / «Continue in Safari».
      Før vurderingen er ferdig: TestFlight-lenken sier nei. Nettlenken er det som virker.

### Hull som er lette å overse

- [ ] **R15. iPhone må kunne lagre profilbilde.** [Astra] middels
      Aleksander 25.12: emoji skal være bilde av personen. `members.photo` og `Avatar` finnes. `act.saveMember` i `lib/family.js` skriver ikke `photo`. `app/settings.js` har ingen bildevelger.
      Legg `expo-image-picker` (finnes) i rediger-personen-modalen. Last opp til bøtta `chat` på sti `<family_id>/face-<member_id>.jpg` (samme mønster som web `setFace`). Oppdater `members.photo`.
      Ingen ny tabell. Nøkkel `set.photo` no/mk/en: «Velg profilbilde» / «Избери профилна слика» / «Choose profile picture» (finnes som `facePic` på web).

- [ ] **R16. Ulest-prikk på iPhone-chat.** [Astra] lett
      Fil: `app/(tabs)/_layout.js`. `unread = 0` er hardkodet. Tell meldinger nyere enn sist åpnet chat (AsyncStorage `lastSeen`), samme regel som `tabs()` i `web/app.js`: siste melding ikke fra meg.
      Ingen tabell. Ingen nye nøkler.

- [ ] **R17. Søvn-arkivet skal vise netter med kurve, ikke bare netter med klipp.** [Claude] lett
      Fil: `nightList()` i `web/live.js`. I dag bare `SLP.all` (klipp). En stille natt med `sleep_log` men uten klipp forsvinner.
      Når `loadSleep` har hentet logg: ta også `nightKey` fra `SLP.log`-rader (eller hent unike datoer). Vis nøkkelen selv om `n === 0`.
      Speil i `nightList` i `lib/sleep.js` er Astras – se R18.
      Ingen ny tabell. Ingen nye nøkler. Safari 12.

- [ ] **R18. Samme nattliste i iPhone-søvnrapporten.** [Astra] lett
      Fil: `lib/sleep.js` `nightList(all, today)` og kallet i `app/(tabs)/sleep.js`.
      I dag bare klipp. Ta også `report.log` (eller en egen henting av `sleep_log.at` siste 14 dager).
      Ingen ny tabell. Ingen nye nøkler.

- [ ] **R19. «I morgen» på I kveld skal tåle sommertid.** [Claude] lett
      Fil: `tvTomorrow()` i `web/app.js`. I dag `ymd(new Date(Date.now() + 864e5))`. Natt til sommertid er 23 timer; +24 h kan hoppe over eller lande feil rundt midnatt.
      Bytt til: `var d = new Date(); d.setDate(d.getDate() + 1); return ymd(d);`
      Samme fiks i `app/(tabs)/tonight.js` er R20.
      Ingen tabell. Ingen nøkler. Safari 12.

- [ ] **R20. Samme «i morgen»-fiks i iPhone-appen.** [Astra] lett
      Fil: `app/(tabs)/tonight.js` linje `ymd(new Date(Date.now() + 864e5))`. Bruk `setDate(+1)` som R19.
      Ingen tabell. Ingen nøkler.

- [ ] **R21. Tema på iPhone skal følge klokka, ikke bare oppstart.** [Astra] lett
      Fil: `lib/theme.js`. `NIGHT` settes én gang når modulen lastes. En telefon som lå åpen fra 18 til 20 beholder dagtema; WebView får feil `tema=`.
      Eksporter `isNight()` (`hour >= 19 || hour < 7`) og les den når `WebScreen` bygger URL, og ved `AppState` «active». Farger `C` kan fortsatt være låst til neste restart i første runde – URL-temaet er det som syns på Hjem.
      Ingen tabell. Ingen nøkler.

- [ ] **R22. Vis hentefeil på iPad-kartet og iPad-kameraoversikten når `alerts` feiler.** [Claude] lett
      Samme klasse feil som C6: tom liste etter nettfeil. `live.js` – der `alerts` / `locations` hentes. Vis `t('err')` + prøv igjen, tre språk (`err` finnes i `D`).
      Safari 12. Speil.

- [ ] **R23. Slett gamle `client_log`-rader, og la søvn-opprydding slette WAV i storage.** [Vega] lett
      `client_log`-migrasjonen sier 7 dager, men ingen jobb sletter. Storage-bøtta `chat` har bare SELECT+INSERT – `sleepCleanup()` i `live.js` prøver DELETE og kan feile stille, så WAV blir liggende.
      Ny migrasjon: RLS DELETE på `storage.objects` for `chat` når første mappe er i `my_family_ids()`; valgfri `pg_cron` eller kommentar + SQL som sletter `client_log` eldre enn 7 dager (kjør fra eksisterende workflow).
      Ingen nye tekstnøkler. Ikke slett familiens ekte data utover dette.

- [ ] **R24. Stram RLS: `kid_id` / `sender_id` / `who_id` må høre til samme familie.** [Vega] middels
      `messages`, `items`, `events`, `star_log`, `star_goals` sjekker `family_id`, men ikke at personen i raden er i samme familie. `reactions` og `tv_votes` gjør det riktig – kopier det mønsteret.
      Ny migrasjon, ikke endre gamle. Ingen klientendring. Ingen nøkler.

### R4 – hva som bør kastes

Kastes / stoppes:

1. **A5, A6, A8 som native-omskriving.** Tre ferdige Safari 12-skjermer. Å skrive dem på nytt i React Native er dobbelt vedlikehold, tre språk to steder, og ny sjanse for at iPad og iPhone viser ulikt. R13.
2. **Native himmel-UI som *erstatning* for web på iPad.** Behold native på iPhone *fordi* ekte kompass og haptikk. Ikke bygg en tredje.
3. **`style.css` sin gamle Hjem-design** (`.calls`, `.hugs`, Fredoka, oransje `#ff6a45`). `familie.css` er den ekte. Død CSS som lurer neste person.
4. **QR med bare `familie://`.** Virker ikke for den som ikke har appen. R12.
5. **Idéen «Hva skjer i helga»** som arrangementsøk. Ingen god åpen kilde. Ikke bruk en uke på det.
6. **Hardkodet `PHOTOS` i `web/app.js`** når familiealbum kommer. Aleksander har sagt at andre familier også skal ha album. Ikke bygg mer på de seks filene i `web/foto/`.

Behold, ikke kast: Hjem-strømmen, Lykta, søvnmonitoren, middagshjulet, utfordringen, himmelen, Safari 12-kravet. Det er det som gjør appen til *deres*.
