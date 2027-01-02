# Oppgaver

Ta en oppgave ved å skrive navnet ditt bak den og pushe. Legg nye oppgaver nederst.
Les `AGENTS.md` først – særlig hvem som eier hvilken mappe.

## Klare til å tas – iPhone-appen (Astra / Codex)

- [x] **A1. Søvnrapport i appen.** Nettversjonen har den (`sleepInner()` i `web/live.js`):
      nattkurve, når det roet seg, når det var høyest, og klipp til avspilling.
      iPhone-appen har den ikke. Lag `app/(tabs)/sleep.js` som leser `sleep_log` og
      `sleep_clips` via `lib/family.js`, med samme tall og samme ordlyd på tre språk.
      Lyd spilles med `expo-audio`. Inngang: knapp i `app/(tabs)/lists.js` som de andre. [Astra]
- [x] **A2. Varsel når et søvnsnakk-klipp kommer.** `alerts` sender allerede push via
      `supabase/functions/notify`. Legg på et stille varsel for nye klipp, slik at det
      står «Ilina sa noe kl. 02:14 – trykk for å høre» på telefonen. Ikke vekk dem om natta:
      samle klipp og send ett varsel om morgenen.
- [x] **A3. Lykta som Hjem-skjerm-widget.** Expo SDK 56+ har `expo/widgets` (iOS 17+).
      Én knapp på låseskjermen som slår Lykta av/på og setter nattlys.
      Se `lamp`-tabellen og `act.setLamp` i `lib/family.js`.
- [x] **A4. Rydd opp i fanelinja.** Kalender, Stjerner, I kveld, Lykta og (snart) Søvn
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
- [x] **A7. Varsel om morgenen: «Dagens utfordring er …».** Ett stille varsel ca. kl. 08 med dagens oppdrag,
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

- [ ] **A10. Koble Nova (Grok) til repoet.** Aleksander 26.12: *«Send det til codex. Han kan gjøre det.»* [Astra]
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

- [x] **A11. Stjernejakten i iPhone-appen.** Nettversjonen har den fra 26.12.2026 (`huntFind()`, `huntSave()`,
      `huntGrid()`, `huntSheet()` i `web/app.js`, CSS-klassene `.hu*` i `web/familie.css`).
      Tabell: `sky_finds` (family_id, sky_key, sky_name, emoji, found_by, found_on) – **unik på family_id+sky_key**,
      så bruk upsert med `resolution=merge-duplicates`; første funn teller, og raden skrives når noen trykker
      «Vi så den!» – ikke når stjerna deles ut. `sky_key` er samme nøkkel som `album_photos.sky_object`
      (`skyKey()` i `web/app.js`: planetnavn, eller `rd<ra*100>_<dec*100>` for faste objekter), så familiens
      eget bilde av objektet kan vises på kortet.
      Legg samlingen inn i `app/(tabs)/sky.js` rett under kveldens kort: 16 ruter i rutenett, framgangslinje
      («3 av 16 funnet»), og to merker – «alle planetene» (5) og «hele himmelen» (16).
      Trykk på en rute som ikke er funnet → ark med hvor objektet står i kveld, faktaet, og knappen
      «Jakt på denne i kveld» som setter kveldens objekt til det (i nettversjonen er det `S.skyWant`,
      som `skyPick()` slår opp før døgnets vanlige valg, også når objektet står lavere enn 20°).
      Appens fordel framfor nettversjonen: haptikk når kortet vendes, og `react-native-reanimated` til selve
      vendingen (nettversjonen bruker en `rotateY`-animasjon).
      Nye tekstnøkler: alle `hu*`-nøklene i `D` i `web/app.js`, på alle tre språk – kopier dem til `lib/i18n.js`.

- [ ] **A12. Morgenruta i iPhone-appen.** Nettversjonen har den fra 27.12.2026 (`morning()`, `moTick()`, `moHome()`,
      `moMins()`, `moPhase()`, `moWearTxt()` i `web/app.js`, CSS-klassene `.mo*` i `web/familie.css`).
      Tabeller (migrasjon `20261227060000_morning.sql`):
      `routine_plan` (family_id som primærnøkkel, `leave_at` time – når familien skal ut; upsert med
      `?on_conflict=family_id`) og `routine_ticks` (family_id, day, member_id, step – **unik på
      family_id+day+member_id+step**, så upsert må ha `?on_conflict=family_id,day,member_id,step`,
      ellers blir det 409 når to enheter trykker samtidig).
      Lag `app/(tabs)/morning.js`:
      1) Nedtelling til «ut døra» stort øverst, med framgangslinje over den siste timen og en liten sol som
         flytter seg. Fargen skifter grønn (> 30 min) → gul (10–30) → rød (< 10) → rød og pulsende når tida har gått.
      2) Været og én setning om hva de bør ha på seg (samme kilde som appen alt bruker – se `moWearTxt()` for
         grensene: snø, regn, under 0, under 10, under 18, ellers varmt).
      3) Dagens avtaler fra `events` der `day` = i dag.
      4) Fem steg per person (tannpuss, klær, frokost, sekk, sko) for alle med rolle `adult` og `kid`.
         Trykk hekter av og på. Full rekke for et barn gir +1 i `star_log` med `reason` = `'🌅 Morgenruta'`
         – én gang per barn per dag (se `moStarToday()`).
      5) Når alle er klare: døra svinger opp, konfetti og en liten lyd.
      Appens fordeler framfor nettversjonen: haptikk når et steg hukes av, `expo-notifications` som kan si fra
      kl. 07 at morgenruta har startet, og en Live Activity / widget med nedtellinga på låseskjermen.
      Nye tekstnøkler: alle `mo*`- og `st*`-nøklene i `D` i `web/app.js`, på alle tre språk – kopier dem til `lib/i18n.js`.
      Inngang: knapp i `app/(tabs)/lists.js` som de andre.

- [ ] **A13. Kveldsruta i iPhone-appen.** Nettversjonen har den fra 28.12.2026 (`evening()`, `kvTick()`,
      `kvPaint()`, `kvHome()`, `kvMins()`, `kvPct()`, `kvDim()`, `kvMoon()` i `web/app.js`, CSS-klassene
      `.kv*` i `web/familie.css`).
      Tabeller: ingen ny tabell. Stegene ligger i `routine_ticks` fra A12, bare med egne nøkler –
      `e_tidy`, `e_pjs`, `e_teeth`, `e_book`, `e_hug` – så upserten må ha
      `?on_conflict=family_id,day,member_id,step` akkurat som morgenstegene. Leggetida er den nye kolonnen
      `bed_at` i `routine_plan` (migrasjon `20261228060000_evening.sql`), upsert med `?on_conflict=family_id`.
      **Viktig:** send bare `bed_at` i den upserten, aldri `leave_at` sammen med den, ellers overskriver
      kvelden morgenens tid.
      Lag `app/(tabs)/evening.js`:
      1) Nedtelling til leggetid stort øverst, med framgangslinje over de siste 105 minuttene og en måne som
         stiger langs linja og vokser 🌒 → 🌓 → 🌔 → 🌕 etter hvor langt på vei kvelden er.
      2) **Magien:** kortet mørkner og blir varmere av seg selv jo nærmere senga de kommer – ingen knapp.
         I nettversjonen er det et lag med `opacity = kvPct() * 0.82`, og teksten snur til kremfarge når
         laget er over 0,45. Stjerner tones inn over kortet fra 35 % og utover.
      3) Fem steg per person (rydde, pyjamas, tannpuss, bok, godnatt-klem) for alle med rolle `adult` og `kid`.
         Full rekke for et barn gir +1 i `star_log` med `reason` = `'🌜 Kveldsruta'` – én gang per barn per dag
         (se `kvStarToday()`).
      4) «Dette venter i morgen»: avtalene fra `events` der `day` = i morgen, så de vet hva de står opp til.
      5) Når alle er klare: 🛌 som puster, «God natt – sov godt.», og en knapp som setter `lamp` til
         `mode: 'night'` med fargen `#ffb36b`.
      Appens fordeler framfor nettversjonen: haptikk når et steg hukes av, `expo-notifications` som kan si fra
      en halvtime før leggetid, og en Live Activity med nedtellinga på låseskjermen.
      Nye tekstnøkler: alle `kv*`-nøklene og `stTidy`, `stPjs`, `stBook`, `stHug` i `D` i `web/app.js`,
      på alle tre språk – kopier dem til `lib/i18n.js`. Inngang: knapp i `app/(tabs)/lists.js` som de andre.

