// Dato, kalenderdag og «i morgen» – lett å ødelegge, vanskelig å se.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { loadFn } = require('./hjelp.js');

const web = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
const ymd = loadFn(web, 'ymd');
const parseDay = loadFn(web, 'parseDay');
const chDayNum = loadFn(web, 'chDayNum');
const tvToday = loadFn(web, 'tvToday', { ymd });
const tvTomorrow = loadFn(web, 'tvTomorrow', { ymd });
const tipSeason = loadFn(web, 'tipSeason');
const isNight = loadFn(web, 'isNight');

test('ymd bruker lokal dato, med ledende null', () => {
  assert.equal(ymd(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
  assert.equal(ymd(new Date(2026, 11, 31, 0, 0)), '2026-12-31');
  assert.equal(ymd(new Date(2027, 0, 1, 0, 0)), '2027-01-01');
});

test('parseDay gir lokal midnatt, ikke UTC-kvelden før', () => {
  const d = parseDay('2026-12-25');
  assert.equal(d.getFullYear(), 2026);
  assert.equal(d.getMonth(), 11);
  assert.equal(d.getDate(), 25);
  assert.equal(d.getHours(), 0);
});

test('chDayNum er samme tall hele den lokale dagen, og hopper 1 ved midnatt', () => {
  const morgen = new Date(2026, 11, 25, 0, 0, 1);
  const kveld = new Date(2026, 11, 25, 23, 59, 59);
  const neste = new Date(2026, 11, 26, 0, 0, 1);
  const ekte = Date;
  try {
    global.Date = class extends ekte {
      constructor(...a) { super(...(a.length ? a : [morgen])); }
      static UTC(...a) { return ekte.UTC(...a); }
      static now() { return morgen.getTime(); }
    };
    const a = chDayNum();
    global.Date = class extends ekte {
      constructor(...a) { super(...(a.length ? a : [kveld])); }
      static UTC(...a) { return ekte.UTC(...a); }
      static now() { return kveld.getTime(); }
    };
    const b = chDayNum();
    global.Date = class extends ekte {
      constructor(...a) { super(...(a.length ? a : [neste])); }
      static UTC(...a) { return ekte.UTC(...a); }
      static now() { return neste.getTime(); }
    };
    const c = chDayNum();
    assert.equal(a, b);
    assert.equal(c, a + 1);
    assert.equal(a, Math.round(ekte.UTC(2026, 11, 25) / 864e5));
  } finally {
    global.Date = ekte;
  }
});

test('tvToday er lokal kalenderdag', () => {
  const ekte = Date;
  const naa = new Date(2026, 11, 25, 22, 15);
  try {
    global.Date = class extends ekte {
      constructor(...a) { super(...(a.length ? a : [naa])); }
      static now() { return naa.getTime(); }
    };
    assert.equal(tvToday(), '2026-12-25');
  } finally {
    global.Date = ekte;
  }
});

test('tvTomorrow skal være neste lokale kalenderdag, også over nyttår', () => {
  const ekte = Date;
  const naa = new Date(2026, 11, 31, 23, 30);
  try {
    global.Date = class extends ekte {
      constructor(...a) { super(...(a.length ? a : [naa])); }
      static now() { return naa.getTime(); }
    };
    assert.equal(tvTomorrow(), '2027-01-01');
  } finally {
    global.Date = ekte;
  }
});

test('Riktig «i morgen» er setDate(+1), ikke +24 timer – fasit for R19/R20', () => {
  // tvTomorrow() bruker i dag Date.now()+864e5. I Oslo 28.3.2026 kl. 23:30
  // blir det 30.3, ikke 29.3. Når Claude/Astra tar R19/R20, bytt kallet under
  // til tvTomorrow() og behold de samme tre kveldene.
  const kvelder = [
    new Date(2026, 2, 28, 23, 30),
    new Date(2026, 9, 24, 23, 30),
    new Date(2026, 11, 31, 23, 30),
  ];
  const fasit = ['2026-03-29', '2026-10-25', '2027-01-01'];
  kvelder.forEach((naa, i) => {
    const d = new Date(naa);
    d.setDate(d.getDate() + 1);
    assert.equal(ymd(d), fasit[i], naa.toString());
  });
});

test('tipSeason: vinter nov–mar, vår apr–mai, sommer jun–aug, høst sep–okt', () => {
  const ekte = Date;
  const sjekk = (mnd, forventet) => {
    const naa = new Date(2026, mnd, 15, 12);
    global.Date = class extends ekte {
      constructor(...a) { super(...(a.length ? a : [naa])); }
    };
    assert.equal(tipSeason(), forventet, 'måned ' + (mnd + 1));
  };
  try {
    sjekk(0, 1); sjekk(2, 1); sjekk(3, 2); sjekk(4, 2);
    sjekk(5, 3); sjekk(7, 3); sjekk(8, 4); sjekk(9, 4); sjekk(10, 1);
  } finally {
    global.Date = ekte;
  }
});

test('Tema-natt er 19–07, ikke 18 og ikke 08', () => {
  const ekte = Date;
  const ved = (h) => {
    const naa = new Date(2026, 11, 25, h, 0);
    global.Date = class extends ekte {
      constructor(...a) { super(...(a.length ? a : [naa])); }
    };
    return isNight();
  };
  try {
    assert.equal(ved(6), true);
    assert.equal(ved(7), false);
    assert.equal(ved(18), false);
    assert.equal(ved(19), true);
    assert.equal(ved(23), true);
  } finally {
    global.Date = ekte;
  }
});

test('iPhone-kalender og i kveld bruker samme ymd-form som nettet', () => {
  const cal = readFileSync(new URL('../app/(tabs)/calendar.js', import.meta.url), 'utf8');
  const tv = readFileSync(new URL('../app/(tabs)/tonight.js', import.meta.url), 'utf8');
  const fam = readFileSync(new URL('../lib/family.js', import.meta.url), 'utf8');
  for (const src of [cal, tv, fam]) {
    assert.match(src, /getFullYear\(\).+getMonth\(\) \+ 1.+padStart\(2, '0'\).+getDate\(\).+padStart\(2, '0'\)/);
  }
});
