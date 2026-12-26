/* Familie-arkade: Snake og Ping Pong. Canvas, ES5, Safari 12. */
(function () {
  'use strict';
  var F = window.FH; if (!F) return;
  var S = F.S, t = F.t, esc = F.esc, $ = F.$;
  var TX = {
    no: { title: 'Spill', sub: 'Snake og ping pong for hele familien.', snake: 'Snake', pong: 'Ping pong', again: 'Prøv igjen', score: 'Poeng', kid: 'Barn / Lett', pro: 'Voksen / Pro', one: '1 spiller', two: '2 spillere', top: 'Familierekorder', local: 'Lagret på denne enheten', crown: 'Rekordholder', wait: 'Trykk for å starte' },
    mk: { title: 'Игри', sub: 'Змија и пинг-понг за целото семејство.', snake: 'Змија', pong: 'Пинг-понг', again: 'Пробај пак', score: 'Поени', kid: 'Дете / Лесно', pro: 'Возрасен / Про', one: '1 играч', two: '2 играчи', top: 'Семејни рекорди', local: 'Зачувано на овој уред', crown: 'Рекордер', wait: 'Допри за да почнеш' },
    en: { title: 'Games', sub: 'Snake and ping pong for the whole family.', snake: 'Snake', pong: 'Ping pong', again: 'Try again', score: 'Score', kid: 'Kids / Easy', pro: 'Adult / Pro', one: '1 player', two: '2 players', top: 'Family records', local: 'Saved on this device', crown: 'Record holder', wait: 'Tap to start' }
  };
  function tx(k) { var d = TX[S.lang] || TX.en; return d[k] || TX.no[k] || t(k); }
  var G = { mode: 'menu', game: 'snake', diff: 'kid', pongMode: '1p', scores: [], local: false, raf: 0, snake: null, pong: null, keys: {}, fx: [] };
  var COLS = 16, ROWS = 16;

  function loadScores() {
    var local = F.ls('gscores') || [];
    if (!S.family) { G.scores = local; G.local = true; return; }
    F.rest('game_scores', 'family_id=eq.' + S.family.id + '&select=*&order=score.desc&limit=40').then(function (rows) {
      G.scores = rows || []; G.local = false;
      if (S.tab === 'games') F.render();
    }).catch(function () { G.scores = local; G.local = true; if (S.tab === 'games') F.render(); });
  }
  function saveScore(game, score) {
    var row = { family_id: S.family.id, member_id: S.me.id, game: game, score: score, created_at: new Date().toISOString() };
    var local = F.ls('gscores') || []; local.push(row); local.sort(function (a, b) { return b.score - a.score; }); F.ls('gscores', local.slice(0, 20));
    F.insert('game_scores', { family_id: row.family_id, member_id: row.member_id, game: game, score: score }).catch(function () { G.local = true; });
  }
  function top3(game) {
    return (G.scores || []).filter(function (r) { return r.game === game; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
  }
  function nameOf(id) { var m = F.memberById(id); return m ? m.name : ''; }
  function board(game) {
    var rows = top3(game), i, html = '<div class="card"><h2>' + esc(tx('top')) + '</h2>';
    if (G.local) html += '<p class="mute">' + esc(tx('local')) + '</p>';
    if (!rows.length) html += '<p class="mute">–</p>';
    for (i = 0; i < rows.length; i++) html += '<div class="row"><b>' + (i === 0 ? '\ud83d\udc51 ' : (i + 1) + '. ') + '</b><span class="grow">' + esc(nameOf(rows[i].member_id) || tx('crown')) + '</span><b>' + rows[i].score + '</b></div>';
    return html + '</div>';
  }
  function view() {
    var out = '<button class="backhome" data-act="gohome">\u2039 ' + esc(t('backHome')) + '</button>';
    out += '<h1 class="top">' + esc(tx('title')) + '</h1><p class="mute">' + esc(tx('sub')) + '</p>';
    if (G.mode === 'menu') {
      out += '<button class="card gamepick" data-act="gplay" data-g="snake"><b>' + esc(tx('snake')) + '</b><span class="mute">' + esc(tx('wait')) + '</span></button>';
      out += '<button class="card gamepick" data-act="gplay" data-g="pong"><b>' + esc(tx('pong')) + '</b><span class="mute">' + esc(tx('one') + ' · ' + tx('two')) + '</span></button>';
      out += board('snake') + board('pong');
      return out;
    }
    if (G.game === 'pong') {
      out += '<div class="wrapflex"><button class="chip ' + (G.pongMode === '1p' ? 'on' : '') + '" data-act="gpong" data-m="1p">' + esc(tx('one')) + '</button>';
      out += '<button class="chip ' + (G.pongMode === '2p' ? 'on' : '') + '" data-act="gpong" data-m="2p">' + esc(tx('two')) + '</button>';
      if (G.pongMode === '1p') {
        out += '<button class="chip ' + (G.diff === 'kid' ? 'on' : '') + '" data-act="gdiff" data-d="kid">' + esc(tx('kid')) + '</button>';
        out += '<button class="chip ' + (G.diff === 'pro' ? 'on' : '') + '" data-act="gdiff" data-d="pro">' + esc(tx('pro')) + '</button>';
      }
      out += '</div>';
    }
    out += '<div class="gscore" id="gscore">' + esc(tx('score')) + ': 0</div>';
    out += '<canvas id="gcan" class="gcan" width="320" height="320"></canvas>';
    if (G.game === 'snake') {
      out += '<div class="dpad"><button data-act="gsdir" data-x="0" data-y="-1">▲</button><div><button data-act="gsdir" data-x="-1" data-y="0">◀</button><button data-act="gsdir" data-x="1" data-y="0">▶</button></div><button data-act="gsdir" data-x="0" data-y="1">▼</button></div>';
    }
    out += '<button class="big" data-act="gmenu">' + esc(t('back')) + '</button>';
    out += '<button class="pri big" data-act="gagain">' + esc(tx('again')) + '</button>';
    return out;
  }
  function food(snake) {
    var taken = {}, free = [], x, y, i;
    for (i = 0; i < snake.length; i++) taken[snake[i].x + ',' + snake[i].y] = 1;
    for (y = 0; y < ROWS; y++) for (x = 0; x < COLS; x++) if (!taken[x + ',' + y]) free.push({ x: x, y: y });
    var c = free[Math.floor(Math.random() * free.length)] || { x: 0, y: 0 };
    c.gold = Math.random() < 0.18; return c;
  }
  // Stjernestøv: små gnister og en svevende «+1» når noe treffer. Ren canvas, ingen bibliotek.
  function sparkle(x, y, color, n, txt) {
    var i, a, v;
    for (i = 0; i < n; i++) {
      a = Math.random() * Math.PI * 2; v = 0.8 + Math.random() * 2.2;
      G.fx.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 0.6, life: 1, c: color, r: 1.5 + Math.random() * 2.5 });
    }
    if (txt) G.fx.push({ x: x, y: y - 6, vx: 0, vy: -0.9, life: 1, c: color, txt: txt });
    if (G.fx.length > 90) G.fx = G.fx.slice(G.fx.length - 90);
  }
  function drawFx(ctx) {
    var i, f, keep = [];
    for (i = 0; i < G.fx.length; i++) {
      f = G.fx[i];
      f.x += f.vx; f.y += f.vy; f.vy += f.txt ? 0 : 0.06; f.life -= f.txt ? 0.018 : 0.03;
      if (f.life <= 0) continue;
      keep.push(f);
      ctx.globalAlpha = f.life; ctx.fillStyle = f.c; ctx.shadowColor = f.c; ctx.shadowBlur = 10;
      if (f.txt) { ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText(f.txt, f.x, f.y); ctx.textAlign = 'start'; }
      else { ctx.beginPath(); ctx.arc(f.x, f.y, f.r * f.life + 0.5, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    G.fx = keep;
  }
  function startSnake() {
    G.fx = [];
    G.snake = { body: [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }], dir: { x: 1, y: 0 }, next: { x: 1, y: 0 }, food: null, score: 0, alive: true, wait: 0, speed: 8 };
    G.snake.food = food(G.snake.body);
  }
  function startPong() {
    G.fx = [];
    G.pong = { ball: { x: 0.5, y: 0.5, vx: 0.012, vy: 0.009 }, left: 0.5, right: 0.5, sl: 0, sr: 0, over: false };
  }
  function draw() {
    var c = $('gcan'); if (!c || !c.getContext) return;
    var ctx = c.getContext('2d'), w = c.width, h = c.height;
    ctx.fillStyle = '#070B14'; ctx.fillRect(0, 0, w, h);
    if (G.game === 'snake' && G.snake) drawSnake(ctx, w, h);
    if (G.game === 'pong' && G.pong) drawPong(ctx, w, h);
    if (G.fx.length) drawFx(ctx);
  }
  function drawSnake(ctx, w, h) {
    var s = G.snake, cw = w / COLS, ch = h / ROWS, i, p;
    ctx.fillStyle = s.food.gold ? '#F5C56B' : '#FF8A7A';
    ctx.beginPath(); ctx.arc(s.food.x * cw + cw / 2, s.food.y * ch + ch / 2, cw * 0.32, 0, Math.PI * 2); ctx.fill();
    for (i = s.body.length - 1; i >= 0; i--) {
      p = s.body[i];
      ctx.fillStyle = i === 0 ? '#A5B4FC' : '#4F46E5';
      ctx.shadowColor = '#818CF8'; ctx.shadowBlur = 8;
      ctx.fillRect(p.x * cw + 1, p.y * ch + 1, cw - 2, ch - 2);
    }
    ctx.shadowBlur = 0;
    var el = $('gscore'); if (el) el.textContent = tx('score') + ': ' + s.score;
    if (!s.alive) { ctx.fillStyle = 'rgba(7,11,20,.55)'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#fff'; ctx.font = '20px sans-serif'; ctx.fillText(tx('again'), 90, h / 2); }
  }
  function drawPong(ctx, w, h) {
    var p = G.pong;
    ctx.fillStyle = '#818CF8';
    ctx.fillRect(8, p.left * h - 28, 10, 56);
    ctx.fillRect(w - 18, p.right * h - 28, 10, 56);
    ctx.beginPath(); ctx.arc(p.ball.x * w, p.ball.y * h, 7, 0, Math.PI * 2); ctx.fillStyle = '#F5C56B'; ctx.fill();
    var el = $('gscore'); if (el) el.textContent = p.sl + '  –  ' + p.sr;
    if (p.over) { ctx.fillStyle = '#fff'; ctx.font = '20px sans-serif'; ctx.fillText(tx('again'), 90, h / 2); }
  }
  function stepSnake() {
    var s = G.snake; if (!s || !s.alive) return;
    s.wait++; if (s.wait < s.speed) return; s.wait = 0;
    s.dir = s.next;
    var hd = s.body[0], nx = hd.x + s.dir.x, ny = hd.y + s.dir.y, i;
    if (nx < 0 || ny < 0 || nx >= COLS || ny >= ROWS) { s.alive = false; saveScore('snake', s.score); return; }
    for (i = 0; i < s.body.length; i++) if (s.body[i].x === nx && s.body[i].y === ny) { s.alive = false; saveScore('snake', s.score); return; }
    s.body.unshift({ x: nx, y: ny });
    if (s.food && s.food.x === nx && s.food.y === ny) { sparkle((nx + 0.5) * 320 / COLS, (ny + 0.5) * 320 / ROWS, s.food.gold ? '#F5C56B' : '#FF8A7A', s.food.gold ? 22 : 12, s.food.gold ? '+3' : '+1'); s.score += s.food.gold ? 3 : 1; s.food = food(s.body); if (s.speed > 4) s.speed--; }
    else s.body.pop();
  }
  function stepPong() {
    var p = G.pong; if (!p || p.over) return;
    var b = p.ball; b.x += b.vx; b.y += b.vy;
    if (b.y < 0.03 || b.y > 0.97) b.vy = -b.vy;
    if (G.pongMode === '1p') {
      var skill = G.diff === 'pro' ? 0.04 : 0.02;
      if (b.y > p.right) p.right += skill; else p.right -= skill;
      p.right = Math.max(0.1, Math.min(0.9, p.right));
    } else {
      if (G.keys.w) p.left = Math.max(0.1, p.left - 0.03);
      if (G.keys.s) p.left = Math.min(0.9, p.left + 0.03);
      if (G.keys.up) p.right = Math.max(0.1, p.right - 0.03);
      if (G.keys.dn) p.right = Math.min(0.9, p.right + 0.03);
    }
    if (b.x < 0.06 && Math.abs(b.y - p.left) < 0.1 && b.vx < 0) { b.vx = Math.abs(b.vx) * 1.04; b.x = 0.06; sparkle(b.x * 320, b.y * 320, '#A5B4FC', 10); }
    if (b.x > 0.94 && Math.abs(b.y - p.right) < 0.1 && b.vx > 0) { b.vx = -Math.abs(b.vx) * 1.04; b.x = 0.94; sparkle(b.x * 320, b.y * 320, '#F5C56B', 10); }
    if (b.x < 0) { p.sr++; b.x = 0.5; b.y = 0.5; b.vx = 0.012; }
    if (b.x > 1) { p.sl++; b.x = 0.5; b.y = 0.5; b.vx = -0.012; }
    if (p.sl >= 7 || p.sr >= 7) { p.over = true; saveScore('pong', Math.max(p.sl, p.sr)); }
  }
  function loop() {
    if (S.tab !== 'games' || G.mode !== 'play') { G.raf = 0; return; }
    if (G.game === 'snake') stepSnake(); else stepPong();
    draw();
    G.raf = (window.requestAnimationFrame || window.webkitRequestAnimationFrame || function (fn) { return setTimeout(fn, 16); })(loop);
  }
  function arm() {
    if (G.raf) return;
    G.raf = (window.requestAnimationFrame || window.webkitRequestAnimationFrame || function (fn) { return setTimeout(fn, 16); })(loop);
  }
  function bindCanvas() {
    var c = $('gcan'); if (!c) return;
    var sx = 0, sy = 0;
    c.ontouchstart = function (e) { var t0 = e.touches[0]; sx = t0.clientX; sy = t0.clientY; movePad(e); };
    c.ontouchmove = function (e) { e.preventDefault(); movePad(e); };
    c.ontouchend = function (e) {
      if (G.game !== 'snake') return;
      var t0 = e.changedTouches[0], dx = t0.clientX - sx, dy = t0.clientY - sy;
      if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
      if (Math.abs(dx) > Math.abs(dy)) turn(dx > 0 ? 1 : -1, 0); else turn(0, dy > 0 ? 1 : -1);
    };
    c.onmousemove = function (e) { if (G.game === 'pong') padFromEvent(e.clientY); };
  }
  function padFromEvent(clientY) {
    var c = $('gcan'); if (!c || !G.pong) return;
    var r = c.getBoundingClientRect();
    var y = (clientY - r.top) / r.height;
    if (G.pongMode === '2p' && y < 0.5) G.pong.left = y * 2;
    else if (G.pongMode === '2p') G.pong.right = (y - 0.5) * 2;
    else G.pong.left = y;
  }
  function movePad(e) { if (G.game === 'pong' && e.touches[0]) padFromEvent(e.touches[0].clientY); }
  function turn(x, y) {
    if (!G.snake) return;
    if (G.snake.dir.x + x === 0 && G.snake.dir.y + y === 0) return;
    G.snake.next = { x: x, y: y };
  }
  document.addEventListener('keydown', function (e) {
    if (S.tab !== 'games') return;
    if (e.keyCode === 37) turn(-1, 0); if (e.keyCode === 39) turn(1, 0); if (e.keyCode === 38) turn(0, -1); if (e.keyCode === 40) turn(0, 1);
    if (e.keyCode === 87) G.keys.w = 1; if (e.keyCode === 83) G.keys.s = 1; if (e.keyCode === 38) G.keys.up = 1; if (e.keyCode === 40) G.keys.dn = 1;
  });
  document.addEventListener('keyup', function (e) {
    if (e.keyCode === 87) G.keys.w = 0; if (e.keyCode === 83) G.keys.s = 0; if (e.keyCode === 38) G.keys.up = 0; if (e.keyCode === 40) G.keys.dn = 0;
  });

  var prev = window.FHX || {};
  window.FHX = prev;
  prev.games = view;
  var oldAfter = prev.after;
  prev.after = function (tab) {
    if (oldAfter) oldAfter(tab);
    if (tab === 'games') { loadScores(); if (G.mode === 'play') { bindCanvas(); arm(); draw(); } }
  };
  var oldClick = prev.click;
  prev.click = function (a, el, id, ev) {
    if (oldClick && oldClick(a, el, id, ev) === true) return true;
    if (a === 'gplay') { G.game = el.getAttribute('data-g'); G.mode = 'play'; if (G.game === 'snake') startSnake(); else startPong(); F.render(); return true; }
    if (a === 'gmenu') { G.mode = 'menu'; F.render(); return true; }
    if (a === 'gagain') { if (G.game === 'snake') startSnake(); else startPong(); F.render(); return true; }
    if (a === 'gsdir') { turn(+el.getAttribute('data-x'), +el.getAttribute('data-y')); return true; }
    if (a === 'gpong') { G.pongMode = el.getAttribute('data-m'); startPong(); F.render(); return true; }
    if (a === 'gdiff') { G.diff = el.getAttribute('data-d'); startPong(); F.render(); return true; }
    return false;
  };
})();
