# Idébank – Familie Hjem

Ønsker fra Aleksander (21.12.2026): appen skal også være en hjelpe-app for hjemmet for alt mulig –
TV, musikk, sende filer/bilder/videoer til hverandre, morsomme interaksjoner når man ikke er sammen,
nyttige og hjelpsomme ting, og smarte og lærerike ting for barna.

**Designregel (22.12.2026, fra Aleksander): alt skal føles HIGH TECH, men søtt.**
Ikke kjedelige lister og skjemaer. Ting skal lyse, bevege seg og svare – men varmt og familievennlig,
ikke kaldt og sterilt. Hver ny funksjon skal ha minst én ting som føles som magi.
Hver idé under skal vurderes mot dette før den lages.

Status: 💡 idé · 🛠️ under arbeid · ✅ ferdig

## Ferdig
- ✅ **Sekkesjekken** – Kveldsruta sier nå *hva* som skal i sekken til i morgen, ikke bare at den skal pakkes.
  Gymtøy på tirsdager, regnbukse når meldinga sier regn, fiolinen når «musikk» står i kalenderen. Sekken på
  skjermen fylles opp ting for ting, og lokket legger seg ned med et klikk når alt er i. *2.1.2027*
- ✅ **Turtavla – «Hvem sin tur er det?»** – husarbeidet som husker seg selv. Oppvaskmaskinen, hundeturen,
  søppelet: appen vet hvem som gjorde det sist og viser bare én ting – hvem som står for tur nå. Ett trykk på
  «Gjort», og ikonet hopper bort til neste persons ansikt og lander med et sprett. *1.1.2027*
- ✅ **Lykta** – hjemme-iPaden blir en lampe familien styrer fra telefonen: rolig pust, regnbue, nattlys,
  fest og stjernehimmel med Aleksanders egne DWARF 3-bilder. Hilsen vises stort på iPaden. *22.12.2026*
- ✅ **Hva ser vi i kveld?** – forslag og avstemning, vinneren vises stort. *22.12.2026*
- ✅ **Søvnsnakk-opptak** – iPaden tar opp 12 sekunder (med 3 sekunder før lyden startet) når det blir lyd om natta,
  koder WAV selv fordi gammel Safari mangler MediaRecorder, og rydder bort klipp eldre enn 3 døgn. *22.12.2026*
- ✅ **Nattkurve og søvnrapport** – lydnivå minutt for minutt, stolpediagram over natta, når det roet seg,
  når det var høyest, og klippene til avspilling. *22.12.2026*

- ✅ **Middagshjulet** – snurr hjulet, det lander på kveldens middag med tikkelyd, fanfare og konfetti. Snurrer noen på telefonen,
  snurrer hjulet på iPaden også. Ingrediensene legges i handlelista med ett trykk, og Hjem viser «… til middag i kveld».
  8 forslag å starte med (også tavče gravče). Konfetti fra canvas-confetti (ISC-lisens). *23.12.2026*
- ✅ **Dagens utfordring** – Samme lille oppdrag til hele familien hver morgen («Vis fram sokkene dine», «Finn noe blått»,
  «Ta et bilde av skyggen din»). Alle sender ett bilde i løpet av dagen, men bildene ligger med ryggen opp til kl. 20 –
  da faller hele kveldens kollasj på plass ett bilde om gangen, med konfetti. 24 oppdrag som går på rundgang, og familien
  kan bytte oppdrag eller skrive sitt eget. Konfetti fra canvas-confetti (ISC-lisens). *24.12.2026*

- ✅ **Hva finner vi på i dag?** – 40 forslag til ting å gjøre med barna, på tre språk. Appen ser på været der
  familien faktisk er (posisjon fra enheten) og årstida, og foreslår ute når det er pent, inne når det er vått,
  og noe hjemme når det er kaldt. «Vis det på kartet» åpner Apple Kart eller Google Maps med søkeordet på riktig
  språk og posisjonen som midtpunkt, så de finner nærmeste bålplass, lekeplass eller bibliotek. Forslaget kan
  legges rett i familiekalenderen. Ligger under Lister → «Finn på», og som kort øverst på Hjem. *24.12.2026*
- ✅ **Tilbake til Hjem overalt, og AirDrop-deling** – «‹ Hjem»-knapp på alle underskjermer (viktigst i
  iPhone-appen, der nettsiden ligger inni uten fanelinje), «Del invitasjonen» som åpner iPhone sin delingsmeny
  med AirDrop, og «Inviter»-knapp per person som ikke har blitt med ennå. *24.12.2026*
- ✅ **Søvnrapport på iPhone (A1)** – Lister → 🌙 Søvnrapport. Dra over nattkurven for å se
  lydtoppene, se hostetall og spill av søvnsnakk. Bruker expo-audio, expo-asset og expo-haptics
  (MIT). *24.12.2026*

- ✅ **Himmelen i kveld** – én ting å lete etter på himmelen før leggetid, med retning («se mot sørøst»),
  høyde både i grader og i knyttnever på strak arm, kompassrose som snurrer når du snur telefonen og lyser grønt
  når du peker rett på den, månefase, skydekke for kvelden og lista over hva mer som er oppe akkurat nå.
  16 objekter: planetene, Andromeda, Orion, Sjustjerna, Karlsvogna, Polarstjerna og flere – og pappas egne
  DWARF 3-bilder dukker opp når kveldens objekt er et av dem. «Vi så den!» gir en stjerne til barnet som fant den.
  Regnestykkene ligger i `web/sky.js`, skrevet i ren ES5 for Safari 12 og verifisert mot astronomy-engine (MIT)
  til under 0,1 grads avvik. Skydekke fra Open-Meteo (CC BY 4.0).
  Samme skjerm i iPhone-appen samme dag (Lister → 🔭 Himmelen), der kompasset er et ekte kompass:
  pila peker mens du snur deg, og det kiler når du treffer objektet. *25.12.2026*

- ✅ **Album** – hver familie lager sine egne bildealbum og deler dem med hele familien. Profilbilde i stedet for
  emoji, og «Himmelen i kveld» henter familiens eget bilde av kveldens objekt når de har tatt et.
  Aleksanders DWARF-bilder blir hans families album. *26.12.2026*
- ✅ **Morgenruta** – fra tidlig morgen viser iPaden og telefonen en rolig rute: hvor lang tid familien har igjen
  før de skal ut døra, hva de bør ha på seg etter været, hvem som skal hvor i dag, og fem steg hver – tannpuss,
  klær, frokost, sekk og sko – som barna huker av selv. Nedtellinga skifter farge grønn → gul → rød mens tida går,
  og sola går opp langs linja. Full rekke gir barnet en stjerne, og når alle er klare svinger døra opp med konfetti
  og en liten lyd. Nye tabeller `routine_plan` og `routine_ticks`. Ingen nye biblioteker. *27.12.2026*
- ✅ **Kveldsruta** – morgenrutas lillebror, motsatt vei. Fra ettermiddagen teller iPaden ned til leggetid
  med samme linje som om morgenen, men månen stiger i stedet for sola og vokser 🌒 → 🌕 mens tida går.
  Fem steg hver – rydde, pyjamas, tannpuss, bok og godnatt-klem – som barna huker av selv, full rekke gir
  barnet en stjerne, og «Dette venter i morgen» viser morgendagens avtaler så de vet hva de står opp til.
  Er alle klare, puster en liten figur i senga, det står «God natt – sov godt», og ett trykk setter Lykta
  til nattlys. Magien: kortet mørkner og blir varmere helt av seg selv, og stjerner tones inn over det –
  ingen knapp, det bare skjer. Ny kolonne `routine_plan.bed_at`; stegene deler `routine_ticks` med morgenen.
  Ingen nye biblioteker. *28.12.2026*
