# Oppsett – steg for steg

Dette gjør du **én gang**. Etterpå bygges appen automatisk hver gang koden endres.
Tips: del B og C er enklest på PC-en (du må kopiere noen lange nøkler).

Alle «secrets» legges inn her: **GitHub → familie-app → Settings → Secrets and variables → Actions → New repository secret**.
Skriv navnet nøyaktig som det står (store bokstaver).

---

## A. Supabase (serveren) – ca. 5 min

1. Åpne prosjektet `familie` på **supabase.com**.
2. Gå til **Project Settings → API** (eller «Data API» / «API Keys»):
   - Kopier **Project URL** og **publishable / anon key**, og send dem til Claude i chatten.
     *(Disse er ment å være offentlige – de gir ingen tilgang alene.)*
3. Lag disse tre secrets i GitHub:

| Navn | Hvor du finner verdien |
|---|---|
| `SUPABASE_PROJECT_REF` | Den korte koden i prosjekt-adressen: `https://`**`abcdefgh`**`.supabase.co` |
| `SUPABASE_DB_PASSWORD` | Database-passordet du valgte da du lagde prosjektet |
| `SUPABASE_ACCESS_TOKEN` | supabase.com → klikk på profilen din → **Access Tokens** → **Generate new token** |

4. GitHub → **Actions** → **Database og varsler (Supabase)** → **Run workflow**. Vent til den blir grønn ✅.

> Ble steget «Slå på anonym innlogging» gult? Gå da til Supabase → **Authentication → Sign In / Providers** og slå på **Allow anonymous sign-ins**.

---

## B. Expo (bygger appen i skyen) – ca. 2 min

1. **expo.dev** → klikk på profilen din → **Account settings → Access tokens** → **Create token**.
2. Lag secret `EXPO_TOKEN` med verdien.

---

## C. Apple – ca. 10 min (best på PC)

### C1. Nøkkel så Expo kan signere og laste opp appen
1. **appstoreconnect.apple.com → Users and Access → Integrations → App Store Connect API → Team Keys → +**
2. Navn: `Expo`, tilgang: **App Manager** → **Generate**.
3. Last ned nøkkelen (`.p8`-filen). **Den kan bare lastes ned én gang!**
4. Lag secrets:

| Navn | Verdi |
|---|---|
| `ASC_KEY_P8` | Hele innholdet i `.p8`-filen (åpne den i Notisblokk og kopier alt, også `-----BEGIN…` og `-----END…`) |
| `ASC_KEY_ID` | «Key ID» som står ved nøkkelen |
| `ASC_ISSUER_ID` | «Issuer ID» som står øverst på samme side |
| `APPLE_TEAM_ID` | **developer.apple.com/account → Membership details → Team ID** |

### C2. Nøkkel for push-varsler
1. **developer.apple.com → Certificates, IDs & Profiles → Keys → +**
2. Kryss av for **Apple Push Notifications service (APNs)** → **Continue → Register** → last ned `.p8`.
3. **expo.dev → prosjektet familie-app → Credentials → iOS → com.ilievskism.familie → Push Key → Add** → last opp filen.
   *(Dette steget kan gjøres etter første bygg, når prosjektet finnes hos Expo.)*

---

## D. Første bygg og TestFlight

1. GitHub → **Actions → iOS-bygg (TestFlight) → Run workflow**.
   Første gang lages sertifikater automatisk. Byggingen tar 15–30 minutter hos Expo (følg med på expo.dev).
2. Lag appen i App Store Connect: **Apps → + → New App**
   - Plattform iOS, navn **Familie Hjem** (er navnet tatt, velg et annet), språk norsk,
   - Bundle ID **com.ilievskism.familie**, SKU `familie-app`.
3. Kopier appens **Apple ID** (et tall under «App Information») → lag secret `ASC_APP_ID`.
4. Kjør **iOS-bygg** igjen. Nå sendes appen automatisk til **TestFlight**.
5. Installer **TestFlight** fra App Store på iPhonen, og legg deg selv til som tester i App Store Connect → TestFlight.

### Automatisk bygg ved hver endring
GitHub → **Settings → Secrets and variables → Actions → Variables → New variable**: `APP_READY` = `true`.

---

## E. Familien

- Den første som åpner appen trykker **Lag en ny familie**.
- De andre trykker **Jeg har en invitasjonskode** og skriver koden (står på forsiden og under ⚙︎).
- Gamle iPader (iOS 12) bruker nettversjonen – den kobles til samme familie i fase 3.
