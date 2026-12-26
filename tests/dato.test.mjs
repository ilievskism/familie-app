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
const tvToday = loadFn(web, 'tvToday', { ymd });
const tvTomorrow = loadFn(web, 'tvTomorrow', { ymd });
const isNight = loadFn(web, 'isNight');
const dayPart = loadFn(web, 'dayPart');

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

test('tvTomorrow er neste lokale kalenderdag, også over nyttår og sommertid', () => {
  const ekte = Date;
  const kvelder = [
    [new Date(2026, 2, 28, 23, 30), '2026-03-29'],
    [new Date(2026, 9, 24, 23, 30), '2026-10-25'],
    [new Date(2026, 11, 31, 23, 30), '2027-01-01'],
  ];
  try {
    for (const [naa, fasit] of kvelder) {
      global.Date = class extends ekte {
        constructor(...a) { super(...(a.length ? a : [naa])); }
        static now() { return naa.getTime(); }
      };
      assert.equal(tvTomorrow(), fasit, naa.toString());
    }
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

test('Hilsen følger morgen, dag, kveld og natt', () => {
  const ekte = Date;
  const ved = (h) => {
    const naa = new Date(2026, 11, 25, h, 0);
    global.Date = class extends ekte {
      constructor(...a) { super(...(a.length ? a : [naa])); }
    };
    return dayPart();
  };
  try {
    assert.equal(ved(4), 'night');
    assert.equal(ved(8), 'morning');
    assert.equal(ved(12), 'day');
    assert.equal(ved(19), 'evening');
    assert.equal(ved(22), 'night');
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
  assert.match(tv, /setDate\(tmr\.getDate\(\) \+ 1\)/);
});