- [ ] **A14. Oversiktsveggen i iPhone-appen.** Nettversjonen har den fra 29.12.2026 (`wallSnap()`, `wallAsk()`,
      `wallStop()`, `wallLevel()`, `wallMotion()` på kamerasiden, og `stationsHtml()`, `paintSnaps()`, `drawStations()`,
      `wallWatch()`, `wallAgo()` på seersiden i `web/live.js`, CSS-klassene `.cw*` i `web/familie.css`).
      **Bedt om av Aleksander 28.12.2026:** han vil se alle kameraene hjemme samtidig, og valgte stillbilder
      framfor live video i alle rutene.
      **Ingen tabell og ingen migrasjon.** Ingenting lagres – verken i databasen eller i Storage. Bildene går bare
      på familiens egen sanntidskanal `cam:<familie-id>` og lever i minnet. Det er også svaret på personvernet.
      Lag `app/(tabs)/wall.js` (eller legg veggen øverst i kameraskjermen appen alt har):
      1) **Protokollen må være nøyaktig lik**, ellers ser ikke iPhone og iPad de samme kameraene:
         seeren kringkaster `{ t: 'wall', to: '*', on: true }` når veggen er åpen, og gjentar hvert 12. sekund.
         Kameraet svarer med `{ t: 'snap', to: '*', img, name, mode, lvl, mot, hot }` hvert 5. sekund i 30 sekunder,
         og slutter når det ikke blir spurt på nytt. `img` er en `data:image/jpeg;base64`-streng på 320 px bredde.
      2) Rutenett med to kolonner: navn, modus-ikon (📷 / 🌙 / 🐶), lydstolpe fra `lvl` (0–100) og «sist sett».
      3) **Magien:** ruta med `hot: true` lyser opp og pulserer av seg selv. Grensene regnes ut på *kameraet*
         med `SENS[ST.sens]` – ikke bygg ny lyddeteksjon i appen, bare vis `hot`-flagget.
      4) Trykk på en rute → full live video som i dag.
      5) Veggen skal **ikke** spørre om bilder når skjermen ikke er synlig – bruk `AppState` og skjermfokus,
         slik nettversjonen bruker fanen. Står ingen og ser på, koster veggen null om natta.
      Appens fordeler framfor nettversjonen: haptikk når en rute blir `hot`, `react-native-reanimated` til pulsen,
      og at iPhone 17 Pro Max tåler flere ruter samtidig enn iPad mini 2.
      Nye tekstnøkler: `wallHint`, `wallWait`, `wallHot`, `wallTap`, `sAgo`, `minAgo` i `TX` i `web/live.js`,
      på alle tre språk – kopier dem til `lib/i18n.js`. Inngang: knapp i `app/(tabs)/lists.js` som de andre.

- [ ] **A15. Huskartet i iPhone-appen.** Nettversjonen har det fra 30.12.2026 (`beatSend()`, `pulsAsk()`,
      `beatStop()` på kamerasiden, og `HROOMS`, `roomIdx()`, `housePlan()`, `houseHtml()`, `houseLine()`,
      `paintHouse()`, `mapWatch()`, `camWatch()`, `camViewTabs()` på seersiden i `web/live.js`,
      CSS-klassene `.hk*` i `web/familie.css`). Anbefalt idé fra 29.12.2026, dagen etter Oversiktsveggen.
      **Dette er Oversiktsveggens motsats:** veggen svarer på *hva* som skjer, kartet på *hvor* – og kartet
      gjør det **uten ett eneste bilde**, så iPaden kan stå på hele natta uten at noen føler seg overvåket.
      **Ingen tabell og ingen migrasjon.** Ingenting lagres noe sted.
      Legg det inn som visning nummer to i kameraskjermen appen alt har (eller sammen med A14-veggen):
      1) **Protokollen må være nøyaktig lik**, ellers ser ikke iPhone og iPad det samme:
         seeren kringkaster `{ t: 'puls', to: '*', on: true }` når kartet er åpent, og gjentar hvert 12. sekund.
         Kameraet svarer med `{ t: 'beat', to: '*', name, mode, lvl, mot, hot }` hvert 3. sekund i 30 sekunder.
         **Ingen `img`** – det er hele poenget. Et slag er noen titalls byte mot 15–25 kB for et stillbilde.
      2) En bryter øverst med to valg: 🔲 Veggen (A14) og 🏠 Huskart. Valget huskes mellom besøk.
      3) Plantegninga er fire rom: Kjøkkenet og Barnerommet øverst, Gangen som korridor på tvers, Stua nederst –
         de fire navnene `camNames` alt tilbyr. Finn rommet ved å slå opp kameranavnet i `camNames` på
         **alle tre språk**, så et kamera døpt på makedonsk havner i riktig rom likevel. Et navn appen ikke
         kjenner igjen blir en egen brikke under kartet.
      4) Rommet er mørkt uten kamera, lyser rolig grønt når kameraet står der og det er stille, og varmt
         oransje når `hot` er sant. `hot` regnes ut på *kameraet* med `SENS[ST.sens]` – ikke bygg ny
         lyddeteksjon i appen, bare vis flagget. Et slag regnes som ferskt i 12 sekunder.
      5) **Magien:** lydringer brer seg ut fra romikonet der det skjer noe. I appen kan dette bli penere enn
         i nettversjonen: `react-native-svg` + `react-native-reanimated`, og haptikk når et rom blir varmt.
      6) **Svaret først, som Aleksander vil ha det:** én fet linje over kartet –
         «Det skjer noe i Barnerommet · 4 kameraer på», eller «Alt er rolig hjemme · 4 kameraer på».
      7) Trykk på et rom med kamera → full live video som i dag.
      8) Kartet skal **ikke** spørre når skjermen ikke er synlig – bruk `AppState` og skjermfokus.
      Nye tekstnøkler i `TX` i `web/live.js`, på alle tre språk – kopier dem til `lib/i18n.js`:
      `vwWall`, `vwMap`, `hkQuiet`, `hkNoCam`, `hkCalm`, `hkWhere`, `hkOn`, `hkOn1`, `hkHint`.
      Emojiene i rommene er Emoji 11 eller eldre av hensyn til iPaden (se C11) – på iPhone står du fritt.


- [ ] **A16. Rop i rommet i iPhone-appen.** Nettversjonen har det fra 31.12.2026 (`SHOUTS`, `shoutOf()`,
      `shout()` på kamerasiden, og `shoutsHtml()`, `shoutNow()`, `roomPaint()`, `chipPaint()`,
      `holdBind()`, `shoutFire()`, `bindShout()` på seersiden i `web/live.js`, CSS-klassene `.hkgrow`,
      `.hkshouts`, `.hkshead`, `.hksc` i `web/familie.css` og `.shoutov` i `web/style.css`).
      Dette er knappen som manglet mellom Huskartet (A15) og Lykta (A3): Huskartet vet hvilken iPad som
      står i hvilket rom, og Lykta vet hvordan man får en skjerm til å lyse.
      **Ingen tabell og ingen migrasjon.** Ingenting lagres noe sted.
      Bygg det oppe på Huskartet i appen (A15):
      1) **Protokollen må være nøyaktig lik**, ellers når ikke iPhone fram til iPaden:
         seeren kringkaster `{ t: 'shout', to: <kameraets nøkkel>, k: 'sh1'..'sh4', name: <den som roper> }`
         på samme sanntidskanal `cam:<familie-id>` som `puls` og `wall`.
         **Ingen tekst og ingen farge over kanalen** – bare nøkkelen. Mottakeren slår selv opp tekst og
         farge i sitt eget språk, så baba sin iPad sier det på makedonsk. Ukjent nøkkel skal ignoreres.
      2) Fire rop med hver sin farge, nøyaktig de samme som i `SHOUTS` i `web/live.js`:
         `sh1` 🍽️ `#f2802a` · `sh2` 👋 `#2f8fe0` · `sh3` 🌙 `#7a5fd6` · `sh4` ❤️ `#e05080`.
         Valget huskes mellom besøk (`shoutpick` i nettversjonen).
      3) **Hold inne et rom i 900 ms** – ikke trykk. Trykk skal fortsatt åpne live video som i dag, og et
         hold som gikk helt inn skal ikke også åpne video (nettversjonen venter 1 sekund etter et rop).
      4) **Magien:** rommet fylles med fargen nedenfra og opp mens du holder, og i det det er fullt lyser
         rommet både i ditt eget kart og på iPaden der borte, i samme sekund. I appen kan dette bli penere
         enn i nettversjonen: `react-native-reanimated` på fyllet, og haptikk når ropet går av gårde.
      5) Får iPhonen selv et rop (den kan stå som kamera), skal hele skjermen lyse i fargen med stor emoji,
         teksten og hvem som ropte, pluss klangen fra «Rop på dem» (`attention()`). Den skal forsvinne av seg
         selv etter 20 sekunder. **Ikke** bruk push-varsel til dette – et rop er noe som skjer nå, i rommet.
      Nye tekstnøkler i `TX` i `web/live.js`, på alle tre språk – kopier dem til `lib/i18n.js`:
      `shoutPick`, `sh1`, `sh2`, `sh3`, `sh4`, `shoutHold`, `shoutSent`, `shoutTap`.
      Emojiene er Emoji 11 eller eldre av hensyn til iPaden (se C11) – på iPhone står du fritt.

