# Familie Hjem

Familie-app for hele familien – på nye **og** gamle enheter.
Ring hverandre, familiechat, handleliste og gjøremål, kalender og stjerner til barna. Norsk, makedonsk og engelsk.

Bygget med åpen kildekode: **Expo / React Native** (iPhone og Android fra én kode), **Supabase** (database, innlogging, sanntid, lagring) og **WebRTC** for samtaler.

## Faser

| Fase | Innhold | Status |
|---|---|---|
| 1 | Familier med invitasjonskode, chat med bilder, lister, kalender, stjerner, ekte push-varsler, 3 språk | ✅ kode ferdig – venter på oppsett |
| 2 | Samtaler som en ekte telefon (CallKit på iPhone, fullskjerm når låst) | ⏳ |
| 3 | Gamle enheter: nettversjon for iOS 12-iPader, «se hjemme» og søvnmonitor | ⏳ |
| 4 | App Store: personvernerklæring, skjermbilder, gjennomgang | ⏳ |

## Oppbygning

```
app/                 skjermer (expo-router)
  (tabs)/            Hjem, Chat, Lister, Kalender, Stjerner
  settings.js        innstillinger, familien, invitasjon, slett konto
components/          felles UI og oppstart (lag / bli med)
lib/                 Supabase-klient, familiedata i sanntid, push, språk, farger
supabase/
  migrations/        tabeller + tilgangsregler (Row Level Security)
  functions/notify   sender push-varsler via Expo
.github/workflows/   bygger iOS-appen i skyen og legger ut databasen
```

## Personvern i korte trekk

- Hver enhet logger inn anonymt; man blir med i en familie med en invitasjonskode.
- All data er låst til familien med Row Level Security i databasen.
- Bilder ligger i privat lagring og vises bare med tidsbegrensede lenker.
- «Slett kontoen min» under ⚙︎ fjerner kontoen og personen fra familien.

Se **SETUP.md** for oppsett steg for steg.
