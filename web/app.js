/* Familie Hjem – nettversjon for gamle iPader (Safari 12), Android og PC.
   Snakker direkte med samme Supabase-database som iPhone-appen (REST), og henter nytt hvert par sekund.
   Regler for gammel Safari: ingen ?. eller ??, ingen replaceAll, ingen Promise.allSettled. */
(function () {
  'use strict';

  var URL0 = 'https://bmldxyvrnuyvcpzphruz.supabase.co';
  var KEY = 'sb_publishable_kgHR0Fiq38KhLXf-ofukDg_RdZX1BHA';
  var MONITOR = 'https://ilievskism.github.io/hjemmemonitor-/';
  var SELF = location.origin + location.pathname;

  // ------------------------------------------------------------------ Tekster
  var D = {
    no: {
      brand: 'Familie Hjem', together: 'Familien', ideas: 'For dere', homeHere: 'Hjemme', homeUnknown: 'Ingen bekreftet hjemme',
      homeSetup: 'Angi hjem', homeHint: 'Når du er hjemme, kan du lagre posisjonen på denne enheten. Grønn ring viser hvem som har delt en posisjon innenfor 150 m de siste 5 minuttene.',
      homeSave: 'Bruk posisjonen min her', homeClear: 'Glem hjemmepunktet', homeError: 'Kunne ikke lagre en nøyaktig posisjon. Prøv igjen.',
      keepCam: 'Hold kamera klart', keepCamSub: 'Safari på iPad spør om kamera hver gang. Med denne på spør den bare én gang så lenge fanen er åpen.', keepOn: 'På', keepOff: 'Av', camReady: 'Kamera klart – ingen flere spørsmål i denne fanen', camOff: 'Slå av kamera', camTip: 'Tips: Slå på Begrenset tilgang (Innstillinger → Tilgjengelighet), så holder Safari-fanen seg åpen.',
      home: 'Hjem', chat: 'Chat', lists: 'Lister', cal: 'Kalender', stars: 'Stjerner', set: 'Innstillinger',
      full: 'Fullskjerm', fullT: 'Fullskjerm uten adresselinje', full1: 'Trykk på Del-knappen i Safari: firkanten med pil opp, øverst til høyre.', full2: 'Velg «Legg til på Hjem-skjerm», og trykk «Legg til».', full3: 'Åpne Familie fra det nye ikonet. iPaden logger seg inn selv.', fullCam: 'Er dette en kamera-iPad? Da trenger du ikke gjøre dette. Kameraet går i fullskjerm når du trykker på skjermen.', quickPh: 'Hva skjer hos deg?', pic: 'Bilde', now: 'nå', yest: 'i går', shareNew: 'Del et øyeblikk', caption: 'Skriv noe om bildet …', post: 'Del med familien', reply: 'Svar', ring: 'Ring', gotStars: 'fikk stjerner', likes: 'liker dette', skyDay: 'Dagens bilde', facePic: 'Velg profilbilde', whoShares: 'Hvem deler?', quiet: 'har ikke delt noe i dag. Send en klem?', firstT: 'Her kommer dagene deres', firstS: 'Del det første bildet, så dukker det opp hos alle: på telefonen, på iPaden og hos besteforeldrene.', upNext: 'Snart', moreNext: 'Vis mer som skjer', morning: 'God morgen', day: 'Hei', evening: 'God kveld', night: 'God natt', call: 'Ring noen', today: 'I dag og i morgen', nothing: 'Ingenting i kalenderen.',
      noFt: 'Mangler FaceTime', ft: 'FaceTime', invite: 'Inviter familien', inviteTxt: 'Del koden eller lenken. iPhone: last ned appen. Alle andre: åpne lenken.',
      write: 'Skriv en melding', empty: 'Ingen meldinger ennå. Si hei! 👋', photo: '📷 Bilde', sending: 'Sender …', whoWrites: 'Hvem skriver?',
      shop: 'Handleliste', todo: 'Gjøremål', add: 'Legg til …', emptyList: 'Tom liste', clear: 'Fjern ferdige', forKid: 'For hvem?', nobody: 'Ingen',
      what: 'Hva skjer?', save: 'Lagre', todayW: 'I dag', tomorrow: 'I morgen', time: 'Tid (valgfritt)', who: 'Hvem?', noEvents: 'Ingen avtaler fremover',
      of: 'av', left: 'mangler', reached: 'Premien er nådd! 🎉', prize: 'Premie', goal: 'Stjerner som trengs', reset: 'Premien er gitt – start på 0', noKids: 'Legg til barna under Innstillinger', good: 'Bra jobba!',
      me: 'Meg', name: 'Navn', lang: 'Språk', ftLabel: 'FaceTime (telefonnummer eller Apple-ID)', family: 'Familien', famName: 'Navn på familien', code: 'Invitasjonskode',
      newCode: 'Lag ny kode', addPerson: '+ Legg til person', role: 'Rolle', del: 'Slett', cancel: 'Avbryt', close: 'Lukk', camera: 'Kamera og søvnmonitor',
      cameraTxt: 'Se hjemme og søvnmonitor ligger foreløpig i den gamle Hjemmemonitor-siden.', open: 'Åpne', leave: 'Logg ut av familien på denne enheten', leaveQ: 'Logge ut av familien på denne enheten?',
      adult: 'Voksen', kid: 'Barn', grand: 'Besteforelder', homeR: 'Hjemme-iPad',
      welcome: 'Familie', sub: 'Ring hverandre, chat, lister, kalender og stjerner for barna – på alle enheter, nye og gamle.',
      create: 'Lag en ny familie', haveCode: 'Jeg har en invitasjonskode', myName: 'Ditt navn', others: 'Hvem flere er i familien?', addKid: '+ Barn', addAdult: '+ Voksen', addGrand: '+ Besteforelder', go: 'Lag familien',
      find: 'Finn familien', whoAreYou: 'Hvem er du?', newPerson: 'Jeg er ny i familien', join: 'Bli med', isHome: '🏠 Dette er hjemme-iPaden (barna bruker den)', back: 'Tilbake',
      scanHint: 'Hold iPhone-kameraet mot koden – da kobler den seg av seg selv.', lampTab: 'Lykta', lampTitle: 'Lykta', lampSub: 'Gjør iPaden hjemme om til en lampe. Alle i familien kan styre den.',
      lampOn: 'Slå på lykta', lampOff: 'Slå av lykta', lampLit: 'Lykta lyser', lampDark: 'Lykta er av',
      lampMode: 'Hvordan skal den lyse?', mCalm: '🌙 Rolig', mRainbow: '🌈 Regnbue', mNight: '🛏 Nattlys', mParty: '🎉 Fest', mStars: '✨ Stjernehimmel',
      lampColor: 'Farge', lampNote: 'Skriv en hilsen (valgfritt)', lampSend: 'Send hilsen', lampFrom: 'fra',
      lampHint: 'Lykta lyser på hjemme-iPaden. Trykk på skjermen der for å slå den av.', lampNoHome: 'Ingen hjemme-iPad ennå. Den som står hjemme må bli med som «Hjemme-iPad».',
      lampTapOff: 'Trykk for å slå av',
      tvTitle: 'Hva ser vi i kveld?', tvTab: 'I kveld', tvAdd: 'Foreslå en film eller serie', tvWhere: 'Hvor? NRK, Netflix, kino …', tvSave: 'Foreslå', tvEmpty: 'Ingen forslag ennå. Hva har du lyst til å se?', tvVote: 'Stem', tvVoted: 'Din stemme', tvVotes: 'stemmer', tvVote1: '1 stemme', tvNoVotes: 'Ingen stemmer ennå', tvBy: 'fra', tvWinner: 'Vi ser:', tvTie: 'Det står likt! Stem igjen, eller la en voksen bestemme.', tvWaiting: 'Mangler stemme fra', tvAllVoted: 'Alle har stemt 🎉', tvTonight: 'I kveld', tvTomorrow: 'I morgen', tvClear: 'Start en ny avstemning', tvWhoVotes: 'Hvem stemmer?',
      dnTab: 'Middag', dnTitle: 'Middagshjulet', dnSpin: 'Snurr!', dnSpinning: 'Snurrer …', dnResult: 'I kveld blir det', dnBy: 'snurret av', dnAgain: 'Snurr igjen', dnToShop: 'Legg ingrediensene i handlelista', dnOnList: 'Alt står på handlelista ✅', dnAdded: 'Lagt i handlelista 🛒', dnAdd: 'Ny middag, f.eks. Taco', dnIngr: 'Ingredienser, skill med komma', dnSave: 'Legg på hjulet', dnEmpty: 'Hjulet er tomt. Legg inn middagene dere liker – eller start med forslagene.', dnStarter: 'Start med 8 forslag', dnMeals: 'På hjulet', dnNeedTwo: 'Legg inn minst to middager for å snurre.', dnHome: 'til middag i kveld', dnWho: 'Hvem snurrer?', dnNews: 'Hjulet har bestemt:', dnFull: 'Hjulet er fullt (16). Fjern en for å legge til ny.',
      tpTab: 'Finn på', tpTitle: 'Hva finner vi på i dag?', tpMap: 'Vis det på kartet', tpNext: 'Gi meg et annet', tpCal: 'Sett det i kalenderen', tpMore: 'Flere forslag', tpAll: 'Alt', tpOut: '🌳 Ute', tpIn: '🏛 Inne', tpHome: '🏠 Hjemme', tpOutWhy: 'Været passer til å være ute nå.', tpInWhy: 'Det er vått eller kaldt – dette er innendørs.', tpHomeWhy: 'Dette trenger dere ikke dra noe sted for.', tpNone: 'Fant ingen forslag akkurat nå.', tpNoGeo: 'Uten posisjon viser kartet bare søket, ikke hvor nærmest er. Du kan skru på posisjon for Safari i Innstillinger på enheten.', tpAdded: 'Satt i kalenderen 📅', tpHomeCard: 'Forslag i dag', tpNear: 'Nærmeste steder', tpAway: 'unna', tpFallback: 'Kartet viser søket, fordi stedslista ikke svarte nå.',
      backHome: 'Hjem', shareInv: 'Del invitasjonen', shareHow: 'Åpner delingsmenyen – AirDrop, melding eller e-post.', copyCode: 'Kopier koden', invPerson: 'Inviter', invMsg: 'Bli med i familien vår i Familie Hjem', noShare: 'Denne nettleseren har ikke AirDrop – koden er kopiert i stedet.',
      tfTitle: 'Inviter til iPhone-beta (TestFlight)', tfHint: 'Lim inn TestFlight-lenken én gang. Deretter sender du betaen til familien med ett trykk.', tfSave: 'Lagre lenken', tfSend: 'Send beta til familien', tfNeed: 'Lim inn TestFlight-lenken først.', tfMsg: 'Hei! Bli med i Familie Hjem-betaen på iPhone. Installer TestFlight, åpne lenken, og skriv inn familiekoden.', tfBad: 'Det må være en lenke som starter med https://testflight.apple.com/',
      chTab: 'Utfordring', chTitle: 'Dagens utfordring', chSub: 'Samme lille oppdrag til alle. Send ett bilde i løpet av dagen – om kvelden avsløres alle bildene samtidig.', chSend: 'Send bildet ditt', chChange: 'Bytt bilde', chMine: 'Ditt bilde', chCap: 'Skriv noe om bildet (valgfritt)', chSent: 'Levert! 📸', chDone: 'har levert', chOfW: 'av', chWaiting: 'Mangler bilde fra', chAll: 'Alle har levert 🎉', chLocked: 'Bildene er skjult til kl. 20', chHidden: 'Skjult til kl. 20', chReveal: 'Avslør kollasjen nå', chCollage: 'Kveldens kollasj', chNone: 'Ingen har sendt bilde ennå. Vær den første!', chNew: 'Bytt oppdrag', chOwn: 'Skriv deres eget oppdrag', chOwnPh: 'F.eks. «Finn noe gult»', chOwnSave: 'Bruk dette oppdraget', chWho: 'Hvem leverer?', chSoon: 'Kollasjen åpner kl. 20',
      skTab: 'Himmelen', skTitle: 'Himmelen i kveld', skSub: 'Én ting å se etter før leggetid.', skLook: 'Se mot', skAbove: 'over horisonten', skFists: 'knyttnever på strak arm', skFist: 'knyttneve på strak arm', skBest: 'Høyest kl.', skVis: 'Synlig', skTo: 'til', skUpNow: 'Den står der nå', skDarkAt: 'Mørkt fra kl.', skLight: 'Det blir ikke ordentlig mørkt her i natt – lyse netter.', skLow: 'Den står for lavt i natt. Prøv igjen om noen uker.', skNext: 'Vis meg noe annet', skSeen: 'Vi så den!', skSeenWho: 'Hvem så den?', skStarFor: 'så', skMoon: 'Månen i kveld', skLit: 'opplyst', skWax: 'voksende', skWane: 'minkende', skMoonUp: 'Månen står', skMoonDown: 'Månen er under horisonten nå', skMore: 'Hva mer er oppe i natt', skNothing: 'Ingenting står høyt nok i natt.', skOurs: 'Dette har pappa tatt bilde av selv', skClear: 'Skyfritt – perfekt kveld', skSome: 'Noen skyer – kikk mellom dem', skCloud: 'Overskyet – kanskje ikke i kveld', skWhere: 'Hvor står dere?', skHere: '📍 Her jeg er', skOhrid: '🇲🇰 Hos baba og dedo', skCompass: '🧭 Slå på kompasset', skTurn: 'Snu deg til pila peker rett opp', skFound: 'Du peker rett på den! 🎉', skHomeCard: 'På himmelen i kveld', skNoGeo: 'Uten posisjon regner vi for Oslo. Du kan skru på posisjon for Safari i Innstillinger på enheten.', skN: 'nord', skNE: 'nordøst', skE: 'øst', skSE: 'sørøst', skS: 'sør', skSW: 'sørvest', skW: 'vest', skNW: 'nordvest', skHeight: 'Høyde', skDirW: 'Retning', skRightNow: 'akkurat nå', skComesAt: 'Høyest kl.',
      alTab: 'Album', alTitle: 'Album', alSub: 'Familiens egne bilder. Alle i familien ser dem, ingen andre.', alNew: 'Navn på nytt album …', alNoneT: 'Lag det første albumet', alNoneS: 'Ferieturen, teleskopet, bursdagen – samle bildene ett sted, så ser baba og dedo dem med en gang.', alPics: 'bilder', alPic1: 'bilde', alAdd: '📷 Legg til bilder', alAdded: 'Lagt i albumet', alUploading: 'Laster opp …', alEmptyT: 'Tomt album', alEmptyS: 'Trykk «Legg til bilder». Du kan velge flere på én gang.', alDelAlbum: 'Slett albumet', alDelPic: 'Slett bildet', alDelQ: 'Slette albumet og alle bildene i det?', alSky: 'Er dette et bilde av noe på himmelen?', alNoSky: 'Nei', alSkySet: 'Satt – vises i Himmelen ⭐', alOurs: 'Familiens eget bilde', alHomeCard: 'i albumet', alAddFace: 'Legg til bilde av deg', alFaceWho: 'Hvem er dette?', alFaceTip: 'Bytt emoji med et ekte bilde – da kjenner barna igjen hverandre på skjermen.',
      huTitle: 'Stjernejakten', huSub: 'Hvert himmelobjekt dere huker av blir et kort i samlingen.', huOf: 'av', huFound: 'funnet', huHint: 'Trykk på et kort – da ser dere hvor det står i kveld.', huNew: 'Nytt kort i samlingen!', huLocked: 'Ikke funnet ennå', huHunt: '🎯 Jakt på denne i kveld', huTonight: 'I kveld står den', huLow: 'Den står ikke høyt nok i natt – prøv igjen om noen uker.', huBy: 'Funnet av', huSomeone: 'familien', huWant: 'Dere leter etter', huWantOff: 'Tilbake til kveldens forslag', huPlanets: 'Alle planetene', huAllSky: 'Hele himmelen', huBadge: 'Nytt merke!', huDone: 'Dere har funnet alt på himmelen! 🎉', huFirstT: 'Tomt samlealbum ennå', huFirstS: 'Gå ut i kveld, finn kveldens objekt og trykk «Vi så den!» – da får dere det første kortet.',
      moTab: 'Morgen', moTitle: 'Morgenruta', moSub: 'Hvem skal hvor i dag, og hvor lang tid dere har igjen.', moLeaveIn: 'Ut døra om', moMin: 'min', moHour: 't', moNowOut: 'Ut døra nå!', moLate: 'Dere skulle vært ut for', moAgo: 'siden', moStart: 'Morgenruta starter kl.', moOut: 'Ut døra kl.', moSet: 'Når skal dere ut?', moSave: 'Lagre tida', moSaved: 'Ny tid lagret ⏰', moAllDone: 'Alle er klare! 🚪', moReady: 'er klar', moOpen: 'Døra er åpen – god tur!', moLeft: 'igjen', moMissing: 'mangler', moOf: 'av', moSteps: 'Morgenstegene', moStar: '🌅 Morgenruta', moHomeCard: 'Morgenruta', moNobody: 'Legg til familien under Innstillinger, så dukker morgenstegene opp her.', moToday: 'På planen i dag', moNothing: 'Ingenting i kalenderen i dag.', moWear: 'Kle dere etter været', moCold: 'Kaldt – lue, votter og ordentlig jakke.', moChill: 'Kjølig – ta jakke.', moMild: 'Mildt – tynn jakke holder.', moWarm: 'Varmt – t-skjorte er nok.', moRain: 'Det kommer nedbør – regntøy og støvler.', moSnow: 'Snø – votter, lue og vinterstøvler.', moClear: 'Fint vær – nyt turen ut.', moUndo: 'Trykk igjen for å angre', stTeeth: 'Tannpuss', stDress: 'Klær', stFood: 'Frokost', stBag: 'Sekk', stShoes: 'Sko',
      kvTab: 'Kveld', kvTitle: 'Kveldsruta', kvSub: 'Rolig vei til senga – ett steg om gangen.', kvBedIn: 'Senga om', kvNowBed: 'Leggetid nå', kvLate: 'Leggetida var for', kvBedAt: 'Leggetid kl.', kvSet: 'Når er leggetid?', kvSave: 'Lagre leggetida', kvSaved: 'Ny leggetid lagret \uD83C\uDF19', kvAllDone: 'Alle er klare for senga', kvReady: 'er klar for senga', kvNight: 'God natt – sov godt.', kvSteps: 'Kveldsstegene', kvHomeCard: 'Kveldsruta', kvNobody: 'Legg til familien under Innstillinger, så dukker kveldsstegene opp her.', kvTomorrow: 'Dette venter i morgen', kvNoTomorrow: 'Ingenting i kalenderen i morgen.', kvLamp: 'Skru Lykta til nattlys', kvLampOn: 'Lykta lyser nattlys \uD83C\uDF19', kvQuiet: 'Rolig tid', stTidy: 'Rydde', stPjs: 'Pyjamas', stBook: 'Bok', stHug: 'Godnatt-klem',
      tuTab: 'Turer', tuTitle: 'Hvem sin tur er det?', tuSub: 'Husarbeidet som husker seg selv – ett svar om gangen.', tuTurn: '% sin tur', tuMine: 'Det er din tur', tuDone: 'Gjort ✓', tuThanks: 'Takk! Turen gikk videre til', tuDoneBy: 'gjorde det', tuNever: 'aldri gjort', tuNext: 'Neste', tuAllDone: 'Alt er gjort', tuNothingDue: 'Ingenting står for tur akkurat nå.', tuDueIn: 'om', tuDays: 'dager', tuDay1: '1 dag', tuToday: 'i dag', tuTomorrow: 'i morgen', tuOverdue: 'på overtid', tuList: 'Alle turene', tuNew: 'Ny tur', tuAdd: 'Hva heter den? F.eks. Hundetur', tuSave: 'Legg til turen', tuWho: 'Hvem deler på den? Trykk i den rekkefølgen dere vil ha.', tuEvery: 'Hvor ofte?', tuEvery1: 'Hver dag', tuEvery2: 'Annenhver dag', tuEvery3: 'Hver tredje dag', tuEvery7: 'Hver uke', tuEmpty: 'Ingen turer ennå. Legg inn det dere faktisk krangler om.', tuStarter: 'Start med fem vanlige', tuStarted: 'Fem turer lagt inn \uD83D\uDD01', tuSkip: 'Hopp over', tuSkipped: 'Turen gikk videre', tuNeedWho: 'Velg minst én person.', tuNeedName: 'Skriv hva turen heter.', tuDelQ: 'Slette denne turen?', tuHomeCard: 'Står for tur', tuS1: 'Oppvaskmaskinen', tuS2: 'Hundeturen', tuS3: 'Søppelet', tuS4: 'Dekke bordet', tuS5: 'Vanne blomstene',
      seTitle: 'Sekkesjekken', seSub: 'Hva skal i sekken til i morgen?', seBag: 'sin sekk', seAllIn: 'Alt er i sekken', seClosed: 'Sekken er lukket \u2013 klar til i morgen', seLeft: 'igjen', seOf: 'av', seNothing: 'Ingenting ekstra i sekken i morgen.', seNobody: 'Legg til familien under Innstillinger, s\u00e5 dukker sekkene opp her.', seEmpty: 'Ingen faste ting ennå. Legg inn det som skal med p\u00e5 de forskjellige dagene.', seStarter: 'Start med en vanlig skoleuke', seStarted: 'Ukeplanen er lagt inn', seNew: 'Legg noe i ukeplanen', seWhat: 'Hva skal med? F.eks. Gymt\u00f8y', seAdd: 'Legg til', seWhen: 'N\u00e5r skal den med?', seEveryDay: 'Hver dag', seOnDay: 'Fast ukedag', seOnWx: 'N\u00e5r v\u00e6ret krever det', seOnWord: 'N\u00e5r kalenderen sier det', seWordPh: 'Ordet i kalenderen, f.eks. sv\u00f8mming', seWho: 'Hvem sin sekk?', seAllKids: 'Alle barna', seRules: 'Ukeplanen for sekken', seWxRain: 'Regn', seWxCold: 'Kaldt', seWxSnow: 'Sn\u00f8', seWhyRain: 'det melder regn', seWhyCold: 'det blir kaldt', seWhySnow: 'det melder sn\u00f8', seWhyCal: 'det st\u00e5r i kalenderen', seWhyDay: 'det er', seWhyAlways: 'hver dag', seWxWait: 'V\u00e6rmeldinga for i morgen er ikke hentet enn\u00e5, s\u00e5 v\u00e6r-tingene er ikke med.', seNeedWhat: 'Skriv hva som skal med.', seNeedWord: 'Skriv ordet kalenderen skal inneholde.', seDelQ: 'Ta denne ut av ukeplanen?', seHomeCard: 'Sekkesjekken', seTomorrowIs: 'I morgen er det', seI1: 'Gymt\u00f8y', seI2: 'Sv\u00f8mmet\u00f8y', seI3: 'Matpakke', seI4: 'Drikkeflaske', seI5: 'Regnbukse og st\u00f8vler', seI6: 'Lue og votter', seD0: 's\u00f8ndag', seD1: 'mandag', seD2: 'tirsdag', seD3: 'onsdag', seD4: 'torsdag', seD5: 'fredag', seD6: 'l\u00f8rdag',
      badCode: 'Fant ingen familie med den koden', joinAs: 'Bli med som {name}', shopDone: 'Krysset av 🛒', todoDone: 'Bra jobba! ✅', hug: 'Klem', love: 'Elsker deg', wave: 'Vink', laugh: 'Haha', hugSent: 'Sendt til familien 💌', cam: 'Kamera', map: 'Kart', locAllow: 'Kan dele posisjon på kartet (foreldregodkjent)', err: 'Noe gikk galt. Prøv igjen.', mcCall: 'Ring', mcFocus: 'Fokus', mcGames: 'Spill', mcArchive: 'Lydarkiv', secTitle: 'Sikkerhet', secRls: 'Bare din familie kan se dataene. Databasen er låst med Row-Level Security.', secAnon: 'Ingen e-post eller passord lagres. Hver enhet logger inn anonymt.', secTrack: 'Ingen sporing og ingen reklame.', secMem: 'tilkoblede familiemedlemmer', offline: 'Ingen forbindelse – prøver igjen …', copied: 'Kopiert ✅', share: 'Del lenke'
    },
    mk: {
      brand: 'Семеен дом', together: 'Семејството', ideas: 'За вас', homeHere: 'Дома', homeUnknown: 'Нема потврдено присуство дома',
      homeSetup: 'Постави дом', homeHint: 'Кога си дома, зачувај ја локацијата на овој уред. Зелен прстен покажува кој споделил локација во радиус од 150 м во последните 5 минути.',
      homeSave: 'Користи ја мојата локација', homeClear: 'Заборави ја локацијата на домот', homeError: 'Не можевме да зачуваме точна локација. Обиди се повторно.',
      keepCam: 'Камерата нека биде подготвена', keepCamSub: 'Safari на iPad прашува за камера секој пат. Со ова вклучено прашува само еднаш додека табот е отворен.', keepOn: 'Вклучено', keepOff: 'Исклучено', camReady: 'Камерата е подготвена – нема повеќе прашања во овој таб', camOff: 'Исклучи ја камерата', camTip: 'Совет: Вклучи Водич за пристап (Поставки → Пристапност), за табот во Safari да остане отворен.',
      home: 'Дома', chat: 'Чет', lists: 'Листи', cal: 'Календар', stars: 'Ѕвездички', set: 'Поставки',
      full: 'Цел екран', fullT: 'Цел екран без лента за адреса', full1: 'Допри го копчето Сподели во Safari: квадрат со стрелка нагоре.', full2: 'Избери „Add to Home Screen“ и потврди.', full3: 'Отвори Familie од новата икона.', fullCam: 'Ако овој iPad е камера, ова не е потребно. Камерата оди на цел екран кога ќе го допреш екранот.', quickPh: 'Што има кај тебе?', pic: 'Слика', now: 'сега', yest: 'вчера', shareNew: 'Сподели момент', caption: 'Напиши нешто за сликата …', post: 'Сподели со семејството', reply: 'Одговори', ring: 'Ѕвони', gotStars: 'доби ѕвездички', likes: 'го сака ова', skyDay: 'Слика на денот', facePic: 'Избери профилна слика', whoShares: 'Кој споделува?', quiet: 'денес нема споделено ништо. Прати гушка?', firstT: 'Тука доаѓаат вашите денови', firstS: 'Споделете ја првата слика и ќе се појави кај сите.', upNext: 'Наскоро', moreNext: 'Покажи уште', morning: 'Добро утро', day: 'Здраво', evening: 'Добра вечер', night: 'Добра ноќ', call: 'Повикај некого', today: 'Денес и утре', nothing: 'Ништо во календарот.',
      noFt: 'Нема FaceTime', ft: 'FaceTime', invite: 'Покани го семејството', inviteTxt: 'Сподели го кодот или линкот.',
      write: 'Напиши порака', empty: 'Сè уште нема пораки. Кажи здраво! 👋', photo: '📷 Слика', sending: 'Се праќа …', whoWrites: 'Кој пишува?',
      shop: 'За купување', todo: 'Задачи', add: 'Додај …', emptyList: 'Празна листа', clear: 'Избриши завршени', forKid: 'За кого?', nobody: 'Никој',
      what: 'Што се случува?', save: 'Зачувај', todayW: 'Денес', tomorrow: 'Утре', time: 'Време (по избор)', who: 'Кој?', noEvents: 'Нема настани',
      of: 'од', left: 'уште', reached: 'Наградата е освоена! 🎉', prize: 'Награда', goal: 'Потребни ѕвездички', reset: 'Наградата е дадена – од 0', noKids: 'Додај ги децата во Поставки', good: 'Браво!',
      me: 'Јас', name: 'Име', lang: 'Јазик', ftLabel: 'FaceTime (број или Apple-ID)', family: 'Семејството', famName: 'Име на семејството', code: 'Код за покана',
      newCode: 'Нов код', addPerson: '+ Додај личност', role: 'Улога', del: 'Избриши', cancel: 'Откажи', close: 'Затвори', camera: 'Камера и монитор за спиење',
      cameraTxt: 'Камерата засега е на старата страница.', open: 'Отвори', leave: 'Одјави се од семејството на овој уред', leaveQ: 'Да се одјавиш?',
      adult: 'Возрасен', kid: 'Дете', grand: 'Баба/дедо', homeR: 'Домашен iPad',
      welcome: 'Семејство', sub: 'Повикувајте се, чет, листи, календар и ѕвездички – на сите уреди.',
      create: 'Направи ново семејство', haveCode: 'Имам код за покана', myName: 'Твоето име', others: 'Кој уште е во семејството?', addKid: '+ Дете', addAdult: '+ Возрасен', addGrand: '+ Баба/дедо', go: 'Направи семејство',
      find: 'Најди го семејството', whoAreYou: 'Кој си ти?', newPerson: 'Јас сум нов/а', join: 'Приклучи се', isHome: '🏠 Ова е домашниот iPad', back: 'Назад',
      scanHint: 'Насочи ја камерата од iPhone кон кодот – ќе се поврзе само.', lampTab: 'Светилка', lampTitle: 'Светилка', lampSub: 'Направи го iPad-от дома светилка. Секој во семејството може да ја менува.',
      lampOn: 'Вклучи ја', lampOff: 'Исклучи ја', lampLit: 'Светилката свети', lampDark: 'Светилката е исклучена',
      lampMode: 'Како да свети?', mCalm: '🌙 Мирно', mRainbow: '🌈 Виножито', mNight: '🛏 Ноќно светло', mParty: '🎉 Забава', mStars: '✨ Ѕвездено небо',
      lampColor: 'Боја', lampNote: 'Напиши поздрав (по избор)', lampSend: 'Прати поздрав', lampFrom: 'од',
      lampHint: 'Светилката свети на домашниот iPad. Допри го екранот таму за да ја исклучиш.', lampNoHome: 'Сè уште нема домашен iPad.',
      lampTapOff: 'Допри за да исклучиш',
      tvTitle: 'Што гледаме вечер?', tvTab: 'Вечер', tvAdd: 'Предложи филм или серија', tvWhere: 'Каде? NRK, Netflix, кино …', tvSave: 'Предложи', tvEmpty: 'Сè уште нема предлози. Што сакаш да гледаш?', tvVote: 'Гласај', tvVoted: 'Твојот глас', tvVotes: 'гласа', tvVote1: '1 глас', tvNoVotes: 'Сè уште нема гласови', tvBy: 'од', tvWinner: 'Гледаме:', tvTie: 'Нерешено! Гласајте пак или нека одлучи возрасен.', tvWaiting: 'Недостига глас од', tvAllVoted: 'Сите гласаа 🎉', tvTonight: 'Вечер', tvTomorrow: 'Утре', tvClear: 'Почни ново гласање', tvWhoVotes: 'Кој гласа?',
      dnTab: 'Вечера', dnTitle: 'Тркалото за вечера', dnSpin: 'Заврти!', dnSpinning: 'Се врти …', dnResult: 'Вечерва јадеме', dnBy: 'заврте', dnAgain: 'Заврти пак', dnToShop: 'Додај ги состојките во листата за купување', dnOnList: 'Сè е на листата ✅', dnAdded: 'Додадено во листата 🛒', dnAdd: 'Нов оброк, на пр. Тавче гравче', dnIngr: 'Состојки, одделени со запирка', dnSave: 'Стави на тркалото', dnEmpty: 'Тркалото е празно. Додајте ги оброците што ги сакате – или почнете со предлозите.', dnStarter: 'Почни со 8 предлози', dnMeals: 'На тркалото', dnNeedTwo: 'Додај барем два оброка за да вртиш.', dnHome: 'за вечера вечерва', dnWho: 'Кој врти?', dnNews: 'Тркалото одлучи:', dnFull: 'Тркалото е полно (16). Избриши еден за да додадеш нов.',
      tpTab: 'Излез', tpTitle: 'Што да правиме денес?', tpMap: 'Покажи на карта', tpNext: 'Дај ми друго', tpCal: 'Стави во календар', tpMore: 'Повеќе предлози', tpAll: 'Сè', tpOut: '🌳 Надвор', tpIn: '🏛 Внатре', tpHome: '🏠 Дома', tpOutWhy: 'Времето е добро за надвор.', tpInWhy: 'Врне или е студено – ова е внатре.', tpHomeWhy: 'За ова не треба да одите никаде.', tpNone: 'Нема предлози во моментов.', tpNoGeo: 'Без локација картата го покажува само пребарувањето, не што е најблиску. Вклучи локација за Safari во поставките на уредот.', tpAdded: 'Ставено во календарот 📅', tpHomeCard: 'Предлог за денес', tpNear: 'Најблиски места', tpAway: 'далеку', tpFallback: 'Картата го покажува пребарувањето, бидејќи листата со места не одговори сега.',
      backHome: 'Дома', shareInv: 'Сподели ја поканата', shareHow: 'Го отвора менито за споделување – AirDrop, порака или е-пошта.', copyCode: 'Копирај го кодот', invPerson: 'Покани', invMsg: 'Придружи се на нашето семејство во Familie Hjem', noShare: 'Овој прелистувач нема AirDrop – кодот е копиран наместо тоа.',
      tfTitle: 'Покани на iPhone-бета (TestFlight)', tfHint: 'Залепи го TestFlight-линкот еднаш. Потоа ја праќаш бетата на семејството со еден допир.', tfSave: 'Зачувај го линкот', tfSend: 'Прати бета на семејството', tfNeed: 'Прво залепи го TestFlight-линкот.', tfMsg: 'Здраво! Приклучи се на бетата на Familie Hjem за iPhone. Инсталирај TestFlight, отвори го линкот и внеси го семејниот код.', tfBad: 'Мора да е линк што почнува со https://testflight.apple.com/',
      chTab: 'Предизвик', chTitle: 'Денешен предизвик', chSub: 'Иста мала задача за сите. Прати една слика во текот на денот – навечер сите слики се откриваат одеднаш.', chSend: 'Прати ја својата слика', chChange: 'Смени слика', chMine: 'Твојата слика', chCap: 'Напиши нешто за сликата (по избор)', chSent: 'Испратено! 📸', chDone: 'испратија', chOfW: 'од', chWaiting: 'Недостига слика од', chAll: 'Сите испратија 🎉', chLocked: 'Сликите се скриени до 20 часот', chHidden: 'Скриено до 20 часот', chReveal: 'Откриј го колажот сега', chCollage: 'Вечерниот колаж', chNone: 'Сè уште нема слики. Биди прв/а!', chNew: 'Смени ја задачата', chOwn: 'Напишете своја задача', chOwnPh: 'На пр. „Најди нешто жолто“', chOwnSave: 'Користи ја оваа задача', chWho: 'Кој праќа?', chSoon: 'Колажот се отвора во 20 часот',
      skTab: 'Небото', skTitle: 'Небото вечерва', skSub: 'Една работа да ја побарате пред спиење.', skLook: 'Гледај кон', skAbove: 'над хоризонтот', skFists: 'тупаници со испружена рака', skFist: 'тупаница со испружена рака', skBest: 'Највисоко во', skVis: 'Се гледа', skTo: 'до', skUpNow: 'Таму е сега', skDarkAt: 'Темно од', skLight: 'Вечерва не се стемнува вистински – светли ноќи.', skLow: 'Вечерва е прениско. Пробајте за неколку недели.', skNext: 'Покажи ми нешто друго', skSeen: 'Ја видовме!', skSeenWho: 'Кој ја виде?', skStarFor: 'виде', skMoon: 'Месечината вечерва', skLit: 'осветлена', skWax: 'расте', skWane: 'опаѓа', skMoonUp: 'Месечината е на', skMoonDown: 'Месечината е под хоризонтот сега', skMore: 'Што друго е горе ноќва', skNothing: 'Ништо не е доволно високо ноќва.', skOurs: 'Ова тато го фотографирал сам', skClear: 'Без облаци – совршена вечер', skSome: 'Малку облаци – гледајте меѓу нив', skCloud: 'Облачно – можеби не вечерва', skWhere: 'Каде сте?', skHere: '📍 Тука каде сум', skOhrid: '🇲🇰 Кај баба и дедо', skCompass: '🧭 Вклучи компас', skTurn: 'Сврти се додека стрелката не покаже горе', skFound: 'Покажуваш право кон неа! 🎉', skHomeCard: 'На небото вечерва', skNoGeo: 'Без локација сметаме за Скопје. Вклучи локација за Safari во поставките на уредот.', skN: 'север', skNE: 'североисток', skE: 'исток', skSE: 'југоисток', skS: 'југ', skSW: 'југозапад', skW: 'запад', skNW: 'северозапад', skHeight: 'Висина', skDirW: 'Насока', skRightNow: 'токму сега', skComesAt: 'Највисоко во',
      alTab: 'Албуми', alTitle: 'Албуми', alSub: 'Сопствени слики на семејството. Ги гледаат само вашите.', alNew: 'Име на нов албум …', alNoneT: 'Направете го првиот албум', alNoneS: 'Летувањето, телескопот, роденденот – соберете ги сликите на едно место.', alPics: 'слики', alPic1: 'слика', alAdd: '📷 Додај слики', alAdded: 'Додадено во албумот', alUploading: 'Се качува …', alEmptyT: 'Празен албум', alEmptyS: 'Притисни „Додај слики“. Можеш да избереш повеќе одеднаш.', alDelAlbum: 'Избриши го албумот', alDelPic: 'Избриши ја сликата', alDelQ: 'Да се избрише албумот и сите слики во него?', alSky: 'Дали ова е слика од небото?', alNoSky: 'Не', alSkySet: 'Поставено – се гледа во Небото ⭐', alOurs: 'Сопствена слика на семејството', alHomeCard: 'во албумот', alAddFace: 'Додај своја слика', alFaceWho: 'Кој е ова?', alFaceTip: 'Замени го емоџито со вистинска слика – децата се препознаваат полесно.',
      huTitle: 'Лов на ѕвезди', huSub: 'Секој небесен објект што ќе го обележите станува картичка во збирката.', huOf: 'од', huFound: 'најдени', huHint: 'Допри картичка – ќе видиш каде стои вечерва.', huNew: 'Нова картичка во збирката!', huLocked: 'Сè уште не е најдено', huHunt: '🎯 Барај го ова вечерва', huTonight: 'Вечерва стои', huLow: 'Вечерва е прениско – пробајте за неколку недели.', huBy: 'Најдено од', huSomeone: 'семејството', huWant: 'Го барате', huWantOff: 'Назад на предлогот за вечерва', huPlanets: 'Сите планети', huAllSky: 'Цело небо', huBadge: 'Нова значка!', huDone: 'Го најдовте целото небо! 🎉', huFirstT: 'Збирката е сè уште празна', huFirstS: 'Излезете вечерва, најдете го објектот и допрете „Ја видовме!“ – ќе ја добиете првата картичка.',
      moTab: 'Утро', moTitle: 'Утринска рутина', moSub: 'Кој каде оди денес и колку време ви останало.', moLeaveIn: 'Излегување за', moMin: 'мин', moHour: 'ч', moNowOut: 'Излегувајте сега!', moLate: 'Требаше да излезете пред', moAgo: 'наназад', moStart: 'Утринската рутина почнува во', moOut: 'Излегување во', moSet: 'Кога треба да излезете?', moSave: 'Зачувај го времето', moSaved: 'Новото време е зачувано ⏰', moAllDone: 'Сите се подготвени! 🚪', moReady: 'е подготвен', moOpen: 'Вратата е отворена – со среќа!', moLeft: 'уште', moMissing: 'недостига', moOf: 'од', moSteps: 'Утрински чекори', moStar: '🌅 Утринска рутина', moHomeCard: 'Утринска рутина', moNobody: 'Додај го семејството во Поставки за да се појават утринските чекори.', moToday: 'На план денес', moNothing: 'Ништо во календарот денес.', moWear: 'Облечете се според времето', moCold: 'Студено – капа, ракавици и дебела јакна.', moChill: 'Свежо – земете јакна.', moMild: 'Благо – доволна е тенка јакна.', moWarm: 'Топло – доволна е маица.', moRain: 'Ќе врне – кабаница и чизми.', moSnow: 'Снег – ракавици, капа и зимски чизми.', moClear: 'Убаво време – уживајте надвор.', moUndo: 'Допри пак за да вратиш', stTeeth: 'Заби', stDress: 'Облека', stFood: 'Појадок', stBag: 'Ранец', stShoes: 'Чевли',
      kvTab: 'Вечер', kvTitle: 'Вечерна рутина', kvSub: 'Смирен пат до кревет – чекор по чекор.', kvBedIn: 'Спиење за', kvNowBed: 'Време за спиење', kvLate: 'Спиењето беше пред', kvBedAt: 'Спиење во', kvSet: 'Кога е време за спиење?', kvSave: 'Зачувај го времето за спиење', kvSaved: 'Новото време за спиење е зачувано \uD83C\uDF19', kvAllDone: 'Сите се подготвени за спиење', kvReady: 'е подготвен за спиење', kvNight: 'Добра ноќ – спијте убаво.', kvSteps: 'Вечерни чекори', kvHomeCard: 'Вечерна рутина', kvNobody: 'Додај го семејството во Поставки за да се појават вечерните чекори.', kvTomorrow: 'Ова ве чека утре', kvNoTomorrow: 'Ништо во календарот утре.', kvLamp: 'Вклучи ноќно светло на Фенерот', kvLampOn: 'Фенерот свети како ноќно светло \uD83C\uDF19', kvQuiet: 'Мирно време', stTidy: 'Раскренување', stPjs: 'Пижами', stBook: 'Книга', stHug: 'Прегратка за лека ноќ',
      tuTab: 'Ред', tuTitle: 'Чиј е редот?', tuSub: 'Куќните работи се памтат сами – еден одговор наеднаш.', tuTurn: 'Ред на %', tuMine: 'Твој ред е', tuDone: 'Готово ✓', tuThanks: 'Фала! Редот продолжи кај', tuDoneBy: 'го направи', tuNever: 'никогаш не е направено', tuNext: 'Следни', tuAllDone: 'Сё е направено', tuNothingDue: 'Ништо не е на ред сега.', tuDueIn: 'за', tuDays: 'дена', tuDay1: '1 ден', tuToday: 'денес', tuTomorrow: 'утре', tuOverdue: 'со задоцнување', tuList: 'Сите редови', tuNew: 'Нов ред', tuAdd: 'Како се вика? На пр. Шетање на кучето', tuSave: 'Додај го редот', tuWho: 'Кој го дели? Допри по редослед како сакате.', tuEvery: 'Колку често?', tuEvery1: 'Секој ден', tuEvery2: 'Секој втор ден', tuEvery3: 'Секој трет ден', tuEvery7: 'Секоја недела', tuEmpty: 'Уште нема редови. Додајте го она за што навистина се расправате.', tuStarter: 'Почни со пет вообичаени', tuStarted: 'Пет редови се додадени \uD83D\uDD01', tuSkip: 'Прескокни', tuSkipped: 'Редот продолжи', tuNeedWho: 'Избери барем една личност.', tuNeedName: 'Напиши како се вика редот.', tuDelQ: 'Да го избришам овој ред?', tuHomeCard: 'Е на ред', tuS1: 'Машината за садови', tuS2: 'Шетање на кучето', tuS3: 'Ѓубрето', tuS4: 'Поставување маса', tuS5: 'Полевање цвеќе',
      seTitle: 'Проверка на ранецот', seSub: 'Што треба во ранецот за утре?', seBag: 'ранецот на', seAllIn: 'Сè е во ранецот', seClosed: 'Ранецот е затворен \u2013 спремен за утре', seLeft: 'преостанати', seOf: 'од', seNothing: 'Ништо дополнително во ранецот утре.', seNobody: 'Додај го семејството во Поставки за да се појават ранците.', seEmpty: 'Уште нема постојани работи. Додај што треба да се носи по денови.', seStarter: 'Почни со вообичаена училишна недела', seStarted: 'Неделниот план е додаден', seNew: 'Додај нешто во неделниот план', seWhat: 'Што треба да се носи? На пр. Опрема за спорт', seAdd: 'Додај', seWhen: 'Кога треба да се носи?', seEveryDay: 'Секој ден', seOnDay: 'Постојан ден', seOnWx: 'Кога времето го бара', seOnWord: 'Кога календарот го кажува', seWordPh: 'Зборот во календарот, на пр. пливање', seWho: 'Чиј ранец?', seAllKids: 'Сите деца', seRules: 'Неделен план за ранецот', seWxRain: 'Дожд', seWxCold: 'Студено', seWxSnow: 'Снег', seWhyRain: 'се најавува дожд', seWhyCold: 'ќе биде студено', seWhySnow: 'се најавува снег', seWhyCal: 'пишува во календарот', seWhyDay: 'денот е', seWhyAlways: 'секој ден', seWxWait: 'Прогнозата за утре сè уште не е преземена, па работите за времето не се прикажани.', seNeedWhat: 'Напиши што треба да се носи.', seNeedWord: 'Напиши го зборот што треба да го содржи календарот.', seDelQ: 'Да го извадам ова од неделниот план?', seHomeCard: 'Проверка на ранецот', seTomorrowIs: 'Утре е', seI1: 'Опрема за спорт', seI2: 'Опрема за пливање', seI3: 'Сендвич', seI4: 'Шише за вода', seI5: 'Панталони за дожд и чизми', seI6: 'Капа и ракавици', seD0: 'недела', seD1: 'понеделник', seD2: 'вторник', seD3: 'среда', seD4: 'четврток', seD5: 'петок', seD6: 'сабота',
      badCode: 'Нема семејство со тој код', joinAs: 'Приклучи се како {name}', shopDone: 'Означено 🛒', todoDone: 'Браво! ✅', hug: 'Гушка', love: 'Те сакам', wave: 'Мавтање', laugh: 'Хаха', hugSent: 'Испратено 💌', cam: 'Камера', map: 'Мапа', locAllow: 'Може да ја споделува локацијата (одобрено од родител)', err: 'Нешто тргна наопаку. Пробај пак.', mcCall: 'Повик', mcFocus: 'Фокус', mcGames: 'Игри', mcArchive: 'Звук', secTitle: 'Безбедност', secRls: 'Само вашето семејство ги гледа податоците.', secAnon: 'Не се чува е-пошта или лозинка.', secTrack: 'Нема следење и нема реклами.', secMem: 'поврзани членови', offline: 'Нема врска – се обидува пак …', copied: 'Копирано ✅', share: 'Сподели линк'
    },
    en: {
      brand: 'Family Home', together: 'Family', ideas: 'For you', homeHere: 'At home', homeUnknown: 'Nobody confirmed at home',
      homeSetup: 'Set home', homeHint: 'When you are home, save your location on this device. A green ring shows who shared a location within 150 m in the last 5 minutes.',
      homeSave: 'Use my current location', homeClear: 'Forget home location', homeError: 'Could not save an accurate location. Please try again.',
      keepCam: 'Keep camera ready', keepCamSub: 'Safari on iPad asks about the camera every time. With this on it asks only once while the tab stays open.', keepOn: 'On', keepOff: 'Off', camReady: 'Camera ready – no more prompts in this tab', camOff: 'Turn off camera', camTip: 'Tip: Turn on Guided Access (Settings → Accessibility) so the Safari tab stays open.',
      home: 'Home', chat: 'Chat', lists: 'Lists', cal: 'Calendar', stars: 'Stars', set: 'Settings',
      full: 'Full screen', fullT: 'Full screen without the address bar', full1: 'Tap the Share button in Safari: the square with an arrow.', full2: 'Choose “Add to Home Screen”, then “Add”.', full3: 'Open Familie from the new icon. The iPad signs in by itself.', fullCam: 'Is this a camera iPad? Then you can skip this. The camera goes full screen when you tap it.', quickPh: 'What is going on?', pic: 'Photo', now: 'now', yest: 'yesterday', shareNew: 'Share a moment', caption: 'Say something about it …', post: 'Share with the family', reply: 'Reply', ring: 'Call', gotStars: 'earned stars', likes: 'love this', skyDay: 'Picture of the day', facePic: 'Choose profile picture', whoShares: 'Who is sharing?', quiet: 'has not shared anything today. Send a hug?', firstT: 'Your days go here', firstS: 'Share the first picture and it shows up for everyone.', upNext: 'Coming up', moreNext: 'Show what else is on', morning: 'Good morning', day: 'Hi', evening: 'Good evening', night: 'Good night', call: 'Call someone', today: 'Today and tomorrow', nothing: 'Nothing in the calendar.',
      noFt: 'No FaceTime yet', ft: 'FaceTime', invite: 'Invite your family', inviteTxt: 'Share the code or the link. iPhone: get the app. Everyone else: open the link.',
      write: 'Write a message', empty: 'No messages yet. Say hi! 👋', photo: '📷 Photo', sending: 'Sending …', whoWrites: 'Who is writing?',
      shop: 'Shopping', todo: 'Chores', add: 'Add …', emptyList: 'Empty list', clear: 'Remove done', forKid: 'For whom?', nobody: 'Nobody',
      what: 'What\'s happening?', save: 'Save', todayW: 'Today', tomorrow: 'Tomorrow', time: 'Time (optional)', who: 'Who?', noEvents: 'Nothing coming up',
      of: 'of', left: 'to go', reached: 'Prize reached! 🎉', prize: 'Prize', goal: 'Stars needed', reset: 'Prize given – start from 0', noKids: 'Add the kids in Settings', good: 'Well done!',
      me: 'Me', name: 'Name', lang: 'Language', ftLabel: 'FaceTime (phone or Apple ID)', family: 'Family', famName: 'Family name', code: 'Invite code',
      newCode: 'New code', addPerson: '+ Add person', role: 'Role', del: 'Delete', cancel: 'Cancel', close: 'Close', camera: 'Camera and sleep monitor',
      cameraTxt: 'Home camera and sleep monitor are still on the old Hjemmemonitor page.', open: 'Open', leave: 'Leave the family on this device', leaveQ: 'Leave the family on this device?',
      adult: 'Adult', kid: 'Child', grand: 'Grandparent', homeR: 'Home iPad',
      welcome: 'Family', sub: 'Calls, chat, lists, calendar and stars for the kids – on every device, new and old.',
      create: 'Create a new family', haveCode: 'I have an invite code', myName: 'Your name', others: 'Who else is in the family?', addKid: '+ Child', addAdult: '+ Adult', addGrand: '+ Grandparent', go: 'Create family',
      find: 'Find family', whoAreYou: 'Who are you?', newPerson: 'I\'m new in the family', join: 'Join', isHome: '🏠 This is the home iPad (the kids use it)', back: 'Back',
      scanHint: 'Point the iPhone camera at the code – it connects by itself.', lampTab: 'The Lamp', lampTitle: 'The Lamp', lampSub: 'Turn the iPad at home into a lamp. Everyone in the family can change it.',
      lampOn: 'Turn the lamp on', lampOff: 'Turn the lamp off', lampLit: 'The lamp is on', lampDark: 'The lamp is off',
      lampMode: 'How should it glow?', mCalm: '🌙 Calm', mRainbow: '🌈 Rainbow', mNight: '🛏 Night light', mParty: '🎉 Party', mStars: '✨ Starry sky',
      lampColor: 'Colour', lampNote: 'Write a greeting (optional)', lampSend: 'Send greeting', lampFrom: 'from',
      lampHint: 'The lamp glows on the home iPad. Tap its screen to turn it off.', lampNoHome: 'No home iPad yet.',
      lampTapOff: 'Tap to turn off',
      tvTitle: 'What are we watching tonight?', tvTab: 'Tonight', tvAdd: 'Suggest a film or series', tvWhere: 'Where? Netflix, cinema …', tvSave: 'Suggest', tvEmpty: 'No suggestions yet. What would you like to watch?', tvVote: 'Vote', tvVoted: 'Your vote', tvVotes: 'votes', tvVote1: '1 vote', tvNoVotes: 'No votes yet', tvBy: 'from', tvWinner: 'We are watching:', tvTie: "It's a tie! Vote again, or let an adult decide.", tvWaiting: 'Still waiting for', tvAllVoted: 'Everyone voted 🎉', tvTonight: 'Tonight', tvTomorrow: 'Tomorrow', tvClear: 'Start a new vote', tvWhoVotes: 'Who is voting?',
      dnTab: 'Dinner', dnTitle: 'The dinner wheel', dnSpin: 'Spin!', dnSpinning: 'Spinning …', dnResult: "Tonight we're having", dnBy: 'spun by', dnAgain: 'Spin again', dnToShop: 'Add the ingredients to the shopping list', dnOnList: 'Everything is on the list ✅', dnAdded: 'Added to the shopping list 🛒', dnAdd: 'New dinner, e.g. Tacos', dnIngr: 'Ingredients, separated by commas', dnSave: 'Put it on the wheel', dnEmpty: 'The wheel is empty. Add the dinners you like – or start with the suggestions.', dnStarter: 'Start with 8 suggestions', dnMeals: 'On the wheel', dnNeedTwo: 'Add at least two dinners to spin.', dnHome: 'for dinner tonight', dnWho: 'Who is spinning?', dnNews: 'The wheel has decided:', dnFull: 'The wheel is full (16). Remove one to add a new one.',
      tpTab: 'Things to do', tpTitle: 'What shall we do today?', tpMap: 'Show it on the map', tpNext: 'Give me another', tpCal: 'Put it in the calendar', tpMore: 'More ideas', tpAll: 'All', tpOut: '🌳 Outdoors', tpIn: '🏛 Indoors', tpHome: '🏠 At home', tpOutWhy: 'The weather suits being outside right now.', tpInWhy: 'It is wet or cold – this one is indoors.', tpHomeWhy: 'You do not have to go anywhere for this one.', tpNone: 'No ideas right now.', tpNoGeo: 'Without your position the map only shows the search, not what is nearest. You can allow location for Safari in the device settings.', tpAdded: 'Added to the calendar 📅', tpHomeCard: 'Idea for today', tpNear: 'Nearest places', tpAway: 'away', tpFallback: 'The map shows the search, because the place list did not answer just now.',
      backHome: 'Home', shareInv: 'Share the invitation', shareHow: 'Opens the share menu – AirDrop, message or e-mail.', copyCode: 'Copy the code', invPerson: 'Invite', invMsg: 'Join our family in Familie Hjem', noShare: 'This browser has no AirDrop – the code was copied instead.',
      tfTitle: 'Invite to iPhone beta (TestFlight)', tfHint: 'Paste the TestFlight link once. Then send the beta to the family with one tap.', tfSave: 'Save the link', tfSend: 'Send beta to the family', tfNeed: 'Paste the TestFlight link first.', tfMsg: 'Hi! Join the Familie Hjem iPhone beta. Install TestFlight, open the link, and enter the family code.', tfBad: 'It has to be a link starting with https://testflight.apple.com/',
      chTab: 'Challenge', chTitle: "Today's challenge", chSub: 'The same little mission for everyone. Send one photo during the day – in the evening they are all revealed at once.', chSend: 'Send your photo', chChange: 'Change photo', chMine: 'Your photo', chCap: 'Say something about it (optional)', chSent: 'Sent! 📸', chDone: 'have sent a photo', chOfW: 'of', chWaiting: 'Still waiting for', chAll: 'Everyone has sent one 🎉', chLocked: 'The photos stay hidden until 8 pm', chHidden: 'Hidden until 8 pm', chReveal: 'Reveal the collage now', chCollage: "Tonight's collage", chNone: 'No photos yet. Be the first!', chNew: 'Change the mission', chOwn: 'Write your own mission', chOwnPh: 'E.g. “Find something yellow”', chOwnSave: 'Use this mission', chWho: 'Who is sending?', chSoon: 'The collage opens at 8 pm',
      skTab: 'The sky', skTitle: 'The sky tonight', skSub: 'One thing to look for before bedtime.', skLook: 'Look towards', skAbove: 'above the horizon', skFists: 'fists at arm\u2019s length', skFist: 'fist at arm\u2019s length', skBest: 'Highest at', skVis: 'Visible', skTo: 'to', skUpNow: 'It is up there right now', skDarkAt: 'Dark from', skLight: 'It does not get properly dark here tonight – light nights.', skLow: 'It sits too low tonight. Try again in a few weeks.', skNext: 'Show me something else', skSeen: 'We saw it!', skSeenWho: 'Who saw it?', skStarFor: 'saw', skMoon: 'The Moon tonight', skLit: 'lit', skWax: 'waxing', skWane: 'waning', skMoonUp: 'The Moon is', skMoonDown: 'The Moon is below the horizon right now', skMore: 'What else is up tonight', skNothing: 'Nothing is high enough tonight.', skOurs: 'Dad has photographed this one himself', skClear: 'Clear skies – a perfect evening', skSome: 'Some clouds – peek between them', skCloud: 'Overcast – maybe not tonight', skWhere: 'Where are you?', skHere: '📍 Where I am', skOhrid: '🇲🇰 At baba and dedo\u2019s', skCompass: '🧭 Turn on the compass', skTurn: 'Turn until the arrow points straight up', skFound: 'You are pointing right at it! 🎉', skHomeCard: 'In the sky tonight', skNoGeo: 'Without your position we use Oslo. You can allow location for Safari in the device settings.', skN: 'north', skNE: 'north-east', skE: 'east', skSE: 'south-east', skS: 'south', skSW: 'south-west', skW: 'west', skNW: 'north-west', skHeight: 'Height', skDirW: 'Direction', skRightNow: 'right now', skComesAt: 'Highest at',
      alTab: 'Albums', alTitle: 'Albums', alSub: 'Your family’s own photos. Everyone in the family sees them, nobody else.', alNew: 'Name of new album …', alNoneT: 'Make the first album', alNoneS: 'The holiday, the telescope, the birthday – gather the photos in one place so baba and dedo see them right away.', alPics: 'photos', alPic1: 'photo', alAdd: '📷 Add photos', alAdded: 'Added to the album', alUploading: 'Uploading …', alEmptyT: 'Empty album', alEmptyS: 'Tap “Add photos”. You can pick several at once.', alDelAlbum: 'Delete album', alDelPic: 'Delete photo', alDelQ: 'Delete the album and every photo in it?', alSky: 'Is this a photo of something in the sky?', alNoSky: 'No', alSkySet: 'Set – it will show up in The sky ⭐', alOurs: 'Our own photo', alHomeCard: 'in the album', alAddFace: 'Add a photo of you', alFaceWho: 'Who is this?', alFaceTip: 'Swap the emoji for a real photo – then the children recognise each other on screen.',
      huTitle: 'The star hunt', huSub: 'Every object you tick off becomes a card in the collection.', huOf: 'of', huFound: 'found', huHint: 'Tap a card to see where it sits tonight.', huNew: 'A new card in the collection!', huLocked: 'Not found yet', huHunt: '🎯 Hunt for this one tonight', huTonight: 'Tonight it sits', huLow: 'It sits too low tonight – try again in a few weeks.', huBy: 'Found by', huSomeone: 'the family', huWant: 'You are looking for', huWantOff: 'Back to tonight\u2019s pick', huPlanets: 'All the planets', huAllSky: 'The whole sky', huBadge: 'New badge!', huDone: 'You have found the whole sky! 🎉', huFirstT: 'The collection is still empty', huFirstS: 'Head out tonight, find the object and tap \u201cWe saw it!\u201d \u2013 that is your first card.',
      moTab: 'Morning', moTitle: 'The morning routine', moSub: 'Who goes where today, and how long you have left.', moLeaveIn: 'Out the door in', moMin: 'min', moHour: 'h', moNowOut: 'Out the door now!', moLate: 'You should have left', moAgo: 'ago', moStart: 'The morning routine starts at', moOut: 'Out the door at', moSet: 'When do you leave?', moSave: 'Save the time', moSaved: 'New time saved ⏰', moAllDone: 'Everyone is ready! 🚪', moReady: 'is ready', moOpen: 'The door is open – have a good day!', moLeft: 'left', moMissing: 'missing', moOf: 'of', moSteps: 'Morning steps', moStar: '🌅 The morning routine', moHomeCard: 'The morning routine', moNobody: 'Add the family under Settings and the morning steps will show up here.', moToday: 'On the plan today', moNothing: 'Nothing in the calendar today.', moWear: 'Dress for the weather', moCold: 'Cold – hat, mittens and a proper jacket.', moChill: 'Chilly – take a jacket.', moMild: 'Mild – a light jacket is enough.', moWarm: 'Warm – a t-shirt will do.', moRain: 'Rain is coming – rain gear and boots.', moSnow: 'Snow – mittens, hat and winter boots.', moClear: 'Nice weather – enjoy the trip out.', moUndo: 'Tap again to undo', stTeeth: 'Teeth', stDress: 'Clothes', stFood: 'Breakfast', stBag: 'Bag', stShoes: 'Shoes',
      kvTab: 'Evening', kvTitle: 'The evening routine', kvSub: 'A calm way to bed – one step at a time.', kvBedIn: 'Bedtime in', kvNowBed: 'Bedtime now', kvLate: 'Bedtime was', kvBedAt: 'Bedtime at', kvSet: 'When is bedtime?', kvSave: 'Save the bedtime', kvSaved: 'New bedtime saved \uD83C\uDF19', kvAllDone: 'Everyone is ready for bed', kvReady: 'is ready for bed', kvNight: 'Good night – sleep well.', kvSteps: 'Evening steps', kvHomeCard: 'The evening routine', kvNobody: 'Add the family under Settings and the evening steps will show up here.', kvTomorrow: 'Waiting for you tomorrow', kvNoTomorrow: 'Nothing in the calendar tomorrow.', kvLamp: 'Set the Lantern to night light', kvLampOn: 'The Lantern is a night light \uD83C\uDF19', kvQuiet: 'Quiet time', stTidy: 'Tidy up', stPjs: 'Pyjamas', stBook: 'Book', stHug: 'Goodnight hug',
      tuTab: 'Turns', tuTitle: 'Whose turn is it?', tuSub: 'The chores that remember themselves – one answer at a time.', tuTurn: '%’s turn', tuMine: 'It is your turn', tuDone: 'Done ✓', tuThanks: 'Thanks! The turn moved on to', tuDoneBy: 'did it', tuNever: 'never done', tuNext: 'Next', tuAllDone: 'Everything is done', tuNothingDue: 'Nothing is up right now.', tuDueIn: 'in', tuDays: 'days', tuDay1: '1 day', tuToday: 'today', tuTomorrow: 'tomorrow', tuOverdue: 'overdue by', tuList: 'All the turns', tuNew: 'New turn', tuAdd: 'What is it called? E.g. Dog walk', tuSave: 'Add the turn', tuWho: 'Who shares it? Tap them in the order you want.', tuEvery: 'How often?', tuEvery1: 'Every day', tuEvery2: 'Every other day', tuEvery3: 'Every third day', tuEvery7: 'Every week', tuEmpty: 'No turns yet. Add the one you actually argue about.', tuStarter: 'Start with five common ones', tuStarted: 'Five turns added \uD83D\uDD01', tuSkip: 'Skip', tuSkipped: 'The turn moved on', tuNeedWho: 'Pick at least one person.', tuNeedName: 'Write what the turn is called.', tuDelQ: 'Delete this turn?', tuHomeCard: 'Up now', tuS1: 'The dishwasher', tuS2: 'The dog walk', tuS3: 'The bin', tuS4: 'Setting the table', tuS5: 'Watering the plants',
      seTitle: 'The bag check', seSub: 'What goes in the bag for tomorrow?', seBag: 'bag', seAllIn: 'Everything is in the bag', seClosed: 'The bag is closed \u2013 ready for tomorrow', seLeft: 'left', seOf: 'of', seNothing: 'Nothing extra in the bag tomorrow.', seNobody: 'Add the family under Settings and the bags will show up here.', seEmpty: 'No regular items yet. Add what has to come along on the different days.', seStarter: 'Start with a normal school week', seStarted: 'The week plan is in', seNew: 'Add something to the week plan', seWhat: 'What comes along? E.g. Gym kit', seAdd: 'Add it', seWhen: 'When does it come along?', seEveryDay: 'Every day', seOnDay: 'A fixed weekday', seOnWx: 'When the weather calls for it', seOnWord: 'When the calendar says so', seWordPh: 'The word in the calendar, e.g. swimming', seWho: 'Whose bag?', seAllKids: 'All the kids', seRules: 'The week plan for the bag', seWxRain: 'Rain', seWxCold: 'Cold', seWxSnow: 'Snow', seWhyRain: 'rain is coming', seWhyCold: 'it will be cold', seWhySnow: 'snow is coming', seWhyCal: 'it is in the calendar', seWhyDay: 'it is', seWhyAlways: 'every day', seWxWait: 'Tomorrow\u2019s forecast has not arrived yet, so the weather items are left out.', seNeedWhat: 'Write what has to come along.', seNeedWord: 'Write the word the calendar should contain.', seDelQ: 'Take this out of the week plan?', seHomeCard: 'The bag check', seTomorrowIs: 'Tomorrow is', seI1: 'Gym kit', seI2: 'Swimming kit', seI3: 'Packed lunch', seI4: 'Water bottle', seI5: 'Rain trousers and boots', seI6: 'Hat and mittens', seD0: 'Sunday', seD1: 'Monday', seD2: 'Tuesday', seD3: 'Wednesday', seD4: 'Thursday', seD5: 'Friday', seD6: 'Saturday',
      badCode: 'No family found with that code', joinAs: 'Join as {name}', shopDone: 'Checked off 🛒', todoDone: 'Well done! ✅', hug: 'Hug', love: 'Love you', wave: 'Wave', laugh: 'Haha', hugSent: 'Sent to the family 💌', cam: 'Camera', map: 'Map', locAllow: 'May share location on the map (parent approved)', err: 'Something went wrong. Please try again.', mcCall: 'Call', mcFocus: 'Focus', mcGames: 'Games', mcArchive: 'Sounds', secTitle: 'Security', secRls: 'Only your family can see the data. The database is locked with Row-Level Security.', secAnon: 'No email or password is stored. Each device signs in anonymously.', secTrack: 'No tracking and no ads.', secMem: 'connected family members', offline: 'No connection – retrying …', copied: 'Copied ✅', share: 'Share link'
    }
  };
  var LANGS = [['no', 'Norsk'], ['mk', 'Македонски'], ['en', 'English']];
  var DAYS = { no: ['søndag', 'mandag', 'tirsdag', 'onsdag', 'torsdag', 'fredag', 'lørdag'], mk: ['недела', 'понеделник', 'вторник', 'среда', 'четврток', 'петок', 'сабота'], en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
  var MONTHS = { no: ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'], mk: ['јануари', 'февруари', 'март', 'април', 'мај', 'јуни', 'јули', 'август', 'септември', 'октомври', 'ноември', 'декември'], en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
  var AVATARS = ['👨', '👩', '🧔', '👱‍♀️', '👧', '👦', '🧒', '👶', '👵', '👴', '🏠', '🐶', '🦁', '🐼', '🦊', '🐱', '🦄', '🐸', '🐯', '🐻', '⚽️', '🌸'];
  var COLORS = ['#ffd9c9', '#cfe3ff', '#d6f3df', '#ffeab3', '#ead7ff', '#ffd1e3', '#c9f1f1', '#e7e7e7'];
  var STICKERS = ['❤️', '👍', '😂', '😘', '🎉', '😮', '😢', '🐶', '⚽️', '🌞', '🍕', '🙏'];

  // ------------------------------------------------------------------ Lagring på enheten
  function ls(k, v) {
    try {
      if (arguments.length === 1) { var r = localStorage.getItem('fh_' + k); return r === null ? null : JSON.parse(r); }
      if (v === null) localStorage.removeItem('fh_' + k); else localStorage.setItem('fh_' + k, JSON.stringify(v));
    } catch (e) { return null; }
  }
  function deviceLang() {
    var l = (navigator.language || 'en').toLowerCase();
    if (/^(nb|nn|no)/.test(l)) return 'no';
    if (/^mk/.test(l)) return 'mk';
    return 'en';
  }

  // ------------------------------------------------------------------ Tilstand
  var S = {
    lang: ls('lang') || deviceLang(), sess: ls('sess'), family: null, me: null,
    members: [], messages: [], items: [], events: [], goals: [], log: [], picks: [], votes: [], lamp: null, meals: [], spin: null, wheelRot: 0, chall: null, shots: [], geo: ls('geo') || null, tipFilter: '', tipSkip: 0, skyPlace: ls('skyPlace') || 'here', skySkip: 0, skySeen: false, skyCompass: false, skyC: null, albums: [], albumPics: [], album: null, alEmo: 0, albumBusy: 0, finds: [], huntNew: '', skyWant: '', plan: null, ticks: [], tickBusy: false, moCheer: '', chores: [], choreLog: [], choreBusy: false, places: null, placeFor: '', placeBusy: false, placeErr: false,
    tab: ls('tab') || 'home', listTab: 'shop', online: true, view: null, onb: { mode: 'start' },
    speaker: ls('speaker'), lastSeen: ls('lastSeen') || '', imgCache: {}, busy: false
  };
  function t(k) { var d = D[S.lang] || D.en; return d[k] || D.no[k] || k; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  // Fornavn: første ord før mellomrom eller skråstrek, så hilsen og avatarer ikke kutter «Aleksander Ilievski».
  function firstName(n) {
    var s = String(n == null ? '' : n).replace(/^\s+|\s+$/g, ''), i, c;
    for (i = 0; i < s.length; i++) {
      c = s.charAt(i);
      if (c === ' ' || c === '/') return s.slice(0, i) || s;
    }
    return s;
  }
  function $(id) { return document.getElementById(id); }
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function parseDay(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function dateLong(d) {
    var l = DAYS[S.lang] ? S.lang : 'en';
    var s = l === 'en' ? DAYS.en[d.getDay()] + ' ' + MONTHS.en[d.getMonth()] + ' ' + d.getDate() : DAYS[l][d.getDay()] + ' ' + d.getDate() + '. ' + MONTHS[l][d.getMonth()];
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function toast(msg) {
    var el = $('toast'); el.textContent = msg; el.className = 'toast';
    clearTimeout(toast.h); toast.h = setTimeout(function () { el.className = 'toast hide'; }, 2600);
  }
  function burst(emoji, n, label) {
    var mc = document.getElementById('mascot'); if (mc) { mc.setAttribute('class', 'mascot'); setTimeout(function () { mc.setAttribute('class', 'mascot happy'); }, 20); }
    n = Math.min(n || 10, 14);
    for (var i = 0; i < n; i++) (function (i) {
      setTimeout(function () {
        var el = document.createElement('span'); el.className = 'fly'; el.textContent = emoji;
        el.style.left = (5 + Math.random() * 85) + '%'; el.style.fontSize = (34 + Math.random() * 34) + 'px';
        el.style.webkitAnimationDuration = el.style.animationDuration = (2.2 + Math.random() * 1.6) + 's';
        document.body.appendChild(el); setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 4200);
      }, i * 120);
    })(i);
    if (label) toast(label);
  }
  function memberById(id) { for (var i = 0; i < S.members.length; i++) if (S.members[i].id === id) return S.members[i]; return null; }
  function isAdult() { return !!S.me && (S.me.role === 'adult' || S.me.role === 'grand'); }
  function kids() { return S.members.filter(function (m) { return m.role === 'kid'; }); }
  function starsFor(id) { var n = 0; S.log.forEach(function (x) { if (x.kid_id === id) n += x.delta; }); return n; }
  function av(m, cls) { m = m || {}; return '<span class="av ' + (cls || '') + '" style="background:' + esc(m.color || '#eee') + '">' + esc(m.avatar || '🙂') + (m.photo ? pimg(m.photo, 'avp') : '') + '</span>'; }
  function pimg(path, cls) { var u = S.imgCache[path]; return '<img class="' + cls + '" data-path="' + esc(path) + '" alt=""' + (u ? ' src="' + esc(u) + '"' : '') + '>'; }

  // ------------------------------------------------------------------ Server (Supabase REST)
  function req(method, path, body, extra) {
    var h = { apikey: KEY, 'Content-Type': 'application/json' };
    if (S.sess && S.sess.access_token) h.Authorization = 'Bearer ' + S.sess.access_token;
    if (extra) for (var k in extra) h[k] = extra[k];
    return fetch(URL0 + path, { method: method, headers: h, body: body === undefined ? undefined : (typeof body === 'string' || (window.Blob && body instanceof Blob) ? body : JSON.stringify(body)) })
      .then(function (r) {
        S.online = true;
        return r.text().then(function (txt) {
          var data = null; try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
          if (!r.ok) { var err = new Error((data && (data.message || data.msg || data.error_description || data.error)) || ('HTTP ' + r.status)); err.status = r.status; throw err; }
          return data;
        });
      }, function (e) { S.online = false; throw e; });
  }
  // Fornyer innloggingen automatisk når den er i ferd med å gå ut
  function api(method, path, body, extra) {
    return ensureSession().then(function () { return req(method, path, body, extra); }).catch(function (e) {
      if (e.status === 401 && S.sess && S.sess.refresh_token) return refresh().then(function () { return req(method, path, body, extra); });
      throw e;
    });
  }
  function saveSess(d) {
    S.sess = { access_token: d.access_token, refresh_token: d.refresh_token, expires_at: d.expires_at || (Math.floor(Date.now() / 1000) + (d.expires_in || 3600)), uid: (d.user && d.user.id) || (S.sess && S.sess.uid) };
    ls('sess', S.sess);
    // Sanntidskanalene (cam: og call:) maa faa det nye tokenet, ellers mister en iPad
    // som staar paa i timevis gyldig token og innkommende anrop feiler stille (G1).
    if (window.FHX && FHX.onToken && S.sess.access_token) FHX.onToken(S.sess.access_token);
  }
  function refresh() {
    return req('POST', '/auth/v1/token?grant_type=refresh_token', { refresh_token: S.sess.refresh_token }).then(saveSess);
  }
  function ensureSession() {
    if (S.embed) {
      if (S.sess.expires_at - 60 > Date.now() / 1000) return Promise.resolve();
      // Be iPhone-appen om en fersk innlogging
      if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage('token');
      return new Promise(function (ok) { setTimeout(ok, 1500); });
    }
    if (S.sess && S.sess.access_token) {
      if (S.sess.expires_at - 120 > Date.now() / 1000) return Promise.resolve();
      return refresh().catch(function (e) { if (e.status >= 400 && e.status < 500) { S.sess = null; ls('sess', null); return ensureSession(); } throw e; });
    }
    // Ny enhet: logg inn anonymt (ingen e-post eller passord)
    return req('POST', '/auth/v1/signup', { data: { client: 'web' } }).then(saveSess);
  }
  function rest(table, q) { return api('GET', '/rest/v1/' + table + '?' + q); }
  function insert(table, row) { return api('POST', '/rest/v1/' + table, row, { Prefer: 'return=representation' }).then(function (r) { return r && r[0]; }); }
  function patch(table, q, row) { return api('PATCH', '/rest/v1/' + table + '?' + q, row, { Prefer: 'return=representation' }); }
  function remove(table, q) { return api('DELETE', '/rest/v1/' + table + '?' + q); }
  function rpc(fn, args) { return api('POST', '/rest/v1/rpc/' + fn, args || {}); }

  // ------------------------------------------------------------------ Hente data
  function applyMembers(rows) {
    S.members = rows || [];
    S.me = null; S.members.forEach(function (m) { if (m.user_id === S.sess.uid) S.me = m; });
    if (!S.me) { S.family = null; ls('fid', null); }
  }
  function loadMembers() {
    var fid = S.family.id;
    return rest('members', 'family_id=eq.' + fid + '&select=*&order=created_at').then(applyMembers);
  }
  function homeSpotId(peek) {
    var id = null;
    ((peek && peek.open) || []).forEach(function (p) { if (!id && p.role === 'home') id = p.id; });
    return id;
  }
  function joinAsHome(code, peek) {
    var hid = homeSpotId(peek);
    if (hid) return rpc('join_family', { p_code: code, p_member_id: hid, p_me: null });
    return rpc('join_family', { p_code: code, p_member_id: null, p_me: { name: t('homeR'), role: 'home', avatar: '🏠', lang: S.lang, color: '#d6f3df' } });
  }
  function loadAll() {
    var fid = S.family.id;
    var y = new Date(); y.setDate(y.getDate() - 1);
    return Promise.all([
      rest('families', 'id=eq.' + fid + '&select=*'),
      rest('members', 'family_id=eq.' + fid + '&select=*&order=created_at'),
      rest('items', 'family_id=eq.' + fid + '&select=*&order=created_at.desc'),
      rest('events', 'family_id=eq.' + fid + '&day=gte.' + ymd(y) + '&select=*&order=day,at_time'),
      rest('star_goals', 'family_id=eq.' + fid + '&select=*'),
      rest('star_log', 'family_id=eq.' + fid + '&select=*&order=created_at.desc&limit=5000'),
      rest('messages', 'family_id=eq.' + fid + '&kind=eq.image&select=*&order=created_at.desc&limit=40').catch(function () { return []; }),
      rest('reactions', 'family_id=eq.' + fid + '&select=*&order=created_at.desc&limit=600').catch(function () { return []; }),
      rest('tv_picks', 'family_id=eq.' + fid + '&day=gte.' + ymd(y) + '&select=*&order=created_at').catch(function () { return []; }),
      rest('tv_votes', 'family_id=eq.' + fid + '&day=gte.' + ymd(y) + '&select=*').catch(function () { return []; }),
      rest('lamp', 'family_id=eq.' + fid + '&select=*').catch(function () { return []; }),
      rest('dinners', 'family_id=eq.' + fid + '&select=*&order=created_at').catch(function () { return null; }),
      rest('dinner_spins', 'family_id=eq.' + fid + '&day=eq.' + ymd(new Date()) + '&select=*').catch(function () { return null; }),
      rest('challenges', 'family_id=eq.' + fid + '&day=eq.' + ymd(new Date()) + '&select=*').catch(function () { return null; }),
      rest('challenge_shots', 'family_id=eq.' + fid + '&day=eq.' + ymd(new Date()) + '&select=*&order=created_at').catch(function () { return null; }),
      rest('albums', 'family_id=eq.' + fid + '&select=*&order=created_at.desc').catch(function () { return null; }),
      rest('album_photos', 'family_id=eq.' + fid + '&select=*&order=created_at.desc&limit=600').catch(function () { return null; }),
      rest('sky_finds', 'family_id=eq.' + fid + '&select=*&order=found_on.desc').catch(function () { return null; }),
      rest('routine_plan', 'family_id=eq.' + fid + '&select=*').catch(function () { return null; }),
      rest('routine_ticks', 'family_id=eq.' + fid + '&day=eq.' + ymd(new Date()) + '&select=*').catch(function () { return null; }),
      rest('chores', 'family_id=eq.' + fid + '&select=*&order=sort,created_at').catch(function () { return null; }),
      rest('chore_log', 'family_id=eq.' + fid + '&select=*&order=created_at.desc&limit=300').catch(function () { return null; }),
      rest('bag_rules', 'family_id=eq.' + fid + '&select=*&order=sort,created_at').catch(function () { return null; }),
      rest('bag_packed', 'family_id=eq.' + fid + '&day=gte.' + ymd(new Date()) + '&select=*').catch(function () { return null; })
    ]).then(function (r) {
      if (r[0] && r[0][0]) S.family = r[0][0];
      applyMembers(r[1]); S.items = r[2] || []; S.events = r[3] || []; S.goals = r[4] || []; S.log = r[5] || []; S.pics = r[6] || []; if (!S.liking) S.likes = r[7] || []; if (!S.voting) { S.picks = r[8] || []; S.votes = r[9] || []; } if (!S.lamping) S.lamp = (r[10] && r[10][0]) || S.lamp; if (r[11]) S.meals = r[11]; if (r[12]) dnSeen(r[12][0] || null);
      if (r[13]) S.chall = r[13][0] || null; if (r[14]) S.shots = r[14];
      if (r[15]) S.albums = r[15]; if (r[16] && !S.albumBusy) S.albumPics = r[16];
      if (r[17]) S.finds = r[17];
      if (r[18] && !S.planBusy) S.plan = r[18][0] || S.plan;
      if (r[19] && !S.tickBusy) S.ticks = r[19];
      if (r[20] && !S.choreBusy) S.chores = r[20];
      if (r[21] && !S.choreBusy) S.choreLog = r[21];
      if (r[22] && !S.bagBusy) S.bagRules = r[22];
      if (r[23] && !S.bagBusy) S.bagPacked = r[23];
    });
  }
  function loadMessages(onlyNew) {
    var fid = S.family.id;
    var last = S.messages.length ? S.messages[S.messages.length - 1].created_at : null;
    var q = 'family_id=eq.' + fid + '&select=*&order=created_at.desc&limit=' + (onlyNew && last ? 100 : 150);
    if (onlyNew && last) q += '&created_at=gt.' + encodeURIComponent(last);
    return rest('messages', q).then(function (rows) {
      rows = (rows || []).reverse();
      if (!onlyNew) S.messages = rows;
      else rows.forEach(function (m) { if (!S.messages.some(function (x) { return x.id === m.id; })) S.messages.push(m); });
      return rows.length;
    });
  }

  // Henter nytt jevnlig: meldinger ofte, resten litt sjeldnere
  var tick = 0, pollTimer = null;
  function poll() {
    clearTimeout(pollTimer);
    if (!S.family) return;
    var fast = !document.hidden;
    tick++;
    var jobs = [loadMessages(true), loadMembers()];
    if (tick % 3 === 0) {
      jobs.push(loadAll());
      if (fast && !S.embed && S.tab === 'home') jobs.push(loadPresence());
    }
    Promise.all(jobs).then(function (r) {
      if (!S.family) { render(); return; }
      if (r[0] > 0) {
        var last = S.messages[S.messages.length - 1];
        if (last && last.kind === 'sticker' && last.sender_id !== S.me.id && Date.now() - new Date(last.created_at).getTime() < 60000) {
          var who = memberById(last.sender_id); burst(last.body, 10, (who ? who.name + ' ' : '') + last.body);
        }
      }
      if (r[0] > 0 || r.length > 1) softRender(r[0] > 0);
    }).catch(function () { softRender(false); }).then(function () {
      pollTimer = setTimeout(poll, fast ? 3500 : 15000);
    });
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { tick = 2; poll(); } });

  // ------------------------------------------------------------------ Oppstart
  function jwtSub(at) { try { return JSON.parse(atob(at.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).sub; } catch (e) { return null; } }
  window.__setToken = function (at) {
    if (!S.embed || !at) return;
    S.sess = { access_token: at, refresh_token: null, expires_at: Math.floor(Date.now() / 1000) + 3000, uid: jwtSub(at) };
    if (window.FHX && FHX.onToken) FHX.onToken(at);
  };
  function boot() {
    var em = /#embed=(cam|map|home|dinner|chall|tips|sky|album|cal|tv|lamp|stars|focus|call|games|sleep)&at=([^&]+)&fid=([0-9a-f-]+)(?:&lang=(\w+))?(?:&tema=(day|night))?/.exec(location.hash);
    if (em) {
      S.embed = em[1]; window.__setToken(decodeURIComponent(em[2]));
      if (em[4]) S.lang = em[4];
      S.theme = em[5] || null; setTheme();
      document.documentElement.className += ' embed';
      if (em[1] === 'stars') S.tab = 'stars';
      else if (em[1] === 'home' || em[1] === 'cam' || em[1] === 'map' || em[1] === 'focus' || em[1] === 'call' || em[1] === 'games' || em[1] === 'sleep') S.tab = em[1];
      else { S.tab = 'lists'; S.listTab = em[1]; }
      openFamily(em[3]).catch(function (e) { $('app').innerHTML = '<div class="wrap"><div class="card">' + esc(t('err')) + ' ' + esc(e.message) + '</div></div>'; });
      return;
    }
    var m = /[?&#](?:kode|code|join)=([A-Za-z0-9]{6,12})/.exec(location.href);
    var som = /[?&]som=([0-9a-f-]{36})/.exec(location.href);
    if (m) { S.onb = { mode: 'join', code: m[1].toUpperCase(), som: som ? som[1] : '' }; }
    var app1 = /[?&]app=1/.test(location.search);
    ensureSession().then(function () {
      return rest('members', 'user_id=eq.' + S.sess.uid + '&select=family_id');
    }).then(function (mine) {
      var saved = ls('fid'); var fid = null;
      (mine || []).forEach(function (x) { if (x.family_id === saved) fid = saved; });
      if (!fid && mine && mine[0]) fid = mine[0].family_id;
      // Åpnet fra det nye ikonet på hjemme-iPaden: bli med i familien av seg selv
      if (!fid && app1 && navigator.standalone && S.onb.code) return rpc('peek_invite', { p_code: S.onb.code }).then(function (r) { return joinAsHome(S.onb.code, r); }).then(openFamily);
      if (fid && app1 && !navigator.standalone) { S.tab = 'home'; return openFamily(fid).then(fullSheet); }
      if (!fid) { S.family = null; render(); if (S.onb.code) findFamily(S.onb.code); return; }
      return openFamily(fid);
    }).catch(function (e) {
      $('app').innerHTML = '<div class="wrap"><div class="card"><h2>' + esc(t('offline')) + '</h2><p class="mute">' + esc(e.message) + '</p><button class="pri big" onclick="location.reload()">↻</button></div></div>';
    });
  }
  function openFamily(fid) {
    S.family = { id: fid }; if (!S.embed) ls('fid', fid);
    return Promise.all([loadAll(), loadMessages(false), S.embed || S.tab !== 'home' ? null : loadPresence()]).then(function () {
      if (S.me && S.me.lang && !ls('lang')) S.lang = S.me.lang;
      render(); poll();
    });
  }

  // ------------------------------------------------------------------ Tegning
  function render() {
    setTheme();
    document.documentElement.lang = S.lang === 'mk' ? 'mk' : S.lang === 'en' ? 'en' : 'no';
    if (!S.family || !S.me) {
      if (window.FHX && FHX.leaveCameraChannel) FHX.leaveCameraChannel();
      $('app').innerHTML = onboarding(); bindOnb(); return;
    }
    var X = window.FHX || {};
    var body = S.tab === 'chat' ? chat() : S.tab === 'lists' ? (S.listTab === 'cal' ? listSeg() + calendar() : S.listTab === 'tv' ? listSeg() + tonight() : S.listTab === 'dinner' ? listSeg() + dinner() : S.listTab === 'chall' ? listSeg() + challenge() : S.listTab === 'morn' ? listSeg() + morning() : S.listTab === 'kveld' ? listSeg() + evening() : S.listTab === 'tur' ? listSeg() + chores() : S.listTab === 'tips' ? tips() : S.listTab === 'sky' ? skyView() : S.listTab === 'album' ? (S.album ? albumView(S.album) : albumList()) : S.listTab === 'lamp' ? listSeg() + lampView() : lists()) : S.tab === 'stars' ? listSeg() + stars() : S.tab === 'set' ? settings() : (S.tab === 'cam' && X.cam) ? X.cam() : (S.tab === 'map' && X.map) ? X.map() : (S.tab === 'focus' && X.focus) ? X.focus() : (S.tab === 'call' && X.call) ? X.call() : (S.tab === 'games' && X.games) ? X.games() : (S.tab === 'sleep' && X.sleep) ? X.sleep() : home();
    var theater = window.FHX && FHX.theater && FHX.theater();
    var layout = S.embed || theater ? '' : ' withnav' + (S.tab === 'home' ? ' dashboard' : S.tab === 'map' ? ' atlas' : '');
    $('app').innerHTML = '<div class="wrap' + layout + (theater ? ' theaterwrap' : '') + '" id="main">' + (S.online ? '' : '<div class="offline">' + esc(t('offline')) + '</div>') + body + '</div>' + (S.embed || theater ? '' : tabs());
    lastHome = S.tab === 'home' ? bare(body) : ''; loadImages();
    if (S.tab === 'home') Array.prototype.forEach.call(document.querySelectorAll('[data-star]'), function (e) { starDone[e.getAttribute('data-star')] = 1; });
    if (S.tab === 'chat') scrollChat(true);
    if (window.FHX && FHX.after) FHX.after(S.tab);
    lampOverlay();
    if (S.tab === 'lists' && S.listTab === 'dinner') dnAfter();
    if (S.tab === 'lists' && S.listTab === 'chall') chAfter();
    if (S.tab === 'lists' && S.listTab === 'tips') tipGeo();
    if (S.tab === 'lists' && S.listTab === 'sky') skyAfter();
    if (S.tab === 'home' || (S.tab === 'lists' && S.listTab === 'kveld')) loadWx();
  }
  // Tegner på nytt uten å ødelegge det man skriver
  var lastHome = '';
  function refreshTabs() {
    var nav = document.querySelector('.tabs');
    if (!nav) return;
    var dot = nav.querySelector('.dot'), unread = hasUnread();
    if (dot && !unread) dot.parentNode.removeChild(dot);
    if (!dot && unread) nav.querySelector('[data-tab="chat"] b').insertAdjacentHTML('beforeend', '<span class="dot"></span>');
  }
  function softRender(newMsg) {
    setTheme();
    var a = document.activeElement;
    var typing = a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT');
    if (typing && S.tab !== 'chat') return;
    if (S.spinning && !S.dnPending) return;
    lampOverlay();
    if (S.tab === 'cam' || S.tab === 'map') { if (window.FHX && FHX.soft) FHX.soft(S.tab); refreshTabs(); return; }
    if (S.tab === 'chat') {
      var box = $('msgs'); if (!box) { render(); return; }
      var nearBottom = window.innerHeight + window.pageYOffset >= document.body.scrollHeight - 160;
      box.innerHTML = msgList(); loadImages();
      refreshTabs();
      if (newMsg && nearBottom) scrollChat(false);
      return;
    }
    // Ikke tegn hjemskjermen på nytt når ingenting er endret (ellers blinker bildene)
    if (S.tab === 'home' && S.online && S.me && lastHome === bare(home())) { refreshTabs(); return; }
    render();
  }
  function isNight() { var h = new Date().getHours(); return h >= 19 || h < 7; }
  function dayPart() { var h = new Date().getHours(); if (h < 5 || h >= 22) return 'night'; if (h < 10) return 'morning'; if (h < 18) return 'day'; return 'evening'; }
  // Nettstasjonen har midnattsbakgrunn. Innebygde visninger følger fortsatt iPhone.
  function setTheme() {
    var n = !S.embed || (S.theme ? S.theme === 'night' : isNight());
    var th = /\btheater\b/.test(document.documentElement.className);
    var c = document.documentElement.className.replace(/ ?\bnight\b/g, '').replace(/ ?\bpart-\w+\b/g, '').replace(/ ?\btheater\b/g, '');
    document.documentElement.className = (n ? c + ' night' : c) + ' part-' + dayPart() + (th ? ' theater' : '');
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.content = !S.embed ? '#070914' : n ? '#0B0F1A' : '#F5F7FB';
  }
  function hasUnread() {
    var last = S.messages[S.messages.length - 1];
    return S.tab !== 'chat' && last && last.created_at > S.lastSeen && last.sender_id !== S.me.id;
  }
  function tabs() {
    var unread = hasUnread();
    var T = [['home'], ['chat'], ['cam'], ['map'], ['lists'], ['call', 'phone', 'mcCall'], ['focus', 'rocket', 'mcFocus'],
      ['games', 'game', 'mcGames'], ['sleep', 'mic', 'mcArchive'], ['set']];
    return '<nav class="tabs"><div class="brand">' + MARK + esc(t('brand')) + '</div>' + T.map(function (x, i) {
      var on = S.tab === x[0] || (x[0] === 'lists' && S.tab === 'stars');
      return '<button data-tab="' + x[0] + '" class="' + (i >= 5 ? 'railonly ' : '') + (on ? 'on' : '') + '"' + (on ? ' aria-current="page"' : '') + '><b>' + ICON[x[1] || x[0]] + (x[0] === 'chat' && unread ? '<span class="dot"></span>' : '') + '</b>' + esc(t(x[2] || x[0])) + '</button>';
    }).join('') + '</nav>';
  }

  // I iPhone-appen: resten av skjermene er appens egne
  function goNative(to) { if (!S.embed || !window.ReactNativeWebView) return false; window.ReactNativeWebView.postMessage('go:' + to); return true; }
  // ---------- Fullskjerm
  var IOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && 'ontouchend' in document);
  var APPMODE = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  function fsOn() { return !!(document.fullscreenElement || document.webkitFullscreenElement); }
  function fsCan() { return !S.embed && !APPMODE && !!(document.fullscreenEnabled || document.webkitFullscreenEnabled); }
  function fsGo() {
    if (!fsCan() || fsOn()) return;
    var d = document.documentElement, f = d.requestFullscreen || d.webkitRequestFullscreen;
    try { var p = f.call(d); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  function fullSheet() {
    sheet('<div class="shead"><b class="grow">' + esc(t('fullT')) + '</b><button class="x" data-act="closesheet" aria-label="' + esc(t('close')) + '">✕</button></div><ol class="steps"><li>' + esc(t('full1')) + '</li><li>' + esc(t('full2')) + '</li><li>' + esc(t('full3')) + '</li></ol><p class="mute">' + esc(t('fullCam')) + '</p>', 'compose');
  }
  // På iPad/iPhone tilbys knappen på hjemme-iPaden (ikonet får egen innlogging). Ellers: rett i fullskjerm.
  function fullBtn() { return APPMODE || S.embed || (IOS ? S.me.role !== 'home' : !fsCan()) ? '' : '<button class="gear" data-act="full" aria-label="' + esc(t('full')) + '">' + ICON.full + '</button>'; }
  // ---------- Hjem: familiens egen bildestrøm
  function ago(iso) {
    var d = new Date(iso), s = (Date.now() - d.getTime()) / 1000;
    if (s < 90) return t('now');
    if (s < 3600) return Math.round(s / 60) + ' min';
    if (ymd(d) === ymd(new Date())) return Math.round(s / 3600) + (S.lang === 'mk' ? ' ч' : S.lang === 'en' ? ' h' : ' t');
    var y = new Date(); y.setDate(y.getDate() - 1);
    if (ymd(d) === ymd(y)) return t('yest');
    return dateLong(d).replace(/^\S+ /, '');
  }
  // Det personen har delt siste døgn
  function fresh(m) {
    var from = Date.now() - 864e5;
    return S.messages.filter(function (x) { return x.sender_id === m.id && new Date(x.created_at).getTime() > from; });
  }
  function unseen(m) { var f = fresh(m), s = (ls('seenBy') || {})[m.id] || ''; return m.id !== S.me.id && f.length > 0 && f[f.length - 1].created_at > s; }
  function firstUnseen(id) { var L = fresh(memberById(id)).slice(-12), s = (ls('seenBy') || {})[id] || ''; for (var i = 0; i < L.length; i++) if (L[i].created_at > s) return i; return 0; }
  // Saturn-ringen: ansiktet er planeten. Bakre halvdel ligger bak, fremre foran.
  function ring(front) {
    var f = front ? 0 : 1;
    return '<svg class="ring ' + (front ? 'rf' : 'rb') + '" viewBox="0 0 120 120" aria-hidden="true"><g transform="rotate(-17 60 74)" fill="none" stroke-linecap="round">' +
      '<path d="M4 74 A56 15 0 0 ' + f + ' 116 74" style="stroke:var(--gold)" stroke-width="5"/>' +
      '<path d="M13 74 A47 10 0 0 ' + f + ' 107 74" style="stroke:var(--ring2)" stroke-width="3"/></g></svg>';
  }
  // Lite merke: planeten med ring
  var MARK = '<svg class="planetmark" viewBox="0 0 48 48" aria-hidden="true" fill="none"><g transform="rotate(-18 24 24)"><path d="M3 24 A21 6.5 0 0 1 45 24" style="stroke:var(--gold)" stroke-width="2.6" stroke-linecap="round"/><circle cx="24" cy="24" r="12" style="fill:var(--acc)"/><path d="M3 24 A21 6.5 0 0 0 45 24" style="stroke:var(--gold)" stroke-width="2.6" stroke-linecap="round"/></g></svg>';
  function face(m, here) {
    var n = unseen(m);
    // Mangler personen bilde, ligger det et lite kamera i hjørnet som åpner bildevelgeren
    var add = !m.photo && (m.id === S.me.id || isAdult())
      ? '<label class="addface" title="' + esc(t('alAddFace')) + '">' + ICON.photo + '<input type="file" accept="image/*" class="hide facepic" data-id="' + m.id + '"></label>' : '';
    return '<div class="facewrap' + (here ? ' athome' : '') + '"><button class="face' + (n ? ' new' : '') + (m.role === 'home' ? ' home' : '') + '" data-act="person" data-id="' + m.id + '"><span class="planet">' + (n ? ring(false) : '') + av(m, 'xl') + (n ? ring(true) : '') + (m.role === 'home' ? '<i class="homedot" aria-hidden="true"></i>' : '') + '</span><span class="fname">' + esc(firstName(m.name)) + (here ? '<span class="srhome"> · ' + esc(t('homeHere')) + '</span>' : '') + '</span></button>' + add + '</div>';
  }
  function likesFor(id) { return (S.likes || []).filter(function (l) { return l.message_id === id; }); }
  function likeRow(id) {
    var L = likesFor(id), me = speaker().id, mine = L.some(function (l) { return l.member_id === me; });
    var who = L.map(function (l) { var m = memberById(l.member_id); return m ? m.name : ''; }).filter(Boolean);
    return '<div class="acts" id="acts-' + id + '"><button class="heart' + (mine ? ' on' : '') + '" data-act="like" data-id="' + id + '" aria-label="❤️">' + ICON.heart + '</button><button class="rep" data-act="reply" data-id="' + id + '" aria-label="' + esc(t('reply')) + '">' + ICON.chat + '</button>' +
      '<span class="who2">' + (who.length ? esc(who.length > 2 ? who.slice(0, 2).join(', ') + ' +' + (who.length - 2) : who.join(' & ')) + ' ' + esc(t('likes')) : '') + '</span></div>';
  }
  function phead(m, when, extra) { return '<div class="phead">' + av(m, 'm') + '<div class="grow"><b>' + esc(m.name) + '</b><span>' + esc(extra || '') + (extra && when ? ' · ' : '') + esc(when) + '</span></div></div>'; }
  var NOBODY = { name: '?', avatar: '🙂', color: '#bfa8ff' };
  function postPic(m) {
    var s = memberById(m.sender_id) || NOBODY;
    return '<article class="post">' + phead(s, ago(m.created_at)) + '<div class="pic" data-act="pic" data-id="' + m.id + '" data-path0="' + esc(m.image_path) + '">' + pimg(m.image_path, 'pimg') + '</div>' + likeRow(m.id) + (m.body ? '<p class="cap"><b>' + esc(s.name) + '</b> ' + esc(m.body) + '</p>' : '') + '</article>';
  }
  function postText(m) {
    var s = memberById(m.sender_id) || NOBODY, n = m.body.length;
    return '<article class="post">' + phead(s, ago(m.created_at)) + '<div class="say ' + (n < 28 ? 's1' : n < 90 ? 's2' : 's3') + '" style="background:' + esc(s.color) + '"><p>' + esc(m.body.slice(0, 260)) + '</p></div>' + likeRow(m.id) + '</article>';
  }
  var starDone = {};
  function postStar(x) {
    var k = memberById(x.kid_id); if (!k) return '';
    var st = x.delta > 5 ? '<i>+' + x.delta + '</i>' : ''; for (var i = 0; i < (x.delta > 5 ? 1 : x.delta); i++) st += '<i style="-webkit-animation-delay:' + (i * 0.12) + 's;animation-delay:' + (i * 0.12) + 's">★</i>';
    return '<article class="post">' + phead(k, ago(x.created_at), t('gotStars')) + '<div class="starpost' + (starDone[x.id] ? '' : ' land') + '" data-tab="stars" data-star="' + x.id + '"><div class="sts">' + st + '</div><p>' + esc(x.reason || t('good')) + '</p></div></article>';
  }
  // Aleksanders egne bilder: DWARF 3-teleskopet og DJI-dronen. Ett nytt hver dag.
  var PHOTOS = {
    day: [
      { f: 'hemsedal', t: 'Hemsedal', x: { no: 'Hyttene på fjellet, sett fra drona.', mk: 'Куќички на планина, од дрон.', en: 'Mountain cabins, seen from the drone.' } },
      { f: 'kloster', t: 'Ohrid', x: { no: 'Røde tak i skogen ved Ohrid, sett fra drona.', mk: 'Црвени покриви во шумата кај Охрид, од дрон.', en: 'Red roofs in the forest near Ohrid, seen from the drone.' } }],
    night: [
      { f: 'andromeda', t: 'Andromeda', x: { no: 'Lyset du ser her, startet reisen for omtrent 2,5 millioner år siden.', mk: 'Оваа светлина тргнала пред околу 2,5 милиони години.', en: 'This light set off about 2.5 million years ago.' } },
      { f: 'nordamerika', t: 'Nord-Amerika-tåken', x: { no: 'En sky av glødende gass i Svanen. Ser du kartet over Amerika?', mk: 'Облак од светлечки гас во Лебед. Ја гледаш ли Америка?', en: 'A cloud of glowing gas in Cygnus. Can you spot the continent?' } },
      { f: 'manen', t: 'Månen', x: { no: 'De mørke flekkene kalles hav, men de er størknet lava.', mk: 'Темните дамки се викаат мориња, но се стврдната лава.', en: 'The dark patches are called seas, but they are old lava.' } },
      { f: 'ohrid-natt', t: 'Ohrid', x: { no: 'Byen ved sjøen om natta, sett fra drona.', mk: 'Градот крај езерото ноќе, од дрон.', en: 'The town by the lake at night, from the drone.' } }]
  };
  function heroPhoto(night) { var L = PHOTOS[night ? 'night' : 'day']; var d = new Date(); var n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); return L[n % L.length]; }
  function postSky() {
    var p = heroPhoto(isNight());
    return '<article class="post"><div class="phead"><span class="av m sky" style="background-image:url(foto/' + p.f + '.jpg)"></span><div class="grow"><b>' + esc(p.t) + '</b><span>' + esc(t('skyDay')) + '</span></div></div><div class="pic" data-act="sky" data-f="' + p.f + '"><img class="pimg" alt="' + esc(p.t) + '" src="foto/' + p.f + '.jpg"></div><p class="cap">' + esc(p.x[S.lang] || p.x.no) + '</p></article>';
  }
  function feed() {
    var P = [], seen = {}, week = Date.now() - 7 * 864e5, texts = 0;
    (S.pics || []).concat(S.messages.filter(function (m) { return m.kind === 'image'; })).forEach(function (m) { if (!seen[m.id]) { seen[m.id] = 1; P.push({ at: m.created_at, h: postPic(m) }); } });
    // De siste ordene fra andre blir egne innlegg (resten hører hjemme i chatten)
    for (var i = S.messages.length - 1; i >= 0 && texts < 3; i--) {
      var m = S.messages[i];
      if (m.kind === 'text' && m.body && Date.now() - new Date(m.created_at).getTime() < 864e5) { texts++; P.push({ at: m.created_at, h: postText(m) }); }
    }
    S.log.filter(function (x) { return x.delta > 0 && new Date(x.created_at).getTime() > week; }).slice(0, 4).forEach(function (x) { P.push({ at: x.created_at, h: postStar(x) }); });
    P.sort(function (a, b) { return a.at < b.at ? 1 : -1; });
    var H = P.slice(0, 40).map(function (p) { return p.h; });
    if (!P.length) H.unshift('<div class="first"><h2>' + esc(t('firstT')) + '</h2><p>' + esc(t('firstS')) + '</p><label class="cta">' + esc(t('shareNew')) + '<input type="file" accept="image/*" class="hide postpic"></label></div>');
    H.splice(Math.min(2, H.length), 0, postSky());
    return H.join('');
  }
  var NEXTALL = false;
  function homePeople() {
    return S.members.map(function (m, i) { return { m: m, r: (unseen(m) ? 0 : (S.me && m.id === S.me.id) ? 200 : m.role === 'home' ? 50 : 100) + i }; });
  }
  // Bare hjemmepunktet lagres lokalt. Delte koordinater omregnes straks til tidsstempler.
  var presence = {}, presenceKey = '';
  function homeKey() { return 'homePoint_' + S.family.id; }
  function loadPresence() {
    var key = homeKey(), point = ls(key);
    if (!point) return Promise.resolve();
    return rest('locations', 'family_id=eq.' + S.family.id + '&select=member_id,lat,lng,acc,updated_at&updated_at=gte.' + encodeURIComponent(new Date(Date.now() - 300000).toISOString())).then(function (rows) {
      if (!S.family || key !== homeKey() || JSON.stringify(point) !== JSON.stringify(ls(key))) return;
      presenceKey = key; presence = {};
      (rows || []).forEach(function (l) {
        if (l.lat != null && l.lng != null && !(l.acc > 150) && distM(point.lat, point.lon, l.lat, l.lng) <= 150) presence[l.member_id] = Date.parse(l.updated_at);
      });
    }).catch(function () { presence = {}; });
  }
  function homeSetup() {
    var key = homeKey();
    sheet('<div class="shead"><b class="grow">' + esc(t('homeSetup')) + '</b><button class="x" data-act="closesheet" aria-label="' + esc(t('close')) + '">✕</button></div>' +
      '<p>' + esc(t('homeHint')) + '</p><button class="pri" data-act="homeSave">' + esc(t('homeSave')) + '</button>' +
      (ls(key) ? '<button class="ghost" data-act="homeClear">' + esc(t('homeClear')) + '</button>' : ''), 'compose');
  }
  function saveHome(button) {
    var key = homeKey();
    function fail() { button.disabled = false; toast(t('homeError')); }
    if (!navigator.geolocation) return fail();
    button.disabled = true;
    navigator.geolocation.getCurrentPosition(function (p) {
      if (!S.family || key !== homeKey() || !document.body.contains(button)) return;
      if (p.coords.accuracy > 150) return fail();
      ls(key, { lat: +p.coords.latitude.toFixed(4), lon: +p.coords.longitude.toFixed(4) });
      if (!ls(key)) return fail();
      presence = {}; closeSheet();
      loadPresence().then(function () { if (S.family && S.tab === 'home') softRender(false); });
    }, fail, { enableHighAccuracy: true, timeout: 12000 });
  }
  function familyHero(people, now) {
    var key = homeKey(), point = ls(key), count = 0;
    var faces = people.map(function (p) {
      var m = p.m, age = Date.now() - presence[m.id];
      var here = point && presenceKey === key && m.role !== 'home' && m.loc_allowed && m.loc_on && age >= 0 && age < 300000;
      if (here) count++;
      return face(m, here);
    }).join('');
    var status = !point ? t('homeSetup') : count ? t('homeHere') + ' · ' + count : t('homeUnknown');
    return '<section class="famrow glass"><div class="skyline">' + now + '<div class="sdate">' + esc(dateLong(new Date())) + '</div></div>' +
      '<div class="row household"><strong class="grow">' + esc(S.family.name || t('together')) + '</strong>' +
      '<button data-act="homeSetup">' + ICON.home + esc(status) + '</button></div><div class="faces">' + faces + '</div></section>';
  }
  function agenda(evs, today) {
    var f = window.FHX && FHX.nextFocus && FHX.nextFocus(), out = '';
    var time = clockTxt();
    var next = evs.filter(function (e) { return e.day !== today || !e.at_time || e.at_time.slice(0, 5) >= time; })[0];
    if (f) {
      out += '<section class="glass plan"><h2>' + ICON.rocket + esc(t('todayW')) + '</h2>';
      if (f.task) out += '<button data-act="gofocus"><small>' + esc(t('todo')) + '</small><b>' + esc(f.task.text) + '</b></button>';
      out += '<button data-act="goroutine" data-k="' + f.kind + '"><small>' + esc(f.label) + ' · ' + f.completed + '/' + f.total + '</small><b>' + esc(f.step) +
        '</b><span class="stepsbar"><i style="width:' + (100 * f.completed / f.total) + '%"></i></span></button></section>';
    }
    return out + '<button class="glass plan calendarpeek" data-act="gocal"><span>' + ICON.bell + esc(t('cal')) + '</span><small>' +
      esc(next ? (next.day === today ? t('todayW') : t('tomorrow')) + (next.at_time ? ' · ' + next.at_time.slice(0, 5) : '') : t('today')) +
      '</small><b>' + esc(next ? next.title : t('nothing')) + '</b></button>';
  }
  function home() {
    var wide = !S.embed && window.innerWidth >= 900;
    var today = ymd(new Date()); var tm = new Date(); tm.setDate(tm.getDate() + 1); var tomorrow = ymd(tm);
    var evs = S.events.filter(function (e) { return e.day === today || e.day === tomorrow; });
    var people = homePeople();
    people.sort(function (a, b) { return a.r - b.r; });
    var now = '<div class="now"><span class="clock" id="clock">' + clockTxt() + '</span><span class="wx" id="wx">' + wxHtml() + '</span></div>';
    var part = dayPart(), hi = t(part);
    var isHome = S.me.role === 'home';
    var greeting = esc(hi) + ', ' + esc(isHome ? (S.family.name || '') : firstName(S.me.name));
    var header = S.embed ? '<div class="grow fam">' + (isHome ? '' : esc(S.family.name || '')) + '</div>' : '<h1 class="grow">' + greeting + '</h1>';
    var out = '<header class="bar">' + header + fullBtn() + '<button class="gear settingslink" data-tab="set" aria-label="' + esc(t('set')) + '">' + ICON.set + '</button></header>';
    if (S.embed) {
      out += '<div class="hello part-' + part + '">' + MARK + '<div class="hgrow"><h1>' + greeting + '</h1><div class="sub"><span class="sdate">' + esc(dateLong(new Date())) + '</span>' + now + '</div></div></div>' + camPill() +
        '<div class="famrow"><div class="faces">' + people.map(function (p) { return face(p.m); }).join('') + '</div></div>';
    } else {
      var camera = window.FHX && FHX.cameraTile ? FHX.cameraTile() : '<button class="glass camtile" data-tab="cam">' + esc(t('cam')) + '</button>';
      out += camPill() + '<div class="bento">' + familyHero(people, now) + camera + '<div class="agenda">' + agenda(evs, today) + '</div>';
    }
    // Skriveboksen: det du skriver her, kommer opp hos alle
    var qwho = isHome ? '<label class="qwho"><select id="qwho" aria-label="' + esc(t('whoWrites')) + '">' + kids().concat([S.me]).map(function (m) { return '<option value="' + m.id + '"' + (speaker().id === m.id ? ' selected' : '') + '>' + esc(m.avatar + ' ' + m.name) + '</option>'; }).join('') + '</select></label>' : '';
    var quick = '<form class="quick" id="quick"><textarea id="qtxt" rows="1" maxlength="1000" placeholder="' + esc(t('quickPh')) + '"></textarea><div class="qrow"><label class="qpic">' + ICON.photo + esc(t('pic')) + '<input type="file" accept="image/*" class="hide postpic"></label>' + qwho + '<button class="qsend" type="submit" aria-label="' + esc(t('post')) + '">' + ICON.up + '</button></div></form>';
    var evHtml = !S.embed ? '' : evs.map(function (e) { var w = e.who_id ? memberById(e.who_id) : null; return '<button class="next" data-act="gocal">' + (w ? av(w, 's') : '<span class="av s nx">' + ICON.bell + '</span>') + '<span><b>' + esc(e.title) + '</b> ' + esc(e.day === today ? t('todayW') : t('tomorrow')) + (e.at_time ? ' ' + esc(e.at_time.slice(0, 5)) : '') + '</span></button>'; }).join('');
    var dm = S.spin && !S.spinning ? mealById(S.spin.dinner_id) : null;
    var tx = tipToday();
    var sx = skyHome();
    var ct = chTask(), cn = chCount(), cp = chPeople().length;
    var cards = {
      cal: evHtml,
      sky: sx || '',
      tips: tx ? '<button class="next tpnext" data-act="gotips"><span class="av s nx dnemo">' + esc(tx[0]) + '</span><span><b>' + esc(tipTxt(tx)) + '</b> ' + esc(t('tpHomeCard')) + '</span></button>' : '',
      chall: '<button class="next chnext" data-act="gochall"><span class="av s nx dnemo">' + esc(ct.emoji) + '</span><span><b>' + esc(ct.txt) + '</b> ' +
        esc(chOpen() && cn ? t('chCollage') : cn ? cn + ' ' + t('chOfW') + ' ' + cp + ' ' + t('chDone') : t('chSend')) + '</span></button>',
      morn: moHome(),
      tur: turHome(),
      kveld: kvHome(),
      sekk: seHome(),
      dinner: dm ? '<button class="next dnnext" data-act="godinner"><span class="av s nx dnemo">' + esc(dm.emoji) + '</span><span><b>' + esc(dm.name) + '</b> ' + esc(t('dnHome')) + '</span></button>' : ''
    };
    var order = part === 'morning' ? ['morn', 'cal', 'tur', 'chall', 'tips', 'dinner', 'sky'] : part === 'day' ? ['tur', 'tips', 'chall', 'cal', 'dinner', 'kveld', 'sekk', 'sky'] : part === 'evening' ? ['kveld', 'sekk', 'tur', 'dinner', 'sky', 'chall', 'tips', 'cal'] : ['kveld', 'sekk', 'sky', 'dinner', 'chall', 'cal', 'tips'];
    if (sx && skyPrime() && part !== 'night' && part !== 'evening') order = ['sky'].concat(order.filter(function (k) { return k !== 'sky'; }));
    var shown = order.map(function (k) { return cards[k]; }).filter(Boolean);
    var hid = !wide && !NEXTALL && shown.length > 2 ? shown.length - 2 : 0;
    evHtml = (hid ? shown.slice(0, 2) : shown).join('') + (hid ? '<button class="next nmore" data-act="nextmore"><span class="av s nx dnemo">+' + hid + '</span><span><b>' + esc(t('moreNext')) + '</b></span></button>' : '');
    var alone = isAdult() && S.members.filter(function (m) { return m.user_id; }).length < 2 ? inviteCard() : '';
    if (S.embed) return out + quick + missionBar() + (evHtml ? '<div class="nexts">' + evHtml + '</div>' : '') + alone + '<main class="feed">' + feed() + '</main>';
    out += missionBar() + '<aside class="ideas glass"><h2>' + ICON.stars + esc(t('ideas')) + '</h2>' + evHtml + '</aside>' +
      '<main class="feed">' + quick + alone + feed() + '</main></div>';
    return out;
  }
  // Sammenligner hjemskjermen uten klokke og midlertidige bildelenker
  function bare(h) { return h.replace(/id="clock">[^<]*/, '').replace(/ src="https[^"]*"/g, '').replace(/ land"/g, '"'); }

  // ---------- Fullskjerm-ark: person, bilde og «del et øyeblikk»
  var ST = { h: null };
  function closeSheet() { clearTimeout(ST.h); var o = $('sheet'); if (o) o.parentNode.removeChild(o); document.body.style.overflow = ''; if (S.tab === 'home') render(); }
  function sheet(html, cls) {
    clearTimeout(ST.h);
    var o = $('sheet'), again = !!o && o.className.indexOf(cls) >= 0; if (o) o.parentNode.removeChild(o);
    o = document.createElement('div'); o.id = 'sheet'; o.className = 'sheet ' + cls + (again ? '' : ' enter'); o.innerHTML = html;
    document.body.appendChild(o); document.body.style.overflow = 'hidden'; loadImages(); return o;
  }
  function openPerson(id, i) {
    var m = memberById(id); if (!m) return;
    var L = fresh(m).slice(-12); i = Math.max(0, i || 0);
    if (L.length && i >= L.length) { closeSheet(); return; }
    var it = L[i], mid;
    if (!it) mid = '<div class="squiet"><span class="planet">' + av(m, 'xxl') + '</span><p><b>' + esc(m.name) + '</b>' + (m.id === S.me.id ? '' : ' ' + esc(t('quiet'))) + '</p></div>';
    else if (it.kind === 'image') mid = pimg(it.image_path, 'simg') + (it.body ? '<p class="scap">' + esc(it.body) + '</p>' : '');
    else if (it.kind === 'sticker') mid = '<div class="sstk">' + esc(it.body) + '</div>';
    else mid = '<p class="ssay">' + esc((it.body || '').slice(0, 300)) + '</p>';
    if (it) { var sb = ls('seenBy') || {}; if (!(sb[id] > it.created_at)) sb[id] = it.created_at; ls('seenBy', sb); }
    var ft = m.facetime ? String(m.facetime).replace(/[\s()\-]/g, '') : '';
    var href = ft ? (/iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) ? 'facetime://' + ft : 'tel:' + ft) : '#';
    var call = m.id === S.me.id ? '' : '<button class="ringbtn" data-act="gocall" data-id="' + m.id + '">' + ICON.phone + '<span>' + esc(t('ring')) + ' ' + esc(m.name) + '</span></button>' +
      (ft ? '<a class="ringbtn" href="' + esc(href) + '">' + ICON.phone + '<span>FaceTime</span></a>' : '');
    sheet('<div class="sbars">' + L.map(function (x, n) { return '<i class="' + (n < i ? 'done' : n === i ? 'cur' : '') + '"></i>'; }).join('') + '</div>' +
      '<div class="shead">' + av(m, 'm') + '<div class="grow"><b>' + esc(m.name) + '</b><span>' + (it ? esc(ago(it.created_at)) : '') + '</span></div><button class="x" data-act="closesheet" aria-label="' + esc(t('close')) + '">✕</button></div>' +
      '<div class="smid"' + (it && it.kind !== 'image' ? ' style="background:' + esc(m.color) + '"' : '') + '>' + mid + (it ? '<button class="sprev" data-act="snav" data-id="' + id + '" data-i="' + (i - 1) + '" aria-label="‹"></button><button class="snext" data-act="snav" data-id="' + id + '" data-i="' + (i + 1) + '" aria-label="›"></button>' : '') + '</div>' +
      '<div class="sfoot">' + (m.id === S.me.id ? '' : '<div class="sr">' + ['🤗', '❤️', '👋', '😂', '😘'].map(function (e) { return '<button data-act="hugto" data-id="' + id + '" data-e="' + e + '">' + e + '</button>'; }).join('') + '</div>') + call + '</div>', 'story');
    if (it) ST.h = setTimeout(function () { if ($('sheet')) openPerson(id, i + 1); }, 6000);
  }
  var pend = null;
  function composePost(file) {
    pend = file; var url = (window.URL || window.webkitURL).createObjectURL(file);
    var who = S.me.role === 'home' ? '<div class="mute">' + esc(t('whoShares')) + '</div><div class="faces mini">' + kids().concat([S.me]).map(function (m) { return '<button class="face' + (speaker().id === m.id ? ' pick' : '') + '" data-act="pspeaker" data-id="' + m.id + '">' + av(m, 'm') + '<span class="fname">' + esc(m.name) + '</span></button>'; }).join('') + '</div>' : '';
    sheet('<div class="shead"><b class="grow">' + esc(t('shareNew')) + '</b><button class="x" data-act="closesheet" aria-label="' + esc(t('close')) + '">✕</button></div><div class="cprev"><img src="' + url + '" alt=""></div>' + who + '<form id="postform"><textarea id="ptxt" rows="2" maxlength="300" placeholder="' + esc(t('caption')) + '"></textarea><button class="pri big" type="submit">' + esc(t('post')) + '</button></form>', 'compose');
  }
  // Dagens utfordring: forhåndsvisning og en liten tekst før bildet sendes
  var chPend = null;
  function chCompose(file) {
    chPend = file; var url = (window.URL || window.webkitURL).createObjectURL(file);
    var who = S.me.role === 'home' && kids().length ? '<div class="mute">' + esc(t('chWho')) + '</div><div class="faces mini">' +
      kids().concat([S.me]).map(function (m) { return '<button class="face' + (speaker().id === m.id ? ' pick' : '') + '" data-act="pspeaker" data-id="' + m.id + '">' + av(m, 'm') + '<span class="fname">' + esc(m.name) + '</span></button>'; }).join('') + '</div>' : '';
    sheet('<div class="shead"><b class="grow">' + esc(chTask().emoji + ' ' + chTask().txt) + '</b><button class="x" data-act="closesheet" aria-label="' + esc(t('close')) + '">\u2715</button></div>' +
      '<div class="cprev"><img src="' + url + '" alt=""></div>' + who +
      '<form id="chpostform"><textarea id="chcap" rows="2" maxlength="200" placeholder="' + esc(t('chCap')) + '"></textarea>' +
      '<div class="mute" style="margin-bottom:8px">' + esc(t('chLocked')) + '</div>' +
      '<button class="pri big" type="submit">' + esc(t('chSend')) + '</button></form>', 'compose');
  }
  function toggleLike(id, only) {
    var me = speaker().id, had = likesFor(id).some(function (l) { return l.member_id === me; });
    if (only && had) return;
    S.liking = true;
    S.likes = (S.likes || []).filter(function (l) { return !(l.message_id === id && l.member_id === me); });
    if (!had) S.likes.push({ message_id: id, member_id: me, family_id: S.family.id });
    var a = $('acts-' + id); if (a) { a.outerHTML = likeRow(id); if (!had) $('acts-' + id).querySelector('.heart').className += ' pop'; }
    (had ? remove('reactions', 'message_id=eq.' + id + '&member_id=eq.' + me) : insert('reactions', { message_id: id, member_id: me, family_id: S.family.id }))
      .catch(function () { toast(t('err')); }).then(function () { S.liking = false; });
  }
  function bigHeart(box) { var h = document.createElement('span'); h.className = 'bigheart'; h.textContent = '♥'; box.appendChild(h); setTimeout(function () { if (h.parentNode) h.parentNode.removeChild(h); }, 900); }
  var lastTap = { id: null, at: 0, h: null };
  function tapPic(el, id) {
    // To raske trykk = hjerte, ett trykk = stort bilde
    clearTimeout(lastTap.h);
    if (lastTap.id === id && Date.now() - lastTap.at < 320) { lastTap.id = null; bigHeart(el); toggleLike(id, true); return; }
    lastTap.id = id; lastTap.at = Date.now();
    lastTap.h = setTimeout(function () { sheet('<button class="x" data-act="closesheet" aria-label="' + esc(t('close')) + '">✕</button>' + pimg(el.getAttribute('data-path0'), 'full'), 'light'); }, 330);
  }
  function setFace(file, memberId) {
    toast(t('sending'));
    var path = S.family.id + '/face-' + memberId + '-' + Date.now() + '.jpg';
    return shrink(file, 480).then(function (b) { return api('POST', '/storage/v1/object/chat/' + path, b, { 'Content-Type': 'image/jpeg', 'x-upsert': 'false' }); })
      .then(function () { return patch('members', 'id=eq.' + memberId, { photo: path }); }).then(refreshNow);
  }
  // Strek-ikoner
  function ic(p) { return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var ICON = {
    home: ic('<path d="M3 11 L12 4 L21 11"/><path d="M5.5 9.5 V20 H18.5 V9.5"/><path d="M10 20 V14 H14 V20"/>'),
    chat: ic('<path d="M4 5 H20 V16 H10 L6 20 V16 H4 Z"/>'),
    cam: ic('<rect x="3" y="7" width="13" height="11"/><path d="M16 11 L21 8 V17 L16 14"/>'),
    map: ic('<path d="M12 21 C7 15 5.5 12 5.5 9.5 A6.5 6.5 0 0 1 18.5 9.5 C18.5 12 17 15 12 21 Z"/><circle cx="12" cy="9.5" r="2.2"/>'),
    lists: ic('<path d="M9 6 H20 M9 12 H20 M9 18 H20"/><path d="M4 6 L5 7 L6.5 5 M4 12 L5 13 L6.5 11 M4 18 L5 19 L6.5 17"/>'),
    stars: ic('<path d="M12 3.5 L14.5 9 L20.5 9.6 L16 13.6 L17.3 19.5 L12 16.5 L6.7 19.5 L8 13.6 L3.5 9.6 L9.5 9 Z"/>'),
    up: ic('<path d="M12 19 V5 M6 11 L12 5 L18 11"/>'),
    photo: ic('<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17 L9.5 13 L13 15.5 L16 13 L20.5 16.5"/>'),
    full: ic('<path d="M4 9 V4 H9 M15 4 H20 V9 M20 15 V20 H15 M9 20 H4 V15"/>'),
    heart: ic('<path d="M12 20 C5 15 3 11.5 3 8.3 A4.6 4.6 0 0 1 12 6.6 A4.6 4.6 0 0 1 21 8.3 C21 11.5 19 15 12 20 Z"/>'),
    phone: ic('<path d="M5 4 H9 L11 9 L8.5 10.8 A12 12 0 0 0 13.2 15.5 L15 13 L20 15 V19 A1.5 1.5 0 0 1 18.4 20.5 A15.5 15.5 0 0 1 3.5 5.6 A1.5 1.5 0 0 1 5 4 Z"/>'),
    plus: ic('<path d="M12 5 V19 M5 12 H19"/>'),
    bell: ic('<path d="M4 6 H20 V20 H4 Z M4 10 H20 M8 3.5 V7 M16 3.5 V7"/>'),
    set: ic('<path d="M4 7 H13 M19 7 H20 M4 17 H5 M11 17 H20"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>'),
    rocket: ic('<path d="M12 3 C14 7 15 11 15 14 L9 14 C9 11 10 7 12 3 Z"/><path d="M9 14 L7 19 L12 16 L17 19 L15 14"/><circle cx="12" cy="10" r="1.4"/>'),
    game: ic('<rect x="3" y="8" width="18" height="10" rx="3"/><path d="M8 13 H12 M10 11 V15"/><circle cx="16" cy="12" r="1"/><circle cx="18" cy="14.5" r="1"/>'),
    mic: ic('<rect x="9" y="4" width="6" height="10" rx="3"/><path d="M6 12 A6 6 0 0 0 18 12 M12 18 V21"/>')
  };
  function missionBar() {
    return '<div class="missionbar">' +
      '<button data-act="gocall">' + ICON.phone + '<b>' + esc(t('mcCall')) + '</b></button>' +
      '<button data-act="gofocus">' + ICON.rocket + '<b>' + esc(t('mcFocus')) + '</b></button>' +
      '<button data-act="gogames">' + ICON.game + '<b>' + esc(t('mcGames')) + '</b></button>' +
      '<button data-act="gosleep">' + ICON.mic + '<b>' + esc(t('mcArchive')) + '</b></button></div>';
  }
  function clockTxt() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  // Vær fra Open-Meteo (gratis, ingen nøkkel). Oslo som standard.
  var WX = { t: null, code: null, wind: null, at: 0, tmr: null };
  function wxIcon(c) { return c === 0 ? '☀️' : c <= 2 ? '🌤️' : c === 3 ? '☁️' : c <= 48 ? '🌫️' : c <= 67 ? '🌧️' : c <= 77 ? '❄️' : c <= 82 ? '🌦️' : c <= 86 ? '🌨️' : '⛈️'; }
  function wxHtml() { return WX.t == null ? '' : '<div class="wxi">' + (isNight() && WX.code <= 2 ? '🌙' : wxIcon(WX.code)) + '</div><div class="wxt">' + Math.round(WX.t) + '°</div>'; }
  function loadWx() {
    if (Date.now() - WX.at < 15 * 60000) return;
    WX.at = Date.now();
    var g0 = S.geo || { lat: 59.91, lon: 10.75 };
    fetch('https://api.open-meteo.com/v1/forecast?latitude=' + g0.lat + '&longitude=' + g0.lon + '&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_min,precipitation_sum&forecast_days=2&timezone=auto&wind_speed_unit=ms').then(function (r) { return r.json(); }).then(function (d) {
      var c = d && d.current; if (!c) throw new Error('wx');
      WX.t = c.temperature_2m; WX.code = c.weather_code; WX.wind = c.wind_speed_10m;
      // Dag 2 er i morgen – Sekkesjekken bruker den til regn-, kulde- og snøreglene
      var dd = d && d.daily;
      if (dd && dd.weather_code && dd.weather_code.length > 1) {
        var hadTmr = !!WX.tmr;
        WX.tmr = { code: dd.weather_code[1], tmin: dd.temperature_2m_min ? dd.temperature_2m_min[1] : null, prec: dd.precipitation_sum ? dd.precipitation_sum[1] : null };
        // Kom meldinga mens Kveldsruta sto åpen, må Sekkesjekken tegnes på nytt
        if (!hadTmr && S.family && S.tab === 'lists' && S.listTab === 'kveld') render();
      }
      var el = $('wx'); if (el) el.innerHTML = wxHtml();
    }).catch(function () {
      // Reserve: Meteorologisk institutt (yr.no sine data)
      fetch('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=' + g0.lat + '&lon=' + g0.lon + '').then(function (r) { return r.json(); }).then(function (d) {
        var ts = d.properties.timeseries[0].data, det = ts.instant.details, sym = (ts.next_1_hours && ts.next_1_hours.summary.symbol_code) || '';
        WX.t = det.air_temperature; WX.wind = det.wind_speed;
        WX.code = /thunder/.test(sym) ? 95 : /snow|sleet/.test(sym) ? 71 : /rain/.test(sym) ? 61 : /fog/.test(sym) ? 45 : /cloudy/.test(sym) ? 3 : /partly|fair/.test(sym) ? 2 : 0;
        var el = $('wx'); if (el) el.innerHTML = wxHtml();
      }).catch(function () { WX.at = 0; });
    });
  }
  setInterval(function () { var c = $('clock'); if (c) c.textContent = clockTxt(); }, 10000);
  function inviteLink(who) { return SELF + '?kode=' + S.family.invite_code + (who && who.id ? '&som=' + who.id : ''); }
  function betaCard() {
    var link = ls('tfLink') || '';
    return '<div class="card"><h2>' + esc(t('tfTitle')) + '</h2><p class="mute">' + esc(t('tfHint')) + '</p>' +
      '<input id="tflink" value="' + esc(link) + '" placeholder="https://testflight.apple.com/join/…" style="margin:8px 0">' +
      '<button class="big" data-act="tfsave">' + esc(t('tfSave')) + '</button> ' +
      '<button class="pri big" data-act="tfsend">' + esc(t('tfSend')) + '</button></div>';
  }
  function inviteCard() {
    var link = inviteLink(), qr = window.QR ? QR.svg(link) : '';
    return '<div class="card"><h2>' + esc(t('invite')) + '</h2><div class="code">' + esc(S.family.invite_code) + '</div>' +
      (qr ? '<div class="qrbox">' + qr + '</div><p class="mute qrhint">' + esc(t('scanHint')) + '</p>' : '') +
      '<p class="mute">' + esc(t('inviteTxt')) + '</p>' +
      '<button class="pri big" data-act="share">📤 ' + esc(t('shareInv')) + '</button>' +
      '<p class="mute" style="margin:8px 0 10px">' + esc(t('shareHow')) + '</p>' +
      '<button class="big" data-act="copycode">📋 ' + esc(t('copyCode')) + '</button></div>';
  }
  function evRow(e) {
    var w = e.who_id ? memberById(e.who_id) : null;
    var d = parseDay(e.day); var today = ymd(new Date());
    var label = e.day === today ? t('todayW') : dateLong(d);
    return '<div class="ev row">' + (w ? av(w, 's') : '<span class="av s" style="background:#f3e7da">📌</span>') + '<div class="grow"><b>' + esc(e.title) + '</b><div class="mute">' + esc(label) + (e.at_time ? ' · ' + esc(e.at_time.slice(0, 5)) : '') + (w ? ' · ' + esc(w.name) : '') + '</div></div>' +
      (S.tab === 'lists' ? '<button class="ghost" data-act="delev" data-id="' + e.id + '">✕</button>' : '') + '</div>';
  }

  // ---------- Chat
  function speaker() {
    // På hjemme-iPaden kan barna velge hvem som skriver
    if (S.me.role !== 'home') return S.me;
    var s = S.speaker && memberById(S.speaker);
    return s || S.me;
  }
  function chat() {
    var out = '<div class="row" style="margin-bottom:8px"><button class="pri" data-act="gocall">' + ICON.phone + ' ' + esc(t('mcCall')) + '</button></div>';
    out += '<div class="msgs" id="msgs">' + msgList() + '</div>';
    var who = '';
    if (S.me.role === 'home') {
      var opts = [S.me].concat(kids());
      who = '<div class="writer"><span class="mute">' + esc(t('whoWrites')) + '</span> ' + opts.map(function (m) {
        return '<button class="chip ' + (speaker().id === m.id ? 'on' : '') + '" data-act="speaker" data-id="' + m.id + '">' + esc(m.avatar) + ' ' + esc(m.name) + '</button>';
      }).join(' ') + '</div>';
    }
    out += '<div class="composer"><div class="inner">' + who + '<div class="stickers">' + STICKERS.map(function (s) { return '<button data-act="sticker" data-s="' + s + '">' + s + '</button>'; }).join('') + '</div>' +
      '<form class="row" id="send"><label class="chip" style="font-size:22px;padding:8px 11px;cursor:pointer">📷<input type="file" accept="image/*" id="pic" class="hide"></label>' +
      '<input class="grow" id="txt" autocomplete="off" placeholder="' + esc(t('write')) + '"><button class="pri" type="submit">➤</button></form></div></div>';
    return out;
  }
  function msgList() {
    if (!S.messages.length) return '<div class="card mute" style="text-align:center">' + esc(t('empty')) + '</div>';
    var out = ''; var lastDay = '';
    S.messages.forEach(function (m) {
      var d = new Date(m.created_at); var dk = ymd(d);
      if (dk !== lastDay) { out += '<div class="day">' + esc(dk === ymd(new Date()) ? t('todayW') : dateLong(d)) + '</div>'; lastDay = dk; }
      var s = memberById(m.sender_id) || { name: '?', avatar: '🙂', color: '#eee' };
      var mine = m.sender_id === S.me.id || (S.me.role === 'home' && s.role === 'kid');
      var time = ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
      var inner;
      if (m.kind === 'sticker') inner = '<div class="bub stk">' + esc(m.body) + '</div>';
      else if (m.kind === 'image') inner = '<div class="bub"><div class="who">' + esc(s.name) + ' · ' + time + '</div><img data-path="' + esc(m.image_path) + '" alt="' + esc(t('photo')) + '" src="' + esc(S.imgCache[m.image_path] || '') + '">' + (m.body ? '<div>' + esc(m.body) + '</div>' : '') + '</div>';
      else inner = '<div class="bub"><div class="who">' + esc(s.name) + ' · ' + time + '</div>' + esc(m.body).replace(/\n/g, '<br>') + '</div>';
      out += '<div class="msg ' + (mine ? 'mine' : '') + '">' + av(s, 's') + inner + '</div>';
    });
    return out;
  }
  function scrollChat(markSeen) {
    loadImages();
    setTimeout(function () { window.scrollTo(0, document.body.scrollHeight); }, 30);
    if (markSeen && S.messages.length) { S.lastSeen = S.messages[S.messages.length - 1].created_at; ls('lastSeen', S.lastSeen); }
  }
  function loadImages() {
    var imgs = document.querySelectorAll('img[data-path]');
    Array.prototype.forEach.call(imgs, function (img) {
      var p = img.getAttribute('data-path');
      if (S.imgCache[p]) { if (!img.getAttribute('src')) img.src = S.imgCache[p]; return; }
      if (S.imgCache[p] === false) return;
      S.imgCache[p] = false;
      api('POST', '/storage/v1/object/sign/chat/' + p.split('/').map(encodeURIComponent).join('/'), { expiresIn: 86400 }).then(function (r) {
        var u = r && (r.signedURL || r.signedUrl);
        if (!u) return;
        S.imgCache[p] = URL0 + '/storage/v1' + (u.charAt(0) === '/' ? '' : '/') + u;
        Array.prototype.forEach.call(document.querySelectorAll('img[data-path="' + p + '"]'), function (i) { i.src = S.imgCache[p]; });
      }).catch(function () { S.imgCache[p] = undefined; });
    });
  }
  function sendMessage(kind, body, path) {
    var who = speaker();
    return insert('messages', { family_id: S.family.id, sender_id: who.id, kind: kind, body: body || null, image_path: path || null }).then(function (row) {
      if (row && !S.messages.some(function (x) { return x.id === row.id; })) S.messages.push(row);
      if (S.tab === 'chat') { softRender(true); scrollChat(true); } else softRender(true);
      if (row) api('POST', '/functions/v1/notify', { type: 'message', id: row.id }).catch(function () {});
    });
  }
  // Gjør bildet mindre før opplasting (gamle iPader har lite minne og treg linje)
  function shrink(file, size) {
    return new Promise(function (ok, bad) {
      var url = (window.URL || window.webkitURL).createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var max = size || 1280, w = img.width, h = img.height, k = Math.min(1, max / Math.max(w, h));
        var c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        (window.URL || window.webkitURL).revokeObjectURL(url);
        if (c.toBlob) c.toBlob(function (b) { b ? ok(b) : bad(new Error('bilde')); }, 'image/jpeg', 0.82);
        else {
          var bin = atob(c.toDataURL('image/jpeg', 0.82).split(',')[1]); var arr = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          ok(new Blob([arr], { type: 'image/jpeg' }));
        }
      };
      img.onerror = function () { bad(new Error('bilde')); };
      img.src = url;
    });
  }
  function sendPhoto(file, cap) {
    toast(t('sending'));
    var path = S.family.id + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
    return shrink(file).then(function (blob) {
      return api('POST', '/storage/v1/object/chat/' + path, blob, { 'Content-Type': 'image/jpeg', 'x-upsert': 'false' });
    }).then(function () { return sendMessage('image', cap || null, path); });
  }

  // ---------- Lister
  function lists() {
    var L = S.listTab;
    var rows = S.items.filter(function (i) { return i.list === L; });
    rows.sort(function (a, b) { return (a.done - b.done) || (a.created_at < b.created_at ? 1 : -1); });
    var out = listSeg();
    out += missionBar();
    out += '<form class="card" id="additem"><div class="row"><input class="grow" id="itemtxt" placeholder="' + esc(t('add')) + '" autocomplete="off"><button class="pri" type="submit">+</button></div>';
    if (L === 'todo' && kids().length) {
      out += '<div style="margin-top:10px"><span class="mute">' + esc(t('forKid')) + '</span><div class="wrapflex" style="margin-top:6px"><button type="button" class="chip on" data-act="pickkid" data-id="">' + esc(t('nobody')) + '</button>' +
        kids().map(function (k) { return '<button type="button" class="chip" data-act="pickkid" data-id="' + k.id + '">' + esc(k.avatar + ' ' + k.name) + '</button>'; }).join('') + '</div>' +
        '<div class="wrapflex" id="starpick">' + [1, 2, 3, 5].map(function (n, i) { return '<button type="button" class="chip ' + (i === 0 ? 'on' : '') + '" data-act="pickstars" data-n="' + n + '">' + n + ' ⭐</button>'; }).join('') + '</div></div>';
    }
    out += '</form><div class="card">';
    if (!rows.length) out += '<div class="emptybox"><div class="emptyemo">' + (L === 'shop' ? '🛒' : '🧹') + '</div><div class="mute">' + esc(t('emptyList')) + '</div></div>';
    rows.forEach(function (i) {
      var k = i.kid_id ? memberById(i.kid_id) : null;
      out += '<div class="item row ' + (i.done ? 'done' : '') + '"><button class="tick ' + (i.done ? 'on' : '') + '" data-act="toggle" data-id="' + i.id + '">' + (i.done ? '✓' : '') + '</button><div class="grow txt">' + esc(i.text) +
        (k ? ' <span class="mute">· ' + esc(k.avatar + ' ' + k.name) + (i.stars ? ' +' + i.stars + '⭐' : '') + '</span>' : '') + '</div><button class="ghost" data-act="delitem" data-id="' + i.id + '">✕</button></div>';
    });
    out += '</div>';
    if (rows.some(function (i) { return i.done; })) out += '<button class="big" data-act="cleardone">🧹 ' + esc(t('clear')) + '</button>';
    return out;
  }
  var pick = { kid: '', stars: 1 };
  function backBar() { return '<button class="backhome" data-act="gohome">\u2039 ' + esc(t('backHome')) + '</button>'; }
  function listSeg() {
    var L = S.tab === 'stars' ? '' : S.listTab;
    function segBtn(l, label, on) { return '<button data-act="listtab" data-l="' + l + '" class="' + (on ? 'on' : '') + '">' + esc(label) + '</button>'; }
    return backBar() + '<div class="seg seg2"><div class="segrow">' +
      segBtn('shop', t('shop'), L === 'shop') + segBtn('todo', t('todo'), L === 'todo') + segBtn('cal', t('cal'), L === 'cal') +
      '<button data-tab="stars" class="' + (S.tab === 'stars' ? 'on' : '') + '">' + esc(t('stars')) + '</button></div><div class="segrow">' +
      segBtn('tv', t('tvTab'), L === 'tv') + segBtn('dinner', t('dnTab'), L === 'dinner') + segBtn('tips', t('tpTab'), L === 'tips') +
      segBtn('chall', t('chTab'), L === 'chall') + segBtn('sky', t('skTab'), L === 'sky') + segBtn('album', t('alTab'), L === 'album') +
      segBtn('morn', t('moTab'), L === 'morn') + segBtn('kveld', t('kvTab'), L === 'kveld') + segBtn('tur', t('tuTab'), L === 'tur') + segBtn('lamp', t('lampTab'), L === 'lamp') + '</div></div>';
  }

  // ---------- Morgenruta: nedtelling til «ut døra», avkryssing og en stjerne når rekka er full
  // Idé fra IDEER.md 26.12.2026. Tabellene er `routine_plan` (når de skal ut) og `routine_ticks` (i dag).
  var MOSTEPS = [['teeth', '\uD83E\uDDFC', 'stTeeth'], ['dress', '\uD83D\uDC55', 'stDress'], ['food', '\uD83E\uDD63', 'stFood'], ['bag', '\uD83C\uDF92', 'stBag'], ['shoes', '\uD83D\uDC5F', 'stShoes']];
  var MOREASON = '\uD83C\uDF05 Morgenruta';
  function moLeaveTxt() { return String((S.plan && S.plan.leave_at) || '08:00').slice(0, 5); }
  // Minutter til «ut døra». Negativt tall betyr at de skulle vært ute alt.
  function moMins() {
    var p = moLeaveTxt().split(':'), d = new Date();
    var leave = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +p[0] || 0, +p[1] || 0, 0, 0);
    return Math.round((leave.getTime() - d.getTime()) / 60000);
  }
  // Grønn i god tid, gul når det haster, rød på tampen
  function moPhase() { var m = moMins(); return m < 0 ? 'late' : m <= 10 ? 'red' : m <= 30 ? 'yellow' : 'green'; }
  function moPct() { var m = moMins(); return Math.max(0, Math.min(100, Math.round((60 - m) / 60 * 100))); }
  function moDur(m) { var h = Math.floor(m / 60), r = m % 60; return h ? h + ' ' + t('moHour') + ' ' + r + ' ' + t('moMin') : m + ' ' + t('moMin'); }
  function moCountTxt() {
    var m = moMins();
    if (m === 0) return t('moNowOut');
    if (m < 0) return t('moLate') + ' ' + moDur(-m) + ' ' + t('moAgo');
    return t('moLeaveIn') + ' ' + moDur(m);
  }
  function moPeople() {
    var L = S.members.filter(function (m) { return m.role === 'kid' || m.role === 'adult'; });
    return L.length ? L : kids();
  }
  function moTicks(id) { var out = {}; (S.ticks || []).forEach(function (x) { if (x.member_id === id) out[x.step] = 1; }); return out; }
  function moDoneCount(id) { var tk = moTicks(id), n = 0; MOSTEPS.forEach(function (st) { if (tk[st[0]]) n++; }); return n; }
  function moAllReady() {
    var P = moPeople(), i;
    if (!P.length) return false;
    for (i = 0; i < P.length; i++) if (moDoneCount(P[i].id) < MOSTEPS.length) return false;
    return true;
  }
  // Stjerna gis én gang per barn per dag, selv om noen hekter av og på igjen
  function moStarToday(id) {
    var day = ymd(new Date()), got = false;
    (S.log || []).forEach(function (x) { if (x.kid_id === id && x.reason === MOREASON && ymd(new Date(x.created_at)) === day) got = true; });
    return got;
  }
  // Kle dere etter været – bruker samme tall som klokka på Hjem
  function moWearTxt() {
    if (WX.t == null) return '';
    var c = WX.code;
    if (c >= 71 && c <= 77) return t('moSnow');
    if ((c >= 51 && c <= 67) || c >= 80) return t('moRain');
    if (WX.t < 0) return t('moCold');
    if (WX.t < 10) return t('moChill');
    if (WX.t < 18) return t('moMild');
    return t('moWarm');
  }
  // Liten dør-lyd når alle er klare: to toner opp og en myk klang
  function moSound() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var c = moSound.c || (moSound.c = new AC()); if (c.resume) c.resume();
      var t0 = c.currentTime + 0.05;
      [[0, 523.25], [0.12, 659.25], [0.24, 880]].forEach(function (x) {
        var o = c.createOscillator(), g = c.createGain();
        o.type = 'triangle'; o.frequency.value = x[1];
        g.gain.setValueAtTime(0.0001, t0 + x[0]);
        g.gain.exponentialRampToValueAtTime(0.13, t0 + x[0] + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + x[0] + 0.7);
        o.connect(g); g.connect(c.destination); o.start(t0 + x[0]); o.stop(t0 + x[0] + 0.75);
      });
    } catch (e) {}
  }
  // Oppdaterer bare nedtellinga, så man ikke mister det man holder på med
  function moPaint() {
    var card = document.querySelector('.mocard'); if (!card) return;
    var all = moAllReady(), pct = moPct();
    card.className = 'card mocard mo-' + moPhase() + (all ? ' moopen' : '');
    var b = $('mobig'); if (b) b.innerHTML = esc(all ? t('moAllDone') : moCountTxt());
    var f = document.querySelector('.mobar i'); if (f) f.style.width = pct + '%';
    var sn = document.querySelector('.mosun'); if (sn) sn.style.left = pct + '%';
  }
  setInterval(function () { if (S.family && S.me && S.tab === 'lists' && S.listTab === 'morn') moPaint(); }, 20000);
  // Kort på Hjem om morgenen: hvor lang tid de har, og hvem som mangler noe
  function moHome() {
    var m = moMins();
    if (dayPart() !== 'morning' || m < -45 || m > 150) return '';
    var P = moPeople(); if (!P.length) return '';
    if (moAllReady()) return '<button class="next monext" data-act="gomorn"><span class="av s nx dnemo">\uD83D\uDEAA</span><span><b>' + esc(t('moAllDone')) + '</b> ' + esc(t('moHomeCard')) + '</span></button>';
    var miss = [];
    P.forEach(function (x) { if (moDoneCount(x.id) < MOSTEPS.length) miss.push(firstName(x.name)); });
    return '<button class="next monext mo-' + moPhase() + '" data-act="gomorn"><span class="av s nx dnemo">\u23F1</span><span><b>' + esc(moCountTxt()) + '</b> ' +
      esc(miss.length ? t('moMissing') + ': ' + miss.slice(0, 3).join(', ') : t('moHomeCard')) + '</span></button>';
  }
  function morning() {
    var today = ymd(new Date());
    var evs = S.events.filter(function (e) { return e.day === today; });
    var all = moAllReady(), pct = moPct(), P = moPeople();
    var out = '<div class="card mocard mo-' + moPhase() + (all ? ' moopen' : '') + '">' +
      '<h2>\uD83C\uDF05 ' + esc(t('moTitle')) + '</h2>' +
      '<div class="mute">' + esc(t('moSub')) + '</div>' +
      '<div class="mobig" id="mobig">' + esc(all ? t('moAllDone') : moCountTxt()) + '</div>' +
      '<div class="mobar"><i style="width:' + pct + '%"></i><span class="mosun" style="left:' + pct + '%">\u2600\uFE0F</span></div>' +
      '<div class="morow"><span class="mute">' + esc(t('moOut') + ' ' + moLeaveTxt()) + '</span>' +
      (WX.t == null ? '' : '<span class="mowx">' + wxIcon(WX.code) + ' ' + Math.round(WX.t) + '\u00B0</span>') + '</div>' +
      (moWearTxt() ? '<div class="mowear">\uD83E\uDDE5 ' + esc(moWearTxt()) + '</div>' : '') +
      (all ? '<div class="modoor">\uD83D\uDEAA</div><div class="moopentxt">' + esc(t('moOpen')) + '</div>' : '') +
      '</div>';
    out += '<div class="card"><h2>\u2705 ' + esc(t('moSteps')) + '</h2>';
    if (!P.length) out += '<div class="mute">' + esc(t('moNobody')) + '</div>';
    out += P.map(function (m) {
      var tk = moTicks(m.id), n = moDoneCount(m.id), full = n >= MOSTEPS.length;
      return '<div class="moperson' + (full ? ' on' : '') + '">' +
        '<div class="row moph">' + av(m, 's') + '<div class="grow"><b>' + esc(firstName(m.name)) + '</b>' +
        '<div class="mute">' + (full ? esc(t('moReady')) + ' \uD83C\uDF89' : n + ' ' + esc(t('moOf')) + ' ' + MOSTEPS.length) + '</div></div></div>' +
        '<div class="mosteps">' + MOSTEPS.map(function (st) {
          return '<button class="mostep' + (tk[st[0]] ? ' on' : '') + '" data-act="motick" data-m="' + esc(m.id) + '" data-s="' + st[0] + '" aria-label="' + esc(t(st[2])) + '">' +
            '<span class="moemo">' + st[1] + '</span><span class="mosn">' + esc(t(st[2])) + '</span></button>';
        }).join('') + '</div></div>';
    }).join('') + '</div>';
    out += '<div class="card"><h2>\uD83D\uDCC5 ' + esc(t('moToday')) + '</h2>' +
      (evs.length ? evs.map(evRow).join('') : '<div class="mute">' + esc(t('moNothing')) + '</div>') + '</div>';
    if (isAdult()) out += '<div class="card"><h2>\u23F0 ' + esc(t('moSet')) + '</h2>' +
      '<div class="row morow2"><input type="time" id="moat" value="' + esc(moLeaveTxt()) + '">' +
      '<button class="pri" data-act="mosave">' + esc(t('moSave')) + '</button></div></div>';
    return out;
  }
  // Hekter av og på. Raden er unik på familie+dag+person+steg, så to enheter gir én rad.
  function moTick(mid, step) {
    if (!S.family || !mid || !step) return;
    var day = ymd(new Date()), had = !!moTicks(mid)[step];
    var before = moDoneCount(mid), wasAll = moAllReady();
    S.ticks = S.ticks || [];
    if (had) S.ticks = S.ticks.filter(function (x) { return !(x.member_id === mid && x.step === step && x.day === day); });
    else S.ticks.push({ family_id: S.family.id, day: day, member_id: mid, step: step });
    S.tickBusy = true;
    var full = !had && moDoneCount(mid) >= MOSTEPS.length && before < MOSTEPS.length;
    var nowAll = moAllReady(), m = memberById(mid);
    render();
    if (full && m) burst(MOSTEPS[MOSTEPS.length - 1][1], 7, firstName(m.name) + ' ' + t('moReady'));
    if (nowAll && !wasAll && S.moCheer !== day) {
      S.moCheer = day;
      moSound();
      if (window.confetti) { try { window.confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, disableForReducedMotion: true }); } catch (e) {} }
    }
    var q = 'family_id=eq.' + S.family.id + '&day=eq.' + day + '&member_id=eq.' + mid + '&step=eq.' + step;
    var job = had ? remove('routine_ticks', q)
      : api('POST', '/rest/v1/routine_ticks?on_conflict=family_id,day,member_id,step', { family_id: S.family.id, day: day, member_id: mid, step: step }, { Prefer: 'resolution=merge-duplicates,return=representation' });
    job = job.then(function () {
      if (!(full && m && m.role === 'kid') || moStarToday(mid)) return null;
      return insert('star_log', { family_id: S.family.id, kid_id: mid, delta: 1, reason: MOREASON, by_id: S.me.id }).then(function (r) { if (r) S.log.unshift(r); });
    });
    run(job.then(function () { S.tickBusy = false; return refreshNow(); }, function (e) { S.tickBusy = false; throw e; }));
  }

  // ---------- Kveldsruta: nedtelling til leggetid, månen som stiger og et kort som blir mørkere og varmere
  // Idé fra IDEER.md 27.12.2026. Gjenbruker `routine_ticks` med egne steg (`e_*`) og `routine_plan.bed_at`.
  // Emojiene er med vilje fra Emoji 11 eller eldre, ellers blir de tomme ruter på iPad mini 2 (iOS 12).
  var KVSTEPS = [['e_tidy', '\uD83E\uDDFA', 'stTidy'], ['e_pjs', '\uD83D\uDC5A', 'stPjs'], ['e_teeth', '\uD83E\uDDFC', 'stTeeth'], ['e_book', '\uD83D\uDCD6', 'stBook'], ['e_hug', '\uD83E\uDD17', 'stHug']];
  var KVREASON = '\uD83C\uDF1C Kveldsruta';
  var KVMOON = ['\uD83C\uDF12', '\uD83C\uDF13', '\uD83C\uDF14', '\uD83C\uDF15'];
  function kvBedTxt() { return String((S.plan && S.plan.bed_at) || '20:00').slice(0, 5); }
  // Minutter til leggetid. Negativt tall betyr at leggetida har gått.
  function kvMins() {
    var p = kvBedTxt().split(':'), d = new Date();
    var bed = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +p[0] || 0, +p[1] || 0, 0, 0);
    return Math.round((bed.getTime() - d.getTime()) / 60000);
  }
  // Motsatt vei av morgenen: ingen rød stress-fase, bare roligere og roligere
  function kvPhase() { var m = kvMins(); return m < 0 ? 'past' : m <= 15 ? 'now' : m <= 45 ? 'near' : 'soon'; }
  // Hvor langt på vei kvelden er – siste timen og tre kvarter før leggetid
  function kvPct() { var m = kvMins(); return Math.max(0, Math.min(100, Math.round((105 - m) / 105 * 100))); }
  // Magien: rommet på skjermen blir mørkere og varmere av seg selv, uten at noen trykker på noe
  function kvDim() { return Math.round(kvPct() * 0.82) / 100; }
  function kvMoon() { return KVMOON[Math.min(KVMOON.length - 1, Math.floor(kvPct() / 26))]; }
  function kvCountTxt() {
    var m = kvMins();
    if (m === 0) return t('kvNowBed');
    if (m < 0) return t('kvLate') + ' ' + moDur(-m) + ' ' + t('moAgo');
    return t('kvBedIn') + ' ' + moDur(m);
  }
  function kvDoneCount(id) { var tk = moTicks(id), n = 0; KVSTEPS.forEach(function (st) { if (tk[st[0]]) n++; }); return n; }
  function kvAllReady() {
    var P = moPeople(), i;
    if (!P.length) return false;
    for (i = 0; i < P.length; i++) if (kvDoneCount(P[i].id) < KVSTEPS.length) return false;
    return true;
  }
  // Stjerna gis én gang per barn per dag, selv om noen hekter av og på igjen
  function kvStarToday(id) {
    var day = ymd(new Date()), got = false;
    (S.log || []).forEach(function (x) { if (x.kid_id === id && x.reason === KVREASON && ymd(new Date(x.created_at)) === day) got = true; });
    return got;
  }
  // Myk godnatt-klang: tre toner nedover, motsatt av døra om morgenen
  function kvSound() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var c = kvSound.c || (kvSound.c = new AC()); if (c.resume) c.resume();
      var t0 = c.currentTime + 0.05;
      [[0, 783.99], [0.22, 587.33], [0.46, 392]].forEach(function (x) {
        var o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = x[1];
        g.gain.setValueAtTime(0.0001, t0 + x[0]);
        g.gain.exponentialRampToValueAtTime(0.1, t0 + x[0] + 0.06);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + x[0] + 1.1);
        o.connect(g); g.connect(c.destination); o.start(t0 + x[0]); o.stop(t0 + x[0] + 1.2);
      });
    } catch (e) {}
  }
  // Oppdaterer bare nedtellinga og lyset, så man ikke mister det man holder på med
  function kvPaint() {
    var card = document.querySelector('.kvcard'); if (!card) return;
    var all = kvAllReady(), pct = kvPct(), dim = kvDim();
    card.className = 'card kvcard kv-' + kvPhase() + (dim > 0.45 ? ' kvdark' : '') + (all ? ' kvdone' : '');
    var v = card.querySelector('.kvveil'); if (v) v.style.opacity = dim;
    var st = card.querySelector('.kvstars'); if (st) st.style.opacity = Math.max(0, (pct - 35) / 65);
    var b = $('kvbig'); if (b) b.innerHTML = esc(all ? t('kvAllDone') + ' \uD83C\uDF19' : kvCountTxt());
    var f = card.querySelector('.kvbar i'); if (f) f.style.width = pct + '%';
    var mn = card.querySelector('.kvmoon'); if (mn) { mn.style.left = pct + '%'; mn.innerHTML = kvMoon(); }
  }
  setInterval(function () { if (S.family && S.me && S.tab === 'lists' && S.listTab === 'kveld') kvPaint(); }, 20000);
  // Kort på Hjem på ettermiddagen og kvelden: hvor lenge til senga, og hvem som mangler noe
  function kvHome() {
    var m = kvMins(), h = new Date().getHours();
    if (h < 14 || m < -90 || m > 195) return '';
    var P = moPeople(); if (!P.length) return '';
    if (kvAllReady()) return '<button class="next kvnext" data-act="gokveld"><span class="av s nx dnemo">\uD83C\uDF19</span><span><b>' + esc(t('kvAllDone')) + '</b> ' + esc(t('kvHomeCard')) + '</span></button>';
    var miss = [];
    P.forEach(function (x) { if (kvDoneCount(x.id) < KVSTEPS.length) miss.push(firstName(x.name)); });
    return '<button class="next kvnext kv-' + kvPhase() + '" data-act="gokveld"><span class="av s nx dnemo">' + kvMoon() + '</span><span><b>' + esc(kvCountTxt()) + '</b> ' +
      esc(miss.length ? t('moMissing') + ': ' + miss.slice(0, 3).join(', ') : t('kvHomeCard')) + '</span></button>';
  }
  function evening() {
    var tm = new Date(); tm.setDate(tm.getDate() + 1);
    var tomorrow = ymd(tm);
    var evs = S.events.filter(function (e) { return e.day === tomorrow; });
    var all = kvAllReady(), pct = kvPct(), dim = kvDim(), P = moPeople();
    var hasHome = S.members.some(function (x) { return x.role === 'home'; });
    var out = '<div class="card kvcard kv-' + kvPhase() + (dim > 0.45 ? ' kvdark' : '') + (all ? ' kvdone' : '') + '">' +
      '<i class="kvveil" style="opacity:' + dim + '"></i><i class="kvstars" style="opacity:' + Math.max(0, (pct - 35) / 65) + '"></i>' +
      '<div class="kvin">' +
      '<h2>\uD83C\uDF19 ' + esc(t('kvTitle')) + '</h2>' +
      '<div class="kvmute">' + esc(t('kvSub')) + '</div>' +
      '<div class="kvbig" id="kvbig">' + esc(all ? t('kvAllDone') + ' \uD83C\uDF19' : kvCountTxt()) + '</div>' +
      '<div class="kvbar"><i style="width:' + pct + '%"></i><span class="kvmoon" style="left:' + pct + '%">' + kvMoon() + '</span></div>' +
      '<div class="kvrow"><span class="kvmute">' + esc(t('kvBedAt') + ' ' + kvBedTxt()) + '</span>' +
      '<span class="kvmute kvright">' + esc(t('kvQuiet')) + '</span></div>' +
      (all ? '<div class="kvzz">\uD83D\uDECC</div><div class="kvnighttxt">' + esc(t('kvNight')) + '</div>' +
        (hasHome ? '<button class="kvlampbtn" data-act="kvlamp">' + esc(lamp().is_on && lamp().mode === 'night' ? t('kvLampOn') : t('kvLamp')) + '</button>' : '') : '') +
      '</div></div>';
    out += '<div class="card"><h2>\u2705 ' + esc(t('kvSteps')) + '</h2>';
    if (!P.length) out += '<div class="mute">' + esc(t('kvNobody')) + '</div>';
    out += P.map(function (m) {
      var tk = moTicks(m.id), n = kvDoneCount(m.id), full = n >= KVSTEPS.length;
      return '<div class="moperson kvperson' + (full ? ' on' : '') + '">' +
        '<div class="row moph">' + av(m, 's') + '<div class="grow"><b>' + esc(firstName(m.name)) + '</b>' +
        '<div class="mute">' + (full ? esc(t('kvReady')) + ' \uD83C\uDF19' : n + ' ' + esc(t('moOf')) + ' ' + KVSTEPS.length) + '</div></div></div>' +
        '<div class="mosteps">' + KVSTEPS.map(function (st) {
          return '<button class="mostep kvstep' + (tk[st[0]] ? ' on' : '') + '" data-act="kvtick" data-m="' + esc(m.id) + '" data-s="' + st[0] + '" aria-label="' + esc(t(st[2])) + '">' +
            '<span class="moemo">' + st[1] + '</span><span class="mosn">' + esc(t(st[2])) + '</span></button>';
        }).join('') + '</div></div>';
    }).join('') + '</div>';
    out += '<div class="card"><h2>\uD83D\uDCC5 ' + esc(t('kvTomorrow')) + '</h2>' +
      (evs.length ? evs.map(evRow).join('') : '<div class="mute">' + esc(t('kvNoTomorrow')) + '</div>') + '</div>';
    out += seCard();
    if (isAdult()) out += '<div class="card"><h2>\uD83D\uDECF ' + esc(t('kvSet')) + '</h2>' +
      '<div class="row morow2"><input type="time" id="kvat" value="' + esc(kvBedTxt()) + '">' +
      '<button class="pri" data-act="kvsave">' + esc(t('kvSave')) + '</button></div></div>';
    return out;
  }
  // Hekter av og på. Samme tabell som morgenen, men med egne steg – unik på familie+dag+person+steg.
  function kvTick(mid, step) {
    if (!S.family || !mid || !step) return;
    var day = ymd(new Date()), had = !!moTicks(mid)[step];
    var before = kvDoneCount(mid), wasAll = kvAllReady();
    S.ticks = S.ticks || [];
    if (had) S.ticks = S.ticks.filter(function (x) { return !(x.member_id === mid && x.step === step && x.day === day); });
    else S.ticks.push({ family_id: S.family.id, day: day, member_id: mid, step: step });
    S.tickBusy = true;
    var full = !had && kvDoneCount(mid) >= KVSTEPS.length && before < KVSTEPS.length;
    var nowAll = kvAllReady(), m = memberById(mid);
    render();
    if (full && m) burst('\u2728', 6, firstName(m.name) + ' ' + t('kvReady'));
    if (nowAll && !wasAll && S.kvCheer !== day) { S.kvCheer = day; kvSound(); }
    var q = 'family_id=eq.' + S.family.id + '&day=eq.' + day + '&member_id=eq.' + mid + '&step=eq.' + step;
    var job = had ? remove('routine_ticks', q)
      : api('POST', '/rest/v1/routine_ticks?on_conflict=family_id,day,member_id,step', { family_id: S.family.id, day: day, member_id: mid, step: step }, { Prefer: 'resolution=merge-duplicates,return=representation' });
    job = job.then(function () {
      if (!(full && m && m.role === 'kid') || kvStarToday(mid)) return null;
      return insert('star_log', { family_id: S.family.id, kid_id: mid, delta: 1, reason: KVREASON, by_id: S.me.id }).then(function (r) { if (r) S.log.unshift(r); });
    });
    run(job.then(function () { S.tickBusy = false; return refreshNow(); }, function (e) { S.tickBusy = false; throw e; }));
  }

  // ---------- Sekkesjekken: hva skal *i* sekken til i morgen, ikke bare at den skal pakkes.
  // Idé fra IDEER.md 1.1.2027. Tabellene er `bag_rules` (ukeplanen) og `bag_packed` (huket av i dag).
  // Ett sted å se etter om kvelden, i stedet for å huske klokka kvart på åtte om morgenen.
  // Magien: sekken på skjermen fylles opp, ting for ting, og lukkes med et klikk når alt er i.
  // Emojiene er med vilje Emoji 11 eller eldre, ellers blir de tomme ruter på iPad mini 2 (se C11).
  var SE_EMO = ['\uD83C\uDF92', '\uD83D\uDC55', '\uD83D\uDC5F', '\uD83C\uDFCA', '\uD83E\uDD6A', '\uD83E\uDD64', '\uD83C\uDF27\uFE0F', '\uD83E\uDDE4', '\uD83E\uDDE2', '\uD83E\uDD7E', '\uD83D\uDCDA', '\uD83C\uDFBB', '\u26BD', '\uD83C\uDF82', '\uD83E\uDDF8', '\uD83D\uDD8D\uFE0F'];
  var SE_REASON = '\uD83C\uDF92 Sekkesjekken';
  // Vanlig norsk skoleuke: gym på tirsdag, svømming på torsdag, matpakke og flaske hver dag,
  // og to ting som bare skal med når meldinga sier det.
  var SE_START = [['seI1', '\uD83D\uDC55', 2, null], ['seI2', '\uD83C\uDFCA', 4, null], ['seI3', '\uD83E\uDD6A', null, null],
    ['seI4', '\uD83E\uDD64', null, null], ['seI5', '\uD83C\uDF27\uFE0F', null, 'rain'], ['seI6', '\uD83E\uDDE4', null, 'cold']];
  var seEmoPick = 0, seWhoPick = '', seModePick = 'all', seWdPick = 1, seWxPick = 'rain';

  function seRules() {
    var L = (S.bagRules || []).slice();
    L.sort(function (a, b) { return (a.sort - b.sort) || (a.created_at < b.created_at ? -1 : 1); });
    return L;
  }
  // Sekken pakkes for i MORGEN – det er hele poenget med å gjøre det om kvelden
  function seDate() { var d = new Date(); d.setDate(d.getDate() + 1); return d; }
  function seDay() { return ymd(seDate()); }
  function seWd() { return seDate().getDay(); }
  function seWdTxt(n) { return t('seD' + n); }
  // Hva meldinga sier om i morgen. null betyr at vi ikke vet ennå.
  function seWx() {
    var w = WX.tmr; if (!w) return null;
    var c = w.code, snow = (c >= 71 && c <= 77) || (c >= 85 && c <= 86);
    return {
      snow: snow,
      rain: !snow && ((c >= 51 && c <= 67) || (c >= 80 && c <= 82) || (w.prec != null && w.prec >= 1)),
      cold: w.tmin != null && w.tmin < 1
    };
  }
  function seCalHit(word) {
    var needle = String(word || '').toLowerCase(), day = seDay(), hit = false;
    if (!needle) return false;
    S.events.forEach(function (e) {
      if (e.day !== day) return;
      if (String(e.title || '').toLowerCase().indexOf(needle) >= 0) hit = true;
    });
    return hit;
  }
  // Tomt svar = skal ikke med i morgen. Ellers hvorfor den skal med, så barnet skjønner det.
  function seMatch(r) {
    var why = '';
    if (r.weekday != null) { if (r.weekday !== seWd()) return ''; why = 'day'; }
    if (r.weather) { var w = seWx(); if (!w || !w[r.weather]) return ''; why = r.weather; }
    if (r.on_word) { if (!seCalHit(r.on_word)) return ''; why = 'cal'; }
    return why || 'always';
  }
  function seWhyTxt(r) {
    var why = seMatch(r);
    if (why === 'day') return t('seWhyDay') + ' ' + seWdTxt(r.weekday);
    if (why === 'rain') return t('seWhyRain');
    if (why === 'cold') return t('seWhyCold');
    if (why === 'snow') return t('seWhySnow');
    if (why === 'cal') return t('seWhyCal');
    return t('seWhyAlways');
  }
  // Barna først. Er det ingen barn, tar vi hele husstanden, som Morgenruta gjør.
  function sePeople() {
    var K = kids(); if (!K.length) K = moPeople();
    var out = K.slice();
    seRules().forEach(function (r) {
      if (!r.member_id) return;
      var has = false, i;
      for (i = 0; i < out.length; i++) if (out[i].id === r.member_id) has = true;
      if (!has) { var m = memberById(r.member_id); if (m) out.push(m); }
    });
    return out;
  }
  function seFor(mid) {
    return seRules().filter(function (r) {
      if (r.member_id && r.member_id !== mid) return false;
      return !!seMatch(r);
    });
  }
  function sePacked(mid) {
    var out = {}, day = seDay();
    (S.bagPacked || []).forEach(function (x) { if (x.member_id === mid && x.day === day) out[x.rule_id] = 1; });
    return out;
  }
  function seDone(mid) { var p = sePacked(mid), n = 0; seFor(mid).forEach(function (r) { if (p[r.id]) n++; }); return n; }
  function seFull(mid) { var L = seFor(mid); return L.length > 0 && seDone(mid) >= L.length; }
  function seTotal() { var n = 0; sePeople().forEach(function (m) { n += seFor(m.id).length; }); return n; }
  function seLeft() { var n = 0; sePeople().forEach(function (m) { n += seFor(m.id).length - seDone(m.id); }); return n; }
  function seAllIn() { return seTotal() > 0 && seLeft() === 0; }
  // Sant hvis familien har værregler som er holdt utenfor fordi meldinga ikke er hentet ennå
  function seWxWaiting() {
    if (seWx()) return false;
    var any = false;
    seRules().forEach(function (r) { if (r.weather) any = true; });
    return any;
  }
  // Stjerna gis én gang per barn per kveld, selv om noen hekter av og på igjen
  function seStarToday(id) {
    var day = ymd(new Date()), got = false;
    (S.log || []).forEach(function (x) { if (x.kid_id === id && x.reason === SE_REASON && ymd(new Date(x.created_at)) === day) got = true; });
    return got;
  }
  // Klikket når sekken lukkes: to korte, tørre smell – ikke en melodi
  function seClick() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var c = seClick.c || (seClick.c = new AC()); if (c.resume) c.resume();
      var t0 = c.currentTime + 0.03;
      [[0, 1320], [0.09, 990]].forEach(function (x) {
        var o = c.createOscillator(), g = c.createGain();
        o.type = 'square'; o.frequency.value = x[1];
        g.gain.setValueAtTime(0.0001, t0 + x[0]);
        g.gain.exponentialRampToValueAtTime(0.06, t0 + x[0] + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + x[0] + 0.07);
        o.connect(g); g.connect(c.destination); o.start(t0 + x[0]); o.stop(t0 + x[0] + 0.09);
      });
    } catch (e) {}
  }
  // Selve sekken. Lokket står åpent til alt er i, og legger seg ned når sekken er full.
  function seBagSvg(mid) {
    var items = seFor(mid), p = sePacked(mid), inBag = [], i;
    for (i = 0; i < items.length; i++) if (p[items[i].id]) inBag.push(items[i]);
    var full = items.length > 0 && inBag.length >= items.length;
    // Opptil seks ting synlig inni sekken, i to rader
    var slots = [[42, 84], [60, 84], [78, 84], [42, 108], [60, 108], [78, 108]];
    var things = '';
    inBag.slice(0, 6).forEach(function (r, n) {
      var s = slots[n];
      things += '<text class="sething' + (S.seJust === r.id ? ' sedrop' : '') + '" x="' + s[0] + '" y="' + s[1] + '" text-anchor="middle">' + esc(r.emoji || '\uD83C\uDF92') + '</text>';
    });
    if (inBag.length > 6) things += '<text class="semore" x="60" y="134" text-anchor="middle">+' + (inBag.length - 6) + '</text>';
    // Lokket ligger nede når alt er i, og er løftet opp så man ser rett ned i sekken ellers
    // Er alt i, er sekken lukket – da ser man ikke inn i den, og tingene tegnes ikke
    return '<svg class="sebag' + (full ? ' sefull' : '') + '" viewBox="0 0 120 150" aria-hidden="true">' +
      '<path class="sestrap" d="M44 44 C44 18 76 18 76 44" />' +
      '<rect class="sebody" x="16" y="48" width="88" height="94" rx="18" ry="18" />' +
      (full ? '' : '<rect class="seinside" x="26" y="58" width="68" height="58" rx="12" ry="12" />' + things) +
      '<rect class="sepocket" x="32" y="114" width="56" height="26" rx="10" ry="10" />' +
      '<g class="seflap" transform="translate(0 ' + (full ? '0' : '-36') + ')">' +
      '<path d="M16 62 C16 48 26 40 60 40 C94 40 104 48 104 62 L104 72 C104 79 97 82 60 82 C23 82 16 79 16 72 Z" />' +
      '<rect class="seclip" x="52" y="78" width="16" height="11" rx="4" ry="4" />' +
      '</g></svg>';
  }
  function seCountTxt() {
    if (!seTotal()) return t('seNothing');
    if (seAllIn()) return t('seClosed') + ' \uD83C\uDF92';
    return seLeft() + ' ' + t('seLeft') + ' ' + t('seOf') + ' ' + seTotal();
  }
  // Kort på Hjem fra ettermiddagen: hvor mange ting som mangler, og hvem det gjelder
  function seHome() {
    var h = new Date().getHours();
    if (h < 15 || h > 22) return '';
    if (!S.family || !seTotal()) return '';
    if (seAllIn()) return '<button class="next senext" data-act="gokveld"><span class="av s nx dnemo">\uD83C\uDF92</span><span><b>' + esc(t('seClosed')) + '</b> ' + esc(t('seHomeCard')) + '</span></button>';
    var miss = [];
    sePeople().forEach(function (m) { if (!seFull(m.id)) miss.push(firstName(m.name)); });
    return '<button class="next senext seopen" data-act="gokveld"><span class="av s nx dnemo">\uD83C\uDF92</span><span><b>' + esc(seCountTxt()) + '</b> ' +
      esc(miss.length ? miss.slice(0, 3).join(', ') : t('seHomeCard')) + '</span></button>';
  }
  // Kortet i Kveldsruta, rett under «Dette venter i morgen»
  function seCard() {
    var P = sePeople(), rules = seRules();
    var out = '<div class="card secard' + (seAllIn() ? ' seshut' : '') + '"><h2>\uD83C\uDF92 ' + esc(t('seTitle')) + '</h2>' +
      '<div class="semute">' + esc(t('seTomorrowIs') + ' ' + seWdTxt(seWd())) + '</div>' +
      (rules.length ? '<div class="sebig" id="sebig">' + esc(seCountTxt()) + '</div>' : '');
    if (!rules.length) {
      out += '<div class="emptybox"><div class="emptyemo">\uD83C\uDF92</div><div class="mute">' + esc(t('seEmpty')) + '</div></div>';
      if (isAdult()) out += '<button class="big" data-act="sestarter">\uD83D\uDDD3\uFE0F ' + esc(t('seStarter')) + '</button>';
    } else if (!P.length) {
      out += '<div class="mute">' + esc(t('seNobody')) + '</div>';
    } else {
      out += P.map(function (m) {
        var items = seFor(m.id), p = sePacked(m.id), n = seDone(m.id), full = seFull(m.id);
        if (!items.length) return '';
        return '<div class="seperson' + (full ? ' on' : '') + '">' +
          '<div class="row seph">' + av(m, 's') + '<div class="grow"><b>' + esc(firstName(m.name)) + '</b>' +
          '<div class="mute">' + (full ? esc(t('seAllIn')) + ' \uD83C\uDF92' : n + ' ' + esc(t('seOf')) + ' ' + items.length) + '</div></div></div>' +
          '<div class="sesplit"><div class="sebagbox">' + seBagSvg(m.id) + '</div>' +
          '<div class="seitems">' + items.map(function (r) {
            return '<button class="seitem' + (p[r.id] ? ' on' : '') + '" data-act="sepack" data-m="' + esc(m.id) + '" data-r="' + esc(r.id) + '">' +
              '<span class="seemo">' + esc(r.emoji || '\uD83C\uDF92') + '</span>' +
              '<span class="setxt"><b>' + esc(r.text) + '</b><i>' + esc(seWhyTxt(r)) + '</i></span>' +
              '<span class="setick">' + (p[r.id] ? '\u2713' : '') + '</span></button>';
          }).join('') + '</div></div></div>';
      }).join('');
      if (!seTotal()) out += '<div class="mute">' + esc(t('seNothing')) + '</div>';
    }
    if (seWxWaiting()) out += '<div class="mute sewait">\u2601\uFE0F ' + esc(t('seWxWait')) + '</div>';
    out += '</div>';
    if (isAdult()) out += seEditCard();
    return out;
  }
  // Ukeplanen, bare for voksne, og lukket til noen åpner den
  function seEditCard() {
    var rules = seRules();
    if (!S.seEdit) return '<button class="big sebtn" data-act="seedit">\u2699\uFE0F ' + esc(t('seRules')) + (rules.length ? ' (' + rules.length + ')' : '') + '</button>';
    var P = moPeople();
    var out = '<div class="card"><h2>\u2699\uFE0F ' + esc(t('seRules')) + '</h2>';
    out += rules.map(function (r) {
      var who = r.member_id ? memberById(r.member_id) : null;
      var when = r.weather ? t('seWx' + r.weather.charAt(0).toUpperCase() + r.weather.slice(1)) : r.on_word ? '\uD83D\uDCC5 ' + r.on_word : r.weekday != null ? seWdTxt(r.weekday) : t('seEveryDay');
      return '<div class="item row"><span class="seemo sesm">' + esc(r.emoji || '\uD83C\uDF92') + '</span><div class="grow txt">' + esc(r.text) +
        ' <span class="mute">\u00B7 ' + esc(when) + ' \u00B7 ' + esc(who ? firstName(who.name) : t('seAllKids')) + '</span></div>' +
        '<button class="ghost" data-act="sedel" data-r="' + esc(r.id) + '">\u2715</button></div>';
    }).join('');
    out += '<div class="senew"><div class="row"><input class="grow" id="setxt" maxlength="40" placeholder="' + esc(t('seWhat')) + '" autocomplete="off"></div>';
    out += '<div class="wrapflex seemos">' + SE_EMO.map(function (e, i) {
      return '<button type="button" class="chip seemochip' + (i === seEmoPick ? ' on' : '') + '" data-act="seemo" data-n="' + i + '">' + e + '</button>';
    }).join('') + '</div>';
    out += '<div class="mute setitle">' + esc(t('seWhen')) + '</div><div class="wrapflex">' +
      [['all', t('seEveryDay')], ['day', t('seOnDay')], ['wx', t('seOnWx')], ['cal', t('seOnWord')]].map(function (x) {
        return '<button type="button" class="chip' + (seModePick === x[0] ? ' on' : '') + '" data-act="semode" data-n="' + x[0] + '">' + esc(x[1]) + '</button>';
      }).join('') + '</div>';
    if (seModePick === 'day') out += '<div class="wrapflex">' + [1, 2, 3, 4, 5, 6, 0].map(function (n) {
      return '<button type="button" class="chip' + (seWdPick === n ? ' on' : '') + '" data-act="sewd" data-n="' + n + '">' + esc(seWdTxt(n)) + '</button>';
    }).join('') + '</div>';
    if (seModePick === 'wx') out += '<div class="wrapflex">' + [['rain', '\uD83C\uDF27\uFE0F ' + t('seWxRain')], ['cold', '\uD83E\uDDE4 ' + t('seWxCold')], ['snow', '\u2744\uFE0F ' + t('seWxSnow')]].map(function (x) {
      return '<button type="button" class="chip' + (seWxPick === x[0] ? ' on' : '') + '" data-act="sewx" data-n="' + x[0] + '">' + esc(x[1]) + '</button>';
    }).join('') + '</div>';
    if (seModePick === 'cal') out += '<div class="row"><input class="grow" id="seword" maxlength="30" placeholder="' + esc(t('seWordPh')) + '" autocomplete="off"></div>';
    out += '<div class="mute setitle">' + esc(t('seWho')) + '</div><div class="wrapflex"><button type="button" class="chip' + (seWhoPick ? '' : ' on') + '" data-act="sewho" data-id="">' + esc(t('seAllKids')) + '</button>' +
      P.map(function (m) { return '<button type="button" class="chip' + (seWhoPick === m.id ? ' on' : '') + '" data-act="sewho" data-id="' + esc(m.id) + '">' + esc(m.avatar + ' ' + firstName(m.name)) + '</button>'; }).join('') + '</div>';
    out += '<button class="pri big" data-act="seadd">+ ' + esc(t('seAdd')) + '</button></div></div>';
    return out;
  }
  // Huker av og på. Samme mønster som kveldsstegene: unik på familie+dag+person+ting.
  function sePack(mid, rid) {
    if (!S.family || !mid || !rid) return;
    var day = seDay(), had = !!sePacked(mid)[rid];
    var wasFull = seFull(mid), wasAll = seAllIn();
    S.bagPacked = S.bagPacked || [];
    if (had) S.bagPacked = S.bagPacked.filter(function (x) { return !(x.member_id === mid && x.rule_id === rid && x.day === day); });
    else S.bagPacked.push({ family_id: S.family.id, day: day, member_id: mid, rule_id: rid });
    S.bagBusy = true;
    S.seJust = had ? '' : rid;
    var full = !had && seFull(mid) && !wasFull, nowAll = seAllIn(), m = memberById(mid);
    render();
    setTimeout(function () { S.seJust = ''; }, 900);
    if (full && m) { seClick(); burst('\uD83C\uDF92', 5, firstName(m.name) + ' \u2013 ' + t('seAllIn')); }
    if (nowAll && !wasAll && S.seCheer !== day) { S.seCheer = day; if (!full) seClick(); }
    var q = 'family_id=eq.' + S.family.id + '&day=eq.' + day + '&member_id=eq.' + mid + '&rule_id=eq.' + rid;
    var job = had ? remove('bag_packed', q)
      : api('POST', '/rest/v1/bag_packed?on_conflict=family_id,day,member_id,rule_id', { family_id: S.family.id, day: day, member_id: mid, rule_id: rid }, { Prefer: 'resolution=merge-duplicates,return=representation' });
    job = job.then(function () {
      if (!(full && m && m.role === 'kid') || seStarToday(mid)) return null;
      return insert('star_log', { family_id: S.family.id, kid_id: mid, delta: 1, reason: SE_REASON, by_id: S.me.id }).then(function (r) { if (r) S.log.unshift(r); });
    });
    run(job.then(function () { S.bagBusy = false; return refreshNow(); }, function (e) { S.bagBusy = false; throw e; }));
  }
  function seAdd() {
    var el = $('setxt'), v = el ? el.value.trim() : '';
    if (!v) { toast(t('seNeedWhat')); return; }
    var word = null;
    if (seModePick === 'cal') {
      var we = $('seword'); word = we ? we.value.trim() : '';
      if (!word) { toast(t('seNeedWord')); return; }
    }
    var row = {
      family_id: S.family.id, text: v.slice(0, 40), emoji: SE_EMO[seEmoPick] || '\uD83C\uDF92',
      member_id: seWhoPick || null,
      weekday: seModePick === 'day' ? seWdPick : null,
      weather: seModePick === 'wx' ? seWxPick : null,
      on_word: word, sort: seRules().length, by_id: S.me.id
    };
    if (el) el.value = '';
    S.bagBusy = true;
    run(insert('bag_rules', row).then(function (r) {
      if (r) { S.bagRules = (S.bagRules || []).concat([r]); }
      S.bagBusy = false; render();
    }, function (e) { S.bagBusy = false; throw e; }));
  }
  function seDel(rid) {
    if (!rid || !confirm(t('seDelQ'))) return;
    S.bagRules = (S.bagRules || []).filter(function (x) { return x.id !== rid; });
    S.bagPacked = (S.bagPacked || []).filter(function (x) { return x.rule_id !== rid; });
    render();
    run(remove('bag_rules', 'family_id=eq.' + S.family.id + '&id=eq.' + rid));
  }
  // Seks ting som passer en vanlig skoleuke, på familiens eget språk
  function seStarter() {
    var rows = SE_START.map(function (x, i) {
      return { family_id: S.family.id, text: t(x[0]), emoji: x[1], member_id: null, weekday: x[2], weather: x[3], on_word: null, sort: i, by_id: S.me.id };
    });
    S.bagBusy = true;
    run(api('POST', '/rest/v1/bag_rules', rows, { Prefer: 'return=representation' }).then(function (r) {
      if (r && r.length) S.bagRules = (S.bagRules || []).concat(r);
      S.bagBusy = false; S.seEdit = false; render(); toast(t('seStarted') + ' \uD83C\uDF92');
    }, function (e) { S.bagBusy = false; throw e; }));
  }

  // ---------- Turtavla: «Hvem sin tur er det?» – husarbeidet som husker seg selv.
  // Idé fra IDEER.md 31.12.2026. Tabellene er `chores` (rekkefølge + hvor ofte) og
  // `chore_log` (hvem som faktisk gjorde det). Ett svar om gangen: hvem står for tur nå.
  // Magien: ikonet hopper bort til neste persons ansikt og lander med et lite sprett.
  // Emojiene er Emoji 11 eller eldre av hensyn til iPad mini 2 (se C11).
  var TU_EMO = ['\uD83C\uDF7D\uFE0F', '\uD83D\uDC15', '\uD83D\uDDD1\uFE0F', '\uD83E\uDDF9', '\uD83C\uDF31', '\uD83D\uDC55', '\uD83D\uDECF\uFE0F', '\uD83C\uDF74', '\uD83D\uDEBF', '\uD83D\uDCE6'];
  var TU_START = [['tuS1', '\uD83C\uDF7D\uFE0F', 1], ['tuS2', '\uD83D\uDC15', 1], ['tuS3', '\uD83D\uDDD1\uFE0F', 3], ['tuS4', '\uD83C\uDF74', 1], ['tuS5', '\uD83C\uDF31', 4]];
  var tuEmoPick = 0, tuPickWho = [], tuEveryPick = 1;

  function turAll() {
    var L = (S.chores || []).slice();
    L.sort(function (a, b) { return (a.sort - b.sort) || (a.created_at < b.created_at ? -1 : 1); });
    return L;
  }
  function turById(id) { var L = turAll(), i; for (i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
  // Folk i rekkefølgen de ble lagt inn. Er noen slettet, hoppes de bare over.
  function turPeople(c) {
    var out = [];
    ((c && c.turn_ids) || []).forEach(function (id) { var m = memberById(id); if (m) out.push(m); });
    return out;
  }
  function turIdx(c) {
    var L = (c && c.turn_ids) || [], n = L.length, i, k;
    if (!n) return -1;
    i = ((c.turn_idx || 0) % n + n) % n;
    for (k = 0; k < n; k++) { if (memberById(L[i])) return i; i = (i + 1) % n; }
    return -1;
  }
  function turWho(c) { var i = turIdx(c); return i < 0 ? null : memberById(c.turn_ids[i]); }
  function turNextIdx(c) {
    var L = (c && c.turn_ids) || [], n = L.length, i = turIdx(c), j, k;
    if (i < 0) return -1;
    j = (i + 1) % n;
    for (k = 0; k < n; k++) { if (memberById(L[j])) return j; j = (j + 1) % n; }
    return i;
  }
  function turNextWho(c) { var j = turNextIdx(c); return j < 0 ? null : memberById(c.turn_ids[j]); }
  // Dager til den står for tur. 0 eller mindre betyr «nå». Aldri gjort = står først i køen.
  function turDueIn(c) {
    if (!c || !c.last_day) return -99;
    var p = String(c.last_day).split('-');
    var ev = Math.max(1, Math.min(30, c.every_days || 1));
    var due = new Date(+p[0], (+p[1]) - 1, (+p[2]) + ev);
    var n = new Date(), today0 = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    return Math.round((due.getTime() - today0.getTime()) / 864e5);
  }
  // Sorterer på hvem som har ventet lengst, så svaret står øverst
  function turQueue() {
    var L = turAll().filter(function (c) { return turPeople(c).length > 0; });
    L.sort(function (a, b) { return turDueIn(a) - turDueIn(b); });
    return L;
  }
  function turPick() { var q = turQueue(); return q.length && turDueIn(q[0]) <= 0 ? q[0] : null; }
  function turSoon() { var q = turQueue(); return q.length ? q[0] : null; }
  function turTurnTxt(m) {
    if (!m) return '';
    var nm = firstName(m.name);
    return t('tuTurn').replace('%', function () { return nm; });
  }
  function turDueTxt(c) {
    var d = turDueIn(c);
    if (d <= -99) return t('tuNever');
    if (d < 0) return t('tuOverdue') + ' ' + (-d === 1 ? t('tuDay1') : (-d) + ' ' + t('tuDays'));
    if (d === 0) return t('tuToday');
    if (d === 1) return t('tuTomorrow');
    return t('tuDueIn') + ' ' + d + ' ' + t('tuDays');
  }
  function turLastTxt(c) {
    if (!c.last_day) return t('tuNever');
    var m = c.last_by ? memberById(c.last_by) : null;
    var p = String(c.last_day).split('-'), d = new Date(+p[0], (+p[1]) - 1, +p[2]);
    var when = ymd(d) === ymd(new Date()) ? t('tuToday') : dateLong(d).replace(/^\S+ /, '');
    return (m ? firstName(m.name) + ' ' : '') + t('tuDoneBy') + ' ' + when;
  }
  // Ansiktet i rekka, så ikonet vet hvor det skal hoppe fra og til
  function turAvEl(cid, mid) {
    return document.querySelector('[data-tuav="b-' + cid + '-' + mid + '"]') ||
      document.querySelector('[data-tuav="l-' + cid + '-' + mid + '"]');
  }
  // Magien: ikonet hopper i en bue bort til neste ansikt og lander med et sprett
  function turHop(emoji, a, b) {
    if (!a || !b) return;
    try {
      var ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
      if (!ra.width || !rb.width) return;
      var dx = Math.round((rb.left + rb.width / 2) - (ra.left + ra.width / 2));
      var dy = Math.round((rb.top + rb.height / 2) - (ra.top + ra.height / 2));
      var out = document.createElement('span');
      out.className = 'tuhop';
      out.style.left = Math.round(ra.left + ra.width / 2 - 22) + 'px';
      out.style.top = Math.round(ra.top + ra.height / 2 - 22) + 'px';
      out.innerHTML = '<span class="tuhopi"></span>';
      out.firstChild.textContent = emoji;
      document.body.appendChild(out);
      setTimeout(function () {
        out.className = 'tuhop go';
        out.style.webkitTransform = 'translate(' + dx + 'px,' + dy + 'px)';
        out.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      }, 20);
      setTimeout(function () { if (b && b.className.indexOf('tuland') < 0) b.className += ' tuland'; }, 620);
      setTimeout(function () { if (out.parentNode) out.parentNode.removeChild(out); }, 1000);
    } catch (e) {}
  }
  // To myke toner når turen går videre – «gjort», ikke «pling, ny oppgave»
  function turSound() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var c = turSound.c || (turSound.c = new AC()); if (c.resume) c.resume();
      var t0 = c.currentTime + 0.04;
      [[0, 587.33], [0.16, 880]].forEach(function (x) {
        var o = c.createOscillator(), g = c.createGain();
        o.type = 'sine'; o.frequency.value = x[1];
        g.gain.setValueAtTime(0.0001, t0 + x[0]);
        g.gain.exponentialRampToValueAtTime(0.12, t0 + x[0] + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + x[0] + 0.55);
        o.connect(g); g.connect(c.destination); o.start(t0 + x[0]); o.stop(t0 + x[0] + 0.6);
      });
    } catch (e) {}
  }
  // Kort på Hjem: bare det ene som står for tur nå
  function turHome() {
    var c = turPick(); if (!c) return '';
    var m = turWho(c); if (!m) return '';
    var mine = m.id === S.me.id || (S.me.role === 'home' && m.role === 'kid');
    return '<button class="next tunext' + (mine ? ' tumine' : '') + '" data-act="gotur"><span class="av s nx dnemo">' + esc(c.emoji) + '</span>' +
      '<span><b>' + esc(c.title) + '</b> ' + esc(m.id === S.me.id ? t('tuMine') : turTurnTxt(m)) + '</span></button>';
  }
  function turFaces(c, where) {
    var P = turPeople(c), cur = turWho(c);
    return '<span class="tufaces">' + P.map(function (m) {
      return '<span class="tuface' + (cur && m.id === cur.id ? ' on' : '') + '" data-tuav="' + where + '-' + c.id + '-' + m.id + '">' + av(m, 's') + '</span>';
    }).join('') + '</span>';
  }
  function chores() {
    var c = turPick(), soon = turSoon(), L = turAll(), out = '';
    // Svaret først: ett kort, én person, én knapp
    if (c) {
      var m = turWho(c), nx = turNextWho(c);
      out += '<div class="card tucard">' +
        '<div class="mute tuhead">' + esc(t('tuTitle')) + '</div>' +
        '<div class="tutop"><span class="tubigemo">' + esc(c.emoji) + '</span>' +
        '<div class="grow"><div class="tubig">' + esc(turTurnTxt(m)) + '</div>' +
        '<div class="tujob">' + esc(c.title) + '</div>' +
        '<div class="mute tulast">' + esc(turLastTxt(c)) + '</div></div>' +
        '<span class="tubigav">' + av(m, 'xl') + '</span></div>' +
        turFaces(c, 'b') +
        '<button class="pri big tudone" data-act="turdone" data-id="' + esc(c.id) + '">' + esc(t('tuDone')) + '</button>' +
        (nx && nx.id !== m.id ? '<div class="mute tuafter">' + esc(t('tuNext')) + ': ' + esc(firstName(nx.name)) + '</div>' : '') +
        '</div>';
    } else if (soon) {
      out += '<div class="card tucard tuclear"><div class="tuok">\u2713</div><div class="tubig">' + esc(t('tuAllDone')) + '</div>' +
        '<div class="mute">' + esc(t('tuNothingDue')) + '</div>' +
        '<div class="tuafter">' + esc(soon.emoji + ' ' + soon.title + ' \u2013 ' + turDueTxt(soon)) + '</div></div>';
    } else {
      out += '<div class="card tucard"><h2>\uD83D\uDD01 ' + esc(t('tuTitle')) + '</h2>' +
        '<div class="mute">' + esc(t('tuEmpty')) + '</div>' +
        (isAdult() ? '<button class="pri big" data-act="turstart" style="margin-top:12px">' + esc(t('tuStarter')) + '</button>' : '') + '</div>';
    }
    // Resten av turene, med hele rekka synlig
    if (L.length) {
      out += '<div class="card"><h2>\uD83D\uDCCB ' + esc(t('tuList')) + '</h2>' + L.map(function (x) {
        var w = turWho(x), d = turDueIn(x);
        return '<div class="turow' + (d <= 0 ? ' due' : '') + '">' +
          '<div class="row tuline"><span class="dnemo">' + esc(x.emoji) + '</span>' +
          '<div class="grow"><b>' + esc(x.title) + '</b><div class="mute">' + esc(w ? turTurnTxt(w) + ' \u00B7 ' + turDueTxt(x) : t('tuNeedWho')) + '</div></div>' +
          (isAdult() ? '<button class="ghost tudel" data-act="turdel" data-id="' + esc(x.id) + '" aria-label="' + esc(t('del')) + '">\u2715</button>' : '') + '</div>' +
          turFaces(x, 'l') +
          (w && isAdult() ? '<button class="ghost tuskip" data-act="turskip" data-id="' + esc(x.id) + '">' + esc(t('tuSkip')) + '</button>' : '') +
          '</div>';
      }).join('') + '</div>';
    }
    // Ny tur: ikon, navn, hvem som er med (i rekkefølgen de trykkes), og hvor ofte
    if (isAdult()) {
      var P = S.members.filter(function (m) { return m.role !== 'home'; });
      out += '<form class="card" id="addtur"><h2>\u2795 ' + esc(t('tuNew')) + '</h2>' +
        '<div class="row"><button type="button" class="chip dnemobtn" data-act="turemo" id="turemo">' + TU_EMO[tuEmoPick] + '</button>' +
        '<input class="grow" id="turtxt" placeholder="' + esc(t('tuAdd')) + '" maxlength="40" autocomplete="off"></div>' +
        '<div class="mute tuwho">' + esc(t('tuWho')) + '</div>' +
        '<div class="faces mini tupickrow">' + P.map(function (m) {
          var at = tuPickWho.indexOf(m.id);
          return '<button type="button" class="face' + (at >= 0 ? ' pick' : '') + '" data-act="turwho" data-id="' + m.id + '">' + av(m, 'm') +
            '<span class="fname">' + esc(firstName(m.name)) + '</span>' + (at >= 0 ? '<span class="tunum">' + (at + 1) + '</span>' : '') + '</button>';
        }).join('') + '</div>' +
        '<div class="mute tuwho">' + esc(t('tuEvery')) + '</div><div class="tuevery">' +
        [[1, 'tuEvery1'], [2, 'tuEvery2'], [3, 'tuEvery3'], [7, 'tuEvery7']].map(function (x) {
          return '<button type="button" class="chip' + (tuEveryPick === x[0] ? ' on' : '') + '" data-act="turevery" data-d="' + x[0] + '">' + esc(t(x[1])) + '</button>';
        }).join('') + '</div>' +
        '<button class="pri big" type="submit" style="margin-top:12px">' + esc(t('tuSave')) + '</button>' +
        (L.length ? '' : '<button type="button" class="ghost" data-act="turstart" style="margin-top:8px">' + esc(t('tuStarter')) + '</button>') +
        '</form>';
    }
    return out;
  }
  // Turen går videre: logg, flytt pekeren, og la ikonet hoppe før skjermen tegnes på nytt
  function turTake(cid) {
    var c = turById(cid); if (!c || !S.family) return;
    var cur = turWho(c), nj = turNextIdx(c); if (!cur || nj < 0) return;
    var nx = memberById(c.turn_ids[nj]) || cur;
    var day = ymd(new Date());
    var a = turAvEl(cid, cur.id), b = turAvEl(cid, nx.id);
    S.choreBusy = true;
    c.turn_idx = nj; c.last_day = day; c.last_by = cur.id;
    S.choreLog = S.choreLog || [];
    S.choreLog.unshift({ family_id: S.family.id, chore_id: cid, member_id: cur.id, day: day });
    turSound();
    if (a && b && a !== b) turHop(c.emoji, a, b);
    toast(t('tuThanks') + ' ' + firstName(nx.name));
    setTimeout(function () { if (S.tab === 'lists' && S.listTab === 'tur') render(); else softRender(false); }, a && b && a !== b ? 780 : 120);
    run(insert('chore_log', { family_id: S.family.id, chore_id: cid, member_id: cur.id, day: day }).then(function () {
      return patch('chores', 'id=eq.' + cid, { turn_idx: nj, last_day: day, last_by: cur.id });
    }).then(function () { S.choreBusy = false; }, function (e) { S.choreBusy = false; throw e; }));
  }
  function turSkip(cid) {
    var c = turById(cid); if (!c) return;
    var nj = turNextIdx(c); if (nj < 0) return;
    var nx = memberById(c.turn_ids[nj]);
    S.choreBusy = true; c.turn_idx = nj; render(); toast(t('tuSkipped') + (nx ? ' \u2013 ' + firstName(nx.name) : ''));
    run(patch('chores', 'id=eq.' + cid, { turn_idx: nj }).then(function () { S.choreBusy = false; }, function (e) { S.choreBusy = false; throw e; }));
  }
  function turAdd(title, emoji, ids, every) {
    if (!S.family) return Promise.resolve();
    return insert('chores', {
      family_id: S.family.id, title: String(title).slice(0, 40), emoji: emoji,
      turn_ids: ids, turn_idx: 0, every_days: every, sort: (S.chores || []).length, by_id: S.me.id
    }).then(function (r) { if (r) { S.chores = (S.chores || []).concat([r]); } return r; });
  }
  // Fem vanlige turer, på familiens eget språk, delt på alle som ikke er hjemme-iPaden
  function turStarter() {
    var P = S.members.filter(function (m) { return m.role === 'adult' || m.role === 'kid'; });
    var ids = P.map(function (m) { return m.id; });
    if (!ids.length) { toast(t('tuNeedWho')); return; }
    var i = 0;
    function step() {
      if (i >= TU_START.length) { burst('\uD83D\uDD01', 8, t('tuStarted')); return refreshNow(); }
      var x = TU_START[i++];
      return turAdd(t(x[0]), x[1], ids, x[2]).then(step);
    }
    run(step());
  }

  // ---------- Lykta: hjemme-iPaden blir en lampe familien styrer
  var LAMP_MODES = [['calm', 'mCalm'], ['rainbow', 'mRainbow'], ['night', 'mNight'], ['party', 'mParty'], ['stars', 'mStars']];
  var LAMP_COLORS = ['#ffb36b', '#ff8fb1', '#7bc6ff', '#8ce0b0', '#c79bff', '#fff2d9'];
  var SKYPIC = { stars: 'andromeda', calm: 'nordamerika', night: 'manen', party: 'ohrid-natt', rainbow: 'kloster' };
  function lamp() { return S.lamp || { is_on: false, mode: 'calm', color: LAMP_COLORS[0], note: null, by_id: null }; }
  function lampBg(L) { return L.mode === 'stars' ? '#0b0a12' : L.color; }
  function lampSkyHtml(L) {
    if (L.mode !== 'stars' && L.mode !== 'party') return '';
    var c = esc(L.color);
    return '<span class="lampsky" style="background-image:url(foto/' + SKYPIC[L.mode] + '.jpg)"></span>' +
      '<span class="lampwarm" style="background:-webkit-radial-gradient(circle at 50% 108%, ' + c + ', rgba(0,0,0,0) 62%);background:radial-gradient(circle at 50% 108%, ' + c + ', rgba(0,0,0,0) 62%)"></span>';
  }
  function lampSave(patchObj) {
    var L = lamp(), next = {};
    for (var k in L) if (L.hasOwnProperty(k)) next[k] = L[k];
    for (var k2 in patchObj) if (patchObj.hasOwnProperty(k2)) next[k2] = patchObj[k2];
    next.family_id = S.family.id; next.by_id = speaker().id;
    S.lamp = next; S.lamping = true; render();
    var row = { family_id: next.family_id, is_on: !!next.is_on, mode: next.mode, color: next.color, note: next.note || null, by_id: next.by_id };
    run(api('POST', '/rest/v1/lamp', row, { Prefer: 'resolution=merge-duplicates,return=minimal' })
      .then(function () { S.lamping = false; return refreshNow(); }, function (e) { S.lamping = false; throw e; }));
  }
  function lampView() {
    var L = lamp(), hasHome = S.members.some(function (m) { return m.role === 'home'; });
    var by = L.by_id ? memberById(L.by_id) : null;
    var out = '<h1 class="top">' + esc(t('lampTitle')) + '</h1><p class="mute lampsub">' + esc(t('lampSub')) + '</p>';
    out += '<div class="card lampcard"><div class="lampprev lamp-' + esc(L.mode) + (L.is_on ? ' lit' : '') + '" style="background-color:' + esc(lampBg(L)) + '">' +
      lampSkyHtml(L) + '<span class="lampglow"></span>' +
      '<span class="lampttl">' + esc(L.is_on ? t('lampLit') : t('lampDark')) + '</span></div>' +
      '<button class="pri big lampbtn" data-act="lamptoggle">' + esc(L.is_on ? t('lampOff') : t('lampOn')) + '</button></div>';

    out += '<div class="card"><div class="mute">' + esc(t('lampMode')) + '</div><div class="wrapflex" style="margin-top:8px">' +
      LAMP_MODES.map(function (m) { return '<button class="chip ' + (L.mode === m[0] ? 'on' : '') + '" data-act="lampmode" data-m="' + m[0] + '">' + esc(t(m[1])) + '</button>'; }).join('') + '</div>' +
      '<div class="mute" style="margin-top:14px">' + esc(t('lampColor')) + '</div><div class="swatches">' +
      LAMP_COLORS.map(function (c) { return '<button class="sw ' + (L.color === c ? 'on' : '') + '" data-act="lampcolor" data-c="' + c + '" style="background:' + c + '" aria-label="' + c + '"></button>'; }).join('') + '</div></div>';

    out += '<form class="card" id="lampnote"><div class="mute">' + esc(t('lampNote')) + '</div>' +
      '<div class="row" style="margin-top:8px"><input class="grow" id="lampmsg" maxlength="60" autocomplete="off" value="' + esc(L.note || '') + '" placeholder="Godnatt, Ilina 💛"></div>' +
      '<button class="pri big" type="submit" style="margin-top:10px">' + esc(t('lampSend')) + '</button>' +
      (by ? '<div class="mute" style="margin-top:8px">' + esc(t('lampFrom') + ' ' + by.avatar + ' ' + by.name) + '</div>' : '') + '</form>';

    out += '<div class="card mute">' + esc(hasHome ? t('lampHint') : t('lampNoHome')) + '</div>';
    return out;
  }
  // Hjemme-iPaden: lyser opp hele skjermen når lykta er på
  function lampOverlay() {
    var el = $('lampov'), L = S.lamp;
    var busy = window.FHX && FHX.busy && FHX.busy();
    var show = !!(L && L.is_on) && S.me && S.me.role === 'home' && !S.embed && !busy;
    if (!show) { if (el) el.parentNode.removeChild(el); return; }
    var by = L.by_id ? memberById(L.by_id) : null;
    var html = lampSkyHtml(L) + '<span class="lampglow"></span>' +
      '<div class="lampmid">' + (L.note ? '<p class="lampnote">' + esc(L.note) + '</p>' : '') +
      (by && L.note ? '<p class="lampby">' + esc(t('lampFrom') + ' ' + by.avatar + ' ' + by.name) + '</p>' : '') + '</div>' +
      '<span class="lamptap">' + esc(t('lampTapOff')) + '</span>';
    if (!el) {
      el = document.createElement('div'); el.id = 'lampov';
      el.onclick = function () { lampSave({ is_on: false, note: null }); };
      document.body.appendChild(el);
    }
    var cls = 'lampov lamp-' + L.mode;
    if (el.className !== cls) el.className = cls;
    el.style.backgroundColor = lampBg(L);
    if (el.getAttribute('data-sig') !== (L.mode + L.color + (L.note || ''))) { el.innerHTML = html; el.setAttribute('data-sig', L.mode + L.color + (L.note || '')); }
  }

  // ---------- Hva ser vi i kveld?
  var tvDay = null;
  function tvToday() { return ymd(new Date()); }
  function tvTomorrow() { var d = new Date(); d.setDate(d.getDate() + 1); return ymd(d); }
  function tvPicks() { var d = tvDay || tvToday(); return S.picks.filter(function (p) { return p.day === d; }); }
  function tvVotes() { var d = tvDay || tvToday(); return S.votes.filter(function (v) { return v.day === d; }); }
  function tvCount(id) { var n = 0; tvVotes().forEach(function (v) { if (v.pick_id === id) n++; }); return n; }
  function tonight() {
    var day = tvDay || tvToday();
    var V = tvVotes(), voters = S.members.filter(function (m) { return m.role !== 'home'; });
    var rows = tvPicks().slice().sort(function (a, b) { return tvCount(b.id) - tvCount(a.id); });
    var meId = speaker().id;
    var mine = null; V.forEach(function (v) { if (v.member_id === meId) mine = v; });
    var top = rows.length ? tvCount(rows[0].id) : 0;
    var leaders = rows.filter(function (p) { return tvCount(p.id) === top && top > 0; });
    var missing = voters.filter(function (m) { return !V.some(function (v) { return v.member_id === m.id; }); });

    var out = '<div class="seg tvdays"><button data-act="tvday" data-d="' + tvToday() + '" class="' + (day === tvToday() ? 'on' : '') + '">' + esc(t('tvTonight')) + '</button>' +
      '<button data-act="tvday" data-d="' + tvTomorrow() + '" class="' + (day === tvTomorrow() ? 'on' : '') + '">' + esc(t('tvTomorrow')) + '</button></div>';

    if (leaders.length === 1) {
      out += '<div class="card tvwin"><span class="mute">' + esc(t('tvWinner')) + '</span><div class="tvpop">🍿</div><b>' + esc(leaders[0].title) + '</b>' +
        (leaders[0].where_at ? '<span class="mute">' + esc(leaders[0].where_at) + '</span>' : '') +
        '<span class="mute tvwait">' + esc(missing.length ? t('tvWaiting') + ' ' + missing.map(function (m) { return m.name; }).join(', ') : t('tvAllVoted')) + '</span></div>';
    } else if (leaders.length > 1) {
      out += '<div class="card tvwin"><b>🤝 ' + esc(t('tvTie')) + '</b></div>';
    }

    if (S.me.role === 'home') {
      out += '<div class="card"><span class="mute">' + esc(t('tvWhoVotes')) + '</span><div class="wrapflex" style="margin-top:6px">' +
        kids().concat([S.me]).map(function (m) { return '<button class="chip ' + (meId === m.id ? 'on' : '') + '" data-act="pspeaker2" data-id="' + m.id + '">' + esc(m.avatar + ' ' + m.name) + '</button>'; }).join('') + '</div></div>';
    }

    out += '<form class="card" id="addpick"><div class="row"><input class="grow" id="picktxt" placeholder="' + esc(t('tvAdd')) + '" maxlength="100" autocomplete="off"></div>' +
      '<div class="row" style="margin-top:8px"><input class="grow" id="pickwhere" placeholder="' + esc(t('tvWhere')) + '" maxlength="40" autocomplete="off"></div>' +
      '<button class="pri big" type="submit" style="margin-top:10px">' + esc(t('tvSave')) + '</button></form>';

    out += '<div class="card">';
    if (!rows.length) out += '<div class="mute">' + esc(t('tvEmpty')) + '</div>';
    rows.forEach(function (p) {
      var n = tvCount(p.id), isMine = !!mine && mine.pick_id === p.id;
      var who = p.created_by ? memberById(p.created_by) : null;
      var them = V.filter(function (v) { return v.pick_id === p.id; }).map(function (v) { return memberById(v.member_id); }).filter(function (m) { return !!m; });
      var pct = Math.round((n / Math.max(1, voters.length)) * 100);
      out += '<div class="tvrow"><div class="row"><div class="grow"><b class="tvname">' + esc(p.title) + '</b>' +
        '<div class="mute">' + esc((p.where_at ? p.where_at + ' \u00b7 ' : '') + (who ? t('tvBy') + ' ' + who.avatar + ' ' + who.name : '')) + '</div></div>' +
        '<button class="chip tvbtn ' + (isMine ? 'on' : '') + '" data-act="tvvote" data-id="' + p.id + '">' + (isMine ? '\u2713 ' + esc(t('tvVoted')) : esc(t('tvVote'))) + '</button>' +
        (isAdult() ? '<button class="ghost" data-act="tvdel" data-id="' + p.id + '">\u2715</button>' : '') + '</div>' +
        '<div class="jar tvbar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="row tvwho">' + them.map(function (m) { return av(m, 's'); }).join('') +
        '<span class="mute">' + esc(n === 0 ? t('tvNoVotes') : n === 1 ? t('tvVote1') : n + ' ' + t('tvVotes')) + '</span></div></div>';
    });
    out += '</div>';
    if (isAdult() && rows.length) out += '<button class="big" data-act="tvclear">\ud83e\uddf9 ' + esc(t('tvClear')) + '</button>';
    return out;
  }


  // ---------- Middagshjulet: snurr, kveldens middag, ingrediensene rett i handlelista
  var DN_COL = ['#ffb36b', '#ff8fb1', '#7bc6ff', '#8ce0b0', '#c79bff', '#ffd66b', '#ff9e7a', '#9ad8e8'];
  var DN_START = {
    no: [['🌮', 'Taco', 'tortillalefser, kjøttdeig, tacokrydder, salsa, rømme, revet ost, agurk, mais'], ['🍝', 'Spaghetti bolognese', 'spaghetti, kjøttdeig, hakkede tomater, løk, hvitløk'], ['🍕', 'Hjemmelaget pizza', 'pizzadeig, tomatsaus, revet ost, skinke, paprika'], ['🥞', 'Pannekaker', 'hvetemel, melk, egg, smør, syltetøy'], ['🐟', 'Laks med poteter', 'laks, poteter, brokkoli, rømme'], ['🍲', 'Tavče gravče', 'hvite bønner, løk, paprikapulver, tørket mynte'], ['🍛', 'Kyllinggryte med ris', 'kyllingfilet, ris, kokosmelk, paprika, løk'], ['🌭', 'Pølser i lompe', 'pølser, lomper, ketchup, sennep, sprøstekt løk']],
    mk: [['🌮', 'Тако', 'тортиљи, мелено месо, зачин за тако, салса, павлака, рендано сирење, краставица, пченка'], ['🍝', 'Шпагети болоњезе', 'шпагети, мелено месо, сецкани домати, кромид, лук'], ['🍕', 'Домашна пица', 'тесто за пица, сос од домати, рендано сирење, шунка, пиперка'], ['🥞', 'Палачинки', 'брашно, млеко, јајца, путер, џем'], ['🐟', 'Лосос со компири', 'лосос, компири, брокула, павлака'], ['🍲', 'Тавче гравче', 'бел грав, кромид, црвен пипер, сува нане'], ['🍛', 'Пилешко со ориз', 'пилешко филе, ориз, кокосово млеко, пиперка, кромид'], ['🌭', 'Виршли', 'виршли, лепчиња, кечап, сенф, пржен кромид']],
    en: [['🌮', 'Tacos', 'tortillas, minced beef, taco spice, salsa, sour cream, grated cheese, cucumber, sweetcorn'], ['🍝', 'Spaghetti bolognese', 'spaghetti, minced beef, chopped tomatoes, onion, garlic'], ['🍕', 'Homemade pizza', 'pizza dough, tomato sauce, grated cheese, ham, bell pepper'], ['🥞', 'Pancakes', 'flour, milk, eggs, butter, jam'], ['🐟', 'Salmon and potatoes', 'salmon, potatoes, broccoli, sour cream'], ['🍲', 'Tavče gravče', 'white beans, onion, paprika, dried mint'], ['🍛', 'Chicken curry with rice', 'chicken breast, rice, coconut milk, bell pepper, onion'], ['🌭', 'Hot dogs', 'sausages, flatbreads, ketchup, mustard, crispy onions']]
  };
  var DN_EMO = ['🍽️', '🌮', '🍝', '🍕', '🥞', '🐟', '🍲', '🍛', '🌭', '🍔', '🥗', '🍜', '🍣', '🥘', '🍗', '🥙'];
  var dnEmoPick = 0;
  function mealById(id) { var r = null; S.meals.forEach(function (m) { if (m.id === id) r = m; }); return r; }
  function wheelMeals() { return S.meals.slice(0, 16); }
  function ingList(m) { return String((m && m.ingredients) || '').split(',').map(function (x) { return x.replace(/^\s+|\s+$/g, ''); }).filter(function (x) { return !!x; }).slice(0, 15); }
  function onShop(txt) { var low = txt.toLowerCase(); return S.items.some(function (i) { return i.list === 'shop' && !i.done && String(i.text).toLowerCase() === low; }); }
  // Ser etter ny snurr fra en annen enhet: da snurrer hjulet her også
  function dnSeen(sp) {
    var key = sp ? sp.spun_at + sp.dinner_id : '';
    if (S.spinKey === undefined || (S.spinning && !S.dnPending)) { S.spinKey = key; S.spin = sp; return; }
    if (key === S.spinKey) { S.spin = sp; return; }
    S.spinKey = key; S.spin = sp;
    if (!sp) return;
    if (S.tab === 'lists' && S.listTab === 'dinner') { S.spinning = true; S.dnPending = true; }
    else if (S.tab !== 'cam') { var m = mealById(sp.dinner_id); if (m) toast(t('dnNews') + ' ' + m.emoji + ' ' + m.name); }
  }
  function wheelSvg(L) {
    var n = L.length, R = 140, c = 150, out = '';
    if (n === 1) out = '<circle cx="150" cy="150" r="140" fill="' + DN_COL[0] + '"/>';
    for (var i = 0; n > 1 && i < n; i++) {
      var a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2;
      var x0 = c + R * Math.cos(a0), y0 = c + R * Math.sin(a0), x1 = c + R * Math.cos(a1), y1 = c + R * Math.sin(a1);
      var col = DN_COL[i % DN_COL.length]; if (n % DN_COL.length === 1 && i === n - 1) col = DN_COL[3];
      out += '<path d="M150 150L' + x0.toFixed(2) + ' ' + y0.toFixed(2) + 'A140 140 0 ' + (1 / n > 0.5 ? 1 : 0) + ' 1 ' + x1.toFixed(2) + ' ' + y1.toFixed(2) + 'Z" fill="' + col + '"/>';
    }
    for (var j = 0; j < n; j++) {
      var am = ((j + 0.5) / n) * 360, rr = n > 10 ? 112 : 100, fs = n > 10 ? 22 : n > 6 ? 28 : 34;
      var rad = (am - 90) * Math.PI / 180;
      out += '<text x="' + (c + rr * Math.cos(rad)).toFixed(1) + '" y="' + (c + rr * Math.sin(rad)).toFixed(1) + '" font-size="' + fs + '" text-anchor="middle" dominant-baseline="central" transform="rotate(' + am.toFixed(1) + ' ' + (c + rr * Math.cos(rad)).toFixed(1) + ' ' + (c + rr * Math.sin(rad)).toFixed(1) + ')">' + esc(L[j].emoji) + '</text>';
    }
    return '<svg viewBox="0 0 300 300" width="100%" height="100%">' + out + '<circle cx="150" cy="150" r="141" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="3"/></svg>';
  }
  function rotCss(deg, anim) {
    var tr = anim ? 'transform 4.6s cubic-bezier(.12,.75,.1,1)' : 'none';
    return '-webkit-transition:' + (anim ? '-webkit-' : '') + tr + ';transition:' + tr + ';-webkit-transform:rotate(' + deg + 'deg);transform:rotate(' + deg + 'deg)';
  }
  function dinner() {
    var L = wheelMeals(), meId = speaker().id;
    var out = '';
    var m = S.spin && !S.spinning ? mealById(S.spin.dinner_id) : null;
    if (m) {
      var by = S.spin.spun_by ? memberById(S.spin.spun_by) : null, ing = ingList(m);
      var missing = ing.filter(function (x) { return !onShop(x); });
      out += '<div class="card tvwin dnwin"><span class="mute">' + esc(t('dnResult')) + '</span><div class="tvpop dnpop">' + esc(m.emoji) + '</div><b>' + esc(m.name) + '</b>' +
        (by ? '<span class="mute">' + esc(t('dnBy') + ' ' + by.avatar + ' ' + by.name) + '</span>' : '') +
        (ing.length ? '<div class="dning">' + ing.map(function (x) { return '<span class="chip' + (onShop(x) ? ' on' : '') + '">' + esc(x) + '</span>'; }).join('') + '</div>' +
          (missing.length ? '<button class="pri big" data-act="dnshop" style="margin-top:12px">🛒 ' + esc(t('dnToShop')) + '</button>' : '<span class="mute">' + esc(t('dnOnList')) + '</span>') : '') + '</div>';
    }
    if (S.me.role === 'home') {
      out += '<div class="card"><span class="mute">' + esc(t('dnWho')) + '</span><div class="wrapflex" style="margin-top:6px">' +
        kids().concat([S.me]).map(function (k) { return '<button class="chip ' + (meId === k.id ? 'on' : '') + '" data-act="pspeaker2" data-id="' + k.id + '">' + esc(k.avatar + ' ' + k.name) + '</button>'; }).join('') + '</div></div>';
    }
    if (L.length) {
      out += '<div class="card dncard"><h2>' + esc(t('dnTitle')) + '</h2><div class="wheel"><div class="wptr"></div><div class="wrot" id="wrot" style="' + rotCss(S.wheelRot, false) + '">' + wheelSvg(L) + '</div>' +
        '<button class="whub" data-act="dnspin"' + (L.length < 2 ? ' disabled' : '') + '>' + esc(S.spinning ? '…' : m ? t('dnAgain') : t('dnSpin')) + '</button></div>' +
        (L.length < 2 ? '<div class="mute" style="text-align:center">' + esc(t('dnNeedTwo')) + '</div>' : '<div class="mute dnstat" id="dnstat">' + (S.spinning ? esc(t('dnSpinning')) : '&nbsp;') + '</div>') + '</div>';
    } else {
      out += '<div class="card dncard"><h2>' + esc(t('dnTitle')) + '</h2><div class="mute">' + esc(t('dnEmpty')) + '</div><button class="pri big" data-act="dnstart" style="margin-top:12px">✨ ' + esc(t('dnStarter')) + '</button></div>';
    }
    if (S.meals.length < 16) {
      out += '<form class="card" id="adddinner"><div class="row"><button type="button" class="chip dnemobtn" data-act="dnemo" id="dnemo">' + DN_EMO[dnEmoPick] + '</button><input class="grow" id="dntxt" placeholder="' + esc(t('dnAdd')) + '" maxlength="60" autocomplete="off"></div>' +
        '<div class="row" style="margin-top:8px"><input class="grow" id="dning" placeholder="' + esc(t('dnIngr')) + '" maxlength="500" autocomplete="off"></div>' +
        '<button class="pri big" type="submit" style="margin-top:10px">' + esc(t('dnSave')) + '</button></form>';
    } else out += '<div class="card mute">' + esc(t('dnFull')) + '</div>';
    if (S.meals.length) {
      out += '<div class="card"><h2>' + esc(t('dnMeals')) + '</h2>' + S.meals.map(function (x) {
        return '<div class="item row dnrow"><span class="dnemo">' + esc(x.emoji) + '</span><div class="grow"><b>' + esc(x.name) + '</b>' + (x.ingredients ? '<div class="mute">' + esc(ingList(x).join(', ')) + '</div>' : '') + '</div>' +
          (isAdult() ? '<button class="ghost" data-act="dndel" data-id="' + x.id + '">✕</button>' : '') + '</div>';
      }).join('') + '</div>';
    }
    return out;
  }
  // Tikk-lyd som roer seg ned, og en liten fanfare når hjulet stopper
  function dnSound(dur) {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var c = dnSound.c || (dnSound.c = new AC()); if (c.resume) c.resume();
      var t0 = c.currentTime + 0.05, tt = 0, gap = 0.04;
      var beep = function (at, f, len, vol, type) {
        var o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
        o.connect(g); g.connect(c.destination); o.start(at); o.stop(at + len + 0.02);
      };
      while (tt < dur - 0.35) { beep(t0 + tt, 1500, 0.03, 0.06, 'square'); tt += gap; gap *= 1.09; }
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) { beep(t0 + dur + i * 0.09, f, 0.5, 0.12, 'triangle'); });
    } catch (e) {}
  }
  function dnAnimate(idx) {
    var L = wheelMeals(), n = L.length; if (!n) return;
    var seg = 360 / n, mid = (idx + 0.5) * seg + (Math.random() - 0.5) * seg * 0.6;
    var cur = S.wheelRot, base = cur - (cur % 360);
    var target = base + 360 * 5 + (360 - mid);
    if (target - cur < 360 * 4) target += 360;
    S.wheelRot = target; S.spinning = true;
    var w = $('wrot'), st = $('dnstat'), hub = document.querySelector('.whub');
    if (st) st.innerHTML = esc(t('dnSpinning')); if (hub) hub.innerHTML = '…';
    if (w) { void w.offsetWidth; w.setAttribute('style', rotCss(target, true)); }
    dnSound(4.4);
    clearTimeout(dnAnimate.h);
    dnAnimate.h = setTimeout(function () {
      S.spinning = false; S.dnPending = false; render();
      var m = S.spin ? mealById(S.spin.dinner_id) : null;
      if (window.confetti) { try { window.confetti({ particleCount: 130, spread: 85, origin: { y: 0.55 }, disableForReducedMotion: true }); } catch (e) {} }
      if (m) burst(m.emoji, 8);
    }, 4750);
  }
  function dnAfter() {
    if (!S.dnPending || !S.spin) return;
    var L = wheelMeals(), idx = -1;
    L.forEach(function (x, i) { if (x.id === S.spin.dinner_id) idx = i; });
    S.dnPending = false; // fra nå av står S.spinning på, så poll tegner ikke over hjulet
    if (idx < 0) { S.spinning = false; return; }
    setTimeout(function () { dnAnimate(idx); }, 30);
  }
  function dnSpin() {
    var L = wheelMeals(); if (L.length < 2 || S.spinning) return;
    var prev = S.spin ? S.spin.dinner_id : null, idx;
    do { idx = Math.floor(Math.random() * L.length); } while (L.length > 2 && L[idx].id === prev);
    var day = ymd(new Date()), row = { family_id: S.family.id, day: day, dinner_id: L[idx].id, spun_by: speaker().id, spun_at: new Date().toISOString() };
    S.spin = row; S.spinKey = row.spun_at + row.dinner_id;
    dnAnimate(idx);
    api('POST', '/rest/v1/dinner_spins?on_conflict=family_id,day', row, { Prefer: 'resolution=merge-duplicates,return=representation' }).then(function (r) {
      if (r && r[0]) { S.spinKey = r[0].spun_at + r[0].dinner_id; if (!S.spinning) S.spin = r[0]; }
    }).catch(function () { toast(t('err')); });
  }

  // ---------- Dagens utfordring: samme lille oppdrag til alle, bildene avsløres om kvelden
  // Oppdragene er skrevet for denne familien. Konfetti ved avsløringen kommer fra
  // canvas-confetti (ISC-lisens), som alt ligger i web/vendor/confetti.js.
  var CH_HOUR = 20;
  var CH = [
    ['🧦', { no: 'Vis fram sokkene dine', mk: 'Покажи ги чорапите', en: 'Show us your socks' }],
    ['🔵', { no: 'Finn noe blått', mk: 'Најди нешто сино', en: 'Find something blue' }],
    ['🐶', { no: 'Tegn hunden', mk: 'Нацртај го кучето', en: 'Draw the dog' }],
    ['🪟', { no: 'Ta et bilde ut av vinduet', mk: 'Сликај низ прозорецот', en: 'Take a picture out of your window' }],
    ['😜', { no: 'Lag det rareste ansiktet du kan', mk: 'Направи најсмешна гримаса', en: 'Pull the silliest face you can' }],
    ['🌳', { no: 'Finn noe som vokser', mk: 'Најди нешто што расте', en: 'Find something that grows' }],
    ['👟', { no: 'Vis fram skoene du har på deg i dag', mk: 'Покажи ги чевлите од денес', en: 'Show the shoes you are wearing today' }],
    ['📚', { no: 'Vis fram boka du leser', mk: 'Покажи ја книгата што ја читаш', en: 'Show the book you are reading' }],
    ['🍎', { no: 'Vis fram noe du har spist i dag', mk: 'Покажи нешто што го јадеше денес', en: 'Show something you ate today' }],
    ['❤️', { no: 'Ta et bilde av noe du er glad i', mk: 'Сликај нешто што го сакаш', en: 'Take a picture of something you love' }],
    ['🧸', { no: 'Vis fram det eldste du eier', mk: 'Покажи го најстарото што го имаш', en: 'Show the oldest thing you own' }],
    ['✋', { no: 'Ta et bilde av hendene dine', mk: 'Сликај ги своите раце', en: 'Take a picture of your hands' }],
    ['🌈', { no: 'Få med fem farger i ett bilde', mk: 'Фати пет бои на една слика', en: 'Get five colours into one picture' }],
    ['🪑', { no: 'Vis fram favorittplassen din hjemme', mk: 'Покажи го омиленото катче дома', en: 'Show your favourite spot at home' }],
    ['🌙', { no: 'Ta et bilde av himmelen akkurat nå', mk: 'Сликај го небото сега', en: 'Take a picture of the sky right now' }],
    ['🎵', { no: 'Vis fram noe som lager lyd', mk: 'Покажи нешто што прави звук', en: 'Show something that makes a sound' }],
    ['🧹', { no: 'Vis fram noe du har ryddet i dag', mk: 'Покажи нешто што го расчисти денес', en: 'Show something you tidied up today' }],
    ['🕶', { no: 'Ta et bilde av skyggen din', mk: 'Сликај ја својата сенка', en: 'Take a picture of your shadow' }],
    ['🍽️', { no: 'Vis fram middagen din', mk: 'Покажи ја вечерата', en: 'Show us your dinner' }],
    ['⚪️', { no: 'Finn noe helt rundt', mk: 'Најди нешто сосема тркалезно', en: 'Find something perfectly round' }],
    ['🧤', { no: 'Vis fram det varmeste du eier', mk: 'Покажи го најтоплото што го имаш', en: 'Show the warmest thing you own' }],
    ['🖼', { no: 'Ta et bilde av noe gammelt og fint', mk: 'Сликај нешто старо и убаво', en: 'Take a picture of something old and lovely' }],
    ['🐾', { no: 'Finn et spor etter noen: fot, pote eller hjul', mk: 'Најди траг: стапало, шепа или тркало', en: 'Find a track: a foot, a paw or a wheel' }],
    ['🤗', { no: 'Ta et bilde sammen med noen', mk: 'Сликај се со некого', en: 'Take a picture together with someone' }]
  ];
  function chDayNum() { var d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  function chTask() {
    var r = S.chall;
    if (r && r.text) return { emoji: '✨', txt: r.text, own: true };
    var i = r ? r.idx : chDayNum(), n = CH.length, c = CH[((i % n) + n) % n];
    return { emoji: c[0], txt: c[1][S.lang] || c[1].no, own: false };
  }
  function chPeople() { return S.members.filter(function (m) { return m.role !== 'home'; }); }
  function chShot(id) { var r = null; (S.shots || []).forEach(function (x) { if (x.member_id === id) r = x; }); return r; }
  function chOpen() { return !!S.chShow || new Date().getHours() >= CH_HOUR; }
  var chLanded = {}, chFresh = 0;
  function chCount() { return (S.shots || []).length; }
  // Lagrer dagens oppdrag for hele familien (samme oppdrag på alle enheter)
  function chSaveTask(row) {
    S.chall = { family_id: S.family.id, day: ymd(new Date()), idx: row.idx === undefined ? (S.chall ? S.chall.idx : chDayNum()) : row.idx, text: row.text === undefined ? null : row.text };
    render();
    return api('POST', '/rest/v1/challenges?on_conflict=family_id,day', { family_id: S.family.id, day: ymd(new Date()), idx: S.chall.idx, text: S.chall.text, created_by: S.me.id },
      { Prefer: 'resolution=merge-duplicates,return=representation' }).then(function (r) { if (r && r[0]) S.chall = r[0]; return refreshNow(); });
  }
  function chSlot(m, i) {
    var sh = chShot(m.id), mine = m.id === speaker().id, open = chOpen();
    var show = sh && (open || mine);
    var land = show && !chLanded[sh.id], dl = '';
    if (land) { dl = ';-webkit-animation-delay:' + (chFresh * 0.28).toFixed(2) + 's;animation-delay:' + (chFresh * 0.28).toFixed(2) + 's'; chFresh++; }
    var inner;
    if (show) inner = '<span class="chpic">' + pimg(sh.image_path, 'chimg') + '</span>';
    else if (sh) inner = '<span class="chback">' + esc(m.avatar) + '<b>✓</b></span>';
    else inner = '<span class="chback dim">' + esc(m.avatar) + '</span>';
    return '<div class="chslot' + (sh ? ' has' : '') + (land ? ' reveal' : '') + '" style="background:' + esc(m.color || '#eee') + dl + '"' +
      (show ? ' data-act="chbig" data-id="' + m.id + '"' : '') + '>' + inner +
      '<span class="chname">' + esc(m.name) + (sh && sh.caption && show ? ' <span class="mute">' + esc(sh.caption) + '</span>' : '') + '</span></div>';
  }
  function challenge() {
    var task = chTask(), P = chPeople(), n = chCount(), open = chOpen(), meId = speaker().id, mine = chShot(meId);
    chFresh = 0;
    var out = '<div class="card chcard"><span class="mute">' + esc(t('chTitle')) + '</span><div class="chemo">' + esc(task.emoji) + '</div><b>' + esc(task.txt) + '</b>' +
      '<div class="mute chsub">' + esc(t('chSub')) + '</div>' +
      '<div class="chbar">' + P.map(function (m) { return '<span class="chdot' + (chShot(m.id) ? ' on' : '') + '" title="' + esc(m.name) + '">' + esc(m.avatar) + '</span>'; }).join('') + '</div>' +
      '<div class="mute">' + n + ' ' + esc(t('chOfW')) + ' ' + P.length + ' ' + esc(t('chDone')) + (n && n === P.length ? ' · ' + esc(t('chAll')) : '') + '</div></div>';
    if (S.me.role === 'home' && kids().length) {
      out += '<div class="card"><span class="mute">' + esc(t('chWho')) + '</span><div class="wrapflex" style="margin-top:6px">' +
        kids().concat([S.me]).map(function (k) { return '<button class="chip ' + (meId === k.id ? 'on' : '') + '" data-act="pspeaker2" data-id="' + k.id + '">' + esc(k.avatar + ' ' + k.name) + '</button>'; }).join('') + '</div></div>';
    }
    out += '<div class="card chsend"><label class="cta chcta">' + ICON.photo + ' ' + esc(mine ? t('chChange') : t('chSend')) +
      '<input type="file" accept="image/*" class="hide chpicin"></label>' +
      (mine ? '<div class="mute chmineline">' + esc(t('chMine')) + (open ? '' : ' · ' + esc(t('chLocked'))) + '</div>' : '') + '</div>';
    if (n) {
      out += '<div class="card chgridcard"><h2>' + esc(open ? t('chCollage') : t('chHidden')) + '</h2>' +
        '<div class="chgrid">' + P.map(chSlot).join('') + '</div>' +
        (n < P.length ? '<div class="mute chsoon">' + esc(t('chWaiting')) + ' ' + esc(P.filter(function (m) { return !chShot(m.id); }).map(function (m) { return m.name; }).join(', ')) + '</div>' : '') +
        (open ? '' : '<div class="mute chsoon">' + esc(t('chSoon')) + '</div>' +
          (isAdult() && n > 1 ? '<button class="pri big" data-act="chreveal" style="margin-top:10px">✨ ' + esc(t('chReveal')) + '</button>' : '')) + '</div>';
    } else out += '<div class="card mute">' + esc(t('chNone')) + '</div>';
    if (isAdult()) {
      out += '<form class="card" id="chown"><h2>' + esc(t('chOwn')) + '</h2><div class="row"><input class="grow" id="chtxt" maxlength="120" placeholder="' + esc(t('chOwnPh')) + '" autocomplete="off"></div>' +
        '<div class="row" style="margin-top:10px"><button class="pri grow" type="submit">' + esc(t('chOwnSave')) + '</button><button type="button" class="ghost" data-act="chnew" style="margin-left:8px">🎲 ' + esc(t('chNew')) + '</button></div></form>';
    }
    return out;
  }
  // Avsløringen: bildene faller på plass ett etter ett, og så kommer konfettien
  function chAfter() {
    var open = chOpen(), meId = speaker().id, slots = chFresh;
    (S.shots || []).forEach(function (sh) { if (open || sh.member_id === meId) chLanded[sh.id] = 1; });
    if (!open || !slots || chCount() < 2) return;
    clearTimeout(chAfter.h);
    chAfter.h = setTimeout(function () {
      if (window.confetti) { try { window.confetti({ particleCount: 110, spread: 80, origin: { y: 0.6 }, disableForReducedMotion: true }); } catch (e) {} }
    }, 300 + slots * 280);
  }
  function chSendPhoto(file, cap) {
    var who = speaker(), day = ymd(new Date());
    toast(t('sending'));
    var path = S.family.id + '/ch-' + day + '-' + who.id + '-' + Date.now() + '.jpg';
    return shrink(file).then(function (blob) {
      return api('POST', '/storage/v1/object/chat/' + path, blob, { 'Content-Type': 'image/jpeg', 'x-upsert': 'false' });
    }).then(function () {
      return api('POST', '/rest/v1/challenge_shots?on_conflict=family_id,day,member_id', { family_id: S.family.id, day: day, member_id: who.id, image_path: path, caption: cap || null },
        { Prefer: 'resolution=merge-duplicates,return=representation' });
    }).then(function () { burst('📸', 8, t('chSent')); return refreshNow(); });
  }

  // ---------- Hva finner vi på i dag? Forslag som passer været, årstida og nærområdet.
  // Været kommer fra Open-Meteo (CC BY 4.0) med Meteorologisk institutt som reserve – begge er alt i bruk.
  // Kartlenka åpner Apple Kart på iPhone/iPad og Google Maps ellers, med posisjonen din som midtpunkt.
  // u = ute, i = inne, h = hjemme. s: 0 = hele året, 1 = vinter, 2 = vår, 3 = sommer, 4 = høst.
  // v: 0 = uansett vær, 1 = pent, 2 = vått, 3 = kaldt/snø. f = hva kartet skal lete etter.
  var TIPS = [
    ['⛄', 'u', 1, 3, 'playground', { no: 'Ake i nærmeste bakke', mk: 'Санкајте се на најблиската падина', en: 'Go sledding on the nearest hill' }],
    ['❄️', 'u', 1, 3, 'park', { no: 'Lag en snølykt i parken og tenn den når det blir mørkt', mk: 'Направете снежен фенер во паркот и запалете го кога ќе се стемни', en: 'Build a snow lantern in the park and light it at dusk' }],
    ['⛸', 'u', 1, 3, 'ice rink', { no: 'Finn en skøytebane og gå på skøyter', mk: 'Најдете лизгалиште и лизгајте се', en: 'Find an ice rink and go skating' }],
    ['🐾', 'u', 0, 1, 'nature reserve', { no: 'Ta hunden med på en ny tursti dere aldri har gått', mk: 'Однесете го кучето на нова патека што никогаш не сте ја поминале', en: 'Take the dog on a trail you have never walked' }],
    ['🔥', 'u', 0, 1, 'bbq picnic site', { no: 'Grill pølser på nærmeste bålplass', mk: 'Испечете колбаси на најблиското место за оган', en: 'Grill sausages at the nearest fire pit' }],
    ['🔭', 'u', 0, 1, 'viewpoint', { no: 'Ta med teleskopet til et utsiktspunkt og se på månen', mk: 'Земете го телескопот на видиковец и гледајте ја месечината', en: 'Take the telescope to a viewpoint and look at the moon' }],
    ['🏖', 'u', 3, 1, 'beach', { no: 'Bad på nærmeste badeplass', mk: 'Капете се на најблиската плажа', en: 'Swim at the nearest beach' }],
    ['🛝', 'u', 0, 1, 'playground', { no: 'Finn en lekeplass dere aldri har vært på før', mk: 'Најдете игралиште на кое никогаш не сте биле', en: 'Find a playground you have never been to' }],
    ['🍂', 'u', 4, 0, 'park', { no: 'Samle de fineste bladene dere finner, og press dem hjemme', mk: 'Соберете ги најубавите лисја и пресувајте ги дома', en: 'Collect the prettiest leaves you can find and press them at home' }],
    ['🪨', 'u', 0, 0, 'park', { no: 'Mal ansikter på steiner dere finner ute, og legg dem tilbake til noen andre', mk: 'Насликајте лица на камчиња и вратете ги за некој друг да ги најде', en: 'Paint faces on stones you find, then leave them for someone else' }],
    ['🚲', 'u', 2, 1, 'park', { no: 'Sykle et sted dere aldri har syklet, og ta med noe å spise', mk: 'Возете велосипед на ново место и понесете нешто за јадење', en: 'Cycle somewhere new and bring something to eat' }],
    ['🦆', 'u', 0, 0, 'park', { no: 'Finn vann med fugler, og tell hvor mange arter dere ser', mk: 'Најдете вода со птици и избројте колку видови гледате', en: 'Find water with birds and count how many species you see' }],
    ['🧭', 'u', 0, 1, 'park', { no: 'Skattejakt: en voksen gjemmer ti ting i parken, barna leter', mk: 'Потрага по богатство: возрасен крие десет работи во паркот, децата бараат', en: 'Treasure hunt: a grown-up hides ten things in the park, the kids look' }],
    ['🌲', 'u', 0, 1, 'nature reserve', { no: 'Gå til et sted i skogen og sitt helt stille i fem minutter. Hva hører dere?', mk: 'Одете во шума и седете сосема тивко пет минути. Што слушате?', en: 'Walk into the woods and sit perfectly still for five minutes. What can you hear?' }],
    ['⚽️', 'u', 0, 1, 'pitch', { no: 'Spill fotball på nærmeste bane – voksne mot barn', mk: 'Играјте фудбал на најблиското игралиште – возрасни против деца', en: 'Play football at the nearest pitch – grown-ups against kids' }],
    ['📷', 'u', 0, 0, 'viewpoint', { no: 'Fotojakt: alle tar fem bilder av noe vakkert, og dere kårer vinneren hjemme', mk: 'Фото-лов: секој слика пет убави работи, победникот го избирате дома', en: 'Photo hunt: everyone takes five pictures of something beautiful, pick a winner at home' }],
    ['🌧', 'u', 0, 2, 'park', { no: 'Regnklær på, og finn den største sølepytten dere kan hoppe i', mk: 'Облечете се за дожд и најдете ја најголемата бара за скокање', en: 'Rain gear on, and find the biggest puddle you can jump in' }],
    ['📚', 'i', 0, 2, 'library', { no: 'Gå på biblioteket, og alle låner én bok til hverandre', mk: 'Одете во библиотека и секој позајмува по една книга за некој друг', en: 'Go to the library, and everyone borrows one book for someone else' }],
    ['🏛', 'i', 0, 2, 'museum', { no: 'Besøk et museum dere aldri har vært på', mk: 'Посетете музеј во кој никогаш не сте биле', en: 'Visit a museum you have never been to' }],
    ['🏊', 'i', 0, 2, 'swimming pool', { no: 'Dra i svømmehallen', mk: 'Одете на базен', en: 'Go to the swimming pool' }],
    ['🧗', 'i', 0, 2, 'climbing gym', { no: 'Prøv en klatrehall', mk: 'Пробајте сала за качување', en: 'Try a climbing gym' }],
    ['🎳', 'i', 0, 2, 'bowling', { no: 'Bowling – lag to lag og hold poeng', mk: 'Боулинг – направете два тима и водете резултат', en: 'Bowling – two teams, keep score' }],
    ['🎬', 'i', 0, 2, 'cinema', { no: 'Kino på dagtid, det er nesten tomt', mk: 'Кино наутро, речиси е празно', en: 'Daytime cinema, it is nearly empty' }],
    ['🍰', 'i', 0, 2, 'cafe', { no: 'Finn en kafé dere aldri har vært på, og del en kake', mk: 'Најдете ново кафуле и поделете торта', en: 'Find a café you have never been to and share a cake' }],
    ['🥐', 'h', 0, 0, '', { no: 'Bak noe sammen – la barna bestemme hva', mk: 'Испечете нешто заедно – децата одлучуваат што', en: 'Bake something together – let the kids decide what' }],
    ['🥞', 'h', 0, 0, '', { no: 'Pannekakefredag: alle lager sin egen med det de vil ha oppå', mk: 'Палачинки: секој прави своја со тоа што сака', en: 'Pancake day: everyone makes their own with whatever they like on top' }],
    ['🧪', 'h', 0, 0, '', { no: 'Vulkan på kjøkkenet: natron, eddik og litt rødfarge', mk: 'Вулкан во кујната: сода бикарбона, оцет и малку црвена боја', en: 'Kitchen volcano: baking soda, vinegar and a drop of red colour' }],
    ['🎈', 'h', 0, 0, '', { no: 'Ballongen må ikke treffe gulvet – hele stua er banen', mk: 'Балонот не смее да падне на подот – целата дневна е терен', en: 'The balloon must not touch the floor – the whole living room is the pitch' }],
    ['🏕', 'h', 0, 2, '', { no: 'Bygg hule av tepper og stoler, og spis middagen der inne', mk: 'Направете куќичка од ќебиња и столчиња и вечерајте внатре', en: 'Build a blanket fort and eat dinner inside it' }],
    ['🎭', 'h', 0, 0, '', { no: 'Sett opp et teaterstykke og spill det på video til baba og dedo', mk: 'Поставете претстава и снимете ја за баба и дедо', en: 'Put on a play and film it for the grandparents' }],
    ['🧦', 'h', 0, 0, '', { no: 'Sokkekrig: alle kaster sammenrullede sokker, siste med tørre føtter vinner', mk: 'Војна со чорапи: сите фрлаат завиткани чорапи', en: 'Sock war: everyone throws rolled-up socks' }],
    ['🗺', 'h', 0, 0, '', { no: 'Finn Makedonia på kartet, og la baba og dedo fortelle om stedet de vokste opp', mk: 'Најдете ја Македонија на картата и нека баба и дедо раскажат за своето место', en: 'Find North Macedonia on the map and let the grandparents tell you about where they grew up' }],
    ['🎨', 'h', 0, 0, '', { no: 'Tegn hverandre uten å se på arket', mk: 'Цртајте се меѓусебно без да гледате во листот', en: 'Draw each other without looking at the paper' }],
    ['🍲', 'h', 0, 0, '', { no: 'Lag en makedonsk rett sammen – tavče gravče eller ajvar', mk: 'Згответе македонско јадење заедно – тавче гравче или ајвар', en: 'Cook a Macedonian dish together – tavče gravče or ajvar' }],
    ['🧩', 'h', 0, 2, '', { no: 'Legg et puslespill ferdig før dere legger dere', mk: 'Завршете сложувалка пред спиење', en: 'Finish a jigsaw before bedtime' }],
    ['📻', 'h', 0, 0, '', { no: 'Lag en radiosending: alle har hvert sitt innslag, og dere tar den opp', mk: 'Направете радио-емисија: секој со своја точка, и снимете ја', en: 'Make a radio show: everyone has a segment, and you record it' }],
    ['🌟', 'h', 0, 0, '', { no: 'Rydd ett rom sammen på ti minutter – ta tida', mk: 'Расчистете една соба заедно за десет минути – мерете време', en: 'Tidy one room together in ten minutes – take the time' }],
    ['💌', 'h', 0, 0, '', { no: 'Skriv et brev til baba og dedo, og send bilde av det i appen', mk: 'Напишете писмо за баба и дедо и пратете слика во апликацијата', en: 'Write a letter to the grandparents and send a photo of it in the app' }],
    ['🌙', 'h', 0, 3, '', { no: 'Slå av alle lysene, tenn stearinlys og fortell historier', mk: 'Изгаснете ги светлата, запалете свеќи и раскажувајте приказни', en: 'Turn off all the lights, light candles and tell stories' }],
    ['🪴', 'h', 2, 0, '', { no: 'Så frø i en potte, og la barna passe den', mk: 'Посејте семе во саксија и нека децата се грижат за неа', en: 'Sow seeds in a pot and let the kids look after it' }]
  ];
  // Kartet skal lete på språket familien bruker, ikke på engelsk
  var FIND = {
    'playground': { no: 'lekeplass', mk: 'игралиште', en: 'playground' },
    'park': { no: 'park', mk: 'парк', en: 'park' },
    'ice rink': { no: 'skøytebane', mk: 'лизгалиште', en: 'ice rink' },
    'nature reserve': { no: 'tursti', mk: 'планинарска патека', en: 'hiking trail' },
    'bbq picnic site': { no: 'bålplass', mk: 'место за пикник', en: 'barbecue site' },
    'viewpoint': { no: 'utsiktspunkt', mk: 'видиковец', en: 'viewpoint' },
    'beach': { no: 'badeplass', mk: 'плажа', en: 'beach' },
    'pitch': { no: 'fotballbane', mk: 'фудбалско игралиште', en: 'football pitch' },
    'library': { no: 'bibliotek', mk: 'библиотека', en: 'library' },
    'museum': { no: 'museum', mk: 'музеј', en: 'museum' },
    'swimming pool': { no: 'svømmehall', mk: 'базен', en: 'swimming pool' },
    'climbing gym': { no: 'klatrehall', mk: 'сала за качување', en: 'climbing gym' },
    'bowling': { no: 'bowling', mk: 'боулинг', en: 'bowling' },
    'cinema': { no: 'kino', mk: 'кино', en: 'cinema' },
    'cafe': { no: 'kafé', mk: 'кафуле', en: 'cafe' }
  };
  function findTerm(k) { var f = FIND[k]; return f ? (f[S.lang] || f.no) : k; }
  function tipSeason() { var m = new Date().getMonth() + 1; return m <= 3 || m >= 11 ? 1 : m <= 5 ? 2 : m <= 8 ? 3 : 4; }
  // 1 = pent, 2 = vått, 3 = kaldt eller snø
  function tipWeather() {
    if (WX.code == null) return 1;
    var c = WX.code;
    if (c >= 71 && c <= 77 || c === 85 || c === 86 || (WX.t != null && WX.t <= -3)) return 3;
    if (c >= 51 && c <= 67 || c >= 80 && c <= 82 || c >= 95) return 2;
    if (c >= 45 && c <= 48) return 2;
    return 1;
  }
  function tipFits(x) {
    var s = x[2], v = x[3], w = tipWeather();
    if (s !== 0 && s !== tipSeason()) return false;
    if (v === 0) return true;
    if (v === 1) return w === 1;
    if (v === 2) return w !== 1;
    if (v === 3) return w === 3;
    return true;
  }
  function tipList() {
    var L = [], f = S.tipFilter || '';
    TIPS.forEach(function (x) { if ((!f || x[1] === f) && tipFits(x)) L.push(x); });
    if (!L.length) TIPS.forEach(function (x) { if (!f || x[1] === f) L.push(x); });
    return L;
  }
  // Er det pent, skal hovedforslaget være ute. Er det vått, inne eller hjemme.
  // Er det snø og kulde, enten snøleker ute eller noe innendørs.
  function tipPool() {
    var w = tipWeather(), pri = [];
    tipList().forEach(function (x) {
      var ok = w === 1 ? x[1] === 'u' : w === 3 ? ((x[1] === 'u' && x[3] === 3) || x[1] !== 'u') : x[1] !== 'u';
      if (ok) pri.push(x);
    });
    return pri.length ? pri : tipList();
  }
  function tipToday() { var L = S.tipFilter ? tipList() : tipPool(); if (!L.length) return null; return L[(chDayNum() + (S.tipSkip || 0)) % L.length]; }
  function tipTxt(x) { return x[5][S.lang] || x[5].no; }
  // Kartlenke: Apple Kart på iPhone og iPad, Google Maps ellers. Ingen nøkkel, ingen tjeneste – bare en lenke.
  function tipMap(x) {
    var q = encodeURIComponent(findTerm(x[4] || '')), g = S.geo;
    if (!x[4]) return '';
    if (S.places && S.places[0] && S.placeFor === (x[4] || '')) {
      q = encodeURIComponent(S.places[0].name);
    }
    if (IOS) return 'https://maps.apple.com/?q=' + q + (g ? '&sll=' + g.lat + ',' + g.lon + '&z=13' : '');
    return 'https://www.google.com/maps/search/' + q + (g ? '/@' + g.lat + ',' + g.lon + ',13z' : '');
  }
  var OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.openstreetmap.fr/api/interpreter'];
  var OSM_TAG = {
    playground: 'leisure=playground', park: 'leisure=park', 'ice rink': 'leisure=ice_rink', 'nature reserve': 'leisure=nature_reserve',
    'bbq picnic site': 'tourism=picnic_site', viewpoint: 'tourism=viewpoint', beach: 'natural=beach', pitch: 'leisure=pitch',
    library: 'amenity=library', museum: 'tourism=museum', 'swimming pool': 'leisure=swimming_pool', 'climbing gym': 'sport=climbing',
    bowling: 'leisure=bowling_alley', cinema: 'amenity=cinema', cafe: 'amenity=cafe'
  };
  function placeKey(kind) {
    var g = S.geo; if (!g) return '';
    return g.lat.toFixed(2) + ',' + g.lon.toFixed(2) + ':' + (kind || '');
  }
  function distM(aLat, aLon, bLat, bLon) {
    var R = 6371000, dLat = (bLat - aLat) * Math.PI / 180, dLon = (bLon - aLon) * Math.PI / 180;
    var s = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(aLat * Math.PI / 180) * Math.cos(bLat * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(s))));
  }
  function fmtDist(m) { return m < 1000 ? m + ' m' : (Math.round(m / 100) / 10) + ' km'; }
  function parsePlaces(json, lat, lon) {
    var els = (json && json.elements) || [], out = [], i, e, name;
    for (i = 0; i < els.length; i++) {
      e = els[i];
      if (e.lat == null || e.lon == null) continue;
      name = (e.tags && (e.tags.name || e.tags['name:no'] || e.tags['name:en'])) || '';
      if (!name) continue;
      out.push({ name: String(name).slice(0, 80), lat: e.lat, lon: e.lon, m: distM(lat, lon, e.lat, e.lon) });
    }
    out.sort(function (a, b) { return a.m - b.m; });
    return out.slice(0, 5);
  }
  function xhrPost(url, body, ok, fail) {
    var x = new XMLHttpRequest();
    x.open('POST', url, true);
    x.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    x.onreadystatechange = function () {
      if (x.readyState !== 4) return;
      if (x.status >= 200 && x.status < 300) ok(x.responseText);
      else fail();
    };
    x.onerror = fail;
    x.send('data=' + encodeURIComponent(body));
  }
  function overpassTry(kind, i, done) {
    var g = S.geo, tag = OSM_TAG[kind] || 'leisure=playground', parts = tag.split('=');
    if (!g || i >= OVERPASS.length) { done(null); return; }
    var q = '[out:json][timeout:8];node["' + parts[0] + '"="' + parts[1] + '"](around:2500,' + g.lat + ',' + g.lon + ');out 8;';
    xhrPost(OVERPASS[i], q, function (txt) {
      var json = null;
      try { json = JSON.parse(txt); } catch (e) { json = null; }
      var places = parsePlaces(json, g.lat, g.lon);
      if (places.length) done(places);
      else overpassTry(kind, i + 1, done);
    }, function () { overpassTry(kind, i + 1, done); });
  }
  function loadPlaces(kind) {
    if (!kind || !S.geo || !S.family) return;
    if (S.placeBusy || (S.placeFor === kind && S.places)) return;
    S.placeBusy = true; S.placeFor = kind; S.placeErr = false;
    var key = placeKey(kind);
    rest('place_cache', 'family_id=eq.' + S.family.id + '&cache_key=eq.' + encodeURIComponent(key) + '&select=*').then(function (rows) {
      var row = rows && rows[0];
      if (row && row.updated_at && (Date.now() - new Date(row.updated_at).getTime()) < 7 * 86400000 && row.places && row.places.length) {
        S.places = row.places; S.placeBusy = false; render(); return;
      }
      overpassTry(kind, 0, function (places) {
        S.placeBusy = false;
        if (places && places.length) {
          S.places = places; S.placeErr = false;
          api('POST', '/rest/v1/place_cache?on_conflict=family_id,cache_key', {
            family_id: S.family.id, cache_key: key, lat: S.geo.lat, lon: S.geo.lon, places: places, updated_at: new Date().toISOString()
          }, { Prefer: 'resolution=merge-duplicates,return=minimal' }).catch(function () {});
        } else { S.places = []; S.placeErr = true; }
        render();
      });
    }).catch(function () {
      overpassTry(kind, 0, function (places) {
        S.placeBusy = false;
        S.places = places || []; S.placeErr = !(places && places.length);
        render();
      });
    });
  }
  // Posisjonen brukes bare til å sentrere kartet og hente været der dere faktisk er
  function tipGeo() {
    if (S.geoAsked || !navigator.geolocation) return;
    S.geoAsked = true;
    navigator.geolocation.getCurrentPosition(function (p) {
      S.geo = { lat: +p.coords.latitude.toFixed(4), lon: +p.coords.longitude.toFixed(4) };
      ls('geo', S.geo); WX.at = 0; loadWx(); render();
    }, function () { S.geoDenied = true; render(); }, { timeout: 8000, maximumAge: 36e5, enableHighAccuracy: false });
  }
  function tipWx() {
    if (WX.t == null) return '';
    return wxIcon(WX.code) + ' ' + Math.round(WX.t) + '°' + (WX.wind != null ? ' · ' + Math.round(WX.wind) + ' m/s' : '');
  }
  function tips() {
    var x = tipToday(), out = backBar();
    if (!x) return out + '<div class="card mute">' + esc(t('tpNone')) + '</div>';
    if (x[4]) loadPlaces(x[4]);
    var map = tipMap(x), kinds = [['', 'tpAll'], ['u', 'tpOut'], ['i', 'tpIn'], ['h', 'tpHome']];
    var near = '';
    if (S.places && S.places.length && S.placeFor === (x[4] || '')) {
      near = '<div class="mute tpwhy"><b>' + esc(t('tpNear')) + '</b></div>' + S.places.map(function (p) {
        return '<div class="mute">' + esc(p.name) + ' · ' + esc(fmtDist(p.m)) + ' ' + esc(t('tpAway')) + '</div>';
      }).join('');
    } else if (S.placeErr && x[4]) near = '<div class="mute tpwhy">' + esc(t('tpFallback')) + '</div>';
    out += '<div class="card tpcard"><span class="mute">' + esc(t('tpTitle')) + (tipWx() ? ' · ' + esc(tipWx()) : '') + '</span>' +
      '<div class="tpemo">' + esc(x[0]) + '</div><b>' + esc(tipTxt(x)) + '</b>' +
      '<div class="mute tpwhy">' + esc(t(x[1] === 'u' ? 'tpOutWhy' : x[1] === 'i' ? 'tpInWhy' : 'tpHomeWhy')) + '</div>' + near +
      (map ? '<a class="pri big tpmap" href="' + esc(map) + '" target="_blank" rel="noopener">🗺 ' + esc(t('tpMap')) + '</a>' : '') +
      '<div class="row tprow"><button class="grow" data-act="tpnext">🔄 ' + esc(t('tpNext')) + '</button>' +
      '<button class="grow" data-act="tpcal" style="margin-left:8px">📅 ' + esc(t('tpCal')) + '</button></div></div>';
    if (S.geoDenied && !S.geo) out += '<div class="card mute">' + esc(t('tpNoGeo')) + '</div>';
    out += '<div class="card"><h2>' + esc(t('tpMore')) + '</h2><div class="wrapflex">' +
      kinds.map(function (k) { return '<button class="chip ' + ((S.tipFilter || '') === k[0] ? 'on' : '') + '" data-act="tpfilter" data-f="' + k[0] + '">' + esc(t(k[1])) + '</button>'; }).join('') + '</div>';
    var L = tipList(), seen = {};
    out += '<div class="tplist">' + L.slice(0, 14).map(function (y, n) {
      if (y === x || seen[tipTxt(y)]) return ''; seen[tipTxt(y)] = 1;
      var m2 = tipMap(y);
      return '<div class="item row tpitem"><span class="tpemo2">' + esc(y[0]) + '</span><div class="grow">' + esc(tipTxt(y)) + '</div>' +
        (m2 ? '<a class="chip" href="' + esc(m2) + '" target="_blank" rel="noopener">🗺</a>' : '') + '</div>';
    }).join('') + '</div></div>';
    return out;
  }

  // ---------- Album: familiens egne bilder, samlet og delt med alle i familien
  // Bildene ligger i den private lagringsbøtta «chat» under <family_id>/, som alle
  // andre bilder. Et bilde kan knyttes til noe på himmelen, og da bruker
  // «Himmelen i kveld» familiens eget bilde i stedet for det som følger med appen.
  var ALBUM_EMO = ['📸', '🔭', '🏖', '🎂', '🎄', '⚽️', '🐶', '🏔', '🌊', '🎨', '🚗', '👶'];
  function albumById(id) { var r = null; (S.albums || []).forEach(function (a) { if (a.id === id) r = a; }); return r; }
  function albumPhotos(id) { return (S.albumPics || []).filter(function (p) { return p.album_id === id; }); }
  function albumCount(id) { return albumPhotos(id).length; }
  function albumCover(a) {
    if (a.cover_path) return a.cover_path;
    var L = albumPhotos(a.id);
    return L.length ? L[0].image_path : null;
  }
  // Har familien tatt bilde av dette himmelobjektet selv?
  function skyOwnPhoto(key) {
    var r = null;
    (S.albumPics || []).forEach(function (p) { if (!r && p.sky_object && p.sky_object === key) r = p; });
    return r;
  }
  function albumUpload(albumId, files, sky) {
    if (!files || !files.length) return Promise.resolve();
    var list = [], i;
    for (i = 0; i < files.length && i < 20; i++) list.push(files[i]);
    S.albumBusy = (S.albumBusy || 0) + list.length;
    render();
    var done = 0;
    function one(f) {
      var path = S.family.id + '/al-' + albumId.slice(0, 8) + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.jpg';
      return shrink(f, 1600).then(function (blob) {
        return api('POST', '/storage/v1/object/chat/' + path, blob, { 'Content-Type': 'image/jpeg', 'x-upsert': 'false' });
      }).then(function () {
        return insert('album_photos', {
          family_id: S.family.id, album_id: albumId, image_path: path,
          sky_object: sky || null, created_by: S.me.id
        });
      }).then(function (row) {
        done++; S.albumBusy--;
        if (row) (S.albumPics = S.albumPics || []).push(row);
        render();
      }, function (e) { S.albumBusy--; render(); throw e; });
    }
    // Ett om gangen, så den gamle iPaden ikke går tom for minne
    var chain = Promise.resolve();
    list.forEach(function (f) { chain = chain.then(function () { return one(f); }); });
    return chain.then(function () { burst('📸', 6 + done, t('alAdded')); return refreshNow(); });
  }
  function albumList() {
    var out = backBar();
    var L = (S.albums || []).slice();
    out += '<div class="card alhead"><h2>' + esc(t('alTitle')) + '</h2><div class="mute">' + esc(t('alSub')) + '</div></div>';
    out += '<form class="card" id="addalbum"><div class="row"><input class="grow" id="altxt" maxlength="60" placeholder="' + esc(t('alNew')) + '" autocomplete="off"><button class="pri" type="submit">+</button></div>' +
      '<div class="wrapflex alemo">' + ALBUM_EMO.map(function (e, i) {
        return '<button type="button" class="chip ' + ((S.alEmo || 0) === i ? 'on' : '') + '" data-act="alemo" data-i="' + i + '">' + e + '</button>';
      }).join('') + '</div></form>';
    if (!L.length) return out + '<div class="card"><div class="first"><h2>' + esc(t('alNoneT')) + '</h2><p>' + esc(t('alNoneS')) + '</p></div></div>';
    out += '<div class="algrid">' + L.map(function (a) {
      var c = albumCover(a), n = albumCount(a.id);
      return '<button class="alcard" data-act="alopen" data-id="' + a.id + '">' +
        '<span class="alcover">' + (c ? pimg(c, 'alimg') : '<span class="alemo2">' + esc(a.emoji) + '</span>') + '</span>' +
        '<b>' + esc(a.title) + '</b><span class="mute">' + esc(a.emoji) + ' ' + n + ' ' + esc(n === 1 ? t('alPic1') : t('alPics')) + '</span></button>';
    }).join('') + '</div>';
    return out;
  }
  function albumView(id) {
    var a = albumById(id);
    if (!a) { S.album = null; return albumList(); }
    var P = albumPhotos(id).slice().sort(function (x, y) { return x.created_at < y.created_at ? 1 : -1; });
    var out = '<button class="backhome" data-act="alback">\u2039 ' + esc(t('alTitle')) + '</button>';
    out += '<div class="card alhead"><h2>' + esc(a.emoji + ' ' + a.title) + '</h2>' +
      '<div class="mute">' + P.length + ' ' + esc(P.length === 1 ? t('alPic1') : t('alPics')) + '</div>' +
      '<label class="cta alcta">' + esc(t('alAdd')) + '<input type="file" accept="image/*" multiple class="hide albumpic" data-id="' + id + '"></label>' +
      (isAdult() ? '<button class="ghost aldel" data-act="aldelalbum" data-id="' + id + '">' + esc(t('alDelAlbum')) + '</button>' : '') + '</div>';
    if (S.albumBusy) out += '<div class="card mute">' + esc(t('alUploading')) + ' (' + S.albumBusy + ')</div>';
    if (!P.length) return out + '<div class="card"><div class="first"><h2>' + esc(t('alEmptyT')) + '</h2><p>' + esc(t('alEmptyS')) + '</p></div></div>';
    out += '<div class="pgrid">' + P.map(function (p) {
      return '<button class="pcell" data-act="alpic" data-id="' + p.id + '">' + pimg(p.image_path, 'alimg') +
        (p.sky_object ? '<span class="pstar">\u2b50</span>' : '') + '</button>';
    }).join('') + '</div>';
    return out;
  }
  function albumPicById(id) { var r = null; (S.albumPics || []).forEach(function (p) { if (p.id === id) r = p; }); return r; }
  // Bildet i stor visning, med mulighet for å knytte det til noe på himmelen
  function albumSheet(id) {
    var p = albumPicById(id);
    if (!p) return;
    var opts = SKYOBJ.map(function (o, i) {
      var key = skyKey(o);
      return '<button class="chip ' + (p.sky_object === key ? 'on' : '') + '" data-act="alsky" data-id="' + p.id + '" data-k="' + esc(key) + '">' + esc(o.e + ' ' + skyName(o)) + '</button>';
    }).join('');
    sheet('<button class="x" data-act="closesheet" aria-label="' + esc(t('close')) + '">\u2715</button>' +
      pimg(p.image_path, 'full') +
      '<div class="alsheet"><div class="mute">' + esc(t('alSky')) + '</div><div class="wrapflex alskyrow">' +
      '<button class="chip ' + (p.sky_object ? '' : 'on') + '" data-act="alsky" data-id="' + p.id + '" data-k="">' + esc(t('alNoSky')) + '</button>' + opts + '</div>' +
      '<button class="ghost aldel" data-act="aldelpic" data-id="' + p.id + '">' + esc(t('alDelPic')) + '</button></div>', 'light');
    loadImages();
  }
  // Nøkkelen et himmelobjekt lagres under: planetnavn, eller koordinatene for faste objekter
  function skyKey(o) { return typeof o.id === 'string' ? o.id : 'rd' + Math.round(o.id.ra * 100) + '_' + Math.round(o.id.dec * 100); }

  // ---------- Himmelen i kveld: én ting å se etter før leggetid
  // Regnestykkene ligger i web/sky.js. Her velger vi hva som er verdt å se på,
  // og viser retning og høyde så barna finner det selv.
  var SKY_SPOT = { ohrid: { lat: 41.1172, lon: 20.8016 }, oslo: { lat: 59.91, lon: 10.75 } };
  // Faste objekter: rektascensjon og deklinasjon (J2000), i grader.
  var SKYOBJ = [
    { id: 'venus', e: '✨', n: { no: 'Venus', mk: 'Венера', en: 'Venus' },
      f: { no: 'Aftenstjerna er ingen stjerne, men en planet pakket inn i skyer. Den er så lys at den kan kaste skygge.', mk: 'Вечерницата не е ѕвезда туку планета завиткана во облаци. Толку светла е што фрла сенка.', en: 'The evening star is no star at all, but a planet wrapped in clouds. It is bright enough to cast a shadow.' } },
    { id: 'jupiter', e: '🪐', n: { no: 'Jupiter', mk: 'Јупитер', en: 'Jupiter' },
      f: { no: 'Størst av alle planetene. Har dere en kikkert, ser dere fire små måner på rad – de samme Galileo så i 1610.', mk: 'Најголемата планета. Со двоглед се гледаат четири мали месечини во ред – истите што ги видел Галилео во 1610.', en: 'The biggest planet of all. With binoculars you can see four little moons in a row – the same ones Galileo saw in 1610.' } },
    { id: 'saturn', e: '💫', n: { no: 'Saturn', mk: 'Сатурн', en: 'Saturn' },
      f: { no: 'Ringene er is og stein, og de er bare noen titalls meter tykke – tynnere enn et ark i forhold til hvor brede de er.', mk: 'Прстените се мраз и камен, дебели само десетина метри – потенки од лист хартија во однос на ширината.', en: 'The rings are ice and rock, only tens of metres thick – thinner than a sheet of paper for how wide they are.' } },
    { id: 'mars', e: '🔴', n: { no: 'Mars', mk: 'Марс', en: 'Mars' },
      f: { no: 'Den røde planeten er rød fordi sanden der er rusten. Støvstormer kan dekke hele kloden i ukevis.', mk: 'Црвената планета е црвена затоа што песокта таму е зарѓана. Прашни бури можат да ја покријат цела со недели.', en: 'The red planet is red because the sand there is rusty. Dust storms can cover the whole globe for weeks.' } },
    { id: 'mercury', e: '☄️', n: { no: 'Merkur', mk: 'Меркур', en: 'Mercury' },
      f: { no: 'Nærmest sola og raskest av alle. Et år der varer bare 88 dager, så dere ser den bare i korte perioder.', mk: 'Најблиску до сонцето и најбрза од сите. Годината таму трае само 88 дена, затоа ретко се гледа.', en: 'Closest to the Sun and the fastest of them all. A year there lasts just 88 days, so it only shows up briefly.' } },
    { id: { ra: 10.685, dec: 41.269 }, e: '🌌', photo: 'andromeda', n: { no: 'Andromedagalaksen', mk: 'Галаксијата Андромеда', en: 'The Andromeda Galaxy' },
      f: { no: 'Nabogalaksen vår, med tusen milliarder soler. Lyset dere ser dro hjemmefra for 2,5 millioner år siden – det er det fjerneste øyet klarer alene.', mk: 'Нашата соседна галаксија, со илјада милијарди сонца. Светлината што ја гледате тргнала пред 2,5 милиони години.', en: 'Our neighbour galaxy, with a thousand billion suns. The light you see left home 2.5 million years ago – the furthest the naked eye can reach.' } },
    { id: { ra: 83.822, dec: -5.391 }, e: '🔭', n: { no: 'Orionstjernetåken', mk: 'Маглината во Орион', en: 'The Orion Nebula' },
      f: { no: 'En fødestue for stjerner, midt i sverdet til Orion. Akkurat nå lages det nye soler der inne.', mk: 'Породилиште за ѕвезди, во мечот на Орион. Токму сега таму се создаваат нови сонца.', en: 'A nursery for stars, in the middle of Orion\u2019s sword. New suns are being made in there right now.' } },
    { id: { ra: 56.75, dec: 24.117 }, e: '🌠', n: { no: 'Sjustjerna', mk: 'Влашките (Плејади)', en: 'The Pleiades' },
      f: { no: 'Sju søstre tett i tett. Klarer dere å telle seks med øyet, har dere gode øyne – i kikkert blir det hundrevis.', mk: 'Седум сестри една до друга. Ако изброите шест со око, имате добри очи – со двоглед се стотици.', en: 'Seven sisters huddled together. If you can count six with the naked eye you have good eyes – binoculars show hundreds.' } },
    { id: { ra: 314.75, dec: 44.367 }, e: '🗺️', photo: 'nordamerika', n: { no: 'Nord-Amerika-tåken', mk: 'Маглината Северна Америка', en: 'The North America Nebula' },
      f: { no: 'En glødende gassky i Svanen, formet akkurat som kartet over Amerika. Øyet ser den ikke – kameraet gjør det.', mk: 'Светлечки облак гас во Лебед, обликуван како картата на Америка. Окото не ја гледа – камерата да.', en: 'A glowing cloud of gas in Cygnus, shaped just like the map of America. The eye cannot see it – a camera can.' } },
    { id: { ra: 37.955, dec: 89.264 }, e: '🧭', n: { no: 'Polarstjerna', mk: 'Северница', en: 'The North Star' },
      f: { no: 'Den står nesten helt stille mens resten av himmelen snurrer rundt den. Finner dere den, vet dere hvor nord er.', mk: 'Стои речиси неподвижно додека целото небо се врти околу неа. Ако ја најдете, го знаете северот.', en: 'It stands almost still while the rest of the sky spins around it. Find it and you know where north is.' } },
    { id: { ra: 200.981, dec: 54.925 }, e: '🥄', n: { no: 'Karlsvogna', mk: 'Голема Мечка', en: 'The Big Dipper' },
      f: { no: 'Sju stjerner som en kjele med skaft. De to fremste peker rett på Polarstjerna hvis dere følger linja fem ganger videre.', mk: 'Седум ѕвезди како тенџере со рачка. Предните две покажуваат право кон Северница.', en: 'Seven stars like a pan with a handle. The two front ones point straight at the North Star if you follow the line five times on.' } },
    { id: { ra: 10.127, dec: 56.537 }, e: '✴️', n: { no: 'Cassiopeia', mk: 'Касиопеја', en: 'Cassiopeia' },
      f: { no: 'Fem stjerner som en stor W. Den ligger rett overfor Karlsvogna, på andre siden av Polarstjerna.', mk: 'Пет ѕвезди како големо W. Лежи спроти Голема Мечка, од другата страна на Северница.', en: 'Five stars shaped like a big W. It sits opposite the Big Dipper, on the other side of the North Star.' } },
    { id: { ra: 101.287, dec: -16.716 }, e: '💎', n: { no: 'Sirius', mk: 'Сириус', en: 'Sirius' },
      f: { no: 'Den sterkeste stjerna på hele himmelen. Står den lavt, blinker den i rødt, grønt og blått – det er lufta som splitter lyset.', mk: 'Најсилната ѕвезда на целото небо. Кога е ниско, трепка црвено, зелено и сино – воздухот ја дели светлината.', en: 'The brightest star in the whole sky. Low down it flashes red, green and blue – that is the air splitting the light.' } },
    { id: { ra: 279.235, dec: 38.784 }, e: '🔷', n: { no: 'Vega', mk: 'Вега', en: 'Vega' },
      f: { no: 'En av de tre i Sommertrekanten. Den snurrer så fort rundt seg selv at den er klemt flat i endene.', mk: 'Една од трите во Летниот триаголник. Се врти толку брзо околу себе што е спљосната.', en: 'One of the three in the Summer Triangle. It spins so fast that it is squashed flat at the ends.' } },
    { id: { ra: 213.915, dec: 19.182 }, e: '🟠', n: { no: 'Arktur', mk: 'Арктур', en: 'Arcturus' },
      f: { no: 'Stor, oransje og rolig. Følg buen i skaftet på Karlsvogna videre, så treffer dere den.', mk: 'Голема, портокалова и мирна. Следете ја кривата на рачката од Голема Мечка и ќе ја погодите.', en: 'Big, orange and calm. Follow the curve of the Big Dipper\u2019s handle onwards and you land on it.' } },
    { id: { ra: 79.172, dec: 45.998 }, e: '🟡', n: { no: 'Kapella', mk: 'Капела', en: 'Capella' },
      f: { no: 'Ser ut som én stjerne, men er egentlig fire som danser rundt hverandre. Den står høyt hele vinteren.', mk: 'Изгледа како една ѕвезда, а всушност се четири што танцуваат една околу друга. Високо е цела зима.', en: 'Looks like one star but is really four dancing around each other. It rides high all winter.' } }
  ];
  function skyName(o) { return o.n[S.lang] || o.n.no; }
  function skyFact(o) { return o.f[S.lang] || o.f.no; }
  function skyGeo() {
    if (S.skyPlace === 'ohrid') return { lat: SKY_SPOT.ohrid.lat, lon: SKY_SPOT.ohrid.lon, far: true };
    if (S.geo) return { lat: S.geo.lat, lon: S.geo.lon, far: false };
    return { lat: SKY_SPOT.oslo.lat, lon: SKY_SPOT.oslo.lon, far: false, guess: true };
  }
  function skyDirName(az) {
    var K = ['skN', 'skNE', 'skE', 'skSE', 'skS', 'skSW', 'skW', 'skNW'];
    return t(K[Math.round(norm360(az) / 45) % 8]);
  }
  function norm360(d) { d = d % 360; return d < 0 ? d + 360 : d; }
  // Barnemål: en knyttneve på strak arm dekker omtrent ti grader av himmelen
  function skyFists(alt) {
    var n = Math.round(alt / 10);
    if (n < 1) n = 1;
    return n + ' ' + (n === 1 ? t('skFist') : t('skFists'));
  }
  function skyClock(d) { return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }

  // Skydekke time for time fra Open-Meteo (CC BY 4.0) – samme kilde som været på Hjem
  var SKYWX = { at: 0, key: '', times: null, cloud: null };
  function loadSkyWx() {
    var g = skyGeo(), key = g.lat + ',' + g.lon;
    if (SKYWX.key === key && Date.now() - SKYWX.at < 30 * 60000) return;
    SKYWX.key = key; SKYWX.at = Date.now();
    fetch('https://api.open-meteo.com/v1/forecast?latitude=' + g.lat + '&longitude=' + g.lon + '&hourly=cloud_cover&forecast_days=2&timeformat=unixtime&timezone=UTC')
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.hourly || !d.hourly.time) throw new Error('wx');
        SKYWX.times = d.hourly.time; SKYWX.cloud = d.hourly.cloud_cover;
        if (S.tab === 'lists' && S.listTab === 'sky') render();
      })
      .catch(function () { SKYWX.at = 0; });
  }
  function skyCloudAt(date) {
    if (!SKYWX.times || !SKYWX.cloud) return null;
    var want = Math.round(date.getTime() / 1000), i, bestI = -1, bestD = 1e12, dd;
    for (i = 0; i < SKYWX.times.length; i++) {
      dd = Math.abs(SKYWX.times[i] - want);
      if (dd < bestD) { bestD = dd; bestI = i; }
    }
    if (bestI < 0 || bestD > 5400) return null;
    var c = SKYWX.cloud[bestI];
    return c == null ? null : c;
  }
  function skyCloudTxt(c) { return c == null ? '' : c < 30 ? '☀️ ' + t('skClear') : c < 70 ? '⛅ ' + t('skSome') : '☁️ ' + t('skCloud'); }

  // Ett gjennomløp av natta: høyde og retning for alt i katalogen, hvert 20. minutt
  function skyScan() {
    var g = skyGeo(), now = new Date();
    var key = g.lat + ',' + g.lon + ',' + Math.floor(now.getTime() / 600000);
    if (S.skyC && S.skyC.key === key) return S.skyC;
    var dk = SKY.darkness(g.lat, g.lon, now);
    var res = { key: key, dark: dk, list: [], geo: g };
    var st = [], i, j, t0, r, cur, n, step = 20 * 60000;
    for (j = 0; j < SKYOBJ.length; j++) st.push({ o: SKYOBJ[j], top: null, from: null, to: null });
    if (dk) {
      n = Math.round((dk.end.getTime() - dk.start.getTime()) / step);
      for (i = 0; i <= n; i++) {
        t0 = new Date(dk.start.getTime() + i * step);
        for (j = 0; j < SKYOBJ.length; j++) {
          r = SKY.look(SKYOBJ[j].id, g.lat, g.lon, t0);
          cur = st[j];
          if (!cur.top || r.alt > cur.top.alt) cur.top = { alt: r.alt, az: r.az, at: t0 };
          if (r.alt >= 15) { if (!cur.from) cur.from = t0; cur.to = t0; }
        }
      }
    }
    res.list = st; S.skyC = res; return res;
  }
  // Kveldens mål: noe som står høyt nok, og et nytt hvert døgn
  function skyPick() {
    var sc = skyScan(), ok = [], i;
    for (i = 0; i < sc.list.length; i++) if (sc.list[i].from && sc.list[i].top.alt >= 20) ok.push(sc.list[i]);
    // Jakter dere på et bestemt kort fra Stjernejakten, er det det dere får – så lenge det er oppe
    // i natt, også om det står lavere enn det vi ellers ville foreslått
    if (S.skyWant) {
      for (i = 0; i < sc.list.length; i++) if (sc.list[i].from && skyKey(sc.list[i].o) === S.skyWant) return sc.list[i];
    }
    if (!ok.length) {
      var top = null;
      for (i = 0; i < sc.list.length; i++) if (sc.list[i].top && (!top || sc.list[i].top.alt > top.top.alt)) top = sc.list[i];
      return top;
    }
    return ok[(chDayNum() + (S.skySkip || 0)) % ok.length];
  }
  function skyNowFor(o) {
    var g = skyGeo();
    return SKY.look(o.id, g.lat, g.lon, new Date());
  }
  function skyMoonTxt() {
    var ph = SKY.moonPhase(new Date()), pct = Math.round(ph.lit * 100);
    var E = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'];
    var emo = E[Math.round(ph.age * 8) % 8];
    return { emo: emo, pct: pct, waxing: ph.waxing };
  }

  // Kompassrosa og høydemåleren. Tegnet som SVG så den er skarp på alle skjermer.
  function skyRose(az, alt) {
    var a = norm360(az), x = 70 + 46 * Math.sin(a * Math.PI / 180), y = 70 - 46 * Math.cos(a * Math.PI / 180);
    var labels = [['N', 70, 17], ['\u00D8', 125, 75], ['S', 70, 130], ['V', 15, 75]];
    if (S.lang === 'en') { labels[1][0] = 'E'; labels[3][0] = 'W'; }
    if (S.lang === 'mk') { labels[0][0] = '\u0421'; labels[1][0] = '\u0418'; labels[2][0] = '\u0408'; labels[3][0] = '\u0417'; }
    var out = '<svg class="skrose" viewBox="0 0 140 140" width="140" height="140" aria-hidden="true">' +
      '<circle cx="70" cy="70" r="58" class="skring"></circle><circle cx="70" cy="70" r="38" class="skring2"></circle>' +
      '<line x1="70" y1="12" x2="70" y2="128" class="skcross"></line><line x1="12" y1="70" x2="128" y2="70" class="skcross"></line>';
    for (var i = 0; i < labels.length; i++) out += '<text x="' + labels[i][1] + '" y="' + labels[i][2] + '" class="sklab">' + labels[i][0] + '</text>';
    out += '<g id="skarrowg"><line x1="70" y1="70" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" class="skarrow"></line>' +
      '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" class="skdot"></circle></g>' +
      '<circle cx="70" cy="70" r="4" class="skmid"></circle></svg>';
    return out;
  }
  function skyAltMeter(alt) {
    var a = alt < 0 ? 0 : alt > 90 ? 90 : alt;
    var x = 16 + 104 * Math.cos(a * Math.PI / 180), y = 118 - 104 * Math.sin(a * Math.PI / 180);
    return '<svg class="skalt" viewBox="0 0 140 140" width="140" height="140" aria-hidden="true">' +
      '<path d="M16 118 A104 104 0 0 1 120 14" class="skarc"></path>' +
      '<line x1="16" y1="118" x2="128" y2="118" class="skhoriz"></line>' +
      '<line x1="16" y1="118" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '" class="skarrow"></line>' +
      '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="7" class="skdot"></circle>' +
      '<text x="74" y="134" class="sklab">' + Math.round(alt) + '\u00B0</text></svg>';
  }

  // ---------- Stjernejakten: samlingen av alt familien har funnet pa himmelen
  // Ett kort per objekt i SKYOBJ. Kortet ligger med ryggen opp til noen trykker
  // «Vi sa den!» - da vendes det og far stjerneglans. Radene ligger i «sky_finds».
  function huntFind(key) { var r = null; (S.finds || []).forEach(function (f) { if (f.sky_key === key) r = f; }); return r; }
  function huntObj(key) { var r = null, i; for (i = 0; i < SKYOBJ.length; i++) if (skyKey(SKYOBJ[i]) === key) r = SKYOBJ[i]; return r; }
  function huntCount() { var n = 0; SKYOBJ.forEach(function (o) { if (huntFind(skyKey(o))) n++; }); return n; }
  function huntPlanets() {
    var n = 0, tot = 0;
    SKYOBJ.forEach(function (o) { if (typeof o.id === 'string') { tot++; if (huntFind(skyKey(o))) n++; } });
    return { n: n, tot: tot };
  }
  // Lagrer funnet. Forste funn teller - en rad per familie per objekt (unique i basen).
  function huntSave(o) {
    if (!o || !S.family || !S.me) return Promise.resolve(null);
    var key = skyKey(o);
    if (huntFind(key)) return Promise.resolve(null);
    var pl0 = huntPlanets(), all0 = huntCount();
    var row = { family_id: S.family.id, sky_key: key, sky_name: o.n.no, emoji: o.e, found_by: S.me.id, found_on: ymd(new Date()) };
    // on_conflict må peke på den unike nøkkelen – ellers ser PostgREST bare id, og to enheter som
    // trykker samtidig gir 409 i stedet for én rad
    return api('POST', '/rest/v1/sky_finds?on_conflict=family_id,sky_key', row, { Prefer: 'resolution=merge-duplicates,return=representation' })
      .then(function (r) {
        if (!huntFind(key)) (S.finds = S.finds || []).unshift((r && r[0]) || row);
        S.huntNew = key;
        var pl1 = huntPlanets(), all1 = huntCount();
        render();
        setTimeout(function () {
          if (all1 >= SKYOBJ.length && all0 < SKYOBJ.length) burst('\uD83C\uDF0C', 14, t('huBadge') + ' ' + t('huAllSky'));
          else if (pl1.n >= pl1.tot && pl0.n < pl0.tot) burst('\uD83E\uDE90', 12, t('huBadge') + ' ' + t('huPlanets'));
          else toast(t('huNew') + ' ' + o.e + ' ' + skyName(o));
        }, 500);
        // Vendingen skal bare skje en gang, ikke hver gang skjermen tegnes pa nytt
        setTimeout(function () { S.huntNew = ''; }, 1800);
        return null;
      }, function () { return null; });
  }
  // Samlingen: 16 kort i rutenett, med merke for planetene og for hele himmelen
  function huntGrid() {
    var done = huntCount(), tot = SKYOBJ.length, pl = huntPlanets();
    var pct = Math.max(0, Math.min(100, Math.round(done / tot * 100)));
    var out = '<div class="card hucard"><h2>\uD83C\uDFC5 ' + esc(t('huTitle')) + '</h2>' +
      '<div class="mute">' + done + ' ' + esc(t('huOf')) + ' ' + tot + ' ' + esc(t('huFound')) + '</div>' +
      '<div class="jar hujar"><i style="width:' + pct + '%"></i></div>';
    out += done
      ? '<div class="mute humini">' + esc(t('huHint')) + '</div>'
      : '<div class="hufirst"><b>' + esc(t('huFirstT')) + '</b><div class="mute">' + esc(t('huFirstS')) + '</div></div>';
    out += '<div class="hugrid">' + SKYOBJ.map(function (o) {
      var key = skyKey(o), f = huntFind(key);
      return '<button class="hutile' + (f ? ' on' : '') + (S.huntNew === key ? ' hunew' : '') + '" data-act="hucard" data-k="' + esc(key) + '">' +
        '<span class="huemo">' + esc(f ? o.e : '?') + '</span>' +
        '<span class="hun">' + esc(skyName(o)) + '</span></button>';
    }).join('') + '</div>';
    out += '<div class="wrapflex hubadges">' +
      '<span class="hubadge' + (pl.n >= pl.tot ? ' on' : '') + '">\uD83E\uDE90 ' + esc(t('huPlanets')) + ' ' + pl.n + '/' + pl.tot + '</span>' +
      '<span class="hubadge' + (done >= tot ? ' on' : '') + '">\uD83C\uDF0C ' + esc(t('huAllSky')) + ' ' + done + '/' + tot + '</span></div>';
    if (done >= tot) out += '<div class="hudone">' + esc(t('huDone')) + '</div>';
    return out + '</div>';
  }
  // Trykk pa et kort: hvor star det i kveld, faktaet, og hvem som fant det
  function huntSheet(key) {
    var o = huntObj(key);
    if (!o) return;
    var f = huntFind(key), sc = skyScan(), ent = null, i;
    for (i = 0; i < sc.list.length; i++) if (sc.list[i].o === o) ent = sc.list[i];
    var up = !!(ent && ent.from && sc.dark);
    var where = up
      ? t('huTonight') + ' ' + skyDirName(ent.top.az) + ' \u00B7 ' + Math.round(ent.top.alt) + '\u00B0 ' + t('skAbove') + ' \u00B7 ' + t('skBest') + ' ' + skyClock(ent.top.at)
      : t('huLow');
    var own = skyOwnPhoto(key), m = f ? memberById(f.found_by) : null;
    var pic = own ? '<div class="pic skpic">' + pimg(own.image_path, 'pimg') + '</div>'
      : (o.photo ? '<div class="pic skpic"><img class="pimg" alt="' + esc(skyName(o)) + '" src="foto/' + esc(o.photo) + '.jpg"></div>' : '');
    sheet('<button class="x" data-act="closesheet" aria-label="' + esc(t('close')) + '">\u2715</button>' +
      '<div class="husheet' + (f ? ' on' : '') + '">' +
      '<div class="huemo2">' + esc(f ? o.e : '?') + '</div>' +
      '<b class="skname">' + esc(skyName(o)) + '</b>' +
      (f ? '<div class="mute">\u2B50 ' + esc(t('huBy')) + ' ' + esc(m ? m.name : t('huSomeone')) + ' \u00B7 ' + esc(f.found_on) + '</div>'
         : '<div class="mute">' + esc(t('huLocked')) + '</div>') +
      '<div class="huwhere">' + esc(where) + '</div>' +
      '<p class="skfact">' + esc(skyFact(o)) + '</p>' + pic +
      (up ? '<button class="pri big hubtn" data-act="huhunt" data-k="' + esc(key) + '">' + esc(t('huHunt')) + '</button>' : '') +
      '</div>', 'husky');
    loadImages();
  }

  function skyView() {
    var out = backBar(), sc = skyScan(), g = sc.geo, pick = skyPick();
    var places = [['here', 'skHere'], ['ohrid', 'skOhrid']];
    var head = '<div class="card skplace"><span class="mute">' + esc(t('skWhere')) + '</span><div class="wrapflex">' +
      places.map(function (p) { return '<button class="chip ' + ((S.skyPlace === 'ohrid' ? 'ohrid' : 'here') === p[0] ? 'on' : '') + '" data-act="skplace" data-p="' + p[0] + '">' + esc(t(p[1])) + '</button>'; }).join('') + '</div>' +
      (g.guess ? '<div class="mute skmini">' + esc(t('skNoGeo')) + '</div>' : '') + '</div>';
    // Lyse netter: ingen kveldsobjekt, men samlingen skal fortsatt vaere her
    if (!sc.dark) return out + '<div class="card skcard"><span class="mute">' + esc(t('skTitle')) + '</span><div class="skemo">\u2600\uFE0F</div><b>' + esc(t('skLight')) + '</b></div>' + huntGrid() + head;

    var now = new Date(), dark = now >= sc.dark.start && now <= sc.dark.end;
    var nw = pick ? skyNowFor(pick.o) : null;
    var showAz = nw && nw.alt > 2 ? nw.az : pick.top.az;
    var showAlt = nw && nw.alt > 2 ? nw.alt : pick.top.alt;
    var cloud = skyCloudTxt(skyCloudAt(pick.top.at));
    var mo = skyMoonTxt();

    out += '<div class="card skcard">' +
      '<span class="mute">' + esc(t('skTitle')) + (cloud ? ' \u00B7 ' + esc(cloud) : '') + '</span>' +
      '<div class="skemo">' + esc(pick.o.e) + '</div>' +
      '<b class="skname">' + esc(skyName(pick.o)) + '</b>';
    if (pick.from) {
      out += '<div class="skwhere">' + esc(t('skLook')) + ' <b>' + esc(skyDirName(showAz)) + '</b>, ' +
        '<b>' + Math.round(showAlt) + '\u00B0</b> ' + esc(t('skAbove')) + ' \u2013 ' + esc(skyFists(showAlt)) + '</div>' +
        '<div class="skdials">' + skyRose(showAz, showAlt) + skyAltMeter(showAlt) + '</div>' +
        '<div class="mute skwhen">' + (nw && nw.alt >= 15 && dark ? esc(t('skUpNow')) + ' \u00B7 ' : '') +
        esc(t('skVis')) + ' ' + esc(skyClock(pick.from)) + '\u2013' + esc(skyClock(pick.to)) +
        ' \u00B7 ' + esc(t('skBest')) + ' ' + esc(skyClock(pick.top.at)) + '</div>' +
        (dark ? '' : '<div class="mute skwhen">' + esc(t('skDarkAt')) + ' ' + esc(skyClock(sc.dark.start)) + '</div>') +
        '<div id="skturn" class="skturn hide"></div>' +
        (S.skyCompass ? '' : '<button class="big skcomp" data-act="skcompass">' + esc(t('skCompass')) + '</button>');
    } else {
      out += '<div class="skwhere">' + esc(t('skLow')) + '</div>';
    }
    out += '<p class="skfact">' + esc(skyFact(pick.o)) + '</p>';
    // Har familien tatt bilde av dette selv, vinner deres eget over det som følger med appen
    var own = skyOwnPhoto(skyKey(pick.o));
    if (own) out += '<div class="mute skmini">\uD83D\uDCF7 ' + esc(t('alOurs')) + '</div>' +
      '<div class="pic skpic" data-act="alpic" data-id="' + own.id + '">' + pimg(own.image_path, 'pimg') + '</div>';
    else if (pick.o.photo) out += '<div class="mute skmini">\uD83D\uDCF7 ' + esc(t('skOurs')) + '</div>' +
      '<div class="pic skpic" data-act="sky" data-f="' + esc(pick.o.photo) + '"><img class="pimg" alt="' + esc(skyName(pick.o)) + '" src="foto/' + esc(pick.o.photo) + '.jpg"></div>';
    // Jakter dere pa et bestemt kort fra samlingen, star det her - med vei tilbake
    if (S.skyWant && skyKey(pick.o) === S.skyWant) out += '<div class="huwant">\uD83C\uDFAF ' + esc(t('huWant')) +
      ' <b>' + esc(skyName(pick.o)) + '</b> \u00B7 <button class="hulink" data-act="huoff">' + esc(t('huWantOff')) + '</button></div>';
    out += '<div class="row tprow"><button class="grow" data-act="sknext">\uD83D\uDD04 ' + esc(t('skNext')) + '</button>' +
      '<button class="grow pri" data-act="skseen" style="margin-left:8px">\u2728 ' + esc(t('skSeen')) + '</button></div>';
    if (S.skySeen) {
      out += '<div class="card skseen"><span class="mute">' + esc(t('skSeenWho')) + '</span><div class="wrapflex">' +
        kids().map(function (k) { return '<button class="chip" data-act="skstar" data-id="' + k.id + '">' + esc(k.avatar + ' ' + k.name) + '</button>'; }).join('') +
        (kids().length ? '' : '<span class="mute">' + esc(t('noKids')) + '</span>') + '</div></div>';
    }
    out += '</div>';

    out += huntGrid();

    out += '<div class="card skmoon"><span class="mute">' + esc(t('skMoon')) + '</span><div class="row skmoonrow">' +
      '<div class="skmoonemo">' + mo.emo + '</div><div class="grow"><b>' + mo.pct + '% ' + esc(t('skLit')) + '</b>' +
      '<div class="mute">' + esc(mo.waxing ? t('skWax') : t('skWane')) + '</div></div></div>';
    var mn = skyNowFor({ id: 'moon' });
    out += '<div class="mute">' + (mn.alt > 0 ? esc(t('skMoonUp')) + ' ' + Math.round(mn.alt) + '\u00B0 ' + esc(t('skAbove')) + ' ' + esc(t('skLook')).toLowerCase() + ' ' + esc(skyDirName(mn.az)) : esc(t('skMoonDown'))) + '</div></div>';

    var rows = [], i, nw2;
    for (i = 0; i < sc.list.length; i++) {
      if (sc.list[i] === pick || !sc.list[i].from) continue;
      nw2 = SKY.look(sc.list[i].o.id, g.lat, g.lon, now);
      // Står den oppe nå, er det retningen nå som teller – ellers når den er høyest
      sc.list[i].now = dark && nw2.alt >= 10 ? nw2 : null;
      rows.push(sc.list[i]);
    }
    rows.sort(function (a, b) { return (b.now ? b.now.alt + 1000 : b.top.alt) - (a.now ? a.now.alt + 1000 : a.top.alt); });
    out += '<div class="card"><h2>' + esc(t('skMore')) + '</h2>';
    if (!rows.length) out += '<div class="mute">' + esc(t('skNothing')) + '</div>';
    out += rows.map(function (r) {
      var line = r.now
        ? esc(skyDirName(r.now.az)) + ' \u00B7 ' + Math.round(r.now.alt) + '\u00B0 \u00B7 ' + esc(t('skRightNow'))
        : esc(t('skComesAt')) + ' ' + esc(skyClock(r.top.at)) + ' \u00B7 ' + esc(skyDirName(r.top.az)) + ' ' + Math.round(r.top.alt) + '\u00B0';
      return '<div class="item row skitem"><span class="tpemo2">' + esc(r.o.e) + '</span><div class="grow"><b>' + esc(skyName(r.o)) + '</b>' +
        '<div class="mute">' + line + '</div></div></div>';
    }).join('') + '</div>';
    return out + head;
  }

  // Er det mørkt nå, eller blir det mørkt i løpet av to timer?
  function skyPrime() {
    var sc = skyScan();
    if (!sc.dark) return false;
    var now = Date.now();
    return now >= sc.dark.start.getTime() - 2 * 3600000 && now <= sc.dark.end.getTime();
  }

  // Lite kort på Hjem: hva er verdt å se etter i kveld
  function skyHome() {
    var sc = skyScan();
    if (!sc.dark) return '';
    var p = skyPick();
    if (!p || !p.from) return '';
    return '<button class="next sknext2" data-act="gosky"><span class="av s nx dnemo">' + esc(p.o.e) + '</span><span><b>' +
      esc(skyName(p.o)) + '</b> ' + esc(t('skHomeCard')) + ' \u00B7 ' + esc(skyDirName(p.top.az)) + ' ' + Math.round(p.top.alt) + '\u00B0</span></button>';
  }

  // Kompasset: pila snurrer når du snur deg, og lyser grønt når du peker rett på objektet.
  var skyHead = { on: false, az: 0 };
  function skyOrient(ev) {
    var h = null;
    if (ev.webkitCompassHeading != null) h = ev.webkitCompassHeading;
    else if (ev.absolute && ev.alpha != null) h = 360 - ev.alpha;
    if (h == null) return;
    skyHead.on = true;
    var gEl = document.getElementById('skarrowg'), tEl = document.getElementById('skturn');
    if (!gEl) return;
    var diff = norm360(skyHead.az - h);
    gEl.setAttribute('transform', 'rotate(' + (-h).toFixed(1) + ' 70 70)');
    var hit = diff < 12 || diff > 348;
    gEl.setAttribute('class', hit ? 'skhit' : '');
    if (tEl) { tEl.className = 'skturn'; tEl.innerHTML = hit ? t('skFound') : t('skTurn'); }
  }
  function skyAfter() {
    loadSkyWx(); tipGeo();
    var p = skyPick();
    if (p) skyHead.az = norm360(p.top.az);
    var nw = p ? skyNowFor(p.o) : null;
    if (nw && nw.alt > 2) skyHead.az = norm360(nw.az);
    if (S.skyCompass && !skyAfter.bound) {
      skyAfter.bound = true;
      window.addEventListener('deviceorientation', skyOrient, false);
    }
  }
  function skyStart() {
    var DO = window.DeviceOrientationEvent;
    if (DO && typeof DO.requestPermission === 'function') {
      DO.requestPermission().then(function (r) {
        if (r === 'granted') { S.skyCompass = true; render(); } else toast(t('err'));
      }).catch(function () { toast(t('err')); });
      return;
    }
    S.skyCompass = true; render();
  }

  // ---------- Kalender
  function calendar() {
    var today = ymd(new Date());
    var out = '<form class="card" id="addev"><h2>' + esc(t('what')) + '</h2><input id="evtitle" placeholder="' + esc(t('what')) + '" autocomplete="off" style="margin-bottom:10px">' +
      '<div class="row" style="margin-bottom:10px"><input class="grow" type="date" id="evday" value="' + today + '"><input class="grow" type="time" id="evtime" placeholder="' + esc(t('time')) + '"></div>' +
      '<select id="evwho" style="margin-bottom:10px"><option value="">' + esc(t('who')) + '</option>' + S.members.filter(function (m) { return m.role !== 'home'; }).map(function (m) { return '<option value="' + m.id + '">' + esc(m.avatar + ' ' + m.name) + '</option>'; }).join('') + '</select>' +
      '<button class="pri big" type="submit">' + esc(t('save')) + '</button></form>';
    var upcoming = S.events.filter(function (e) { return e.day >= today; });
    out += '<div class="card">' + (upcoming.length ? upcoming.map(evRow).join('') : '<div class="mute">' + esc(t('noEvents')) + '</div>') + '</div>';
    return out;
  }

  // ---------- Stjerner
  function stars() {
    var ks = kids();
    if (!ks.length) return '<div class="card mute">' + esc(t('noKids')) + '</div>';
    return ks.map(function (k) {
      var n = starsFor(k.id); var g = null;
      S.goals.forEach(function (x) { if (x.kid_id === k.id) g = x; });
      var goal = g ? g.goal : 20; var pct = Math.max(0, Math.min(100, Math.round(n / goal * 100)));
      var out = '<div class="card"><div class="row">' + av(k, 'l') + '<div class="grow"><h2 style="margin:0">' + esc(k.name) + '</h2><div class="starbig">' + n + ' ⭐</div></div></div>' +
        '<div class="jar"><i style="width:' + pct + '%"></i></div><div class="mute">' + (n >= goal ? esc(t('reached')) : n + ' ' + esc(t('of')) + ' ' + goal + ' · ' + (goal - n) + ' ' + esc(t('left'))) + (g && g.prize ? ' · 🎁 ' + esc(g.prize) : '') + '</div>';
      if (isAdult()) {
        out += '<div class="wrapflex" style="margin-top:12px">' + [1, 2, 3, 5].map(function (d) { return '<button class="chip" data-act="star" data-id="' + k.id + '" data-n="' + d + '">+' + d + ' ⭐</button>'; }).join('') +
          '<button class="chip" data-act="star" data-id="' + k.id + '" data-n="-1">−1</button></div>' +
          '<details style="margin-top:10px"><summary class="mute">🎁 ' + esc(t('prize')) + '</summary><div class="row" style="margin-top:8px"><input class="grow" id="prize-' + k.id + '" value="' + esc(g ? g.prize : '') + '" placeholder="' + esc(t('prize')) + '"><input style="width:90px" type="number" min="1" id="goal-' + k.id + '" value="' + goal + '"></div>' +
          '<div class="row" style="margin-top:8px"><button class="pri grow" data-act="savegoal" data-id="' + k.id + '">' + esc(t('save')) + '</button><button class="grow" data-act="resetgoal" data-id="' + k.id + '">' + esc(t('reset')) + '</button></div></details>';
      }
      var recent = S.log.filter(function (x) { return x.kid_id === k.id; }).slice(0, 4);
      if (recent.length) out += '<div style="margin-top:10px">' + recent.map(function (x) { return '<div class="mute">' + (x.delta > 0 ? '+' : '') + x.delta + ' ⭐ ' + esc(x.reason || '') + '</div>'; }).join('') + '</div>';
      return out + '</div>';
    }).join('');
  }

  // ---------- Innstillinger
  // Én linje på Hjem og Kamera: strømmen lever, Safari spør ikke igjen så lenge fanen er åpen
  function camPill() {
    var M = window.F_MEDIA; if (!M || !M.ready()) return '';
    return '<div class="campill" id="campill"><i class="camdot" aria-hidden="true"></i><span class="camtxt">' + esc(t('camReady')) + '</span>' +
      '<button class="camtipb" data-act="camtip" aria-label="i">ⓘ</button>' +
      (M.busy() ? '' : '<button class="camoff" data-act="camoff">' + esc(t('camOff')) + '</button>') + '</div>' +
      (S.camTip ? '<div class="camtip">' + esc(t('camTip')) + '</div>' : '');
  }
  function keepCard() {
    var M = window.F_MEDIA; if (!M || !(IOS || S.me.role === 'home')) return '';
    var on = M.keep();
    return '<div class="card"><h2>📷 ' + esc(t('keepCam')) + '</h2><p class="mute">' + esc(t('keepCamSub')) + '</p>' +
      '<div class="wrapflex"><button class="chip ' + (on ? 'on' : '') + '" data-act="keepcam" data-on="1">' + esc(t('keepOn')) + '</button>' +
      '<button class="chip ' + (on ? '' : 'on') + '" data-act="keepcam" data-on="0">' + esc(t('keepOff')) + '</button></div></div>';
  }
  function settings() {
    var out = '<div class="row top"><h1 class="grow">' + esc(t('set')) + '</h1><button class="ghost" data-tab="home">✕</button></div>';
    out += '<div class="card"><h2>' + esc(t('lang')) + '</h2><div class="wrapflex">' + LANGS.map(function (l) { return '<button class="chip ' + (S.lang === l[0] ? 'on' : '') + '" data-act="lang" data-l="' + l[0] + '">' + l[1] + '</button>'; }).join('') + '</div></div>';
    out += keepCard();
    var nMem = S.members.filter(function (m) { return m.user_id; }).length;
    out += '<div class="card secpanel"><h2>' + esc(t('secTitle')) + '</h2><ul><li>' + esc(t('secRls')) + '</li><li>' + esc(t('secAnon')) + '</li><li>' + esc(t('secTrack')) + '</li></ul><p class="mute">' + nMem + ' ' + esc(t('secMem')) + '</p>' +
      (isAdult() ? '<button class="big" data-act="newcode">🔄 ' + esc(t('newCode')) + '</button>' : '') + '</div>';
    out += '<form class="card" id="meform"><h2>' + esc(t('me')) + '</h2><div class="row" style="margin-bottom:10px"><button type="button" class="ghost" data-act="cycleav" style="padding:0">' + av(S.me, 'l') + '</button><input class="grow" id="myname" value="' + esc(S.me.name) + '"></div>' + facePick(S.me) +
      (S.me.role !== 'home' ? '<div class="mute">' + esc(t('ftLabel')) + '</div><input id="myft" value="' + esc(S.me.facetime || '') + '" style="margin-bottom:10px" inputmode="tel">' : '') +
      '<button class="pri big" type="submit">' + esc(t('save')) + '</button></form>';
    if (isAdult()) {
      out += '<div class="card"><h2>' + esc(t('family')) + '</h2>' + S.members.map(function (m) {
        return '<div class="item row">' + av(m, 's') + '<div class="grow"><b>' + esc(m.name) + '</b> <span class="mute">' + esc(t(m.role === 'home' ? 'homeR' : m.role)) + (m.facetime ? ' · 📞' : '') + '</span></div>' +
          (!m.user_id && m.role !== 'home' ? '<button class="chip" data-act="invitem" data-id="' + m.id + '">📤 ' + esc(t('invPerson')) + '</button>' : '') +
          (m.id !== S.me.id ? '<button class="ghost" data-act="editm" data-id="' + m.id + '">✏️</button>' : '') + '</div>';
      }).join('') + '<div id="editbox"></div><button class="big" data-act="newm" style="margin-top:10px">' + esc(t('addPerson')) + '</button></div>';
    }
    if (isAdult() || S.me.role === 'home') out += inviteCard();
    if (isAdult()) out += betaCard();
    if (isAdult()) {
      out += '<button class="big" data-act="newcode" style="margin-bottom:14px">🔄 ' + esc(t('newCode')) + '</button>';
    }
    out += '<div class="card"><h2>' + esc(t('camera')) + '</h2><p class="mute">' + esc(t('cameraTxt')) + '</p><a href="' + MONITOR + '"><button class="big">' + esc(t('open')) + ' →</button></a></div>';
    out += '<button class="big ghost" data-act="leave">' + esc(t('leave')) + '</button>';
    return out;
  }
  function facePick(m) {
    if (!m.id) return '';
    return '<label class="facepick' + (m.photo ? '' : ' want') + '">' + esc(m.photo ? t('facePic') : t('alAddFace')) +
      '<input type="file" accept="image/*" class="hide facepic" data-id="' + m.id + '"></label>' +
      (m.photo ? '' : '<div class="mute facetip">' + esc(t('alFaceTip')) + '</div>');
  }
  function memberForm(m) {
    m = m || { name: '', role: 'kid', avatar: '👧', facetime: '', color: COLORS[S.members.length % COLORS.length] };
    return '<form id="mform" data-id="' + (m.id || '') + '" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--line)">' +
      '<div class="row" style="margin-bottom:10px"><button type="button" class="ghost" data-act="cycleav2" style="padding:0">' + av(m, 'l') + '</button><input class="grow" id="mname" placeholder="' + esc(t('name')) + '" value="' + esc(m.name) + '"></div>' + facePick(m) +
      '<input type="hidden" id="mavatar" value="' + esc(m.avatar) + '"><input type="hidden" id="mcolor" value="' + esc(m.color) + '">' +
      '<select id="mrole" style="margin-bottom:10px">' + ['kid', 'adult', 'grand', 'home'].map(function (r) { return '<option value="' + r + '"' + (m.role === r ? ' selected' : '') + '>' + esc(t(r === 'home' ? 'homeR' : r)) + '</option>'; }).join('') + '</select>' +
      '<input id="mft" placeholder="' + esc(t('ftLabel')) + '" value="' + esc(m.facetime || '') + '" style="margin-bottom:10px">' +
      (m.id && m.role === 'kid' ? '<label class="row" style="margin-bottom:12px"><input type="checkbox" id="mloc" style="width:26px;height:26px"' + (m.loc_allowed ? ' checked' : '') + '><span class="grow">' + esc(t('locAllow')) + '</span></label>' : '') +
      '<div class="row"><button class="pri grow" type="submit">' + esc(t('save')) + '</button>' + (m.id ? '<button type="button" class="grow" data-act="delm" data-id="' + m.id + '">' + esc(t('del')) + '</button>' : '') + '<button type="button" class="grow" data-act="closem">' + esc(t('cancel')) + '</button></div></form>';
  }

  // ------------------------------------------------------------------ Første gang: lag eller bli med
  function onboarding() {
    var o = S.onb; var out = '<div class="wrap" style="max-width:560px"><div class="wrapflex" style="-webkit-justify-content:flex-end;justify-content:flex-end">' +
      LANGS.map(function (l) { return '<button class="chip ' + (S.lang === l[0] ? 'on' : '') + '" data-act="lang" data-l="' + l[0] + '">' + l[1] + '</button>'; }).join('') + '</div>';
    if (o.mode === 'start') {
      out += '<div style="font-size:76px;margin-top:20px">🏡</div><h1 style="font-size:42px;margin:6px 0">' + esc(t('welcome')) + '</h1><p class="mute" style="font-size:17px;margin-bottom:26px">' + esc(t('sub')) + '</p>' +
        '<button class="pri big" data-act="mode" data-m="create">' + esc(t('create')) + '</button><div style="height:12px"></div><button class="big" data-act="mode" data-m="join">' + esc(t('haveCode')) + '</button>';
    } else if (o.mode === 'create') {
      o.others = o.others || [];
      out += '<h1 class="top">' + esc(t('create')) + '</h1><form id="createf"><div class="mute">' + esc(t('famName')) + '</div><input id="famname" placeholder="Familien …" style="margin-bottom:12px" value="' + esc(o.famName || '') + '">' +
        '<div class="mute">' + esc(t('myName')) + '</div><input id="myname0" placeholder="Aleksander" style="margin-bottom:16px" value="' + esc(o.myName || '') + '">' +
        '<h2>' + esc(t('others')) + '</h2>' + o.others.map(function (p, i) {
          return '<div class="row" style="margin-bottom:8px">' + av(p) + '<input class="grow oname" data-i="' + i + '" placeholder="' + esc(t(p.role)) + '" value="' + esc(p.name) + '"><button type="button" class="ghost" data-act="rmother" data-i="' + i + '">✕</button></div>';
        }).join('') +
        '<div class="wrapflex" style="margin-bottom:18px"><button type="button" class="chip" data-act="addother" data-r="kid">' + esc(t('addKid')) + '</button><button type="button" class="chip" data-act="addother" data-r="adult">' + esc(t('addAdult')) + '</button><button type="button" class="chip" data-act="addother" data-r="grand">' + esc(t('addGrand')) + '</button></div>' +
        '<button class="pri big" type="submit">' + esc(t('go')) + '</button></form><div style="height:10px"></div><button class="big" data-act="mode" data-m="start">' + esc(t('back')) + '</button>';
    } else if (o.mode === 'join') {
      out += '<h1 class="top">' + esc(t('haveCode')) + '</h1><form id="joinf"><input id="code" maxlength="12" autocapitalize="characters" autocorrect="off" placeholder="ABCD2345" value="' + esc(o.code || '') + '" style="font-size:28px;letter-spacing:4px;text-align:center;margin-bottom:14px">' +
        '<button class="pri big" type="submit">' + esc(t('find')) + '</button></form><div style="height:10px"></div><button class="big" data-act="mode" data-m="start">' + esc(t('back')) + '</button>';
    } else if (o.mode === 'pick') {
      out += '<h1>' + esc(o.peek.family) + '</h1>';
      if (o.joinAs) out += '<button class="pri big joinas" data-act="joinas" data-id="' + o.joinAs.id + '">' + esc(t('joinAs').replace('{name}', o.joinAs.name)) + '</button>';
      out += '<h2 style="margin-top:14px">' + esc(t('whoAreYou')) + '</h2>' +
        (o.peek.open || []).map(function (m) { return '<button class="card row big" style="text-align:left" data-act="joinas" data-id="' + m.id + '">' + av({ avatar: m.avatar, color: '#ffe3d8' }) + '<div class="grow"><b>' + esc(m.name) + '</b><div class="mute">' + esc(t(m.role === 'home' ? 'homeR' : m.role)) + '</div></div></button>'; }).join('') +
        '<button class="big" data-act="joinhome" style="margin-bottom:16px">' + esc(t('isHome')) + '</button>' +
        '<div class="mute">' + esc(t('newPerson')) + '</div><form class="row" id="joinnew" style="margin-top:6px"><input class="grow" id="joinname" placeholder="' + esc(t('name')) + '"><button class="pri" type="submit">' + esc(t('join')) + '</button></form>' +
        '<div style="height:14px"></div><button class="big" data-act="mode" data-m="join">' + esc(t('back')) + '</button>';
    }
    return out + '</div>';
  }
  function bindOnb() {}
  function findFamily(code) {
    code = (code || '').trim().toUpperCase();
    if (code.length < 6) return;
    S.onb.code = code;
    rpc('peek_invite', { p_code: code }).then(function (r) {
      if (!r) { toast(t('badCode')); S.onb.mode = 'join'; render(); return; }
      S.onb.mode = 'pick'; S.onb.peek = r; S.onb.joinAs = null;
      if (S.onb.som) (r.open || []).forEach(function (p) { if (p.id === S.onb.som) S.onb.joinAs = p; });
      render();
    }).catch(function (e) { toast(t('err') + ' ' + e.message); });
  }
  function joined(fid) { if (history.replaceState) history.replaceState(null, '', SELF); return openFamily(fid); }

  // ------------------------------------------------------------------ Trykk og skjema (én lytter for alt)
  // Bare ekte TestFlight-lenker. Ellers kan en feilskrevet eller innlimt lenke bli
  // delt videre til hele familien sammen med familiekoden (G5).
  function tfOk(u) { return /^https:\/\/testflight\.apple\.com\//.test(u); }
  function run(p) { if (S.busy) return; S.busy = true; Promise.resolve(p).catch(function (e) { toast(t('err') + (e && e.message ? ' (' + e.message + ')' : '')); }).then(function () { S.busy = false; }); }
  function refreshNow() { return loadAll().then(function () { render(); }); }

  document.addEventListener('click', function (ev) {
    var el = ev.target;
    while (el && el !== document && !(el.getAttribute && (el.getAttribute('data-act') || el.getAttribute('data-tab') || el.getAttribute('data-noft')))) el = el.parentNode;
    if (!el || el === document) return;
    if (el.getAttribute('data-noft')) { ev.preventDefault(); toast(t('noFt')); return; }
    var tab = el.getAttribute('data-tab');
    if (tab && goNative(tab)) return;
    if (tab) { S.tab = tab; ls('tab', tab); render(); window.scrollTo(0, 0); if (tab === 'chat') scrollChat(true); return; }
    var a = el.getAttribute('data-act'), id = el.getAttribute('data-id');
    ev.preventDefault();

    if (window.FHX && FHX.click && FHX.click(a, el, id, ev) === true) return;
    if (a === 'homeSetup') { homeSetup(); return; }
    if (a === 'homeSave') { saveHome(el); return; }
    if (a === 'homeClear') { ls(homeKey(), null); presence = {}; closeSheet(); return; }
    if (a === 'keepcam') { window.F_MEDIA.setKeep(el.getAttribute('data-on') === '1'); render(); return; }
    if (a === 'camoff') { window.F_MEDIA.stopAll(); S.camTip = false; render(); return; }
    if (a === 'camtip') { S.camTip = !S.camTip; render(); return; }
    if (a === 'lang') { S.lang = el.getAttribute('data-l'); ls('lang', S.lang); if (S.me) patch('members', 'id=eq.' + S.me.id, { lang: S.lang }).catch(function () {}); render(); return; }
    if (a === 'mode') { S.onb.mode = el.getAttribute('data-m'); render(); return; }
    if (a === 'addother') { saveOnbFields(); var r = el.getAttribute('data-r'); S.onb.others.push({ name: '', role: r, avatar: r === 'kid' ? '👧' : r === 'grand' ? '👵' : '👩', color: COLORS[(S.onb.others.length + 1) % COLORS.length], lang: S.lang }); render(); return; }
    if (a === 'rmother') { saveOnbFields(); S.onb.others.splice(+el.getAttribute('data-i'), 1); render(); return; }
    if (a === 'joinas') { run(rpc('join_family', { p_code: S.onb.code, p_member_id: id, p_me: null }).then(joined)); return; }
    if (a === 'joinhome') { run(joinAsHome(S.onb.code, S.onb.peek).then(joined)); return; }

    if (a === 'gohome') {
      if (S.embed && goNative('home')) return;
      if (S.embed) { S.tab = 'home'; S.listTab = 'shop'; } else { S.tab = 'home'; ls('tab', 'home'); }
      render(); window.scrollTo(0, 0); return;
    }
    if (a === 'share' || a === 'invitem') {
      var who = a === 'invitem' ? memberById(id) : null, link = inviteLink(who);
      var txt = (who ? who.name + ': ' + t('invMsg') : t('invite')) + '\n' + t('code') + ': ' + S.family.invite_code + '\n' + link;
      if (navigator.share) { navigator.share({ title: 'Familie Hjem', text: txt, url: link }).catch(function () {}); }
      else { copy(txt); toast(t('noShare')); }
      return;
    }
    if (a === 'copycode') { copy(S.family.invite_code); return; }
    if (a === 'tfsave') {
      var inp = $('tflink'), tfv = inp ? inp.value.replace(/^\s+|\s+$/g, '') : '';
      if (tfv && !tfOk(tfv)) { toast(t('tfBad')); return; }
      ls('tfLink', tfv); toast(t('copied')); render(); return;
    }
    if (a === 'tfsend') {
      var link = (($('tflink') && $('tflink').value) || ls('tfLink') || '').replace(/^\s+|\s+$/g, '');
      if (!link) { toast(t('tfNeed')); return; }
      if (!tfOk(link)) { toast(t('tfBad')); return; }
      ls('tfLink', link);
      var txt = t('tfMsg') + '\n' + t('code') + ': ' + S.family.invite_code + '\n' + link;
      if (navigator.share) navigator.share({ title: 'Familie Hjem', text: txt, url: link }).catch(function () {});
      else { copy(txt); toast(t('copied')); }
      return;
    }
    if (a === 'newcode') { run(rpc('rotate_invite', { p_family: S.family.id }).then(function (c) { S.family.invite_code = c; render(); })); return; }
    if (a === 'full') {
      if (!IOS) { if (fsOn()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else fsGo(); return; }
      location.href = SELF + '?app=1&kode=' + S.family.invite_code; return;
    }
    if (a === 'person') { openPerson(id, firstUnseen(id)); return; }
    if (a === 'snav') { openPerson(id, +el.getAttribute('data-i')); return; }
    if (a === 'closesheet') { pend = null; chPend = null; if (/[?&]app=1/.test(location.search) && !navigator.standalone && history.replaceState) history.replaceState(null, '', SELF); closeSheet(); return; }
    if (a === 'hugto') { var he = el.getAttribute('data-e'), hm = memberById(id); clearTimeout(ST.h); burst(he, 12, t('hugSent')); run(sendMessage('text', he + ' ' + hm.name)); return; }
    if (a === 'like') { toggleLike(id); return; }
    if (a === 'pic') { tapPic(el, id); return; }
    if (a === 'sky') { sheet('<button class="x" data-act="closesheet" aria-label="' + esc(t('close')) + '">✕</button><img class="full" alt="" src="foto/' + el.getAttribute('data-f') + '.jpg">', 'light'); return; }
    if (a === 'reply' && goNative('chat')) return;
    if (a === 'gocal' && goNative('cal')) return;
    if (a === 'reply') { S.tab = 'chat'; ls('tab', 'chat'); render(); setTimeout(function () { if ($('txt')) $('txt').focus(); }, 80); return; }
    if (a === 'nextmore') { NEXTALL = true; render(); return; }
    if (a === 'gocal') { S.tab = 'lists'; S.listTab = 'cal'; render(); window.scrollTo(0, 0); return; }
    if (a === 'pspeaker') { S.speaker = id; ls('speaker', id); Array.prototype.forEach.call(document.querySelectorAll('[data-act=pspeaker]'), function (b) { b.className = 'face' + (b === el ? ' pick' : ''); }); return; }
    if (a === 'hug') { var e = el.getAttribute('data-e'); burst(e, 10, t('hugSent')); run(sendMessage('sticker', e)); return; }
    if (a === 'sticker') { burst(el.getAttribute('data-s'), 8); run(sendMessage('sticker', el.getAttribute('data-s'))); return; }
    if (a === 'speaker') { S.speaker = id; ls('speaker', id); render(); return; }
    if (a === 'lamptoggle') { var L0 = lamp(); if (!L0.is_on) burst('💡', 6); lampSave({ is_on: !L0.is_on }); return; }
    if (a === 'lampmode') { lampSave({ mode: el.getAttribute('data-m'), is_on: true }); return; }
    if (a === 'lampcolor') { lampSave({ color: el.getAttribute('data-c'), is_on: true }); return; }
    if (a === 'dnspin') { dnSpin(); return; }
    if (a === 'goalbum' && goNative('album')) return;
    if (a === 'goalbum') { S.tab = 'lists'; S.listTab = 'album'; S.album = null; ls('tab', 'lists'); render(); window.scrollTo(0, 0); return; }
    if (a === 'alopen') { S.album = id; render(); window.scrollTo(0, 0); return; }
    if (a === 'alback') { S.album = null; render(); window.scrollTo(0, 0); return; }
    if (a === 'alemo') { S.alEmo = +el.getAttribute('data-i'); render(); return; }
    if (a === 'alpic') { albumSheet(id); return; }
    if (a === 'alsky') {
      var k0 = el.getAttribute('data-k') || null;
      (S.albumPics || []).forEach(function (x) { if (x.id === id) x.sky_object = k0; });
      S.skyC = null; closeSheet();
      run(patch('album_photos', 'id=eq.' + id, { sky_object: k0 }).then(function () { toast(k0 ? t('alSkySet') : '\u2713'); return refreshNow(); }));
      return;
    }
    if (a === 'aldelpic') {
      S.albumPics = (S.albumPics || []).filter(function (x) { return x.id !== id; });
      S.skyC = null; closeSheet(); render();
      run(remove('album_photos', 'id=eq.' + id));
      return;
    }
    if (a === 'aldelalbum') {
      if (albumCount(id) && !confirm(t('alDelQ'))) return;
      S.albums = (S.albums || []).filter(function (x) { return x.id !== id; });
      S.albumPics = (S.albumPics || []).filter(function (x) { return x.album_id !== id; });
      S.album = null; render();
      run(remove('albums', 'id=eq.' + id).then(refreshNow));
      return;
    }
    if (a === 'gosky' && goNative('sky')) return;
    if (a === 'gosky') { S.tab = 'lists'; S.listTab = 'sky'; ls('tab', 'lists'); render(); window.scrollTo(0, 0); return; }
    if (a === 'sknext') { S.skySkip = (S.skySkip || 0) + 1; S.skySeen = false; render(); window.scrollTo(0, 0); return; }
    if (a === 'skplace') { S.skyPlace = el.getAttribute('data-p'); S.skyC = null; S.skySkip = 0; ls('skyPlace', S.skyPlace); loadSkyWx(); render(); window.scrollTo(0, 0); return; }
    if (a === 'skcompass') { skyStart(); return; }
    if (a === 'skseen') {
      var sp0 = skyPick();
      burst('\u2728', 10, sp0 ? skyName(sp0.o) : '');
      if (kids().length) { S.skySeen = true; render(); }
      if (sp0) huntSave(sp0.o);
      return;
    }
    if (a === 'skstar') {
      var sp1 = skyPick(), nm1 = sp1 ? skyName(sp1.o) : '';
      S.skySeen = false;
      run(insert('star_log', { family_id: S.family.id, kid_id: id, delta: 1, reason: '\uD83D\uDD2D ' + nm1, by_id: S.me.id }).then(function (r) {
        if (r) S.log.unshift(r);
        burst('\u2B50', 8, t('good') + ' +1 \u2B50'); render(); return refreshNow();
      }));
      return;
    }
    if (a === 'gomorn') { S.tab = 'lists'; S.listTab = 'morn'; ls('tab', 'lists'); render(); window.scrollTo(0, 0); return; }
    if (a === 'motick') { moTick(el.getAttribute('data-m'), el.getAttribute('data-s')); return; }
    if (a === 'gotur') { S.tab = 'lists'; S.listTab = 'tur'; ls('tab', 'lists'); render(); window.scrollTo(0, 0); return; }
    if (a === 'turdone') { turTake(id); return; }
    if (a === 'turskip') { turSkip(id); return; }
    if (a === 'turdel') {
      if (!confirm(t('tuDelQ'))) return;
      S.chores = (S.chores || []).filter(function (x) { return x.id !== id; });
      render();
      run(remove('chores', 'id=eq.' + id));
      return;
    }
    if (a === 'turemo') { tuEmoPick = (tuEmoPick + 1) % TU_EMO.length; var te = $('turemo'); if (te) te.innerHTML = TU_EMO[tuEmoPick]; return; }
    if (a === 'turevery') { tuEveryPick = +el.getAttribute('data-d') || 1; render(); return; }
    if (a === 'turwho') {
      var at0 = tuPickWho.indexOf(id);
      if (at0 >= 0) tuPickWho.splice(at0, 1); else tuPickWho.push(id);
      var keep = $('turtxt') ? $('turtxt').value : '';
      render();
      if ($('turtxt')) $('turtxt').value = keep;
      return;
    }
    if (a === 'turstart') { turStarter(); return; }
    if (a === 'gokveld') { S.tab = 'lists'; S.listTab = 'kveld'; ls('tab', 'lists'); render(); window.scrollTo(0, 0); return; }
    if (a === 'kvtick') { kvTick(el.getAttribute('data-m'), el.getAttribute('data-s')); return; }
    if (a === 'sepack') { sePack(el.getAttribute('data-m'), el.getAttribute('data-r')); return; }
    if (a === 'seedit') { S.seEdit = !S.seEdit; render(); return; }
    if (a === 'sestarter') { seStarter(); return; }
    if (a === 'seadd') { seAdd(); return; }
    if (a === 'sedel') { seDel(el.getAttribute('data-r')); return; }
    if (a === 'seemo' || a === 'semode' || a === 'sewd' || a === 'sewx' || a === 'sewho') {
      // Holder på det som alt er skrevet, så valget ikke tømmer feltene
      var sk0 = $('setxt') ? $('setxt').value : '', sk1 = $('seword') ? $('seword').value : '';
      if (a === 'seemo') seEmoPick = +el.getAttribute('data-n') || 0;
      if (a === 'semode') seModePick = el.getAttribute('data-n');
      if (a === 'sewd') seWdPick = +el.getAttribute('data-n') || 0;
      if (a === 'sewx') seWxPick = el.getAttribute('data-n');
      if (a === 'sewho') seWhoPick = el.getAttribute('data-id') || '';
      render();
      if ($('setxt')) $('setxt').value = sk0;
      if ($('seword')) $('seword').value = sk1;
      return;
    }
    if (a === 'kvlamp') { lampSave({ is_on: true, mode: 'night', color: '#ffb36b' }); toast(t('kvLampOn')); return; }
    if (a === 'kvsave') {
      var kvv = $('kvat') ? $('kvat').value : '';
      if (!/^\d\d:\d\d$/.test(kvv)) return;
      S.plan = S.plan || { family_id: S.family.id };
      S.plan.bed_at = kvv + ':00'; S.planBusy = true; render(); toast(t('kvSaved'));
      run(api('POST', '/rest/v1/routine_plan?on_conflict=family_id', { family_id: S.family.id, bed_at: kvv + ':00', by_id: S.me.id }, { Prefer: 'resolution=merge-duplicates,return=representation' })
        .then(function () { S.planBusy = false; return refreshNow(); }, function (e) { S.planBusy = false; throw e; }));
      return;
    }
    if (a === 'mosave') {
      var mi = $('moat'), v = mi && mi.value ? String(mi.value).slice(0, 5) : '';
      if (!/^[0-2][0-9]:[0-5][0-9]$/.test(v)) { toast(t('err')); return; }
      S.plan = { family_id: S.family.id, leave_at: v + ':00' }; S.planBusy = true; render(); toast(t('moSaved'));
      run(api('POST', '/rest/v1/routine_plan?on_conflict=family_id', { family_id: S.family.id, leave_at: v + ':00', by_id: S.me.id }, { Prefer: 'resolution=merge-duplicates,return=representation' })
        .then(function () { S.planBusy = false; return refreshNow(); }, function (e) { S.planBusy = false; throw e; }));
      return;
    }
    if (a === 'hucard') { huntSheet(el.getAttribute('data-k')); return; }
    if (a === 'huhunt') { S.skyWant = el.getAttribute('data-k'); S.skySkip = 0; S.skySeen = false; closeSheet(); render(); window.scrollTo(0, 0); return; }
    if (a === 'huoff') { S.skyWant = ''; S.skySeen = false; render(); window.scrollTo(0, 0); return; }
    if (a === 'gotips' && goNative('tips')) return;
    if (a === 'gotips') { S.tab = 'lists'; S.listTab = 'tips'; ls('tab', 'lists'); render(); window.scrollTo(0, 0); return; }
    if (a === 'tpnext') { S.tipSkip = (S.tipSkip || 0) + 1; render(); window.scrollTo(0, 0); return; }
    if (a === 'tpfilter') { S.tipFilter = el.getAttribute('data-f'); S.tipSkip = 0; render(); return; }
    if (a === 'tpcal') {
      var tt = tipToday(); if (!tt) return;
      burst(tt[0], 8, t('tpAdded'));
      run(insert('events', { family_id: S.family.id, title: (tt[0] + ' ' + tipTxt(tt)).slice(0, 120), day: ymd(new Date()), at_time: null, who_id: null, created_by: S.me.id }).then(refreshNow));
      return;
    }
    if (a === 'gochall' && goNative('chall')) return;
    if (a === 'gochall') { S.tab = 'lists'; S.listTab = 'chall'; ls('tab', 'lists'); render(); window.scrollTo(0, 0); return; }
    if (a === 'chreveal') { S.chShow = true; render(); window.scrollTo(0, 0); return; }
    if (a === 'chnew') { run(chSaveTask({ idx: (S.chall ? S.chall.idx : chDayNum()) + 1, text: null })); return; }
    if (a === 'chbig') {
      var cm = memberById(id), cs = cm ? chShot(cm.id) : null; if (!cs) return;
      sheet('<button class="x" data-act="closesheet" aria-label="' + esc(t('close')) + '">\u2715</button>' + pimg(cs.image_path, 'full') +
        '<p class="scap"><b>' + esc(cm.name) + '</b>' + (cs.caption ? ' ' + esc(cs.caption) : '') + '</p>', 'light');
      return;
    }
    if (a === 'godinner' && goNative('dinner')) return;
    if (a === 'godinner') { S.tab = 'lists'; S.listTab = 'dinner'; ls('tab', 'lists'); render(); window.scrollTo(0, 0); return; }
    if (a === 'gofocus' && goNative('focus')) return;
    if (a === 'gofocus') { S.tab = 'focus'; ls('tab', 'focus'); render(); window.scrollTo(0, 0); return; }
    if (a === 'gocall' && goNative('call')) return;
    if (a === 'gocall') { S.tab = 'call'; ls('tab', 'call'); render(); window.scrollTo(0, 0); return; }
    if (a === 'gogames' && goNative('games')) return;
    if (a === 'gogames') { S.tab = 'games'; ls('tab', 'games'); render(); window.scrollTo(0, 0); return; }
    if (a === 'gosleep' && goNative('sleep')) return;
    if (a === 'gosleep') { S.tab = 'sleep'; ls('tab', 'sleep'); render(); window.scrollTo(0, 0); return; }
    if (a === 'dnemo') { dnEmoPick = (dnEmoPick + 1) % DN_EMO.length; el.innerHTML = DN_EMO[dnEmoPick]; return; }
    if (a === 'dndel') { S.meals = S.meals.filter(function (x) { return x.id !== id; }); if (S.spin && S.spin.dinner_id === id) S.spin = null; render(); run(remove('dinners', 'id=eq.' + id).then(refreshNow)); return; }
    if (a === 'dnstart') {
      var st0 = DN_START[S.lang] || DN_START.en;
      run(api('POST', '/rest/v1/dinners', st0.map(function (x) { return { family_id: S.family.id, emoji: x[0], name: x[1], ingredients: x[2], created_by: S.me.id }; })).then(function () { burst('✨', 10); return refreshNow(); }));
      return;
    }
    if (a === 'dnshop') {
      var dm0 = S.spin ? mealById(S.spin.dinner_id) : null; if (!dm0) return;
      var need = ingList(dm0).filter(function (x) { return !onShop(x); }); if (!need.length) return;
      run(api('POST', '/rest/v1/items', need.map(function (x) { return { family_id: S.family.id, list: 'shop', text: x.slice(0, 200), kid_id: null, stars: 0, created_by: S.me.id }; })).then(function () { burst('🛒', 8, t('dnAdded')); return refreshNow(); }));
      return;
    }
    if (a === 'tvday') { tvDay = el.getAttribute('data-d'); render(); return; }
    if (a === 'pspeaker2') { S.speaker = id; ls('speaker', id); render(); return; }
    if (a === 'tvvote') {
      var day0 = tvDay || tvToday(), voter = speaker().id, had = null;
      S.votes.forEach(function (v) { if (v.day === day0 && v.member_id === voter) had = v; });
      var off = !!had && had.pick_id === id;
      S.voting = true;
      S.votes = S.votes.filter(function (v) { return !(v.day === day0 && v.member_id === voter); });
      if (!off) { S.votes.push({ family_id: S.family.id, member_id: voter, day: day0, pick_id: id }); burst('🍿', 6); }
      render();
      var q = 'family_id=eq.' + S.family.id + '&member_id=eq.' + voter + '&day=eq.' + day0;
      var job = off ? remove('tv_votes', q)
        : api('POST', '/rest/v1/tv_votes?on_conflict=family_id,member_id,day', { family_id: S.family.id, member_id: voter, day: day0, pick_id: id }, { Prefer: 'resolution=merge-duplicates,return=minimal' });
      run(job.then(function () { S.voting = false; return refreshNow(); }, function (e) { S.voting = false; throw e; }));
      return;
    }
    if (a === 'tvdel') { S.picks = S.picks.filter(function (x) { return x.id !== id; }); render(); run(remove('tv_picks', 'id=eq.' + id).then(refreshNow)); return; }
    if (a === 'tvclear') { var dc = tvDay || tvToday(); S.picks = S.picks.filter(function (x) { return x.day !== dc; }); render(); run(remove('tv_picks', 'family_id=eq.' + S.family.id + '&day=eq.' + dc).then(refreshNow)); return; }
    if (a === 'listtab') { S.listTab = el.getAttribute('data-l'); S.tab = 'lists'; ls('tab', 'lists'); pick = { kid: '', stars: 1 }; render(); return; }
    if (a === 'pickkid') { pick.kid = id || ''; Array.prototype.forEach.call(document.querySelectorAll('[data-act=pickkid]'), function (b) { b.className = 'chip' + (b === el ? ' on' : ''); }); return; }
    if (a === 'pickstars') { pick.stars = +el.getAttribute('data-n'); Array.prototype.forEach.call(document.querySelectorAll('[data-act=pickstars]'), function (b) { b.className = 'chip' + (b === el ? ' on' : ''); }); return; }
    if (a === 'toggle') {
      var it = null; S.items.forEach(function (x) { if (x.id === id) it = x; }); if (!it) return;
      var done = !it.done; it.done = done; render();
      if (done) burst(it.list === 'shop' ? '🛒' : '✅', 7, it.list === 'shop' ? t('shopDone') : t('todoDone'));
      run(patch('items', 'id=eq.' + id, { done: done, done_by: done ? S.me.id : null }).then(function () {
        if (it.kid_id && it.stars) return insert('star_log', { family_id: S.family.id, kid_id: it.kid_id, delta: done ? it.stars : -it.stars, reason: it.text, by_id: S.me.id }).then(function (r) { if (r) S.log.unshift(r); render(); if (done) burst('⭐', 6 + it.stars * 2, t('good') + ' +' + it.stars + ' ⭐'); });
      }).then(refreshNow));
      return;
    }
    if (a === 'delitem') { S.items = S.items.filter(function (x) { return x.id !== id; }); render(); run(remove('items', 'id=eq.' + id)); return; }
    if (a === 'cleardone') { var L = S.listTab; S.items = S.items.filter(function (x) { return !(x.list === L && x.done); }); render(); run(remove('items', 'family_id=eq.' + S.family.id + '&list=eq.' + L + '&done=eq.true')); return; }
    if (a === 'delev') { S.events = S.events.filter(function (x) { return x.id !== id; }); render(); run(remove('events', 'id=eq.' + id)); return; }
    if (a === 'star') { var n = +el.getAttribute('data-n'); run(insert('star_log', { family_id: S.family.id, kid_id: id, delta: n, reason: '', by_id: S.me.id }).then(function (r) { if (r) { S.log.unshift(r); render(); } if (n > 0) burst('⭐', 6 + n * 2, t('good') + ' +' + n + ' ⭐'); return refreshNow(); })); return; }
    if (a === 'savegoal' || a === 'resetgoal') {
      var goal = Math.max(1, Math.min(1000, +$('goal-' + id).value || 20)), prize = $('prize-' + id).value.trim().slice(0, 80);
      run(api('POST', '/rest/v1/star_goals', { kid_id: id, family_id: S.family.id, goal: goal, prize: prize }, { Prefer: 'resolution=merge-duplicates,return=minimal' }).then(function () {
        if (a !== 'resetgoal') return;
        var left = starsFor(id), rows = [];
        while (left > 0) { var d = Math.min(left, 50); rows.push({ family_id: S.family.id, kid_id: id, delta: -d, reason: '🎁', by_id: S.me.id }); left -= d; }
        if (rows.length) return api('POST', '/rest/v1/star_log', rows);
      }).then(refreshNow));
      return;
    }
    if (a === 'cycleav') { S.me.avatar = AVATARS[(AVATARS.indexOf(S.me.avatar) + 1) % AVATARS.length]; el.innerHTML = av(S.me, 'l'); return; }
    if (a === 'cycleav2') { var inp = $('mavatar'); inp.value = AVATARS[(AVATARS.indexOf(inp.value) + 1) % AVATARS.length]; el.innerHTML = av({ avatar: inp.value, color: $('mcolor').value }, 'l'); return; }
    if (a === 'editm') { $('editbox').innerHTML = memberForm(memberById(id)); return; }
    if (a === 'newm') { $('editbox').innerHTML = memberForm(null); $('mname').focus(); return; }
    if (a === 'closem') { $('editbox').innerHTML = ''; return; }
    if (a === 'delm') { if (!confirm(t('del') + '?')) return; run(remove('members', 'id=eq.' + id).then(refreshNow)); return; }
    if (a === 'leave') {
      if (!confirm(t('leaveQ'))) return;
      run(remove('members', 'id=eq.' + S.me.id).then(function () { ls('fid', null); S.family = null; S.me = null; S.onb = { mode: 'start' }; render(); }));
      return;
    }
  });

  function saveOnbFields() {
    if ($('famname')) S.onb.famName = $('famname').value;
    if ($('myname0')) S.onb.myName = $('myname0').value;
    Array.prototype.forEach.call(document.querySelectorAll('.oname'), function (i) { S.onb.others[+i.getAttribute('data-i')].name = i.value; });
  }
  function copy(txt) {
    var ta = document.createElement('textarea'); ta.value = txt; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, txt.length);
    try { document.execCommand('copy'); toast(t('copied')); } catch (e) { prompt('', txt); }
    document.body.removeChild(ta);
  }

  function albumCreate(title) {
    return insert('albums', { family_id: S.family.id, title: title.slice(0, 60), emoji: ALBUM_EMO[S.alEmo || 0], created_by: S.me.id })
      .then(function (row) { if (row) { (S.albums = S.albums || []).unshift(row); S.album = row.id; } burst(ALBUM_EMO[S.alEmo || 0], 6); render(); });
  }

  document.addEventListener('submit', function (ev) {
    var f = ev.target; ev.preventDefault();
    if (f.id === 'quick') {
      var qt = $('qtxt').value.trim(); if (!qt) { $('qtxt').focus(); return; }
      $('qtxt').value = ''; $('qtxt').blur(); run(sendMessage('text', qt.slice(0, 1000)).then(function () { lastHome = ''; render(); }));
      return;
    }
    if (ev.target.id === 'addalbum') {
      ev.preventDefault();
      var at0 = $('altxt').value.replace(/^\s+|\s+$/g, '');
      if (!at0) return;
      $('altxt').value = '';
      run(albumCreate(at0));
      return;
    }
    if (f.id === 'createf') {
      saveOnbFields();
      var others = S.onb.others.filter(function (o) { return o.name.trim(); }).map(function (o) { return { name: o.name.trim().slice(0, 40), role: o.role, avatar: o.avatar, color: o.color, lang: o.lang }; });
      run(rpc('create_family', { p_name: (S.onb.famName || '').trim() || t('welcome'), p_me: { name: (S.onb.myName || '').trim() || '🙂', role: 'adult', avatar: '👨', lang: S.lang, color: COLORS[0] }, p_others: others }).then(joined));
    } else if (f.id === 'joinf') { findFamily($('code').value); }
    else if (f.id === 'joinnew') {
      var nm = $('joinname').value.trim(); if (!nm) return;
      run(rpc('join_family', { p_code: S.onb.code, p_member_id: null, p_me: { name: nm.slice(0, 40), role: 'adult', avatar: '🙂', lang: S.lang } }).then(joined));
    } else if (f.id === 'send') {
      var txt = $('txt').value.trim(); if (!txt) return;
      $('txt').value = '';
      run(sendMessage('text', txt.slice(0, 4000)));
    } else if (f.id === 'postform') {
      var pf = pend, cap = $('ptxt').value.trim(); if (!pf) return; pend = null; S.tab = 'home'; closeSheet(); window.scrollTo(0, 0);
      run(sendPhoto(pf, cap).then(refreshNow).then(function () { toast(t('hugSent')); }));
    } else if (f.id === 'additem') {
      var v = $('itemtxt').value.trim(); if (!v) return;
      var row = { family_id: S.family.id, list: S.listTab, text: v.slice(0, 200), kid_id: S.listTab === 'todo' && pick.kid ? pick.kid : null, stars: S.listTab === 'todo' && pick.kid ? pick.stars : 0, created_by: S.me.id };
      $('itemtxt').value = '';
      run(insert('items', row).then(function (r) { if (r) S.items.unshift(r); render(); $('itemtxt').focus(); }));
    } else if (f.id === 'lampnote') {
      var ln = $('lampmsg').value.trim().slice(0, 60);
      $('lampmsg').blur(); burst('💛', 6, t('hugSent'));
      lampSave({ note: ln || null, is_on: true });
    } else if (f.id === 'addtur') {
      var tt0 = $('turtxt') ? $('turtxt').value.replace(/^\s+|\s+$/g, '') : '';
      if (!tt0) { toast(t('tuNeedName')); if ($('turtxt')) $('turtxt').focus(); return; }
      if (!tuPickWho.length) { toast(t('tuNeedWho')); return; }
      var ids0 = tuPickWho.slice(), emo0 = TU_EMO[tuEmoPick], ev0 = tuEveryPick;
      tuPickWho = []; if ($('turtxt')) $('turtxt').value = '';
      burst(emo0, 6, emo0 + ' ' + tt0);
      run(turAdd(tt0, emo0, ids0, ev0).then(refreshNow));
      return;
    } else if (f.id === 'adddinner') {
      var dv = $('dntxt').value.trim(); if (!dv) { $('dntxt').focus(); return; }
      var di = $('dning').value.split(',').map(function (x) { return x.replace(/^\s+|\s+$/g, ''); }).filter(function (x) { return !!x; }).slice(0, 15).join(', ').slice(0, 500);
      $('dntxt').value = ''; $('dning').value = '';
      run(insert('dinners', { family_id: S.family.id, name: dv.slice(0, 60), emoji: DN_EMO[dnEmoPick], ingredients: di || null, created_by: S.me.id })
        .then(function (r) { if (r) S.meals.push(r); burst(DN_EMO[dnEmoPick], 5); render(); }));
    } else if (f.id === 'chown') {
      var cv = $('chtxt').value.trim(); if (!cv) { $('chtxt').focus(); return; }
      $('chtxt').value = ''; $('chtxt').blur(); burst('\u2728', 6);
      run(chSaveTask({ text: cv.slice(0, 120) }));
    } else if (f.id === 'chpostform') {
      var cf = chPend, ccap = $('chcap').value.trim(); if (!cf) return; chPend = null; closeSheet();
      run(chSendPhoto(cf, ccap.slice(0, 200)));
    } else if (f.id === 'addpick') {
      var pv = $('picktxt').value.trim(); if (!pv) { $('picktxt').focus(); return; }
      var pw = $('pickwhere').value.trim();
      $('picktxt').value = ''; $('pickwhere').value = '';
      run(insert('tv_picks', { family_id: S.family.id, day: tvDay || tvToday(), title: pv.slice(0, 100), where_at: pw.slice(0, 40) || null, created_by: S.me.id })
        .then(function (r) { if (r) S.picks.push(r); render(); $('picktxt').focus(); }));
    } else if (f.id === 'addev') {
      var title = $('evtitle').value.trim(), day = $('evday').value; if (!title || !day) return;
      var tm = $('evtime').value;
      run(insert('events', { family_id: S.family.id, title: title.slice(0, 120), day: day, at_time: tm || null, who_id: $('evwho').value || null, created_by: S.me.id }).then(refreshNow));
    } else if (f.id === 'meform') {
      var upd = { name: $('myname').value.trim().slice(0, 40) || S.me.name, avatar: S.me.avatar };
      if ($('myft')) upd.facetime = $('myft').value.trim() || null;
      run(patch('members', 'id=eq.' + S.me.id, upd).then(function () { toast('✅'); return refreshNow(); }));
    } else if (f.id === 'mform') {
      var mid = f.getAttribute('data-id');
      var m = { name: $('mname').value.trim().slice(0, 40), role: $('mrole').value, avatar: $('mavatar').value, color: $('mcolor').value, facetime: $('mft').value.trim() || null };
      if ($('mloc')) m.loc_allowed = $('mloc').checked;
      if (!m.name) return;
      var p = mid ? patch('members', 'id=eq.' + mid, m) : insert('members', Object.assign({ family_id: S.family.id, lang: S.lang }, m));
      run(p.then(refreshNow));
    }
  });
  document.addEventListener('input', function (ev) { if (ev.target.id === 'qtxt') { ev.target.style.height = 'auto'; ev.target.style.height = Math.min(ev.target.scrollHeight, 180) + 'px'; } });
  document.addEventListener('change', function (ev) {
    if (ev.target.id === 'qwho') { S.speaker = ev.target.value; ls('speaker', S.speaker); ev.target.blur(); return; }
    if (ev.target.id === 'pic' && ev.target.files && ev.target.files[0]) { run(sendPhoto(ev.target.files[0])); ev.target.value = ''; return; }
    var c0 = ' ' + ev.target.className + ' ';
    if (c0.indexOf(' albumpic ') >= 0) {
      // Filene må kopieres ut først: lista er levende, og tømmes når feltet nullstilles
      var fs0 = ev.target.files, aid = ev.target.getAttribute('data-id'), pick0 = [], i0;
      for (i0 = 0; fs0 && i0 < fs0.length; i0++) pick0.push(fs0[i0]);
      ev.target.value = '';
      if (pick0.length) run(albumUpload(aid, pick0, null));
      return;
    }
    var c = c0, fl = ev.target.files && ev.target.files[0]; if (!fl) return;
    if (c.indexOf(' chpicin ') >= 0) { chCompose(fl); ev.target.value = ''; return; }
    if (c.indexOf(' postpic ') >= 0) composePost(fl);
    if (c.indexOf(' facepic ') >= 0) run(setFace(fl, ev.target.getAttribute('data-id')));
  });

  window.FH = { fsGo: fsGo, fsCan: fsCan, fsOn: fsOn, burst: burst, S: S, D: D, t: t, esc: esc, $: $, av: av, toast: toast, api: api, rest: rest, insert: insert, patch: patch, remove: remove, rpc: rpc,
    render: render, memberById: memberById, isAdult: isAdult, kids: kids, ymd: ymd, run: run, refreshNow: refreshNow, ls: ls, URL0: URL0, KEY: KEY, SELF: SELF,
    ensureSession: ensureSession, saveSess: saveSess, camPill: camPill };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 0);
})();