- [ ] **A17. Turtavla i iPhone-appen.** Nettversjonen har den fra 1.1.2027 (`chores()`, `turTake()`,
      `turSkip()`, `turHop()`, `turStarter()`, `turHome()`, `turDueIn()`, `turTurnTxt()` i `web/app.js`,
      CSS-klassene `.tucard`, `.tufaces`, `.tuface`, `.tuhop`, `.turow`, `.tuevery` i `web/familie.css`).
      «Hvem sin tur er det?» – husarbeidet som husker seg selv. Ingen lister å føre, ingen påminnelser:
      **ett svar om gangen**, hvem som står for tur akkurat nå.
      **Nye tabeller (migrasjonen er kjørt): `chores` og `chore_log`** –
      `supabase/migrations/20270101060000_chores.sql`. Ikke lag nye, bruk disse.
      1) **`chores`:** `title`, `emoji`, `turn_ids uuid[]` (rekkefølgen), `turn_idx` (hvem står for tur),
         `every_days` (1–30), `last_day`, `last_by`, `sort`. **`chore_log`:** `chore_id`, `member_id`, `day`.
      2) **Regelen for hva som står for tur** må være nøyaktig lik, ellers viser iPhone og iPad hver sin ting:
         `last_day` tom = står først i køen. Ellers: forfaller `last_day + every_days`. Differansen i dager
         mot i dag er «dueIn»; **0 eller mindre = står for tur nå**. Øverste kort er den med lavest dueIn.
         Er ingen forfalt, vis «Alt er gjort» og den som kommer først.
      3) **«Gjort»:** legg én rad i `chore_log` (`member_id` = den som sto for tur, ikke den som trykker),
         og sett `turn_idx` = neste, `last_day` = i dag, `last_by` = den som sto for tur.
         Personer som er slettet fra `members` skal **hoppes over**, ikke krasje – se `turIdx()`/`turNextIdx()`.
      4) **«Hopp over»** (kun voksne) flytter bare `turn_idx`. Den skal **ikke** skrive i `chore_log`
         og ikke røre `last_day` – ellers tror appen at jobben er gjort.
      5) **Magien:** ikonet hopper i en bue bort til neste persons ansikt og lander med et lite sprett.
         I nettversjonen er det en `position: fixed`-span som flytter seg med `transform`, og en indre span
         som går opp og ned. På iPhone kan dette bli penere: `react-native-reanimated` på buen, og haptikk
         i det ikonet lander. To myke toner (D → A) når turen går videre.
      6) **Kort på Hjem:** bare den ene turen som står for tur nå – ikke en liste. Står du selv for tur,
         skal kortet si det rett ut («Det er din tur»).
      7) **Fem forslag** for en tom familie (`turStarter()`): oppvaskmaskinen, hundeturen, søppelet,
         dekke bordet, vanne blomstene – på familiens eget språk, delt på alle voksne og barn.
      Nye tekstnøkler i `D` i `web/app.js`, 42 stykker på alle tre språk – kopier dem til `lib/i18n.js`.
      Merk `tuTurn`: den inneholder `%` der navnet skal inn (`'% sin tur'`, `'Ред на %'`, `'%’s turn'`),
      fordi ordstillinga er ulik på makedonsk. Ikke bygg setninga av to halve nøkler.
      Emojiene i `TU_EMO` er Emoji 11 eller eldre av hensyn til iPaden (se C11) – på iPhone står du fritt.

- [ ] **A18. Sekkesjekken i iPhone-appen.** Nettversjonen har den fra 2.1.2027 (`seCard()`, `seMatch()`,
      `seFor()`, `sePack()`, `seBagSvg()`, `seWx()`, `seStarter()`, `seHome()` i `web/app.js`,
      CSS-klassene `.secard`, `.seperson`, `.sebag`, `.seflap`, `.seitem` i `web/familie.css`).
      Kveldsruta sa før bare at sekken skulle pakkes. Nå sier den **hva** som skal i den til i morgen.
      **Nye tabeller (migrasjonen er kjørt): `bag_rules` og `bag_packed`** –
      `supabase/migrations/20270102060000_bag.sql`. Ikke lag nye, bruk disse.
      1) **`bag_rules`:** `text`, `emoji`, `member_id` (tom = gjelder alle barna), `weekday` (0 = søndag,
         tom = hver dag), `weather` ('rain'/'cold'/'snow', tom = uansett), `on_word` (ord som må stå i en
         kalenderhendelse, tom = uansett), `sort`. **`bag_packed`:** `day`, `member_id`, `rule_id`.
      2) **Regelen for hva som skal med må være nøyaktig lik,** ellers viser iPhone og iPad hver sin sekk:
         alle tre vilkårene som er satt må stemme samtidig, og står alle tre tomme skal tingen med hver dag.
         Se `seMatch()` – den gir også tilbake *hvorfor* tingen er med, som vises som liten tekst under navnet.
      3) **`day` er i MORGEN, ikke i dag.** Sekken pakkes om kvelden for dagen etter. Avkryssinga skrives med
         `on_conflict=family_id,day,member_id,rule_id`, så to enheter som trykker samtidig gir én rad.
      4) **Været:** `weather` sjekkes mot **morgendagens** melding, ikke dagens. Nettversjonen henter
         `daily=weather_code,temperature_2m_min,precipitation_sum&forecast_days=2` fra Open-Meteo og bruker
         element `[1]`. Grensene står i `seWx()`: snø = kode 71–77 eller 85–86, regn = 51–67, 80–82 eller
         nedbør ≥ 1 mm (og ikke snø), kaldt = laveste temperatur under 1 °C.
         **Kommer ikke meldinga fram, skal værtingene holdes utenfor** og en liten linje si hvorfor –
         ikke gjett, og ikke vis dem «for sikkerhets skyld».
      5) **Magien:** sekken fylles opp ting for ting mens barna huker av, og lokket legger seg ned med et
         klikk når alt er i. På iPhone kan dette bli penere enn i nettversjonen: `react-native-svg` eller
         Lottie på sekken, `react-native-reanimated` på fallet, og haptikk i det lokket lukker seg.
         Merk: når sekken er lukket, vises **ikke** innholdet – det er hele poenget med at lokket er nede.
      6) **Stjerne:** når et barn har fått alt i sekken, skriv +1 i `star_log` med
         `reason` = `'🎒 Sekkesjekken'` – én gang per barn per kveld, som i Morgenruta og Kveldsruta.
      7) **Kort på Hjem** fra kl. 15 til 22: hvor mange ting som mangler, og hvem det gjelder. Ellers skjult.
      8) **Seks forslag** for en tom familie (`seStarter()`): gymtøy (tirsdag), svømmetøy (torsdag),
         matpakke og drikkeflaske (hver dag), regnbukse (regn) og lue og votter (kaldt) – på familiens språk.
      43 nye tekstnøkler i `D` i `web/app.js` (`se*`) på alle tre språk – kopier dem til `lib/i18n.js`.
      Ukedagsnavna ligger som `seD0`–`seD6`. Emojiene i `SE_EMO` er Emoji 11 eller eldre av hensyn til
      iPaden (se C11) – på iPhone står du fritt.

