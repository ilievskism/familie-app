/* Familie Hjem – Se hjemme (kamera), søvnmonitor, hundevakt og kart.
   Kamera: WebRTC. Oppkoblingen går over en privat Supabase-sanntidskanal (cam:<familie-id>) som bare familien har tilgang til.
   Virker på gammel iPad (Safari 12) som kamera, og på telefoner, PC og i iPhone-appen som seer.
   Regler for gammel Safari: ingen ?. eller ??, ingen flex-gap. */
(function () {
  'use strict';
  var F = window.FH; if (!F) return;
  var S = F.S, t0 = F.t, esc = F.esc, $ = F.$;

  var TX = {
    no: {
      watch: 'Se hjemme', cams: 'Kameraer hjemme', noCams: 'Ingen kameraer er på akkurat nå. Start kameraet på iPaden hjemme: 📷 Kamera → «Gjør denne til kamera».',
      beCam: 'Gjør denne til kamera', camName: 'Navn på kameraet', camNames: 'Stua,Barnerommet,Gangen,Kjøkkenet', mode: 'Hva skal kameraet gjøre?',
      mNormal: '🏠 Vanlig kamera', mSleep: '🌙 Søvnmonitor', mDog: '🐶 Hundevakt', start: 'Start kamera', stop: 'Stopp kamera', holdStop: 'Hold inne i 2 sek for å stoppe',
      camOn: 'Kameraet er på', watching: 'ser på', nobodyW: 'Ingen ser på akkurat nå', talk: 'Snakk', showMe: 'Vis meg', night: 'Nattsyn', close: 'Lukk', connecting: 'Kobler til …',
      noMedia: 'Fikk ikke tilgang til kamera og mikrofon. Sjekk Innstillinger → Safari → Kamera og Mikrofon.', failed: 'Fikk ikke kontakt med kameraet. Prøv igjen.',
      errHead: 'Kameraet kunne ikke starte',
      errStandalone: 'Denne iPaden kjører Familie fra hjem-skjerm-ikonet, og eldre iPader får ikke lov til å bruke kameraet derfra. Åpne Familie i Safari i stedet, så virker kameraet.',
      errDenied: 'iPaden sa nei til kamera og mikrofon. Slå det på: Innstillinger → Safari → Kamera og Mikrofon (på nyere iPader: Innstillinger for nettsteder → Kamera → Tillat). Last så siden på nytt.',
      errNone: 'Fant ikke noe kamera på denne enheten.',
      errBusy: 'Kameraet er opptatt av en annen app eller en annen fane. Lukk den og prøv igjen.',
      errInsecure: 'Siden må åpnes med https:// for at kameraet skal virke.',
      errUnknown: 'Kameraet svarte ikke. Prøv å laste siden på nytt.',
      openSafari: 'Åpne i Safari', safariHint: 'Velg «Hjemme-iPad» når Safari spør hvem du er.',
      alerts: 'Varsler siste døgn', noAlerts: 'Ingen varsler', a_sound: 'Høy lyd', a_cry: 'Gråt eller høy lyd', a_motion: 'Bevegelse', a_bark: 'Bjeffing/høy lyd',
      noise: 'Hvit støy', level: 'Lydnivå', sens: 'Følsomhet', low: 'Lav', mid: 'Middels', high: 'Høy', dad: 'Pappa/mamma ser på', paused: 'Varsler er slått av i 1 time',
      map: 'Kart', share: 'Del min posisjon', sharing: 'Du deler posisjonen din med familien', notShared: 'Du deler ikke posisjonen din', needApproval: 'En voksen må godkjenne at du kan dele posisjon.',
      lastSeen: 'sist', ago: 'siden', now: 'nå', min: 'min', h: 't', noLoc: 'Ingen deler posisjon ennå', approve: 'Barn som kan dele posisjon', approved: 'Godkjent', notApproved: 'Ikke godkjent',
      locOff: 'Deling av posisjon er avslått', geoErr: 'Fikk ikke posisjonen. Sjekk at stedstjenester er på.', whereAll: 'Vis alle', keepOpen: 'Posisjonen oppdateres mens denne siden er åpen. Bruk iPhone-appen for deling i bakgrunnen.',
      home: 'Hjemme', noAnswer: 'Kameraet svarer ikke. Last siden på nytt på iPaden (↻) og prøv igjen.', noNet: 'Kameraet svarer, men nettverket slipper ikke gjennom bildet.', retry: 'Prøv igjen', ping: 'Rop på dem', pingSent: 'Sendt – iPaden blinker og piper nå', wants: 'vil snakke med deg!', volUp: 'Skru opp lyden 🔊 og trykk her'
    },
    mk: {
      watch: 'Види дома', cams: 'Камери дома', noCams: 'Нема вклучени камери. Вклучете ја камерата на iPad дома.', beCam: 'Направи го ова камера', camName: 'Име на камерата', camNames: 'Дневна,Детска соба,Ходник,Кујна',
      mode: 'Што ќе прави камерата?', mNormal: '🏠 Обична камера', mSleep: '🌙 Монитор за спиење', mDog: '🐶 Чувар за кучето', start: 'Вклучи', stop: 'Исклучи', holdStop: 'Држи 2 сек за да исклучиш',
      camOn: 'Камерата е вклучена', watching: 'гледа', nobodyW: 'Никој не гледа', talk: 'Зборувај', showMe: 'Покажи ме', night: 'Ноќен режим', close: 'Затвори', connecting: 'Се поврзува …',
      noMedia: 'Нема пристап до камера и микрофон.', failed: 'Не може да се поврзе. Пробај пак.',
      errHead: 'Камерата не може да се вклучи',
      errStandalone: 'Овој iPad ја отвора Familie од иконата на почетниот екран, а постарите iPad-уреди не смеат да ја користат камерата оттаму. Отвори ја Familie во Safari.',
      errDenied: 'iPad-от не дозволува камера и микрофон. Вклучи во Поставки → Safari → Камера и микрофон, па освежи ја страницата.',
      errNone: 'Не е најдена камера на овој уред.', errBusy: 'Камерата ја користи друга апликација. Затвори ја и пробај пак.',
      errInsecure: 'Страницата мора да се отвори со https://.', errUnknown: 'Камерата не одговори. Освежи ја страницата.',
      openSafari: 'Отвори во Safari', safariHint: 'Избери „Домашен iPad“ кога Safari ќе праша кој си.', alerts: 'Известувања денес', noAlerts: 'Нема известувања', a_sound: 'Силен звук', a_cry: 'Плач или силен звук', a_motion: 'Движење', a_bark: 'Лаење/силен звук',
      noise: 'Бел шум', level: 'Ниво на звук', sens: 'Чувствителност', low: 'Ниска', mid: 'Средна', high: 'Висока', dad: 'Тато/мама гледа', paused: 'Известувањата се исклучени 1 час',
      map: 'Мапа', share: 'Сподели ја мојата локација', sharing: 'Ја споделуваш локацијата', notShared: 'Не ја споделуваш локацијата', needApproval: 'Возрасен мора да одобри споделување.',
      lastSeen: 'пред', ago: '', now: 'сега', min: 'мин', h: 'ч', noLoc: 'Никој не споделува локација', approve: 'Деца што може да споделуваат', approved: 'Одобрено', notApproved: 'Не е одобрено',
      locOff: 'Споделувањето е исклучено', geoErr: 'Нема локација. Провери ги локациските услуги.', whereAll: 'Прикажи ги сите', keepOpen: 'Локацијата се ажурира додека страницата е отворена.', home: 'Дома', noAnswer: 'Камерата не одговара. Освежи ја страницата на iPad.', noNet: 'Мрежата не пропушта слика.', retry: 'Пробај пак', ping: 'Повикај ги', pingSent: 'Испратено', wants: 'сака да зборува со тебе!', volUp: 'Засили го звукот 🔊 и притисни тука'
    },
    en: {
      watch: 'Watch home', cams: 'Cameras at home', noCams: 'No cameras are on right now. Start the camera on the iPad at home: 📷 Camera → "Make this a camera".', beCam: 'Make this a camera', camName: 'Camera name', camNames: 'Living room,Kids\' room,Hallway,Kitchen',
      mode: 'What should the camera do?', mNormal: '🏠 Normal camera', mSleep: '🌙 Sleep monitor', mDog: '🐶 Dog watch', start: 'Start camera', stop: 'Stop camera', holdStop: 'Hold for 2 seconds to stop',
      camOn: 'Camera is on', watching: 'watching', nobodyW: 'Nobody is watching', talk: 'Talk', showMe: 'Show me', night: 'Night vision', close: 'Close', connecting: 'Connecting …',
      noMedia: 'No access to camera and microphone. Check Settings → Safari → Camera and Microphone.', failed: 'Could not reach the camera. Try again.',
      errHead: 'The camera could not start',
      errStandalone: 'This iPad runs Familie from the Home Screen icon, and older iPads are not allowed to use the camera there. Open Familie in Safari instead.',
      errDenied: 'The iPad said no to camera and microphone. Turn it on: Settings → Safari → Camera and Microphone, then reload the page.',
      errNone: 'No camera found on this device.', errBusy: 'The camera is busy in another app or tab. Close it and try again.',
      errInsecure: 'The page must be opened over https:// for the camera to work.', errUnknown: 'The camera did not respond. Try reloading the page.',
      openSafari: 'Open in Safari', safariHint: 'Pick "Home iPad" when Safari asks who you are.', alerts: 'Alerts last 24 h', noAlerts: 'No alerts',
      a_sound: 'Loud sound', a_cry: 'Crying or loud sound', a_motion: 'Movement', a_bark: 'Barking/loud sound', noise: 'White noise', level: 'Sound level', sens: 'Sensitivity', low: 'Low', mid: 'Medium', high: 'High',
      dad: 'Mum/dad is watching', paused: 'Alerts paused for 1 hour', map: 'Map', share: 'Share my location', sharing: 'You are sharing your location with the family', notShared: 'You are not sharing your location',
      needApproval: 'An adult must approve location sharing for you.', lastSeen: '', ago: 'ago', now: 'now', min: 'min', h: 'h', noLoc: 'Nobody is sharing location yet', approve: 'Children allowed to share location',
      approved: 'Approved', notApproved: 'Not approved', locOff: 'Location sharing is off', geoErr: 'Could not get your location. Check that location services are on.', whereAll: 'Show everyone',
      keepOpen: 'Your location updates while this page is open. Use the iPhone app to share in the background.', home: 'Home', noAnswer: 'The camera is not answering. Reload the page on the iPad (↻) and try again.', noNet: 'The camera answers, but the network is not letting the picture through.', retry: 'Try again', ping: 'Get their attention', pingSent: 'Sent – the iPad is flashing and beeping', wants: 'wants to talk to you!', volUp: 'Turn the sound up 🔊 and tap here'
    }
  };
  function t(k) { var d = TX[S.lang] || TX.en; return d[k] || TX.no[k] || t0(k); }
  var ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }] };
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
  function rtUrl() { return F.URL0.replace('https://', 'wss://') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(F.KEY) + '&vsn=1.0.0'; }
  function rtSend(obj) { if (RT.ws && RT.ws.readyState === 1) RT.ws.send(JSON.stringify(obj)); }
  function rtConnect() {
    if (!S.family || (RT.ws && RT.ws.readyState <= 1)) return;
    RT.topic = 'realtime:cam:' + S.family.id;
    F.ensureSession().then(function () {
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
        RT.joined = false; clearInterval(RT.hb);
        if (!wantRT()) return;
        setTimeout(rtConnect, Math.min(15000, 1000 * Math.pow(2, RT.retry++)));
      };
      ws.onerror = function () { try { ws.close(); } catch (x) {} };
    });
  }
  function rtBroadcast(p) {
    p.from = myKey;
    if (!RT.joined) { RT.queue.push(p); rtConnect(); return; }
    rtSend({ topic: RT.topic, event: 'broadcast', ref: String(++RT.ref), payload: { type: 'broadcast', event: 'sig', payload: p } });
  }
  function wantRT() { return !!(ST.active || S.tab === 'cam'); }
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
    return function () {
      an.getByteTimeDomainData(buf); var sum = 0;
      for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; sum += v * v; }
      var rms = Math.sqrt(sum / buf.length);
      return Math.max(0, Math.min(100, Math.round((20 * Math.log(rms + 1e-6) / Math.LN10 + 60) * 1.8)));
    };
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
  var ST = { active: false, stream: null, peers: {}, mode: 'normal', name: '', timers: [], lastAlert: {}, sens: 'mid', noise: null, wake: null, viewers: {} };
  var SENS = { low: { snd: 72, mot: 12 }, mid: { snd: 60, mot: 6 }, high: { snd: 48, mot: 3 } };

  function audioCtx() { var c = levelMeter.ctx || (AC ? (levelMeter.ctx = new AC()) : null); if (c && c.state === 'suspended' && c.resume) c.resume(); return c; }
  // «Rop på dem»: iPaden blinker i hele skjermen og piper, så barna merker det selv om lyden er lav
  function attention(name) {
    var ctx = audioCtx();
    if (ctx) {
      [0, 0.35, 0.7, 1.6, 1.95, 2.3].forEach(function (at, i) {
        var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'square'; o.frequency.value = i % 3 === 2 ? 1320 : 880;
        g.gain.setValueAtTime(0.0001, ctx.currentTime + at); g.gain.exponentialRampToValueAtTime(0.9, ctx.currentTime + at + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + 0.3); o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + at); o.stop(ctx.currentTime + at + 0.32);
      });
    }
    var ov = $('attn');
    if (!ov) { ov = document.createElement('div'); ov.id = 'attn'; document.body.appendChild(ov); }
    ov.className = 'attn';
    ov.innerHTML = '<div><div style="font-size:90px">📣</div><div class="big1">' + esc(name || '') + ' ' + esc(t('wants')) + '</div><div class="big2">' + esc(t('volUp')) + '</div></div>';
    ov.onclick = function () { ov.className = 'attn hide'; var pv = $('parentv'); if (pv) { var pr = pv.play(); if (pr && pr.catch) pr.catch(function () {}); } };
    clearTimeout(attention.h); attention.h = setTimeout(function () { ov.className = 'attn hide'; }, 15000);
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
    md.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } }, audio: { echoCancellation: true, noiseSuppression: false } }).then(function (stream) {
      ST.err = null;
      ST.stream = stream; ST.active = true;
      F.ls('station', { mode: ST.mode, name: ST.name, sens: ST.sens });
      rtConnect(); keepAwake(true);
      var tick = function () { rtBroadcast({ t: 'here', to: '*', member: S.me.id, name: ST.name, mode: ST.mode }); };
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
    if (on && !d) { d = document.createElement('div'); d.id = 'darkov'; d.innerHTML = '<span id="darkclock"></span>'; document.body.appendChild(d); darkClock(); }
    if (!on && ST.active && ST.mode === 'sleep') ST.dk = setTimeout(function () { if (ST.active) dark(true); }, 25000);
  }
  function darkClock() { var c = $('darkclock'); if (!c) return; var n = new Date(); c.textContent = ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2); setTimeout(darkClock, 10000); }
  function stationTap(ev) {
    if (!ST.active || S.tab !== 'cam') return;
    F.fsGo();
    if ($('darkov')) { ev.preventDefault(); ev.stopPropagation(); }
    dark(false);
  }
  document.addEventListener('touchend', stationTap, true);
  document.addEventListener('click', stationTap, true);
  // I fullskjerm lukker et sveip ned fullskjermen på iPad: ikke la kameraskjermen kunne dras
  document.addEventListener('touchmove', function (ev) { if (ST.active && S.tab === 'cam' && F.fsOn()) ev.preventDefault(); }, { passive: false });
  function stationStop() {
    ST.active = false; dark(false);
    ST.timers.forEach(clearInterval); ST.timers = [];
    Object.keys(ST.peers).forEach(function (k) { try { ST.peers[k].close(); } catch (e) {} }); ST.peers = {}; ST.viewers = {};
    if (ST.stream) ST.stream.getTracks().forEach(function (tr) { tr.stop(); }); ST.stream = null;
    rtBroadcast({ t: 'gone', to: '*' });
    noise(false); keepAwake(false);
    F.render();
  }
  function startDetectors() {
    if (!ST.active || ST.mode === 'normal') return;
    var lv = levelMeter(ST.stream), mv = motionMeter(function () { return $('selfv'); });
    var loud = 0;
    ST.timers.push(setInterval(function () {
      var th = SENS[ST.sens] || SENS.mid, L = lv();
      var bar = $('lvlbar'); if (bar) bar.style.width = L + '%';
      if (ST.mode === 'sleep') {
        // Gråt: høy lyd som varer litt (ikke bare et enkelt smell)
        loud = L > th.snd ? loud + 1 : Math.max(0, loud - 1);
        if (loud >= 4) { raiseAlert('cry'); loud = 0; }
      } else if (ST.mode === 'dog') {
        if (L > th.snd + 4) raiseAlert('bark');
        var M = mv(); if (M > th.mot) raiseAlert('motion');
      }
    }, 400));
  }
  function raiseAlert(kind) {
    var now = Date.now();
    if (now - (ST.lastAlert[kind] || 0) < 90000) return; // maks ett varsel av samme type per 1,5 min
    ST.lastAlert[kind] = now;
    rtBroadcast({ t: 'alert', to: '*', kind: kind, name: ST.name });
    F.insert('alerts', { family_id: S.family.id, station_id: S.me.id, kind: kind, label: ST.name }).then(function (r) {
      if (r) F.api('POST', '/functions/v1/notify', { type: 'alert', id: r.id }).catch(function () {});
    }).catch(function () {});
  }
  // Kamera-iPaden svarer seere som vil koble til
  rtOn(function (p) {
    if (p.t === '_joined' && ST.active) rtBroadcast({ t: 'here', to: '*', member: S.me.id, name: ST.name, mode: ST.mode });
    if (!ST.active) return;
    if (p.t === 'who') rtBroadcast({ t: 'here', to: p.from, member: S.me.id, name: ST.name, mode: ST.mode });
    else if (p.t === 'offer') stationAnswer(p);
    else if (p.t === 'ice' && ST.peers[p.from] && p.c && p.c.candidate) { log('kandidat inn: ' + candType(p.c.candidate)); ST.peers[p.from].addIceCandidate(new RTCIceCandidate(p.c)).catch(function (e) { log('addIce-FEIL: ' + (e && e.message)); }); }
    else if (p.t === 'bye') dropViewer(p.from);
    else if (p.t === 'ping') attention(p.name);
    else if (p.t === 'react') F.burst(p.e, 12, (p.name || '') + ' ' + p.e);
    else if (p.t === 'show' || p.t === 'talk') { var v = ST.viewers[p.from]; if (v) { v[p.t] = !!p.on; updateParentBox(); } }
  });
  function stationAnswer(p) {
    log('fikk offer fra ' + p.from + ' (' + (p.name || '') + ')');
    dropViewer(p.from);
    var pc = new RTCPeerConnection(ICE); ST.peers[p.from] = pc;
    ST.viewers[p.from] = { name: p.name || '', show: false, talk: false, stream: null };
    pc.onicecandidate = function (e) { if (e.candidate) { rtBroadcast({ t: 'ice', to: p.from, c: cand(e.candidate) }); log('kandidat ut: ' + candType(e.candidate.candidate)); } };
    var onRemote = function (stream) { if (ST.viewers[p.from]) { ST.viewers[p.from].stream = stream; updateParentBox(); } };
    // Lyd og bilde fra forelderen kommer som to spor: samle dem i én strøm (ellers forsvinner stemmen)
    pc.ontrack = function (e) {
      var v = ST.viewers[p.from]; if (!v) return;
      if (!v.stream) v.stream = (e.streams && e.streams[0]) || new MediaStream();
      if (v.stream.getTracks().indexOf(e.track) < 0) v.stream.addTrack(e.track);
      v.stream._v = (v.stream._v || 0) + 1; updateParentBox();
    };
    pc.onaddstream = function (e) { onRemote(e.stream); };
    pc.oniceconnectionstatechange = function () { log('ice ' + p.from + ': ' + pc.iceConnectionState); if (pc.iceConnectionState === 'failed' || pc.iceConnectionState === 'closed') dropViewer(p.from); };
    pc.onicecandidate0 = null;
    pc.setRemoteDescription(new RTCSessionDescription(p.sdp)).then(function () {
      if (pc.addTrack) ST.stream.getTracks().forEach(function (tr) { pc.addTrack(tr, ST.stream); });
      else pc.addStream(ST.stream);
      return pc.createAnswer();
    }).then(function (a) { return pc.setLocalDescription(a); }).then(function () {
      rtBroadcast({ t: 'answer', to: p.from, sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } });
      log('sendte answer (' + pc.localDescription.sdp.length + ' tegn, kandidater: ' + candTypes(pc.localDescription.sdp) + ')');
      updateParentBox();
    }).catch(function (e) { log('answer-FEIL: ' + (e && (e.name + ' ' + e.message))); dropViewer(p.from); });
  }
  function dropViewer(k) {
    if (ST.peers[k]) { try { ST.peers[k].close(); } catch (e) {} delete ST.peers[k]; }
    if (ST.viewers[k]) { delete ST.viewers[k]; updateParentBox(); }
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
  var VW = { stations: {}, pc: null, target: null, stream: null, mic: null, cam: null, talk: false, show: false, night: false, meter: null, alerts: [], seenAlert: F.ls('seenAlert') || '' };
  rtOn(function (p) {
    if (p.t === 'here') { VW.stations[p.from] = { key: p.from, member: p.member, name: p.name, mode: p.mode, seen: Date.now() }; if (S.tab === 'cam' && !ST.active) drawStations(); }
    else if (p.t === 'gone') { delete VW.stations[p.from]; if (VW.target === p.from) viewerClose(); if (S.tab === 'cam') drawStations(); }
    else if (p.t === 'answer' && VW.pc && p.from === VW.target) { VW.answered = Date.now(); log('fikk answer (kandidater: ' + candTypes(p.sdp.sdp) + ')'); VW.pc.setRemoteDescription(new RTCSessionDescription(p.sdp)).catch(function (e) { diag('sdp: ' + (e && e.message)); }); diag(''); }
    else if (p.t === 'ice' && VW.pc && p.from === VW.target && p.c && p.c.candidate) { log('kandidat inn: ' + candType(p.c.candidate)); VW.pc.addIceCandidate(p.c).catch(function (e) { log('addIce-FEIL: ' + (e && e.message)); }); }
    else if (p.t === 'react' && !ST.active) { F.burst(p.e, 12, (p.name || '') + ' ' + p.e); }
    else if (p.t === 'alert') { F.toast((p.kind === 'motion' ? '🐾 ' : '🔔 ') + t('a_' + p.kind) + (p.name ? ' – ' + p.name : '')); loadAlerts(); }
    else if (p.t === '_joined' && !ST.active) rtBroadcast({ t: 'who', to: '*' });
  });
  function viewerOpen(key) {
    viewerClose(true);
    log('åpner ' + key + ' | ' + navigator.userAgent);
    VW.target = key; VW.answered = 0; VW.opened = Date.now(); VW.talk = false; VW.show = false; VW.night = !!(VW.stations[key] && VW.stations[key].mode === 'sleep');
    var pc = new RTCPeerConnection(ICE); VW.pc = pc;
    pc.addTransceiver('audio', { direction: 'sendrecv' });
    pc.addTransceiver('video', { direction: 'sendrecv' });
    pc.onicecandidate = function (e) { if (e.candidate) { rtBroadcast({ t: 'ice', to: key, c: cand(e.candidate) }); log('kandidat ut: ' + candType(e.candidate.candidate)); } };
    pc.ontrack = function (e) {
      log('spor inn: ' + e.track.kind);
      VW.stream = e.streams && e.streams[0] ? e.streams[0] : (VW.stream || new MediaStream());
      if (!e.streams || !e.streams[0]) VW.stream.addTrack(e.track);
      var v = $('remotev'); if (v && v.srcObject !== VW.stream) { v.srcObject = VW.stream; var pr = v.play(); if (pr && pr.catch) pr.catch(function () {}); }
      if (e.track.kind === 'audio') VW.meter = levelMeter(VW.stream);
    };
    pc.oniceconnectionstatechange = function () {
      var st = $('vstate'); if (!st) return;
      var s = pc.iceConnectionState; log('ice: ' + s);
      st.textContent = s === 'connected' || s === 'completed' ? '' : s === 'failed' ? t('noNet') : t('connecting');
    };
    // Si fra hva som er galt hvis det henger
    clearTimeout(VW.watchdog);
    VW.watchdog = setTimeout(function check() {
      if (VW.pc !== pc) return;
      var s = pc.iceConnectionState;
      if (s === 'connected' || s === 'completed') return;
      if (!VW.answered) diag(t('noAnswer')); else diag(t('noNet') + ' (' + s + ')');
      VW.watchdog = setTimeout(check, 4000);
    }, 9000);
    var me = S.me || {};
    pc.createOffer().then(function (o) { return pc.setLocalDescription(o); }).then(function () {
      rtBroadcast({ t: 'offer', to: key, name: me.name || '', sdp: { type: pc.localDescription.type, sdp: pc.localDescription.sdp } });
      log('sendte offer (' + pc.localDescription.sdp.length + ' tegn, sanntid tilkoblet=' + RT.joined + ')');
    }).catch(function (e) { log('offer-FEIL: ' + (e && e.message)); });
    F.render();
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
    [VW.mic, VW.cam].forEach(function (s) { if (s) s.getTracks().forEach(function (tr) { tr.stop(); }); });
    VW.pc = null; VW.target = null; VW.stream = null; VW.mic = null; VW.cam = null; VW.meter = null;
    if (!silent) F.render();
  }
  function sender(kind) { var r = null; if (VW.pc) VW.pc.getTransceivers().forEach(function (x) { if (x.receiver && x.receiver.track && x.receiver.track.kind === kind) r = x.sender; }); return r; }
  function toggleTalk() {
    VW.talk = !VW.talk;
    var go = VW.talk && !VW.mic ? navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) { VW.mic = s; }) : Promise.resolve();
    go.then(function () {
      var snd = sender('audio'); if (snd) snd.replaceTrack(VW.talk && VW.mic ? VW.mic.getAudioTracks()[0] : null);
      rtBroadcast({ t: 'talk', to: VW.target, on: VW.talk });
      F.render();
    }).catch(function () { VW.talk = false; F.toast(t('noMedia')); });
  }
  function toggleShow() {
    VW.show = !VW.show;
    var go = VW.show && !VW.cam ? navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 480 } } }).then(function (s) { VW.cam = s; }) : Promise.resolve();
    go.then(function () {
      var snd = sender('video'); if (snd) snd.replaceTrack(VW.show && VW.cam ? VW.cam.getVideoTracks()[0] : null);
      rtBroadcast({ t: 'show', to: VW.target, on: VW.show });
      F.render();
    }).catch(function () { VW.show = false; F.toast(t('noMedia')); });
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
    if (!VW.alerts.length) return '<div class="mute">' + esc(t('noAlerts')) + '</div>';
    return VW.alerts.map(function (a) { return '<div class="ev row"><span class="av s" style="background:#f3e7da">' + (a.kind === 'motion' ? '🐾' : a.kind === 'bark' ? '🐶' : a.kind === 'cry' ? '🌙' : '🔔') + '</span><div class="grow"><b>' + esc(t('a_' + a.kind)) + '</b><div class="mute">' + esc(a.label || '') + ' · ' + hhmm(a.created_at) + '</div></div></div>'; }).join('');
  }

  // ---------------------------------------------------------------- Visning: Kamera-fanen
  function camView() {
    if (ST.active) return stationView();
    if (VW.target) return viewerView();
    var saved = F.ls('station') || {};
    ST.mode = ST.mode || saved.mode || 'normal'; ST.name = ST.name || saved.name || t('camNames').split(',')[0]; ST.sens = saved.sens || ST.sens;
    var out = '<h1 class="top">' + esc(t('watch')) + '</h1>';
    // Si fra med én gang, i stedet for å la dem trykke «Start kamera» forgjeves
    if (!ST.err && !S.embed && navigator.standalone === true && !(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) ST.err = { kind: 'Standalone', detail: 'hjem-skjerm-ikon' };
    if (ST.err) out += camErrCard();
    out += '<div class="card"><h2>' + esc(t('cams')) + '</h2><div id="stations">' + stationsHtml() + '</div></div>';
    out += '<div class="card"><h2>' + esc(t('alerts')) + '</h2><div id="alertlist">' + alertsHtml() + '</div></div>';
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
  function stationsHtml() {
    var now = Date.now(), keys = Object.keys(VW.stations).filter(function (k) { return now - VW.stations[k].seen < 12000; });
    if (!keys.length) return '<div class="mute">' + esc(t('noCams')) + '</div>';
    return keys.map(function (k) {
      var s = VW.stations[k], icon = s.mode === 'sleep' ? '🌙' : s.mode === 'dog' ? '🐶' : '📷';
      return '<button class="card row big" style="text-align:left;margin-bottom:8px" data-act="watch" data-id="' + k + '"><span class="av" style="background:#d6f3df">' + icon + '</span><div class="grow"><b>' + esc(s.name) + '</b><div class="mute">' + esc(t(s.mode === 'sleep' ? 'mSleep' : s.mode === 'dog' ? 'mDog' : 'mNormal')) + '</div></div><span style="color:#1f9d63;font-weight:700">● LIVE</span></button>';
    }).join('');
  }
  function drawStations() { var b = $('stations'); if (b) b.innerHTML = stationsHtml(); }
  function viewerView() {
    var s = VW.stations[VW.target] || { name: '', mode: 'normal' };
    return '<div class="row top"><h1 class="grow">' + (s.mode === 'sleep' ? '🌙 ' : s.mode === 'dog' ? '🐶 ' : '📷 ') + esc(s.name) + '</h1><button class="ghost" data-act="vclose">✕ ' + esc(t('close')) + '</button></div>' +
      '<div class="vidwrap"><video id="remotev" playsinline autoplay class="' + (VW.night ? 'night' : '') + '"></video><div id="vstate" class="vstate">' + esc(t('connecting')) + '</div></div>' +
      '<div class="jar" style="margin-top:10px"><i id="rlvl" style="width:0%"></i></div><div class="mute">' + esc(t('level')) + '</div>' +
      '<div class="row" style="margin-top:12px"><button class="grow ' + (VW.talk ? 'pri' : '') + '" data-act="vtalk">🎙️ ' + esc(t('talk')) + '</button><button class="grow ' + (VW.show ? 'pri' : '') + '" data-act="vshow">📹 ' + esc(t('showMe')) + '</button><button class="grow ' + (VW.night ? 'pri' : '') + '" data-act="vnight">🌙</button></div>' +
      '<button class="big" data-act="vping" style="margin-top:10px">📣 ' + esc(t('ping')) + '</button>' +
      '<div class="reacts">' + ['❤️', '👋', '😘', '😂', '🐶', '⭐'].map(function (e) { return '<button data-act="react" data-e="' + e + '">' + e + '</button>'; }).join('') + '</div>';
  }
  function stationView() {
    var sleep = ST.mode === 'sleep';
    return '<div class="station ' + (sleep ? 'sleep' : '') + '"><div class="row top"><h1 class="grow">' + (sleep ? '🌙 ' : ST.mode === 'dog' ? '🐶 ' : '📷 ') + esc(ST.name) + '</h1></div>' +
      '<div class="vidwrap small"><video id="selfv" playsinline autoplay muted></video></div>' +
      '<div class="card" style="margin-top:10px"><b>● ' + esc(t('camOn')) + '</b><div id="viewcount" class="mute">' + esc(t('nobodyW')) + '</div>' +
      (ST.mode !== 'normal' ? '<div class="jar"><i id="lvlbar" style="width:0%"></i></div><div class="mute">' + esc(t('level')) + '</div>' : '') + '</div>' +
      (sleep ? '<button class="big" data-act="noise" style="margin-bottom:10px">🌊 ' + esc(t('noise')) + (ST.noise ? ' ✓' : '') + '</button>' : '') +
      '<div class="reacts">' + ['❤️', '👋', '😘', '😂'].map(function (e) { return '<button data-act="react" data-e="' + e + '">' + e + '</button>'; }).join('') + '</div>' +
      '<button class="big" id="stopbtn">⏹ ' + esc(t('holdStop')) + '</button>' +
      '<div id="parentbox" class="parentbox hide"><div class="mute" style="color:#fff">' + esc(t('dad')) + '</div><video id="parentv" playsinline autoplay></video></div></div>';
  }
  // ---------------------------------------------------------------- Kart
  var MP = { map: null, markers: {}, locs: [], watch: null, timer: null, lastSent: 0, fitted: false };
  function ago(iso) {
    var m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
    if (m < 2) return t('now');
    var s = m < 60 ? m + ' ' + t('min') : Math.round(m / 60) + ' ' + t('h');
    return (t('lastSeen') ? t('lastSeen') + ' ' : '') + s + (t('ago') ? ' ' + t('ago') : '');
  }
  function mapView() {
    var me = S.me, out = '<h1 class="top">' + esc(t('map')) + '</h1><div id="map" class="mapbox"></div><div class="card" id="loclist">' + locListHtml() + '</div>';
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
    return out;
  }
  function locListHtml() {
    if (!MP.locs.length) return '<div class="mute">' + esc(t('noLoc')) + '</div>';
    return MP.locs.map(function (l) {
      var m = F.memberById(l.member_id) || {};
      return '<button class="item row ghost" style="width:100%;text-align:left;color:inherit" data-act="focusloc" data-id="' + l.member_id + '">' + F.av(m, 's') + '<span class="grow"><b>' + esc(m.name || '?') + '</b><div class="mute">' + esc(ago(l.updated_at)) + (l.battery != null ? ' · 🔋 ' + Math.round(l.battery * 100) + '%' : '') + '</div></span></button>';
    }).join('');
  }
  function loadLeaflet(cb) {
    if (window.L) return cb();
    var css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'; document.head.appendChild(css);
    var js = document.createElement('script'); js.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'; js.onload = cb; document.head.appendChild(js);
  }
  function mapAfter() {
    loadLeaflet(function () {
      var el = $('map'); if (!el || !window.L) return;
      MP.map = L.map(el, { zoomControl: true, attributionControl: true }).setView([59.91, 10.75], 11);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(MP.map);
      MP.markers = {}; MP.fitted = false; drawMarkers();
    });
    loadLocs();
    clearInterval(MP.timer); MP.timer = setInterval(function () { if (S.tab === 'map') loadLocs(); else clearInterval(MP.timer); }, 10000);
  }
  function loadLocs() {
    if (!S.family) return;
    F.rest('locations', 'family_id=eq.' + S.family.id + '&select=*&order=updated_at.desc').then(function (r) {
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
      else MP.markers[l.member_id] = L.marker([l.lat, l.lng], { icon: L.divIcon({ className: 'pinwrap', html: html, iconSize: [60, 66], iconAnchor: [30, 50] }) }).addTo(MP.map);
    });
    Object.keys(MP.markers).forEach(function (k) { if (!seen[k]) { MP.map.removeLayer(MP.markers[k]); delete MP.markers[k]; } });
    if (pts.length && !MP.fitted) { MP.fitted = true; if (pts.length === 1) MP.map.setView(pts[0], 14); else MP.map.fitBounds(pts, { padding: [40, 40] }); }
  }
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
    map: mapView,
    // Lykta skal ikke legge seg oppå et kamera som går
    busy: function () { return !!(ST.active || VW.target); },
    after: function (tab) {
      if (S.me && S.me.loc_on && S.me.loc_allowed && !S.embed) geoStart(); else geoStop();
      if (tab === 'cam') {
        rtConnect(); if (RT.joined) rtBroadcast({ t: 'who', to: '*' });
        loadAlerts();
        if (ST.active) {
          var sv = $('selfv'); if (sv) { sv.srcObject = ST.stream; var pr = sv.play(); if (pr && pr.catch) pr.catch(function () {}); }
          bindStop(); updateParentBox();
        } else if (VW.target) {
          var rv = $('remotev'); if (rv && VW.stream) { rv.srcObject = VW.stream; var p2 = rv.play(); if (p2 && p2.catch) p2.catch(function () {}); }
          clearInterval(VW.lvl); VW.lvl = setInterval(function () { var b = $('rlvl'); if (!b) { clearInterval(VW.lvl); return; } b.style.width = (VW.meter ? VW.meter() : 0) + '%'; }, 300);
        }
      }
      if (tab === 'map') mapAfter(); else if (MP.map) { MP.map.remove(); MP.map = null; }
    },
    soft: function (tab) { if (tab === 'cam' && !ST.active && !VW.target) drawStations(); if (tab === 'map') { var b = $('loclist'); if (b) b.innerHTML = locListHtml(); } },
    click: function (a, el, id) {
      if (a === 'camname') { ST.name = el.getAttribute('data-n'); F.render(); return true; }
      if (a === 'cammode') { ST.mode = el.getAttribute('data-m'); F.render(); return true; }
      if (a === 'camsens') { ST.sens = el.getAttribute('data-s'); F.render(); return true; }
      if (a === 'camstart') { stationStart(); return true; }
      if (a === 'noise') { noise(!ST.noise); F.render(); return true; }
      if (a === 'watch') { viewerOpen(id); return true; }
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
      if (a === 'vnight') { VW.night = !VW.night; var v = $('remotev'); if (v) v.className = VW.night ? 'night' : ''; el.className = 'grow' + (VW.night ? ' pri' : ''); return true; }
      if (a === 'focusloc') { MP.locs.forEach(function (l) { if (l.member_id === id && MP.map) MP.map.setView([l.lat, l.lng], 15); }); return true; }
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
  setInterval(function () { if (S.tab === 'cam' && !ST.active && !VW.target) { drawStations(); if (RT.joined) rtBroadcast({ t: 'who', to: '*' }); } }, 6000);
  window.addEventListener('pagehide', function () { if (ST.active) rtBroadcast({ t: 'gone', to: '*' }); if (VW.target) rtBroadcast({ t: 'bye', to: VW.target }); });
})();