- ✅ **Stjernejakten** – himmelen husker hva familien har funnet. Hvert objekt de huker av med «Vi så den!» blir
  et kort i en samling på  16: kortet vendes med stjerneglans, og viser hvem som fant det og når. Kort de ikke
  har funnet ligger med ryggen opp – trykker de på et av dem, står det hvor objektet er på himmelen i kveld, og
  «Jakt på denne i kveld» gjør det til kveldens mål på hovedkortet. To merker å låse opp: alle planetene (5)
  og hele himmelen (16). Ny tabell `sky_finds`. Ingen nye biblioteker. *26.12.2026*
- ✅ **Oversiktsveggen** – alle kameraene hjemme i ett rutenett i stedet for en liste du må åpne ett og ett.
  Hvert kamera tegner et lite stillbilde av seg selv og sender det på familiens egen sanntidskanal hvert 5. sekund,
  men **bare mens noen faktisk ser på veggen** – står ingen der, sendes ingenting, og veggen koster null om natta.
  Ruta der det er lyd eller bevegelse lyser opp og pulserer av seg selv, så øyet går dit uten å lete. Trykk på en
  rute og den åpnes som full live video med snakk, vis meg og nattsyn, som før. **Ingenting lagres** – verken i
  databasen eller i Storage. Ønske fra Aleksander 28.12.2026. Ingen ny tabell, ingen nye biblioteker. *29.12.2026*
- ✅ **Huskartet** – en plantegning av leiligheten der rommet lyser der det skjer noe, helt uten bilder.
  Kameraet sender bare et «slag» med lydnivå, bevegelse og `hot` – noen titalls byte – så kartet kan stå
  på iPaden hele natta uten at noen føler seg overvåket. *30.12.2026*
- ✅ **Rop i rommet** – hold inne et rom i Huskartet, og iPaden som står der lyser opp i fargen du valgte,
  viser ropet på sitt eget språk og gir fra seg en vennlig klang. «Middag!» til barnerommet uten å rope
  gjennom leiligheten, og uten at barna trenger telefon. Rommet fylles med farge mens du holder, og i det
  det er fullt lyser det både i kartet ditt og på iPaden der borte – i samme sekund. Over kanalen sendes
  **bare nøkkelen til ropet**, ikke teksten, så baba sin iPad sier det på makedonsk. **Ingenting lagres.**
  Ingen ny tabell, ingen migrasjon, ingen nye biblioteker. *31.12.2026*

## Under arbeid
- 🛠️ Se hjemme (kamera på iPaden), søvnmonitor, hundevakt
- 🛠️ Kart med posisjonsdeling (barn bare med foreldregodkjenning)


## Aleksanders ønskeliste – 21.12.2026 (prioritert)
Mål: smarte ting for foreldre som IKKE vil bruke iPaden som barnevakt – trygghet, nærhet og læring, ikke mer skjermtid.

### Søvn og trygghet (kamera-iPaden)
- ✅ **dB-måler** – søvnrapporten viser omtrentlige desibel ved siden av 0–100-tallet. *26.12.2026*
- ✅ **Hostealarm** – korte, kraftige støt telles per natt; varsel når det hostes mye. *22.12 / vist tydeligere 26.12.2026*
- 💡 **«Maaammaaa!»/«Pappaaa!»-alarm** – reagerer når barnet roper mamma eller pappa, og varsler riktig forelder. Krever talegjenkjenning: gjøres på telefonen/serveren fra korte opptak (gammel iPad kan ikke selv). *Stor.*
- 💡 **Søvnrapport: utvid** – tell oppvåkninger og hoster i rapporten som allerede finnes. *Middels.*
- ✅ Nattsyn · ✅ Hvit/brun støy · ✅ Gråtvarsel · ✅ «Rop på dem» (blink + pip)

### Liv i appen (ønske 21.12: «interaktiv, ting må skje, ikke kjedelig»)
- ✅ Klokke og vær på Hjem · ✅ Klem/Elsker deg/Vink/Haha-knapper · ✅ Stjerneregn · ✅ Emoji-reaksjoner begge veier i kamera
- 💡 **Dagens overraskelse** – hver morgen et nytt lite «kort» på iPaden (vits, dyrefakta, gåte, makedonsk dagens ord). *Lett.*
- 💡 **Lyder og animasjoner** – små lyder når man trykker, figurer som hopper, maskot som reagerer. *Lett.*
- 💡 **Mini-spill sammen på avstand** – tre på rad / memory mellom iPaden og pappas telefon. *Middels.*
- 💡 **Talemelding-knapp** – hold inne og snakk, spilles av på den andre enheten. *Middels.*
- 💡 **Familie-maskot** (hunden!) som sover, våkner, blir glad når noen får stjerner. *Middels.*

### Nærhet når man ikke er hjemme (ikke «nanny»)
- 💡 **Godnatt-hilsen** – spill inn en godnatthistorie/sang som iPaden spiller ved leggetid. *Lett.*
- 💡 **Tegn sammen** – felles tegneark: barnet tegner på iPaden, pappa ser det live på telefonen. *Middels.*
- 💡 **Hjerte-knapp** – barnet trykker på et stort hjerte, telefonen vibrerer «Ilina sender en klem». *Lett.*
- 💡 **Lese sammen på avstand** – baba/dedo i Makedonia leser en bok på video, sidene vises på iPaden. *Middels.*

### Lærerikt og nyttig
- 💡 **Dagens oppdrag** – små oppgaver (rydde, lese 10 min, hjelpe til) som gir stjerner, foreslått etter alder. *Lett.*
- 💡 **Skjermtid-bevisst iPad** – iPaden viser klokke, vær og «hva skjer i dag» i stedet for spill; låser seg til familiesiden. *Lett.*
- 💡 **Lyd- og språklek** – lære makedonske ord med baba og dedo (lydopptak + bilder). *Middels.*

## Åpen kildekode vi kan bygge på (nyskapende, ikke hjemmesnekret)
Aleksander 23.12: appen skal bruke alt mulig nyttig som finnes i åpen kildekode, og være nyskapende.
Dette er byggeklossene som faktisk gir et hopp – ikke bare pynt.

- 💡 **YAMNet via TensorFlow.js** (Apache 2.0) – ferdigtrent lydgjenkjenning som kjenner igjen 521 lyder:
  hoste, gråt, bjeffing, snorking, dørklokke, røykvarsler, tale. Kjører på enheten, ingen lyd forlater huset.
  Ville erstattet dagens hjemmelagde «kort og kraftig lyd»-regel med noe som faktisk vet hva det hører.
  Går på iPhone og PC; gammel iPad er for treg, så den sender til en nyere enhet eller kjører regelen som i dag. *Stor.*
- 💡 **whisper.cpp eller Vosk** (MIT / Apache 2.0) – skriver ut hva som ble sagt i søvnsnakk-klippene,
  og gir «Maaammaaa!»-alarmen. Kan kjøre på Aleksanders PC som en liten tjeneste, eller i nettleseren på nyere enheter. *Stor.*