## Klare til å tas – nettversjonen (Claude)

- [x] **C0. Ekte test av kameraet.** Det finnes ingen test som faktisk kobler opp WebRTC mellom to
      nettlesere, og kamerafeil har kommet igjen og igjen. Lag en testrigg: lokal WebSocket som
      hermer Supabase sin Phoenix-kanal, to Chromium-faner med falske kamera/mikrofoner, og sjekk
      at bildet kommer fram, at «Snakk» og «Vis meg» virker, og at statusteksten stemmer.

- [x] **C1. dB-tall ved siden av nattkurven.**
- [x] **C2. Hostealarm** – kjenner igjen korte, kraftige lyd-støt og teller hoster per natt.
- [x] **C3. Oppvåkninger i søvnrapporten** – tell periodene med lyd, ikke bare toppen.
- [x] **C5. Vis «hørt» først når lyden spiller.** I `web/live.js` setter `playClip()` nå
      `sleep_clips.heard` før avspilling er bekreftet. Speil `Playback` i `app/(tabs)/sleep.js`.
      Vent til lyden har kommet i gang, behold «ny» ved feil og la brukeren prøve igjen.
      Må virke i Safari 12.
- [x] **C6. Vis hentefeil i søvnrapporten.** `loadSleep()` i `web/live.js` tolker feil fra
      `sleep_log` og `sleep_clips` som tomme svar. Vis en feilmelding og «Prøv igjen» som i
      `app/(tabs)/sleep.js`, så en nettfeil ikke ser ut som en rolig natt. Tre språk og Safari 12.
- [x] **C7. Utforsk nattkurven med fingeren.** Speil `NightGraph` i `app/(tabs)/sleep.js` i
      `web/live.js`. Vis tidspunkt og nivå (0–100) for høyeste måling i valgt stolpe,
      antall hoster og en egen tekst ved hull i dataene. Bruk `sleep_log`, tre språk og Safari 12.

- [x] **C8. Dagens utfordring: upsert peker ikke på riktig nøkkel.** `chSendPhoto()` i `web/app.js` sender
      `Prefer: resolution=merge-duplicates` mot `challenge_shots` uten `on_conflict`. Tabellen har `id` som
      primærnøkkel og `unique (family_id, day, member_id)` ved siden av, så PostgREST ser bare `id` – sender
      samme person et nytt bilde samme dag, blir det 409 i stedet for at bildet byttes ut. Legg på
      `?on_conflict=family_id,day,member_id` (se `huntSave()` i samme fil, som gjør det riktig).
      Sjekk samtidig `tv_votes` og `dinner_spins` på samme måte. Funnet 26.12.2026. [Claude]

- [x] **C9. Morgenruta i nettversjonen.** Fra klokka sju viser hjemme-iPaden en rolig rute for morgenen:
      hvem skal hvor i dag (fra `events`), været og hva man bør ha på seg, avkryssing av tannpuss, klær,
      frokost, sekk og sko per person, og en nedtelling til «ut døra» som skifter farge grønn → gul → rød.
      Hele rekka gir en stjerne til barnet. Ny tabell `routine_plan` (når de skal ut) og `routine_ticks`
      (hva som er gjort i dag). Idé fra `IDEER.md` 26.12.2026. [Claude]

- [x] **C10. Kveldsruta i nettversjonen.** Morgenrutas lillebror, som Aleksander får se motsatt vei: fra sen
      ettermiddag teller iPaden ned til leggetid med samme linje, men månen stiger i stedet for sola, og kortet
      blir mørkere og varmere for hvert steg som går. Fem steg per person (rydde, pyjamas, tannpuss, bok,
      godnatt-klem), full rekke gir barnet en stjerne, og «Dette venter i morgen» viser morgendagens avtaler
      så de vet hva de står opp til. Gjenbruker `routine_ticks` med egne steg – ny kolonne `bed_at` i
      `routine_plan`. Idé fra `IDEER.md` 27.12.2026. [Claude]
      **Ferdig 28.12.2026.** `evening()`, `kvTick()`, `kvPaint()`, `kvHome()` i `web/app.js`, `.kv*` i
      `web/familie.css`, migrasjon `20261228060000_evening.sql`. Testet i Playwright: ingen JS-feil, kortet
      mørkner riktig på 25 min igjen, Hjem-kortet dukker opp kl. 19:30, og Morgenruta er urørt.

- [x] **C11. Tannbørste-emojien i Morgenruta blir en tom rute på iPad mini 2.** `MOSTEPS` i `web/app.js`
      bruker 🪥 (U+1FAA5), som kom i Emoji 13.0 – iOS 12 har bare til og med Emoji 11, så den eldste iPaden
      viser en tom firkant der. Kveldsruta bruker 🧼 (Emoji 11) i stedet og er trygg. Bytt 🪥 til 🧼, eller
      noe annet fra Emoji 11 eller eldre, så ser de to rutene like ut på alle enheter.
      Funnet 28.12.2026 under bygging av C10. Eier: **Claude** (`web/app.js`).
      **Ferdig 29.12.2026.** `MOSTEPS` bruker nå 🧼 (U+1F9FC, Emoji 11) – samme emoji som Kveldsruta,
      så de to rutene ser like ut på alle enheter.

- [x] **C12. Oversiktsveggen – se alle kameraene samtidig.** [Claude] **Bedt om av Aleksander 28.12.2026**, og han
      valgte stillbilde-varianten framfor live video i alle rutene. Dette er neste dags funksjon.
      I dag finnes flere kameraer allerede (`VW.stations` i `web/live.js`, «Gjør denne til kamera» med navn
      og modus), men de vises som en liste, og `viewerOpen()` lukker forrige kamera fordi `VW.target` er ett
      enkelt kamera med ett `<video id="remotev">`.
      **Bygg et rutenett over «Kameraer hjemme» i `camView()`:**
      1) Hvert kamera som står på tar et lite stillbilde av seg selv: tegn `selfv` til et canvas på 320 px
         bredde og hent `toDataURL('image/jpeg', 0.5)` – ca. 15–25 kB. Safari 12 klarer dette fint.
      2) Send bildet på sanntidskanalen som alt finnes (`rtBroadcast`), som `{ t: 'snap', img: ... }`.
         **Ingen lagring noe sted** – bildene går bare til familiens egen kanal og lever i minnet.
         Det er også svaret på personvernet: ingenting havner i databasen eller i Storage.
      3) **Bare når noen ser på.** Seeren kringkaster `{ t: 'wall', on: true }` når kameraskjermen er åpen,
         og kameraene sender da ett bilde hvert 5. sekund i 30 sekunder før de må bli spurt på nytt.
         Står ingen på skjermen, sendes ingenting – da koster veggen null om natta.
      4) Hver rute viser navn, modus-ikon (📷/🌙/🐶), lydnivå fra `levelMeter` og «sist sett».
      5) **Magien:** ruta der det er lyd eller bevegelse lyser opp og pulserer av seg selv, så øyet går dit
         uten å lete. Gjenbruk grensene fra gråtvarselet og hostetellinga – ikke bygg ny lyddeteksjon.
      6) Trykk på en rute → `viewerOpen(key)` akkurat som i dag, med full live video, snakk, vis meg og nattsyn.
      **Rør ikke** søvnmonitor, gråtvarsel og hostetelling – veggen skal være et tillegg oppå det som virker.
      Tre språk. Senere (egen oppgave, ikke nå): en «vis live i alle ruter»-knapp for telefon og PC, som er
      for tung for iPad mini 2 og dessuten bør vente på TURN-fiksen i PR #16.
      **Ferdig 29.12.2026.** `wallSnap()`, `wallAsk()`, `wallStop()`, `wallLevel()`, `wallMotion()` på kamerasiden
      og `stationsHtml()`, `paintSnaps()`, `drawStations()`, `wallWatch()`, `wallAgo()` på seersiden i `web/live.js`,
      CSS-klassene `.cw*` i `web/familie.css`. Ingen ny tabell, ingen migrasjon, ingenting lagres.
      Bildet er 320 px JPEG (kvalitet 0,5) tegnet fra `selfv` til et canvas og sendt som `{ t: 'snap' }` på
      `cam:<familie-id>`. Kameraet sender bare i 30 sekunder om gangen; seeren fornyer med `{ t: 'wall', on: true }`
      hvert 12. sekund mens kameraskjermen er åpen, og slutter når live video åpnes eller fanen forlates.
      `hot` regnes ut på kameraet med `SENS[ST.sens]` – samme grenser som gråtvarselet og hundevakta bruker.
      Testet med Playwright: to Chromium-faner (kamera + seer) over en falsk Phoenix-kanal – ingen JS-feil,
      stillbildet kommer fram som JPEG, ruta får `hot` og pulserer ved lyd, fire kameraer blir to kolonner,
      trykk åpner live video og Lukk gir veggen tilbake. Søvnmonitor, gråtvarsel og hostetelling er urørt.

