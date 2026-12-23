/* Liten QR-kode-lager. Lager koden på enheten selv – ingen nett, ingen biblioteker.
   Byte-modus, feilrettingsnivå M, versjon 1–6 (opptil 108 tegn). Holder godt for invitasjonslenka.
   Regler for gammel Safari: ingen ?. eller ??, bare var og function. */
(function () {
  'use strict';

  // ---- Regnestykker i GF(256), som QR bruker til feilretting
  var EXP = [], LOG = [];
  (function () {
    var x = 1, i;
    for (i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11d; }
    for (i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();
  function mul(a, b) { return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]]; }
  function polyMul(a, b) {
    var r = [], i, j;
    for (i = 0; i < a.length + b.length - 1; i++) r[i] = 0;
    for (i = 0; i < a.length; i++) for (j = 0; j < b.length; j++) r[i + j] ^= mul(a[i], b[j]);
    return r;
  }
  function rsPoly(n) { var g = [1], i; for (i = 0; i < n; i++) g = polyMul(g, [1, EXP[i]]); return g; }
  function ecBytes(data, n) {
    var g = rsPoly(n), res = data.slice(), i, j, c;
    for (i = 0; i < n; i++) res.push(0);
    for (i = 0; i < data.length; i++) {
      c = res[i];
      if (c === 0) continue;
      for (j = 1; j < g.length; j++) res[i + j] ^= mul(g[j], c);
    }
    return res.slice(data.length);
  }

  // ---- Tabell for feilrettingsnivå M: [datategn, feilrettingstegn per blokk, blokker]
  var CAP = {
    1: [16, 10, [[1, 16]]],
    2: [28, 16, [[1, 28]]],
    3: [44, 26, [[1, 44]]],
    4: [64, 18, [[2, 32]]],
    5: [86, 24, [[2, 43]]],
    6: [108, 16, [[4, 27]]]
  };
  var ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34] };

  function bytesOf(text) {
    // UTF-8
    var out = [], i, c;
    for (i = 0; i < text.length; i++) {
      c = text.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) { out.push(0xc0 | (c >> 6), 0x80 | (c & 63)); }
      else { out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 63), 0x80 | (c & 63)); }
    }
    return out;
  }

  function build(text) {
    var data = bytesOf(text), v, cap;
    // Modus (4 bit) og lengde (8 bit) tar plass selv, så to tegn går alltid bort
    for (v = 1; v <= 6; v++) if (data.length + 2 <= CAP[v][0]) break;
    if (v > 6) return null;                       // over 106 tegn – da viser vi bare koden
    cap = CAP[v];

    // Bitstrøm: modus 0100, lengde (8 bit), data, avslutning, fyll
    var bits = [], i, j, k;
    function push(val, n) { for (var b = n - 1; b >= 0; b--) bits.push((val >> b) & 1); }
    push(4, 4); push(data.length, 8);
    for (i = 0; i < data.length; i++) push(data[i], 8);
    for (i = 0; i < 4 && bits.length < cap[0] * 8; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    var words = [];
    for (i = 0; i < bits.length; i += 8) { var w = 0; for (j = 0; j < 8; j++) w = (w << 1) | bits[i + j]; words.push(w); }
    var pad = [0xEC, 0x11], p = 0;
    while (words.length < cap[0]) { words.push(pad[p % 2]); p++; }

    // Del i blokker, legg på feilretting, og flett dem sammen slik QR krever
    var blocks = [], at = 0;
    for (i = 0; i < cap[2].length; i++) for (j = 0; j < cap[2][i][0]; j++) {
      var d = words.slice(at, at + cap[2][i][1]); at += cap[2][i][1];
      blocks.push({ d: d, e: ecBytes(d, cap[1]) });
    }
    var out = [], maxD = 0, maxE = cap[1];
    for (i = 0; i < blocks.length; i++) if (blocks[i].d.length > maxD) maxD = blocks[i].d.length;
    for (i = 0; i < maxD; i++) for (j = 0; j < blocks.length; j++) if (i < blocks[j].d.length) out.push(blocks[j].d[i]);
    for (i = 0; i < maxE; i++) for (j = 0; j < blocks.length; j++) out.push(blocks[j].e[i]);

    // ---- Tegn rutenettet
    var n = 17 + 4 * v, m = [], used = [];
    for (i = 0; i < n; i++) { m[i] = []; used[i] = []; for (j = 0; j < n; j++) { m[i][j] = 0; used[i][j] = 0; } }
    function set(r, c, val) { m[r][c] = val; used[r][c] = 1; }
    function finder(r, c) {
      for (var dr = -1; dr <= 7; dr++) for (var dc = -1; dc <= 7; dc++) {
        var rr = r + dr, cc = c + dc;
        if (rr < 0 || cc < 0 || rr >= n || cc >= n) continue;
        var on = (dr >= 0 && dr <= 6 && (dc === 0 || dc === 6)) || (dc >= 0 && dc <= 6 && (dr === 0 || dr === 6)) || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4);
        set(rr, cc, on ? 1 : 0);
      }
    }
    finder(0, 0); finder(0, n - 7); finder(n - 7, 0);
    for (i = 8; i < n - 8; i++) { set(6, i, i % 2 === 0 ? 1 : 0); set(i, 6, i % 2 === 0 ? 1 : 0); }
    var al = ALIGN[v];
    for (i = 0; i < al.length; i++) for (j = 0; j < al.length; j++) {
      var ar = al[i], ac = al[j];
      if ((ar <= 8 && ac <= 8) || (ar <= 8 && ac >= n - 9) || (ar >= n - 9 && ac <= 8)) continue;
      for (var dr2 = -2; dr2 <= 2; dr2++) for (var dc2 = -2; dc2 <= 2; dc2++)
        set(ar + dr2, ac + dc2, (Math.abs(dr2) === 2 || Math.abs(dc2) === 2 || (dr2 === 0 && dc2 === 0)) ? 1 : 0);
    }
    set(n - 8, 8, 1);                                  // alltid mørk rute
    for (i = 0; i <= 8; i++) { if (!used[8][i]) used[8][i] = 1; if (!used[i][8]) used[i][8] = 1; }
    for (i = 0; i < 8; i++) { used[8][n - 1 - i] = 1; used[n - 1 - i][8] = 1; }

    // ---- Legg inn dataene i siksak, test alle åtte masker og velg den peneste
    function place(mask) {
      var mm = [], r, c;
      for (r = 0; r < n; r++) { mm[r] = []; for (c = 0; c < n; c++) mm[r][c] = m[r][c]; }
      var bi = 0, up = true, col;
      for (col = n - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (var t = 0; t < n; t++) {
          r = up ? n - 1 - t : t;
          for (var s = 0; s < 2; s++) {
            c = col - s;
            if (used[r][c]) continue;
            var bit = 0;
            if (bi < out.length * 8) bit = (out[bi >> 3] >> (7 - (bi & 7))) & 1;
            bi++;
            var inv = mask === 0 ? ((r + c) % 2 === 0) : mask === 1 ? (r % 2 === 0) : mask === 2 ? (c % 3 === 0)
              : mask === 3 ? ((r + c) % 3 === 0) : mask === 4 ? ((Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0)
              : mask === 5 ? (((r * c) % 2) + ((r * c) % 3) === 0) : mask === 6 ? ((((r * c) % 2) + ((r * c) % 3)) % 2 === 0)
              : ((((r + c) % 2) + ((r * c) % 3)) % 2 === 0);
            mm[r][c] = inv ? bit ^ 1 : bit;
          }
        }
        up = !up;
      }
      // Formatinformasjon: nivå M (00) + maske, med BCH-sikring
      var fmt = (0 << 3) | mask, d2 = fmt << 10, g2 = 0x537;
      for (var b = 14; b >= 10; b--) if ((d2 >> b) & 1) d2 ^= g2 << (b - 10);
      var f = ((fmt << 10) | d2) ^ 0x5412;
      for (i = 0; i < 15; i++) {
        var fb = (f >> i) & 1;
        if (i < 6) mm[i][8] = fb; else if (i < 8) mm[i + 1][8] = fb; else mm[n - 15 + i][8] = fb;
      }
      for (i = 0; i < 15; i++) {
        var fb2 = (f >> i) & 1;
        if (i < 8) mm[8][n - 1 - i] = fb2; else if (i < 9) mm[8][7] = fb2; else mm[8][14 - i] = fb2;
      }
      mm[n - 8][8] = 1;
      return mm;
    }
    function penalty(mm) {
      var sc = 0, r, c, run, dark = 0;
      for (r = 0; r < n; r++) { run = 1; for (c = 1; c < n; c++) { if (mm[r][c] === mm[r][c - 1]) { run++; if (run === 5) sc += 3; else if (run > 5) sc++; } else run = 1; } }
      for (c = 0; c < n; c++) { run = 1; for (r = 1; r < n; r++) { if (mm[r][c] === mm[r - 1][c]) { run++; if (run === 5) sc += 3; else if (run > 5) sc++; } else run = 1; } }
      for (r = 0; r < n - 1; r++) for (c = 0; c < n - 1; c++) if (mm[r][c] === mm[r][c + 1] && mm[r][c] === mm[r + 1][c] && mm[r][c] === mm[r + 1][c + 1]) sc += 3;
      var pat = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
      for (r = 0; r < n; r++) for (c = 0; c + 11 <= n; c++) {
        var ok1 = true, ok2 = true;
        for (i = 0; i < 11; i++) { if (mm[r][c + i] !== pat[i]) ok1 = false; if (mm[r][c + i] !== pat[10 - i]) ok2 = false; }
        if (ok1 || ok2) sc += 40;
      }
      for (c = 0; c < n; c++) for (r = 0; r + 11 <= n; r++) {
        var ok3 = true, ok4 = true;
        for (i = 0; i < 11; i++) { if (mm[r + i][c] !== pat[i]) ok3 = false; if (mm[r + i][c] !== pat[10 - i]) ok4 = false; }
        if (ok3 || ok4) sc += 40;
      }
      for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (mm[r][c]) dark++;
      sc += Math.floor(Math.abs(dark * 100 / (n * n) - 50) / 5) * 10;
      return sc;
    }
    var best = null, bestSc = Infinity;
    for (k = 0; k < 8; k++) { var cand = place(k), sc2 = penalty(cand); if (sc2 < bestSc) { bestSc = sc2; best = cand; } }
    return best;
  }

  // Tegner koden som én SVG – lett for en gammel iPad, og knivskarp i alle størrelser
  function svg(text) {
    var m = build(text);
    if (!m) return '';
    var n = m.length, q = 4, size = n + q * 2, d = '', r, c;
    for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (m[r][c]) d += 'M' + (c + q) + ' ' + (r + q) + 'h1v1h-1z';
    return '<svg class="qr" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + size + ' ' + size + '" shape-rendering="crispEdges" role="img" aria-label="QR">' +
      '<rect width="' + size + '" height="' + size + '" fill="#fff"/><path d="' + d + '" fill="#000"/></svg>';
  }

  window.QR = { svg: svg, build: build };
})();
