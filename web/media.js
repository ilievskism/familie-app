/* Familie Hjem – felles kamera og mikrofon for hele fanen («Hold kamera klart» / Hjemme-iPad-modus).
   Safari 12 har ikke «Tillat alltid»: hver ny getUserMedia etter track.stop() spør på nytt.
   Derfor hentes strømmen én gang og deles av babymonitor (live.js) og familiesamtale (call.js).
   Ledige spor dempes med track.enabled = false. De stoppes bare når noen trykker «Slå av kamera»,
   eller når modusen er av og ingen bruker sporet lenger (da er alt som før).
   ES5, Safari 12. */
(function (W) {
  'use strict';
  var M = { stream: null, own: {}, subs: [], face: 'user', q: null };

  // Modusen er på for hjemme-iPaden, eller når noen har slått på «Hold kamera klart»
  function keep() {
    var F = W.FH; if (!F) return false;
    var v = F.ls ? F.ls('keepcam') : null;
    if (v === true || v === false) return v;
    return !!(F.S && F.S.me && F.S.me.role === 'home');
  }
  function live(tr) { return !!tr && tr.readyState !== 'ended'; }
  function tracks(kind) {
    if (!M.stream) return [];
    if (kind === 'audio') return M.stream.getAudioTracks();
    if (kind === 'video') return M.stream.getVideoTracks();
    return M.stream.getTracks();
  }
  function prune() {
    tracks().forEach(function (tr) { if (!live(tr)) M.stream.removeTrack(tr); });
    if (M.stream && !M.stream.getTracks().length) M.stream = null;
  }
  function has(kind) { prune(); return tracks(kind).length > 0; }
  function wants(kind) {
    var k;
    for (k in M.own) if (M.own.hasOwnProperty(k) && M.own[k][kind]) return true;
    return false;
  }
  function emit(ev) { M.subs.forEach(function (fn) { try { fn(ev); } catch (e) {} }); }
  function gum(cons) {
    var md = W.navigator && W.navigator.mediaDevices;
    if (md && md.getUserMedia) return md.getUserMedia(cons);
    var nav = W.navigator || {}, old = nav.getUserMedia || nav.webkitGetUserMedia;
    return new Promise(function (ok, bad) {
      if (!old) { bad(new Error('media')); return; }
      old.call(nav, cons, ok, bad);
    });
  }
  // Slå på spor noen trenger. Ledige spor dempes (modus på) eller stoppes (modus av).
  function apply() {
    var on = keep();
    tracks().forEach(function (tr) {
      if (wants(tr.kind)) tr.enabled = true;
      else if (on) tr.enabled = false;
      else { tr.stop(); M.stream.removeTrack(tr); }
    });
    if (M.stream && !M.stream.getTracks().length) M.stream = null;
  }
  // Den som spør får bare sporene den ba om. Ber den om alt, får den selve den levende strømmen.
  function view(need) {
    var a = need.audio ? tracks('audio').slice(0, 1) : [], v = need.video ? tracks('video').slice(0, 1) : [];
    if (a.length && v.length && tracks().length === 2) return M.stream;
    try { return new W.MediaStream(a.concat(v)); } catch (e) { return M.stream; }
  }
  function merge(s) {
    if (!M.stream) { M.stream = s; return; }
    s.getTracks().forEach(function (tr) { M.stream.addTrack(tr); });
  }
  function vcons(opts) { return opts.video || { facingMode: opts.face || 'user', width: { ideal: 640 }, height: { ideal: 480 } }; }
  // Én forespørsel om gangen, ellers kan to faner i appen spørre samtidig
  function queue(fn) {
    var p = (M.q || Promise.resolve()).then(fn, fn);
    M.q = p.then(function () {}, function () {});
    return p;
  }

  // Hent kamera/mikrofon for «owner» (station, call, vtalk, vshow). need = { audio: true, video: true }.
  // Har fanen alt sporene, brukes de igjen. Mangler én type, hentes bare den og slås sammen.
  function get(owner, need, opts) {
    opts = opts || {};
    return queue(function () {
      var ask = {
        audio: need.audio && !has('audio') ? (opts.audio || true) : false,
        video: need.video && !has('video') ? vcons(opts) : false
      };
      var go = ask.audio || ask.video ? gum(ask).then(function (s) {
        if (ask.video) M.face = (opts.video && opts.video.facingMode) || opts.face || 'user';
        merge(s);
      }) : Promise.resolve();
      return go.then(function () {
        M.own[owner] = { audio: !!need.audio, video: !!need.video };
        apply(); emit({ type: 'ready' });
        return view(need);
      });
    });
  }
  // Ferdig med sporene. Er modusen på, dempes de bare (ingen nytt spørsmål neste gang).
  function drop(owner) {
    if (!M.own[owner]) return;
    delete M.own[owner];
    apply(); emit({ type: 'idle' });
  }
  // Bytt kamera (foran/bak). Det gamle videosporet stoppes, det nye deles med alle som bruker video.
  function flip(owner, face) {
    return queue(function () {
      return gum({ audio: false, video: { facingMode: face } }).then(function (s) {
        var nu = s.getVideoTracks()[0];
        tracks('video').forEach(function (tr) { tr.stop(); M.stream.removeTrack(tr); });
        merge(s); M.face = face;
        M.own[owner] = M.own[owner] || { audio: false, video: true };
        apply(); emit({ type: 'swap', kind: 'video', track: nu });
        return view(M.own[owner]);
      });
    });
  }
  // «Slå av kamera»: stopper alle spor. Neste gang spør Safari igjen.
  function stopAll() {
    tracks().forEach(function (tr) { try { tr.stop(); } catch (e) {} });
    M.stream = null; M.own = {};
    emit({ type: 'stop' });
  }
  // Modus slått av: stopp det ingen bruker. Det som er i bruk stoppes når de er ferdige.
  function setKeep(on) {
    var F = W.FH; if (F && F.ls) F.ls('keepcam', !!on);
    apply(); emit({ type: on ? 'ready' : 'idle' });
  }
  // Kommer fanen tilbake og iOS har avsluttet et spor: hent bare det som mangler, uten å laste siden på nytt
  function heal() {
    if (!M.stream && !wants('audio') && !wants('video')) return Promise.resolve();
    prune();
    var ask = { audio: wants('audio') && !has('audio'), video: wants('video') && !has('video') ? { facingMode: M.face } : false };
    if (!ask.audio && !ask.video) return Promise.resolve();
    return queue(function () {
      return gum(ask).then(function (s) {
        merge(s); apply();
        s.getTracks().forEach(function (tr) { emit({ type: 'swap', kind: tr.kind, track: tr }); });
      });
    }).catch(function () {});
  }
  if (W.document && W.document.addEventListener) {
    W.document.addEventListener('visibilitychange', function () { if (!W.document.hidden) heal(); });
  }

  W.F_MEDIA = {
    get: get, drop: drop, flip: flip, stopAll: stopAll, heal: heal, setKeep: setKeep, keep: keep,
    // Kamera klart: modusen er på og det finnes levende spor i fanen
    ready: function () { return keep() && (has('audio') || has('video')); },
    busy: function () { return wants('audio') || wants('video'); },
    stream: function () { prune(); return M.stream; },
    on: function (fn) { M.subs.push(fn); }
  };
})(window);
