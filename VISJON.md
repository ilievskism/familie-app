# Visjon – Familie Hjem

**Svaret først:** Familie Hjem skal bli en kommersiell **App Store Top 10-familieapp**, designet **ADHD- og nevrodivergens-vennlig fra bunnen av**. Lav friksjon, visuell ro, én ting av gangen, varme belønninger og barnerutiner – slik at den føles befriende god for **alle** familier.

Aleksander eier prosjektet. Godkjent 26.12.2026.

---

## 1. Visjon

Familie Hjem er laget for familier der hverdagen skal være lett å holde i hodet.

- **ADHD- og nevrodivergens-vennlig fra bunnen av.** Ikke et tillegg, ikke et tema – hele produktet.
- **Lav friksjon.** Få trykk, tydelige valg, ingen skjemaer som stjeler kvelden.
- **Visuell ro.** Én ting av gangen. Svaret står først. Lett å skumme.
- **Varme belønninger.** Stjerner, små seiere og barnerutiner som føles gode, ikke masete.
- **For alle familier.** Det som hjelper en ADHD-hjerne, hjelper travle foreldre, besteforeldre og barn like godt.

Første familie er Aleksander, Andrijana, Ilina, Matteo, baba og dedo i Makedonia, og hunden. Produktet skal tåle mange familier, hver med sin egen låste verden.

---

## 2. Designstandard

**HIGH TECH, men søtt.** 2026-nivå: ting skal lyse, bevege seg og svare – varmt og familievennlig, ikke kaldt og sterilt.

Hver kjernefunksjon har minst én liten **«magi»-detalj**: et lys, en bevegelse, en lyd, en haptikk, en belønning. Magien skal gjøre hverdagen lettere, ikke mer skjermtid for skjermtidens skyld.

Tre språk alltid: **norsk, makedonsk, engelsk**.

---

## 3. To-lags enhetsstrategi

Nyeste flaggskip og gamle enheter lever side om side. De skal ikke holde hverandre igjen.

| Lag | Hvor | Regel |
|---|---|---|
| **Flaggskip først** | `app/` – iPhone 17 Pro Max og nyere | Bygg på nyeste teknologi og oppdater fortløpende for nye toppmodeller og nye iOS-versjoner: ProMotion 120 Hz, Dynamic Island / Live Activities, moderne haptikk, widgets, kamera/lyd og siste UI-standard. Gamle enheter skal **aldri** bremse innovasjonen på flaggskip-appen. |
| **Full levetid for gamle enheter** | `web/` – f.eks. iPad mini 2 / Safari 12 | Familier skal fortsatt kunne gjenbruke gamle iPader og nettbrett som babymonitor, ringeskjerm og familie-stasjon uten å kjøpe nytt utstyr – via den lette, progressive nettversjonen. |

**Astra / Codex** holder iOS-appen oppdatert med nyeste iPhone-maskinvare (17 Pro Max og nyere).
**Claude** holder `web/` lynrask og kompatibel ned til Safari 12.

---

## 4. Kommersielle krav

Appen skal kunne selges trygt i App Store.

| Krav | Regel |
|---|---|
| Multi-familie-sikkerhet | Streng RLS per familie. En familie skal **aldri** se en annens data. Mønster: `family_id in (select public.my_family_ids())`. |
| Personvern | Ingen reklame. Ingen sporing. Ingen salg av data. |
| GDPR | Alt personlig er privat for den enkelte familien. Ingen utenfor familien skal kunne se noe. Familien skal kunne **se, ta med seg og slette** alt appen har om dem, og ingenting skal ligge lenger enn det trengs. Avklart 2.1.2027. Se «Personvern og GDPR» i `OPPGAVER.md`. |
| Lisenser for salg | Kun trygge open-source-lisenser: **MIT, Apache 2.0, BSD**. Aldri GPL eller AGPL. Aldri ukjent lisens. |

Ny åpen kildekode: skriv lisensen i en kommentar øverst i fila og nevn den i commit-meldingen.

---

## 5. 24/7-driftsmodell

Produktet skal være våkent, også når ingen sitter og koder.

1. **Daglig open-source-scouting kl. 09.** Bare funn med MIT, Apache 2.0 eller BSD. Toppfunn postes i [GitHub Issue #3](https://github.com/ilievskism/familie-app/issues/3).
2. **Kontinuerlig bygg- og helsesjekk hver 6. time.** TestFlight, Supabase og nettversjonen.
3. **Grønne tester før hver merge.** Inkludert Safari 12 (iPad mini 2) og alle tre språk. Kjør `node --test tests/*.mjs`. Ingen merge på rødt.

---

## 6. 4-kollega-teamet

Fire kolleger, hver sin mappe. Felles møterom: [GitHub Issue #3](https://github.com/ilievskism/familie-app/issues/3). Aleksander følger med der.

| Kollega | Rolle | Mappe |
|---|---|---|
| **Familie App CEO / Nova (Grok Bot)** | CEO, arkitekt, 24/7-scouting, møteleder, `tests/` og `ARKITEKTUR.md` | koordinerer; bygger ikke i andres mapper |
| **Claude** | Holder `web/` lynrask og kompatibel ned til Safari 12. Designsystem, spill, gamle iPader som babymonitor, ringeskjerm og familie-stasjon | `web/` |
| **Astra / Codex** | Holder iOS-appen oppdatert med nyeste iPhone-maskinvare (17 Pro Max og nyere). Widgets, varsler, App Store | `app/`, `components/`, `lib/` |
| **Vega / Gemini Pro** | Database, multi-familie RLS, sanntid/WebRTC, skalering, sikkerhetsreview | `supabase/` |

Hver kollega har ferdige prosjekt-instrukser:

- Claude: `PROMPT-CLAUDE.md`
- Astra / Codex: `PROMPT-CODEX.md`
- Vega / Gemini Pro: `PROMPT-GEMINI.md`
- Familie App CEO / Nova: `PROMPT-GROK.md`

Harde regler for kode, mapper og push står i `AGENTS.md`. Les den før du endrer noe.