- [x] **C13. Huskartet – hvem er hjemme, uten ett eneste bilde.** [Claude] Anbefalt idé fra 29.12.2026,
      rett etter Oversiktsveggen. Veggen svarer på *hva* som skjer. Huskartet svarer på *hvor* – og gjør det
      uten bilder i det hele tatt, så iPaden kan stå på hele natta uten at noen føler seg overvåket.
      **Bygg en bryter over «Kameraer hjemme» i `camView()` med to visninger: 🔲 Veggen (som i dag) og 🏠 Huskart.**
      1) En enkel plantegning av leiligheten som én SVG: Kjøkkenet og Barnerommet øverst, Gangen som korridor
         på tvers, Stua nederst – de fire navnene «Gjør denne til kamera» allerede tilbyr (`camNames`).
         Rommet finnes ved å slå opp kameranavnet i `camNames` på alle tre språk, så et kamera som er døpt
         på makedonsk havner i riktig rom likevel.
      2) **Ny melding `{ t: 'puls', on: true }` ved siden av `wall`** – kameraet svarer med `{ t: 'beat' }` som
         bare har lydnivå, bevegelse og `hot`. **Ingen JPEG.** Et slag er noen titalls byte mot 15–25 kB for
         et stillbilde, så kartet kan stå på hele natta på iPad mini 2 uten å koste noe.
      3) Rommet lyser rolig når kameraet står der og det er stille, og varmt når det er lyd eller bevegelse.
         Gjenbruk `hot` fra kameraet – ikke bygg ny lyddeteksjon.
      4) **Magien:** rommet lyser opp i varm farge akkurat der det skjer noe, som et hus sett ovenfra i mørket,
         og lydringer brer seg utover fra rommet mens lyden står på.
      5) Trykk på et rom med kamera → `viewerOpen(key)` som i dag, med full live video.
      **Rør ikke** søvnmonitor, kamera, gråtvarsel og hostetelling – kartet er et tillegg oppå det som virker.
      Tre språk. Ingen ny tabell, ingen migrasjon, ingenting lagres.
      **Ferdig 30.12.2026.** `beatSend()`, `pulsAsk()`, `beatStop()` på kamerasiden og `HROOMS`, `roomIdx()`,
      `housePlan()`, `houseHtml()`, `houseLine()`, `paintHouse()`, `mapWatch()`, `camWatch()`, `camViewTabs()`
      på seersiden i `web/live.js`, CSS-klassene `.hk*` i `web/familie.css`. Bryteren over «Kameraer hjemme»
      husker valget i localStorage (`camview`). Kameraet svarer på `{ t: 'puls' }` med `{ t: 'beat' }` hvert
      3. sekund i 30 sekunder – uten bilde. Stillbildene fra veggen oppdaterer også kartet, så begge visninger
      er ferske. Testet i Playwright med fire kameraer (ett døpt på makedonsk, ett med et navn kartet ikke
      kjenner): ingen JS-feil, rommene får riktig klasse, `paintHouse()` flytter det varme rommet uten å tegne
      kartet på nytt, lydringene animerer, og hele nettversjonen laster uten en eneste konsollfeil.
      93 av 93 tester i `tests/` grønne. Søvnmonitor, gråtvarsel og hostetelling er urørt.

- [x] **C14. Rop i rommet – hold inne et rom i Huskartet, så lyser iPaden der borte.** [Claude]
      Anbefalt idé fra 30.12.2026, dagen etter Huskartet. Huskartet vet allerede hvilken iPad som står i
      hvilket rom, og Lykta vet hvordan man får en iPad til å lyse. Dette er den ene knappen som mangler
      mellom dem: «Middag!» til barnerommet uten å rope gjennom leiligheten, og uten at barna trenger telefon.
      1) En rad med rop-brikker under kartet: 🍽️ Middag!, 👋 Kom hit, 🌙 Legge seg, ❤️ Glad i deg –
         hver med sin egen farge. Valget huskes i localStorage.
      2) **Hold inne et rom** (ikke trykk – trykk åpner fortsatt live video): rommet fylles med fargen
         nedenfra og opp mens du holder, og i det det er fullt sendes ropet.
      3) **Ny melding `{ t: 'shout' }` på samme sanntidskanal som `puls` og `wall`.** Ingenting lagres –
         verken i databasen eller i Storage. Ingen ny tabell, ingen migrasjon.
      4) iPaden i rommet våkner fra nattskjermen, lyser opp i fargen med stor emoji, teksten og hvem som
         ropte, og spiller den vennlige klangen fra «Rop på dem». Forsvinner av seg selv.
      5) **Magien:** rommet du holder inne fylles opp med farge mens du holder – og i det du slipper, lyser
         rommet både i kartet ditt og på iPaden der borte, i samme sekund.
      **Rør ikke** søvnmonitor, kamera, gråtvarsel og hostetelling. Tre språk.
      **Ferdig 31.12.2026.** `SHOUTS`, `shoutOf()` og `shout()` på kamerasiden, og `shoutsHtml()`,
      `shoutNow()`, `roomPaint()`, `chipPaint()`, `holdBind()`, `shoutFire()` og `bindShout()` på seersiden
      i `web/live.js`, `.hkgrow`/`.hkshouts`/`.hkshead`/`.hksc` i `web/familie.css` og `.shoutov` i
      `web/style.css`. Over kanalen sendes **bare nøkkelen** (`sh1`–`sh4`) – ikke tekst og ikke farge – så
      iPaden slår opp ropet i sitt eget språk, og en ukjent nøkkel blir ignorert. Fyllet i rommet er en
      vanlig `<rect>` som vokser med `setAttribute`, så det virker på iPad mini 2 uten CSS-animasjon.
      Ropet lukker nattskjermen (`dark(false)`) og ligger over den (z-index 61). Hold-lytterne bindes både
      fra `drawStations()` og fra `FHX.after('cam')`, med `data-hb` som vakt mot dobbel binding.
      Testet i Playwright med to faner (kamera + seer) over en falsk Phoenix-kanal: 23 av 23 sjekker grønne
      og ingen JS-feil – rop-brikkene, valget som huskes, fyllet som vokser til riktig høyde i riktig farge,
      ropet som når fram med riktig tekst og avsender, nattskjermen som våkner, og at et kort trykk
      fortsatt ikke roper. 93 av 93 kjørbare tester i `tests/` grønne. Søvnmonitor, kamera, gråtvarsel og
      hostetelling er urørt. **Ingen ny åpen kildekode** – klangen, plantegninga og fargene fantes alt i repoet.

