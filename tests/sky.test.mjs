// Tester regnestykkene bak «Himmelen i kveld» (web/sky.js).
// Fasiten er kontrollert mot astronomy-engine 2.1.19 (MIT) 25.12.2026 – se toppen av web/sky.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

globalThis.window = {};
new Function(readFileSync(new URL('../web/sky.js', import.meta.url), 'utf8')).call(globalThis);
const SKY = globalThis.window.SKY;
// lib/sky.js er laget fra web/sky.js, og brukes av iPhone-appen
const APP = await import('../lib/sky.js');

const OSLO = [59.91, 10.75];
const OHRID = [41.1172, 20.8016];
const TROMSO = [69.65, 18.96];

// Fasit: høyde og retning fra astronomy-engine, uten lysbrytning i lufta.
const FASIT = [
  ['sun', OSLO, '2026-12-25T11:00:00Z', 6.63, 176.07],
  ['moon', OSLO, '2026-12-25T20:00:00Z', 24.77, 89.63],
  ['jupiter', OHRID, '2026-12-25T20:00:00Z', 5.73, 77.14],
  ['saturn', OHRID, '2026-12-25T20:00:00Z', 31.83, 238.93],
  ['venus', TROMSO, '2027-03-14T18:00:00Z', -31.67, 316.63],
];

test('Høyde og retning stemmer med astronomy-engine innen 0,2 grader', () => {
  for (const [id, [lat, lon], iso, alt, az] of FASIT) {
    const r = SKY.look(id, lat, lon, new Date(iso));
    assert.ok(Math.abs(r.alt - alt) < 0.2, `${id} høyde ${r.alt.toFixed(2)} mot ${alt}`);
    const d = Math.abs(((r.az - az + 540) % 360) - 180);
    assert.ok(d < 0.2, `${id} retning ${r.az.toFixed(2)} mot ${az}`);
  }
});

test('Månefasen er riktig på kjente ny- og fullmåner', () => {
  // Nymåne 7.1.2027 kl. 20:25 UT, fullmåne 22.1.2027 kl. 12:18 UT
  assert.ok(SKY.moonPhase(new Date('2027-01-07T20:25:00Z')).lit < 0.01);
  assert.ok(SKY.moonPhase(new Date('2027-01-22T12:18:00Z')).lit > 0.99);
  // Voksende mellom ny og full, minkende etterpå
  assert.equal(SKY.moonPhase(new Date('2027-01-14T00:00:00Z')).waxing, true);
  assert.equal(SKY.moonPhase(new Date('2027-01-28T00:00:00Z')).waxing, false);
});

test('Natta finnes om vinteren og mangler i midnattssola', () => {
  const vinter = SKY.darkness(OSLO[0], OSLO[1], new Date('2026-12-25T15:00:00Z'));
  assert.ok(vinter, 'Oslo skal ha mørke i julen');
  assert.ok(vinter.end > vinter.start);
  assert.equal(SKY.darkness(TROMSO[0], TROMSO[1], new Date('2027-06-20T15:00:00Z')), null);
});

test('Samme natt uansett om du ser kl. 22 eller kl. 02', () => {
  const kveld = SKY.darkness(OSLO[0], OSLO[1], new Date(2026, 11, 25, 22, 0));
  const natt = SKY.darkness(OSLO[0], OSLO[1], new Date(2026, 11, 26, 2, 0));
  assert.equal(+kveld.start, +natt.start);
  // Ser du om formiddagen, er det kvelden som kommer som gjelder
  const morgen = SKY.darkness(OSLO[0], OSLO[1], new Date(2026, 11, 26, 11, 30));
  assert.ok(morgen.start > natt.end);
});

test('Jupiter står høyest midt på natta, og «best» finner vinduet', () => {
  const b = SKY.best('jupiter', OSLO[0], OSLO[1], new Date(2026, 11, 25, 18, 0), 15);
  assert.ok(b && b.up, 'Jupiter skal være oppe');
  assert.ok(b.top.alt > 30);
  assert.ok(b.top.az > 160 && b.top.az < 200, 'kulminerer i sør');
  assert.ok(b.from <= b.top.at && b.top.at <= b.to);
});

test('iPhone-appen og iPaden regner likt', () => {
  const steder = [OSLO, OHRID, TROMSO];
  const tider = ['2026-12-25T20:00:00Z', '2027-03-14T22:30:00Z', '2027-07-02T01:00:00Z'];
  const ting = ['sun', 'moon', ...APP.PLANETS, { ra: 10.685, dec: 41.269 }];
  for (const iso of tider) {
    for (const [lat, lon] of steder) {
      for (const id of ting) {
        const a = SKY.look(id, lat, lon, new Date(iso));
        const b = APP.look(id, lat, lon, new Date(iso));
        assert.ok(Math.abs(a.alt - b.alt) < 1e-9 && Math.abs(a.az - b.az) < 1e-9,
          'ulik h\u00f8yde/retning for ' + JSON.stringify(id) + ' ' + iso);
      }
    }
  }
  assert.equal(SKY.moonPhase(new Date('2027-01-22T12:18:00Z')).lit, APP.moonPhase(new Date('2027-01-22T12:18:00Z')).lit);
});

