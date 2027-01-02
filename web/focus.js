/* Fokus & Ro – ADHD-motor for gamle iPader. ES5, ingen ?. eller =>. */
(function () {
  'use strict';
  var F = window.FH; if (!F) return;
  var S = F.S, t = F.t, esc = F.esc, $ = F.$;
  var TX = {
    no: {
      title: 'Fokus', sub: 'Én ting nå. Resten kan vente.', one: 'Én ting nå', empty: 'Ingen åpne gjøremål. Tøm hodet under, så dukker første oppgave opp her.',
      dump: 'Tøm hodet', dumpPh: 'Skriv det som surrer …', now: 'Nå', today: 'I dag', later: 'Senere', dumped: 'Lagret på lista',
      m5: '5 min', m15: '15 min', m25: '25 min', pause: 'Pause', go: 'Fortsett', done: 'Ferdig', cheer: 'Oppskyting! Du klarte det.',
      launch: 'Oppskyting', morn: 'Morgen', eve: 'Kveld', launchOk: 'Oppskyting fullført!', pickKid: 'Hvem gjør seg klar?',
      teeth: 'Pusse tenner', dress: 'Kle på', bag: 'Sekk', breakfast: 'Frokost', book: 'Lese bok', teeth2: 'Pusse tenner', nightlight: 'Nattlys', sleep: 'Sove'
    },
    mk: {
      title: 'Фокус', sub: 'Една работа сега. Останатото чека.', one: 'Една работа сега', empty: 'Нема отворени задачи. Испразни ја главата подолу.',
      dump: 'Испразни ја главата', dumpPh: 'Напиши што ти се врти …', now: 'Сега', today: 'Денес', later: 'Подоцна', dumped: 'Зачувано на листата',
      m5: '5 мин', m15: '15 мин', m25: '25 мин', pause: 'Пауза', go: 'Продолжи', done: 'Готово', cheer: 'Полетување! Успеа.',
      launch: 'Полетување', morn: 'Утро', eve: 'Вечер', launchOk: 'Полетувањето е готово!', pickKid: 'Кој се подготвува?',
      teeth: 'Заби', dress: 'Облечи се', bag: 'Торба', breakfast: 'Појадок', book: 'Книга', teeth2: 'Заби', nightlight: 'Ноќно светло', sleep: 'Спиење'
    },
    en: {
      title: 'Focus', sub: 'One thing now. The rest can wait.', one: 'One thing now', empty: 'No open chores. Empty your head below and the first task will land here.',
      dump: 'Empty your head', dumpPh: 'Write what is spinning …', now: 'Now', today: 'Today', later: 'Later', dumped: 'Saved to the list',
      m5: '5 min', m15: '15 min', m25: '25 min', pause: 'Pause', go: 'Resume', done: 'Done', cheer: 'Liftoff! You did it.',
      launch: 'Liftoff', morn: 'Morning', eve: 'Evening', launchOk: 'Liftoff complete!', pickKid: 'Who is getting ready?',
      teeth: 'Brush teeth', dress: 'Get dressed', bag: 'School bag', breakfast: 'Breakfast', book: 'Read a book', teeth2: 'Brush teeth', nightlight: 'Night light', sleep: 'Sleep'
    }
  };
  function tx(k) { var d = TX[S.lang] || TX.en; return d[k] || TX.no[k] || t(k); }
  var STEPS = {
    morning: [['teeth', '🦷'], ['dress', '👕'], ['bag', '🎒'], ['breakfast', '🥣']],
    evening: [['book', '📖'], ['teeth2', '🦷'], ['nightlight', '🌙'], ['sleep', '😴']]
  };
  var TMR = { minutes: 15, total: 900000, left: 900000, run: false, at: 0, done: false, h: null };
  var KIND = 'morning';
  var KID = '';

  function dayKey() { return F.ymd(new Date()); }
  function rkey(kind) { return 'rt_' + (kind || KIND) + '_' + (KID || 'all') + '_' + dayKey(); }
  function doneMap() { return F.ls(rkey()) || {}; }
  function focusTask() {
    var open = (S.items || []).filter(function (i) { return i.list === 'todo' && !i.done; });
    var i, x;
    for (i = 0; i < open.length; i++) { x = open[i]; if (/^Nå:|^Сега:|^Now:/.test(x.text)) return x; }
    for (i = 0; i < open.length; i++) { x = open[i]; if (/^I dag:|^Денес:|^Today:/.test(x.text)) return x; }
    return open[0] || null;
  }
  function fmt(ms) {
    var s = Math.max(0, Math.ceil((ms || 0) / 1000)), m = Math.floor(s / 60), r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }
  function tick() {
    if (!TMR.run) return;
    var now = Date.now();
    TMR.left = Math.max(0, TMR.left - (now - TMR.at));
    TMR.at = now;
    if (TMR.left <= 0) { TMR.run = false; TMR.done = true; TMR.left = 0; clearInterval(TMR.h); TMR.h = null; F.burst('\u2728', 12, tx('cheer')); }
    var clock = $('foclock'), ring = $('foring'), kom = $('fokomet'), pct = Math.round((1 - TMR.left / TMR.total) * 100) + '%';
    if (clock) clock.textContent = fmt(TMR.left);
    if (ring) ring.style.width = pct;
    if (kom) kom.style.left = pct;
    if (TMR.done && kom) kom.parentNode.className = 'fotrack done';
  }
  function arm() {
    clearInterval(TMR.h);
    if (TMR.run) TMR.h = setInterval(tick, 250);
  }
  function rocket(map) {
    var steps = STEPS[KIND], n = 0, i, html = '<div class="rocket">';
    for (i = 0; i < steps.length; i++) {
      if (map[steps[i][0]]) n++;
      html += '<i class="' + (map[steps[i][0]] ? 'on' : '') + '"></i>';
    }
    html += '<b>' + n + '/' + steps.length + '</b></div>';
    return html;
  }
  function view() {
    var task = focusTask();
    var map = doneMap();
    var steps = STEPS[KIND], i, all = true;
    var kids = F.kids();
    var out = '<button class="backhome" data-act="gohome">\u2039 ' + esc(t('backHome')) + '</button>';
    out += '<h1 class="top">' + esc(tx('title')) + '</h1><p class="mute">' + esc(tx('sub')) + '</p>';
    out += '<div class="card focuscard"><div class="mute">' + esc(tx('one')) + '</div>';
    if (task) out += '<div class="focustask">' + esc(task.text) + '</div><button class="pri big" data-act="fodone" data-id="' + task.id + '">' + esc(tx('done')) + '</button>';
    else out += '<p class="mute">' + esc(tx('empty')) + '</p>';
    var pct = Math.round((1 - TMR.left / TMR.total) * 100);
    // Raketten rir på fremdriften med glitrende hale, og skyter opp når tida er ute
    out += '<div class="mission"><div class="fotrack' + (TMR.run ? ' run' : TMR.done ? ' done' : '') + '"><div class="foring"><i id="foring" style="width:' + pct + '%"></i></div>';
    out += '<b class="fokomet" id="fokomet" aria-hidden="true" style="left:' + pct + '%">🚀</b></div>';
    out += '<div class="foclock" id="foclock">' + esc(fmt(TMR.left)) + '</div>';
    out += '<div class="wrapflex fomin"><button class="chip ' + (TMR.minutes === 5 ? 'on' : '') + '" data-act="fomin" data-n="5">' + esc(tx('m5')) + '</button>';
    out += '<button class="chip ' + (TMR.minutes === 15 ? 'on' : '') + '" data-act="fomin" data-n="15">' + esc(tx('m15')) + '</button>';
    out += '<button class="chip ' + (TMR.minutes === 25 ? 'on' : '') + '" data-act="fomin" data-n="25">' + esc(tx('m25')) + '</button></div>';
    out += '<div class="wrapflex"><button class="chip" data-act="fopause">' + esc(TMR.run ? tx('pause') : tx('go')) + '</button></div></div></div>';
    out += '<form class="card" id="dumpform"><h2>' + esc(tx('dump')) + '</h2><input id="dumptxt" maxlength="180" placeholder="' + esc(tx('dumpPh')) + '" autocomplete="off">';
    out += '<div class="wrapflex" style="margin-top:10px"><button class="chip" type="submit" data-b="now">' + esc(tx('now')) + '</button>';
    out += '<button class="chip" type="submit" data-b="today">' + esc(tx('today')) + '</button>';
    out += '<button class="chip" type="submit" data-b="later">' + esc(tx('later')) + '</button></div></form>';
    out += '<div class="card" id="routine"><h2>' + esc(tx('launch')) + '</h2>';
    if (kids.length) {
      out += '<div class="mute">' + esc(tx('pickKid')) + '</div><div class="wrapflex" style="margin:8px 0">';
      for (i = 0; i < kids.length; i++) out += '<button class="chip ' + (KID === kids[i].id ? 'on' : '') + '" data-act="fokid" data-id="' + kids[i].id + '">' + esc(kids[i].avatar + ' ' + kids[i].name) + '</button>';
      out += '</div>';
    }
    out += '<div class="wrapflex"><button class="chip ' + (KIND === 'morning' ? 'on' : '') + '" data-act="fokind" data-k="morning">' + esc(tx('morn')) + '</button>';
    out += '<button class="chip ' + (KIND === 'evening' ? 'on' : '') + '" data-act="fokind" data-k="evening">' + esc(tx('eve')) + '</button></div>';
    out += rocket(map);
    for (i = 0; i < steps.length; i++) {
      if (!map[steps[i][0]]) all = false;
      out += '<button class="stepbtn ' + (map[steps[i][0]] ? 'on' : '') + '" data-act="fostep" data-id="' + steps[i][0] + '"><span>' + steps[i][1] + '</span>' + esc(tx(steps[i][0])) + '</button>';
    }
    if (all) out += '<div class="launchok">' + esc(tx('launchOk')) + ' \ud83d\ude80</div>';
    out += '</div>';
    return out;
  }
  function dump(bucket) {
    var el = $('dumptxt'); if (!el) return;
    var v = el.value.replace(/^\s+|\s+$/g, ''); if (!v) return;
    var tag = bucket === 'now' ? tx('now') : bucket === 'later' ? tx('later') : tx('today');
    el.value = '';
    F.run(F.insert('items', { family_id: S.family.id, list: 'todo', text: (tag + ': ' + v).slice(0, 200), created_by: S.me.id }).then(function () {
      F.toast(tx('dumped')); return F.refreshNow();
    }));
  }
  var prev = window.FHX || {};
  window.FHX = prev;
  prev.focus = view;
  // Hjem leser samme prioritering og dagslogg som Fokus uten å endre valgt rutine.
  prev.nextFocus = function () {
    var kind = new Date().getHours() < 15 ? 'morning' : 'evening';
    var steps = STEPS[kind], done = F.ls(rkey(kind)) || {}, n = 0, next = '';
    steps.forEach(function (step) {
      if (done[step[0]]) n++;
      else if (!next) next = tx(step[0]);
    });
    var kid = KID && F.memberById(KID);
    return { task: focusTask(), kind: kind, label: tx(kind === 'morning' ? 'morn' : 'eve') + (kid ? ' · ' + kid.name : ''),
      step: next || tx('launchOk'), completed: n, total: steps.length };
  };
  var oldClick = prev.click;
  prev.click = function (a, el, id, ev) {
    if (oldClick && oldClick(a, el, id, ev) === true) return true;
    if (a === 'goroutine') { KIND = el.getAttribute('data-k'); S.tab = 'focus'; F.ls('tab', 'focus'); F.render(); $('routine').scrollIntoView(); return true; }
    if (a === 'fomin') {
      TMR.minutes = +el.getAttribute('data-n') || 15;
      TMR.total = TMR.minutes * 60000; TMR.left = TMR.total; TMR.run = true; TMR.done = false; TMR.at = Date.now();
      arm(); F.render(); return true;
    }
    if (a === 'fopause') {
      if (TMR.run) { tick(); TMR.run = false; clearInterval(TMR.h); }
      else if (!TMR.done) { TMR.run = true; TMR.at = Date.now(); arm(); }
      F.render(); return true;
    }
    if (a === 'fodone') {
      F.run(F.patch('items', 'id=eq.' + id, { done: true, done_by: S.me.id }).then(function () {
        F.burst('\u2b50', 10, tx('cheer')); return F.refreshNow();
      }));
      return true;
    }
    if (a === 'fokind') { KIND = el.getAttribute('data-k') || 'morning'; F.render(); return true; }
    if (a === 'fokid') { KID = id; F.render(); return true; }
    if (a === 'fostep') {
      var map = doneMap(); map[id] = !map[id]; F.ls(rkey(), map);
      var steps = STEPS[KIND], ok = true, i;
      for (i = 0; i < steps.length; i++) if (!map[steps[i][0]]) ok = false;
      if (ok) F.burst('\ud83d\ude80', 12, tx('launchOk'));
      F.render(); return true;
    }
    return false;
  };
  document.addEventListener('submit', function (ev) {
    if (!ev.target || ev.target.id !== 'dumpform') return;
    ev.preventDefault();
    var b = (document.activeElement && document.activeElement.getAttribute('data-b')) || 'today';
    dump(b);
  });
  document.addEventListener('click', function (ev) {
    var el = ev.target;
    if (el && el.getAttribute && el.getAttribute('data-b') && el.form && el.form.id === 'dumpform') {
      ev.preventDefault(); dump(el.getAttribute('data-b'));
    }
  });
})();