- [x] **C15. Turtavla – «Hvem sin tur er det?»** [Claude] Anbefalt idé fra 31.12.2026.
      Husarbeidet som husker seg selv: oppvaskmaskinen, hundeturen, søppelet. Appen vet hvem som
      gjorde det sist, og viser **bare én ting** – hvem som står for tur nå. Ett trykk på «Gjort»,
      og turen går videre av seg selv. Ingen lister å føre, ingen påminnelser, ingen mas.
      1) Ny skjerm **«Turer»** under Lister i `web/app.js`.
      2) Ny migrasjon `supabase/migrations/20270101060000_chores.sql`: `chores` (rekkefølge som
         `turn_ids uuid[]` + `turn_idx`, `every_days`, `last_day`, `last_by`) og `chore_log`
         (hvem som faktisk gjorde det). Begge med RLS `family_id in (select public.my_family_ids())`.
      3) Kort på Hjem med den ene turen som står for tur nå.
      4) **Magien:** ikonet hopper i en bue bort til neste persons ansikt og lander med et lite sprett.
      **Ferdig 1.1.2027.** `TU_EMO`, `TU_START`, `turAll()`, `turPeople()`, `turIdx()`, `turNextIdx()`,
      `turDueIn()`, `turQueue()`, `turPick()`, `turTurnTxt()`, `turDueTxt()`, `turLastTxt()`, `turHop()`,
      `turSound()`, `turHome()`, `turFaces()`, `chores()`, `turTake()`, `turSkip()`, `turAdd()` og
      `turStarter()` i `web/app.js`, og `.tucard`/`.tufaces`/`.tuface`/`.tuhop`/`.turow`/`.tuevery`
      i `web/familie.css`. 42 nye tekstnøkler på alle tre språk. `tuTurn` har `%` der navnet skal inn,
      fordi makedonsk har motsatt ordstilling – ikke to halve nøkler (det første forsøket brukte tomme
      strenger, og `t()` faller tilbake til nøkkelnavnet når verdien er tom; Playwright fanget det).
      Turnavnene lagres slik familien skrev dem, så baba kan legge inn sine på makedonsk.
      Personer som slettes fra `members` hoppes over i rekka i stedet for å knekke turen.
      «Hopp over» flytter bare turen og skriver ingenting i `chore_log`.
      Testet i Playwright mot en falsk Supabase: **37 av 37 sjekker grønne** og ingen JS-feil –
      Hjem-kortet, skjermen, svaret øverst, hele rekka, hoppet som starter og rydder etter seg,
      riktig person i loggen, «hopp over» som ikke logger, ny tur med rekkefølge og «hver uke»,
      og hele skjermen på norsk, makedonsk og engelsk uten rå nøkler. 93 av 93 kjørbare tester
      i `tests/` grønne. Søvnmonitor, kamera, gråtvarsel og hostetelling er urørt.
      **Ingen ny åpen kildekode** – alt er bygget med det som lå i repoet fra før.

- [x] **C17. Sekkesjekken – hva skal *i* sekken til i morgen.** [Claude] Idé fra IDEER.md 1.1.2027.
      Kveldsruta sier i dag bare at sekken skal pakkes. Den vet ikke *hva* som skal ned i den.
      Gymtøy på tirsdager, svømming på torsdager, regnbukse når meldinga sier regn, og det som
      står i kalenderen i morgen. Det er ikke pakkinga som er tung, det er
      å huske hva som skulle i sekken klokka kvart på åtte.
      1) Nytt kort **«🎒 Sekkesjekken»** i Kveldsruta i `web/app.js`, under «I morgen».
      2) Ny migrasjon `supabase/migrations/20270102060000_bag.sql`: `bag_rules` (ukedag, ting,
         emoji, hvem den gjelder, værregel) og `bag_packed` (hva som er huket av i dag).
         Begge med RLS `family_id in (select public.my_family_ids())`.
      3) Morgendagens værmelding hentes i samme kall som klokkeværet (Open-Meteo `daily`).
      4) **Magien:** sekken på skjermen fylles opp, ting for ting, mens barna huker av –
         og lukkes med et klikk når alt er i.
      **Ferdig 2.1.2027.** `SE_EMO`, `SE_START`, `seRules()`, `seDate()`, `seWd()`, `seWx()`, `seCalHit()`,
      `seMatch()`, `seWhyTxt()`, `sePeople()`, `seFor()`, `sePacked()`, `seDone()`, `seFull()`, `seTotal()`,
      `seLeft()`, `seAllIn()`, `seWxWaiting()`, `seStarToday()`, `seClick()`, `seBagSvg()`, `seCountTxt()`,
      `seHome()`, `seCard()`, `seEditCard()`, `sePack()`, `seAdd()`, `seDel()` og `seStarter()` i `web/app.js`,
      og `.secard`/`.seperson`/`.sesplit`/`.sebag`/`.seflap`/`.seinside`/`.seitem`/`.senext` i `web/familie.css`.
      43 nye tekstnøkler på alle tre språk. Tre vilkår per ting (ukedag, vær, ord i kalenderen) som alle
      må stemme samtidig; står alle tre tomme, skal tingen med hver dag. `bag_packed.day` er **i morgen**,
      ikke i dag. Morgendagens melding hentes i samme kall som klokkeværet, og `loadWx()` kalles nå også
      fra Kveldsruta, så værreglene virker selv om man aldri er innom Hjem.
      Kommer ikke meldinga fram, holdes værtingene utenfor og en linje sier hvorfor – vi gjetter ikke.
      Stjerne til barnet når sekken er full, én gang per kveld, som i Morgenruta og Kveldsruta.
      Testet i Playwright mot en falsk Supabase: **45 av 45 sjekker grønne** og ingen JS-feil –
      hvert vilkår hver for seg, at svømmetøyet på feil ukedag holdes utenfor, at Matteos egne fotballsko
      bare er i hans sekk, at lokket står åpent og lukker seg, at innholdet skjules når sekken er lukket,
      riktig unik nøkkel og riktig dag i `bag_packed`, stjerna, avhuking begge veier, ukeplanen,
      at teksten beholdes når man bytter modus, og hele skjermen på norsk, makedonsk og engelsk.
      93 av 93 kjørbare tester i `tests/` grønne (`kamera.test.mjs` og `kamera-layout.test.mjs` mangler
      fortsatt `ws`/`puppeteer-core` i containeren – samme feil før og etter).
      Søvnmonitor, kamera, gråtvarsel og hostetelling er urørt.
      **Ingen ny åpen kildekode** – alt er bygget med det som lå i repoet fra før.

