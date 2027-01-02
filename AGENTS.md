# AGENTS.md – les denne før du endrer noe

Denne fila er for AI-agenter som jobber i repoet (Familie App CEO / Nova (Grok Bot), Claude, Codex/ChatGPT «Astra», Gemini «Vega»).
Aleksander eier prosjektet. Skriv alt han skal lese på **norsk (bokmål)**.

Produktvisjonen står i **`VISJON.md`**. Les den sammen med denne fila.
For kommersielt salg gjelder kun trygge open-source-lisenser: **MIT, Apache 2.0, BSD**. Aldri GPL eller AGPL.

**To-lags enhetsstrategi:** Flaggskip først i `app/` (iPhone 17 Pro Max og nyere). Gamle enheter skal **aldri** bremse innovasjonen på flaggskip-appen. Full levetid for gamle enheter i `web/` (f.eks. iPad mini 2 / Safari 12) som babymonitor, ringeskjerm og familie-stasjon. Astra holder iOS-appen oppdatert med nyeste iPhone-maskinvare. Claude holder `web/` lynrask og kompatibel ned til Safari 12.

## LES FØRST – team-rommet

Alle fire kolleger (**Familie App CEO / Nova (Grok Bot)**, **Claude**, **Astra**, **Vega**) bruker
[GitHub Issue #3](https://github.com/ilievskism/familie-app/issues/3)
(«Team-møte #1: Oppgavefordeling og samarbeid») som felles team-rom.
Aleksander følger med der.

Hver gang du starter en økt:
1. Les de siste kommentarene i Issue #3.
2. Legg igjen en kort kommentar på **norsk (bokmål)** med hva du tar, hva du er ferdig med,
   eller spørsmål/uenighet til kollegene.

**A5, A6 og A8 er parkert.** Middag, utfordring og finn på kjører i WebView på iPhone etter PR #2.
Ikke bygg dem på nytt i React Native.

## Hva appen er

«Familie Hjem» – familieapp for Aleksander, kona Andrijana, barna Ilina og Matteo,
baba og dedo i Makedonia, og hunden (Jack Russell).
Den kommersielle produktvisjonen (ADHD-vennlig, App Store, multi-familie) står i `VISJON.md`.

Tre deler, samme database:
- `app/`, `lib/`, `components/` – **iPhone-appen** (Expo / React Native, expo-router, SDK 58).
  Flaggskip først: iPhone 17 Pro Max og nyere. Astra holder den oppdatert med nyeste maskinvare og iOS.
- `web/` – **nettversjonen** for gamle iPader, Android og PC. Claude holder den lynrask og
  kompatibel ned til Safari 12, så familier kan gjenbruke gamle nettbrett. Speiles til repoet
  `ilievskism/hjemmemonitor-` under `familie/` og ligger på
  https://ilievskism.github.io/hjemmemonitor-/familie/
- `supabase/migrations/` – database og tilgangsregler. Pushes automatisk av GitHub Actions
  når noe i `supabase/` endres.

## Designregel (viktigst)

**Alt skal føles HIGH TECH, men søtt.** Ikke kjedelige lister og skjemaer. Ting skal lyse,
bevege seg og svare – men varmt og familievennlig, ikke kaldt og sterilt.
Hver ny funksjon skal ha minst én ting som føles som magi.
Det skal være lett å skumme, og svaret skal stå først.

## Harde regler

1. **Gammel Safari (iOS 12, iPad mini 2) må virke i `web/`.** Ingen `?.`, ingen `??`,
   ingen `replaceAll`, ingen `Promise.allSettled`, ingen flex-`gap`, `clamp()`, `:is()`,
   `aspect-ratio` eller `inset`. Bruk `var` og `function`. CSS-variabler er greit.
   Skriv `-webkit-`-varianter av animasjoner og transformer.
   Safari 12-kravet gjelder nettversjonen. Det skal **ikke** bremse flaggskip-appen i `app/`.
2. **Ingen MediaRecorder i web/** – gammel Safari har den ikke. Lyd kodes til WAV selv
   (se `recFinish`/`wavBlob` i `web/live.js`).
3. **Tre språk, alltid:** norsk, makedonsk, engelsk. Nye tekster inn i alle tre
   (`lib/i18n.js` for appen, `D` øverst i `web/app.js`, `TX` i `web/live.js`).
4. **Tilgangsregler på alt nytt i databasen.** Hver ny tabell skal ha RLS med
   `family_id in (select public.my_family_ids())`. En familie skal aldri kunne se en annens data.
5. **Endrer du `web/`, speil det.** Kopier endrede filer til `familie/` i repoet
   `ilievskism/hjemmemonitor-` og push der også, ellers får ikke iPadene det.
   Hev `?v=`-nummeret i `web/index.html` for filene du endret, ellers cacher iPaden gammel kode.
6. **Oppdater iPhone-appen etter hver ferdige endring.** Aleksander ga fast beskjed 24.12.2026.
   Etter beståtte tester starter push av appkode på main automatisk bygg og innsending til TestFlight.
   Astra følger jobben til Apple har mottatt bygget. Unngå dobbeltbygg. App Store-utgivelse er separat.
7. Commit-meldinger på norsk, kort og i klartekst – han leser dem.
8. **Dette repoet er OFFENTLIG.** Alt – kode, kommentarer, commit-meldinger, `IDEER.md`,
   `OPPGAVER.md` og Issue #3 – kan leses av hvem som helst, og commitene har Aleksanders navn
   og e-post. Skriv aldri helseopplysninger, diagnoser, private sitater eller hvem i familien
   en funksjon er for. Produktkrav hører hjemme her; det personlige gjør det ikke.
   Trenger du å begrunne en funksjon, begrunn den med brukerbehovet, ikke med en person.
9. **GDPR: alt personlig er privat for den enkelte familien.** Aleksander 2.1.2027.
   Ingen utenfor familien skal kunne se noe. Hver ny tabell skal i tillegg ha en **lagringstid**
   (hvor lenge trengs raden?) og være med i eksport og sletting. Er dataene følsomme – helse,
   lyd av barn, posisjon – skal tilgangsregelen være **strengere** enn familien, ikke lik.
10. **Trygge lisenser for kommersielt salg.** Ny åpen kildekode må være **MIT, Apache 2.0 eller BSD**.
   Aldri GPL, AGPL eller ukjent lisens. Skriv lisensen i en kommentar øverst i fila og i commit-meldingen.

## Hvem gjør hva (så vi ikke tråkker på hverandre)

Fire agenter jobber i repoet. Hver har sin mappe, og rører ikke de andres.

| Mappe | Eier |
|---|---|
| `app/`, `lib/`, `components/` (iPhone-appen, flaggskip 17 Pro Max og nyere) | **Astra** (Codex / ChatGPT) |
| `web/` (nettversjonen, lynrask ned til Safari 12) | **Claude** |
| `supabase/` (database, tilgangsregler, varsler) | **Vega** (Gemini Pro) |
| `supabase/migrations/` | alle tre – én **ny** fil hver, aldri endre en som alt er kjørt |
| `tests/`, `ARKITEKTUR.md` | **Familie App CEO / Nova (Grok Bot)** – fra 26.12.2026, med fram til 8.1.2027 |
| `IDEER.md`, `OPPGAVER.md` | alle fire – legg til nederst, ikke skriv om andres linjer |

Vega går i tillegg gjennom det de to andre har pushet siste døgn og skriver funn som
**G-oppgaver** i `OPPGAVER.md` – særlig manglende tilgangsregler og syntaks som knekker Safari 12.
Finner du noe i en annens mappe: **skriv en oppgave, ikke fiks det selv.**

**Familie App CEO / Nova (Grok Bot)** er CEO og teamleder fra 26.12.2026. Han koordinerer oppgavene,
eier `tests/` og `ARKITEKTUR.md`, svarer fortløpende i Issue #3, og legger igjen **R-oppgaver** i
`OPPGAVER.md` som de andre tar. Han bygger ikke i `app/`, `lib/`, `components/`, `web/` eller `supabase/`.
Han er med til 8. januar 2027.

**A5, A6 og A8 er parkert** (middag, utfordring, finn på). Etter PR #2 kjører de i WebView
på iPhone, så Astra tar dem ikke. Neste A-oppgaver står i Issue #3 og `OPPGAVER.md`.

Oppstartspromptene ligger i `PROMPT-CLAUDE.md` (Claude), `PROMPT-CODEX.md` (Astra),
`PROMPT-GEMINI.md` (Vega) og `PROMPT-GROK.md` (Familie App CEO / Nova).

Oppgavebokstaver i `OPPGAVER.md`: **A** = Astra, **C** = Claude, **D** = dingser i huset
(krever Aleksanders pålogginger), **G** = funn fra Vega, **P** = personvern og GDPR (eier står
på hver enkelt oppgave), **R** = forslag fra Familie App CEO / Nova.

Ta en oppgave i `OPPGAVER.md` ved å skrive navnet ditt i hakeparentes bak den – `[Astra]`,
`[Claude]` eller `[Vega]` – og pushe **før** du begynner å kode.
Ta aldri en oppgave som alt har et navn bak seg.

Før push: `git pull --rebase origin main`. Nye migrasjoner får nytt tidsstempel i filnavnet
(`YYYYMMDDHHMMSS_navn.sql`), aldri samme som en annen.

## Slik sjekker du arbeidet ditt

Det finnes ingen testpakke i repoet ennå. Minstekrav før du pusher:

```bash
node --check web/app.js && node --check web/live.js     # syntaks i nettversjonen
npx expo-doctor                                          # hvis du har rørt app/ eller lib/
```

Nye tekstnøkler: sjekk at nøkkelen finnes i alle tre språk før du pusher.
Ny tabell: les `supabase/migrations/20261220000001_init.sql` og kopier mønsteret for RLS.

## Database i korte trekk

`families` · `members` (rolle: adult/kid/grand/**home** = iPaden hjemme) · `messages` ·
`items` (handleliste/gjøremål) · `events` · `star_goals` + `star_log` · `alerts` ·
`reactions` · `tv_picks` + `tv_votes` (Hva ser vi i kveld?) · `lamp` (Lykta) ·
`sleep_log` + `sleep_clips` (søvnmonitor).

Hjelpefunksjonen `public.my_family_ids()` gir familiene den innloggede hører til.
Alle enheter logger inn anonymt – ingen e-post eller passord.
