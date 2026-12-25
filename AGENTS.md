# AGENTS.md – les denne før du endrer noe

Denne fila er for AI-agenter som jobber i repoet (Codex/ChatGPT «Astra», Claude, Gemini).
Aleksander eier prosjektet. Skriv alt han skal lese på **norsk (bokmål)**.

## Hva appen er

«Familie Hjem» – familieapp for Aleksander, kona Andrijana, barna Ilina og Matteo,
baba og dedo i Makedonia, og hunden (Jack Russell).

Tre deler, samme database:
- `app/`, `lib/`, `components/` – **iPhone-appen** (Expo / React Native, expo-router, SDK 58)
- `web/` – **nettversjonen** for gamle iPader, Android og PC. Speiles til repoet
  `ilievskism/hjemmemonitor-` under `familie/` og ligger på
  https://ilievskism.github.io/hjemmemonitor-/familie/
- `supabase/migrations/` – database og tilgangsregler. Pushes automatisk av GitHub Actions
  når noe i `supabase/` endres.

## Designregel (viktigst)

**Alt skal føles HIGH TECH, men søtt.** Ikke kjedelige lister og skjemaer. Ting skal lyse,
bevege seg og svare – men varmt og familievennlig, ikke kaldt og sterilt.
Hver ny funksjon skal ha minst én ting som føles som magi.
Aleksander har ADHD: det skal være lett å skumme, og svaret skal stå først.

## Harde regler

1. **Gammel Safari (iOS 12, iPad mini 2) må virke.** I `web/`: ingen `?.`, ingen `??`,
   ingen `replaceAll`, ingen `Promise.allSettled`, ingen flex-`gap`, `clamp()`, `:is()`,
   `aspect-ratio` eller `inset`. Bruk `var` og `function`. CSS-variabler er greit.
   Skriv `-webkit-`-varianter av animasjoner og transformer.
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

## Hvem gjør hva (så vi ikke tråkker på hverandre)

Fire agenter jobber i repoet. Hver har sin mappe, og rører ikke de andres.

| Mappe | Eier |
|---|---|
| `app/`, `lib/`, `components/` (iPhone-appen) | **Astra** (Codex / ChatGPT) |
| `web/` (nettversjonen) | **Claude** |
| `supabase/` (database, tilgangsregler, varsler) | **Vega** (Gemini Pro) |
| `supabase/migrations/` | alle tre – én **ny** fil hver, aldri endre en som alt er kjørt |
| `tests/`, `ARKITEKTUR.md` | **Nova** (Grok) – arkitekt, med fram til 8.1.2027 |
| `IDEER.md`, `OPPGAVER.md` | alle fire – legg til nederst, ikke skriv om andres linjer |

Vega går i tillegg gjennom det de to andre har pushet siste døgn og skriver funn som
**G-oppgaver** i `OPPGAVER.md` – særlig manglende tilgangsregler og syntaks som knekker Safari 12.
Finner du noe i en annens mappe: **skriv en oppgave, ikke fiks det selv.**

Nova (Grok) bygger ikke i noen av de tre mappene. Han ser på helheten, skriver `ARKITEKTUR.md`,
eier `tests/`, og legger igjen **R-oppgaver** i `OPPGAVER.md` som de andre tar. Han er med
til 8. januar 2027.

Oppstartspromptene ligger i `PROMPT-CODEX.md` (Astra), `PROMPT-GEMINI.md` (Vega)
og `PROMPT-GROK.md` (Nova).

Oppgavebokstaver i `OPPGAVER.md`: **A** = Astra, **C** = Claude, **D** = dingser i huset
(krever Aleksanders pålogginger), **G** = funn fra Vega, **R** = forslag fra Nova.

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