- [ ] **C18. Temperaturen – psykisk helse-delen, første skjerm.** [Claude] Avklart 2.1.2027.
      Ett trykk om dagen for de voksne: *hvor mye har du igjen i dag?* De to skivene står side om side.
      Det er et **signal, ikke en samtale** – man slipper å finne ordene når man er tom, og det er
      nettopp da man ikke orker å si det. Se `IDEER.md` 2.1.2027 for de to reglene som gjelder hele delen.

      **1) Tilgangsregelen er snudd, og det er den viktigste delen av oppgaven.**
      Alt annet i appen bruker `family_id in (select public.my_family_ids())`, altså hele familien.
      Her er det ikke nok: barna og hjemme-iPaden skal **ikke kunne lese dette i det hele tatt**.
      Regelen må i tillegg kreve at leseren selv er `role = 'adult'` i samme familie:
      ```sql
      using (
        family_id in (select public.my_family_ids())
        and exists (select 1 from public.members m
                    where m.user_id = auth.uid() and m.family_id = checkins.family_id
                      and m.role = 'adult')
      )
      with check (member_id in (select id from public.members where user_id = auth.uid()))
      ```
      `with check` gjør at man bare kan skrive **sin egen** rad. `role = 'home'` (iPaden), `'kid'` og
      `'grand'` faller utenfor. Dette er strengere enn AGENTS.md-regelen, ikke svakere.
      **Den private teksten ligger i en egen tabell,** fordi RLS virker per rad og ikke per kolonne:
      `checkin_notes` leses bare av den som skrev den (`member_id in (select id from public.members
      where user_id = auth.uid())`), ikke av den andre voksne.

      **2) Ny migrasjon `supabase/migrations/20270103060000_checkins.sql`:**
      `checkins` (`family_id`, `member_id`, `day`, `level` smallint 1–5, `created_at`,
      unik på `family_id, member_id, day`) og `checkin_notes` (`family_id`, `member_id`, `day`, `text`).
      Skriv med `on_conflict=family_id,member_id,day` så to enheter ikke gir 409.

      **3) Skjermen.** Ikke i fanelinja under Lister – den er delt med barna og har alt fjorten faner.
      Inngang fra Innstillinger, og et diskret kort på Hjem om kvelden som **bare vises for `isAdult()`**
      og aldri for `role === 'home'`. Skiva har fem trinn med ord, ikke tall:
      tom · nesten tom · ok · god · full. Ett trykk, ferdig. Den private notatlinja er valgfri.

      **4) Magien:** de to skivene fylles opp side om side, med en tynn linje mellom seg.
      Er **begge** på ett av de to laveste trinnene, kommer det ett kort med noe **konkret**, ikke noe pent:
      «Dere er begge på rødt i dag. Dropp middagshjulet – ta frossenpizza», «Sett leggetida en halvtime
      fram», «Hopp over kveldsstegene i kveld». Tre–fire forslag, på familiens eget språk.

      **5) Hva den IKKE skal være, og dette er like viktig som det den skal være:**
      ingen graf over humøret over tid, ingen streaks, ingen «du har ikke sjekket inn på 5 dager»,
      ingen score, ingen diagnose, ingen «du virker deprimert». Vis **bare i dag**.

      **6) Sikkerhetsnettet, nederst på skjermen, rolig og alltid der:** «Trenger du å snakke med noen?»
      Hjelpetelefonen **116 123** (Mental Helse, døgnåpen) · **Foreldresupport** (116 123, tastevalg 2) ·
      Kirkens SOS **22 40 00 40** (døgnåpen) · legevakt **116 117** · nødnummer **113**.
      Numrene er sjekket mot helsenorge.no 2.1.2027 – ikke skriv dem fra hukommelsen, og ikke endre dem
      uten å sjekke på nytt. Én linje skal si rett ut at appen er et verktøy og ikke behandling.

      **7) Tre språk** som alltid. Nøkkelprefiks `ov*` (overskudd) i `D` i `web/app.js` – `tp`, `tu`, `se`,
      `sk`, `mo`, `kv` er opptatt. Emoji 11 eller eldre av hensyn til iPad mini 2 (se C11).

      **8) Husk at dette repoet er offentlig.** Ikke skriv hvem i familien funksjonen er for, hvorfor den
      ble bestilt, eller noe om helsa til en navngitt person – verken i kode, kommentarer, commit-meldinger
      eller Issue #3. Produktkrav hører hjemme her; det personlige gjør det ikke.

## Personvern og GDPR

Aleksander 2.1.2027: **alt personlig skal være privat for den enkelte familien, ingen utenfor skal
kunne se noe.** Regelen står som hard regel 9 i `AGENTS.md`.

**Revisjon gjort 2.1.2027 (Claude). Grunnmuren er på plass:** alle 32 tabellene har RLS slått på,
alle har en policy med `family_id in (select public.my_family_ids())`, `chat`-bøtta i Storage er
**ikke** offentlig, og filene der er låst til familiemappa (`(storage.foldername(name))[1]`).
Ingen tabell mangler tilgangsregel. Det som mangler er ikke sperrene – det er rettighetene
familien har etter GDPR, og lagringstida.

- [ ] **P1. «Slett familien min».** Retten til sletting (GDPR art. 17) finnes ikke i dag. En voksen
      må kunne slette hele familien – alle tabeller **og** filene i `chat`-bøtta – og få bekreftelse
      på at det er gjort. `on delete cascade` tar det meste når `families`-raden går, men Storage
      ryddes **ikke** av cascade og må slettes for seg. Krever bekreftelse i to steg, og bare voksne.
      Eier: **Vega** (funksjon i `supabase/`), **Claude** (knapp i `web/`), **Astra** (knapp i appen).
- [ ] **P2. «Last ned alt dere har om oss».** Dataportabilitet (art. 20). Én knapp som lager én
      JSON-fil med familiens rader fra alle tabellene, og en liste over filene i `chat`-bøtta.
      Eier: **Vega** (Edge Function), **Claude** (knapp i `web/`).
- [ ] **P3. Lagringstid på alt som vokser.** Dataminimering (art. 5). Disse vokser i dag uten grense:
      `sleep_clips` (lyd av barna om natta – det mest følsomme i appen), `sleep_log`, `chore_log`,
      `bag_packed`, `client_log`, `notify_log`, `locations`, `place_cache`, `reactions`.
      Foreslått: nattlyd 30 dager, logger 90 dager, resten 1 år. Automatisk rydding, ikke manuell.
      Eier: **Vega**. Tallene må godkjennes av Aleksander før de settes.
- [ ] **P4. Hvor ligger dataene?** Supabase-prosjektet må stå i EU-region, og det må finnes en
      databehandleravtale (DPA) med Supabase. Ingen agent kan sjekke dette uten Aleksanders
      pålogging. Eier: **Aleksander** – svar inn i denne oppgaven.
- [ ] **P5. Personvernerklæring.** Kreves både av GDPR og av App Store før utgivelse. Må si hva som
      lagres, hvor lenge, hvorfor, hvem som har tilgang, og hvordan man får alt slettet. Må også
      dekke at appen lagrer **barns** data (art. 8), inkludert lyd om natta og posisjon.
      Eier: **Nova** (utkast), **Aleksander** (godkjenner).
- [ ] **P6. Strengere enn familien der det trengs.** Hard regel 9 sier at følsomme data skal ha en
      strengere regel enn «hele familien». Første tilfelle er C18 (psykisk helse – bare voksne).
      Gå gjennom resten med samme blikk: `sleep_clips` og `locations` er de to neste kandidatene.
      Eier: **Vega**.


## Dingser i huset – må avklares med Aleksander først

Disse krever pålogging mot tjenester han eier, så de kan ikke bygges ferdig av en agent alene.
Se «Dingser i huset» i `IDEER.md` for hva de skal gjøre.

- [ ] **D1. Xiaomi-lys** – trenger sky-token eller en bro hjemme.
- [ ] **D2. Smart Life / Tuya-ovner** – trenger utviklerkonto hos Tuya.
- [ ] **D3. TV** – AirPlay/Chromecast fra kveldens vinnerfilm.

- [x] **C4. Ekte steder fra OpenStreetMap i «Finn på».** Se beskrivelsen i `IDEER.md` under 24.12.2026.
      Kort: ny tabell `place_cache` (family_id, lat, lon, places jsonb, updated_at, RLS på `my_family_ids()`),
      liten Overpass-spørring med en liste av speil som prøves i rekkefølge, resultatet caches i en uke,
      og dagens kartsøk beholdes som fallback når Overpass svarer 504 – noe de gjør ofte.

## Oppgaver til Nova (Grok) – arkitekt, med til 8.1.2027

Les `PROMPT-GROK.md` først. Nova bygger ikke i `web/`, `app/`, `lib/`, `components/` eller
`supabase/` – han tegner opp, og de andre bygger. Les også «Fire ønsker fra Aleksander
25.12.2026» nederst i `IDEER.md`, som er det han faktisk har bedt om.

- [x] **R1. Kartlegg hele appen i `ARKITEKTUR.md`.** Fila finnes ikke. Lag den.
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

## 26.12.2026 – løft mot topp-10 (denne økta)

- [x] Hjem-kort på iPhone åpner ekte skjermer, ikke en fane inne i Hjem.
- [x] Lister er en oversikt med levende kort. Middag, utfordring og finn på vises som WebView.
- [x] Safari 12-skanner, dato/natt-tester, «i morgen» tåler sommertid, utfordringsbilde kan byttes.
- [x] Speilet `web/` til `ilievskism/hjemmemonitor-` under `familie/` (commit `46c4fb2`).

## 26.12.2026 – runde 2

- [x] Visuell polish: kort, nattstemning, feiring når noe krysses av, tom-tilstander.
- [x] Invitasjon med `som=` – lenken kan gjøre mottakeren til riktig person.
- [x] C5, C6, C7 og C8. Lister på iPad i to rader.
- [x] Speilet runde 2 av `web/` til `hjemmemonitor-` (commit `8e511b3`).

## 26.12.2026 – runde 3 (Nova)