test('Katalogen har navn og fakta p\u00e5 alle tre spr\u00e5k', () => {
  assert.equal(APP.OBJECTS.length, 16);
  for (const o of APP.OBJECTS) {
    for (const lang of ['no', 'mk', 'en']) {
      assert.ok(o.n[lang] && o.n[lang].length > 1, 'mangler navn ' + lang);
      assert.ok(o.f[lang] && o.f[lang].length > 20, 'mangler fakta ' + lang);
    }
    assert.ok(o.e, 'mangler emoji');
  }
});

test('Alle tekstn\u00f8kler finnes p\u00e5 norsk, makedonsk og engelsk', () => {
  const src = readFileSync(new URL('../lib/i18n.js', import.meta.url), 'utf8');
  const blokk = src.match(/^const D = \{[\s\S]*?\n\};/m);
  assert.ok(blokk, 'fant ikke tekstene');
  // eslint-disable-next-line no-new-func
  const D = new Function('return ' + blokk[0].replace(/^const D = /, '').replace(/;$/, ''))();
  const base = Object.keys(D.no);
  assert.ok(base.filter((k) => k.startsWith('sky.')).length > 40, 'mangler sky-n\u00f8kler');
  for (const lang of ['mk', 'en']) {
    const mangler = base.filter((k) => D[lang][k] === undefined);
    assert.deepEqual(mangler, [], lang + ' mangler: ' + mangler.join(', '));
  }
});

test('Himmelbilder f\u00e5r samme n\u00f8kkel i appen og p\u00e5 iPaden', async () => {
  // Et bilde knyttet til Andromeda p\u00e5 iPaden m\u00e5 finnes igjen i iPhone-appen.
  // Begge regner ut n\u00f8kkelen selv, s\u00e5 de m\u00e5 gi n\u00f8yaktig samme streng.
  const web = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  const linje = web.match(/function skyKey\(o\) \{[^\n]*\}/);
  assert.ok(linje, 'fant ikke skyKey i web/app.js');
  // eslint-disable-next-line no-new-func
  const webKey = new Function(linje[0] + '; return skyKey;')();

  const komp = readFileSync(new URL('../components/Photo.js', import.meta.url), 'utf8');
  const appLinje = komp.match(/export function skyKey\(o\) \{[\s\S]*?\n\}/);
  assert.ok(appLinje, 'fant ikke skyKey i components/Photo.js');
  // eslint-disable-next-line no-new-func
  const appKey = new Function(appLinje[0].replace('export ', '') + '; return skyKey;')();

  const sett = new Set();
  for (const o of APP.OBJECTS) {
    const a = webKey(o);
    const b = appKey(o);
    assert.equal(a, b, 'ulik n\u00f8kkel for ' + o.n.no);
    assert.ok(a && a.length <= 40, 'n\u00f8kkelen m\u00e5 passe i kolonnen: ' + a);
    assert.ok(!sett.has(a), 'to objekter deler n\u00f8kkel: ' + a);
    sett.add(a);
  }
  assert.equal(sett.size, 16);
});

test('Album-tekstene finnes p\u00e5 alle tre spr\u00e5k, begge steder', () => {
  const appSrc = readFileSync(new URL('../lib/i18n.js', import.meta.url), 'utf8');
  const appBlokk = appSrc.match(/^const D = \{[\s\S]*?\n\};/m);
  // eslint-disable-next-line no-new-func
  const appD = new Function('return ' + appBlokk[0].replace(/^const D = /, '').replace(/;$/, ''))();
  const alKeys = Object.keys(appD.no).filter((k) => k.startsWith('al.'));
  assert.ok(alKeys.length >= 15, 'for f\u00e5 album-n\u00f8kler i appen');
  for (const lang of ['mk', 'en']) {
    for (const k of alKeys) assert.ok(appD[lang][k], lang + ' mangler ' + k);
  }

  const webSrc = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  const webBlokk = webSrc.match(/ {2}var D = \{[\s\S]*?\n {2}\};/);
  // eslint-disable-next-line no-new-func
  const webD = new Function('return ' + webBlokk[0].replace(/^ {2}var D = /, '').replace(/;$/, ''))();
  const webAl = Object.keys(webD.no).filter((k) => k.startsWith('al') && k[2] === k[2].toUpperCase());
  assert.ok(webAl.length >= 15, 'for f\u00e5 album-n\u00f8kler i nettversjonen');
  for (const lang of ['mk', 'en']) {
    for (const k of webAl) assert.ok(webD[lang][k], 'nettversjonen: ' + lang + ' mangler ' + k);
  }
});