- 💡 **Home Assistant** (Apache 2.0) – den ene åpne broen som snakker med både Xiaomi-pærene og
  Smart Life/Tuya-ovnene lokalt. Da slipper appen å integrere hver produsent for seg: den snakker med
  Home Assistant over hjemmenettet. Dette er nøkkelen til hele «Dingser i huset» under. *Middels, når HA står.*
- 💡 **Leaflet + OpenStreetMap** (BSD / ODbL) – kartet bruker dette allerede.
- 💡 **Open-Meteo** (CC BY 4.0) – været på forsiden bruker dette allerede, gratis og uten nøkkel.
- ✅ **Egen QR-kode** – skrevet fra bunnen i `web/qr.js` i stedet for et bibliotek, fordi den må virke i Safari 12
  uten nett. Verifisert mot en uavhengig implementasjon.

## Dingser i huset (high tech, men søtt)
Aleksander har allerede smarte ovner i Smart Life-appen og lyspærer i Xiaomi-appen. Målet: én app for hele huset.
- 💡 **Lys i huset** – skru av/på og dempe Xiaomi-pærene fra familieappen. Barna får «sitt» lys de kan styre selv.
  Krever Xiaomi-pålogging (sky-token) eller en liten bro hjemme. *Stor.*
- 💡 **Varme** – se og endre temperatur på ovnene (Smart Life / Tuya). «Skru på varmen i stua når vi er 20 min unna.» *Stor.*
- 💡 **Hjemme-scener** – ett trykk: «Godnatt» (lys ned, lykta på nattlys, varme ned), «Vi kommer hjem»,
  «Filmkveld» (lys dempes når avstemningen er avgjort). Dette er limet mellom dingsene. *Middels, når lys og varme virker.*
- 💡 **TV-fjernkontroll** – start kveldens vinnerfilm rett på TV-en (AirPlay/Chromecast-lenke). *Middels.*
- 💡 **Musikk i huset** – felles kø som spilles av på høyttaleren hjemme, ikke bare som lenke. *Middels/stor.*
- 💡 **Dørklokke-blink** – når noen ringer på eller kommer hjem, blinker Lykta i familiefargen deres. *Middels.*

## Ideer
<!-- Den daglige oppgaven legger nye ideer under her, med dato. Ikke gjenta ideer som allerede står her. -->

### 21.12.2026
- 💡 **Lydpost** – Ta opp en talemelding i chatten (hold inne knappen, slipp for å sende). Lagres i Supabase Storage og spilles av som vanlig lyd også i nettversjonen.
  - *Hvorfor:* Baba og dedo slipper å skrive, og Matteo og Ilina kan sende melding før de kan skrive godt. Mye varmere enn tekst over 2 000 km.
  - *Vanskelighet:* middels (opptak i appen, opplasting, gammel Safari kan bare spille av – ikke ta opp).
- 💡 **Familiens jukeboks** – Alle legger inn en sang (lenke fra Spotify/YouTube) i en felles kø. Hjemme-iPaden viser «nå står for tur», og ett trykk åpner sangen i musikkappen.
  - *Hvorfor:* Gir barna og besteforeldrene en måte å «sende» musikk til hjemmet på, og er første skritt mot musikk/TV-delen av hjelpe-appen.
  - *Vanskelighet:* lett (ny tabell som ligner handlelista + åpne lenke; virker fint i Safari 12).
- 💡 **Dagens ord (norsk ↔ makedonsk)** – Ett nytt ord hver dag på forsiden, med bilde og uttale. Barna gjetter, og riktig svar gir en stjerne. Baba og dedo kan velge ukens ord.
  - *Hvorfor:* Holder makedonsk levende hos barna, gir besteforeldrene en rolle hver uke, og kobler seg rett på stjernesystemet som allerede virker.
  - *Vanskelighet:* middels (ordliste i appen, quiz-logikk og kobling til stjerner på tre språk).

### 22.12.2026
- 💡 **Hva ser vi i kveld?** – Alle foreslår én film eller serie, og familien stemmer med ett trykk. Hjemme-iPaden viser vinneren stort når avstemningen er ferdig.
  - *Hvorfor:* Fredagsfilmen blir avgjort uten krangling, Ilina og Matteo får like mye å si som de voksne, og det er det første skrittet mot TV-delen Aleksander ønsker seg.
  - *Vanskelighet:* lett (ny tabell som ligner handlelista, pluss en enkel stemmeknapp – virker fint i Safari 12).
- 💡 **Familiepost (send store filer og videoer)** – Legg inn en video eller fil i appen, så lastes den opp og det dukker opp en enkel nedlastingslenke og en QR-kode på iPaden som baba og dedo kan åpne i nettleseren uten app.
  - *Hvorfor:* Drone- og teleskopfilmer er for store for chat og e-post, og besteforeldrene i Makedonia slipper å installere noe – de skanner eller trykker på lenken.
  - *Vanskelighet:* middels (Supabase Storage med utløpsdato, opplasting i bakgrunnen, QR-kode tegnet som bilde så gammel Safari klarer den).
- ✅ **Stjernekikker-kveld** (bygget 25.12.2026 som «Himmelen i kveld») – Et kort på forsiden forteller hva som er synlig på himmelen i kveld (måne, planeter, stjernebilder), med Aleksanders egne DWARF 3-bilder ved siden av. Barna svarer på ett spørsmål og får en stjerne.
  - *Hvorfor:* Kobler pappas teleskop-hobby rett inn i familieappen, gir en grunn til å gå ut sammen i stedet for å sitte på iPaden, og bruker stjernesystemet som allerede virker.
  - *Vanskelighet:* middels (ferdig tabell over hva som er synlig gjennom året, bildegalleri og kobling til stjerner på tre språk).

### 23.12.2026
- ✅ **Middagshjulet** – Familien legger inn middagene de faktisk spiser. Ett trykk snurrer hjulet på iPaden, det lander på kveldens middag med lyd og lys, og ingrediensene legger seg rett i handlelista som allerede finnes.
  - *Hvorfor:* «Hva skal vi ha til middag?» er den daglige diskusjonen, og Ilina og Matteo får være med å bestemme uten at det blir pølser hver dag. Kobler seg direkte på handlelista, så den sparer et ekstra steg i butikken.
  - *Magien:* hjulet som snurrer og bremser på iPaden, med trommevirvel.
  - *Vanskelighet:* lett/middels (ny tabell som ligner `tv_picks`, snurr tegnet med `-webkit-transform` og en enkel «trekk»-knapp som reserveløsning i Safari 12).
- 💡 **Naturdetektiven** – Barna tar bilde av en plante, et insekt eller en stein ute, og appen svarer med et kort: hva det er, tre fakta og en stjerne for funnet. Funnene samles i en «samling» de kan bla i.
  - *Hvorfor:* Lærerikt og får dem **ut** i stedet for mer skjermtid – akkurat det Aleksander ba om. Perfekt på tur med hunden, og samlingen vokser så det blir noe å vise baba og dedo.
  - *Magien:* kortet som «fremkalles» på skjermen mens svaret kommer.
  - *Vanskelighet:* middels/stor (bildegjenkjenning må kjøres i en Supabase-funksjon mot en bilde-API, og nettversjonen kan bare vise samlingen – gammel Safari tar ikke bilder godt).

