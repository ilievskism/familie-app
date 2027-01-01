/* Familiesamtale: video og lyd over privat Supabase-kanal call:<familie-id>. ES5. Safari 12. */
(function () {
  'use strict';
  var F = window.FH; if (!F) return;
  var S = F.S, t = F.t, esc = F.esc, $ = F.$;
  var TX = {
    no: { title: 'Ring familien', sub: 'Video eller lyd, rett i appen. FaceTime er reserve.', video: 'Videosamtale', audio: 'Lydsamtale', all: 'Hele familien', calling: 'Ringer …', incoming: 'ringer …', ansV: 'Svar med video', ansA: 'Svar med lyd', deny: 'Avslå', hang: 'Legg på', mute: 'Demp', cam: 'Kamera', flip: 'Bytt kamera', pip: 'Deg', ft: 'FaceTime i stedet', noMedia: 'Fikk ikke kamera eller mikrofon.', ended: 'Samtalen er over', fail: 'Fikk ikke kontakt. Prøv igjen.', wait: 'Venter på noen fra familien…', linking: 'Kobler til…', live: 'Tilkoblet', liveDot: 'Direktesendt', tapPlay: 'Trykk for lyd og bilde', retry: 'Prøv på nytt', nat: 'Nettverket slapp ikke gjennom bildet. Prøv igjen, eller bruk FaceTime.', back: 'Tilbake', full: 'Fullskjerm', sound: 'Lyd' },
    mk: { title: 'Повикај го семејството', sub: 'Видео или звук, во апликацијата.', video: 'Видео повик', audio: 'Звучен повик', all: 'Целото семејство', calling: 'Ѕвони …', incoming: 'ѕвони …', ansV: 'Јави се со видео', ansA: 'Јави се со звук', deny: 'Одбиј', hang: 'Спушти', mute: 'Исклучи микрофон', cam: 'Камера', flip: 'Смени камера', pip: 'Ти', ft: 'FaceTime наместо тоа', noMedia: 'Нема камера или микрофон.', ended: 'Повикот заврши', fail: 'Нема врска. Пробај пак.', wait: 'Чекаме некој од семејството…', linking: 'Се поврзува…', live: 'Поврзано', liveDot: 'Во живо', tapPlay: 'Допри за звук и слика', retry: 'Пробај пак', nat: 'Мрежата не ја пушти сликата. Пробај пак, или користи FaceTime.', back: 'Назад', full: 'Цел екран', sound: 'Звук' },
    en: { title: 'Call the family', sub: 'Video or audio, inside the app. FaceTime stays as a backup.', video: 'Video call', audio: 'Audio call', all: 'Whole family', calling: 'Calling …', incoming: 'is calling …', ansV: 'Answer with video', ansA: 'Answer with audio', deny: 'Decline', hang: 'Hang up', mute: 'Mute', cam: 'Camera', flip: 'Flip camera', pip: 'You', ft: 'FaceTime instead', noMedia: 'Could not use camera or microphone.', ended: 'Call ended', fail: 'Could not connect. Try again.', wait: 'Waiting for someone in the family…', linking: 'Connecting…', live: 'Connected', liveDot: 'Live', tapPlay: 'Tap for sound and picture', retry: 'Try again', nat: 'The network did not let the picture through. Try again, or use FaceTime.', back: 'Back', full: 'Full screen', sound: 'Sound' }
  };
  function tx(k) { var d = TX[S.lang] || TX.en; return d[k] || TX.no[k] || t(k); }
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
  var myKey = Math.random().toString(36).slice(2, 10);
  var RT = { ws: null, ref: 0, joined: false, queue: [], hb: null, retry: 0, topic: '' };
  var C = { mode: 'lobby', video: true, to: '*', callId: '', peer: '', pc: null, local: null, remote: null, mute: false, camOff: false, face: 'user', started: 0, tick: null, incoming: null, ringTo: '', iceQ: [], linked: false, needTap: false, fail: '', iceLost: 0, makingOffer: false };

  function rtUrl() { return F.RT_URL || (F.URL0.replace('https://', 'wss://') + '/realtime/v1/websocket?apikey=' + encodeURIComponent(F.KEY) + '&vsn=1.0.0'); }
  function rtSend(obj) { if (RT.ws && RT.ws.readyState === 1) RT.ws.send(JSON.stringify(obj)); }
  function rtConnect() {
    if (!S.family || (RT.ws && RT.ws.readyState <= 1)) return;
    RT.topic = 'realtime:call:' + S.family.id;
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
        if (m.event === 'phx_reply' && m.topic === RT.topic && m.payload && m.payload.status === 'ok' && !RT.joined) {
          RT.joined = true; var q = RT.queue; RT.queue = []; q.forEach(rtBroadcast);
        }
        if (m.event === 'broadcast' && m.payload && m.payload.event === 'sig') onSig(m.payload.payload || {});
      };
      ws.onclose = function () {
        RT.joined = false; clearInterval(RT.hb);
        if (!S.family) return;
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
  function beep() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      var ctx = new AC(), o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = 880; g.gain.value = 0.04; o.connect(g); g.connect(ctx.destination); o.start();
      setTimeout(function () { try { o.stop(); ctx.close(); } catch (e) {} }, 280);
    } catch (e) {}
    if (navigator.vibrate) try { navigator.vibrate([80, 40, 80]); } catch (e2) {}
  }
  // Kamera og mikrofon går via media.js: har fanen alt en levende strøm (Hjemme-iPad), brukes den igjen uten nytt spørsmål
  function gum(video) {
    return window.F_MEDIA.get('call', { audio: true, video: !!video }, { video: { facingMode: C.face }, face: C.face });
  }
  // media.js hentet et nytt spor (fanen kom tilbake): bytt det inn i samtalen uten å ringe på nytt
  window.F_MEDIA.on(function (ev) {
    if (ev.type !== 'swap' || !C.local || !ev.track || C.mode !== 'live') return;
    C.local.getTracks().forEach(function (tr) { if (tr.kind === ev.kind && tr !== ev.track) C.local.removeTrack(tr); });
    if (C.local.getTracks().indexOf(ev.track) < 0 && (ev.kind === 'audio' || C.video)) C.local.addTrack(ev.track);
    if (C.pc && C.pc.getSenders) C.pc.getSenders().forEach(function (snd) { if (snd.track && snd.track.kind === ev.kind && snd.replaceTrack) snd.replaceTrack(ev.track); });
    attach();
  });
  function stopStream(s) { if (s && s.getTracks) s.getTracks().forEach(function (tr) { tr.stop(); }); }
  function theaterOn(on) {
    var html = document.documentElement;
    html.className = html.className.replace(/ ?\btheater\b/g, '');
    if (on) html.className += ' theater';
    if (S.embed && window.ReactNativeWebView) window.ReactNativeWebView.postMessage(on ? 'theater:on' : 'theater:off');
  }
  function hang(silent) {
    if (!silent && C.callId) rtBroadcast({ t: 'hangup', to: C.peer || '*', callId: C.callId });
    if (C.pc) try { C.pc.close(); } catch (e) {}
    window.F_MEDIA.drop('call'); stopStream(C.remote);
    clearInterval(C.tick); clearTimeout(C.iceLost);
    C.pc = null; C.local = null; C.remote = null; C.mode = 'lobby'; C.callId = ''; C.peer = ''; C.incoming = null;
    C.iceQ = []; C.linked = false; C.needTap = false; C.fail = ''; C.started = 0; C.makingOffer = false;
    theaterOn(false);
    if (S.tab === 'call') F.render(); else paintBanner();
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
  function pcCall(pc, name, arg, ok, bad) {
    ok = ok || function () {}; bad = bad || function () {};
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
  }
  function flushIce() {
    if (!C.pc || !C.pc.remoteDescription) return;
    var q = C.iceQ; C.iceQ = [];
    q.forEach(function (c) {
      try {
        var ret = C.pc.addIceCandidate(candOf(c));
        if (ret && ret.catch) ret.catch(function () {});
      } catch (e) {}
    });
  }
  function markLive() {
    if (C.linked) { paintStatus(); return; }
    C.linked = true; C.fail = '';
    if (!C.started) C.started = Date.now();
    armClock(); paintStatus();
  }
  function watchVideo() {
    var v = $('remotev');
    if (v && v.videoWidth > 0) markLive();
    if (C.pc) {
      var s = C.pc.iceConnectionState;
      if (s === 'connected' || s === 'completed') markLive();
    }
  }
  function iceRestart() {
    if (!C.pc || C.mode !== 'live') return;
    var polite = C.peer && myKey > C.peer;
    if (polite) return;
    C.makingOffer = true;
    var opts = { iceRestart: true };
    try {
      var ret = C.pc.createOffer(function (offer) {
        pcCall(C.pc, 'setLocalDescription', offer, function () {
          C.makingOffer = false;
          rtBroadcast({ t: 'offer', to: C.peer, callId: C.callId, sdp: { type: offer.type, sdp: offer.sdp } });
        }, function () { C.makingOffer = false; });
      }, function () { C.makingOffer = false; }, opts);
      if (ret && ret.then) ret.then(function (offer) {
        pcCall(C.pc, 'setLocalDescription', offer, function () {
          C.makingOffer = false;
          rtBroadcast({ t: 'offer', to: C.peer, callId: C.callId, sdp: { type: offer.type, sdp: offer.sdp } });
        }, function () { C.makingOffer = false; });
      }, function () { C.makingOffer = false; });
    } catch (e) { C.makingOffer = false; }
  }
  function onIceState() {
    if (!C.pc) return;
    var s = C.pc.iceConnectionState;
    if (s === 'connected' || s === 'completed') { clearTimeout(C.iceLost); C.iceLost = 0; markLive(); return; }
    if (s === 'failed' || s === 'disconnected') {
      paintStatus();
      clearTimeout(C.iceLost);
      C.iceLost = setTimeout(function () {
        if (!C.pc) return;
        var st = C.pc.iceConnectionState;
        if (st === 'failed' || st === 'disconnected') {
          iceRestart();
          setTimeout(function () {
            if (!C.pc) return;
            var st2 = C.pc.iceConnectionState;
            if (st2 !== 'connected' && st2 !== 'completed' && !C.linked) { C.fail = tx('nat'); paintStatus(); }
          }, 6000);
        }
      }, 5000);
    } else paintStatus();
  }
  function takeRemote(stream, track) {
    if (stream) C.remote = stream;
    else if (track) {
      if (!C.remote) C.remote = new MediaStream();
      if (C.remote.getTracks().indexOf(track) < 0) C.remote.addTrack(track);
    }
    attach();
  }
  function makePc() {
    var PC = window.RTCPeerConnection || window.webkitRTCPeerConnection;
    var pc = new PC(iceConf());
    pc.onicecandidate = function (e) {
      if (e.candidate) rtBroadcast({ t: 'ice', to: C.peer, callId: C.callId, c: { candidate: e.candidate.candidate, sdpMid: e.candidate.sdpMid, sdpMLineIndex: e.candidate.sdpMLineIndex } });
    };
    pc.onaddstream = function (e) { takeRemote(e.stream); };
    if (pc.ontrack !== undefined) pc.ontrack = function (e) {
      takeRemote(e.streams && e.streams[0] ? e.streams[0] : null, e.track);
    };
    pc.oniceconnectionstatechange = onIceState;
    C.pc = pc; C.iceQ = []; return pc;
  }
  function playEl(el) {
    if (!el) return;
    var p = el.play();
    if (p && p.catch) p.catch(function () { C.needTap = true; paintTap(); });
  }
  function attach() {
    var r = $('remotev'), l = $('selfv');
    if (r && C.remote) {
      if (r.srcObject !== C.remote) r.srcObject = C.remote;
      r.setAttribute('playsinline', ''); r.setAttribute('webkit-playsinline', '');
      playEl(r);
    }
    if (l && C.local) {
      if (l.srcObject !== C.local) l.srcObject = C.local;
      l.muted = true; l.setAttribute('playsinline', ''); l.setAttribute('webkit-playsinline', '');
      playEl(l);
    }
    watchVideo();
  }
  function addLocal(pc, stream) {
    if (pc.addStream) pc.addStream(stream);
    else stream.getTracks().forEach(function (tr) { pc.addTrack(tr, stream); });
  }
  function sendOffer() {
    var pc = C.pc; if (!pc) return;
    C.makingOffer = true;
    pcCall(pc, 'createOffer', undefined, function (offer) {
      if (!offer || !offer.type) { C.makingOffer = false; F.toast(tx('fail')); return; }
      pcCall(pc, 'setLocalDescription', offer, function () {
        C.makingOffer = false;
        rtBroadcast({ t: 'offer', to: C.peer, callId: C.callId, sdp: { type: offer.type, sdp: offer.sdp } });
      }, function () { C.makingOffer = false; F.toast(tx('fail')); });
    }, function () { C.makingOffer = false; F.toast(tx('fail')); });
  }
  function startCall(video, toId) {
    C.video = !!video; C.to = toId || '*'; C.callId = 'c' + Date.now().toString(36); C.mode = 'outing'; C.started = 0; C.linked = false; C.fail = '';
    rtBroadcast({ t: 'ring', to: '*', callId: C.callId, fromId: S.me.id, fromName: S.me.name, toId: C.to, video: C.video });
    F.render();
  }
  function accept(video) {
    var inc = C.incoming; if (!inc) return;
    C.video = !!video; C.callId = inc.callId; C.peer = inc.from; C.mode = 'live'; C.incoming = null; C.started = 0; C.linked = false;
    gum(C.video).then(function (stream) {
      C.local = stream; var pc = makePc();
      addLocal(pc, stream);
      rtBroadcast({ t: 'accept', to: C.peer, callId: C.callId, video: C.video });
      rtBroadcast({ t: 'ready', to: C.peer, callId: C.callId });
      F.render();
    }).catch(function () { F.toast(tx('noMedia')); hang(); });
  }
  function asCaller() {
    gum(C.video).then(function (stream) {
      C.local = stream; var pc = makePc();
      addLocal(pc, stream);
      C.mode = 'live'; C.started = 0; C.linked = false;
      sendOffer();
      F.render();
    }).catch(function () { F.toast(tx('noMedia')); hang(); });
  }
  function handleOffer(p) {
    if (!C.pc || p.callId !== C.callId) return;
    var polite = C.peer && myKey > C.peer;
    var collision = C.makingOffer || (C.pc.signalingState && C.pc.signalingState !== 'stable');
    if (collision && !polite) return;
    pcCall(C.pc, 'setRemoteDescription', descOf(p.sdp), function () {
      flushIce();
      pcCall(C.pc, 'createAnswer', undefined, function (ans) {
        if (!ans || !ans.type) return;
        pcCall(C.pc, 'setLocalDescription', ans, function () {
          rtBroadcast({ t: 'answer', to: C.peer, callId: C.callId, sdp: { type: ans.type, sdp: ans.sdp } });
        }, function () {});
      }, function () {});
    }, function () {});
  }
  function onSig(p) {
    if (!p || p.from === myKey) return;
    if (p.to && p.to !== myKey && p.to !== '*') return;
    if (p.t === 'ring') {
      if (p.fromId === (S.me && S.me.id)) return;
      if (p.toId && p.toId !== '*' && p.toId !== (S.me && S.me.id)) return;
      if (C.mode === 'live' || C.mode === 'outing') return;
      C.incoming = p; beep(); paintBanner();
      if (S.tab === 'call') F.render();
      return;
    }
    if (p.t === 'accept' && C.mode === 'outing' && p.callId === C.callId) { C.peer = p.from; asCaller(); return; }
    if (p.t === 'ready' && C.mode === 'live' && p.callId === C.callId && C.pc && !C.makingOffer && !C.pc.localDescription && myKey < p.from) { sendOffer(); return; }
    if (p.t === 'reject' && p.callId === C.callId) { hang(true); F.toast(tx('ended')); return; }
    if (p.t === 'hangup' && p.callId === C.callId) { hang(true); return; }
    if (p.t === 'offer') { handleOffer(p); return; }
    if (p.t === 'answer' && C.pc && p.callId === C.callId) {
      pcCall(C.pc, 'setRemoteDescription', descOf(p.sdp), function () { flushIce(); watchVideo(); }, function () {});
      return;
    }
    if (p.t === 'ice' && p.c && p.callId === C.callId) {
      if (!C.pc || !C.pc.remoteDescription) { C.iceQ.push(p.c); return; }
      try {
        var ret = C.pc.addIceCandidate(candOf(p.c));
        if (ret && ret.catch) ret.catch(function () {});
      } catch (e) { C.iceQ.push(p.c); }
    }
  }
  function clockTxt() {
    if (!C.started) return '00:00';
    var s = Math.floor((Date.now() - C.started) / 1000), m = Math.floor(s / 60), r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }
  function statusTxt() {
    if (C.fail) return C.fail;
    if (C.linked) return '● ' + tx('live') + ' • ' + clockTxt();
    if (C.mode === 'outing') return tx('wait');
    return tx('linking');
  }
  function paintStatus() {
    var el = $('callstat'); if (el) el.textContent = statusTxt();
    var ck = $('callclock'); if (ck) ck.textContent = C.linked ? clockTxt() : '';
    var fail = $('callfail'); if (fail) fail.className = C.fail ? 'callfail' : 'callfail hide';
  }
  function paintTap() {
    var b = $('calltap'); if (b) b.className = C.needTap ? 'calltap' : 'calltap hide';
  }
  function armClock() {
    clearInterval(C.tick);
    C.tick = setInterval(function () {
      watchVideo();
      if (!C.linked) return;
      var el = $('callclock'); if (el) el.textContent = clockTxt();
      var st = $('callstat'); if (st && !C.fail) st.textContent = '● ' + tx('live') + ' • ' + clockTxt();
    }, 400);
  }
  function paintBanner() {
    var old = $('callban'); if (old) old.parentNode.removeChild(old);
    if (!C.incoming || C.mode === 'live') return;
    var d = document.createElement('div'); d.id = 'callban'; d.className = 'callban';
    d.innerHTML = '<b>' + esc(C.incoming.fromName || '') + ' ' + esc(tx('incoming')) + '</b>' +
      '<button class="pri" data-act="cansv">' + esc(tx('ansV')) + '</button>' +
      '<button data-act="cansa">' + esc(tx('ansA')) + '</button>' +
      '<button class="ghost" data-act="cdeny">' + esc(tx('deny')) + '</button>';
    document.body.appendChild(d);
  }
  function people() {
    return (S.members || []).filter(function (m) { return m.role !== 'home' && (!S.me || m.id !== S.me.id); });
  }
  function theaterLive() {
    theaterOn(true);
    var out = '<div class="theaterbox" id="theaterbox">';
    if (C.video) out += '<video id="remotev" class="theater remotev" autoplay playsinline webkit-playsinline></video>';
    else out += '<div class="audiocall">' + esc(tx('audio')) + '</div><audio id="remotev" autoplay></audio>';
    out += '<div class="thehud">';
    out += '<button class="theback" data-act="chang">‹ ' + esc(tx('back')) + '</button>';
    out += '<div class="thepill" id="callstat">' + esc(statusTxt()) + '</div>';
    out += '<div class="thelvl" id="calllvl"><i></i><i></i><i></i></div>';
    out += '</div>';
    out += '<div class="callclock hide" id="callclock"></div>';
    if (C.video) out += '<video id="selfv" class="selfv pip" autoplay playsinline webkit-playsinline muted></video>';
    out += '<button class="calltap hide" id="calltap" data-act="ctap">' + esc(tx('tapPlay')) + '</button>';
    out += '<div class="callfail hide" id="callfail"><p>' + esc(tx('nat')) + '</p><button class="pri" data-act="cretry">' + esc(tx('retry')) + '</button></div>';
    out += '<div class="thebar" id="callctrls">';
    out += '<button class="theico" data-act="cmute" title="' + esc(tx('mute')) + '"><b>🔇</b><span>' + esc(tx('mute')) + '</span></button>';
    if (C.video) {
      out += '<button class="theico" data-act="ccam" title="' + esc(tx('cam')) + '"><b>📷</b><span>' + esc(tx('cam')) + '</span></button>';
      out += '<button class="theico" data-act="cflip" title="' + esc(tx('flip')) + '"><b>🔄</b><span>' + esc(tx('flip')) + '</span></button>';
    }
    out += '<button class="theico" data-act="ctap" title="' + esc(tx('sound')) + '"><b>🔊</b><span>' + esc(tx('sound')) + '</span></button>';
    out += '<button class="thehang" data-act="chang">' + esc(tx('hang')) + '</button>';
    out += '</div></div>';
    return out;
  }
  function view() {
    if (C.mode === 'live') return theaterLive();
    if (C.mode === 'outing') {
      theaterOn(true);
      return '<div class="theaterbox waitbox"><div class="callpulse"></div><p class="thepill">' + esc(tx('wait')) + '</p><p>' + esc(tx('calling')) + '</p><button class="thehang" data-act="chang">' + esc(tx('hang')) + '</button></div>';
    }
    theaterOn(false);
    var out = '<button class="backhome" data-act="gohome">\u2039 ' + esc(t('backHome')) + '</button>';
    out += '<h1 class="top">' + esc(tx('title')) + '</h1><p class="mute">' + esc(tx('sub')) + '</p>';
    if (C.incoming && C.mode !== 'live') {
      out += '<div class="card callin"><b>' + esc(C.incoming.fromName || '') + ' ' + esc(tx('incoming')) + '</b>';
      out += '<button class="pri big" data-act="cansv">' + esc(tx('ansV')) + '</button>';
      out += '<button class="big" data-act="cansa">' + esc(tx('ansA')) + '</button>';
      out += '<button class="big" data-act="cdeny">' + esc(tx('deny')) + '</button></div>';
    }
    var list = people(), i, m;
    out += '<div class="wrapflex"><button class="chip ' + (C.video ? 'on' : '') + '" data-act="cvideo">' + esc(tx('video')) + '</button>';
    out += '<button class="chip ' + (!C.video ? 'on' : '') + '" data-act="caudio">' + esc(tx('audio')) + '</button></div>';
    out += '<button class="card gamepick" data-act="ccall" data-id="*"><b>' + esc(tx('all')) + '</b></button>';
    for (i = 0; i < list.length; i++) {
      m = list[i];
      out += '<button class="card gamepick" data-act="ccall" data-id="' + m.id + '">' + F.av(m, 's') + '<b>' + esc(m.name) + '</b></button>';
    }
    out += '<p class="mute" style="margin-top:12px">' + esc(tx('ft')) + '</p>';
    return out;
  }
  function toggleMute() {
    C.mute = !C.mute;
    if (C.local) C.local.getAudioTracks().forEach(function (tr) { tr.enabled = !C.mute; });
  }
  function toggleCam() {
    C.camOff = !C.camOff;
    if (C.local) C.local.getVideoTracks().forEach(function (tr) { tr.enabled = !C.camOff; });
  }
  function flip() {
    C.face = C.face === 'user' ? 'environment' : 'user';
    if (C.mode !== 'live' || !C.video) return;
    window.F_MEDIA.flip('call', C.face).then(function (stream) {
      C.local = stream;
      var track = stream.getVideoTracks()[0];
      if (C.pc && C.pc.getSenders) {
        C.pc.getSenders().forEach(function (s) { if (s.track && s.track.kind === 'video' && s.replaceTrack) s.replaceTrack(track); });
      }
      attach();
    }).catch(function () { F.toast(tx('noMedia')); });
  }
  function tapPlay() {
    C.needTap = false; paintTap();
    var r = $('remotev'); if (r) { r.muted = false; playEl(r); }
  }
  function retry() {
    C.fail = ''; C.linked = false; C.started = 0;
    if (C.pc) iceRestart();
    paintStatus();
  }

  var prev = window.FHX || {};
  window.FHX = prev;
  prev.call = view;
  prev.theater = function () { return C.mode === 'live' || C.mode === 'outing' || (prev._camBusy && prev._camBusy()); };
  var oldBusy = prev.busy;
  prev._camBusy = oldBusy;
  prev.busy = function () { return C.mode === 'live' || C.mode === 'outing' || (oldBusy && oldBusy()); };
  // G1: fornyet innlogging maa ogsaa sendes paa call:-kanalen. live.js gjoer det for
  // cam:-kanalen sin; her pakker vi den inn saa begge faar det nye tokenet.
  var oldToken = prev.onToken;
  prev.onToken = function (at) {
    if (oldToken) oldToken(at);
    if (RT.ws && RT.ws.readyState === 1 && RT.joined) rtSend({ topic: RT.topic, event: 'access_token', payload: { access_token: at }, ref: String(++RT.ref) });
  };
  var oldAfter = prev.after;
  prev.after = function (tab) {
    if (oldAfter) oldAfter(tab);
    if (S.family) rtConnect();
    paintBanner();
    if (tab === 'call' && (C.mode === 'live' || C.mode === 'outing')) { theaterOn(true); attach(); paintStatus(); paintTap(); armClock(); }
    else if (tab !== 'cam') theaterOn(false);
  };
  var oldClick = prev.click;
  prev.click = function (a, el, id, ev) {
    if (oldClick && oldClick(a, el, id, ev) === true) return true;
    if (a === 'cvideo') { C.video = true; F.render(); return true; }
    if (a === 'caudio') { C.video = false; F.render(); return true; }
    if (a === 'ccall') { startCall(C.video, id); return true; }
    if (a === 'cansv') { accept(true); return true; }
    if (a === 'cansa') { accept(false); return true; }
    if (a === 'cdeny') { if (C.incoming) rtBroadcast({ t: 'reject', to: C.incoming.from, callId: C.incoming.callId }); C.incoming = null; paintBanner(); F.render(); return true; }
    if (a === 'chang') { hang(); return true; }
    if (a === 'cmute') { toggleMute(); return true; }
    if (a === 'ccam') { toggleCam(); return true; }
    if (a === 'cflip') { flip(); return true; }
    if (a === 'ctap') { tapPlay(); return true; }
    if (a === 'cretry') { retry(); return true; }
    return false;
  };
  window.FHCall = { answer: accept, hang: hang, key: function () { return myKey; }, state: function () { return C; } };
})();
