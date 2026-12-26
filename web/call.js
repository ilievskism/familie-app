/* Familiesamtale: video og lyd over privat Supabase-kanal call:<familie-id>. ES5. */
(function () {
  'use strict';
  var F = window.FH; if (!F) return;
  var S = F.S, t = F.t, esc = F.esc, $ = F.$;
  var TX = {
    no: { title: 'Ring familien', sub: 'Video eller lyd, rett i appen. FaceTime er reserve.', video: 'Videosamtale', audio: 'Lydsamtale', all: 'Hele familien', calling: 'Ringer …', incoming: 'ringer …', ansV: 'Svar med video', ansA: 'Svar med lyd', deny: 'Avslå', hang: 'Legg på', mute: 'Demp', cam: 'Kamera', flip: 'Bytt kamera', pip: 'Deg', ft: 'FaceTime i stedet', noMedia: 'Fikk ikke kamera eller mikrofon.', ended: 'Samtalen er over', fail: 'Fikk ikke kontakt. Prøv igjen.' },
    mk: { title: 'Повикај го семејството', sub: 'Видео или звук, во апликацијата.', video: 'Видео повик', audio: 'Звучен повик', all: 'Целото семејство', calling: 'Ѕвони …', incoming: 'ѕвони …', ansV: 'Јави се со видео', ansA: 'Јави се со звук', deny: 'Одбиј', hang: 'Спушти', mute: 'Исклучи микрофон', cam: 'Камера', flip: 'Смени камера', pip: 'Ти', ft: 'FaceTime наместо тоа', noMedia: 'Нема камера или микрофон.', ended: 'Повикот заврши', fail: 'Нема врска. Пробај пак.' },
    en: { title: 'Call the family', sub: 'Video or audio, inside the app. FaceTime stays as a backup.', video: 'Video call', audio: 'Audio call', all: 'Whole family', calling: 'Calling …', incoming: 'is calling …', ansV: 'Answer with video', ansA: 'Answer with audio', deny: 'Decline', hang: 'Hang up', mute: 'Mute', cam: 'Camera', flip: 'Flip camera', pip: 'You', ft: 'FaceTime instead', noMedia: 'Could not use camera or microphone.', ended: 'Call ended', fail: 'Could not connect. Try again.' }
  };
  function tx(k) { var d = TX[S.lang] || TX.en; return d[k] || TX.no[k] || t(k); }
  var ICE = { iceServers: [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }] };
  var myKey = Math.random().toString(36).slice(2, 10);
  var RT = { ws: null, ref: 0, joined: false, queue: [], hb: null, retry: 0, topic: '' };
  var C = { mode: 'lobby', video: true, to: '*', callId: '', peer: '', pc: null, local: null, remote: null, mute: false, camOff: false, face: 'user', started: 0, tick: null, incoming: null, ringTo: '' };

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
  function gum(video) {
    var md = navigator.mediaDevices;
    var cons = { audio: true, video: video ? { facingMode: C.face } : false };
    if (md && md.getUserMedia) return md.getUserMedia(cons);
    var old = navigator.getUserMedia || navigator.webkitGetUserMedia;
    return new Promise(function (ok, bad) {
      if (!old) { bad(new Error('media')); return; }
      old.call(navigator, cons, ok, bad);
    });
  }
  function stopStream(s) { if (s && s.getTracks) s.getTracks().forEach(function (tr) { tr.stop(); }); }
  function hang(silent) {
    if (!silent && C.callId) rtBroadcast({ t: 'hangup', to: C.peer || '*', callId: C.callId });
    if (C.pc) try { C.pc.close(); } catch (e) {}
    stopStream(C.local); stopStream(C.remote);
    clearInterval(C.tick);
    C.pc = null; C.local = null; C.remote = null; C.mode = 'lobby'; C.callId = ''; C.peer = ''; C.incoming = null;
    if (S.tab === 'call') F.render(); else paintBanner();
  }
  function makePc() {
    var PC = window.RTCPeerConnection || window.webkitRTCPeerConnection;
    var pc = new PC(ICE);
    pc.onicecandidate = function (e) { if (e.candidate) rtBroadcast({ t: 'ice', to: C.peer, callId: C.callId, c: e.candidate }); };
    pc.onaddstream = function (e) { C.remote = e.stream; attach(); };
    if (pc.ontrack !== undefined) pc.ontrack = function (e) { C.remote = e.streams && e.streams[0] ? e.streams[0] : C.remote; attach(); };
    C.pc = pc; return pc;
  }
  function attach() {
    var r = $('remotev'), l = $('selfv');
    if (r && C.remote) { r.srcObject = C.remote; var p = r.play(); if (p && p.catch) p.catch(function () {}); }
    if (l && C.local) { l.srcObject = C.local; l.muted = true; var p2 = l.play(); if (p2 && p2.catch) p2.catch(function () {}); }
  }
  function startCall(video, toId) {
    C.video = !!video; C.to = toId || '*'; C.callId = 'c' + Date.now().toString(36); C.mode = 'outing'; C.started = 0;
    rtBroadcast({ t: 'ring', to: '*', callId: C.callId, fromId: S.me.id, fromName: S.me.name, toId: C.to, video: C.video });
    F.render();
  }
  function accept(video) {
    var inc = C.incoming; if (!inc) return;
    C.video = !!video; C.callId = inc.callId; C.peer = inc.from; C.mode = 'live'; C.incoming = null;
    gum(C.video).then(function (stream) {
      C.local = stream; var pc = makePc();
      if (pc.addStream) pc.addStream(stream); else stream.getTracks().forEach(function (tr) { pc.addTrack(tr, stream); });
      rtBroadcast({ t: 'accept', to: C.peer, callId: C.callId, video: C.video });
      C.started = Date.now(); armClock(); F.render();
    }).catch(function () { F.toast(tx('noMedia')); hang(); });
  }
  function asCaller() {
    gum(C.video).then(function (stream) {
      C.local = stream; var pc = makePc();
      if (pc.addStream) pc.addStream(stream); else stream.getTracks().forEach(function (tr) { pc.addTrack(tr, stream); });
      pc.createOffer(function (offer) {
        pc.setLocalDescription(offer, function () { rtBroadcast({ t: 'offer', to: C.peer, callId: C.callId, sdp: offer }); }, function () {});
      }, function () { F.toast(tx('fail')); });
      C.mode = 'live'; C.started = Date.now(); armClock(); F.render();
    }).catch(function () { F.toast(tx('noMedia')); hang(); });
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
    if (p.t === 'reject' && p.callId === C.callId) { hang(true); F.toast(tx('ended')); return; }
    if (p.t === 'hangup' && p.callId === C.callId) { hang(true); return; }
    if (p.t === 'offer' && C.pc && p.callId === C.callId) {
      C.pc.setRemoteDescription(p.sdp, function () {
        C.pc.createAnswer(function (ans) {
          C.pc.setLocalDescription(ans, function () { rtBroadcast({ t: 'answer', to: C.peer, callId: C.callId, sdp: ans }); }, function () {});
        }, function () {});
      }, function () {});
      return;
    }
    if (p.t === 'answer' && C.pc && p.callId === C.callId) { C.pc.setRemoteDescription(p.sdp, function () {}, function () {}); return; }
    if (p.t === 'ice' && C.pc && p.c && p.callId === C.callId) { try { C.pc.addIceCandidate(p.c); } catch (e) {} }
  }
  function armClock() {
    clearInterval(C.tick);
    C.tick = setInterval(function () {
      var el = $('callclock'); if (!el || !C.started) return;
      var s = Math.floor((Date.now() - C.started) / 1000), m = Math.floor(s / 60), r = s % 60;
      el.textContent = (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
    }, 500);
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
  function view() {
    var out = '<button class="backhome" data-act="gohome">\u2039 ' + esc(t('backHome')) + '</button>';
    out += '<h1 class="top">' + esc(tx('title')) + '</h1><p class="mute">' + esc(tx('sub')) + '</p>';
    if (C.incoming && C.mode !== 'live') {
      out += '<div class="card callin"><b>' + esc(C.incoming.fromName || '') + ' ' + esc(tx('incoming')) + '</b>';
      out += '<button class="pri big" data-act="cansv">' + esc(tx('ansV')) + '</button>';
      out += '<button class="big" data-act="cansa">' + esc(tx('ansA')) + '</button>';
      out += '<button class="big" data-act="cdeny">' + esc(tx('deny')) + '</button></div>';
    }
    if (C.mode === 'outing') {
      out += '<div class="card"><div class="callpulse"></div><p>' + esc(tx('calling')) + '</p><button class="hang big" data-act="chang">' + esc(tx('hang')) + '</button></div>';
      return out;
    }
    if (C.mode === 'live') {
      out += '<div class="callstage">';
      if (C.video) out += '<video id="remotev" class="remotev" autoplay playsinline></video><video id="selfv" class="selfv" autoplay playsinline muted></video>';
      else out += '<div class="audiocall">' + esc(tx('audio')) + '</div><audio id="remotev" autoplay></audio>';
      out += '<div class="callclock" id="callclock">00:00</div></div>';
      out += '<div class="callctrls"><button data-act="cmute">' + esc(tx('mute')) + '</button>';
      if (C.video) out += '<button data-act="ccam">' + esc(tx('cam')) + '</button><button data-act="cflip">' + esc(tx('flip')) + '</button>';
      out += '<button class="hang" data-act="chang">' + esc(tx('hang')) + '</button></div>';
      return out;
    }
    var list = people(), i, m, ft;
    out += '<div class="wrapflex"><button class="chip ' + (C.video ? 'on' : '') + '" data-act="cvideo">' + esc(tx('video')) + '</button>';
    out += '<button class="chip ' + (!C.video ? 'on' : '') + '" data-act="caudio">' + esc(tx('audio')) + '</button></div>';
    out += '<button class="card gamepick" data-act="ccall" data-id="*"><b>' + esc(tx('all')) + '</b></button>';
    for (i = 0; i < list.length; i++) {
      m = list[i];
      out += '<button class="card gamepick" data-act="ccall" data-id="' + m.id + '">' + F.av(m, 's') + '<b>' + esc(m.name) + '</b></button>';
    }
    if (S.me && S.me.facetime) {
      ft = String(S.me.facetime);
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
    stopStream(C.local);
    gum(true).then(function (stream) {
      C.local = stream;
      var track = stream.getVideoTracks()[0];
      if (C.pc && C.pc.getSenders) {
        C.pc.getSenders().forEach(function (s) { if (s.track && s.track.kind === 'video' && s.replaceTrack) s.replaceTrack(track); });
      }
      attach();
    }).catch(function () { F.toast(tx('noMedia')); });
  }

  var prev = window.FHX || {};
  window.FHX = prev;
  prev.call = view;
  var oldAfter = prev.after;
  prev.after = function (tab) {
    if (oldAfter) oldAfter(tab);
    if (S.family) rtConnect();
    paintBanner();
    if (tab === 'call' && C.mode === 'live') attach();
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
    return false;
  };
  window.FHCall = { answer: accept, hang: hang };
})();