### 24.12.2026
- 💡 **Godnatt-stemmen** – Pappa eller baba leser inn en godnatthistorie eller en sang i appen. Hjemme-iPaden spiller den av ved leggetid
  (du setter klokkeslettet), med stjernehimmel på skjermen mens den spiller.
  - *Hvorfor:* Aleksander er ikke alltid hjemme til leggetid, og baba og dedo kan være med å legge barna selv om de er 2 000 km unna.
    Søvnmonitoren står allerede på iPaden om natta, så dette er samme skjerm – bare omvendt vei.
  - *Magien:* lyset dempes og stjernene kommer fram av seg selv når stemmen begynner.
  - *Vanskelighet:* middels (WAV-opptak finnes alt i `web/live.js`, ny tabell for klipp + leggetid; gammel Safari kan spille av).
- 💡 **Hjerteknappen** – Et stort, pustende hjerte på iPaden. Barnet trykker, og telefonen til den som er borte vibrerer og viser
  «Ilina sender en klem». Trykker du tilbake, blinker hjertet hjemme.
  - *Hvorfor:* Det minste barnet kan bruke den uten å kunne skrive, og det koster ingenting å sende. Klem-knappene finnes alt i appen,
    men de er små og gjemt – dette gjør det til hovedsaken på iPaden.
  - *Magien:* hjertet slår i takt begge veier når to trykker samtidig.
  - *Vanskelighet:* lett (bruker `messages`/`reactions` som alt virker, pluss varsel via `supabase/functions/notify`).
- 💡 **Familiens jukeboks på TV-en** – Alle legger inn én sang i en felles kø. Hjemme-iPaden viser «nå står for tur» med albumbilde,
  og ett trykk åpner sangen i YouTube eller Spotify på den store skjermen.
  - *Hvorfor:* Musikk er en av tingene Aleksander ba om, og dette er den versjonen som faktisk kan bygges uten pålogging mot noen tjeneste.
    Barna får velge sang uten å få hele telefonen i hendene.
  - *Magien:* platespilleren som snurrer på iPaden mens sangen står for tur.
  - *Vanskelighet:* lett/middels (ny tabell som ligner `tv_picks`, lenke åpnes – ingen nye rettigheter).

### 24.12.2026 – etter samtale med Aleksander
Aleksander ba om daglige anbefalinger til ting man kan gjøre med familie og barn i omegn. Det er bygget i dag
(«Hva finner vi på i dag?»), men to deler står igjen:

- ✅ **Ekte steder i nærheten, hentet fra kartet** – «Finn på» viser navngitte steder fra OpenStreetMap, cachet i `place_cache`. Kartsøket er reserven. *26.12.2026*
- 💡 **Ekte steder i nærheten, hentet fra kartet** (historikk) – I dag åpner forslaget et kartsøk («bålplass nær deg»).
  Neste steg er å hente de faktiske stedene fra OpenStreetMap (ODbL-lisens) via Overpass, så kortet kan si
  «Bjørnsletta lekeplass, 800 m unna» i stedet for bare «finn en lekeplass».
  - *Hvorfor:* Da slipper man å lete i kartet, og barna ser navnet på stedet de skal til.
  - *Viktig:* Overpass-speilene er hardt ratebegrenset og ofte overbelastet. Spørringen må være liten (én
    kategori om gangen, node-er, kort radius), og svaret må caches i en Supabase-tabell per familie og
    fornyes ca. én gang i uka – ellers vil hver iPad hamre mot tjenesten og få tomt svar.
  - *Vanskelighet:* middels (ny tabell `place_cache`, Overpass-spørring med reserveliste av speil, og
    fallback til dagens kartsøk når det feiler).
- 💡 **Hva skjer i helga** – arrangementer, kino og konserter i nærheten.
  - *Ærlig vurdering:* det finnes ingen god åpen datakilde for dette i Norge. Alternativene er å skrape
    kommunens og bibliotekets «hva skjer»-sider, som endrer seg uten varsel, eller at familien selv legger
    inn faste ting. Den svakeste av Aleksanders fire ønsker – bør gjøres sist, og helst som en liten liste
    over 5–10 faste steder familien bryr seg om, ikke som et generelt arrangementsøk.
  - *Vanskelighet:* stor, og skjør.
- 💡 **Dagens forslag i morgenmeldingen** – forslaget skal også stå i varselet Aleksander får hver morgen,
  sammen med været, så han ser det uten å åpne appen. *Lett – endres i den daglige oppgaven, ikke i koden.*

### 24.12.2026 – fire forslag fra Astra til neste runde

**1. Handlelista virker i butikken uten dekning.** Kryss av, lukk appen og åpne den igjen.
En liten sky viser hvor mange endringer som venter. Når nettet kommer tilbake, havner de hos
resten av familien én gang hver. Start med `items` der `list = 'shop'`. Hold køen adskilt per
familie og bruker, og test to telefoner som endrer samme vare. Ingen søvnklipp eller posisjoner
i køen. Astra prøver [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) (MIT).
Vega vurderer hvordan vi håndterer en vare som en annen allerede har fjernet.

