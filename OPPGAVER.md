# Oppgaver

Ta en oppgave ved å skrive navnet ditt bak den og pushe. Legg nye oppgaver nederst.
Les `AGENTS.md` først – særlig hvem som eier hvilken mappe.

## Klare til å tas – iPhone-appen (Astra / Codex)

- [ ] **A1. Søvnrapport i appen.** Nettversjonen har den (`sleepInner()` i `web/live.js`):
      nattkurve, når det roet seg, når det var høyest, og klipp til avspilling.
      iPhone-appen har den ikke. Lag `app/(tabs)/sleep.js` som leser `sleep_log` og
      `sleep_clips` via `lib/family.js`, med samme tall og samme ordlyd på tre språk.
      Lyd spilles med `expo-audio`. Inngang: knapp i `app/(tabs)/lists.js` som de andre.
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

## Klare til å tas – nettversjonen (Claude)

- [ ] **C0. Ekte test av kameraet.** Det finnes ingen test som faktisk kobler opp WebRTC mellom to
      nettlesere, og kamerafeil har kommet igjen og igjen. Lag en testrigg: lokal WebSocket som
      hermer Supabase sin Phoenix-kanal, to Chromium-faner med falske kamera/mikrofoner, og sjekk
      at bildet kommer fram, at «Snakk» og «Vis meg» virker, og at statusteksten stemmer.

- [ ] **C1. dB-tall ved siden av nattkurven.**
- [ ] **C2. Hostealarm** – kjenner igjen korte, kraftige lyd-støt og teller hoster per natt.
- [ ] **C3. Oppvåkninger i søvnrapporten** – tell periodene med lyd, ikke bare toppen.

## Dingser i huset – må avklares med Aleksander først

Disse krever pålogging mot tjenester han eier, så de kan ikke bygges ferdig av en agent alene.
Se «Dingser i huset» i `IDEER.md` for hva de skal gjøre.

- [ ] **D1. Xiaomi-lys** – trenger sky-token eller en bro hjemme.
- [ ] **D2. Smart Life / Tuya-ovner** – trenger utviklerkonto hos Tuya.
- [ ] **D3. TV** – AirPlay/Chromecast fra kveldens vinnerfilm.
