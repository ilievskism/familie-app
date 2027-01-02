/* Familie Hjem – Se hjemme (kamera), søvnmonitor, hundevakt og kart.
   Kamera: WebRTC. Oppkoblingen går over en privat Supabase-sanntidskanal (cam:<familie-id>) som bare familien har tilgang til.
   Virker på gammel iPad (Safari 12) som kamera, og på telefoner, PC og i iPhone-appen som seer.
   Regler for gammel Safari: ingen ?. eller ??, ingen flex-gap. */
(function () {
  'use strict';
  var F = window.FH; if (!F) return;
  var S = F.S, t0 = F.t, esc = F.esc, $ = F.$;
  var MED = window.F_MEDIA;   // felles kamera/mikrofon for fanen (media.js)

  var TX = {
    no: {
      camIdle: 'Ingen aktive kameraer', camSearch: 'Ser etter kameraer …', camUnavailable: 'Ingen kontakt', mapControls: 'Posisjonsdeling',
      watch: 'Se hjemme', cams: 'Kameraer hjemme', noCams: 'Ingen kameraer er på akkurat nå. Start kameraet på iPaden hjemme: 📷 Kamera → «Gjør denne til kamera».',
      beCam: 'Gjør denne til kamera', camName: 'Navn på kameraet', camNames: 'Stua,Barnerommet,Gangen,Kjøkkenet', mode: 'Hva skal kameraet gjøre?',
      mNormal: '🏠 Vanlig kamera', mSleep: '🌙 Søvnmonitor', mDog: '🐶 Hundevakt', start: 'Start kamera', stop: 'Stopp kamera', holdStop: 'Hold inne i 2 sek for å stoppe',
      camOn: 'Kameraet er på', watching: 'ser på', nobodyW: 'Ingen ser på akkurat nå', talk: 'Snakk', showMe: 'Vis meg', night: 'Nattsyn', close: 'Lukk', connecting: 'Kobler til …',
      noMedia: 'Fikk ikke tilgang til kamera og mikrofon. Sjekk Innstillinger → Safari → Kamera og Mikrofon.', failed: 'Fikk ikke kontakt med kameraet. Prøv igjen.',
      nights: 'Netter', thisNight: 'I natt', lastNight: 'I går natt', noNights: 'Ingen netter lagret ennå', keptFor: 'Opptak tas vare på i 14 dager.', monOn: '🌙 Søvnmonitor på', monDog: '🐶 Hundevakt på', monCam: '📷 Kamera på', notRunning: 'Ikke startet – trykk for å starte', resume: 'Fortsett som', night: 'I natt', sleepRep: '🌙 Søvnrapport', noNight: 'Ingen søvndata ennå. Start søvnmonitoren på iPaden hjemme, så kommer natta hit i morgen tidlig.',
      calmNight: 'Rolig natt', sounds: 'lyder', sound1: '1 lyd', coughs: 'hoster', cough1: '1 hoste', ranFrom: 'Monitoren gikk', noCough: 'ingen hosting', clipFail: 'Fikk ikke spilt av klippet. Prøv igjen.', loudestAt: 'høyest kl.', slept: 'Roet seg ca.', stillUp: 'Fortsatt lyder nå',
      wakes: 'oppvåkninger', wake1: '1 oppvåkning', approxDb: 'dB', coughNow: 'Hoster i natt',
      clips: 'Søvnsnakk', noClips: 'Ingen opptak i natt', recNow: '🔴 Tar opp …', newClip: 'ny', heard: 'hørt',
      recHint: 'Søvnmonitoren tar opp 12 sekunder når det blir lyd, så du kan høre hva det var om morgenen.',
      sleepErr: 'Fikk ikke hentet søvnrapporten. Prøv igjen.',
      explore: 'Trykk på kurven for å se lydtoppene', peak: 'Lydtopp kl.', gap: 'Ingen måling her',
      errHead: 'Kameraet kunne ikke starte',
      errStandalone: 'Denne iPaden kjører Familie fra hjem-skjerm-ikonet, og eldre iPader får ikke lov til å bruke kameraet derfra. Åpne Familie i Safari i stedet, så virker kameraet.',
      errDenied: 'iPaden sa nei til kamera og mikrofon. Slå det på: Innstillinger → Safari → Kamera og Mikrofon (på nyere iPader: Innstillinger for nettsteder → Kamera → Tillat). Last så siden på nytt.',
      errNone: 'Fant ikke noe kamera på denne enheten.',
      errBusy: 'Kameraet er opptatt av en annen app eller en annen fane. Lukk den og prøv igjen.',
      errInsecure: 'Siden må åpnes med https:// for at kameraet skal virke.',
      errUnknown: 'Kameraet svarte ikke. Prøv å laste siden på nytt.',
      openSafari: 'Åpne i Safari', safariHint: 'Velg «Hjemme-iPad» når Safari spør hvem du er.',
      alerts: 'Varsler siste døgn', noAlerts: 'Ingen varsler', a_sound: 'Høy lyd', a_cry: 'Gråt eller høy lyd', a_motion: 'Bevegelse', a_bark: 'Bjeffing/høy lyd', a_cough: 'Hoster mye',
      noise: 'Hvit støy', level: 'Lydnivå', sens: 'Følsomhet', low: 'Lav', mid: 'Middels', high: 'Høy', dad: 'Pappa/mamma ser på', paused: 'Varsler er slått av i 1 time',
      map: 'Kart', share: 'Del min posisjon', sharing: 'Du deler posisjonen din med familien', notShared: 'Du deler ikke posisjonen din', needApproval: 'En voksen må godkjenne at du kan dele posisjon.',
      lastSeen: 'sist', ago: 'siden', now: 'nå', min: 'min', h: 't', noLoc: 'Ingen deler posisjon ennå', approve: 'Barn som kan dele posisjon', approved: 'Godkjent', notApproved: 'Ikke godkjent',
      locOff: 'Deling av posisjon er avslått', geoErr: 'Fikk ikke posisjonen. Sjekk at stedstjenester er på.', whereAll: 'Vis alle', keepOpen: 'Posisjonen oppdateres mens denne siden er åpen. Bruk iPhone-appen for deling i bakgrunnen.',
      home: 'Hjemme', noAnswer: 'Kameraet svarer ikke. Last siden på nytt på iPaden (↻) og prøv igjen.', noNet: 'Kameraet svarer, men nettverket slipper ikke gjennom bildet.', retry: 'Prøv igjen', ping: 'Rop på dem', pingSent: 'Sendt – iPaden blinker og piper nå', wants: 'vil snakke med deg!', volUp: 'Skru opp lyden 🔊 og trykk her', tapPlay: 'Trykk for lyd og bilde', liveOn: 'Tilkoblet', liveDot: 'Direktesendt',
      wallHint: 'Hvert kamera sender et ferskt stillbilde hvert 5. sekund mens du ser på denne siden. Bildene lagres ingen steder. Trykk på en rute for live video.',
      wallWait: 'Venter på bilde …', wallHot: 'Det skjer noe her', wallTap: 'Trykk for live', sAgo: 'sek. siden', minAgo: 'min. siden',
      vwWall: 'Veggen', vwMap: 'Huskart', hkQuiet: 'Stille her', hkNoCam: 'Ingen kamera her', hkCalm: 'Alt er rolig hjemme',
      hkWhere: 'Det skjer noe i', hkOn: 'kameraer på', hkOn1: '1 kamera på',
      hkHint: 'Huskartet sender ingen bilder i det hele tatt – bare om det er lyd eller bevegelse i rommet. Derfor kan det stå på hele natta. Trykk på et rom for live video.',
      shoutPick: 'Rop i rommet', sh1: 'Middag!', sh2: 'Kom hit', sh3: 'Legge seg', sh4: 'Glad i deg',
      shoutHold: 'Hold inne et rom til det er fullt av farge – da lyser iPaden som står der opp og sier fra. Ett kort trykk gir live video i stedet.',
      shoutSent: 'Ropte i', shoutTap: 'Trykk for å lukke'
    },
    mk: {
      camIdle: 'Нема активни камери', camSearch: 'Барам камери …', camUnavailable: 'Нема врска', mapControls: 'Споделување локација',
      watch: 'Види дома', cams: 'Камери дома', noCams: 'Нема вклучени камери. Вклучете ја камерата на iPad дома.', beCam: 'Направи го ова камера', camName: 'Име на камерата', camNames: 'Дневна,Детска соба,Ходник,Кујна',
      mode: 'Што ќе прави камерата?', mNormal: '🏠 Обична камера', mSleep: '🌙 Монитор за спиење', mDog: '🐶 Чувар за кучето', start: 'Вклучи', stop: 'Исклучи', holdStop: 'Држи 2 сек за да исклучиш',
      camOn: 'Камерата е вклучена', watching: 'гледа', nobodyW: 'Никој не гледа', talk: 'Зборувај', showMe: 'Покажи ме', night: 'Ноќен режим', close: 'Затвори', connecting: 'Се поврзува …',
      noMedia: 'Нема пристап до камера и микрофон.', failed: 'Не може да се поврзе. Пробај пак.',
      nights: 'Ноќи', thisNight: 'Ноќва', lastNight: 'Синоќа', noNights: 'Сè уште нема зачувани ноќи', keptFor: 'Снимките се чуваат 14 дена.', monOn: '🌙 Мониторот работи', monDog: '🐶 Чуварот работи', monCam: '📷 Камерата работи', notRunning: 'Не е вклучено – допри за да почнеш', resume: 'Продолжи како', night: 'Ноќва', sleepRep: '🌙 Извештај за спиење', noNight: 'Сè уште нема податоци. Вклучи го мониторот за спиење на iPad дома.',
      calmNight: 'Мирна ноќ', sounds: 'звуци', sound1: '1 звук', coughs: 'кашлања', cough1: '1 кашлање', ranFrom: 'Мониторот работеше', noCough: 'нема кашлање', clipFail: 'Снимката не може да се пушти.', loudestAt: 'најгласно во', slept: 'Се смири околу', stillUp: 'Сè уште има звуци',
      wakes: 'будења', wake1: '1 будење', approxDb: 'dB', coughNow: 'Кашлања ноќва',
      clips: 'Ноќни снимки', noClips: 'Нема снимки', recNow: '🔴 Снима …', newClip: 'ново', heard: 'слушнато',
      recHint: 'Мониторот снима 12 секунди кога ќе има звук, за да чуеш наутро што било.',
      sleepErr: 'Извештајот за спиење не се вчита. Пробај пак.',
      explore: 'Допри ја кривата за да ги видиш врвовите', peak: 'Врв во', gap: 'Нема мерење тука',
      errHead: 'Камерата не може да се вклучи',
      errStandalone: 'Овој iPad ја отвора Familie од иконата на почетниот екран, а постарите iPad-уреди не смеат да ја користат камерата оттаму. Отвори ја Familie во Safari.',
      errDenied: 'iPad-от не дозволува камера и микрофон. Вклучи во Поставки → Safari → Камера и микрофон, па освежи ја страницата.',
      errNone: 'Не е најдена камера на овој уред.', errBusy: 'Камерата ја користи друга апликација. Затвори ја и пробај пак.',
      errInsecure: 'Страницата мора да се отвори со https://.', errUnknown: 'Камерата не одговори. Освежи ја страницата.',
      openSafari: 'Отвори во Safari', safariHint: 'Избери „Домашен iPad“ кога Safari ќе праша кој си.', alerts: 'Известувања денес', noAlerts: 'Нема известувања', a_sound: 'Силен звук', a_cry: 'Плач или силен звук', a_motion: 'Движење', a_bark: 'Лаење/силен звук', a_cough: 'Кашла многу',
      noise: 'Бел шум', level: 'Ниво на звук', sens: 'Чувствителност', low: 'Ниска', mid: 'Средна', high: 'Висока', dad: 'Тато/мама гледа', paused: 'Известувањата се исклучени 1 час',
      map: 'Мапа', share: 'Сподели ја мојата локација', sharing: 'Ја споделуваш локацијата', notShared: 'Не ја споделуваш локацијата', needApproval: 'Возрасен мора да одобри споделување.',
      lastSeen: 'пред', ago: '', now: 'сега', min: 'мин', h: 'ч', noLoc: 'Никој не споделува локација', approve: 'Деца што може да споделуваат', approved: 'Одобрено', notApproved: 'Не е одобрено',
      locOff: 'Споделувањето е исклучено', geoErr: 'Нема локација. Провери ги локациските услуги.', whereAll: 'Прикажи ги сите', keepOpen: 'Локацијата се ажурира додека страницата е отворена.', home: 'Дома', noAnswer: 'Камерата не одговара. Освежи ја страницата на iPad.', noNet: 'Мрежата не пропушта слика.', retry: 'Пробај пак', ping: 'Повикај ги', pingSent: 'Испратено', wants: 'сака да зборува со тебе!', volUp: 'Засили го звукот 🔊 и притисни тука', tapPlay: 'Допри за звук и слика', liveOn: 'Поврзано', liveDot: 'Во живо',
      wallHint: 'Секоја камера испраќа свежа слика на секои 5 секунди додека ја гледаш оваа страница. Сликите не се чуваат никаде. Допри на квадрат за видео во живо.',
      wallWait: 'Се чека слика …', wallHot: 'Тука се случува нешто', wallTap: 'Допри за во живо', sAgo: 'сек. поминати', minAgo: 'мин. поминати',
      vwWall: 'Ѕидот', vwMap: 'План на домот', hkQuiet: 'Тивко е тука', hkNoCam: 'Нема камера тука', hkCalm: 'Сè е мирно дома',
      hkWhere: 'Нешто се случува во', hkOn: 'вклучени камери', hkOn1: '1 вклучена камера',
      hkHint: 'Планот не испраќа никакви слики – само дали има звук или движење во собата. Затоа може да стои цела ноќ. Допри на соба за видео во живо.',
      shoutPick: 'Извикај во собата', sh1: 'Вечера!', sh2: 'Дојди тука', sh3: 'Време за спиење', sh4: 'Те сакам',
      shoutHold: 'Држи ја собата додека не се наполни со боја – тогаш iPad-от во собата светнува и се огласува. Еден краток допир дава видео во живо.',
      shoutSent: 'Извикавте во', shoutTap: 'Допри за да затвориш'
    },
    en: {
      camIdle: 'No active cameras', camSearch: 'Looking for cameras …', camUnavailable: 'Disconnected', mapControls: 'Location sharing',
      watch: 'Watch home', cams: 'Cameras at home', noCams: 'No cameras are on right now. Start the camera on the iPad at home: 📷 Camera → "Make this a camera".', beCam: 'Make this a camera', camName: 'Camera name', camNames: 'Living room,Kids\' room,Hallway,Kitchen',
      mode: 'What should the camera do?', mNormal: '🏠 Normal camera', mSleep: '🌙 Sleep monitor', mDog: '🐶 Dog watch', start: 'Start camera', stop: 'Stop camera', holdStop: 'Hold for 2 seconds to stop',
      camOn: 'Camera is on', watching: 'watching', nobodyW: 'Nobody is watching', talk: 'Talk', showMe: 'Show me', night: 'Night vision', close: 'Close', connecting: 'Connecting …',
      noMedia: 'No access to camera and microphone. Check Settings → Safari → Camera and Microphone.', failed: 'Could not reach the camera. Try again.',
      nights: 'Nights', thisNight: 'Tonight', lastNight: 'Last night', noNights: 'No nights saved yet', keptFor: 'Recordings are kept for 14 days.', monOn: '🌙 Sleep monitor on', monDog: '🐶 Dog watch on', monCam: '📷 Camera on', notRunning: 'Not started – tap to start', resume: 'Continue as', night: 'Last night', sleepRep: '🌙 Sleep report', noNight: 'No sleep data yet. Start the sleep monitor on the iPad at home.',
      calmNight: 'Calm night', sounds: 'sounds', sound1: '1 sound', coughs: 'coughs', cough1: '1 cough', ranFrom: 'The monitor ran', noCough: 'no coughing', clipFail: 'Could not play the clip. Try again.', loudestAt: 'loudest at', slept: 'Settled around', stillUp: 'Still noisy now',
      wakes: 'wake-ups', wake1: '1 wake-up', approxDb: 'dB', coughNow: 'Coughs tonight',
      clips: 'Sleep talk', noClips: 'No recordings', recNow: '🔴 Recording …', newClip: 'new', heard: 'heard',
      recHint: 'The monitor records 12 seconds when there is a sound, so you can hear what it was in the morning.',
      sleepErr: 'Could not load the sleep report. Try again.',
      explore: 'Tap the chart to see sound peaks', peak: 'Peak at', gap: 'No reading here',
      errHead: 'The camera could not start',
      errStandalone: 'This iPad runs Familie from the Home Screen icon, and older iPads are not allowed to use the camera there. Open Familie in Safari instead.',
      errDenied: 'The iPad said no to camera and microphone. Turn it on: Settings → Safari → Camera and Microphone, then reload the page.',
      errNone: 'No camera found on this device.', errBusy: 'The camera is busy in another app or tab. Close it and try again.',
      errInsecure: 'The page must be opened over https:// for the camera to work.', errUnknown: 'The camera did not respond. Try reloading the page.',
      openSafari: 'Open in Safari', safariHint: 'Pick "Home iPad" when Safari asks who you are.', alerts: 'Alerts last 24 h', noAlerts: 'No alerts',
      a_sound: 'Loud sound', a_cry: 'Crying or loud sound', a_motion: 'Movement', a_bark: 'Barking/loud sound', a_cough: 'Coughing a lot', noise: 'White noise', level: 'Sound level', sens: 'Sensitivity', low: 'Low', mid: 'Medium', high: 'High',
      dad: 'Mum/dad is watching', paused: 'Alerts paused for 1 hour', map: 'Map', share: 'Share my location', sharing: 'You are sharing your location with the family', notShared: 'You are not sharing your location',
      needApproval: 'An adult must approve location sharing for you.', lastSeen: '', ago: 'ago', now: 'now', min: 'min', h: 'h', noLoc: 'Nobody is sharing location yet', approve: 'Children allowed to share location',
      approved: 'Approved', notApproved: 'Not approved', locOff: 'Location sharing is off', geoErr: 'Could not get your location. Check that location services are on.', whereAll: 'Show everyone',
      keepOpen: 'Your location updates while this page is open. Use the iPhone app to share in the background.', home: 'Home', noAnswer: 'The camera is not answering. Reload the page on the iPad (↻) and try again.', noNet: 'The camera answers, but the network is not letting the picture through.', retry: 'Try again', ping: 'Get their attention', pingSent: 'Sent – the iPad is flashing and beeping', wants: 'wants to talk to you!', volUp: 'Turn the sound up 🔊 and tap here', tapPlay: 'Tap for sound and picture', liveOn: 'Connected', liveDot: 'Live',
      wallHint: 'Every camera sends a fresh still picture every 5 seconds while you are looking at this page. The pictures are never stored anywhere. Tap a tile for live video.',
      wallWait: 'Waiting for a picture …', wallHot: 'Something is happening here', wallTap: 'Tap for live', sAgo: 'sec ago', minAgo: 'min ago',
      vwWall: 'The wall', vwMap: 'House map', hkQuiet: 'Quiet in here', hkNoCam: 'No camera here', hkCalm: 'All quiet at home',
      hkWhere: 'Something is happening in', hkOn: 'cameras on', hkOn1: '1 camera on',
      hkHint: 'The house map sends no pictures at all – only whether there is sound or movement in the room. That is why it can stay on all night. Tap a room for live video.',
      shoutPick: 'Shout into the room', sh1: 'Dinner!', sh2: 'Come here', sh3: 'Bedtime', sh4: 'Love you',
      shoutHold: 'Hold a room until it is full of colour – then the iPad standing there lights up and chimes. A short tap gives live video instead.',
      shoutSent: 'Shouted in', shoutTap: 'Tap to close'
    }
  };
  function t(k) { var d = TX[S.lang] || TX.en; return d[k] || TX.no[k] || t0(k); }
  function iceConf() {
    var servers = [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun.cloudflare.com:3478' }
    ];
    var turn = window.TURN_CONFIG;
    if (turn) {
      if (turn.iceServers) return turn;
      servers.push(turn);
    }
    return { iceServers: servers };
  }
  function descOf(sdp) {
    if (!sdp) return sdp;
    if (window.RTCSessionDescription) { try { return new RTCSessionDescription(sdp); } catch (e) { return sdp; } }
    return sdp;
  }
  function candOf(c) {
    if (!c) return c;
    if (window.RTCIceCandidate) { try { return new RTCIceCandidate(c); } catch (e) { return c; } }
    return c;
  }
  function pcDo(pc, name, arg) {
    return new Promise(function (ok, bad) {
      try {
        var ret;
        if (name === 'createOffer' || name === 'createAnswer') ret = arg ? pc[name](arg) : pc[name]();
        else ret = arg === undefined ? pc[name]() : pc[name](arg);
        if (ret && typeof ret.then === 'function') { ret.then(ok, bad); return; }
      } catch (e1) {}
      try {
        if (name === 'createOffer' || name === 'createAnswer') { if (arg) pc[name](ok, bad, arg); else pc[name](ok, bad); }
        else if (arg === undefined) pc[name](ok, bad);
        else pc[name](arg, ok, bad);
      } catch (e2) { bad(e2); }
    });
  }
  function addIce(pc, c) {
    if (!pc || !c) return;
    try {
      var ret = pc.addIceCandidate(candOf(c));
      if (ret && ret.catch) ret.catch(function (e) { log('addIce-FEIL: ' + (e && e.message)); });
    } catch (e2) { log('addIce-FEIL: ' + (e2 && e2.message)); }
  }
  function flushIce(pc, q) {
    if (!pc || !pc.remoteDescription || !q) return;
    while (q.length) addIce(pc, q.shift());
  }
  function theaterOn(on) {
    var html = document.documentElement;
    html.className = html.className.replace(/ ?\btheater\b/g, '');
    if (on) html.className += ' theater';
    if (S.embed && window.ReactNativeWebView) window.ReactNativeWebView.postMessage(on ? 'theater:on' : 'theater:off');
  }
  function playVid(el) {
    if (!el) return;
    el.setAttribute('playsinline', ''); el.setAttribute('webkit-playsinline', '');
    var pr = el.play();
    if (pr && pr.catch) pr.catch(function () { VW.needTap = true; var b = $('vtap'); if (b) b.className = 'calltap'; });
  }
  var myKey = Math.random().toString(36).slice(2, 10);
  var LOGQ = [], LOGT = null, LOGN = 0;
  function log(msg) {
    if (!S.family || !S.me || LOGN > 300) return;
    LOGN++;
    LOGQ.push({ family_id: S.family.id, member_id: S.me.id, src: (ST.active ? 'kamera ' : 'seer ') + myKey + (S.embed ? ' app' : ' nett'), msg: String(msg).slice(0, 500) });
    clearTimeout(LOGT);
    LOGT = setTimeout(function () { var q = LOGQ; LOGQ = []; F.api('POST', '/rest/v1/client_log', q, { Prefer: 'return=minimal' }).catch(function () {}); }, 1500);
  }
  window.addEventListener('error', function (e) { log('JS-feil: ' + (e.message || '') + ' @' + (e.lineno || '')); });

  // ================================================================== Sanntidskanal (Supabase Realtime, Phoenix-protokoll)
  var RT = { ws: null, ref: 0, joined: false, queue: [], handlers: [], hb: null, retry: 0, topic: '' };
  function rtUrl() { return F.RT_URL || (F.URL0.replace('https://', 'wss://') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(F.KEY) + '&vsn=1.0.0'); }
  function rtSend(obj) { if (RT.ws && RT.ws.readyState === 1) RT.ws.send(JSON.stringify(obj)); }
  function leaveCameraChannel() {
    clearInterval(RT.hb); clearTimeout(RT.reconnect);
    if (RT.ws) {
      RT.ws.onopen = RT.ws.onclose = RT.ws.onmessage = null;
      RT.ws.close(); RT.ws = null;
    }
    RT.joined = false; RT.topic = ''; RT.queue = []; VW.stations = {}; VW.snaps = {}; VW.beats = {}; lookingSince = 0;
  }
  function rtConnect() {
    if (!S.family) return;
    var topic = 'realtime:cam:' + S.family.id;
    if (RT.topic && RT.topic !== topic) leaveCameraChannel();
    if (RT.ws && RT.ws.readyState <= 1) return;
    RT.topic = topic;
    F.ensureSession().then(function () {
      if (RT.topic !== topic || !S.family || (RT.ws && RT.ws.readyState <= 1)) return;
      var ws = new WebSocket(rtUrl()); RT.ws = ws; RT.joined = false;
      ws.onopen = function () {
        RT.retry = 0;
        rtSend({ topic: RT.topic, event: 'phx_join', ref: String(++RT.ref), join_ref: String(RT.ref),
          payload: { config: { broadcast: { self: false, ack: false }, presence: { key: '' }, private: true }, access_token: S.sess.access_token } });
        clearInterval(RT.hb);
        RT.hb = setInterval(function () { rtSend({ topic: 'phoenix', event: 'heartbeat', payload: {}, ref: String(++RT.ref) }); }, 25000);
      };
      ws.onmessage = function (e) {
        var m; try { m = JSON.parse(e.data); } catch (x) { return; }
        if (m.event === 'phx_reply' && m.topic === RT.topic && m.payload && m.payload.status !== 'ok') log('kanal-FEIL: ' + JSON.stringify(m.payload).slice(0, 200));
        if (m.event === 'phx_reply' && m.topic === RT.topic && m.payload && m.payload.status === 'ok' && !RT.joined) {
          RT.joined = true; var q = RT.queue; RT.queue = []; q.forEach(rtBroadcast); RT.handlers.forEach(function (h) { h({ t: '_joined' }); });
        }
        if (m.event === 'broadcast' && m.payload && m.payload.event === 'sig') {
          var p = m.payload.payload || {};
          if (p.to && p.to !== myKey && p.to !== '*') return;
          RT.handlers.forEach(function (h) { h(p); });
        }
      };
      ws.onclose = function () {
        if (RT.ws !== ws) return;
        RT.joined = false; clearInterval(RT.hb); updateTile();
        if (!wantRT()) return;
        RT.reconnect = setTimeout(rtConnect, Math.min(15000, 1000 * Math.pow(2, RT.retry++)));
      };
      ws.onerror = function () { try { ws.close(); } catch (x) {} };
    });
  }
  function rtBroadcast(p) {
    p.from = myKey;
    if (!RT.joined) { RT.queue.push(p); rtConnect(); return; }
    rtSend({ topic: RT.topic, event: 'broadcast', ref: String(++RT.ref), payload: { type: 'broadcast', event: 'sig', payload: p } });
  }
  function wantRT() { return !!(ST.active || S.tab === 'cam' || (S.tab === 'home' && !S.embed && S.me)); }
  function rtOn(h) { RT.handlers.push(h); }

  // ================================================================== Felles: lydnivå og bevegelse
  var AC = window.AudioContext || window.webkitAudioContext;
  function levelMeter(stream) {
    // Returnerer en funksjon som gir lydnivå 0–100
    if (!AC || !stream.getAudioTracks().length) return function () { return 0; };
    var ctx = levelMeter.ctx || (levelMeter.ctx = new AC());
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    var src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser(); an.fftSize = 512; src.connect(an);
    var buf = new Uint8Array(an.fftSize);
    function read() {
      an.getByteTimeDomainData(buf); var sum = 0;
      for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; sum += v * v; }
      var rms = Math.sqrt(sum / buf.length);
      return Math.max(0, Math.min(100, Math.round((20 * Math.log(rms + 1e-6) / Math.LN10 + 60) * 1.8)));
    }
    read.stop = function () { src.disconnect(); an.disconnect(); };
    return read;
  }
  function motionMeter(getVideo) {
    var c = document.createElement('canvas'); c.width = 48; c.height = 36; var g = c.getContext('2d'); var prev = null;
    return function () {
      var video = getVideo(); if (!video || !video.videoWidth) return 0;
      g.drawImage(video, 0, 0, 48, 36); var d = g.getImageData(0, 0, 48, 36).data, cur = new Uint8Array(48 * 36), changed = 0;
      for (var i = 0, j = 0; i < d.length; i += 4, j++) cur[j] = (d[i] * 3 + d[i + 1] * 6 + d[i + 2]) / 10;
      if (prev) for (var k = 0; k < cur.length; k++) if (Math.abs(cur[k] - prev[k]) > 28) changed++;
      prev = cur; return Math.round(changed / cur.length * 100);
    };
  }

  // ================================================================== Kamera-stasjon (iPaden hjemme)
  var ST = { active: false, stream: null, peers: {}, iceQ: {}, iceT: {}, mode: 'normal', name: '', timers: [], lastAlert: {}, sens: 'mid', noise: null, wake: null, viewers: {}, wall: { until: 0, timer: null, last: 0, cv: null, meter: null, mot: null }, beat: { until: 0, timer: null, last: 0 } };
  var SENS = { low: { snd: 72, mot: 12 }, mid: { snd: 60, mot: 6 }, high: { snd: 48, mot: 3 } };

  function audioCtx() { var c = levelMeter.ctx || (AC ? (levelMeter.ctx = new AC()) : null); if (c && c.state === 'suspended' && c.resume) c.resume(); return c; }
  // En myk tone med lang utklang, som et spilledåse-anslag
  function tone(ctx, freq, at, dur, vol) {
    var t0 = ctx.currentTime + at;
    var o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = 'sine'; o.frequency.value = freq;
    f.type = 'lowpass'; f.frequency.value = Math.min(7000, freq * 5);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);        // mykt anslag, ikke et smell
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);      // lang, rolig utklang
    o.connect(f); f.connect(g); g.connect(ctx.destination);
    o.start(t0); o.stop(t0 + dur + 0.05);
  }
  // «Rop på dem»: en vennlig klang (C–E–G–C) spilt to ganger, pluss at skjermen blinker.
  // Skal merkes i et rom, men ikke skremme noen – derfor sinus og lav styrke, ikke alarmpip.
  var CHIME = [523.25, 659.25, 783.99, 1046.5];
  function playChime(ctx, from) {
    [from, from + 1.45].forEach(function (phrase) {
      CHIME.forEach(function (f, i) {
        tone(ctx, f, phrase + i * 0.13, 1.25, 0.2);              // grunntone
        tone(ctx, f * 2, phrase + i * 0.13, 0.45, 0.035);        // litt glitter over
      });
    });
  }
  function attention(name) {
    var ctx = audioCtx();
    if (ctx) playChime(ctx, 0);
    var ov = $('attn');
    if (!ov) { ov = document.createElement('div'); ov.id = 'attn'; document.body.appendChild(ov); }
    ov.className = 'attn';
    ov.innerHTML = '<div><div style="font-size:90px">📣</div><div class="big1">' + esc(name || '') + ' ' + esc(t('wants')) + '</div><div class="big2">' + esc(t('volUp')) + '</div></div>';
    ov.onclick = function () { ov.className = 'attn hide'; var pv = $('parentv'); if (pv) { var pr = pv.play(); if (pr && pr.catch) pr.catch(function () {}); } };
    clearTimeout(attention.h); attention.h = setTimeout(function () { ov.className = 'attn hide'; }, 15000);
  }
  // ============================================================ Rop i rommet (C14)
  // Huskartet vet hvilken iPad som staar i hvilket rom, og Lykta vet hvordan man faar en iPad til aa lyse.
  // Dette er knappen mellom dem: hold inne et rom, og iPaden der borte lyser opp, viser ropet og klinger.
  // Det sendes INGEN tekst og INGEN farge over kanalen - bare noekkelen til ropet (sh1-sh4). iPaden slaar
  // selv opp tekst og farge i sitt EGET spraak, saa baba sin iPad sier det paa makedonsk. Ingenting lagres.
  var SHOUTS = [
    { k: 'sh1', e: '\uD83C\uDF7D\uFE0F', c: '#f2802a' },
    { k: 'sh2', e: '\uD83D\uDC4B', c: '#2f8fe0' },
    { k: 'sh3', e: '\uD83C\uDF19', c: '#7a5fd6' },
    { k: 'sh4', e: '\u2764\uFE0F', c: '#e05080' }
  ];
  function shoutOf(key) { for (var i = 0; i < SHOUTS.length; i++) if (SHOUTS[i].k === key) return SHOUTS[i]; return null; }
  function shout(p) {
    var s = shoutOf(p.k); if (!s) return;                      // ukjent noekkel: ignorer, ikke vis noe
    dark(false);                                                // vekk nattskjermen, ellers ser ingen ropet
    var ctx = audioCtx();
    if (ctx) playChime(ctx, 0);
    var ov = $('shoutov');
    if (!ov) { ov = document.createElement('div'); ov.id = 'shoutov'; document.body.appendChild(ov); }
    ov.className = 'shoutov';
    ov.style.background = s.c;
    ov.innerHTML = '<div><div class="shemo">' + s.e + '</div><div class="big1">' + esc(t(s.k)) + '</div>' +
      '<div class="big2">' + esc((p.name ? p.name + ' \u00b7 ' : '') + t('shoutTap')) + '</div></div>';
    ov.onclick = function () { ov.className = 'shoutov hide'; };
    clearTimeout(shout.h); shout.h = setTimeout(function () { ov.className = 'shoutov hide'; }, 20000);
  }
  // Bare et tall følger de eksisterende livstegnene på familiens private kanal.
  function stationMeter() {
    if (ST.meter && ST.meter.stop) ST.meter.stop();
    ST.meter = null;
    if (ST.active && ST.mode === 'normal' && AC && ST.stream.getAudioTracks().length) {
      try { ST.meter = levelMeter(ST.stream); } catch (e) {}
    }
  }
  function announceStation(to) {
    var level = ST.meter ? ST.meter() : ST.mode !== 'normal' && REC.tap ? Math.round(DET.peak) : null;
    rtBroadcast({ t: 'here', to: to, member: S.me.id, name: ST.name, mode: ST.mode, level: level });
  }
  function stationStart() {
    audioCtx();
    log('start ' + ST.mode + ' | ' + navigator.userAgent + ' | addTrack=' + !!(window.RTCPeerConnection && RTCPeerConnection.prototype.addTrack) + ' transceiver=' + !!(window.RTCPeerConnection && RTCPeerConnection.prototype.addTransceiver));
    ST.err = null;
    var md = navigator.mediaDevices;
    if (!md || !md.getUserMedia) {
      // Gammel iPad: hjem-skjerm-ikonet (standalone) får ikke bruke kameraet i det hele tatt – bare Safari kan.
      if (navigator.standalone === true) return camFail('Standalone', 'mediaDevices mangler i hjem-skjerm-appen');
      if (location.protocol !== 'https:' && location.hostname !== 'localhost') return camFail('Insecure', location.protocol);
      return camFail('Unknown', 'mediaDevices mangler');
    }
    // Hjemme-iPaden gjenbruker strømmen den alt har, så Safari 12 ikke spør på nytt
    MED.get('station', { audio: true, video: true }, { video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: { echoCancellation: true, noiseSuppression: false } }).then(function (stream) {
      ST.err = null;
      ST.stream = stream; ST.active = true;
      F.ls('station', { mode: ST.mode, name: ST.name, sens: ST.sens });
      rtConnect(); keepAwake(true);
      stationMeter();
      var tick = function () { announceStation('*'); };
      tick(); ST.timers.push(setInterval(tick, 4000));
      F.render();
      setTimeout(startDetectors, 800); dark(false);
    }).catch(function (e) {
      var n = (e && e.name) || '', msg = (e && e.message) || '';
      if (n === 'NotAllowedError' || n === 'PermissionDeniedError' || n === 'SecurityError') camFail('Denied', n);
      else if (n === 'NotFoundError' || n === 'DevicesNotFoundError' || n === 'OverconstrainedError') camFail('None', n);
      else if (n === 'NotReadableError' || n === 'TrackStartError' || n === 'AbortError') camFail('Busy', n);
      else camFail('Unknown', (n ? n + ' ' : '') + msg);
    });
  }
  // Sier tydelig hva som er galt, i stedet for én melding som passer alt
  function camFail(kind, detail) {
    ST.err = { kind: kind, detail: detail || '' };
    log('kamerafeil ' + kind + ' | ' + (detail || '') + ' | hjemskjerm=' + (navigator.standalone === true) + ' | protokoll=' + location.protocol + ' | mediaDevices=' + !!navigator.mediaDevices);
    F.render();
  }
  // Safari har egen innlogging, så lenken tar med invitasjonskoden
  function safariLink() {
    var code = S.family && S.family.invite_code;
    return F.SELF + (code ? '?kode=' + encodeURIComponent(code) : '');
  }
  function camErrCard() {
    var e = ST.err, key = 'err' + e.kind;
    var standalone = navigator.standalone === true;
    var out = '<div class="card camerr"><h2>⚠️ ' + esc(t('errHead')) + '</h2><p>' + esc(t(key)) + '</p>';
    if (standalone) out += '<a class="btnlink" href="' + esc(safariLink()) + '" target="_blank" rel="noopener">' + esc(t('openSafari')) + '</a>' +
      '<div class="mute" style="margin-top:8px">' + esc(t('safariHint')) + '</div>';
    else out += '<button class="pri big" data-act="camstart">▶️ ' + esc(t('retry')) + '</button>';
    out += '<div class="mute errdet">' + esc(e.kind + (e.detail ? ' · ' + e.detail : '')) + '</div></div>';
    return out;
  }
  // Kameraet: trykk på skjermen = fullskjerm. Søvnmonitoren blir helt mørk etter 25 sekunder.
  function dark(on) {
    var d = $('darkov'); clearTimeout(ST.dk);
    if (!on && d) d.parentNode.removeChild(d);
    if (on && !d) {
      d = document.createElement('div'); d.id = 'darkov';
      var msg = ST.active ? t(ST.mode === 'sleep' ? 'monOn' : ST.mode === 'dog' ? 'monDog' : 'monCam') : t('notRunning');
      d.innerHTML = '<span id="darkclock"></span><span id="darkmsg"' + (ST.active ? '' : ' class="warn"') + '>' + esc(msg) + '</span>';
      document.body.appendChild(d); darkClock();
    }
    if (!on) darkRearm();
  }
  // Skjermen skal bli mørk om natta uansett – også hvis iPaden bare står på kamerasiden uten å være startet
  function darkRearm() {
    clearTimeout(ST.dk);
    if (S.tab !== 'cam' || S.embed) return;
    if (ST.active && ST.mode === 'sleep') ST.dk = setTimeout(function () { if (ST.active) dark(true); }, 25000);
    else if (!ST.active && !VW.target && S.me && S.me.role === 'home') ST.dk = setTimeout(function () { if (!ST.active && S.tab === 'cam') dark(true); }, 60000);
  }
  function darkClock() { var c = $('darkclock'); if (!c) return; var n = new Date(); c.textContent = ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2); setTimeout(darkClock, 10000); }
  function stationTap(ev) {
    if (S.tab !== 'cam') return;
    if (ST.active) F.fsGo();
    if ($('darkov')) { ev.preventDefault(); ev.stopPropagation(); }
    dark(false);
  }
  document.addEventListener('touchend', stationTap, true);
  document.addEventListener('click', stationTap, true);
  // I fullskjerm lukker et sveip ned fullskjermen på iPad: ikke la kameraskjermen kunne dras
  document.addEventListener('touchmove', function (ev) { if (ST.active && S.tab === 'cam' && F.fsOn()) ev.preventDefault(); }, { passive: false });
  function stationStop() {
    ST.active = false; stationMeter(); dark(false);
    wallStop();
    beatStop();
    recStop();
    if (NL.rows.length) { var rest = NL.rows; NL.rows = []; F.api('POST', '/rest/v1/sleep_log', rest, { Prefer: 'return=minimal' }).catch(function () {}); }
    ST.timers.forEach(clearInterval); ST.timers = [];
    Object.keys(ST.peers).forEach(function (k) { try { ST.peers[k].close(); } catch (e) {} }); ST.peers = {}; ST.viewers = {};
    MED.drop('station'); ST.stream = null;     // dempes bare i Hjemme-iPad-modus, ellers stoppes sporene
    rtBroadcast({ t: 'gone', to: '*' });
    noise(false); keepAwake(false);
    theaterOn(false);
    F.render();
  }
  // Byttet media.js et spor (fanen kom tilbake, eller nytt kamera)? Send det nye til alle som ser på, uten ny oppkobling.
  MED.on(function (ev) {
    if (ev.type !== 'swap' || !ST.active || !ST.stream || !ev.track) return;
    ST.stream.getTracks().forEach(function (tr) { if (tr.kind === ev.kind && tr !== ev.track) ST.stream.removeTrack(tr); });
    if (ST.stream.getTracks().indexOf(ev.track) < 0) ST.stream.addTrack(ev.track);
    if (ev.kind === 'audio') stationMeter();
    Object.keys(ST.peers).forEach(function (k) {
      var pc = ST.peers[k]; if (!pc.getSenders) return;
      pc.getSenders().forEach(function (snd) { if (snd.track && snd.track.kind === ev.kind && snd.replaceTrack) snd.replaceTrack(ev.track); });
    });
    var sv = $('selfv'); if (sv) { sv.srcObject = ST.stream; playVid(sv); }
  });
  function startDetectors() {
    if (!ST.active || ST.mode === 'normal') return;
    var mv = motionMeter(function () { return $('selfv'); });
    DET = { base: 14, burst: 0, bpeak: 0, lastCough: 0, coughs: [], cried: false, peak: 0 };
    recStart(ST.stream);                       // lytter på hver eneste lydbit
    if (ST.mode === 'sleep') sleepCleanup();
    ST.timers.push(setInterval(function () {
      var th = SENS[ST.sens] || SENS.mid;
      var bar = $('lvlbar'); if (bar) bar.style.width = DET.peak + '%';
      var dbEl = $('lvldb'); if (dbEl) dbEl.innerHTML = '≈ ' + approxDb(DET.peak) + ' ' + t('approxDb');
      var cgEl = $('coughnow'); if (cgEl) { var nC = (DET.coughs && DET.coughs.length) || 0; cgEl.innerHTML = nC ? (nC + ' ' + t('coughNow')) : ''; }
      DET.peak = Math.max(0, DET.peak - 9);    // la stolpen falle rolig tilbake
      if (ST.mode === 'dog') { var M = mv(); if (M > th.mot) raiseAlert('motion'); }
    }, 400));
  }
  // ================================================================== Søvnsnakk: korte opptak + nattkurve
  // Gammel iPad har ikke MediaRecorder, så lyden kodes til WAV selv. 16 kHz mono holder for stemmer.
  var REC = { tap: null, pre: [], preLen: 0, on: false, chunks: [], peak: 0, until: 0, last: 0, rate: 44100, count: 0 };
  var CLIP_SECS = 12, PRE_SECS = 3, OUT_RATE = 16000;

  function wavBlob(chunks, srcRate) {
    var total = 0, i;
    for (i = 0; i < chunks.length; i++) total += chunks[i].length;
    if (!total) return null;
    var flat = new Float32Array(total), off = 0;
    for (i = 0; i < chunks.length; i++) { flat.set(chunks[i], off); off += chunks[i].length; }
    var ratio = srcRate / OUT_RATE, outLen = Math.floor(flat.length / ratio);
    var buf = new ArrayBuffer(44 + outLen * 2), dv = new DataView(buf);
    function str(o, x) { for (var k = 0; k < x.length; k++) dv.setUint8(o + k, x.charCodeAt(k)); }
    str(0, 'RIFF'); dv.setUint32(4, 36 + outLen * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, OUT_RATE, true); dv.setUint32(28, OUT_RATE * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
    str(36, 'data'); dv.setUint32(40, outLen * 2, true);
    for (i = 0; i < outLen; i++) {
      var a = Math.floor(i * ratio), b = Math.min(flat.length, Math.floor((i + 1) * ratio)), sum = 0, n = 0;
      for (var j = a; j < b; j++) { sum += flat[j]; n++; }
      var v = n ? sum / n : 0;
      dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true);
    }
    return new Blob([buf], { type: 'audio/wav' });
  }

  // Lytter hele tiden på de siste sekundene, så opptaket får med starten av lyden
  // Nivå for en lydbit: deles i små vinduer og tar den høyeste, så korte smell ikke drukner
  function blockLevel(buf) {
    var W = 512, best = 0, o, i, sum, rms;
    for (o = 0; o + W <= buf.length; o += W) {
      sum = 0;
      for (i = o; i < o + W; i++) sum += buf[i] * buf[i];
      rms = Math.sqrt(sum / W);
      if (rms > best) best = rms;
    }
    return Math.max(0, Math.min(100, Math.round((20 * Math.log(best + 1e-6) / Math.LN10 + 60) * 1.8)));
  }

  // Hoste, gråt og bjeffing kjennes igjen på formen: hvor mye over bakgrunnsnivået, og hvor lenge
  var DET = { base: 14, burst: 0, bpeak: 0, lastCough: 0, coughs: [], cried: false, peak: 0 };
  function onAudioLevel(L, ms) {
    if (L > DET.peak) DET.peak = L;
    if (ST.mode === 'sleep') nightSample(L);
    var th = SENS[ST.sens] || SENS.mid;
    // Bakgrunnsnivået faller raskt og stiger sakte, så stillheten i rommet blir målestokken
    DET.base += (L - DET.base) * (L < DET.base ? 0.15 : 0.01);
    var over = Math.max(DET.base + 10, th.snd - 26);
    if (L > over) {
      DET.burst += ms;
      if (L > DET.bpeak) DET.bpeak = L;
      // Vedvarende lyd = gråt, ikke hoste
      if (ST.mode === 'sleep' && DET.burst > 2200 && !DET.cried) { DET.cried = true; raiseAlert('cry'); recTrigger(DET.bpeak); }
    } else if (DET.burst > 0) {
      var len = DET.burst, pk = DET.bpeak;
      DET.burst = 0; DET.bpeak = 0; DET.cried = false;
      // Hoste: kort og kraftig – mellom 0,1 og 1 sekund, godt over bakgrunnen
      if (len >= 90 && len <= 950 && pk >= DET.base + 14) {
        if (ST.mode === 'sleep') cough(pk);
        else if (ST.mode === 'dog') raiseAlert('bark');
      }
    }
  }
  function cough(pk) {
    var now = Date.now();
    if (now - DET.lastCough < 1200) return;   // én hoste av gangen, ikke tre per host
    DET.lastCough = now;
    NL.coughs = (NL.coughs || 0) + 1;
    recTrigger(pk);                            // ta opp lyden, så han kan høre hva det var
    var win = [];
    for (var i = 0; i < DET.coughs.length; i++) if (now - DET.coughs[i] < 900000) win.push(DET.coughs[i]);
    win.push(now); DET.coughs = win;
    log('hoste ' + pk + ' (bakgrunn ' + Math.round(DET.base) + ', ' + win.length + ' siste 15 min)');
    // Varsler bare når det hostes mye, ikke ved én enkelt hoste midt på natta
    if (win.length >= 5) raiseAlert('cough');
  }

  function recStart(stream) {
    if (!AC || REC.tap || !stream.getAudioTracks().length) return;
    try {
      var ctx = audioCtx(); if (!ctx) return;
      REC.rate = ctx.sampleRate;
      var src = ctx.createMediaStreamSource(stream);
      var node = ctx.createScriptProcessor(4096, 1, 1);
      var mute = ctx.createGain(); mute.gain.value = 0;
      node.onaudioprocess = function (e) {
        var d = e.inputBuffer.getChannelData(0), copy = new Float32Array(d.length);
        copy.set(d);
        onAudioLevel(blockLevel(copy), (copy.length / REC.rate) * 1000);
        if (REC.on) {
          REC.chunks.push(copy);
          if (Date.now() > REC.until) recFinish();
        } else {
          REC.pre.push(copy); REC.preLen += copy.length;
          while (REC.preLen > PRE_SECS * REC.rate && REC.pre.length > 1) { REC.preLen -= REC.pre[0].length; REC.pre.shift(); }
        }
      };
      src.connect(node); node.connect(mute); mute.connect(ctx.destination);
      REC.tap = { src: src, node: node, mute: mute };
      log('opptaker klar, ' + REC.rate + ' Hz');
    } catch (e) { log('opptaker-feil: ' + (e && e.message)); }
  }
  function recStop() {
    if (!REC.tap) return;
    try { REC.tap.src.disconnect(); REC.tap.node.disconnect(); REC.tap.mute.disconnect(); } catch (e) {}
    REC.tap.node.onaudioprocess = null;
    REC.tap = null; REC.on = false; REC.chunks = []; REC.pre = []; REC.preLen = 0; REC.count = 0;
  }
  function recTrigger(peak) {
    if (!REC.tap || REC.on) return;
    // Maks ett klipp i minuttet, og etter 30 klipp roer den seg til ett per ti minutter,
    // så en urolig natt ikke fyller opp lageret.
    var wait = REC.count >= 30 ? 600000 : 60000;
    if (REC.count >= 120) return;
    if (Date.now() - REC.last < wait) return;
    REC.on = true; REC.peak = peak; REC.chunks = REC.pre.slice(); REC.pre = []; REC.preLen = 0;
    REC.until = Date.now() + (CLIP_SECS - PRE_SECS) * 1000;
    if (S.tab === 'cam') F.render();
  }
  function recFinish() {
    var chunks = REC.chunks, peak = REC.peak;
    REC.on = false; REC.chunks = []; REC.last = Date.now(); REC.count++;
    if (S.tab === 'cam') F.render();
    var blob = wavBlob(chunks, REC.rate);
    if (!blob || blob.size < 8000) { log('klipp forkastet (' + (blob ? blob.size : 0) + ' b)'); return; }
    var path = S.family.id + '/sleep/' + Date.now() + '.wav';
    F.api('POST', '/storage/v1/object/chat/' + path, blob, { 'Content-Type': 'audio/wav', 'x-upsert': 'false' })
      .then(function () { return F.insert('sleep_clips', { family_id: S.family.id, station_id: S.me.id, label: ST.name, secs: CLIP_SECS, peak: peak, path: path }); })
      .then(function () { log('klipp lagret ' + Math.round(blob.size / 1024) + ' kB'); })
      .catch(function (e) { log('klipp-feil: ' + (e && e.message)); });
  }

  // Nattkurve: ett punkt i minuttet, sendt i bunter
  var NL = { sum: 0, n: 0, peak: 0, min: 0, rows: [], coughs: 0 };
  function nightSample(L) {
    var m = Math.floor(Date.now() / 60000);
    if (!NL.min) NL.min = m;
    if (m !== NL.min) {
      NL.rows.push({ family_id: S.family.id, station_id: S.me.id, label: ST.name, at: new Date(NL.min * 60000).toISOString(), lvl: Math.round(NL.sum / Math.max(1, NL.n)), peak: NL.peak, coughs: NL.coughs || 0 });
      NL.min = m; NL.sum = 0; NL.n = 0; NL.peak = 0; NL.coughs = 0;
      if (NL.rows.length >= 5) { var send = NL.rows; NL.rows = []; F.api('POST', '/rest/v1/sleep_log', send, { Prefer: 'return=minimal' }).catch(function () { log('nattkurve-feil'); }); }
    }
    NL.sum += L; NL.n++; if (L > NL.peak) NL.peak = L;
  }

  // Rydder bort gamle opptak, så lageret ikke fylles opp
  function sleepCleanup() {
    var old = new Date(Date.now() - 14 * 86400000).toISOString();
    F.rest('sleep_clips', 'family_id=eq.' + S.family.id + '&at=lt.' + encodeURIComponent(old) + '&select=id,path&limit=50').then(function (rows) {
      if (!rows || !rows.length) return;
      rows.forEach(function (r) { F.api('DELETE', '/storage/v1/object/chat/' + r.path, null).catch(function () {}); });
      return F.remove('sleep_clips', 'family_id=eq.' + S.family.id + '&at=lt.' + encodeURIComponent(old));
    }).then(function () { return F.remove('sleep_log', 'family_id=eq.' + S.family.id + '&at=lt.' + encodeURIComponent(old)); }).catch(function () {});
  }

  var ALERT_GAP = { cough: 3600000 };   // hoste-varsel maks én gang i timen
  function raiseAlert(kind) {
    var now = Date.now();
    if (now - (ST.lastAlert[kind] || 0) < (ALERT_GAP[kind] || 90000)) return;
    ST.lastAlert[kind] = now;
    rtBroadcast({ t: 'alert', to: '*', kind: kind, name: ST.name });
    F.insert('alerts', { family_id: S.family.id, station_id: S.me.id, kind: kind, label: ST.name }).then(function (r) {
      if (r) F.api('POST', '/functions/v1/notify', { type: 'alert', id: r.id }).catch(function () {});
    }).catch(function () {});
  }
  // ============================================================ Oversiktsveggen: kameraet sender et lite stillbilde av seg selv
  // Aleksander ba om aa se alle kameraene samtidig (C12). Loesningen er bevisst enkel: ett JPEG paa
  // 320 px hvert 5. sekund, sendt paa familiens egen sanntidskanal. Ingenting lagres - verken i
  // databasen eller i Storage - og ingenting sendes naar ingen staar og ser paa veggen.
  var WALL_MS = 5000, WALL_WINDOW = 30000, WALL_W = 320;

  // Lydnivaa til veggen. Soevnmonitor og hundevakt maaler alt (DET.peak), saa vi laaner det tallet.
  // Vanlig kamera maaler ikke noe fra foer - der lages en maaler foerste gang veggen spoer.
  function wallLevel() {
    if (ST.mode !== 'normal' && DET) return DET.peak || 0;
    if (!ST.wall.meter && ST.stream) ST.wall.meter = levelMeter(ST.stream);
    return ST.wall.meter ? ST.wall.meter() : 0;
  }
  function wallMotion() {
    if (!ST.wall.mot) ST.wall.mot = motionMeter(function () { return $('selfv'); });
    return ST.wall.mot();
  }
  function wallSnap() {
    if (!ST.active) return;
    var v = $('selfv');
    if (!v || !v.videoWidth) return;
    var cv = ST.wall.cv;
    if (!cv) { cv = ST.wall.cv = document.createElement('canvas'); }
    var h = Math.round(WALL_W * (v.videoHeight / v.videoWidth)) || 240;
    if (cv.width !== WALL_W || cv.height !== h) { cv.width = WALL_W; cv.height = h; }
    var img = '';
    try {
      cv.getContext('2d').drawImage(v, 0, 0, WALL_W, h);
      img = cv.toDataURL('image/jpeg', 0.5);
    } catch (e) { return; }                      // gammel Safari kan nekte om sporet ikke er klart enda
    if (!img || img.length < 200) return;
    var lvl = wallLevel(), mot = wallMotion();
    var th = SENS[ST.sens] || SENS.mid;          // samme grenser som graatvarselet og hundevakta bruker
    ST.wall.last = Date.now();
    rtBroadcast({ t: 'snap', to: '*', img: img, name: ST.name, mode: ST.mode, lvl: lvl, mot: mot, hot: lvl > th.snd || mot > th.mot });
  }
  // En seer har veggen aapen. Send bilder i 30 sekunder, saa maa vi bli spurt paa nytt.
  function wallAsk() {
    if (!ST.active) return;
    ST.wall.until = Date.now() + WALL_WINDOW;
    if (Date.now() - ST.wall.last > 1500) wallSnap();
    if (ST.wall.timer) return;
    ST.wall.timer = setInterval(function () {
      if (!ST.active || Date.now() > ST.wall.until) { wallStop(); return; }
      wallSnap();
    }, WALL_MS);
  }
  function wallStop() {
    clearInterval(ST.wall.timer);
    ST.wall.timer = null; ST.wall.until = 0; ST.wall.meter = null; ST.wall.mot = null;
  }

  // ============================================================ Huskartet: kameraet sender et slag, ikke et bilde
  // Veggen (C12) sender stillbilder. Huskartet (C13) trenger bare aa vite OM det skjer noe i rommet, saa her
  // sendes ingen bilder i det hele tatt - bare lydnivaa, bevegelse og hot. Et slag er noen titalls byte mot
  // 15-25 kB for et stillbilde, saa kartet kan staa paa hele natta paa en iPad mini 2 uten aa koste noe.
  // Ingenting lagres - verken i databasen eller i Storage - og ingenting sendes naar ingen ser paa kartet.
  var BEAT_MS = 3000, BEAT_WINDOW = 30000;
  function beatSend() {
    if (!ST.active) return;
    var lvl = wallLevel(), mot = wallMotion();
    var th = SENS[ST.sens] || SENS.mid;          // samme grenser som graatvarselet og hundevakta bruker
    ST.beat.last = Date.now();
    rtBroadcast({ t: 'beat', to: '*', name: ST.name, mode: ST.mode, lvl: lvl, mot: mot, hot: lvl > th.snd || mot > th.mot });
  }
  // En seer har kartet aapent. Send slag i 30 sekunder, saa maa vi bli spurt paa nytt.
  function pulsAsk() {
    if (!ST.active) return;
    ST.beat.until = Date.now() + BEAT_WINDOW;
    if (Date.now() - ST.beat.last > 1200) beatSend();
    if (ST.beat.timer) return;
    ST.beat.timer = setInterval(function () {
      if (!ST.active || Date.now() > ST.beat.until) { beatStop(); return; }
      beatSend();
    }, BEAT_MS);
  }
  function beatStop() {
    clearInterval(ST.beat.timer);
    ST.beat.timer = null; ST.beat.until = 0;
  }

  // Kamera-iPaden svarer seere som vil koble til
  rtOn(function (p) {
    if (p.t === '_joined' && ST.active) announceStation('*');
    if (!ST.active) return;
    if (p.t === 'who') announceStation(p.from);
    else if (p.t === 'wall' && p.on) wallAsk();
    else if (p.t === 'puls' && p.on) pulsAsk();
    else if (p.t === 'offer') stationAnswer(p);
    else if (p.t === 'ice' && ST.peers[p.from] && p.c && p.c.candidate) {
      log('kandidat inn: ' + candType(p.c.candidate));
      if (!ST.peers[p.from].remoteDescription) { (ST.iceQ[p.from] || (ST.iceQ[p.from] = [])).push(p.c); }
      else addIce(ST.peers[p.from], p.c);
    }
    else if (p.t === 'bye') dropViewer(p.from);
    else if (p.t === 'ping') attention(p.name);
    else if (p.t === 'shout') shout(p);
    else if (p.t === 'react') F.burst(p.e, 12, (p.name || '') + ' ' + p.e);
    else if (p.t === 'show' || p.t === 'talk') { var v = ST.viewers[p.from]; if (v) { v[p.t] = !!p.on; updateParentBox(); } }
  });
  function stationAnswer(p) {
    log('fikk offer fra ' + p.from + ' (' + (p.name || '') + ')');
    dropViewer(p.from);
    var pc = new RTCPeerConnection(iceConf()); ST.peers[p.from] = pc;
    ST.iceQ[p.from] = ST.iceQ[p.from] || [];
    ST.viewers[p.from] = { name: p.name || '', show: false, talk: false, stream: null };
    pc.onicecandidate = function (e) { if (e.candidate) { rtBroadcast({ t: 'ice', to: p.from, c: cand(e.candidate) }); log('kandidat ut: ' + candType(e.candidate.candidate)); } };
    var onRemote = function (stream) { if (ST.viewers[p.from]) { ST.viewers[p.from].stream = stream; updateParentBox(); } };
    // Lyd og bilde fra forelderen kommer som to spor: samle dem i én strøm (ellers forsvinner stemmen)
    pc.ontrack = function (e) {
      var v = ST.viewers[p.from]; if (!v) return;
      if (!v.stream) v.stream = (e.streams && e.streams[0]) || new MediaStream();
      if (e.track && v.stream.getTracks().indexOf(e.track) < 0) v.stream.addTrack(e.track);
      v.stream._v = (v.stream._v || 0) + 1; updateParentBox();
    };
    pc.onaddstream = function (e) { onRemote(e.stream); };
    pc.oniceconnectionstatechange = function () {
      log('ice ' + p.from + ': ' + pc.iceConnectionState);
      if (pc.iceConnectionState === 'failed' || pc.iceConnectionState === 'disconnected') {
        clearTimeout(ST.iceT[p.from]);
        ST.iceT[p.from] = setTimeout(function () {
          if (ST.peers[p.from] === pc && (pc.iceConnectionState === 'failed' || pc.iceConnectionState === 'disconnected')) dropViewer(p.from);
        }, 5000);
      }
      if (pc.iceConnectionState === 'closed') dropViewer(p.from);
    };
    pcDo(pc, 'setRemoteDescription', descOf(p.sdp)).then(function () {
      flushIce(pc, ST.iceQ[p.from]);
      if (pc.addTrack) ST.stream.getTracks().forEach(function (tr) { pc.addTrack(tr, ST.stream); });
      else pc.addStream(ST.stream);
      return pcDo(pc, 'createAnswer');
    }).then(function (a) { return pcDo(pc, 'setLocalDescription', a); }).then(function () {
      rtBroadcast({ t: 'answer', to: p.from, sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } });
      log('sendte answer (' + pc.localDescription.sdp.length + ' tegn, kandidater: ' + candTypes(pc.localDescription.sdp) + ')');
      updateParentBox();
    }).catch(function (e) { log('answer-FEIL: ' + (e && (e.name + ' ' + e.message))); dropViewer(p.from); });
  }
  function dropViewer(k) {
    if (ST.peers[k]) { try { ST.peers[k].close(); } catch (e) {} delete ST.peers[k]; }
    if (ST.viewers[k]) { delete ST.viewers[k]; updateParentBox(); }
    if (ST.iceQ) delete ST.iceQ[k];
  }
  // Viser foreldrene på iPaden når de har trykket «Vis meg», og spiller av når de snakker
  function updateParentBox() {
    var box = $('parentbox'), cnt = $('viewcount');
    var keys = Object.keys(ST.viewers);
    if (cnt) cnt.textContent = keys.length ? '👀 ' + keys.map(function (k) { return ST.viewers[k].name; }).join(', ') + ' ' + t('watching') : t('nobodyW');
    if (!box) return;
    var showing = null, talking = null;
    keys.forEach(function (k) { var v = ST.viewers[k]; if (v.stream && v.show) showing = v; if (v.stream && v.talk) talking = v; });
    var v = showing || talking;
    if (!v) { box.className = 'parentbox hide'; return; }
    var el = $('parentv');
    if (el.srcObject !== v.stream || el._v !== v.stream._v) { el.srcObject = v.stream; el._v = v.stream._v; }
    el.muted = !talking; el.style.visibility = showing ? 'visible' : 'hidden';
    box.className = 'parentbox' + (showing ? '' : ' audioonly');
    var pr = el.play(); if (pr && pr.catch) pr.catch(function () {});
  }
  // Holder skjermen våken (gamle iPader har ikke Wake Lock: en liten video som går i loop hjelper)
  function keepAwake(on) {
    if (navigator.wakeLock && navigator.wakeLock.request) {
      if (on) navigator.wakeLock.request('screen').then(function (w) { ST.wake = w; }).catch(function () {});
      else if (ST.wake) { ST.wake.release(); ST.wake = null; }
      return;
    }
    var v = $('awake');
    if (on && !v) {
      v = document.createElement('video'); v.id = 'awake'; v.setAttribute('playsinline', ''); v.muted = true; v.loop = true;
      v.style.cssText = 'position:fixed;width:1px;height:1px;opacity:0.01;bottom:0;left:0';
      var c = document.createElement('canvas'); c.width = 2; c.height = 2;
      if (c.captureStream) { v.srcObject = c.captureStream(1); } else if (ST.stream) { v.srcObject = ST.stream; }
      document.body.appendChild(v); var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
    } else if (!on && v) { v.parentNode.removeChild(v); }
  }
  // Brun/hvit støy for søvn (lages i nettleseren, ingen lydfil)
  function noise(on) {
    if (!on) { if (ST.noise) { try { ST.noise.stop(); } catch (e) {} ST.noise = null; } return; }
    if (!AC || ST.noise) return;
    var ctx = levelMeter.ctx || (levelMeter.ctx = new AC()); if (ctx.resume) ctx.resume();
    var len = ctx.sampleRate * 4, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0), last = 0;
    for (var i = 0; i < len; i++) { var w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
    var src = ctx.createBufferSource(); src.buffer = b; src.loop = true; var g = ctx.createGain(); g.gain.value = 0.5;
    src.connect(g); g.connect(ctx.destination); src.start(0); ST.noise = src;
  }

  // ================================================================== Seer (telefon, PC, iPhone-appen)
  var VW = { stations: {}, pc: null, target: null, stream: null, mic: null, cam: null, talk: false, show: false, night: false, meter: null, alerts: [], seenAlert: F.ls('seenAlert') || '', iceQ: [], needTap: false, iceLost: 0, linked: false, snaps: {}, wallTimer: null, wallSig: '', wallAsked: 0, beats: {}, mapTimer: null, mapAsked: 0, view: F.ls('camview') === 'map' ? 'map' : 'wall', shout: 0, shoutAt: 0 };
  var shoutSaved = +F.ls('shoutpick'); if (shoutSaved >= 0 && shoutSaved < SHOUTS.length) VW.shout = shoutSaved;
  rtOn(function (p) {
    if (p.t === 'here') {
      var ny = !VW.stations[p.from];
      VW.stations[p.from] = { key: p.from, member: p.member, name: p.name, mode: p.mode, level: p.level, seen: Date.now() };
      // Et kamera som nettopp kom paa: be om bilde med det samme i stedet for aa vente paa neste runde
      if (ny && VW.wallTimer && !ST.active) rtBroadcast({ t: 'wall', to: p.from, on: true });
      if (S.tab === 'cam' && !ST.active) drawStations();
    }
    else if (p.t === 'gone') { delete VW.stations[p.from]; delete VW.snaps[p.from]; delete VW.beats[p.from]; if (VW.target === p.from) viewerClose(); if (S.tab === 'cam') drawStations(); }
    else if (p.t === 'answer' && VW.pc && p.from === VW.target) {
      VW.answered = Date.now(); log('fikk answer (kandidater: ' + candTypes(p.sdp.sdp) + ')');
      pcDo(VW.pc, 'setRemoteDescription', descOf(p.sdp)).then(function () { flushIce(VW.pc, VW.iceQ); diag(''); }).catch(function (e) { diag('sdp: ' + (e && e.message)); });
    }
    else if (p.t === 'ice' && VW.pc && p.from === VW.target && p.c && p.c.candidate) {
      log('kandidat inn: ' + candType(p.c.candidate));
      if (!VW.pc.remoteDescription) VW.iceQ.push(p.c); else addIce(VW.pc, p.c);
    }
    else if (p.t === 'beat' && !ST.active) {
      VW.beats[p.from] = { at: Date.now(), lvl: p.lvl || 0, mot: p.mot || 0, hot: !!p.hot };
      if (!VW.stations[p.from]) VW.stations[p.from] = { key: p.from, name: p.name || '', mode: p.mode || 'normal', seen: Date.now() };
      else { VW.stations[p.from].seen = Date.now(); VW.stations[p.from].name = p.name || VW.stations[p.from].name; VW.stations[p.from].mode = p.mode || VW.stations[p.from].mode; }
      if (S.tab === 'cam' && !VW.target) drawStations();
    }
    else if (p.t === 'snap' && !ST.active && p.img) {
      VW.snaps[p.from] = { img: p.img, at: Date.now(), lvl: p.lvl || 0, mot: p.mot || 0, hot: !!p.hot };
      VW.beats[p.from] = { at: Date.now(), lvl: p.lvl || 0, mot: p.mot || 0, hot: !!p.hot };
      if (!VW.stations[p.from]) VW.stations[p.from] = { key: p.from, name: p.name || '', mode: p.mode || 'normal', seen: Date.now() };
      else VW.stations[p.from].seen = Date.now();
      if (S.tab === 'cam' && !VW.target) drawStations();
    }
    else if (p.t === 'react' && !ST.active) { F.burst(p.e, 12, (p.name || '') + ' ' + p.e); }
    else if (p.t === 'alert') { F.toast((p.kind === 'motion' ? '🐾 ' : '🔔 ') + t('a_' + p.kind) + (p.name ? ' – ' + p.name : '')); loadAlerts(); }
    else if (p.t === '_joined' && !ST.active) rtBroadcast({ t: 'who', to: '*' });
    if (p.t === 'here' || p.t === 'gone') updateTile();
  });
  function viewerOpen(key) {
    camWatch(false);
    viewerClose(true);
    log('åpner ' + key + ' | ' + navigator.userAgent);
    VW.target = key; VW.answered = 0; VW.opened = Date.now(); VW.talk = false; VW.show = false; VW.night = !!(VW.stations[key] && VW.stations[key].mode === 'sleep');
    VW.iceQ = []; VW.needTap = false; VW.linked = false;
    var pc = new RTCPeerConnection(iceConf()); VW.pc = pc;
    if (pc.addTransceiver) {
      pc.addTransceiver('audio', { direction: 'sendrecv' });
      pc.addTransceiver('video', { direction: 'sendrecv' });
    }
    pc.onicecandidate = function (e) { if (e.candidate) { rtBroadcast({ t: 'ice', to: key, c: cand(e.candidate) }); log('kandidat ut: ' + candType(e.candidate.candidate)); } };
    pc.ontrack = function (e) {
      log('spor inn: ' + e.track.kind);
      VW.stream = e.streams && e.streams[0] ? e.streams[0] : (VW.stream || new MediaStream());
      if ((!e.streams || !e.streams[0]) && e.track && VW.stream.getTracks().indexOf(e.track) < 0) VW.stream.addTrack(e.track);
      var v = $('remotev'); if (v && v.srcObject !== VW.stream) { v.srcObject = VW.stream; playVid(v); }
      if (e.track.kind === 'audio') VW.meter = levelMeter(VW.stream);
    };
    pc.onaddstream = function (e) {
      VW.stream = e.stream;
      var v = $('remotev'); if (v) { v.srcObject = VW.stream; playVid(v); }
    };
    pc.oniceconnectionstatechange = function () {
      var s = pc.iceConnectionState; log('ice: ' + s);
      if (s === 'connected' || s === 'completed') { VW.linked = true; clearTimeout(VW.iceLost); }
      if (s === 'failed' || s === 'disconnected') {
        clearTimeout(VW.iceLost);
        VW.iceLost = setTimeout(function () {
          if (VW.pc !== pc) return;
          if (pc.iceConnectionState === 'failed' || pc.iceConnectionState === 'disconnected') viewerRestart(pc, key);
        }, 5000);
      }
      vstateSync();
    };
    // Si fra hva som er galt hvis det henger
    clearTimeout(VW.watchdog);
    VW.watchdog = setTimeout(function check() {
      if (VW.pc !== pc) return;
      var v = $('remotev');
      if (v && v.videoWidth > 0) { VW.linked = true; vstateSync(); return; }
      var s = pc.iceConnectionState;
      if (s === 'connected' || s === 'completed') { VW.linked = true; vstateSync(); return; }
      if (!VW.answered) diag(t('noAnswer')); else diag(t('noNet') + ' (' + s + ')');
      VW.watchdog = setTimeout(check, 4000);
    }, 9000);
    var me = S.me || {};
    var offerOpts = pc.addTransceiver ? undefined : { offerToReceiveAudio: true, offerToReceiveVideo: true };
    pcDo(pc, 'createOffer', offerOpts).then(function (o) { return pcDo(pc, 'setLocalDescription', o); }).then(function () {
      rtBroadcast({ t: 'offer', to: key, name: me.name || '', sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } });
      log('sendte offer (' + pc.localDescription.sdp.length + ' tegn, sanntid tilkoblet=' + RT.joined + ')');
    }).catch(function (e) { log('offer-FEIL: ' + (e && e.message)); });
    F.render();
  }
  function viewerRestart(pc, key) {
    log('iceRestart');
    pcDo(pc, 'createOffer', { iceRestart: true }).then(function (o) { return pcDo(pc, 'setLocalDescription', o); }).then(function () {
      rtBroadcast({ t: 'offer', to: key, name: (S.me && S.me.name) || '', sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } });
    }).catch(function (e) { log('restart-FEIL: ' + (e && e.message)); diag(t('noNet')); });
  }
  // Gammel Safari gjør kandidaten om til {} i JSON – send feltene eksplisitt
  function cand(c) { return { candidate: c.candidate, sdpMid: c.sdpMid, sdpMLineIndex: c.sdpMLineIndex }; }
  function candType(c) { var m = / typ (\w+)/.exec(c || ''); var pr = / (udp|tcp) /i.exec(c || ''); return (m ? m[1] : '?') + (pr ? '/' + pr[1].toLowerCase() : ''); }
  function candTypes(sdp) { var out = {}; (sdp.match(/a=candidate:[^\r\n]+/g) || []).forEach(function (c) { out[candType(c)] = (out[candType(c)] || 0) + 1; }); return JSON.stringify(out); }
  function diag(msg) { if (msg) log('diagnose: ' + msg); _diag(msg); }
  function _diag(msg) { var st = $('vstate'); if (st && msg) st.innerHTML = esc(msg) + '<br><button class="chip" data-act="vretry" style="margin-top:10px">↻ ' + esc(t('retry')) + '</button>'; }
  function viewerClose(silent) {
    if (VW.target) rtBroadcast({ t: 'bye', to: VW.target });
    if (VW.pc) { try { VW.pc.close(); } catch (e) {} }
    MED.drop('vtalk'); MED.drop('vshow');
    VW.pc = null; VW.target = null; VW.stream = null; VW.mic = null; VW.cam = null; VW.meter = null; VW.iceQ = []; VW.linked = false; VW.needTap = false;
    theaterOn(false);
    if (!silent) F.render();
  }
  // Hva skal stå i statusfeltet akkurat nå? (Tegnes skjermen på nytt, må den vite dette.)
  function vstateText() {
    if (!VW.pc) return t('connecting');
    var v = $('remotev');
    if (VW.linked || (v && v.videoWidth > 0)) return '● ' + t('liveOn');
    var s2 = VW.pc.iceConnectionState;
    return s2 === 'failed' ? t('noNet') : t('connecting');
  }
  function vstateSync() { var st = $('vstate'); if (st && !/<button/.test(st.innerHTML)) st.textContent = vstateText(); }
  // Oppdater bare knappen, ikke hele skjermen – ellers mister vi bildet og statusen
  function vbtn(act, on) { var b = document.querySelector('[data-act="' + act + '"]'); if (b) b.className = 'theico' + (on ? ' on' : ''); }

  function sender(kind) {
    var r = null; if (!VW.pc) return r;
    if (VW.pc.getTransceivers) VW.pc.getTransceivers().forEach(function (x) { if (x.receiver && x.receiver.track && x.receiver.track.kind === kind) r = x.sender; });
    else if (VW.pc.getSenders) VW.pc.getSenders().forEach(function (x) { if (x.track && x.track.kind === kind) r = x; });
    return r;
  }
  function toggleTalk() {
    VW.talk = !VW.talk;
    var go = VW.talk && !VW.mic ? MED.get('vtalk', { audio: true }).then(function (s) { VW.mic = s; }) : Promise.resolve();
    go.then(function () {
      var snd = sender('audio'); if (snd) snd.replaceTrack(VW.talk && VW.mic ? VW.mic.getAudioTracks()[0] : null);
      rtBroadcast({ t: 'talk', to: VW.target, on: VW.talk });
      vbtn('vtalk', VW.talk);
    }).catch(function () { VW.talk = false; vbtn('vtalk', false); F.toast(t('noMedia')); });
  }
  function toggleShow() {
    VW.show = !VW.show;
    var go = VW.show && !VW.cam ? MED.get('vshow', { video: true }, { video: { facingMode: 'user', width: { ideal: 480 } } }).then(function (s) { VW.cam = s; }) : Promise.resolve();
    go.then(function () {
      var snd = sender('video'); if (snd) snd.replaceTrack(VW.show && VW.cam ? VW.cam.getVideoTracks()[0] : null);
      rtBroadcast({ t: 'show', to: VW.target, on: VW.show });
      vbtn('vshow', VW.show);
    }).catch(function () { VW.show = false; vbtn('vshow', false); F.toast(t('noMedia')); });
  }
  // ---------------------------------------------------------------- Søvnrapport
  var SLP = { log: [], clips: [], all: [], logAts: [], bins: [], pick: null, night: null, at: 0, urls: {}, err: '' };
  var SHORTDAY = { no: ['søn', 'man', 'tir', 'ons', 'tor', 'fre', 'lør'], mk: ['нед', 'пон', 'вто', 'сре', 'чет', 'пет', 'саб'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
  // En natt regnes fra kl. 12 til kl. 12 neste dag, så klokka 02 hører til kvelden før
  function nightKey(d) { var x = new Date(d.getTime()); if (x.getHours() < 12) x.setDate(x.getDate() - 1); return F.ymd(x); }
  function nightFrom(key) { var p = key.split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12, 0, 0); }
  function nightLabel(key) {
    var today = nightKey(new Date());
    if (key === today) return t('thisNight');
    var y = nightFrom(today); y.setDate(y.getDate() - 1);
    if (key === F.ymd(y)) return t('lastNight');
    var d = nightFrom(key), day = (SHORTDAY[S.lang] || SHORTDAY.en)[d.getDay()];
    return day + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '.';
  }
  function loadSleep(key) {
    if (!S.family) return;
    SLP.night = key || SLP.night || nightKey(new Date());
    SLP.err = ''; SLP.pick = null;
    var from = nightFrom(SLP.night), to = new Date(from.getTime() + 86400000);
    var since = new Date(Date.now() - 14 * 86400000).toISOString();
    Promise.all([
      F.rest('sleep_log', 'family_id=eq.' + S.family.id + '&at=gte.' + encodeURIComponent(from.toISOString()) + '&at=lt.' + encodeURIComponent(to.toISOString()) + '&select=*&order=at&limit=1500'),
      F.rest('sleep_clips', 'family_id=eq.' + S.family.id + '&at=gt.' + encodeURIComponent(since) + '&select=*&order=at.desc&limit=400'),
      F.rest('sleep_log', 'family_id=eq.' + S.family.id + '&at=gt.' + encodeURIComponent(since) + '&select=at&order=at.desc&limit=8000')
    ]).then(function (r) {
      SLP.log = r[0] || []; SLP.all = r[1] || []; SLP.logAts = r[2] || []; SLP.at = Date.now(); SLP.err = '';
      SLP.clips = SLP.all.filter(function (c) { var at = new Date(c.at); return at >= from && at < to; });
      if (S.tab === 'cam') { var box = $('sleepbox'); if (box) box.innerHTML = sleepInner(); var ab = $('alertlist'); if (ab) ab.innerHTML = alertsHtml(); }
    }).catch(function () {
      SLP.err = t('sleepErr'); SLP.log = []; SLP.all = []; SLP.clips = []; SLP.logAts = [];
      if (S.tab === 'cam') { var box = $('sleepbox'); if (box) box.innerHTML = sleepInner(); var ab = $('alertlist'); if (ab) ab.innerHTML = alertsHtml(); }
    });
  }
  // Hvilke netter finnes i arkivet? Også stille netter med kurve, uten klipp.
  function nightList() {
    var seen = {}, out = [], cur = nightKey(new Date());
    seen[cur] = 0; out.push(cur);
    SLP.all.forEach(function (c) {
      var k = nightKey(new Date(c.at));
      if (!(k in seen)) { seen[k] = 0; out.push(k); }
      seen[k]++;
    });
    (SLP.logAts || []).forEach(function (row) {
      var k = nightKey(new Date(row.at));
      if (!(k in seen)) { seen[k] = 0; out.push(k); }
    });
    out.sort(function (a, b) { return a < b ? 1 : -1; });
    return out.map(function (k) { return { key: k, n: seen[k] || 0 }; });
  }
  function hm(d) { return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function approxDb(level) {
    var n = Math.max(0, Math.min(100, Math.round(level || 0)));
    return Math.round(28 + n * 0.55);
  }
  function wakeCount(L) {
    if (!L || !L.length) return 0;
    var wakes = 0, quiet = 0, inNoise = false, i;
    for (i = 0; i < L.length; i++) {
      if ((L[i].peak || 0) > 28) {
        if (!inNoise && quiet >= 8) wakes++;
        inNoise = true; quiet = 0;
      } else {
        quiet++;
        if (quiet >= 3) inNoise = false;
      }
    }
    return wakes;
  }
  function sleepInner() {
    var nights = nightList();
    var picker = nights.length > 1 ? '<div class="nights">' + nights.map(function (x) {
      return '<button class="chip ' + (x.key === SLP.night ? 'on' : '') + '" data-act="night" data-k="' + x.key + '">' + esc(nightLabel(x.key)) + (x.n ? ' <b>' + x.n + '</b>' : '') + '</button>';
    }).join('') + '</div>' : '';
    if (SLP.err) return picker + '<div class="card"><p class="mute">' + esc(SLP.err) + '</p><button class="pri big" data-act="sleepretry">' + esc(t('retry')) + '</button></div>';
    if (!SLP.log.length && !SLP.clips.length) return picker + '<div class="mute">' + esc(t('noNight')) + '</div>';
    return picker + sleepBody();
  }
  function sleepBody() {
    // Ett stolpediagram over natta: samler minuttene i 60 like bolker
    var L = SLP.log, first = L.length ? new Date(L[0].at).getTime() : Date.now(), last = L.length ? new Date(L[L.length - 1].at).getTime() : Date.now();
    var span = Math.max(60000, last - first), N = 60, bins = [];
    for (var i = 0; i < N; i++) bins.push({ p: 0, n: 0, c: 0, at: null });
    L.forEach(function (x) {
      var k = Math.min(N - 1, Math.floor((new Date(x.at).getTime() - first) / span * N));
      if (x.peak > bins[k].p) { bins[k].p = x.peak; bins[k].at = x.at; }
      bins[k].n++; bins[k].c += (x.coughs || 0);
    });
    SLP.bins = bins;
    var loudest = null;
    L.forEach(function (x) { if (!loudest || x.peak > loudest.peak) loudest = x; });
    // Roet seg: første minutt der det er stille de neste 20 minuttene
    var calm = null;
    for (var j = 0; j < L.length; j++) {
      var ok = true;
      for (var k2 = j; k2 < L.length && new Date(L[k2].at) - new Date(L[j].at) < 1200000; k2++) if (L[k2].peak > 28) { ok = false; break; }
      if (ok && L.length - j > 10) { calm = L[j]; break; }
    }
    var coughs = 0;
    L.forEach(function (x) { coughs += (x.coughs || 0); });
    var wakes = wakeCount(L);
    var parts = [];
    if (coughs) parts.push(coughs === 1 ? t('cough1') : coughs + ' ' + t('coughs'));
    if (SLP.clips.length) parts.push(SLP.clips.length === 1 ? t('sound1') : SLP.clips.length + ' ' + t('sounds'));
    if (wakes) parts.push(wakes === 1 ? t('wake1') : wakes + ' ' + t('wakes'));
    if (!parts.length) parts.push(t('calmNight'));
    if (loudest && loudest.peak > 30) parts.push(t('loudestAt') + ' ' + hm(new Date(loudest.at)) + ' · ≈ ' + approxDb(loudest.peak) + ' ' + t('approxDb'));
    var out = '<div class="slphead"><b>' + esc(parts.join(' · ')) + '</b>' + (calm ? '<span class="mute"> · ' + esc(t('slept') + ' ' + hm(new Date(calm.at))) + '</span>' : '') + '</div>';
    // Si tydelig at monitoren faktisk gikk, så «ingen lyder» ikke forveksles med «var ikke på»
    if (L.length) out += '<div class="mute slpran">' + esc(t('ranFrom') + ' ' + hm(new Date(first)) + '–' + hm(new Date(last)) + (coughs ? '' : ' · ' + t('noCough'))) + '</div>';
    if (L.length) {
      out += '<div class="slpgraph" data-act="slpgraph">' + bins.map(function (b, i) {
        return '<i data-act="slpbin" data-i="' + i + '" style="height:' + Math.max(3, b.p) + '%"' + (b.c ? ' class="cgh' + (SLP.pick === i ? ' on' : '') + '"' : b.p > 45 ? ' class="hi' + (SLP.pick === i ? ' on' : '') + '"' : (SLP.pick === i ? ' class="on"' : '')) + '></i>';
      }).join('') + '</div><div class="slpax"><span>' + esc(hm(new Date(first))) + '</span><span>' + esc(hm(new Date(last))) + '</span></div>';
      out += '<div class="slpread">' + esc(slpRead()) + '</div>';
    }
    out += '<div class="mute slpclips">' + esc(t('clips')) + '</div>';
    if (!SLP.clips.length) out += '<div class="mute">' + esc(t('noClips')) + '</div>';
    SLP.clips.forEach(function (c) {
      out += '<div class="ev row"><button class="clipbtn" data-act="playclip" data-id="' + c.id + '" data-p="' + esc(c.path) + '">▶</button>' +
        '<div class="grow"><b>' + esc(hm(new Date(c.at))) + '</b> <span class="mute">' + esc((c.label || '') + ' · ' + c.secs + ' s') + '</span></div>' +
        (c.heard ? '<span class="mute">' + esc(t('heard')) + '</span>' : '<span class="newdot">' + esc(t('newClip')) + '</span>') + '</div>';
    });
    out += '<div class="mute slphint">' + esc(t('recHint')) + ' ' + esc(t('keptFor')) + '</div>';
    return out;
  }
  function slpRead() {
    var b = SLP.bins && SLP.pick != null ? SLP.bins[SLP.pick] : null;
    if (!b) return t('explore');
    if (!b.n) return t('gap');
    var txt = t('peak') + ' ' + hm(new Date(b.at)) + ' · ' + b.p + '/100 · ≈ ' + approxDb(b.p) + ' ' + t('approxDb');
    if (b.c) txt += ' · ' + (b.c === 1 ? t('cough1') : b.c + ' ' + t('coughs'));
    return txt;
  }
  function playClip(id, path) {
    var go = SLP.urls[path] ? Promise.resolve(SLP.urls[path]) : F.api('POST', '/storage/v1/object/sign/chat/' + path.split('/').map(encodeURIComponent).join('/'), { expiresIn: 3600 })
      .then(function (r) { var u = r && (r.signedURL || r.signedUrl); if (!u) throw new Error('nope'); SLP.urls[path] = F.URL0 + '/storage/v1' + (u.charAt(0) === '/' ? '' : '/') + u; return SLP.urls[path]; });
    go.then(function (u) {
      var a = new Audio(u), marked = false;
      function heard() {
        if (marked) return; marked = true;
        SLP.clips.forEach(function (c) { if (c.id === id) c.heard = true; });
        var box = $('sleepbox'); if (box) box.innerHTML = sleepInner();
        F.patch('sleep_clips', 'id=eq.' + id, { heard: true }).catch(function () {});
      }
      function fail() { F.toast(t('clipFail')); }
      if (a.addEventListener) a.addEventListener('playing', heard);
      else a.onplaying = heard;
      var pr = a.play();
      if (pr && pr.then) pr.then(function () { if (!a.paused) heard(); }).catch(fail);
      else setTimeout(function () { if (!a.paused && a.currentTime > 0) heard(); else if (a.error) fail(); }, 500);
    }).catch(function () { F.toast(t('clipFail')); });
  }

  function loadAlerts() {
    if (!S.family) return;
    var since = new Date(Date.now() - 86400000).toISOString();
    F.rest('alerts', 'family_id=eq.' + S.family.id + '&created_at=gt.' + encodeURIComponent(since) + '&select=*&order=created_at.desc&limit=30').then(function (r) {
      VW.alerts = r || []; var box = $('alertlist'); if (box) box.innerHTML = alertsHtml();
    }).catch(function () {});
  }
  function hhmm(iso) { var d = new Date(iso); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function alertsHtml() {
    if (window.F_TIMELINE && window.F_TIMELINE.render) return window.F_TIMELINE.render(VW.alerts, SLP.all, SLP.log, { lang: S.lang });
    if (!VW.alerts.length) return '<div class="mute">' + esc(t('noAlerts')) + '</div>';
    return VW.alerts.map(function (a) { return '<div class="ev row"><span class="av s" style="background:#f3e7da">' + (a.kind === 'motion' ? '🐾' : a.kind === 'bark' ? '🐶' : a.kind === 'cry' ? '🌙' : '🔔') + '</span><div class="grow"><b>' + esc(t('a_' + a.kind)) + '</b><div class="mute">' + esc(a.label || '') + ' · ' + hhmm(a.created_at) + '</div></div></div>'; }).join('');
  }

  // ---------------------------------------------------------------- Visning: Kamera-fanen
  function camView() {
    if (ST.active) return stationView();
    if (VW.target) return viewerView();
    theaterOn(false);
    var saved = F.ls('station') || {};
    ST.mode = ST.mode || saved.mode || 'normal'; ST.name = ST.name || saved.name || t('camNames').split(',')[0]; ST.sens = saved.sens || ST.sens;
    var out = '<h1 class="top">' + esc(t('watch')) + '</h1>' + (F.camPill ? F.camPill() : '');
    // Si fra med én gang, i stedet for å la dem trykke «Start kamera» forgjeves
    if (!ST.err && !S.embed && navigator.standalone === true && !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) ST.err = { kind: 'Standalone', detail: 'hjem-skjerm-ikon' };
    if (ST.err) out += camErrCard();
    // Sto denne iPaden som kamera sist? Da er det ett trykk tilbake, ikke tre.
    if (!ST.err && saved.mode && S.me.role === 'home' && !S.embed) {
      var lbl = saved.mode === 'sleep' ? t('mSleep') : saved.mode === 'dog' ? t('mDog') : t('mNormal');
      out += '<button class="pri big resume" data-act="camresume">▶️ ' + esc(t('resume') + ' ' + lbl + (saved.name ? ' · ' + saved.name : '')) + '</button>';
    }
    out += '<div class="card"><h2>' + esc(t('cams')) + '</h2>' + camViewTabs() +
      '<div id="stations">' + (VW.view === 'map' ? houseHtml() : stationsHtml()) + '</div></div>';
    out += '<div class="card"><h2>' + esc(t('alerts')) + '</h2><div id="alertlist">' + alertsHtml() + '</div></div>';
    out += '<div class="card"><h2>' + esc(t('sleepRep')) + '</h2><div id="sleepbox">' + sleepInner() + '</div><button class="big" data-act="gosleep" style="margin-top:10px">' + esc(t('sleepRep')) + ' →</button></div>';
    if (!S.embed) {
      out += '<div class="card"><h2>' + esc(t('beCam')) + '</h2><div class="mute">' + esc(t('camName')) + '</div><div class="wrapflex" style="margin:6px 0 10px">' +
        t('camNames').split(',').map(function (n) { return '<button class="chip ' + (ST.name === n ? 'on' : '') + '" data-act="camname" data-n="' + esc(n) + '">' + esc(n) + '</button>'; }).join('') + '</div>' +
        '<div class="mute">' + esc(t('mode')) + '</div><div class="wrapflex" style="margin:6px 0 10px">' +
        [['normal', 'mNormal'], ['sleep', 'mSleep'], ['dog', 'mDog']].map(function (m) { return '<button class="chip ' + (ST.mode === m[0] ? 'on' : '') + '" data-act="cammode" data-m="' + m[0] + '">' + esc(t(m[1])) + '</button>'; }).join('') + '</div>' +
        (ST.mode !== 'normal' ? '<div class="mute">' + esc(t('sens')) + '</div><div class="wrapflex" style="margin:6px 0 10px">' + ['low', 'mid', 'high'].map(function (x) { return '<button class="chip ' + (ST.sens === x ? 'on' : '') + '" data-act="camsens" data-s="' + x + '">' + esc(t(x)) + '</button>'; }).join('') + '</div>' : '') +
        '<button class="pri big" data-act="camstart">▶️ ' + esc(t('start')) + '</button></div>';
    }
    return out;
  }
  function stationKeys() {
    var now = Date.now();
    return Object.keys(VW.stations).filter(function (k) { return now - VW.stations[k].seen < 12000; });
  }
  var lookingSince = 0;
  function cameraTile() {
    return '<button class="glass camtile" data-tab="cam"><span class="tilehead">' + esc(t0('cam')) + '<span aria-hidden="true">›</span></span>' +
      '<span class="lens" aria-hidden="true"><i></i></span><span id="camreading"></span></button>';
  }
  function updateTile() {
    var el = $('camreading'); if (!el) return;
    var keys = stationKeys(), cam = RT.joined && VW.stations[keys[0]];
    var level = cam && typeof cam.level === 'number' ? Math.round(Math.max(0, Math.min(100, cam.level))) : null;
    var status = cam ? cam.name + (keys.length > 1 ? ' +' + (keys.length - 1) : '') :
      t(Date.now() - lookingSince < 5000 ? 'camSearch' : RT.joined ? 'camIdle' : 'camUnavailable');
    el.parentNode.className = 'glass camtile' + (cam ? ' streaming' : '');
    el.innerHTML = '<strong>' + esc(status) + '</strong>' + (cam ? '<em>' + esc(t('liveOn')) + '</em>' : '') +
      '<span class="meterlabel">' + esc(t('level')) + ' · ' + (level == null ? '—' : level + '%') +
      '</span><span class="soundtrack"><i style="width:' + (level || 0) + '%"></i></span>';
  }
  // ---------------------------------------------------------------- Oversiktsveggen, seersiden
  function wallKeys() {
    var now = Date.now();
    return Object.keys(VW.stations).filter(function (k) { return now - VW.stations[k].seen < 14000; }).sort();
  }
  function modeIcon(m) { return m === 'sleep' ? '🌙' : m === 'dog' ? '🐶' : '📷'; }
  function modeName(m) { return t(m === 'sleep' ? 'mSleep' : m === 'dog' ? 'mDog' : 'mNormal'); }
  function wallAgo(at) {
    var sec = Math.round((Date.now() - at) / 1000);
    if (sec < 5) return t('now');
    if (sec < 60) return sec + ' ' + t('sAgo');
    return Math.round(sec / 60) + ' ' + t('minAgo');
  }
  function stationsHtml() {
    var keys = wallKeys();
    if (!keys.length) return '<div class="mute">' + esc(t('noCams')) + '</div>';
    var html = '<div class="cwgrid">' + keys.map(function (k) {
      var st = VW.stations[k], sn = VW.snaps[k];
      return '<button class="cwtile' + (sn && sn.hot ? ' hot' : '') + '" id="cw' + k + '" data-act="watch" data-id="' + k + '">' +
        '<span class="cwshot">' +
          (sn ? '<img class="cwimg" id="cwi' + k + '" src="' + sn.img + '" alt="">' : '<img class="cwimg" id="cwi' + k + '" alt="">') +
          '<span class="cwwait" id="cww' + k + '">' + esc(sn ? '' : t('wallWait')) + '</span>' +
          '<span class="cwmode">' + modeIcon(st.mode) + '</span>' +
          '<span class="cwglow"></span>' +
        '</span>' +
        '<span class="cwfoot"><b>' + esc(st.name || modeName(st.mode)) + '</b>' +
          '<span class="cwbar"><i id="cwb' + k + '" style="width:' + (sn ? Math.max(2, Math.min(100, sn.lvl)) : 0) + '%"></i></span>' +
          '<span class="mute cwseen" id="cws' + k + '">' + esc(sn ? wallAgo(sn.at) : t('wallTap')) + '</span>' +
        '</span></button>';
    }).join('') + '</div>';
    return html + '<div class="mute cwhint">' + esc(t('wallHint')) + '</div>';
  }
  // Bildene byttes i de rutene som alt staar der, saa veggen ikke blinker hvert femte sekund
  function paintSnaps() {
    wallKeys().forEach(function (k) {
      var sn = VW.snaps[k]; if (!sn) return;
      var im = $('cwi' + k); if (im && im.getAttribute('src') !== sn.img) im.src = sn.img;
      var w = $('cww' + k); if (w && w.innerHTML) w.innerHTML = '';
      var b = $('cwb' + k); if (b) b.style.width = Math.max(2, Math.min(100, sn.lvl)) + '%';
      var se = $('cws' + k); if (se) se.innerHTML = esc(sn.hot ? t('wallHot') : wallAgo(sn.at));
      var ti = $('cw' + k);
      if (ti) ti.className = 'cwtile' + (sn.hot && Date.now() - sn.at < 12000 ? ' hot' : '');
    });
  }
  function drawStations() {
    var b = $('stations'); if (!b) return;
    var sig = VW.view + '|' + wallKeys().join(',');
    if (sig === VW.wallSig && b.firstChild) { if (VW.view === 'map') paintHouse(); else paintSnaps(); return; }
    VW.wallSig = sig; b.innerHTML = VW.view === 'map' ? houseHtml() : stationsHtml();
    if (VW.view === 'map') bindShout();
  }
  // Veggen koster ingenting naar ingen ser paa den: kameraene spoerres bare mens denne skjermen er aapen.
  function wallWatch(on) {
    clearInterval(VW.wallTimer); VW.wallTimer = null;
    if (!on) return;
    var ask = function () {
      if (S.tab !== 'cam' || ST.active || VW.target) { wallWatch(false); return; }
      if (Date.now() - (VW.wallAsked || 0) < 4000) return;   // skjermen kan tegnes flere ganger - ikke mas paa kameraene
      VW.wallAsked = Date.now();
      rtBroadcast({ t: 'wall', to: '*', on: true });
    };
    ask();
    VW.wallTimer = setInterval(ask, 12000);
  }

  // ---------------------------------------------------------------- Huskartet (C13), seersiden
  // Plantegninga er EN svg, og det finnes ikke ett eneste bilde i den. Rommet lyser rolig naar kameraet
  // staar der og det er stille, og varmt naar det er lyd eller bevegelse - saa kartet kan staa paa iPaden
  // hele natta uten at noen foeler seg overvaaket. Rommene er de fire navnene «Gjoer denne til kamera»
  // alt tilbyr, og kameranavnet slaas opp paa alle tre spraak, saa et kamera doept paa makedonsk havner
  // likevel i riktig rom. Emojiene er fra Emoji 11 eller eldre, saa de finnes ogsaa paa iOS 12 (se C11).
  var HROOMS = [
    { i: 3, ico: '\uD83C\uDF7D\uFE0F', x: 12, y: 12, w: 140, h: 74 },
    { i: 1, ico: '\uD83E\uDDF8', x: 168, y: 12, w: 140, h: 74 },
    { i: 2, ico: '\uD83D\uDEAA', x: 12, y: 94, w: 296, h: 40 },
    { i: 0, ico: '\uD83D\uDECB\uFE0F', x: 12, y: 142, w: 296, h: 60 }
  ];
  // Hvilket rom hoerer dette kameranavnet til? -1 = et navn vi ikke kjenner igjen.
  function roomIdx(name) {
    if (!name) return -1;
    var langs = ['no', 'mk', 'en'], hit = -1;
    langs.forEach(function (lg) {
      if (hit >= 0 || !TX[lg]) return;
      TX[lg].camNames.split(',').forEach(function (n, i) { if (hit < 0 && n === name) hit = i; });
    });
    return hit;
  }
  function roomName(i) { var a = t('camNames').split(','); return a[i] || ''; }
  // Fordel kameraene paa rommene. To kameraer i samme rom: det foerste tar rommet, resten blir egne brikker.
  function housePlan() {
    var keys = wallKeys(), byRoom = {}, extra = [];
    keys.forEach(function (k) {
      var st = VW.stations[k], r = roomIdx(st.name);
      if (r >= 0 && !byRoom[r]) byRoom[r] = k; else extra.push(k);
    });
    return { byRoom: byRoom, extra: extra, keys: keys };
  }
  // Et rom er «varmt» naar kameraet nettopp meldte lyd eller bevegelse. 12 sekunder, som paa veggen.
  function beatHot(k) { var b = VW.beats[k]; return !!(b && b.hot && Date.now() - b.at < 12000); }
  function roomCls(k) { return 'hkroom' + (!k ? ' off' : beatHot(k) ? ' hot' : ' calm'); }
  function roomState(k) { return !k ? t('hkNoCam') : beatHot(k) ? t('wallHot') : t('hkQuiet'); }
  function houseHtml() {
    var plan = housePlan();
    if (!plan.keys.length) return '<div class="mute">' + esc(t('noCams')) + '</div>';
    var svg = '<svg class="hksvg" viewBox="0 0 320 214" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
      '<rect class="hkplan" x="3" y="3" width="314" height="208" rx="18" ry="18"></rect>';
    HROOMS.forEach(function (r) {
      var k = plan.byRoom[r.i], cx = r.x + r.w / 2, cy = r.y + r.h / 2, tall = r.h >= 60;
      // Lydringene gaar ut fra romikonet, ikke tvers over navnet
      var px = tall ? cx : r.x + 26, py = tall ? cy - 14 : cy + 6;
      svg += '<g class="' + roomCls(k) + '" id="hkr' + r.i + '"' + (k ? ' data-act="watch" data-id="' + k + '"' : '') + '>' +
        '<rect class="hkfill" x="' + r.x + '" y="' + r.y + '" width="' + r.w + '" height="' + r.h + '" rx="12" ry="12"></rect>' +
        '<rect class="hkgrow" id="hkg' + r.i + '" x="' + r.x + '" y="' + (r.y + r.h) + '" width="' + r.w + '" height="0" rx="12" ry="12"></rect>' +
        '<circle class="hkring r1" cx="' + px + '" cy="' + py + '" r="10"></circle>' +
        '<circle class="hkring r2" cx="' + px + '" cy="' + py + '" r="15"></circle>' +
        '<circle class="hkring r3" cx="' + px + '" cy="' + py + '" r="21"></circle>' +
        (tall ? '<text class="hkico" x="' + cx + '" y="' + (cy - 15) + '">' + r.ico + '</text>' : '') +
        '<text class="hkname" x="' + cx + '" y="' + (tall ? cy + 7 : cy - 1) + '">' + (tall ? '' : r.ico + ' ') + esc(roomName(r.i)) + '</text>' +
        '<text class="hkstate" id="hks' + r.i + '" x="' + cx + '" y="' + (tall ? cy + 23 : cy + 14) + '">' + esc(roomState(k)) + '</text>' +
        '</g>';
    });
    svg += '</svg>';
    var out = '<div class="hkline" id="hkline">' + esc(houseLine(plan)) + '</div><div class="hkbox">' + svg + '</div>';
    if (plan.extra.length) {
      out += '<div class="hkextra">' + plan.extra.map(function (k) {
        var st = VW.stations[k];
        return '<button class="hkchip' + (beatHot(k) ? ' hot' : '') + '" id="hkc' + k + '" data-act="watch" data-id="' + k + '">' +
          modeIcon(st.mode) + ' ' + esc(st.name || modeName(st.mode)) + '</button>';
      }).join('') + '</div>';
    }
    return out + shoutsHtml() + '<div class="mute cwhint">' + esc(t('hkHint')) + '</div>';
  }

  // ---------------------------------------------------------------- Rop i rommet (C14), seersiden
  // Fire rop med hver sin farge. Valget huskes, saa «Middag!» er ett hold unna neste gang.
  function shoutsHtml() {
    return '<div class="hkshouts"><div class="hkshead">\uD83D\uDCE3 ' + esc(t('shoutPick')) + '</div>' +
      SHOUTS.map(function (sh, i) {
        var on = VW.shout === i;
        return '<button class="hksc' + (on ? ' on' : '') + '" id="hksc' + i + '" data-act="shoutpick" data-i="' + i + '"' +
          (on ? ' style="background:' + sh.c + ';color:#fff"' : '') + '>' + sh.e + ' ' + esc(t(sh.k)) + '</button>';
      }).join('') + '<div class="mute cwhint">' + esc(t('shoutHold')) + '</div></div>';
  }
  // Magien: rommet fylles med farge nedenfra mens du holder, og i det det er fullt gaar ropet av gaarde.
  var HOLD_MS = 900;
  function shoutNow() { return SHOUTS[VW.shout] || SHOUTS[0]; }
  // Fargen i et rom er en vanlig <rect> som vokser med setAttribute - ingen CSS-animasjon aa vente paa,
  // og ingenting gammel Safari ikke klarer.
  function roomPaint(r) {
    return function (f) {
      var g = $('hkg' + r.i); if (!g || !g.setAttribute) return;
      var h = Math.max(0, Math.min(1, f)) * r.h;
      g.setAttribute('fill', shoutNow().c);
      g.setAttribute('y', String(r.y + r.h - h));
      g.setAttribute('height', String(h));
    };
  }
  // Brikkene under kartet (kameraer i rom vi ikke kjenner igjen) fylles med en vanlig gradient
  function chipPaint(el) {
    return function (f) {
      var pct = Math.round(Math.max(0, Math.min(1, f)) * 100);
      if (!pct) { el.style.background = ''; el.style.color = ''; return; }
      el.style.background = 'linear-gradient(to top, ' + shoutNow().c + ' ' + pct + '%, transparent ' + pct + '%)';
      el.style.color = pct > 55 ? '#fff' : '';
    };
  }
  // Hold inne = rop. Kort trykk = live video, som foer. Derfor ingen preventDefault her.
  function holdBind(el, paint, key, label) {
    if (!el || el.getAttribute('data-hb')) return;   // kartet kan tegnes to ganger - bind bare en gang
    el.setAttribute('data-hb', '1');
    var tick = null;
    var stop = function () { clearInterval(tick); tick = null; paint(0); };
    var down = function () {
      if (tick) return;
      var at = Date.now();
      paint(0.02);
      tick = setInterval(function () {
        var f = (Date.now() - at) / HOLD_MS;
        if (f < 1) { paint(f); return; }
        clearInterval(tick); tick = null;
        shoutFire(key, label);
        paint(1);                                    // rommet staar fullt et oeyeblikk, saa slipper det
        setTimeout(function () { paint(0); }, 1100);
      }, 50);
    };
    el.addEventListener('touchstart', down);
    el.addEventListener('mousedown', down);
    el.addEventListener('touchmove', stop);
    el.addEventListener('touchend', stop);
    el.addEventListener('touchcancel', stop);
    el.addEventListener('mouseup', stop);
    el.addEventListener('mouseleave', stop);
  }
  function shoutFire(key, label) {
    var sh = shoutNow();
    VW.shoutAt = Date.now();                         // saa trykket som foelger ikke ogsaa aapner live video
    rtBroadcast({ t: 'shout', to: key, k: sh.k, name: (S.me && S.me.name) || '' });
    F.toast(sh.e + ' ' + t('shoutSent') + ' ' + label);
    F.burst(sh.e, 8);
  }
  // Rommene tegnes paa nytt med innerHTML, saa hold-lytterne maa settes paa igjen hver gang
  function bindShout() {
    var plan = housePlan();
    HROOMS.forEach(function (r) {
      var k = plan.byRoom[r.i]; if (!k) return;
      var g = $('hkr' + r.i); if (!g || !g.addEventListener) return;
      holdBind(g, roomPaint(r), k, roomName(r.i));
    });
    plan.extra.forEach(function (k) {
      var c = $('hkc' + k); if (!c || !c.addEventListener) return;
      var st = VW.stations[k];
      holdBind(c, chipPaint(c), k, (st && st.name) || modeName(st && st.mode));
    });
  }
  // Svaret foerst, som Aleksander vil ha det: staar det noe paa gang, staar rommet her oeverst i setninga.
  function houseLine(plan) {
    var hot = [];
    HROOMS.forEach(function (r) { if (plan.byRoom[r.i] && beatHot(plan.byRoom[r.i])) hot.push(roomName(r.i)); });
    plan.extra.forEach(function (k) { if (beatHot(k)) hot.push(VW.stations[k].name || modeName(VW.stations[k].mode)); });
    var n = plan.keys.length, on = n === 1 ? t('hkOn1') : n + ' ' + t('hkOn');
    if (!hot.length) return t('hkCalm') + ' \u00b7 ' + on;
    return t('hkWhere') + ' ' + hot.join(', ') + ' \u00b7 ' + on;
  }
  // Bare klassene og statusteksten byttes, saa kartet ikke tegnes paa nytt hvert tredje sekund
  function paintHouse() {
    var plan = housePlan();
    HROOMS.forEach(function (r) {
      var k = plan.byRoom[r.i], g = $('hkr' + r.i);
      if (g && g.setAttribute) g.setAttribute('class', roomCls(k));
      var se = $('hks' + r.i); if (se) se.innerHTML = esc(roomState(k));
    });
    plan.extra.forEach(function (k) { var c = $('hkc' + k); if (c) c.className = 'hkchip' + (beatHot(k) ? ' hot' : ''); });
    var ln = $('hkline'); if (ln) ln.innerHTML = esc(houseLine(plan));
  }
  // Kartet koster ingenting naar ingen ser paa det: kameraene spoerres bare mens denne skjermen staar aapen.
  function mapWatch(on) {
    clearInterval(VW.mapTimer); VW.mapTimer = null;
    if (!on) return;
    var ask = function () {
      if (S.tab !== 'cam' || ST.active || VW.target || VW.view !== 'map') { mapWatch(false); return; }
      if (Date.now() - (VW.mapAsked || 0) < 4000) return;
      VW.mapAsked = Date.now();
      rtBroadcast({ t: 'puls', to: '*', on: true });
    };
    ask();
    VW.mapTimer = setInterval(ask, 12000);
  }
  // En bryter, to visninger: veggen med bilder, eller kartet uten.
  function camWatch(on) {
    wallWatch(on && VW.view === 'wall');
    mapWatch(on && VW.view === 'map');
  }
  function camViewTabs() {
    return '<div class="hktabs">' +
      [['wall', '\uD83D\uDD32 ' + t('vwWall')], ['map', '\uD83C\uDFE0 ' + t('vwMap')]].map(function (v) {
        return '<button class="hktab' + (VW.view === v[0] ? ' on' : '') + '" data-act="camview" data-v="' + v[0] + '">' + esc(v[1]) + '</button>';
      }).join('') + '</div>';
  }

  function viewerView() {
    var s = VW.stations[VW.target] || { name: '', mode: 'normal' };
    theaterOn(true);
    return '<div class="theaterbox" id="theaterbox">' +
      '<video id="remotev" class="theater remotev' + (VW.night ? ' night' : '') + '" playsinline webkit-playsinline autoplay></video>' +
      '<div class="thehud"><button class="theback" data-act="vclose">‹ ' + esc(t('close')) + '</button>' +
      '<div class="thepill" id="vstate">' + esc(vstateText()) + '</div>' +
      '<div class="thelvlbar"><i id="rlvl" style="width:0%"></i></div></div>' +
      '<button class="calltap' + (VW.needTap ? '' : ' hide') + '" id="vtap" data-act="vtap">' + esc(t('tapPlay')) + '</button>' +
      '<div class="thedock">' +
      '<div class="reacts theaterreacts">' + ['❤️', '👋', '😘', '😂', '🐶', '⭐'].map(function (e) { return '<button data-act="react" data-e="' + e + '">' + e + '</button>'; }).join('') + '</div>' +
      '<div class="thebar" id="camctrls">' +
      '<button class="theico ' + (VW.talk ? 'on' : '') + '" data-act="vtalk"><b>🎙️</b><span>' + esc(t('talk')) + '</span></button>' +
      '<button class="theico ' + (VW.show ? 'on' : '') + '" data-act="vshow"><b>📹</b><span>' + esc(t('showMe')) + '</span></button>' +
      '<button class="theico ' + (VW.night ? 'on' : '') + '" data-act="vnight"><b>🌙</b><span>' + esc(t('night')) + '</span></button>' +
      '<button class="theico" data-act="vping"><b>📣</b><span>' + esc(t('ping')) + '</span></button>' +
      '<button class="thehang" data-act="vclose">' + esc(t('close')) + '</button></div></div></div>';
  }
  function stationView() {
    var sleep = ST.mode === 'sleep';
    theaterOn(true);
    return '<div class="theaterbox station ' + (sleep ? 'sleep' : '') + '" id="theaterbox">' +
      '<video id="selfv" class="theater remotev" playsinline webkit-playsinline autoplay muted></video>' +
      '<div class="thehud"><div class="thepill">● ' + esc(t('camOn')) + ' · ' + esc(ST.name) + '</div>' +
      '<div id="viewcount" class="thepill dim">' + esc(t('nobodyW')) + '</div>' +
      (ST.mode !== 'normal' ? '<div class="thelvlbar"><i id="lvlbar" style="width:0%"></i></div><div class="thepill dim" id="lvldb">' + esc(t('level')) + '</div>' : '') +
      (sleep ? '<div class="thepill dim" id="coughnow"></div>' : '') +
      (REC.on ? '<div class="thepill recnow">' + esc(t('recNow')) + '</div>' : '') + '</div>' +
      '<div class="thedock">' +
      '<div class="reacts theaterreacts">' + ['❤️', '👋', '😘', '😂'].map(function (e) { return '<button data-act="react" data-e="' + e + '">' + e + '</button>'; }).join('') + '</div>' +
      '<div class="thebar" id="camctrls">' +
      (sleep ? '<button class="theico' + (ST.noise ? ' on' : '') + '" data-act="noise"><b>🌊</b><span>' + esc(t('noise')) + '</span></button>' : '') +
      '<button class="thehang" id="stopbtn">⏹ ' + esc(t('holdStop')) + '</button></div></div>' +
      '<div id="parentbox" class="parentbox hide"><div class="mute" style="color:#fff">' + esc(t('dad')) + '</div><video id="parentv" playsinline webkit-playsinline autoplay></video></div></div>';
  }
  // ---------------------------------------------------------------- Kart
  var MP = { map: null, markers: {}, locs: [], watch: null, timer: null, lastSent: 0, fitted: false };
  function ago(iso) {
    var m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
    if (m >= 1440) return new Date(iso).toLocaleDateString(S.lang === 'no' ? 'nb-NO' : S.lang);
    if (m < 2) return t('now');
    var s = m < 60 ? m + ' ' + t('min') : Math.round(m / 60) + ' ' + t('h');
    return (t('lastSeen') ? t('lastSeen') + ' ' : '') + s + (t('ago') ? ' ' + t('ago') : '');
  }
  function mapView() {
    if (MP.family !== S.family.id) { MP.family = S.family.id; MP.locs = []; }
    MP.selected = null;
    var me = S.me, out = '<div id="map" class="mapbox"></div><aside class="mapinfo" id="mapinfo">' +
      '<div class="row"><h1 class="grow">' + esc(t('map')) + '</h1><button class="chip" data-act="allloc">' + esc(t('whereAll')) + '</button></div>' +
      '<div class="card" id="loclist">' + locListHtml() + '</div>';
    if (me.role !== 'home') out += '<details class="mapcontrols"><summary>' + esc(t('mapControls')) + '</summary>';
    if (me.role !== 'home') {
      out += '<div class="card"><h2>' + esc(t('share')) + '</h2>';
      if (!me.loc_allowed) out += '<div class="mute">' + esc(t('needApproval')) + '</div>';
      else out += '<label class="row"><input type="checkbox" id="locon" style="width:28px;height:28px"' + (me.loc_on ? ' checked' : '') + '><span class="grow">' + esc(me.loc_on ? t('sharing') : t('notShared')) + '</span></label>' + (me.loc_on && !S.embed ? '<div class="mute" style="margin-top:8px">' + esc(t('keepOpen')) + '</div>' : '');
      out += '</div>';
    }
    if (F.isAdult() && F.kids().length) {
      out += '<div class="card"><h2>' + esc(t('approve')) + '</h2>' + F.kids().map(function (k) {
        return '<label class="item row">' + F.av(k, 's') + '<span class="grow">' + esc(k.name) + '<div class="mute">' + esc(k.loc_allowed ? t('approved') : t('notApproved')) + '</div></span><input type="checkbox" data-kidloc="' + k.id + '" style="width:28px;height:28px"' + (k.loc_allowed ? ' checked' : '') + '></label>';
      }).join('') + '</div>';
    }
    return out + (me.role !== 'home' ? '</details>' : '') + '</aside>';
  }
  function locListHtml() {
    if (!MP.locs.length) return '<div class="mute">' + esc(t('noLoc')) + '</div>';
    return MP.locs.map(function (l) {
      var m = F.memberById(l.member_id) || {};
      return '<button class="item row ghost" aria-pressed="' + (MP.selected === l.member_id) + '" style="width:100%;text-align:left;color:inherit" data-act="focusloc" data-id="' + l.member_id + '">' + F.av(m, 's') + '<span class="grow"><b>' + esc(m.name || '?') + '</b><div class="mute">' + esc(ago(l.updated_at)) + (l.battery != null ? ' · 🔋 ' + Math.round(l.battery * 100) + '%' : '') + '</div></span></button>';
    }).join('');
  }
  function loadLeaflet(cb) {
    if (window.L) return cb();
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(css);
    var js = document.createElement('script'); js.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'; js.onload = cb; document.head.appendChild(js);
  }
  function mapAfter() {
    var el = $('map');
    if (MP.map) { MP.map.remove(); MP.map = null; }
    loadLeaflet(function () {
      if (!el || el !== $('map') || !window.L) return;
      MP.map = L.map(el, { zoomControl: true, attributionControl: true }).setView([59.91, 10.75], 11);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(MP.map);
      MP.markers = {}; MP.fitted = false;
      MP.map.on('zoomend', groupPins); drawMarkers();
    });
    loadLocs();
    clearInterval(MP.timer); MP.timer = setInterval(function () { if (S.tab === 'map') loadLocs(); else clearInterval(MP.timer); }, 10000);
  }
  function loadLocs() {
    if (!S.family) return;
    var family = S.family.id;
    F.rest('locations', 'family_id=eq.' + family + '&select=*&order=updated_at.desc').then(function (r) {
      if (!S.family || family !== S.family.id || S.tab !== 'map') return;
      MP.locs = r || []; var b = $('loclist'); if (b) b.innerHTML = locListHtml(); drawMarkers();
    }).catch(function () {});
  }
  function drawMarkers() {
    if (!MP.map || !window.L) return;
    var seen = {}, pts = [];
    MP.locs.forEach(function (l) {
      var m = F.memberById(l.member_id) || {}; seen[l.member_id] = 1; pts.push([l.lat, l.lng]);
      var html = '<div class="pin" style="background:' + esc(m.color || '#fff') + '">' + esc(m.avatar || '🙂') + '</div><div class="pinname">' + esc(m.name || '') + '</div>';
      if (MP.markers[l.member_id]) MP.markers[l.member_id].setLatLng([l.lat, l.lng]);
      else MP.markers[l.member_id] = L.marker([l.lat, l.lng], {
        title: m.name || '', interactive: false, keyboard: false,
        icon: L.divIcon({ className: 'pinwrap', html: html + '<span class="pincount"></span>', iconSize: [60, 66], iconAnchor: [30, 50] })
      }).addTo(MP.map);
    });
    Object.keys(MP.markers).forEach(function (k) { if (!seen[k]) { MP.map.removeLayer(MP.markers[k]); delete MP.markers[k]; } });
    if (MP.selected && !seen[MP.selected]) { MP.selected = null; MP.fitted = false; }
    if (pts.length && !MP.fitted) {
      MP.fitted = true;
      if (MP.selected) frameLocations([MP.markers[MP.selected].getLatLng()], 16);
      else frameLocations(pts, 14);
    }
    groupPins();
  }
  // Behold de faktiske koordinatene. Ved overlapp vises den valgte personen først.
  function groupPins() {
    if (!MP.map) return;
    var groups = [], keys = Object.keys(MP.markers);
    if (MP.selected && MP.markers[MP.selected]) {
      keys.splice(keys.indexOf(MP.selected), 1); keys.unshift(MP.selected);
    }
    keys.forEach(function (key) {
      var marker = MP.markers[key], el = marker.getElement();
      if (!el) return;
      var p = MP.map.latLngToLayerPoint(marker.getLatLng()), group = null;
      for (var i = 0; i < groups.length; i++) {
        if (Math.abs(groups[i].p.x - p.x) < 68 && Math.abs(groups[i].p.y - p.y) < 70) { group = groups[i]; break; }
      }
      el.style.visibility = group ? 'hidden' : '';
      if (group) group.count++;
      else groups.push({ p: p, el: el, count: 1 });
    });
    groups.forEach(function (g) {
      g.el.querySelector('.pincount').textContent = g.count > 1 ? '+' + (g.count - 1) : '';
    });
  }
  function selectLocation(id) {
    MP.selected = id;
    var list = $('loclist');
    if (list) Array.prototype.forEach.call(list.querySelectorAll('[data-id]'), function (el) {
      el.setAttribute('aria-pressed', el.getAttribute('data-id') === id ? 'true' : 'false');
    });
    MP.fitted = false; drawMarkers();
  }
  function frameLocations(pts, zoom) {
    if (!MP.map || !pts.length) return;
    var panel = $('mapinfo'), right = 0;
    if (panel && window.getComputedStyle(panel).position === 'absolute') right = panel.offsetWidth + 24;
    MP.map.fitBounds(pts, { paddingTopLeft: [56, 72], paddingBottomRight: [right + 56, 56], maxZoom: zoom, animate: false });
  }
  // Ved rotasjon kan sidepanelet skifte plass og dekke den valgte markøren.
  window.addEventListener('resize', function () {
    if (!MP.map) return;
    clearTimeout(MP.resize);
    MP.resize = setTimeout(function () {
      if (!MP.map) return;
      MP.map.invalidateSize(); MP.fitted = false; drawMarkers();
    }, 140);
  });
  // Deling av egen posisjon fra nettleseren (mens siden er åpen)
  function geoStart() {
    if (MP.watch !== null || !navigator.geolocation || !S.me || !S.me.loc_on || !S.me.loc_allowed) return;
    MP.watch = navigator.geolocation.watchPosition(function (pos) {
      if (Date.now() - MP.lastSent < 30000) return; MP.lastSent = Date.now();
      var row = { member_id: S.me.id, family_id: S.family.id, lat: pos.coords.latitude, lng: pos.coords.longitude, acc: pos.coords.accuracy, updated_at: new Date().toISOString() };
      F.api('POST', '/rest/v1/locations', row, { Prefer: 'resolution=merge-duplicates,return=minimal' }).then(function () { if (S.tab === 'map') loadLocs(); }).catch(function () {});
    }, function () { F.toast(t('geoErr')); geoStop(); }, { enableHighAccuracy: false, maximumAge: 60000, timeout: 30000 });
  }
  function geoStop() { if (MP.watch !== null && navigator.geolocation) navigator.geolocation.clearWatch(MP.watch); MP.watch = null; }

  // ================================================================== Kobling til app.js
  window.FHX = {
    cam: camView,
    cameraTile: cameraTile,
    leaveCameraChannel: leaveCameraChannel,
    map: mapView,
    // Lykta skal ikke legge seg oppå et kamera som går
    busy: function () { return !!(ST.active || VW.target); },
    after: function (tab) {
      if (tab !== 'map' && MP.timer) {
        clearInterval(MP.timer); clearTimeout(MP.resize);
        MP.timer = null; MP.markers = {}; MP.locs = [];
      }
      if (S.me && S.me.loc_on && S.me.loc_allowed && !S.embed) geoStart(); else geoStop();
      if (tab === 'home' && !S.embed) {
        if (!lookingSince) lookingSince = Date.now();
        rtConnect(); updateTile();
      } else lookingSince = 0;
      if (tab === 'cam') {
        rtConnect(); if (RT.joined) rtBroadcast({ t: 'who', to: '*' });
        loadAlerts();
        if (Date.now() - SLP.at > 20000) loadSleep();
        if (ST.active) {
          theaterOn(true);
          var sv = $('selfv'); if (sv) { sv.srcObject = ST.stream; playVid(sv); }
          bindStop(); updateParentBox();
        } else if (VW.target) {
          theaterOn(true);
          var rv = $('remotev'); if (rv && VW.stream) { rv.srcObject = VW.stream; playVid(rv); }
          vstateSync();
          clearInterval(VW.lvl); VW.lvl = setInterval(function () { var b = $('rlvl'); if (!b) { clearInterval(VW.lvl); return; } b.style.width = (VW.meter ? VW.meter() : 0) + '%'; }, 300);
        } else theaterOn(false);
      }
      if (tab === 'cam') darkRearm();
      else { clearTimeout(ST.dk); var dv = $('darkov'); if (dv && !ST.active) dv.parentNode.removeChild(dv); if (window.F_TIMELINE && window.F_TIMELINE.stopAudio) window.F_TIMELINE.stopAudio(); }
      camWatch(tab === 'cam' && !ST.active && !VW.target);
      if (tab === 'cam' && VW.view === 'map') bindShout();   // camView() tegner kartet selv, foer drawStations()
      if (tab === 'map') mapAfter(); else if (MP.map) { MP.map.remove(); MP.map = null; }
    },
    soft: function (tab) { if (tab === 'cam' && !ST.active && !VW.target) drawStations(); if (tab === 'map') { var b = $('loclist'); if (b) b.innerHTML = locListHtml(); } },
    click: function (a, el, id, ev) {
      if (window.F_TIMELINE && window.F_TIMELINE.click && window.F_TIMELINE.click(a, el, id, ev) === true) return true;
      if (a === 'camname') { ST.name = el.getAttribute('data-n'); F.render(); return true; }
      if (a === 'cammode') { ST.mode = el.getAttribute('data-m'); F.render(); return true; }
      if (a === 'camsens') { ST.sens = el.getAttribute('data-s'); F.render(); return true; }
      if (a === 'camstart') { stationStart(); return true; }
      if (a === 'camresume') { var sv = F.ls('station') || {}; if (sv.mode) { ST.mode = sv.mode; ST.name = sv.name || ST.name; ST.sens = sv.sens || ST.sens; } stationStart(); return true; }
      if (a === 'playclip') { playClip(id, el.getAttribute('data-p')); return true; }
      if (a === 'gosleep') { if (S.embed && window.ReactNativeWebView) { window.ReactNativeWebView.postMessage('go:sleep'); return true; } S.tab = 'sleep'; F.render(); return true; }
      if (a === 'night') { loadSleep(el.getAttribute('data-k')); return true; }
      if (a === 'sleepretry') { loadSleep(SLP.night); return true; }
      if (a === 'slpbin') { SLP.pick = +el.getAttribute('data-i'); var box = $('sleepbox'); if (box) box.innerHTML = sleepInner(); return true; }
      if (a === 'noise') { noise(!ST.noise); F.render(); return true; }
      if (a === 'camview') {
        var v = el.getAttribute('data-v'); if (v === VW.view) return true;
        VW.view = v; F.ls('camview', v); VW.wallSig = '';
        var tabs = document.querySelectorAll('.hktab');
        for (var ti = 0; ti < tabs.length; ti++) tabs[ti].className = 'hktab' + (tabs[ti].getAttribute('data-v') === v ? ' on' : '');
        drawStations(); camWatch(S.tab === 'cam' && !ST.active && !VW.target);
        return true;
      }
      if (a === 'shoutpick') {
        var si = +el.getAttribute('data-i');
        if (!(si >= 0 && si < SHOUTS.length)) return true;
        VW.shout = si; F.ls('shoutpick', si);
        var bs = document.querySelectorAll('.hksc');
        for (var bi = 0; bi < bs.length; bi++) {
          var bon = +bs[bi].getAttribute('data-i') === si;
          bs[bi].className = 'hksc' + (bon ? ' on' : '');
          bs[bi].style.background = bon ? SHOUTS[si].c : '';
          bs[bi].style.color = bon ? '#fff' : '';
        }
        return true;
      }
      if (a === 'watch') { if (Date.now() - VW.shoutAt < 1000) return true; viewerOpen(id); return true; }
      if (a === 'vclose') { viewerClose(); return true; }
      if (a === 'react') {
        var em = el.getAttribute('data-e'); F.burst(em, 6);
        rtBroadcast({ t: 'react', to: ST.active ? '*' : VW.target, e: em, name: ST.active ? ST.name : ((S.me && S.me.name) || '') });
        return true;
      }
      if (a === 'vtalk') { toggleTalk(); return true; }
      if (a === 'vretry') { var k = VW.target; if (k) viewerOpen(k); return true; }
      if (a === 'vping') { rtBroadcast({ t: 'ping', to: VW.target, name: (S.me && S.me.name) || '' }); F.toast(t('pingSent')); return true; }
      if (a === 'vshow') { toggleShow(); return true; }
      if (a === 'vnight') { VW.night = !VW.night; var v = $('remotev'); if (v) v.className = 'theater remotev' + (VW.night ? ' night' : ''); el.className = 'theico' + (VW.night ? ' on' : ''); return true; }
      if (a === 'vtap') { VW.needTap = false; var tv = $('remotev'); if (tv) { tv.muted = false; playVid(tv); } var tb = $('vtap'); if (tb) tb.className = 'calltap hide'; return true; }
      if (a === 'allloc' || a === 'focusloc') { selectLocation(a === 'allloc' ? null : id); return true; }
      return false;
    },
    onToken: function (at) { if (RT.ws && RT.ws.readyState === 1 && RT.joined) rtSend({ topic: RT.topic, event: 'access_token', payload: { access_token: at }, ref: String(++RT.ref) }); }
  };
  // Stopp-knappen må holdes inne i 2 sekunder (så barna ikke slår av kameraet ved et uhell)
  function bindStop() {
    var b = $('stopbtn'); if (!b) return; var h = null;
    var down = function (e) { e.preventDefault(); b.className = 'big pri'; h = setTimeout(stationStop, 2000); };
    var up = function () { clearTimeout(h); b.className = 'big'; };
    b.addEventListener('touchstart', down); b.addEventListener('mousedown', down);
    b.addEventListener('touchend', up); b.addEventListener('mouseup', up); b.addEventListener('mouseleave', up);
  }
  // Egen bryter for posisjonsdeling, og voksne som godkjenner barna
  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (el.id === 'locon') {
      var on = el.checked;
      F.run(F.patch('members', 'id=eq.' + S.me.id, { loc_on: on }).then(function () { S.me.loc_on = on; if (!on) geoStop(); return F.refreshNow(); }));
    } else if (el.getAttribute && el.getAttribute('data-kidloc')) {
      var kid = el.getAttribute('data-kidloc'), allow = el.checked;
      F.run(F.patch('members', 'id=eq.' + kid, { loc_allowed: allow }).then(F.refreshNow));
    }
  });
  // Skjermen til kamera-iPaden: hold oversikten over aktive kameraer frisk
  setInterval(function () { if (S.tab === 'home') updateTile(); if (S.tab === 'cam' && !ST.active && !VW.target) { drawStations(); if (RT.joined) rtBroadcast({ t: 'who', to: '*' }); } }, 6000);
  window.addEventListener('pagehide', function () { if (ST.active) rtBroadcast({ t: 'gone', to: '*' }); if (VW.target) rtBroadcast({ t: 'bye', to: VW.target }); });
})();