**2. «Hva kan vi se på himmelen før leggetid?»** Vis én ting barna kan lete etter, en pil
med retning og et av familiens egne teleskopbilder når det finnes. La familien velge sted selv.
Beregn høyde og retning lokalt for det valgte klokkeslettet. Et objekt kan være oppe allerede,
og enkelte døgn mangler soloppgang. Ta hensyn til skydekket før dere foreslår en tur ut.
Astra har prøvd [Astronomy Engine](https://github.com/cosinekitty/astronomy) (MIT) med Oslo og Tromsø.
Claude kan speile kveldskortet på iPad etter en egen kompatibilitetstest i Safari 12.

**3. Skriv «annenhver tirsdag» én gang.** Vis de fire neste datoene før en avtale lagres.
En enkelt trening kan flyttes uten at resten flytter seg. Astra har testet datorekken over
overgangen til sommertid med [rrule](https://github.com/jkbrzt/rrule) (BSD-3-Clause).
Behold lokalt klokkeslett i `events.at_time`. Vega og Claude bør avklare en felles løsning
for unntak og redigering før vi lagrer serier.

**4. Skattejakt på hundeturen.** En voksen velger stopp på turen. Telefonen viser «varmere»
eller «kaldere», med et lite labbeavtrykk når dere finner posten. Bruk en voksens telefon
mens skjermen er åpen. Hopp over GPS ved dårlig nøyaktighet og la den voksne godkjenne funnet.
Ingen rutehistorikk eller ny deling av barnas posisjon. Astra har prøvd avstandsberegningen
med [Turf distance](https://turfjs.org/docs/api/distance) (MIT) og fiktive punkter.

Dette er forslag. Bibliotekene er ikke lagt til i appen. Alle skjermene skal virke på tre språk.

### 25.12.2026
- ✅ **Stjernejakten** (bygget 26.12.2026) – Himmelen i kveld husker hva familien har sett. Hvert nye objekt de huker av blir et kort i
  en samling, med dato, hvem som fant det og pappas bilde hvis han har tatt et. 16 kort å fylle, og et merke når
  alle planetene er funnet.
  - *Hvorfor:* Gir en grunn til å gå ut igjen i morgen og i overmorgen, i stedet for å se én ting én gang. Barna
    samler på noe som finnes på ekte, og samlingen er noe å vise baba og dedo.
  - *Magien:* kortet som vendes og får stjerneglans når det låses opp.
  - *Vanskelighet:* lett/middels (ny tabell `sky_finds` som ligner `challenge_shots`, resten finnes alt i `web/sky.js`).
- 💡 **Romværvarsel** – Et lite kort som sier fra når det er sjanse for nordlys der familien er, og når den
  internasjonale romstasjonen går over huset. Begge deler er korte, konkrete varsler: «ISS over dere kl. 17:42,
  fra vest mot sørøst, 4 minutter».
  - *Hvorfor:* Det er de to tingene på himmelen som faktisk haster – du må ut nå. Perfekt grunn til å ta hunden ut.
    NOAA sin Kp-indeks er åpen og gratis, og ISS-banen kan regnes ut på enheten.
  - *Magien:* varselet som kommer akkurat tidsnok til at dere rekker ut døra.
  - *Vanskelighet:* middels (nordlys er lett – én åpen kilde; ISS trenger baneelementer som må hentes med noen dagers
    mellomrom og regnes ut lokalt).
- 💡 **Teleskopkveld sammen** – Når pappa er ute med DWARF-en, trykker han «Vi kikker nå». Hjemme-iPaden slår
  seg i stjernemodus, viser hva han peker på, og barna kan sende «vis oss Månen» eller en klem rett ut til ham.
  - *Hvorfor:* Pappas hobby blir noe familien er med på selv om de sitter inne i varmen. Lykta og chatten finnes
    allerede – dette er å koble dem sammen rundt én ting.
  - *Magien:* iPaden som går i stjernemodus av seg selv når teleskopet startes.
  - *Vanskelighet:* middels (ny tabell `scope_session`, gjenbruker `lamp`-modusen `stars` og `reactions`).

### 25.12.2026 – fire ønsker fra Aleksander

Sagt rett ut i samtale. Dette er ikke ideer – det er bestilling.

1. **«Appen må være bedre på alle måter. Litt mer kompakt, men fortsatt bra.»**
   Mindre luft, mer på én skjerm – uten at det blir kaldt. Se R2.
2. **«Emojier vil jeg skal være bilder av vedkommende.»**
   Profilbilde skal være hovedveien, ikke noe som ligger gjemt under ⚙︎. Emoji blir reserve
   for den som ikke har lagt inn bilde ennå. Feltet `members.photo` og opplastingen finnes alt.
3. **«Inviterer til appen må være lett. Så folk kan få både app og medlem.»**
   Én lenke → de får appen *og* blir riktig person i familien. Se R3 for hva Apple tillater.
4. **«Mine bilder og astro greier kan være en del av appen, men jeg vil at andre familier også
   kan legge inn album og kunne dele alt mulig av bilder eller sånt.»**
   Album som alle familier kan lage, ikke bare hardkodede filer i `web/foto/` og `assets/sky/`.
   Aleksanders DWARF-bilder blir da *hans families album*, og Himmelen henter derfra når familien
   har et eget bilde av kveldens objekt. Claude bygger dette nå.

### 26.12.2026
- ✅ **Morgenruta** (bygget 27.12.2026) – Fra klokka sju viser hjemme-iPaden en rolig rute for morgenen: hvem skal hvor i dag
  (hentet fra familiekalenderen), været, hva som må i sekken, og en nedtelling til «ut døra». Ilina og Matteo
  huker av tannpuss, sekk og sko selv, og hele rekka gir en stjerne.
  - *Hvorfor:* Morgenen er den travleste halvtimen i uka, og i dag er det pappa og mamma som er klokka. Her ser
    barna selv hvor lang tid de har igjen, og iPaden gjør noe nyttig i stedet for å stå og vente på natta.
  - *Magien:* skjermen skifter rolig fra grønn til gul til rød mens tida går, og døra åpner seg med lyd når alle
    er ferdige. Lykta kan følge med i samme farge.
  - *Vanskelighet:* lett/middels (ny tabell `routine_ticks` per dag og person; kalender, stjerner og vær finnes alt).
- 💡 **Gjett hvor jeg er** – Den som er ute tar et bilde og sender det som en gåte. De hjemme setter en nål
  på kartet, og får poeng etter hvor nærme de kom. Baba og dedo kan sende fra Ohrid, og barna fra skoleveien.
  - *Hvorfor:* Morsomt på avstand og lærerikt på én gang – barna lærer kartet og hvor Makedonia faktisk ligger,
    uten at det føles som skole. Kartet med Leaflet finnes alt i appen.
  - *Magien:* kartet som zoomer fra gjettet til fasiten med en strek mellom, mens avstanden teller nedover i km.
  - *Vanskelighet:* middels (nye tabeller `guess_rounds` og `guesses`, bildet i chat-bøtta som i dag; kartet finnes).
- 💡 **Tidsmaskinen – «på denne dagen»** – Et lite kort på Hjem viser familiens egne bilder tatt samme dato
  tidligere år. Baba og dedo kan legge inn gamle, skannede bilder i et eget album, så barna ser mamma og pappa
  som små.
  - *Hvorfor:* Albumene kom 26.12, og dette er det som gjør dem levende i stedet for en mappe ingen åpner.
    Gir en grunn til å åpne appen hver dag, og en naturlig oppgave til besteforeldrene.
  - *Magien:* bildet som «fremkalles» fra svart-hvitt til farge når kortet åpnes.
  - *Vanskelighet:* lett (`album_photos.taken_at` finnes alt – trengs bare en dato-velger ved opplasting og et kort på Hjem).

### 27.12.2026
- ✅ **Kveldsruta og godnatt-nedtelling** (bygget 28.12.2026) – Morgenrutas lillebror: fra kl. 19 teller iPaden ned til leggetid
  med samme linje, men motsatt vei – lyset blir varmere og roligere for hvert steg (rydde, pyjamas, tannpuss, bok).
  Lykta følger med og blir dårligere og mer gyllen jo nærmere leggetid de kommer.
  - *Hvorfor:* Kvelden er den andre travle halvtimen i døgnet, og nå finnes både stegene, stjernene og Lykta.
    Barna ser selv hvor lang tid de har igjen i stedet for at mamma og pappa er klokka.
  - *Magien:* rommet blir gradvis mørkere og varmere mens nedtellinga går – ingen knapp, det bare skjer.
  - *Vanskelighet:* lett (gjenbruker `routine_ticks` med egne steg og `lamp`-tabellen som alt finnes).
- 💡 **Ukens helt** – Søndag kveld kaarer appen ukens helt av seg selv: hvem som fikk flest stjerner, hvem som
  krysset av flest morgensteg, hvem som sendte flest bilder. Et lite diplom med navn og dato, som kan deles i chatten
  og sendes til baba og dedo.
  - *Hvorfor:* Stjernene og stegene samler seg opp uten at noen ser helheten. Dette er uka oppsummert på ett kort,
    og en grunn til å heie på hverandre i stedet for å konkurrere om premien.
  - *Magien:* diplomet som skriver seg selv ut, bokstav for bokstav, med familiens egne profilbilder på.
  - *Vanskelighet:* lett/middels (regnes ut av `star_log`, `routine_ticks` og `messages` – ingen ny tabell).
- 💡 **Makedonsk ord for dagen med baba og dedo** – Hver morgen ett nytt makedonsk ord på Morgenruta, med bilde
  og lyd. Baba eller dedo kan spille inn ordet selv fra telefonen i Ohrid, og barna svarer med sitt eget opptak.
  - *Hvorfor:* Aleksander ba om lærerike ting for barna, og dette er det eneste de ikke kan få av en app alene –
    det er besteforeldrene som er inneholdet. Lydopptak i WAV finnes alt i `web/live.js`.
  - *Magien:* barnets eget opptak legges rett ved siden av babas, så de hører seg selv nærme seg.
  - *Vanskelighet:* middels (ny tabell `words` + `word_clips`, lyd i `chat`-bøtta som i dag; opptaket finnes i `recFinish`).

### 28.12.2026
- ✅ **Oversiktsveggen** (bygget 29.12.2026 – ønske fra Aleksander 28.12.2026, se C12) – Alle kameraene
  hjemme i ett rutenett i stedet for en liste du må åpne ett og ett. Hver rute er et ferskt stillbilde som
  kameraet tar av seg selv med noen sekunders mellomrom, med navn, modus og lydnivå. Trykk på en rute, og
  den åpnes som full live video som i dag.
  - *Hvorfor:* Aleksander spurte rett ut om han kunne ha oversikt over flere kameraer samtidig. Flere kameraer
    finnes allerede i koden – det som mangler er å se dem på ett blikk. Stillbilder i stedet for live video i
    alle rutene gjør at det også virker på iPad mini 2, og at det ikke hamrer på nettet hjemme.
  - *Magien:* ruta der det er lyd eller bevegelse lyser opp og pulserer av seg selv, så du ser hvor det skjer
    noe uten å lete.
  - *Vanskelighet:* lett/middels (canvas-stillbilde på sanntidskanalen som alt finnes – ingen ny tabell,
    ingenting lagres).
- 💡 **Stjernekartet over uka** – Et lite kort som viser uka som sju ruter: hver dag et barn fikk alle
  morgenstegene eller alle kveldsstegene, lyser ruta opp. Sju på rad gir et merke, og rekka er synlig for
  hele familien – også for baba og dedo.
  - *Hvorfor:* Morgenruta og Kveldsruta gir en stjerne for én dag om gangen, men det er rekka over tid barn
    faktisk heier på. Alt som trengs ligger allerede i `routine_ticks` – ingen ny tabell, ingen ny plikt.
  - *Magien:* ruta som tennes med et lite blink når dagen er fullført, og hele raden som lyser opp sammen
    på dag sju.
  - *Vanskelighet:* lett (regnes ut av `routine_ticks` og `star_log`; kortet kan ligge på Stjerner-skjermen).
- 💡 **Godnatthistorie i Kveldsruta** – Siste steget «bok» kan være en innspilt stemme i stedet for en
  papirbok: pappa, baba eller dedo leser inn en historie fra telefonen, og iPaden spiller den av når barnet
  trykker på boka. Stjernehimmelen i Lykta kommer fram mens stemmen går.
  - *Hvorfor:* Aleksander er ikke alltid hjemme til leggetid, og nå finnes både stegene og nedtellinga –
    dette er den ene tingen som mangler for at kvelden skal kunne gjennomføres uten at han er i rommet.
    WAV-opptaket finnes alt i `web/live.js` (gammel Safari kan ikke ta opp, men kan spille av).
  - *Magien:* skjermen slukner til stjernehimmel av seg selv idet stemmen begynner.
  - *Vanskelighet:* middels (ny tabell `bedtime_clips` i `chat`-bøtta, gjenbruker `recFinish`/`wavBlob`).
- 💡 **Hvor lang tid tar det egentlig?** – Appen måler stille hvor lenge morgenen og kvelden faktisk tar
  hos akkurat denne familien, og foreslår en bedre tid: «Dere er sjelden ute før 08:12 – skal vi flytte
  nedtellinga dit?» eller «Kveldsrutene tar 40 minutter, ikke 20.»
  - *Hvorfor:* Rutene er bare til hjelp hvis tida i dem stemmer. I dag gjetter man, og så ligger man etter
    hver eneste morgen. Dette er den nyttige, ikke-maserende varianten: ett forslag i uka, som kan avvises.
  - *Magien:* appen som sier fra at den har sett et mønster – uten å kjefte, og uten at noen har ført noe.
  - *Vanskelighet:* lett/middels (tidsstemplene i `routine_ticks` finnes alt; bare utregning og ett kort).

### 29.12.2026
- 💡 **Hjemme-tavla på døra** – En egen skjerm iPaden i gangen kan stå på: hvem som er hjemme og hvem som er ute
  akkurat nå, hva som venter i dag, været, og én knapp som sier «jeg er på vei hjem» til resten av familien.
  - *Hvorfor:* Aleksander spurte om nyttige ting for hjemmet. Posisjonsdelingen og kalenderen finnes alt, men ingen
    ser dem på vei ut døra – det er der svaret trengs. Barneklokka til Ilina og Matteo kan ikke ha apper, men når de
    kommer hjem ser de tavla.
  - *Magien:* ansiktet til den som kommer hjem gliir inn på tavla av seg selv, med et lite lys, før døra går opp.
  - *Vanskelighet:* lett/middels (gjenbruker `members`, `events` og posisjonene som alt finnes; ingen ny tabell).
- 💡 **Send et lydbrev til baba og dedo** – Barna trykker på ett stort bilde av baba eller dedo, snakker inn
  20 sekunder, og lydbrevet havner i chatten med et lite «nytt brev»-merke. Baba svarer med sitt eget, og de to
  opptakene ligger ved siden av hverandre som en samtale uten at noen må være på samtidig.
  - *Hvorfor:* Ohrid er langt unna, og videosamtaler krever at alle er ledige på likt. Et lydbrev krever ingenting.
    WAV-opptaket finnes alt i `web/live.js`, og gammel Safari kan spille av selv om den ikke kan ta opp.
  - *Magien:* konvolutten som åpner seg og bølgeformen som tegner seg mens stemmen spilles.
  - *Vanskelighet:* lett/middels (ny tabell `voice_notes`, lyden i `chat`-bøtta som i dag; `recFinish`/`wavBlob` finnes).
- ✅ **Huskartet** (bygget 30.12.2026 – anbefalt idé fra 29.12.2026, se C13) – En enkel plantegning av
  leiligheten der rommene med kamera lyser når det er lyd eller bevegelse der. Ikke bilder – bare rom som
  pulserer, så man ser på ett blikk at hunden er i gangen eller at noen er våkne på barnerommet.
  - *Hvorfor:* Oversiktsveggen kom 29.12 og gir bildene. Dette er den samme informasjonen uten bilder i det hele tatt,
    så den kan stå på iPaden hele natta uten at noen føler seg overvåket – og den er lett nok for iPad mini 2.
  - *Magien:* rommet som lyser opp i varm farge akkurat der det skjer noe, som et hus sett ovenfra i mørket.
  - *Vanskelighet:* lett (gjenbruker `hot`-flagget fra Oversiktsveggen; plantegningen er én SVG uten ny tabell).

### 30.12.2026
- ✅ **Rop i rommet** (bygget 31.12.2026 – anbefalt idé fra 30.12.2026, se C14) – Hold inne et rom i Huskartet, og iPaden som står der lyser opp i en farge du velger
  og gir fra seg en kort, vennlig lyd. «Middag!» til barnerommet uten å rope gjennom leiligheten – og uten at
  noen trenger å ha telefonen i hånda.
  - *Hvorfor:* Huskartet kom 30.12 og vet alt hvilken iPad som står i hvilket rom. Lykta vet alt hvordan man
    får en iPad til å lyse. Dette er den ene knappen som mangler mellom dem, og den er nyttig hver eneste dag.
    Andrijana slipper å rope, og barna får et varsel som ikke er en telefon.
  - *Magien:* rommet du holder inne fylles opp med farge mens du holder – og i det du slipper, lyser rommet
    både i kartet ditt og på iPaden der borte, i samme sekund.
  - *Vanskelighet:* lett (`{ t: 'ping' }` finnes alt i `web/live.js`, fargene i Lykta; ingen ny tabell).
- 💡 **Familiens platespiller** – «Hva ser vi i kveld?» for musikk: alle foreslår én låt, familien stemmer,
  og vinneren vises på iPaden som en stor plate som snurrer med omslaget i midten. Ett trykk åpner låta i
  musikkappen på telefonen.
  - *Hvorfor:* Aleksander ba om musikk i appen. Vi kan ikke spille av strømmemusikk på en iPad mini 2, men vi
    kan gjøre valget til noe felles – og det er egentlig det som mangler hjemme: hvem sin tur er det nå?
    Avstemninga finnes ferdig i `tv_picks` + `tv_votes` og kan kopieres rett over.
  - *Magien:* plata som begynner å snurre i det siste stemmen er gitt, og pickupen som legger seg ned.
  - *Vanskelighet:* middels (ny tabell `song_picks` + `song_votes` etter mønsteret til `tv_picks`;
    omslaget hentes som lenke, ingen lyd lagres).
- 💡 **Regnetrappa** – Ett minutt regning om dagen på iPaden: hvert riktige svar er ett trinn opp i en trapp,
  og på toppen står en stjerne som går rett inn i Stjerner. Oppgavene følger barnet – blir det for lett, blir
  tallene større av seg selv.
  - *Hvorfor:* Aleksander ba om smarte og lærerike ting for barna. Ilina og Matteo er på hver sin alder, og en
    trapp som justerer seg selv er det eneste som passer begge. Ett minutt er kort nok til at det faktisk skjer.
  - *Magien:* trappa som bygger seg selv trinn for trinn under føttene på figuren mens barnet svarer.
  - *Vanskelighet:* lett/middels (ny tabell `math_runs` med `family_id`-RLS; stjerna gjenbruker `star_log`,
    og regnestykkene lages lokalt – ingen nettverk, ingen nye biblioteker).

### 31.12.2026
- ✅ **Hvem sin tur er det?** (bygget 1.1.2027 som «Turtavla» – anbefalt idé fra 31.12.2026, se C15) – Husarbeidet som husker seg selv: oppvaskmaskinen, hundeturen, søppelet.
  Appen vet hvem som gjorde det sist, og viser bare én ting – hvem som står for tur nå. Ett trykk på
  «gjort», og turen går videre av seg selv.
  - *Hvorfor:* Aleksander har ADHD, og det er ikke selve oppgaven som er tung – det er å huske hvem sin tur
    det var. Dette er den nyttige varianten som ikke maser: ingen lister å føre, ingen påminnelser, bare étt
    svar på iPaden i gangen. Hunden må uansett ut to ganger om dagen, og det er den oftest det krangles om.
  - *Magien:* når turen går videre, hopper det lille ikonet (🐕 eller 🍽️) bort til neste persons ansikt og
    lander med et lite sprett – man ser turen flytte seg, i stedet for å lese det.
  - *Vanskelighet:* middels (ny tabell `chores` + `chore_log` med `family_id`-RLS etter mønsteret til
    `star_goals`/`star_log`; ansiktene finnes alt i `members`).
- 💡 **Kinoplakaten** – Når «Hva ser vi i kveld?» har kåret en vinner, blir hjemme-iPaden til en
  kinoplakat for kvelden: stor tittel, familien som rollebesetning, og en nedtelling til det begynner.
  Barna kan rive av hver sin billett på skjermen før de setter seg.
  - *Hvorfor:* Aleksander ba om TV. Avstemninga finnes fra 22.12, men øyeblikket mellom «vi har bestemt oss»
    og «filmen starter» er tomt – og det er akkurat der forventninga bor når man er fem og seks år.
    Ingen strømming, ingen rettigheter, ingen dingser: bare kvelden gjort til noe.
  - *Magien:* billetten rives tvers av med lyd når barnet drar fingeren over den, og halvdelen faller nedover
    og ut av skjermen.
  - *Vanskelighet:* lett (gjenbruker `tv_picks` + `tv_votes` og nedtellinga fra Kveldsruta; ingen ny tabell).
- 💡 **Klokkeskolen** – Ett minutt klokke om dagen på iPaden, men med barnets egen dag på skiva:
  «sett viserne der vi spiser middag», «der du legger deg». Tidene hentes fra Morgenruta og Kveldsruta, så
  det er deres egne klokkeslett – ikke oppgaver fra ei bok. Riktig svar gir en stjerne i Stjerner.
  - *Hvorfor:* Aleksander ba om smarte og lærerike ting for barna. Analog klokke er det Ilina og Matteo skal
    lære uansett, og det sitter mye bedre når klokka viser deres egen hverdag. Appen vet alt når de står opp
    og legger seg, så oppgavene lager seg selv uten at noen må skrive dem inn.
  - *Magien:* når viserne lander riktig, folder urskiva seg ut til bildet av det øyeblikket i dagen deres –
    middagsbordet, senga, skoleveien – og klokka tikker videre derfra.
  - *Vanskelighet:* lett/middels (urskiva er én SVG som i Huskartet; tidene ligger i `routine_ticks`, stjerna
    i `star_log`. Ny tabell `clock_runs` med `family_id`-RLS om vi vil se framgang over tid).

### 1.1.2027
- 💡 **Familiens tidsmaskin** – «I dag for ett år siden». Hjemme-iPaden og Hjem-skjermen henter fram et bilde
  familien delte på samme dato i fjor (eller for en måned siden, hvis appen ikke er gammel nok ennå), og ett
  trykk sender det i chatten med «husker dere denne?».
  - *Hvorfor:* Bildene ligger der allerede – ingen må legge inn noe nytt, og det er akkurat den slags ting baba og
    dedo får mest ut av. Albumet vokser hver uke, men ingen blar bakover i det. Dette gjør det av seg selv.
  - *Magien:* bildet «fremkalles» som et polaroid på skjermen, fra hvitt til ferdig, med datoen som skrives under.
  - *Vanskelighet:* lett (bruker `messages` og `album_photos` som alt finnes; ingen ny tabell, bare et datosøk).
- ✅ **Sekkesjekken** (bygget 2.1.2027, se C17) – Kveldsruta sier hva som skal *i* sekken til i morgen, ikke bare at den skal pakkes:
  gymtøy på tirsdager, svømming på torsdager, regnbukse når værmeldinga sier regn, og det som står i kalenderen.
  - *Hvorfor:* Aleksander har ADHD, og det er ikke pakkinga som er tung – det er å huske hva som skulle ned i sekken,
    klokka kvart på åtte. Kalenderen og været finnes alt i appen, og Kveldsruta har allerede «dette venter i morgen».
    Dette er den manglende halvdelen: *hva betyr det for sekken?*
  - *Magien:* sekken på skjermen fylles opp, ting for ting, mens barna huker av – og lukkes med et klikk når alt er i.
  - *Vanskelighet:* lett/middels (ny tabell `bag_rules` med ukedag → ting og `family_id`-RLS; resten er `events` og været).
- 💡 **Familiens kokebok** – Middagshjulet vet *hva* vi skal ha, men ikke *hvordan vi gjør det hjemme hos oss*.
  Her legger en voksen inn framgangsmåten én gang, og barna tar bildet av den ferdige retten. Neste gang hjulet
  lander på den, viser iPaden oppskriftskortet med familiens eget bilde.
  - *Hvorfor:* Aleksander ba om nyttige ting for hjemmet, og dette er den halvdelen som mangler i noe vi alt bruker
    hver dag. Baba og dedo kan legge inn de makedonske rettene sine fra Ohrid, så Ilina og Matteo vokser opp med dem
    i appen – og kan lage dem selv når de blir store nok.
  - *Magien:* kortet åpner seg som en kokebok, og familiens eget bilde toner fram på høyre side.
  - *Vanskelighet:* lett/middels (ny tabell `recipes` knyttet til `dinners`, bildet i `chat`-bøtta som i dag).

### 2.1.2027
- 💡 **Postkassa til baba og dedo** – Ett stort bilde av baba eller dedo på iPaden. Barna trykker, snakker inn
  en beskjed, og den lander som en liten konvolutt hos dem i Ohrid. Svaret kommer tilbake som en konvolutt som
  må «åpnes» – og til den er åpnet, vet man bare at det ligger noe der.
  - *Hvorfor:* Ilina og Matteo kan ikke skrive ennå, og videosamtaler krever at alle fire er ledige samtidig.
    Dette er den eneste måten de kan snakke med besteforeldrene sine på helt alene, når de selv vil. Lyd kodes
    alt til WAV i `web/live.js` (`recFinish`/`wavBlob`) fordi gammel Safari mangler MediaRecorder – det finnes.
  - *Magien:* konvolutten som vipper og lyser til noen trykker på den, og så bretter seg opp mens lyden spiller.
  - *Vanskelighet:* middels (ny tabell `letters` med `family_id`-RLS; lyden i `chat`-bøtta som bildene i dag).
- 💡 **Gjett hvem som sa det** – Et lite spill av det appen alt har: én av søvnsnakk-klippene eller lydbrevene
  spilles av, og familien gjetter hvem det er. Riktig svar gir en stjerne, og alle ser hvem som gjettet riktig.
  - *Hvorfor:* Aleksander ba om morsomme ting på avstand. Søvnsnakk-klippene ligger der allerede, og ingen
    hører på dem etter den første morgenen. Dette er det som gjør natta til noe familien ler av sammen –
    også baba og dedo, som kan være med uten å være i huset.
  - *Magien:* lydkurva tegner seg mens klippet spiller, og når alle har gjettet, spretter riktig ansikt fram.
  - *Vanskelighet:* middels (gjenbruker `sleep_clips` og `star_log`; ny tabell `guess_rounds` + `guesses`).
- 💡 **Ordjakten hjemme** – Ett ord om dagen på iPaden, på det språket familien velger: norsk, makedonsk eller
  engelsk. Barna skal finne tingen i huset og ta bilde av den. Treffer de, lærer de ordet på de to andre
  språkene også – og ordet blir liggende i en liten ordbok som vokser.
  - *Hvorfor:* Aleksander ba om lærerike ting for barna, og Ilina og Matteo vokser opp med makedonsk hjemme og
    norsk ute. Det finnes ingen app som lærer dem *begge* deler samtidig, med ting de faktisk har i huset.
    Dagens utfordring har allerede hele bilde-flyten som trengs.
  - *Magien:* når bildet er tatt, skrives ordet på alle tre språk oppå bildet, ett språk om gangen.
  - *Vanskelighet:* lett/middels (ordliste i koden som `CH` og `TIPS`; ny tabell `word_finds` med
    `family_id`-RLS, bildene i `chat`-bøtta. Ordlista kan hentes fra et CC0/CC-BY-datasett om vi vil utvide).

### 2.1.2027 – psykisk helse for de voksne

En egen del av appen for de voksne i familien. Småbarnsforeldre går tomme, og travle hverdager gjør det
vanskelig å si fra i tide. Appen er laget ADHD-vennlig fra bunnen av (se `VISJON.md`), og grubling er noe
av det en ADHD-hjerne bruker mest krefter på – så dette hører hjemme i produktet, ikke som et tillegg.

**To regler som gjelder hele denne delen, og som ikke kan vike:**
1. **Personvernet er snudd.** Alt annet i appen er synlig for hele familien. Her er utgangspunktet
   *privat for den som skrev det*, og så deles akkurat det man selv velger – med den andre voksne, ikke
   med familien. Barna og hjemme-iPaden skal ikke kunne åpne noen av disse skjermene i det hele tatt.
   Avklart 2.1.2027: **bare de voksne.**
2. **Appen måler deg ikke.** Ingen kurver over humøret, ingen streaks, ingen «du har ikke sjekket inn på
   5 dager», ingen diagnose og ingen score. En kurve som går nedover blir en ny ting å føle seg dårlig
   over, og ADHD + streaks er en skammaskin. Det er det motsatte av poenget.

Hver skjerm i denne delen har en rolig linje nederst: *«Trenger du å snakke med noen?»* med
Hjelpetelefonen **116 123** (Mental Helse, døgnåpen), **Foreldresupport** (116 123, tastevalg 2),
Kirkens SOS **22 40 00 40** (døgnåpen), legevakt **116 117** og nødnummer **113**.
Numrene er sjekket mot helsenorge.no 2.1.2027. Appen er et verktøy, ikke behandling, og skal si det selv.

- ✅ **Temperaturen** (valgt 2.1.2027, bygges 3.1.2027 – se C18) – Ett trykk om dagen, bare for de voksne:
  *hvor mye har du igjen i dag?* En skive fra tom til full. Ingen ord er nødvendig. De ser hverandres,
  side om side.
  - *Hvorfor:* det er et signal, ikke en samtale. Man slipper å finne ordene når man er tom, og det er
    nettopp da man ikke orker å si det. Den er også grunnmuren de andre delene kan bygge på.
  - *Magien:* de to skivene står ved siden av hverandre og fylles opp. Er begge lave, sier appen noe
    **konkret** i stedet for noe pent: «Dere er begge på rødt i dag. Dropp middagshjulet – ta frossenpizza.»
  - *Vanskelighet:* middels (ny tabell `checkins` med en strengere tilgangsregel enn alt annet i appen).
- 💡 **Tankeboksen** – Privat, bare din. Du skriver tanken som går rundt. Appen spør **én ting**: kan du
  gjøre noe med den i kveld? Ja → den blir et gjøremål i `items`. Nei → boksen lukkes, og tanken er lagt
  bort til i morgen. Neste morgen spør den én gang: «Tanken fra i går – kjennes den like stor nå?»
  - *Hvorfor:* å legge tanken fra seg og utsette den bevisst er en teknikk som brukes mot grubling –
    ikke «tenk positivt». Den er ikke terapi, men den er bygget på noe som virker.
  - *Magien:* boksen lukker seg over teksten med et lokk, og teksten er borte fra skjermen til i morgen.
  - *Vanskelighet:* middels (ny tabell `thoughts`, privat for den som skrev den – ikke familien).
- 💡 **«Jeg trenger 20 minutter»** – Én knapp som sier fra til den andre voksne at man er tom, uten å måtte
  be om det høyt. Den andre svarer «ja, jeg tar dem» eller «ikke nå, men kl. 19». Og en stille telling over
  uka av hvem som faktisk fikk avlastning.
  - *Hvorfor:* slitasjen hos småbarnsforeldre er nesten alltid skjevt fordelt, og skjevheten er usynlig
    fordi ingen teller. Tellinga er ikke for å krangle – den er for at det skal gå an å se det uten å krangle.
  - *Magien:* knappen lyser rolig hos den andre til den er besvart, og slukner i det svaret kommer.
  - *Vanskelighet:* lett/middels (gjenbruker `alerts` og varslene som alt finnes; ny tabell `relief`).
