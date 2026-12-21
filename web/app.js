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
      home: 'Hjem', chat: 'Chat', lists: 'Lister', cal: 'Kalender', stars: 'Stjerner', set: 'Innstillinger',
      morning: 'God morgen', day: 'Hei', evening: 'God kveld', call: 'Ring noen', today: 'I dag og i morgen', nothing: 'Ingenting i kalenderen.',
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
      badCode: 'Fant ingen familie med den koden', hug: 'Klem', love: 'Elsker deg', wave: 'Vink', laugh: 'Haha', hugSent: 'Sendt til familien 💌', cam: 'Kamera', map: 'Kart', locAllow: 'Kan dele posisjon på kartet (foreldregodkjent)', err: 'Noe gikk galt. Prøv igjen.', offline: 'Ingen forbindelse – prøver igjen …', copied: 'Kopiert ✅', share: 'Del lenke'
    },
    mk: {
      home: 'Дома', chat: 'Чет', lists: 'Листи', cal: 'Календар', stars: 'Ѕвездички', set: 'Поставки',
      morning: 'Добро утро', day: 'Здраво', evening: 'Добра вечер', call: 'Повикај некого', today: 'Денес и утре', nothing: 'Ништо во календарот.',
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
      badCode: 'Нема семејство со тој код', hug: 'Гушка', love: 'Те сакам', wave: 'Мавтање', laugh: 'Хаха', hugSent: 'Испратено 💌', cam: 'Камера', map: 'Мапа', locAllow: 'Може да ја споделува локацијата (одобрено од родител)', err: 'Нешто тргна наопаку. Пробај пак.', offline: 'Нема врска – се обидува пак …', copied: 'Копирано ✅', share: 'Сподели линк'
    },
    en: {
      home: 'Home', chat: 'Chat', lists: 'Lists', cal: 'Calendar', stars: 'Stars', set: 'Settings',
      morning: 'Good morning', day: 'Hi', evening: 'Good evening', call: 'Call someone', today: 'Today and tomorrow', nothing: 'Nothing in the calendar.',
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
      badCode: 'No family found with that code', hug: 'Hug', love: 'Love you', wave: 'Wave', laugh: 'Haha', hugSent: 'Sent to the family 💌', cam: 'Camera', map: 'Map', locAllow: 'May share location on the map (parent approved)', err: 'Something went wrong. Please try again.', offline: 'No connection – retrying …', copied: 'Copied ✅', share: 'Share link'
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
    members: [], messages: [], items: [], events: [], goals: [], log: [],
    tab: ls('tab') || 'home', listTab: 'shop', online: true, view: null, onb: { mode: 'start' },
    speaker: ls('speaker'), lastSeen: ls('lastSeen') || '', imgCache: {}, busy: false
  };
  function t(k) { var d = D[S.lang] || D.en; return d[k] || D.no[k] || k; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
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
  function av(m, cls) { m = m || {}; return '<span class="av ' + (cls || '') + '" style="background:' + esc(m.color || '#eee') + '">' + esc(m.avatar || '🙂') + '</span>'; }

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
  function loadAll() {
    var fid = S.family.id;
    var y = new Date(); y.setDate(y.getDate() - 1);
    return Promise.all([
      rest('families', 'id=eq.' + fid + '&select=*'),
      rest('members', 'family_id=eq.' + fid + '&select=*&order=created_at'),
      rest('items', 'family_id=eq.' + fid + '&select=*&order=created_at.desc'),
      rest('events', 'family_id=eq.' + fid + '&day=gte.' + ymd(y) + '&select=*&order=day,at_time'),
      rest('star_goals', 'family_id=eq.' + fid + '&select=*'),
      rest('star_log', 'family_id=eq.' + fid + '&select=*&order=created_at.desc&limit=5000')
    ]).then(function (r) {
      if (r[0] && r[0][0]) S.family = r[0][0];
      S.members = r[1] || []; S.items = r[2] || []; S.events = r[3] || []; S.goals = r[4] || []; S.log = r[5] || [];
      S.me = null; S.members.forEach(function (m) { if (m.user_id === S.sess.uid) S.me = m; });
      if (!S.me) { S.family = null; ls('fid', null); }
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
    var jobs = [loadMessages(true)];
    if (tick % 3 === 0) jobs.push(loadAll());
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
    var em = /#embed=(cam|map)&at=([^&]+)&fid=([0-9a-f-]+)(?:&lang=(\w+))?/.exec(location.hash);
    if (em) {
      S.embed = em[1]; S.tab = em[1]; window.__setToken(decodeURIComponent(em[2]));
      if (em[4]) S.lang = em[4];
      document.documentElement.className += ' embed';
      openFamily(em[3]).catch(function (e) { $('app').innerHTML = '<div class="wrap"><div class="card">' + esc(t('err')) + ' ' + esc(e.message) + '</div></div>'; });
      return;
    }
    var m = /[?&#](?:kode|code|join)=([A-Za-z0-9]{6,12})/.exec(location.href);
    if (m) { S.onb = { mode: 'join', code: m[1].toUpperCase() }; }
    ensureSession().then(function () {
      return rest('members', 'user_id=eq.' + S.sess.uid + '&select=family_id');
    }).then(function (mine) {
      var saved = ls('fid'); var fid = null;
      (mine || []).forEach(function (x) { if (x.family_id === saved) fid = saved; });
      if (!fid && mine && mine[0]) fid = mine[0].family_id;
      if (!fid) { S.family = null; render(); if (S.onb.code) findFamily(S.onb.code); return; }
      return openFamily(fid);
    }).catch(function (e) {
      $('app').innerHTML = '<div class="wrap"><div class="card"><h2>' + esc(t('offline')) + '</h2><p class="mute">' + esc(e.message) + '</p><button class="pri big" onclick="location.reload()">↻</button></div></div>';
    });
  }
  function openFamily(fid) {
    S.family = { id: fid }; if (!S.embed) ls('fid', fid);
    return Promise.all([loadAll(), loadMessages(false)]).then(function () {
      if (S.me && S.me.lang && !ls('lang')) S.lang = S.me.lang;
      render(); poll();
    });
  }

  // ------------------------------------------------------------------ Tegning
  function render() {
    document.documentElement.lang = S.lang === 'mk' ? 'mk' : S.lang === 'en' ? 'en' : 'no';
    if (!S.family || !S.me) { $('app').innerHTML = onboarding(); bindOnb(); return; }
    var X = window.FHX || {};
    var body = S.tab === 'chat' ? chat() : S.tab === 'lists' ? (S.listTab === 'cal' ? listSeg() + calendar() : lists()) : S.tab === 'stars' ? stars() : S.tab === 'set' ? settings() : (S.tab === 'cam' && X.cam) ? X.cam() : (S.tab === 'map' && X.map) ? X.map() : home();
    $('app').innerHTML = '<div class="wrap" id="main">' + (S.online ? '' : '<div class="offline">' + esc(t('offline')) + '</div>') + body + '</div>' + (S.embed ? '' : tabs());
    if (S.tab === 'chat') scrollChat(true);
    if (window.FHX && FHX.after) FHX.after(S.tab);
    if (S.tab === 'home') loadWx();
  }
  // Tegner på nytt uten å ødelegge det man skriver
  function softRender(newMsg) {
    var a = document.activeElement;
    var typing = a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT');
    if (typing && S.tab !== 'chat') return;
    if (S.tab === 'cam' || S.tab === 'map') { if (window.FHX && FHX.soft) FHX.soft(S.tab); var tb0 = document.querySelector('.tabs'); if (tb0) tb0.outerHTML = tabs(); return; }
    if (S.tab === 'chat') {
      var box = $('msgs'); if (!box) { render(); return; }
      var nearBottom = window.innerHeight + window.pageYOffset >= document.body.scrollHeight - 160;
      box.innerHTML = msgList(); loadImages();
      var tb = document.querySelector('.tabs'); if (tb) tb.outerHTML = tabs();
      if (newMsg && nearBottom) scrollChat(false);
      return;
    }
    render();
  }
  function tabs() {
    var unread = S.tab !== 'chat' && S.messages.length && S.messages[S.messages.length - 1].created_at > S.lastSeen && S.messages[S.messages.length - 1].sender_id !== S.me.id;
    var T = [['home', '🏡'], ['chat', '💬'], ['cam', '📷'], ['map', '🗺️'], ['lists', '📝'], ['stars', '⭐']];
    return '<nav class="tabs">' + T.map(function (x) {
      return '<button data-tab="' + x[0] + '" class="' + (S.tab === x[0] ? 'on' : '') + '"><b>' + x[1] + (x[0] === 'chat' && unread ? '<span class="dot"></span>' : '') + '</b>' + esc(t(x[0])) + '</button>';
    }).join('') + '</nav>';
  }

  // ---------- Hjem
  function home() {
    var h = new Date().getHours();
    var hi = h < 10 ? t('morning') : h < 18 ? t('day') : t('evening');
    var callable = S.members.filter(function (m) { return m.id !== S.me.id && m.role !== 'kid' && m.role !== 'home'; });
    var today = ymd(new Date()); var tm = new Date(); tm.setDate(tm.getDate() + 1); var tomorrow = ymd(tm);
    var evs = S.events.filter(function (e) { return e.day === today || e.day === tomorrow; });
    var out = '<div class="row top">' + MASCOT + '<div class="grow"><h1>' + esc(hi) + ', ' + esc(S.me.name) + ' ' + esc(S.me.avatar) + '</h1><div class="mute">' + esc(dateLong(new Date())) + ' · ' + esc(S.family.name || '') + '</div></div><button class="gear" data-tab="set" aria-label="' + esc(t('set')) + '">⚙️</button></div>';
    var night = h >= 19 || h < 7;
    out += '<div class="card hero row' + (night ? ' night' : '') + '">' + heroArt(night) + '<div class="grow" style="position:relative"><div class="clock" id="clock">' + clockTxt() + '</div><div class="mute">' + esc(dateLong(new Date())) + '</div></div><div class="wx" id="wx" style="position:relative">' + wxHtml() + '</div></div>';
    out += '<div class="hugs"><button class="hug" data-act="hug" data-e="🤗">🤗<b>' + esc(t('hug')) + '</b></button><button class="hug" data-act="hug" data-e="❤️">❤️<b>' + esc(t('love')) + '</b></button><button class="hug" data-act="hug" data-e="👋">👋<b>' + esc(t('wave')) + '</b></button><button class="hug" data-act="hug" data-e="😂">😂<b>' + esc(t('laugh')) + '</b></button></div>';
    if (callable.length) {
      out += '<h2>📞 ' + esc(t('call')) + '</h2><div class="calls">' + callable.map(function (m) {
        var ft = m.facetime ? String(m.facetime).replace(/[\s()\-]/g, '') : '';
        var ios = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent);
        var href = ft ? (ios ? 'facetime://' + ft : 'tel:' + ft) : '#';
        return '<a class="call" href="' + esc(href) + '" ' + (ft ? '' : 'data-noft="1"') + ' style="background:' + esc(m.color) + '">' + av(m, 'l') + '<div class="n">' + esc(m.name) + '</div><span class="b ' + (ft ? '' : 'off') + '">' + (ft ? '📞 ' + esc(t('ft')) : esc(t('noFt'))) + '</span></a>';
      }).join('') + '</div>';
    }
    out += '<div class="card"><h2>📅 ' + esc(t('today')) + '</h2>' + (evs.length ? evs.map(evRow).join('') : '<div class="mute">' + esc(t('nothing')) + '</div>') + '</div>';
    var ks = kids();
    if (ks.length) {
      out += '<div class="card"><h2>⭐ ' + esc(t('stars')) + '</h2>' + ks.map(function (k) {
        return '<div class="row" style="margin-bottom:8px">' + av(k, 's') + '<div class="grow">' + esc(k.name) + '</div><b>' + starsFor(k.id) + ' ⭐</b></div>';
      }).join('') + '</div>';
    }
    if (isAdult()) out += inviteCard();
    return out;
  }
  // Maskot: en vennlig, fintegnet terrier (egen figur) – tynn tusj og akvarell
  var MASCOT = '<svg class="mascot" id="mascot" viewBox="0 0 120 120" aria-hidden="true" fill="none" stroke="#33302b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<ellipse cx="60" cy="104" rx="34" ry="5" fill="#33302b" fill-opacity=".07" stroke="none"/>' +
    '<path d="M34 44 C22 36 16 50 22 62 C26 58 30 54 35 52" fill="#c8a17a" fill-opacity=".85"/>' +
    '<path d="M86 44 C98 36 104 50 98 62 C94 58 90 54 85 52" fill="#5b4a3c" fill-opacity=".85"/>' +
    '<path d="M36 46 C38 28 82 28 84 46 C90 64 86 90 60 96 C34 90 30 64 36 46 Z" fill="#fbf7ef"/>' +
    '<path d="M40 44 C44 34 56 34 57 45 C55 53 44 55 40 50 Z" fill="#c8a17a" fill-opacity=".55" stroke="none"/>' +
    '<path d="M44 56 C46 53 50 53 52 56" /><path d="M68 56 C70 53 74 53 76 56" />' +
    '<circle cx="48" cy="60" r="2.6" fill="#33302b" stroke="none"/><circle cx="72" cy="60" r="2.6" fill="#33302b" stroke="none"/>' +
    '<circle cx="42" cy="70" r="4.5" fill="#e8b4a6" fill-opacity=".45" stroke="none"/><circle cx="78" cy="70" r="4.5" fill="#e8b4a6" fill-opacity=".45" stroke="none"/>' +
    '<path d="M56 70 C58 68 62 68 64 70 C62 73 58 73 56 70 Z" fill="#33302b"/>' +
    '<path d="M60 73 L60 77 M53 78 C56 81 64 81 67 78" />' +
    '<path d="M48 96 C48 100 52 101 54 99 M72 96 C72 100 68 101 66 99" /></svg>';
  // Fine åser i akvarell bak klokka (natt etter kl. 19)
  function heroArt(night) {
    var f1 = night ? '#3e5150' : '#b9c9a3', f2 = night ? '#2f403f' : '#9db38a', f3 = night ? '#26343a' : '#86a07a';
    return '<svg class="hills" viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 40 C50 18 100 20 150 36 C200 50 240 22 290 26 C340 30 370 44 400 36 L400 70 L0 70 Z" fill="' + f1 + '" fill-opacity=".85" stroke="#33302b" stroke-opacity=".5" stroke-width="1"/>' +
      '<path d="M0 54 C70 40 130 62 200 52 C270 42 330 60 400 50 L400 70 L0 70 Z" fill="' + f2 + '" fill-opacity=".9" stroke="#33302b" stroke-opacity=".5" stroke-width="1"/>' +
      '<path d="M0 64 C90 58 170 68 260 62 C320 58 360 66 400 62 L400 70 L0 70 Z" fill="' + f3 + '" stroke="none"/>' +
      '<path d="M300 34 L300 22 M296 28 L300 22 L304 28 M294 33 L300 26 L306 33" stroke="#33302b" stroke-opacity=".6" stroke-width="1" fill="none"/>' +
      '<path d="M318 30 L318 20 M315 25 L318 20 L321 25 M313 29 L318 23 L323 29" stroke="#33302b" stroke-opacity=".6" stroke-width="1" fill="none"/></svg>' +
      '<svg class="doodles" viewBox="0 0 90 60" aria-hidden="true" fill="none" stroke="' + (night ? '#f4efe4' : '#33302b') + '" stroke-width="1.2" stroke-linecap="round">' + (night
        ? '<path d="M58 10 C46 12 42 32 56 38 C44 42 32 30 36 18 C40 10 50 6 58 10 Z" fill="#f4efe4" fill-opacity=".9"/><circle cx="16" cy="16" r="1.4" fill="#f4efe4"/><circle cx="26" cy="38" r="1" fill="#f4efe4"/><circle cx="76" cy="44" r="1.2" fill="#f4efe4"/>'
        : '<path d="M8 30 C14 22 24 22 28 28 C34 24 42 28 40 34 L10 34 C6 34 5 31 8 30 Z" fill="#fffaf1" fill-opacity=".8"/><path d="M52 20 C56 16 62 16 64 20 C68 18 72 21 70 24 L52 24 C50 24 50 21 52 20 Z" fill="#fffaf1" fill-opacity=".8"/>') + '</svg>';
  }
  function clockTxt() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  // Vær fra Open-Meteo (gratis, ingen nøkkel). Oslo som standard.
  var WX = { t: null, code: null, wind: null, at: 0 };
  function wxIcon(c) { return c === 0 ? '☀️' : c <= 2 ? '🌤️' : c === 3 ? '☁️' : c <= 48 ? '🌫️' : c <= 67 ? '🌧️' : c <= 77 ? '❄️' : c <= 82 ? '🌦️' : c <= 86 ? '🌨️' : '⛈️'; }
  function wxHtml() { return WX.t == null ? '' : '<div style="font-size:44px;line-height:1">' + wxIcon(WX.code) + '</div><div class="wxt">' + Math.round(WX.t) + '°</div><div class="mute" style="font-size:13px">Oslo · ' + Math.round(WX.wind) + ' m/s</div>'; }
  function loadWx() {
    if (Date.now() - WX.at < 15 * 60000) return;
    WX.at = Date.now();
    fetch('https://api.open-meteo.com/v1/forecast?latitude=59.91&longitude=10.75&current=temperature_2m,weather_code,wind_speed_10m&wind_speed_unit=ms').then(function (r) { return r.json(); }).then(function (d) {
      var c = d && d.current; if (!c) throw new Error('wx');
      WX.t = c.temperature_2m; WX.code = c.weather_code; WX.wind = c.wind_speed_10m;
      var el = $('wx'); if (el) el.innerHTML = wxHtml();
    }).catch(function () {
      // Reserve: Meteorologisk institutt (yr.no sine data)
      fetch('https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=59.91&lon=10.75').then(function (r) { return r.json(); }).then(function (d) {
        var ts = d.properties.timeseries[0].data, det = ts.instant.details, sym = (ts.next_1_hours && ts.next_1_hours.summary.symbol_code) || '';
        WX.t = det.air_temperature; WX.wind = det.wind_speed;
        WX.code = /thunder/.test(sym) ? 95 : /snow|sleet/.test(sym) ? 71 : /rain/.test(sym) ? 61 : /fog/.test(sym) ? 45 : /cloudy/.test(sym) ? 3 : /partly|fair/.test(sym) ? 2 : 0;
        var el = $('wx'); if (el) el.innerHTML = wxHtml();
      }).catch(function () { WX.at = 0; });
    });
  }
  setInterval(function () { var c = $('clock'); if (c) c.textContent = clockTxt(); }, 10000);
  function inviteLink() { return SELF + '?kode=' + S.family.invite_code; }
  function inviteCard() {
    return '<div class="card"><h2>💌 ' + esc(t('invite')) + '</h2><div class="code">' + esc(S.family.invite_code) + '</div><p class="mute">' + esc(t('inviteTxt')) + '</p>' +
      '<div class="mute" style="word-break:break-all;margin-bottom:10px">' + esc(inviteLink()) + '</div><button class="big" data-act="share">🔗 ' + esc(t('share')) + '</button></div>';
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
    var out = '<div class="msgs" id="msgs">' + msgList() + '</div>';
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
      softRender(true); scrollChat(true);
      if (row) api('POST', '/functions/v1/notify', { type: 'message', id: row.id }).catch(function () {});
    });
  }
  // Gjør bildet mindre før opplasting (gamle iPader har lite minne og treg linje)
  function shrink(file) {
    return new Promise(function (ok, bad) {
      var url = (window.URL || window.webkitURL).createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var max = 1280, w = img.width, h = img.height, k = Math.min(1, max / Math.max(w, h));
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
  function sendPhoto(file) {
    toast(t('sending'));
    var path = S.family.id + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
    return shrink(file).then(function (blob) {
      return api('POST', '/storage/v1/object/chat/' + path, blob, { 'Content-Type': 'image/jpeg', 'x-upsert': 'false' });
    }).then(function () { return sendMessage('image', null, path); });
  }

  // ---------- Lister
  function lists() {
    var L = S.listTab;
    var rows = S.items.filter(function (i) { return i.list === L; });
    rows.sort(function (a, b) { return (a.done - b.done) || (a.created_at < b.created_at ? 1 : -1); });
    var out = listSeg();
    out += '<form class="card" id="additem"><div class="row"><input class="grow" id="itemtxt" placeholder="' + esc(t('add')) + '" autocomplete="off"><button class="pri" type="submit">+</button></div>';
    if (L === 'todo' && kids().length) {
      out += '<div style="margin-top:10px"><span class="mute">' + esc(t('forKid')) + '</span><div class="wrapflex" style="margin-top:6px"><button type="button" class="chip on" data-act="pickkid" data-id="">' + esc(t('nobody')) + '</button>' +
        kids().map(function (k) { return '<button type="button" class="chip" data-act="pickkid" data-id="' + k.id + '">' + esc(k.avatar + ' ' + k.name) + '</button>'; }).join('') + '</div>' +
        '<div class="wrapflex" id="starpick">' + [1, 2, 3, 5].map(function (n, i) { return '<button type="button" class="chip ' + (i === 0 ? 'on' : '') + '" data-act="pickstars" data-n="' + n + '">' + n + ' ⭐</button>'; }).join('') + '</div></div>';
    }
    out += '</form><div class="card">';
    if (!rows.length) out += '<div class="mute">' + esc(t('emptyList')) + '</div>';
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
  function listSeg() {
    var L = S.listTab;
    return '<div class="seg"><button data-act="listtab" data-l="shop" class="' + (L === 'shop' ? 'on' : '') + '">🛒 ' + esc(t('shop')) + '</button><button data-act="listtab" data-l="todo" class="' + (L === 'todo' ? 'on' : '') + '">✅ ' + esc(t('todo')) + '</button><button data-act="listtab" data-l="cal" class="' + (L === 'cal' ? 'on' : '') + '">📅 ' + esc(t('cal')) + '</button></div>';
  }

  // ---------- Kalender
  function calendar() {
    var today = ymd(new Date());
    var out = '<form class="card" id="addev"><h2>📅 ' + esc(t('what')) + '</h2><input id="evtitle" placeholder="' + esc(t('what')) + '" autocomplete="off" style="margin-bottom:10px">' +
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
  function settings() {
    var out = '<div class="row top"><h1 class="grow">⚙️ ' + esc(t('set')) + '</h1><button class="ghost" data-tab="home">✕</button></div>';
    out += '<div class="card"><h2>' + esc(t('lang')) + '</h2><div class="wrapflex">' + LANGS.map(function (l) { return '<button class="chip ' + (S.lang === l[0] ? 'on' : '') + '" data-act="lang" data-l="' + l[0] + '">' + l[1] + '</button>'; }).join('') + '</div></div>';
    out += '<form class="card" id="meform"><h2>' + esc(t('me')) + '</h2><div class="row" style="margin-bottom:10px"><button type="button" class="ghost" data-act="cycleav" style="padding:0">' + av(S.me, 'l') + '</button><input class="grow" id="myname" value="' + esc(S.me.name) + '"></div>' +
      (S.me.role !== 'home' ? '<div class="mute">' + esc(t('ftLabel')) + '</div><input id="myft" value="' + esc(S.me.facetime || '') + '" style="margin-bottom:10px" inputmode="tel">' : '') +
      '<button class="pri big" type="submit">' + esc(t('save')) + '</button></form>';
    if (isAdult()) {
      out += '<div class="card"><h2>' + esc(t('family')) + '</h2>' + S.members.map(function (m) {
        return '<div class="item row">' + av(m, 's') + '<div class="grow"><b>' + esc(m.name) + '</b> <span class="mute">' + esc(t(m.role === 'home' ? 'homeR' : m.role)) + (m.facetime ? ' · 📞' : '') + '</span></div>' +
          (m.id !== S.me.id ? '<button class="ghost" data-act="editm" data-id="' + m.id + '">✏️</button>' : '') + '</div>';
      }).join('') + '<div id="editbox"></div><button class="big" data-act="newm" style="margin-top:10px">' + esc(t('addPerson')) + '</button></div>';
      out += inviteCard();
      out += '<button class="big" data-act="newcode" style="margin-bottom:14px">🔄 ' + esc(t('newCode')) + '</button>';
    }
    out += '<div class="card"><h2>📷 ' + esc(t('camera')) + '</h2><p class="mute">' + esc(t('cameraTxt')) + '</p><a href="' + MONITOR + '"><button class="big">' + esc(t('open')) + ' →</button></a></div>';
    out += '<button class="big ghost" data-act="leave">' + esc(t('leave')) + '</button>';
    return out;
  }
  function memberForm(m) {
    m = m || { name: '', role: 'kid', avatar: '👧', facetime: '', color: COLORS[S.members.length % COLORS.length] };
    return '<form id="mform" data-id="' + (m.id || '') + '" style="margin-top:12px;padding-top:12px;border-top:2px solid #f0e3d4">' +
      '<div class="row" style="margin-bottom:10px"><button type="button" class="ghost" data-act="cycleav2" style="padding:0">' + av(m, 'l') + '</button><input class="grow" id="mname" placeholder="' + esc(t('name')) + '" value="' + esc(m.name) + '"></div>' +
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
      out += '<h1>' + esc(o.peek.family) + '</h1><h2 style="margin-top:14px">' + esc(t('whoAreYou')) + '</h2>' +
        (o.peek.open || []).map(function (m) { return '<button class="card row big" style="text-align:left" data-act="joinas" data-id="' + m.id + '">' + av({ avatar: m.avatar, color: '#ffe3d8' }) + '<div class="grow"><b>' + esc(m.name) + '</b><div class="mute">' + esc(t(m.role)) + '</div></div></button>'; }).join('') +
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
      S.onb.mode = 'pick'; S.onb.peek = r; render();
    }).catch(function (e) { toast(t('err') + ' ' + e.message); });
  }
  function joined(fid) { if (history.replaceState) history.replaceState(null, '', SELF); return openFamily(fid); }

  // ------------------------------------------------------------------ Trykk og skjema (én lytter for alt)
  function run(p) { if (S.busy) return; S.busy = true; Promise.resolve(p).catch(function (e) { toast(t('err') + (e && e.message ? ' (' + e.message + ')' : '')); }).then(function () { S.busy = false; }); }
  function refreshNow() { return loadAll().then(function () { render(); }); }

  document.addEventListener('click', function (ev) {
    var el = ev.target;
    while (el && el !== document && !(el.getAttribute && (el.getAttribute('data-act') || el.getAttribute('data-tab') || el.getAttribute('data-noft')))) el = el.parentNode;
    if (!el || el === document) return;
    if (el.getAttribute('data-noft')) { ev.preventDefault(); toast(t('noFt')); return; }
    var tab = el.getAttribute('data-tab');
    if (tab) { S.tab = tab; ls('tab', tab); render(); window.scrollTo(0, 0); if (tab === 'chat') scrollChat(true); return; }
    var a = el.getAttribute('data-act'), id = el.getAttribute('data-id');
    ev.preventDefault();

    if (window.FHX && FHX.click && FHX.click(a, el, id, ev) === true) return;
    if (a === 'lang') { S.lang = el.getAttribute('data-l'); ls('lang', S.lang); if (S.me) patch('members', 'id=eq.' + S.me.id, { lang: S.lang }).catch(function () {}); render(); return; }
    if (a === 'mode') { S.onb.mode = el.getAttribute('data-m'); render(); return; }
    if (a === 'addother') { saveOnbFields(); var r = el.getAttribute('data-r'); S.onb.others.push({ name: '', role: r, avatar: r === 'kid' ? '👧' : r === 'grand' ? '👵' : '👩', color: COLORS[(S.onb.others.length + 1) % COLORS.length], lang: S.lang }); render(); return; }
    if (a === 'rmother') { saveOnbFields(); S.onb.others.splice(+el.getAttribute('data-i'), 1); render(); return; }
    if (a === 'joinas') { run(rpc('join_family', { p_code: S.onb.code, p_member_id: id, p_me: null }).then(joined)); return; }
    if (a === 'joinhome') { run(rpc('join_family', { p_code: S.onb.code, p_member_id: null, p_me: { name: t('homeR'), role: 'home', avatar: '🏠', lang: S.lang, color: '#d6f3df' } }).then(joined)); return; }

    if (a === 'share') {
      var link = inviteLink(), txt = t('invite') + ': ' + S.family.invite_code + '\n' + link;
      if (navigator.share) { navigator.share({ title: 'Familie Hjem', text: txt, url: link }).catch(function () {}); }
      else { copy(link); }
      return;
    }
    if (a === 'newcode') { run(rpc('rotate_invite', { p_family: S.family.id }).then(function (c) { S.family.invite_code = c; render(); })); return; }
    if (a === 'hug') { var e = el.getAttribute('data-e'); burst(e, 10, t('hugSent')); run(sendMessage('sticker', e)); return; }
    if (a === 'sticker') { burst(el.getAttribute('data-s'), 8); run(sendMessage('sticker', el.getAttribute('data-s'))); return; }
    if (a === 'speaker') { S.speaker = id; ls('speaker', id); render(); return; }
    if (a === 'listtab') { S.listTab = el.getAttribute('data-l'); pick = { kid: '', stars: 1 }; render(); return; }
    if (a === 'pickkid') { pick.kid = id || ''; Array.prototype.forEach.call(document.querySelectorAll('[data-act=pickkid]'), function (b) { b.className = 'chip' + (b === el ? ' on' : ''); }); return; }
    if (a === 'pickstars') { pick.stars = +el.getAttribute('data-n'); Array.prototype.forEach.call(document.querySelectorAll('[data-act=pickstars]'), function (b) { b.className = 'chip' + (b === el ? ' on' : ''); }); return; }
    if (a === 'toggle') {
      var it = null; S.items.forEach(function (x) { if (x.id === id) it = x; }); if (!it) return;
      var done = !it.done; it.done = done; render();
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

  document.addEventListener('submit', function (ev) {
    var f = ev.target; ev.preventDefault();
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
    } else if (f.id === 'additem') {
      var v = $('itemtxt').value.trim(); if (!v) return;
      var row = { family_id: S.family.id, list: S.listTab, text: v.slice(0, 200), kid_id: S.listTab === 'todo' && pick.kid ? pick.kid : null, stars: S.listTab === 'todo' && pick.kid ? pick.stars : 0, created_by: S.me.id };
      $('itemtxt').value = '';
      run(insert('items', row).then(function (r) { if (r) S.items.unshift(r); render(); $('itemtxt').focus(); }));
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
  document.addEventListener('change', function (ev) {
    if (ev.target.id === 'pic' && ev.target.files && ev.target.files[0]) { run(sendPhoto(ev.target.files[0])); ev.target.value = ''; }
  });

  window.FH = { burst: burst, S: S, D: D, t: t, esc: esc, $: $, av: av, toast: toast, api: api, rest: rest, insert: insert, patch: patch, remove: remove, rpc: rpc,
    render: render, memberById: memberById, isAdult: isAdult, kids: kids, ymd: ymd, run: run, refreshNow: refreshNow, ls: ls, URL0: URL0, KEY: KEY, SELF: SELF,
    ensureSession: ensureSession, saveSess: saveSess };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 0);
})();
