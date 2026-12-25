# Arkitektur – Familie Hjem

Nova, 25.12.2026. Dette er kartet. De andre bygger.

**Viktigst først:** iPhone-appen er et skall rundt nettversjonen. Hjem og kamera *er* `web/`. Likevel er himmel, søvn, lister, TV, lykta, kalender, stjerner, chat og kart bygget en gang til i `app/`. Tre ferdige web-funksjoner (middag, utfordring, finn på) mangler som egne iPhone-skjermer – men Hjem-kortene åpner dem *inne i WebView-en*, så iPhone allerede har en halvveis versjon.

---

## 1. Tre deler, én database

| Del | Mapper | Hvem | Hva den er |
|---|---|---|---|
| Nettversjon | `web/` | Claude | iPad mini 2 (Safari 12), Android, PC. Speiles til `hjemmemonitor-` → https://ilievskism.github.io/hjemmemonitor-/familie/ |
| iPhone-app | `app/`, `lib/`, `components/` | Astra | Expo SDK 58. Hjem = WebView av `web/`. Kamera = WebView av `web/`. Resten er native. |
| Database | `supabase/` | Vega | 20 tabeller, anonym innlogging, RLS på alt. |

Alle enheter logger inn anonymt. Familien bindes med 8-tegns kode (`families.invite_code`).

---

## 2. Skjermer – begge steder, eller bare ett

| Skjerm | Nett (`web/`) | iPhone (`app/`) | Merknad |
|---|---|---|---|
| Oppstart / bli med | `onboarding()` i `app.js` | `components/Onboarding.js` | To flyter. iPhone-QR er `familie://join/KODE`. Del-lenken er nett-URL. |
| Hjem | `home()` | `app/(tabs)/index.js` → `WebScreen mode="home"` | **Samme skjerm.** iPhone viser nettversjonen. |
| Chat | `chat()` | `app/(tabs)/chat.js` | Bygget to ganger. Native chat er bedre på tastatur. |
| Kamera / søvnmonitor | `live.js` `camView` | `WebScreen mode="cam"` | **Samme skjerm.** |
| Søvnrapport | `sleepInner()` i `live.js` | `app/(tabs)/sleep.js` + `lib/sleep.js` | Bygget to ganger. Appen har finger-utforsking; iPad har det ikke (C7). |
| Kart | `live.js` Leaflet | `app/(tabs)/map.js` native maps | Bygget to ganger. Appen kan dele posisjon i bakgrunnen. |
| Handleliste / gjøremål | `lists()` | `app/(tabs)/lists.js` | Bygget to ganger. |
| Kalender | `calendar()` under Lister | `app/(tabs)/calendar.js` skjult fane | Bygget to ganger. iPhone når den fra Hjem-kort, ikke fra Lister. |
| Stjerner | `stars()` | `app/(tabs)/stars.js` | Bygget to ganger. |
| I kveld | `tonight()` | `app/(tabs)/tonight.js` | Bygget to ganger. |
| Lykta | `lampView()` | `app/(tabs)/lamp.js` | Bygget to ganger. Selve lyset vises bare på hjemme-iPaden (`lampOverlay`). |
| Himmelen | `skyView()` + `web/sky.js` | `app/(tabs)/sky.js` + `lib/sky.js` | Matte er synket (tester). UI er to stabler. iPhone har ekte kompass. |
| Middagshjulet | `dinner()` | **finnes ikke** | A5 vil bygge native. Hjem-kortet på iPhone åpner web-hjulet inne i Hjem-WebView. |
| Dagens utfordring | `challenge()` | **finnes ikke** | A6. Samme: Hjem-kort åpner web inne i Hjem. |
| Finn på | `tips()` | **finnes ikke** | A8. Samme. |
| Innstillinger | `settings()` | `app/settings.js` | Bygget to ganger. iPhone når den bare via Hjem-tannhjul (`go:set`). |
| Invitasjons-QR | `web/qr.js` på Hjem | `settings.js` | Ulik lenke: nett vs `familie://`. |

Faner nederst, begge: **Hjem · Chat · Kamera · Kart · Lister**.

Nett-Lister har 10 segment: handle, gjøremål, i kveld, middag, finn på, utfordring, himmel, lykta, kalender, stjerner.

iPhone-Lister har 4 segment + 2 knapper: handle, gjøremål, i kveld, lykta, pluss Himmelen og Søvn. Kalender og stjerner er skjulte faner.

---

## 3. Hybrid-fella på iPhone-Hjem

`WebScreen.js` `GO` kjenner: `set`, `chat`, `cal`, `stars`, `lists`, `map`, `cam`.

Hjem-kortene bruker `data-act`, ikke `data-tab`:

- Kalender-kort → `gocal` → `goNative('cal')` → native kalender. OK.
- Himmel / finn på / utfordring / middag → `gosky` / `gotips` / `gochall` / `godinner` → **ingen** `goNative`. WebView-en bytter til `S.tab = 'lists'` *inne i Hjem*. Fanelinja blir stående på Hjem. Brukeren tror de er på Hjem, men ser en underskjerm uten iPhone-faner.

Samtidig: Lister → Himmelen åpner **native** `sky.js`. To himler på samme telefon.

---

## 4. Tabeller – hvem bruker hva

| Tabell | Til hva | Nett | iPhone | Sanntid i appen |
|---|---|---|---|---|
| `families` | Navn, invitasjonskode | ja | ja | ja |
| `members` | Personer, rolle, foto, posisjonsflagg, push | ja | ja | ja |
| `messages` | Chat + bilder i Hjem-strømmen | ja | ja | ja |
| `reactions` | Hjerter på Hjem-innlegg | ja | bare via Hjem-WebView | nei i `family.js` |
| `items` | Handleliste (`shop`) og gjøremål (`todo`) | ja | ja | ja |
| `events` | Kalender | ja | ja | ja |
| `star_goals` + `star_log` | Stjerner | ja | ja | ja |
| `tv_picks` + `tv_votes` | I kveld | ja | ja | ja |
| `lamp` | Lykta | ja | ja | ja |
| `dinners` + `dinner_spins` | Middagshjul | ja | bare Hjem-WebView | nei |
| `challenges` + `challenge_shots` | Utfordring | ja | bare Hjem-WebView | nei |
| `locations` | Kart | ja | ja | egen kanal i `map.js` |
| `alerts` | Kamera/søvn/hund → push | ja (`live.js`) | nei native | – |
| `sleep_log` + `sleep_clips` | Nattkurve og søvnsnakk | ja | ja (`loadSleep`) | nei |
| `client_log` | Feilsøk kamera/push | ja | ja (push) | – |

Storage: én privat bøtte `chat`. Sti starter med `family_id`. Søvnklipp: `<family_id>/sleep/…`. Utfordring: `<family_id>/ch-…`.

`place_cache` finnes ikke. `AGENTS.md` lister ikke `dinners`, `challenges`, `locations`, `client_log`.

RPC: `create_family`, `peek_invite`, `join_family`, `rotate_invite`, `delete_me`.

`peek_invite` viser bare ledige plasser der `role <> 'kid'`. Barn kan ikke velge «jeg er Ilina» – de blir ny person, eller bruker hjemme-iPaden.

Push (`supabase/functions/notify`): `message` til alle med token unntatt avsender. `alert` bare til `adult`/`grand`. Ingen stille nattetime i funksjonen.

---

## 5. Bygget to ganger – der oppførselen spriker

| Hva | Nett | iPhone | Risiko |
|---|---|---|---|
| Søvn «roet seg» | `sleepBody()` i `live.js` | `sleepSummary()` i `lib/sleep.js` | Samme terskel 28 / 20 min / 11 målinger. Presentasjon ulik: iPad legger «høyest kl.» inn i tittelen. |
| Søvn henting | `loadSleep` svelger feil som tom liste | kaster feil, viser «Prøv igjen» | Nettfeil ser ut som rolig natt på iPad (C6). |
| Søvn «hørt» | settes før avspilling | venter til lyden går | C5. |
| Nattliste | bare netter med *klipp* | samme (`nightList`) | Stille natt med kurve men uten klipp dukker ikke opp i arkivet. |
| Himmel-UI | `skyView` + CSS-rose | native SVG + ekte kompass | Tall like. Katalog og tekster ligger to steder. |
| Himmel-valg | `chDayNum() % ok.length` | samme formel | OK så lenge `ok`-lista er lik. |
| Tema natt | `isNight()` 19–07, live | `NIGHT` i `theme.js` låses ved *oppstart* | iPhone bytter ikke tema kl. 19 uten restart. |
| Chat ulest | prikk på fanen | `unread = 0` hardkodet | iPhone-fanen viser aldri ulest. |
| Invitasjon | nett-URL + QR | QR = `familie://`, deling = nett-URL | To sannheter. |
| Klipp-levetid | 14 dager i koden | 14 dager | `IDEER.md` sier 3 døgn. Koden vant. |
| Lister-navigasjon | alt under Lister | kalender/stjerner bare fra Hjem | Folk leter på feil sted. |
| Profilbilde | `facePick` / `setFace` | `Avatar` *viser* `photo`, `saveMember` *skriver det ikke* | Aleksander: emoji skal være bilde. iPhone kan ikke legge inn bilde. |

Tekster: `D` i `web/app.js` (277 nøkler × 3), `TX` i `web/live.js` (102 × 3), `lib/i18n.js` (appen). Ingen synk. Himmel-katalogen ligger både i `SKYOBJ` (`web/app.js`) og `OBJECTS` (`lib/sky.js`).

---

## 6. Fire ulike «netter» – ikke bland dem