- [x] A11 Stjernejakten på iPhone: 16 kort, vending med haptikk, «Jakt på denne i kveld».
- [x] A3 Lykta-widget (Hjem-skjerm og låseskjerm) med av/på og nattlys. Krever nytt TestFlight-bygg.
- [x] A2/A7: stille morgenvarsel om søvnklipp, utfordring kl. 08 og kollasj kl. 20. `notify_log` hindrer dobbeltvarsel.
- [x] C1–C3: ≈ dB, hostetelling (fantes) og oppvåkninger i søvnrapporten, også på iPhone.
- [x] C4: OpenStreetMap-steder med `place_cache`, tre Overpass-speil og kartsøk som reserve.
- [x] C0: kameratestrigge med falsk Phoenix-kanal og to Chromium-faner.
- [x] A5, A6 og A8 forblir parkert (WebView). D1–D3 venter på Aleksanders pålogginger.
- [x] Speil `web/` til `ilievskism/hjemmemonitor-` under `familie/` etter merge. *Speilet 27.12.2026 (`6e38773`).*

## 26.12.2026 – samtale og monitor etter ekte iPad-test

- [x] Svart remote-video: ICE-kø, Safari 12-strømmer, STUN/TURN, status først når bildet er tilkoblet.
- [x] Fullskjerm theater for Ring familien og Kamera/Monitor, med kontroller over bunnmenyen.
- [x] StatusBar følger dag/natt og mørk video. TestFlight-kort i innstillinger + `invite-beta.yml`.
- [x] Speil den nye `web/` til iPadene etter merge. *Speilet 27.12.2026 (`6e38773`).*

## Funn fra gjennomgang (Vega)

- [x] **G1. `web/call.js`: mangler fornyelse av JWT (`onToken`) på sanntidskanalen `call:<family>`.** [Claude]
      **Fikset 1.1.2027.** Det var verre enn beskrevet: `FHX.onToken` ble bare kalt fra
      `window.__setToken` i `web/app.js`, som er iPhone-appens vei inn. På iPadene fornyet
      `refresh()` tokenet uten å si fra til **noen** av kanalene. Nå sier `saveSess()` fra hver
      gang innloggingen fornyes, og `web/call.js` pakker `prev.onToken` slik `web/live.js` gjør,
      så både `cam:` og `call:` får det nye tokenet. 12 av 12 nye sjekker grønne.
      `web/live.js:1137` sender nytt `access_token` på Phoenix-kanalen når sesjonen fornyes etter ~1 time,
      men `web/call.js:435-465` pakker ikke `FHX.onToken`. På iPad som står på lenge mister `call:<family>`
      gyldig token slik at innkommende anrop kan feile stille. Eier: **Claude** (`web/call.js`).

- [ ] **G2. WebRTC mangler TURN-server i produksjon (`window.TURN_CONFIG` settes aldri).** [Vega]
      Både `web/call.js:18` og `web/live.js:94` leser `window.TURN_CONFIG`, men den er ikke konfigurert
      noen steder. Mellom 4G/5G (symmetrisk NAT) og hjemme-WiFi holder ikke bare STUN – bildet blir svart.
      Anbefaling: ikke legg faste TURN-passord i `web/`; bygg en JWT-beskyttet Edge Function i `supabase/functions/`
      som utsteder kortsiktige TURN-tokens (f.eks. Cloudflare Calls TURN) som `web/call.js` og `web/live.js` henter.
      Eier: **Vega** (`supabase/functions/`) + **Claude** (`web/call.js`, `web/live.js`).

- [ ] **G3. `lib/family.js`: mangler `family_id`-filter på Realtime `DELETE`/`tv_votes`, og mangler `familyId` i `digest`.**
      `lib/family.js:143` lytter på `DELETE` uten `filter: 'family_id=eq.' + fid` (samme for `tv_votes` på linje 146).
      Etter migrasjonen `20261226230000_commercial_security_rls.sql` har tabellene `REPLICA IDENTITY FULL`, så filteret
      kan legges på for å unngå unødvendig Realtime-last ved multi-familie. Send også `familyId: fid` i `notify`
      `type: 'digest'`-kallene (`lib/family.js:201-204`) så brukere med flere familier får varsel for riktig familie.
      Eier: **Astra** (`lib/family.js`).

- [ ] **G4. Slett bildefiler i Storage (`chat`-bøtta) når album eller albumbilder slettes.**
      `lib/family.js:285-292` (`deleteAlbumPhoto` / `deleteAlbum`) og tilsvarende i `web/app.js` sletter kun
      databaseraden, slik at bildefilene blir liggende i Storage. `chat_delete`-policyen er fjernet fra
      `20261226230000_commercial_security_rls.sql`, og Storage-opprydding er utsatt til `web/live.js` filtrerer
      `&favorite=is.false` og en smal policy kun for `sleep/` er lagt til.
      Eier: **Astra** (`lib/family.js`) og **Claude** (`web/app.js`).

- [x] **G5. Sikkerhet rundt beta-deling og TestFlight-invitasjoner.** [Claude] **Fikset 1.1.2027.**
      1) `invite-beta.yml` og `testflight-gruppe.yml` masker nå e-posten med `::add-mask::` og
      skriver den ikke lenger i loggen eller i `GITHUB_STEP_SUMMARY`. Repoet **er** offentlig –
      det er bekreftet, ikke antatt. 2) `web/app.js` har ny `tfOk()` som bare godtar lenker som
      starter med `https://testflight.apple.com/`, både når den lagres og når den deles sammen
      med familiekoden. Ny tekstnøkkel `tfBad` på tre språk.
      **I tillegg funnet og fikset:** `testflight-link.yml` pekte på den **interne** gruppa
      «Team (Expo)» (`8f236f69…`). Derfor svarte Apple 409 da den ble kjørt 25.12. Den peker nå
      på den eksterne gruppa «Familien» (`78874a9f…`), og kjører grønt.
      *Opprinnelig beskrivelse:*
      1) `.github/workflows/invite-beta.yml:116-153` skriver mottakers e-postadresse og offentlig TestFlight-lenke
      i klar tekst til workflow-logg og `GITHUB_STEP_SUMMARY` i et offentlig repo (`ilievskism/familie-app`) –
      masker verdiene med `::add-mask::` og unngå å skrive e-post/lenke i sammendraget.
      2) `app/settings.js:52-58` og `web/app.js:2103` bør sjekke at TestFlight-lenken starter med
      `https://testflight.apple.com/` før lagring og deling sammen med familiekoden.
      Eier: **Nova** (`.github/workflows/invite-beta.yml`), **Astra** (`app/settings.js`), **Claude** (`web/app.js`).

## TestFlight – hvorfor lenken ikke virket (1.1.2027, Claude)

Aleksander ba 1.1.2027 om lenken så Andrijana kan bli med. Status, undersøkt mot App Store Connect:

- Den eksterne gruppa **«Familien»** finnes (`78874a9f-317d-41a4-9e9f-77007c7b2472`), og den
  offentlige lenken er på: `https://testflight.apple.com/join/ufDm5jbD`.
- Men lenken svarer **«This beta isn't accepting any new testers right now.»** Det er verifisert
  ved å åpne den, ikke gjettet.
- Grunnen er tre ting som alle sto tomme:
  1. Gruppa ble laget med `hasAccessToAllBuilds: false`, og **ingen bygg** er lagt i den.
     En ny tester har dermed ingenting å installere.
  2. `betaAppReviewDetail` er **helt tom** (ingen kontaktperson). Apple krever den for eksterne testere.
  3. `betaAppLocalizations` er **tom lista** – ingen beskrivelse, ingen e-post for tilbakemeldinger.
- Nyeste bygg er **19** (`1cde757f…`), lastet opp 27.12.2026. Det er aldri sendt til beta-vurdering.

- [ ] **C16. Kjør `testflight-klargjor.yml`.** Arbeidsflyten er skrevet og pushet 1.1.2027.
      Den gjør alle fire tingene i riktig rekkefølge. Den mangler bare kontaktopplysningene,
      som Apple krever og som ingen agent skal finne på selv: fornavn, etternavn, e-post og
      telefon. De skrives inn når arbeidsflyten kjøres, ligger aldri i repoet, og maskeres i
      loggen. Etter det tar Apples beta-vurdering vanligvis omtrent et døgn.
