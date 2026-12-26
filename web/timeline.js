/* Familie Hjem – Tesla Sentry søvn- og lydtidslinje (24t) med smart gruppering og klikkbar lydbølge.
   100 % ES5 / Safari 12-sikker (ingen ?., ??, =>, let, const, class, async, replaceAll).
   Eksponeres som window.F_TIMELINE. */
(function (root) {
  'use strict';

  var DAY_MS = 86400000;
  var DEFAULT_GAP_MS = 90 * 60 * 1000;   // 90 min økt-vindu (match ALERT_GAP.cough = 60 min)
  var CLIP_MATCH_MS = 5 * 60 * 1000;     // ±5 min kobling mellom varsel og lydklipp

  var TX = {
    no: {
      barTitle: '24-timers tidslinje',
      now: 'Nå',
      calmAll: 'Rolig siste døgn',
      calmLast: 'Rolig siste ',
      activeNow: 'Aktivitet nå',
      unitH: 't',
      unitM: 'm',
      tonight: 'i kveld',
      last24: 'siste døgn',
      lastLabel: 'Siste',
      cough1: '1 hosteanfall',
      coughN: 'hosteanfall',
      cry1: '1 gråt/lyd',
      cryN: 'gråt/lyder',
      bark1: '1 bjeff',
      barkN: 'bjeff',
      motion1: '1 bevegelse',
      motionN: 'bevegelser',
      clip1: '1 opptak',
      clipN: 'opptak',
      a_cough: 'Hoster mye',
      a_cry: 'Gråt eller høy lyd',
      a_sound: 'Høy lyd',
      a_bark: 'Bjeffing/høy lyd',
      a_motion: 'Bevegelse',
      a_clip: 'Lydopptak',
      legCalm: 'Rolig søvn',
      legCough: 'Hoste',
      legCry: 'Gråt / lyd',
      legOther: 'Annet',
      tapHint: 'Trykk på en markør eller økt for detaljer',
      event1: 'hendelse',
      eventN: 'hendelser',
      showMore: 'Vis økt',
      hideMore: 'Skjul',
      unknownRoom: 'Kamera',
      play: 'Spill av',
      pause: 'Pause',
      loading: 'Laster lyd …',
      clipFail: 'Fikk ikke spilt av klippet. Prøv igjen.',
      newClip: 'ny',
      heard: 'hørt',
      noAlerts: 'Ingen varsler siste døgn – helt rolig'
    },
    mk: {
      barTitle: '24-часовна линија',
      now: 'Сега',
      calmAll: 'Мирно последниве 24ч',
      calmLast: 'Мирно последниве ',
      activeNow: 'Активност сега',
      unitH: 'ч',
      unitM: 'м',
      tonight: 'вечерва',
      last24: '24ч',
      lastLabel: 'Последно',
      cough1: '1 напад на кашлица',
      coughN: 'напади на кашлица',
      cry1: '1 плач/звук',
      cryN: 'плач/звуци',
      bark1: '1 лаење',
      barkN: 'лаења',
      motion1: '1 движење',
      motionN: 'движења',
      clip1: '1 снимка',
      clipN: 'снимки',
      a_cough: 'Кашла многу',
      a_cry: 'Плач или силен звук',
      a_sound: 'Силен звук',
      a_bark: 'Лаење/силен звук',
      a_motion: 'Движење',
      a_clip: 'Аудио снимка',
      legCalm: 'Мирен сон',
      legCough: 'Кашлица',
      legCry: 'Плач / звук',
      legOther: 'Друго',
      tapHint: 'Допри маркер или група за детали',
      event1: 'настан',
      eventN: 'настани',
      showMore: 'Прикажи',
      hideMore: 'Сокриј',
      unknownRoom: 'Камера',
      play: 'Пушти',
      pause: 'Пауза',
      loading: 'Се вчитува …',
      clipFail: 'Снимката не може да се пушти.',
      newClip: 'ново',
      heard: 'слушнато',
      noAlerts: 'Нема известувања денес – сè е мирно'
    },
    en: {
      barTitle: '24-hour timeline',
      now: 'Now',
      calmAll: 'Calm last 24h',
      calmLast: 'Calm last ',
      activeNow: 'Activity just now',
      unitH: 'h',
      unitM: 'm',
      tonight: 'tonight',
      last24: 'last 24h',
      lastLabel: 'Latest',
      cough1: '1 cough bout',
      coughN: 'cough bouts',
      cry1: '1 cry/sound',
      cryN: 'cries/sounds',
      bark1: '1 bark',
      barkN: 'barks',
      motion1: '1 motion',
      motionN: 'motions',
      clip1: '1 clip',
      clipN: 'clips',
      a_cough: 'Coughing a lot',
      a_cry: 'Crying or loud sound',
      a_sound: 'Loud sound',
      a_bark: 'Barking/loud sound',
      a_motion: 'Movement',
      a_clip: 'Audio clip',
      legCalm: 'Calm sleep',
      legCough: 'Cough',
      legCry: 'Cry / sound',
      legOther: 'Other',
      tapHint: 'Tap a marker or session for details',
      event1: 'event',
      eventN: 'events',
      showMore: 'Expand',
      hideMore: 'Hide',
      unknownRoom: 'Camera',
      play: 'Play',
      pause: 'Pause',
      loading: 'Loading audio …',
      clipFail: 'Could not play the clip. Try again.',
      newClip: 'new',
      heard: 'heard',
      noAlerts: 'No alerts in the last 24h – all calm'
    }
  };

  var ST = {
    expanded: {},
    selectedMarker: null,
    lastArgs: null,
    urls: {},
    audio: null,
    playingId: null,
    loadingId: null,
    paused: false,
    progress: {},   // clipId -> 0..1
    dur: {},        // clipId -> secs
    cur: {},        // clipId -> secs
    timer: null,
    clipMap: {}     // clipId -> { id, path, url, secs, peak, heard, ref }
  };

  function getLang(lang) {
    if (lang && TX[lang]) return lang;
    var F = root.FH;
    if (F && F.S && F.S.lang && TX[F.S.lang]) return F.S.lang;
    return 'no';
  }

  function tx(key, lang) {
    var l = getLang(lang);
    var d = TX[l] || TX.en;
    return d[key] || TX.no[key] || key;
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function hhmm(ms) {
    var d = new Date(ms);
    return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function fmtSec(sec) {
    var s = Math.max(0, Math.round(sec || 0));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + pad2(r);
  }

  function toMs(val) {
    if (typeof val === 'number' && isFinite(val)) return val;
    if (!val) return NaN;
    var t = Date.parse(val);
    return isFinite(t) ? t : NaN;
  }

  function kindCategory(kind) {
    if (kind === 'cough') return 'cough';
    if (kind === 'cry' || kind === 'sound') return 'cry';
    return 'other';
  }

  function kindIcon(kind) {
    if (kind === 'cough') return '💨';
    if (kind === 'cry') return '🌙';
    if (kind === 'sound') return '🔊';
    if (kind === 'bark') return '🐶';
    if (kind === 'motion') return '🐾';
    if (kind === 'clip') return '🎙️';
    return '🔔';
  }

  function kindLabel(kind, lang) {
    return tx('a_' + (kind || 'sound'), lang);
  }

  function cleanRoom(label) {
    var s = String(label || '').replace(/^\s+|\s+$/g, '');
    return s;
  }

  // Deterministiske, musikalske bølgeform-søyler (0.16..1.0) per klipp
  function waveBars(seedStr, peak, count) {
    var n = count || 28;
    var s = String(seedStr || 'clip');
    var h = 2166136261, i;
    for (i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    var p = typeof peak === 'number' && isFinite(peak) ? Math.max(25, Math.min(100, peak)) / 100 : 0.72;
    var out = [];
    for (i = 0; i < n; i++) {
      h = (h * 1664525 + 1013904223) >>> 0;
      var rnd = (h & 1023) / 1023;
      // Naturlig lydkonvolutt: roligere i kantene, tydelige topper i midten
      var env = 0.45 + 0.55 * Math.sin(((i + 0.5) / n) * Math.PI);
      var burst = (i % 5 === 2 || i % 7 === 4) ? 0.24 : 0;
      var v = (0.18 + (rnd * 0.62 + burst) * env) * (0.55 + 0.45 * p);
      if (v < 0.16) v = 0.16;
      if (v > 1) v = 1;
      out.push(Math.round(v * 100) / 100);
    }
    return out;
  }

  // Normaliser varsler og lydklipp fra siste 24 timer, og koble nære klipp til varsler
  function normalizeEvents(alerts, clips, nowMs) {
    var now = typeof nowMs === 'number' && isFinite(nowMs) ? nowMs : Date.now();
    var cutoff = now - DAY_MS;
    var maxTs = now + 60000;
    var rawAlerts = alerts || [];
    var rawClips = clips || [];
    var usedClips = {};
    var clipList = [];
    var i, j, c, ts, a, ev;

    for (i = 0; i < rawClips.length; i++) {
      c = rawClips[i];
      if (!c) continue;
      ts = toMs(c.at || c.created_at);
      if (!isFinite(ts) || ts < cutoff || ts > maxTs) continue;
      clipList.push({
        id: String(c.id || ('clip_' + i + '_' + ts)),
        path: c.path || '',
        url: c.url || c.audio_url || '',
        secs: c.secs || 12,
        peak: c.peak || 60,
        heard: !!c.heard,
        label: cleanRoom(c.label),
        tag: c.tag || '',
        ts: ts,
        iso: c.at || c.created_at || new Date(ts).toISOString(),
        raw: c
      });
    }

    var events = [];
    for (i = 0; i < rawAlerts.length; i++) {
      a = rawAlerts[i];
      if (!a) continue;
      ts = toMs(a.created_at || a.at);
      if (!isFinite(ts) || ts < cutoff || ts > maxTs) continue;
      var room = cleanRoom(a.label);
      var matched = null;

      // Direkte vedlagt klipp på varselet
      if (a.clip && (a.clip.path || a.clip.url || a.clip.audio_url)) {
        matched = {
          id: String(a.clip.id || ('ac_' + (a.id || i))),
          path: a.clip.path || '',
          url: a.clip.url || a.clip.audio_url || '',
          secs: a.clip.secs || a.secs || 12,
          peak: a.clip.peak || a.peak || 65,
          heard: !!a.clip.heard,
          label: room,
          ts: ts,
          raw: a.clip
        };
      } else if (a.path || a.audio_url) {
        matched = {
          id: String(a.clip_id || a.id || ('ap_' + i)),
          path: a.path || '',
          url: a.audio_url || '',
          secs: a.secs || 12,
          peak: a.peak || 65,
          heard: !!a.heard,
          label: room,
          ts: ts,
          raw: a
        };
      } else {
        // Finn nærmeste ubrukte lydklipp innen ±5 min (helst samme rom)
        var bestIdx = -1, bestDiff = CLIP_MATCH_MS + 1;
        for (j = 0; j < clipList.length; j++) {
          if (usedClips[j]) continue;
          var cl = clipList[j];
          var diff = Math.abs(cl.ts - ts);
          if (diff > CLIP_MATCH_MS) continue;
          if (room && cl.label && room.toLowerCase() !== cl.label.toLowerCase()) continue;
          if (diff < bestDiff) { bestDiff = diff; bestIdx = j; }
        }
        if (bestIdx >= 0) {
          usedClips[bestIdx] = true;
          matched = clipList[bestIdx];
        }
      }

      var k = a.kind || 'sound';
      ev = {
        id: String(a.id || ('al_' + i + '_' + ts)),
        kind: k,
        category: kindCategory(k),
        label: room,
        ts: ts,
        iso: a.created_at || a.at || new Date(ts).toISOString(),
        clip: matched,
        source: 'alert'
      };
      events.push(ev);
    }

    // Ta også med frittstående lydklipp siste døgn som ikke traff et varsel
    for (j = 0; j < clipList.length; j++) {
      if (usedClips[j]) continue;
      c = clipList[j];
      var ck = c.tag === 'hoste' ? 'cough' : (c.peak >= 65 ? 'sound' : 'clip');
      events.push({
        id: 'evclip_' + c.id,
        kind: ck,
        category: kindCategory(ck),
        label: c.label,
        ts: c.ts,
        iso: c.iso,
        clip: c,
        source: 'clip'
      });
    }

    events.sort(function (x, y) { return y.ts - x.ts; });
    return events;
  }

  // Finn rolige søvnstrekk fra sleep_log siste 24 timer (peak <= 28, ingen hoste)
  function buildCalmBands(sleepLog, nowMs) {
    var now = typeof nowMs === 'number' && isFinite(nowMs) ? nowMs : Date.now();
    var start = now - DAY_MS;
    var rows = [];
    var i, r, ts;

    if (!sleepLog || !sleepLog.length) return [];
    for (i = 0; i < sleepLog.length; i++) {
      r = sleepLog[i];
      if (!r) continue;
      ts = toMs(r.at);
      if (!isFinite(ts) || ts < start || ts > now + 60000) continue;
      rows.push({ ts: ts, peak: r.peak || 0, coughs: r.coughs || 0 });
    }
    if (!rows.length) return [];
    rows.sort(function (a, b) { return a.ts - b.ts; });

    var bands = [];
    var cur = null;
    for (i = 0; i < rows.length; i++) {
      r = rows[i];
      var isCalm = r.peak <= 28 && r.coughs === 0;
      if (isCalm) {
        if (cur && (r.ts - cur.endTs) <= 6 * 60000) {
          cur.endTs = r.ts;
        } else {
          if (cur) bands.push(cur);
          cur = { startTs: r.ts, endTs: r.ts + 60000 };
        }
      } else if (cur) {
        bands.push(cur);
        cur = null;
      }
    }
    if (cur) bands.push(cur);

    var out = [];
    for (i = 0; i < bands.length; i++) {
      var b = bands[i];
      var sPct = Math.max(0, Math.min(100, ((b.startTs - start) / DAY_MS) * 100));
      var ePct = Math.max(sPct, Math.min(100, ((b.endTs - start) / DAY_MS) * 100));
      var wPct = Math.max(0.8, ePct - sPct);
      out.push({
        startTs: b.startTs,
        endTs: b.endTs,
        startPct: Math.round(sPct * 100) / 100,
        widthPct: Math.round(wPct * 100) / 100
      });
    }
    return out;
  }

  // Smart økt-gruppering: samler gjentatte hendelser per rom og tidsøkt
  function groupEvents(events, opts) {
    var o = opts || {};
    var gapMs = typeof o.gapMs === 'number' && o.gapMs > 0 ? o.gapMs : DEFAULT_GAP_MS;
    var list = (events || []).slice().sort(function (a, b) { return b.ts - a.ts; });
    var groups = [];
    var i, j, ev, g;

    for (i = 0; i < list.length; i++) {
      ev = list[i];
      var roomKey = (ev.label || '').toLowerCase();
      var placed = false;

      // Se etter en åpen økt for samme rom innen økt-vinduet
      for (j = 0; j < groups.length; j++) {
        g = groups[j];
        if (g.roomKey !== roomKey) continue;
        // Siden list er sortert nyeste først, er ev.ts <= g.startTs
        if ((g.startTs - ev.ts) <= gapMs) {
          g.events.push(ev);
          g.startTs = Math.min(g.startTs, ev.ts);
          g.endTs = Math.max(g.endTs, ev.ts);
          g.count++;
          g.counts[ev.kind] = (g.counts[ev.kind] || 0) + 1;
          if (ev.clip) g.clips.push(ev);
          placed = true;
          break;
        }
      }

      if (!placed) {
        var counts = {};
        counts[ev.kind] = 1;
        groups.push({
          id: 'g_' + (roomKey.replace(/[^a-z0-9]/g, '') || 'cam') + '_' + ev.ts + '_' + i,
          roomKey: roomKey,
          label: ev.label || '',
          kind: ev.kind,
          category: ev.category,
          startTs: ev.ts,
          endTs: ev.ts,
          count: 1,
          counts: counts,
          events: [ev],
          clips: ev.clip ? [ev] : [],
          primaryClip: null
        });
      }
    }

    // Velg dominerende type og primærklipp for hver gruppe
    var prio = { cough: 5, cry: 4, sound: 3, bark: 2, motion: 1, clip: 0 };
    for (i = 0; i < groups.length; i++) {
      g = groups[i];
      var bestK = g.kind, bestCount = -1, bestP = -1;
      var keys = Object.keys(g.counts);
      for (j = 0; j < keys.length; j++) {
        var k = keys[j], cnt = g.counts[k], p = prio[k] != null ? prio[k] : 0;
        if (cnt > bestCount || (cnt === bestCount && p > bestP)) {
          bestK = k; bestCount = cnt; bestP = p;
        }
      }
      g.kind = bestK;
      g.category = kindCategory(bestK);
      // Primærklipp: nyeste klipp i økten (eller høyeste peak hvis uspillte)
      if (g.clips.length) g.primaryClip = g.clips[0];
    }

    groups.sort(function (a, b) { return b.endTs - a.endTs; });
    return groups;
  }

  // Kort, tydelig ADHD-vennlig oppsummering ("svaret først")
  function summarize(events, groups, nowMs, lang) {
    var now = typeof nowMs === 'number' && isFinite(nowMs) ? nowMs : Date.now();
    var l = getLang(lang);
    var list = (events || []).slice().sort(function (a, b) { return b.ts - a.ts; });

    if (!list.length) {
      return {
        text: tx('calmAll', l),
        status: 'calm',
        quietMins: 24 * 60,
        coughCount: 0,
        cryCount: 0,
        totalCount: 0,
        latest: null
      };
    }

    var latest = list[0];
    var quietMs = Math.max(0, now - latest.ts);
    var quietMins = Math.floor(quietMs / 60000);
    var status = quietMins < 15 ? 'alert' : (quietMins < 60 ? 'recent' : 'calm');

    var coughs = 0, cries = 0, barks = 0, motions = 0, clips = 0, eveningCount = 0;
    var i, ev, hr;
    for (i = 0; i < list.length; i++) {
      ev = list[i];
      if (ev.kind === 'cough') coughs++;
      else if (ev.kind === 'cry' || ev.kind === 'sound') cries++;
      else if (ev.kind === 'bark') barks++;
      else if (ev.kind === 'motion') motions++;
      else if (ev.kind === 'clip') clips++;
      hr = new Date(ev.ts).getHours();
      if (hr >= 18 || hr < 6) eveningCount++;
    }

    var parts = [];
    // Del 1: Nå-status / rolig tid
    if (quietMins < 15) {
      parts.push(tx('activeNow', l));
    } else if (quietMins < 60) {
      parts.push(tx('calmLast', l) + quietMins + tx('unitM', l));
    } else {
      var hrs = Math.round(quietMins / 60);
      parts.push(tx('calmLast', l) + hrs + tx('unitH', l));
    }

    // Del 2: Viktigste funn-teller
    var period = eveningCount >= Math.ceil(list.length / 2) ? tx('tonight', l) : tx('last24', l);
    if (coughs > 0) {
      parts.push((coughs === 1 ? tx('cough1', l) : coughs + ' ' + tx('coughN', l)) + ' ' + period);
    } else if (cries > 0) {
      parts.push((cries === 1 ? tx('cry1', l) : cries + ' ' + tx('cryN', l)) + ' ' + period);
    } else if (barks > 0) {
      parts.push((barks === 1 ? tx('bark1', l) : barks + ' ' + tx('barkN', l)) + ' ' + period);
    } else if (motions > 0) {
      parts.push((motions === 1 ? tx('motion1', l) : motions + ' ' + tx('motionN', l)) + ' ' + period);
    } else if (clips > 0) {
      parts.push((clips === 1 ? tx('clip1', l) : clips + ' ' + tx('clipN', l)) + ' ' + period);
    }

    // Del 3: Siste hendelse (rom + klokkeslett)
    var roomStr = latest.label ? latest.label + ' ' : '';
    parts.push(tx('lastLabel', l) + ': ' + roomStr + hhmm(latest.ts));

    return {
      text: parts.join(' · '),
      status: status,
      quietMins: quietMins,
      coughCount: coughs,
      cryCount: cries,
      totalCount: list.length,
      latest: latest
    };
  }

  // 24-timers tidslinje-geometri (rolige bånd, markører og tidsakse)
  function buildBar(events, groups, sleepLog, nowMs, lang) {
    var now = typeof nowMs === 'number' && isFinite(nowMs) ? nowMs : Date.now();
    var start = now - DAY_MS;
    var l = getLang(lang);
    var groupByEvent = {};
    var i, j, g, ev;

    for (i = 0; i < (groups || []).length; i++) {
      g = groups[i];
      for (j = 0; j < g.events.length; j++) {
        groupByEvent[g.events[j].id] = g.id;
      }
    }

    var markers = [];
    var list = (events || []).slice().sort(function (a, b) { return a.ts - b.ts; });
    for (i = 0; i < list.length; i++) {
      ev = list[i];
      var pct = Math.max(1.5, Math.min(98.5, ((ev.ts - start) / DAY_MS) * 100));
      markers.push({
        id: ev.id,
        groupId: groupByEvent[ev.id] || '',
        posPct: Math.round(pct * 100) / 100,
        kind: ev.kind,
        category: ev.category,
        label: ev.label || tx('unknownRoom', l),
        hhmm: hhmm(ev.ts),
        hasClip: !!ev.clip,
        ts: ev.ts
      });
    }

    var ticks = [
      hhmm(start),
      hhmm(start + 6 * 3600000),
      hhmm(start + 12 * 3600000),
      hhmm(start + 18 * 3600000),
      tx('now', l)
    ];

    return {
      calmBands: buildCalmBands(sleepLog, now),
      markers: markers,
      ticks: ticks
    };
  }

  // Rendrer stilisert SVG-lydbølge med Play/Pause og fremdriftsmarkør (100 % Safari 12-sikker)
  function renderWaveCard(clip, lang, compact) {
    if (!clip) return '';
    var l = getLang(lang);
    var cid = String(clip.id);
    ST.clipMap[cid] = clip;

    var isPlay = ST.playingId === cid && !ST.paused;
    var isLoad = ST.loadingId === cid;
    var prog = ST.progress[cid] || 0;
    var totalS = ST.dur[cid] || clip.secs || 12;
    var curS = ST.cur[cid] || 0;
    var bars = waveBars(cid + '|' + (clip.path || ''), clip.peak, compact ? 22 : 28);
    var n = bars.length;
    var bw = 3.2, step = 5, vbW = n * step, vbH = 30;
    var rects = [];
    var i, bh, y, x, cls;

    for (i = 0; i < n; i++) {
      bh = Math.max(4, Math.round(bars[i] * (vbH - 4)));
      y = Math.round((vbH - bh) / 2);
      x = Math.round(i * step * 10) / 10;
      cls = (i / n) < prog ? 'tl-bar on' : 'tl-bar';
      rects.push('<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + bw + '" height="' + bh + '" rx="1.6" ry="1.6"></rect>');
    }
    var headX = Math.round(Math.max(0, Math.min(vbW - 1.5, prog * vbW)) * 10) / 10;
    var timeTxt = isLoad ? tx('loading', l) : ((isPlay || curS > 0) ? (fmtSec(curS) + ' / ' + fmtSec(totalS)) : (Math.round(totalS) + ' s'));
    var btnLbl = isLoad ? '…' : (isPlay ? '❚❚' : '▶');
    var aria = isPlay ? tx('pause', l) : tx('play', l);

    var out = '<div class="tl-clip' + (compact ? ' compact' : '') + (isPlay ? ' playing' : '') + '" data-tlclip="' + esc(cid) + '">';
    out += '<button type="button" class="tl-playbtn' + (isPlay ? ' on' : '') + '" data-act="tlplay" data-id="' + esc(cid) + '" aria-label="' + esc(aria) + '">' + btnLbl + '</button>';
    out += '<div class="tl-wavewrap" data-act="tlwave" data-id="' + esc(cid) + '">';
    out += '<svg class="tl-wavesvg" viewBox="0 0 ' + vbW + ' ' + vbH + '" preserveAspectRatio="none" aria-hidden="true">' +
      rects.join('') +
      '<rect class="tl-head' + ((isPlay || prog > 0) ? ' on' : '') + '" x="' + headX + '" y="1" width="1.8" height="' + (vbH - 2) + '" rx="0.9"></rect>' +
      '</svg>';
    out += '<div class="tl-wavemeta"><span class="tl-wtime">' + esc(timeTxt) + '</span>' +
      (clip.heard ? '<span class="tl-wbadge heard">' + esc(tx('heard', l)) + '</span>' : '<span class="tl-wbadge fresh">' + esc(tx('newClip', l)) + '</span>') +
      '</div></div></div>';
    return out;
  }

  function render(alerts, clips, sleepLog, opts) {
    var o = opts || {};
    var now = typeof o.now === 'number' && isFinite(o.now) ? o.now : Date.now();
    var l = getLang(o.lang);
    ST.lastArgs = { alerts: alerts || [], clips: clips || [], sleepLog: sleepLog || [], opts: o };

    var events = normalizeEvents(alerts, clips, now);
    var groups = groupEvents(events, o);
    var sum = summarize(events, groups, now, l);
    var bar = buildBar(events, groups, sleepLog, now, l);

    var out = '<div class="tl-sentry">';

    // 1. ADHD-vennlig topp-oppsummering ("svaret først")
    out += '<div class="tl-summary tl-st-' + sum.status + '">' +
      '<span class="tl-dot ' + sum.status + '"></span>' +
      '<div class="tl-sumtxt">' + esc(sum.text) + '</div>' +
      '</div>';

    // 2. Tesla Sentry 24-timers tidslinje-bar
    out += '<div class="tl-barcard">';
    out += '<div class="tl-barhead"><span class="tl-bartitle">' + esc(tx('barTitle', l)) + '</span>' +
      '<div class="tl-legend">' +
      '<span class="tl-leg"><i class="tl-sw calm"></i>' + esc(tx('legCalm', l)) + '</span>' +
      '<span class="tl-leg"><i class="tl-sw cough"></i>' + esc(tx('legCough', l)) + '</span>' +
      '<span class="tl-leg"><i class="tl-sw cry"></i>' + esc(tx('legCry', l)) + '</span>' +
      '</div></div>';

    out += '<div class="tl-track">';
    var i, b, mk;
    for (i = 0; i < bar.calmBands.length; i++) {
      b = bar.calmBands[i];
      out += '<span class="tl-calm" style="left:' + b.startPct + '%;width:' + b.widthPct + '%"></span>';
    }
    var selMk = null;
    for (i = 0; i < bar.markers.length; i++) {
      mk = bar.markers[i];
      var isSel = ST.selectedMarker === mk.id;
      if (isSel) selMk = mk;
      out += '<button type="button" class="tl-mk tl-cat-' + mk.category + (mk.hasClip ? ' hasclip' : '') + (isSel ? ' sel' : '') + '" ' +
        'style="left:' + mk.posPct + '%" data-act="tlmark" data-id="' + esc(mk.id) + '" data-g="' + esc(mk.groupId) + '" ' +
        'title="' + esc(mk.hhmm + ' · ' + mk.label + ' · ' + kindLabel(mk.kind, l)) + '"></button>';
    }
    out += '<span class="tl-nowpin"></span></div>';

    out += '<div class="tl-axis">' + bar.ticks.map(function (tk) { return '<span>' + esc(tk) + '</span>'; }).join('') + '</div>';
    if (selMk) {
      out += '<div class="tl-callout">' + kindIcon(selMk.kind) + ' <b>' + esc(selMk.hhmm) + '</b> · ' +
        esc(selMk.label) + ' · ' + esc(kindLabel(selMk.kind, l)) + '</div>';
    } else if (bar.markers.length) {
      out += '<div class="tl-hint">' + esc(tx('tapHint', l)) + '</div>';
    }
    out += '</div>';

    // 3. Smart grupperte økt-kort
    if (!groups.length) {
      out += '<div class="tl-empty">' + esc(tx('noAlerts', l)) + '</div>';
    } else {
      out += '<div class="tl-groups">';
      for (i = 0; i < groups.length; i++) {
        var g = groups[i];
        var isOpen = !!ST.expanded[g.id];
        var multi = g.count > 1;
        var roomTitle = g.label || tx('unknownRoom', l);
        var spanTxt = multi ? (hhmm(g.startTs) + '–' + hhmm(g.endTs)) : hhmm(g.endTs);
        var countWord = g.count === 1 ? ('1 ' + tx('event1', l)) : (g.count + ' ' + tx('eventN', l));
        var isHit = selMk && selMk.groupId === g.id;

        out += '<div class="tl-group tl-cat-' + g.category + (isOpen ? ' open' : '') + (isHit ? ' hit' : '') + '">';
        out += '<button type="button" class="tl-ghead" data-act="tlgrp" data-id="' + esc(g.id) + '">';
        out += '<span class="tl-gico tl-cat-' + g.category + '">' + kindIcon(g.kind) + '</span>';
        out += '<div class="tl-gmain"><div class="tl-gtop"><b>' + esc(kindLabel(g.kind, l)) + '</b>' +
          (multi ? '<span class="tl-gcnt">×' + g.count + '</span>' : '') +
          (g.clips.length ? '<span class="tl-gmic">🎙️' + (g.clips.length > 1 ? ' ' + g.clips.length : '') + '</span>' : '') +
          '</div><div class="tl-gsub">' + esc(roomTitle) + ' · ' + esc(spanTxt) + (multi ? ' · ' + esc(countWord) : '') + '</div></div>';
        if (multi) {
          out += '<span class="tl-chev">' + (isOpen ? '▴' : '▾') + '</span>';
        }
        out += '</button>';

        // Primær lydbølge rett i kortet (når økten ikke er foldet ut, eller når økten bare har 1 hendelse)
        if (g.primaryClip && (!isOpen || !multi)) {
          out += renderWaveCard(g.primaryClip.clip, l, false);
        }

        // Fold-ut med alle enkelthendelsene i økten
        if (multi && isOpen) {
          out += '<div class="tl-gbody">';
          for (var j = 0; j < g.events.length; j++) {
            var ev = g.events[j];
            out += '<div class="tl-subrow' + (ST.selectedMarker === ev.id ? ' sel' : '') + '">' +
              '<div class="tl-subtop"><span class="tl-subdot tl-cat-' + ev.category + '"></span>' +
              '<b>' + esc(hhmm(ev.ts)) + '</b> <span class="tl-subkind">' + esc(kindLabel(ev.kind, l)) + '</span>' +
              (ev.label ? '<span class="tl-subroom"> · ' + esc(ev.label) + '</span>' : '') +
              '</div>' +
              (ev.clip ? renderWaveCard(ev.clip, l, true) : '') +
              '</div>';
          }
          out += '</div>';
        }
        out += '</div>';
      }
      out += '</div>';
    }

    out += '</div>';
    return out;
  }

  function redraw() {
    if (typeof document === 'undefined') return;
    var box = document.getElementById('alertlist');
    if (box && ST.lastArgs) {
      box.innerHTML = render(ST.lastArgs.alerts, ST.lastArgs.clips, ST.lastArgs.sleepLog, ST.lastArgs.opts);
    }
  }

  // Oppdater lydbølge-fremdrift in-place uten å tegne hele lista på nytt
  function syncWaveDom(cid) {
    if (typeof document === 'undefined' || !cid) return;
    var cards = document.querySelectorAll('[data-tlclip="' + cid + '"]');
    var prog = ST.progress[cid] || 0;
    var isPlay = ST.playingId === cid && !ST.paused;
    var isLoad = ST.loadingId === cid;
    var totalS = ST.dur[cid] || (ST.clipMap[cid] && ST.clipMap[cid].secs) || 12;
    var curS = ST.cur[cid] || 0;
    var l = getLang();
    var timeTxt = isLoad ? tx('loading', l) : ((isPlay || curS > 0) ? (fmtSec(curS) + ' / ' + fmtSec(totalS)) : (Math.round(totalS) + ' s'));

    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      card.className = card.className.replace(/ ?\bplaying\b/g, '') + (isPlay ? ' playing' : '');
      var btn = card.querySelector('.tl-playbtn');
      if (btn) {
        btn.className = 'tl-playbtn' + (isPlay ? ' on' : '');
        btn.textContent = isLoad ? '…' : (isPlay ? '❚❚' : '▶');
      }
      var wt = card.querySelector('.tl-wtime');
      if (wt) wt.textContent = timeTxt;

      var bars = card.querySelectorAll('.tl-bar');
      var n = bars.length;
      for (var b = 0; b < n; b++) {
        bars[b].setAttribute('class', (b / n) < prog ? 'tl-bar on' : 'tl-bar');
      }
      var head = card.querySelector('.tl-head');
      if (head && n) {
        var vbW = n * 5;
        var hx = Math.round(Math.max(0, Math.min(vbW - 1.5, prog * vbW)) * 10) / 10;
        head.setAttribute('x', String(hx));
        head.setAttribute('class', (isPlay || prog > 0) ? 'tl-head on' : 'tl-head');
      }
    }
  }

  function stopAudio() {
    clearInterval(ST.timer);
    ST.timer = null;
    var prev = ST.playingId;
    if (ST.audio) {
      try { ST.audio.pause(); } catch (e) {}
      ST.audio = null;
    }
    ST.playingId = null;
    ST.loadingId = null;
    ST.paused = false;
    if (prev) syncWaveDom(prev);
  }

  function resolveClipUrl(clip) {
    if (clip.url) return Promise.resolve(clip.url);
    if (!clip.path) return Promise.reject(new Error('no-path'));
    if (ST.urls[clip.path]) return Promise.resolve(ST.urls[clip.path]);
    var F = root.FH;
    if (!F || !F.api) return Promise.reject(new Error('no-api'));
    var encoded = clip.path.split('/').map(encodeURIComponent).join('/');
    return F.api('POST', '/storage/v1/object/sign/chat/' + encoded, { expiresIn: 3600 }).then(function (r) {
      var u = r && (r.signedURL || r.signedUrl);
      if (!u) throw new Error('no-url');
      ST.urls[clip.path] = F.URL0 + '/storage/v1' + (u.charAt(0) === '/' ? '' : '/') + u;
      return ST.urls[clip.path];
    });
  }

  function markClipHeard(clip) {
    if (!clip || clip.heard) return;
    clip.heard = true;
    if (clip.raw) clip.raw.heard = true;
    var F = root.FH;
    if (F && F.patch && clip.id && clip.raw && clip.raw.path) {
      F.patch('sleep_clips', 'id=eq.' + clip.id, { heard: true }).catch(function () {});
    }
    if (typeof document !== 'undefined') {
      var cards = document.querySelectorAll('[data-tlclip="' + clip.id + '"]');
      for (var i = 0; i < cards.length; i++) {
        var badge = cards[i].querySelector('.tl-wbadge');
        if (badge) {
          badge.className = 'tl-wbadge heard';
          badge.textContent = tx('heard');
        }
      }
    }
  }

  function playToggle(cid, seekRatio) {
    var clip = ST.clipMap[cid];
    if (!clip) return;

    // Samme klipp allerede lastet?
    if (ST.playingId === cid && ST.audio) {
      if (typeof seekRatio === 'number' && isFinite(seekRatio)) {
        var d0 = ST.audio.duration || ST.dur[cid] || clip.secs || 12;
        if (d0 > 0) {
          try { ST.audio.currentTime = Math.max(0, Math.min(d0 - 0.05, seekRatio * d0)); } catch (e) {}
          ST.cur[cid] = ST.audio.currentTime || 0;
          ST.progress[cid] = d0 ? (ST.cur[cid] / d0) : 0;
        }
        if (ST.paused) {
          ST.paused = false;
          var p0 = ST.audio.play();
          if (p0 && p0.catch) p0.catch(function () {});
        }
        syncWaveDom(cid);
        return;
      }
      if (ST.paused) {
        ST.paused = false;
        var p1 = ST.audio.play();
        if (p1 && p1.catch) p1.catch(function () {});
      } else {
        ST.paused = true;
        try { ST.audio.pause(); } catch (e) {}
      }
      syncWaveDom(cid);
      return;
    }

    stopAudio();
    ST.loadingId = cid;
    syncWaveDom(cid);

    resolveClipUrl(clip).then(function (u) {
      if (ST.loadingId !== cid) return;
      ST.loadingId = null;
      var a = new Audio(u);
      ST.audio = a;
      ST.playingId = cid;
      ST.paused = false;
      ST.dur[cid] = clip.secs || 12;

      function updateProgress() {
        if (ST.audio !== a) return;
        var dur = (a.duration && isFinite(a.duration)) ? a.duration : (ST.dur[cid] || clip.secs || 12);
        ST.dur[cid] = dur;
        ST.cur[cid] = a.currentTime || 0;
        ST.progress[cid] = dur > 0 ? Math.max(0, Math.min(1, ST.cur[cid] / dur)) : 0;
        syncWaveDom(cid);
      }

      function onPlaying() {
        if (ST.audio !== a) return;
        markClipHeard(clip);
        if (typeof seekRatio === 'number' && isFinite(seekRatio) && seekRatio > 0) {
          var dur = (a.duration && isFinite(a.duration)) ? a.duration : (clip.secs || 12);
          try { a.currentTime = Math.max(0, Math.min(dur - 0.05, seekRatio * dur)); } catch (e) {}
          seekRatio = null;
        }
        updateProgress();
      }

      function onFail() {
        if (ST.audio === a) stopAudio();
        var F = root.FH;
        if (F && F.toast) F.toast(tx('clipFail'));
      }

      if (a.addEventListener) {
        a.addEventListener('playing', onPlaying);
        a.addEventListener('timeupdate', updateProgress);
        a.addEventListener('ended', function () {
          if (ST.audio !== a) return;
          ST.progress[cid] = 0;
          ST.cur[cid] = 0;
          stopAudio();
        });
        a.addEventListener('error', onFail);
      } else {
        a.onplaying = onPlaying;
        a.ontimeupdate = updateProgress;
        a.onended = function () { ST.progress[cid] = 0; ST.cur[cid] = 0; stopAudio(); };
        a.onerror = onFail;
      }

      clearInterval(ST.timer);
      ST.timer = setInterval(updateProgress, 120);

      var pr = a.play();
      if (pr && pr.then) {
        pr.then(function () { if (!a.paused) onPlaying(); }).catch(onFail);
      } else {
        setTimeout(function () { if (!a.paused && a.currentTime > 0) onPlaying(); else if (a.error) onFail(); }, 500);
      }
      syncWaveDom(cid);
    }).catch(function () {
      ST.loadingId = null;
      syncWaveDom(cid);
      var F = root.FH;
      if (F && F.toast) F.toast(tx('clipFail'));
    });
  }

  function click(a, el, id, ev) {
    if (a === 'tlgrp') {
      ST.expanded[id] = !ST.expanded[id];
      redraw();
      return true;
    }
    if (a === 'tlmark') {
      var gid = el && el.getAttribute ? el.getAttribute('data-g') : '';
      ST.selectedMarker = ST.selectedMarker === id ? null : id;
      if (ST.selectedMarker && gid) ST.expanded[gid] = true;
      redraw();
      return true;
    }
    if (a === 'tlplay') {
      playToggle(id, null);
      return true;
    }
    if (a === 'tlwave') {
      var ratio = 0;
      if (el && el.getBoundingClientRect && ev) {
        var r = el.getBoundingClientRect();
        var cx = ev.clientX;
        if (cx == null && ev.changedTouches && ev.changedTouches[0]) cx = ev.changedTouches[0].clientX;
        if (cx != null && r.width > 0) ratio = Math.max(0, Math.min(1, (cx - r.left) / r.width));
      }
      playToggle(id, ratio);
      return true;
    }
    return false;
  }

  root.F_TIMELINE = {
    TX: TX,
    tx: tx,
    normalizeEvents: normalizeEvents,
    buildCalmBands: buildCalmBands,
    groupEvents: groupEvents,
    summarize: summarize,
    buildBar: buildBar,
    waveBars: waveBars,
    renderWaveCard: renderWaveCard,
    render: render,
    click: click,
    stopAudio: stopAudio
  };
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