| Klokke | Regel | Hvor |
|---|---|---|
| Søvn-natt | kl. 12 → kl. 12. Før 12 hører til kvelden før. | `nightStart` / `nightKey` |
| Himmel-natt | skann fra kl. 14; før kl. 11 = forrige kveld. Mørke = sol under −8°. | `SKY.darkness` |
| Tema | 19–07 | `isNight` / `theme.js` |
| Hilsen | kveld fra 18 og før 05; morgen før 10 | `home()` |
| Utfordring avsløres | kl. 20 lokal tid | `CH_HOUR` |
| Kalenderdag (utfordring, tips, himmel-indeks) | `Math.round(Date.UTC(år, mnd, dag) / 864e5)` | `chDayNum` / `dayNum` |
| TV «i morgen» | `Date.now() + 864e5` | `tvTomorrow` – kan bomme ved sommertid |

---

## 7. Hjem-høyde i dag (R2)

Målt fra CSS, smal skjerm (&lt;900 px). iPhone 14 WebView ≈ 714 px synlig. iPad mini 2 ≈ 768×1024, samme stablede layout.

| Blokk | Ca. px | Fil |
|---|---|---|
| `.wrap` topp | 14 | `familie.css` |
| `.bar` | 44 | |
| `.hello` (merke 46 + h1 36 + sub) | 158 | `.hello` padding 18+20 |
| `.quick` | 132 | margin 22 |
| `.faces` | 136 | planet 100 + navn |
| `.nexts` | 64 | |
| **Sum før strømmen** | **≈ 548** | |
| Første innlegg-hode + `.pic` min 220 | 272 | |
| Første bilde starter | **≈ 600** | bare ~114 px av bildet synlig |

Mål: første bilde *helt* på første skjerm. Da må stabelen før strømmen ned til ≈ 420 px. Kutt ≈ 130 px. Se R-oppgavene.

Behold: ansikter med Saturn-ring når noen har delt, hilsen, ett trykk for å poste, bildene store.

---

## 8. Invitasjon – hva som faktisk skjer (R3)

Appen er ikke i App Store. TestFlight-gruppa «Team (Expo)» er intern. Offentlig lenke krever **ekstern** gruppe. Første bygg der må gjennom Apples beta-vurdering (omtrent ett døgn). Dette krever at Aleksander (eller en agent med App Store Connect-nøkkel) oppretter den eksterne gruppa – si ifra.

Anbefalt vei: **én nettlenke som alltid virker**, pluss TestFlight når den finnes.

`https://ilievskism.github.io/hjemmemonitor-/familie/?kode=KODE&som=MEDLEM_ID`

| Enhet | Hva de møter |
|---|---|
| Gammel iPad / Android / PC | Nett-onboarding, kode ferdig utfylt, velg person. Virker i dag. |
| iPhone uten app | Samme nettlenke. Kan bruke familien i Safari med en gang. Banner: «Hent TestFlight» når offentlig lenke finnes. |
| iPhone med app | I dag: `familie://join/KODE` bare hvis appen *ikke* har familie. Har de familie, kaster `join/[code].js` koden. |
| Før beta-vurdering | TestFlight-lenken sier at betaen ikke tar imot. Nettlenken er reserven. |

Koden må ligge i URL-en, ikke i minnet, mens de installerer. `som=` hopper over «hvem er du» for voksen/besteforelder/hjemme-iPad.

---

## 9. Hva som bør slås sammen

1. **Ikke port mer av `web/` til native.** Middag, utfordring og finn på skal vises i WebView, som Hjem og kamera. Native bare der telefonen kan noe iPaden ikke kan: push, bakgrunnsposisjon, ekte kompass, haptikk, kamera-rull.
2. Hjem-kort på iPhone skal kalle `goNative` (eller åpne native rute), ikke bytte fane inne i WebView.
3. Én invitasjonslenke. QR i appen skal peke på samme nett-URL som del-knappen.
4. Søvnrapport: iPad skal få samme feilvisning og finger-utforsking som appen (C5–C7). Ikke skriv en tredje rapport.
5. `style.css` har gammel oransje Hjem-design (`.calls`, `.hugs`, Fredoka). `familie.css` overstyrer. Rydd når Claude likevel er i CSS.

---

## 10. Filer som eier logikken

| Fil | Rolle |
|---|---|
| `web/app.js` (1927 linjer) | Gud-fil: UI, REST, tekster `D`, middag, utfordring, tips, himmel-UI |
| `web/live.js` (967) | Kamera, WebRTC, søvn, kart, tekster `TX` |
| `web/sky.js` / `lib/sky.js` | Samme efemeride, to kopier, tester holder dem like |
| `lib/family.js` | Appens data og handlinger |
| `lib/sleep.js` | Appens nattregler |
| `components/WebScreen.js` | Limet mellom app og nett |

Tester: `node --test tests/*.mjs`.
