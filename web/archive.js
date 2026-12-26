/* Lydarkiv 2.0 – bølgeform, hastighet, boost, tagger. ES5. */
(function () {
  'use strict';
  var F = window.FH; if (!F) return;
  var S = F.S, t = F.t, esc = F.esc, $ = F.$;
  var TX = {
    no: { title: 'Lydarkiv', sub: 'Søvnsnakk og gullkorn, med bølgeform og tydelig stemme.', all: 'Alle', fav: 'Favoritter', talk: 'Søvnsnakk', cough: 'Hoste', fresh: 'Uspilte', search: 'Søk i notater', boost: 'Forsterk stemme', boostOn: 'Stemmen er forsterket', note: 'Kort notat', save: 'Lagre', empty: 'Ingen klipp i dette filteret.', gold: 'Gullkorn', tagTalk: 'Søvnsnakk', tagCough: 'Hoste', star: 'Favoritt' },
    mk: { title: 'Архива со звук', sub: 'Ноќен говор со бранови и појасен глас.', all: 'Сите', fav: 'Омилени', talk: 'Ноќен говор', cough: 'Кашлање', fresh: 'Неслушнати', search: 'Барај во белешки', boost: 'Засили го гласот', boostOn: 'Гласот е засилен', note: 'Кратка белешка', save: 'Зачувај', empty: 'Нема снимки во овој филтер.', gold: 'Бисер', tagTalk: 'Ноќен говор', tagCough: 'Кашлање', star: 'Омилена' },
    en: { title: 'Sound archive', sub: 'Sleep talk and gems, with a waveform and a clearer voice.', all: 'All', fav: 'Favourites', talk: 'Sleep talk', cough: 'Cough', fresh: 'Unplayed', search: 'Search notes', boost: 'Boost voice', boostOn: 'Voice is boosted', note: 'Short note', save: 'Save', empty: 'No clips in this filter.', gold: 'Gem', tagTalk: 'Sleep talk', tagCough: 'Cough', star: 'Favourite' }
  };
  function tx(k) { var d = TX[S.lang] || TX.en; return d[k] || TX.no[k] || t(k); }
  var A = { clips: [], tab: 'all', q: '', rate: 1, boost: false, play: null, audio: null, ctx: null, peaks: {}, urls: {} };

  function meta(c) {
    var loc = F.ls('cm_' + c.id) || {};
    return {
      favorite: c.favorite != null ? c.favorite : !!loc.favorite,
      tag: c.tag || loc.tag || '',
      note: c.note || loc.note || '',
      heard: !!c.heard
    };
  }
  function hay(c) { var m = meta(c); return ((m.note || '') + ' ' + (c.label || '') + ' ' + (m.tag || '')).toLowerCase(); }
  function filtered() {
    return (A.clips || []).filter(function (c) {
      var m = meta(c);
      if (A.tab === 'fav' && !m.favorite) return false;
      if (A.tab === 'talk' && m.tag !== 'sovnsnakk') return false;
      if (A.tab === 'cough' && m.tag !== 'hoste') return false;
      if (A.tab === 'new' && m.heard) return false;
      if (A.q && hay(c).indexOf(A.q) < 0) return false;
      return true;
    });
  }
  function load() {
    if (!S.family) return;
    var since = new Date(Date.now() - 14 * 86400000).toISOString();
    F.rest('sleep_clips', 'family_id=eq.' + S.family.id + '&at=gt.' + encodeURIComponent(since) + '&select=*&order=at.desc&limit=400').then(function (rows) {
      A.clips = rows || [];
      if (S.tab === 'sleep') F.render();
    }).catch(function () { A.clips = []; if (S.tab === 'sleep') F.render(); });
  }
  function hm(iso) { var d = new Date(iso); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function waveHtml(id) {
    var p = A.peaks[id] || [], i, html = '<div class="wave" data-act="aseek" data-id="' + id + '">';
    if (!p.length) { for (i = 0; i < 32; i++) html += '<i style="height:18%"></i>'; }
    else for (i = 0; i < p.length; i++) html += '<i style="height:' + Math.max(8, Math.round(p[i] * 100)) + '%"></i>';
    return html + '</div>';
  }
  function view() {
    var rows = filtered(), i, c, m;
    var out = '<button class="backhome" data-act="gohome">\u2039 ' + esc(t('backHome')) + '</button>';
    out += '<h1 class="top">' + esc(tx('title')) + '</h1><p class="mute">' + esc(tx('sub')) + '</p>';
    out += '<div class="wrapflex"><button class="chip ' + (A.tab === 'all' ? 'on' : '') + '" data-act="atab" data-t="all">' + esc(tx('all')) + '</button>';
    out += '<button class="chip ' + (A.tab === 'fav' ? 'on' : '') + '" data-act="atab" data-t="fav">' + esc(tx('fav')) + '</button>';
    out += '<button class="chip ' + (A.tab === 'talk' ? 'on' : '') + '" data-act="atab" data-t="talk">' + esc(tx('talk')) + '</button>';
    out += '<button class="chip ' + (A.tab === 'cough' ? 'on' : '') + '" data-act="atab" data-t="cough">' + esc(tx('cough')) + '</button>';
    out += '<button class="chip ' + (A.tab === 'new' ? 'on' : '') + '" data-act="atab" data-t="new">' + esc(tx('fresh')) + '</button></div>';
    out += '<input id="aq" maxlength="60" placeholder="' + esc(tx('search')) + '" value="' + esc(A.q) + '">';
    out += '<div class="wrapflex" style="margin:10px 0"><button class="chip ' + (A.rate === 0.75 ? 'on' : '') + '" data-act="arate" data-r="0.75">0.75×</button>';
    out += '<button class="chip ' + (A.rate === 1 ? 'on' : '') + '" data-act="arate" data-r="1">1×</button>';
    out += '<button class="chip ' + (A.rate === 1.25 ? 'on' : '') + '" data-act="arate" data-r="1.25">1.25×</button>';
    out += '<button class="chip ' + (A.rate === 1.5 ? 'on' : '') + '" data-act="arate" data-r="1.5">1.5×</button>';
    out += '<button class="chip ' + (A.boost ? 'on' : '') + '" data-act="aboost">' + esc(A.boost ? tx('boostOn') : tx('boost')) + '</button></div>';
    if (!rows.length) out += '<div class="card mute">' + esc(tx('empty')) + '</div>';
    for (i = 0; i < rows.length; i++) {
      c = rows[i]; m = meta(c);
      out += '<div class="card clipcard"><div class="row"><button class="clipbtn" data-act="aplay" data-id="' + c.id + '" data-p="' + esc(c.path) + '">' + (A.play === c.id ? '■' : '▶') + '</button>';
      out += '<div class="grow"><b>' + esc(hm(c.at)) + '</b> <span class="mute">' + esc((c.secs || 0) + ' s') + (m.note ? ' · ' + esc(m.note) : '') + '</span></div>';
      out += '<button class="ghost" data-act="afav" data-id="' + c.id + '">' + (m.favorite ? '★' : '☆') + '</button></div>';
      out += waveHtml(c.id);
      out += '<div class="wrapflex"><button class="chip ' + (m.tag === 'gullkorn' ? 'on' : '') + '" data-act="atag" data-id="' + c.id + '" data-g="gullkorn">' + esc(tx('gold')) + '</button>';
      out += '<button class="chip ' + (m.tag === 'sovnsnakk' ? 'on' : '') + '" data-act="atag" data-id="' + c.id + '" data-g="sovnsnakk">' + esc(tx('tagTalk')) + '</button>';
      out += '<button class="chip ' + (m.tag === 'hoste' ? 'on' : '') + '" data-act="atag" data-id="' + c.id + '" data-g="hoste">' + esc(tx('tagCough')) + '</button></div>';
      out += '<div class="row" style="margin-top:8px"><input class="grow" id="note-' + c.id + '" maxlength="120" value="' + esc(m.note) + '" placeholder="' + esc(tx('note')) + '">';
      out += '<button class="chip" data-act="anote" data-id="' + c.id + '">' + esc(tx('save')) + '</button></div></div>';
    }
    return out;
  }
  function urlFor(path) {
    if (A.urls[path]) return Promise.resolve(A.urls[path]);
    return F.api('POST', '/storage/v1/object/sign/chat/' + path.split('/').map(encodeURIComponent).join('/'), { expiresIn: 3600 }).then(function (r) {
      var u = r && (r.signedURL || r.signedUrl); if (!u) throw new Error('nope');
      A.urls[path] = F.URL0 + '/storage/v1' + (u.charAt(0) === '/' ? '' : '/') + u; return A.urls[path];
    });
  }
  function peaksFrom(buf, id) {
    var dv = new DataView(buf), n = 40, peaks = [], i, samples, off = 44, v, b;
    for (i = 0; i < n; i++) peaks.push(0);
    samples = Math.floor((dv.byteLength - off) / 2);
    for (i = 0; i < samples; i++) {
      v = Math.abs(dv.getInt16(off + i * 2, true)) / 32768;
      b = Math.min(n - 1, Math.floor(i / samples * n));
      if (v > peaks[b]) peaks[b] = v;
    }
    A.peaks[id] = peaks;
  }
  function play(id, path) {
    if (A.audio) { try { A.audio.pause(); } catch (e) {} A.audio = null; }
    if (A.play === id) { A.play = null; F.render(); return; }
    urlFor(path).then(function (u) {
      fetch(u).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
        peaksFrom(buf, id);
        var a = new Audio(u); A.audio = a; A.play = id;
        a.playbackRate = A.rate;
        if (A.boost) boostPlay(a, u);
        else { var pr = a.play(); if (pr && pr.catch) pr.catch(function () {}); }
        a.onended = function () { A.play = null; F.render(); };
        markHeard(id); F.render();
      }).catch(function () {
        var a = new Audio(u); A.audio = a; A.play = id; a.playbackRate = A.rate;
        var pr = a.play(); if (pr && pr.catch) pr.catch(function () {});
        markHeard(id); F.render();
      });
    }).catch(function () { F.toast(t('err')); });
  }
  function boostPlay(audio, url) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { var pr = audio.play(); if (pr && pr.catch) pr.catch(function () {}); return; }
    try {
      var ctx = A.ctx || (A.ctx = new AC());
      if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
      fetch(url).then(function (r) { return r.arrayBuffer(); }).then(function (buf) {
        var decode = ctx.decodeAudioData.bind(ctx);
        decode(buf, function (audioBuf) {
          var src = ctx.createBufferSource(); src.buffer = audioBuf; src.playbackRate.value = A.rate;
          var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 180;
          var g = ctx.createGain(); g.gain.value = 2.4;
          src.connect(hp); hp.connect(g); g.connect(ctx.destination); src.start();
          A.audio = { pause: function () { try { src.stop(); } catch (e) {} } };
        }, function () { var pr = audio.play(); if (pr && pr.catch) pr.catch(function () {}); });
      });
    } catch (e) { var pr2 = audio.play(); if (pr2 && pr2.catch) pr2.catch(function () {}); }
  }
  function markHeard(id) {
    A.clips.forEach(function (c) { if (c.id === id) c.heard = true; });
    F.patch('sleep_clips', 'id=eq.' + id, { heard: true }).catch(function () {});
  }
  function saveMeta(id, patch) {
    var loc = F.ls('cm_' + id) || {}, k;
    for (k in patch) if (patch.hasOwnProperty(k)) loc[k] = patch[k];
    F.ls('cm_' + id, loc);
    A.clips.forEach(function (c) { if (c.id === id) { if (patch.favorite != null) c.favorite = patch.favorite; if (patch.tag !== undefined) c.tag = patch.tag; if (patch.note !== undefined) c.note = patch.note; } });
    F.patch('sleep_clips', 'id=eq.' + id, patch).catch(function () {});
    F.render();
  }

  var prev = window.FHX || {};
  window.FHX = prev;
  prev.sleep = view;
  var oldAfter = prev.after;
  prev.after = function (tab) {
    if (oldAfter) oldAfter(tab);
    if (tab === 'sleep') load();
  };
  var oldClick = prev.click;
  prev.click = function (a, el, id, ev) {
    if (oldClick && oldClick(a, el, id, ev) === true) return true;
    if (a === 'atab') { A.tab = el.getAttribute('data-t'); F.render(); return true; }
    if (a === 'arate') { A.rate = parseFloat(el.getAttribute('data-r')) || 1; if (A.audio && A.audio.playbackRate) A.audio.playbackRate = A.rate; F.render(); return true; }
    if (a === 'aboost') { A.boost = !A.boost; F.render(); return true; }
    if (a === 'aplay') { play(id, el.getAttribute('data-p')); return true; }
    if (a === 'afav') { var c = null, i; for (i = 0; i < A.clips.length; i++) if (A.clips[i].id === id) c = A.clips[i]; saveMeta(id, { favorite: !(c && meta(c).favorite) }); return true; }
    if (a === 'atag') { saveMeta(id, { tag: el.getAttribute('data-g') }); return true; }
    if (a === 'anote') { var inp = $('note-' + id); saveMeta(id, { note: inp ? inp.value.slice(0, 120) : '' }); return true; }
    if (a === 'aseek' && A.audio && A.audio.duration) {
      var r = el.getBoundingClientRect(); var x = (ev.clientX || 0) - r.left;
      A.audio.currentTime = Math.max(0, Math.min(1, x / r.width)) * A.audio.duration; return true;
    }
    return false;
  };
  document.addEventListener('input', function (ev) {
    if (ev.target && ev.target.id === 'aq') { A.q = ev.target.value.toLowerCase(); }
  });
  document.addEventListener('keyup', function (ev) {
    if (ev.target && ev.target.id === 'aq' && S.tab === 'sleep') F.render();
  });
})();
