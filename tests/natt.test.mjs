// Søvn-natt går fra kl. 12 til kl. 12. Blandes den med kalenderdøgnet, havner
// klipp fra kl. 02 på feil natt – og det syns først neste morgen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { nightStart, nightList, clockTime, sleepSummary } from '../lib/sleep.js';

const require = createRequire(import.meta.url);
const { loadFn } = require('./hjelp.js');

const live = readFileSync(new URL('../web/live.js', import.meta.url), 'utf8');
const webApp = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
const ymd = loadFn(webApp, 'ymd');
const nightKey = loadFn(live, 'nightKey', { F: { ymd } });
const nightFrom = loadFn(live, 'nightFrom');

const t = (key) => key;

test('nightKey på iPad og nightStart i appen peker på samme natt', () => {
  const prover = [
    new Date(2026, 11, 25, 11, 59),
    new Date(2026, 11, 25, 12, 0),
    new Date(2026, 11, 25, 23, 10),
    new Date(2026, 11, 26, 0, 5),
    new Date(2026, 11, 26, 2, 14),
    new Date(2027, 0, 1, 3, 0),
    new Date(2026, 2, 29, 2, 30),
    new Date(2026, 9, 25, 2, 30),
  ];
  for (const d of prover) {
    const start = nightStart(d);
    const key = nightKey(d);
    assert.equal(ymd(new Date(start)), key, d.toString());
    assert.equal(+nightFrom(key), start, 'nightFrom ' + key);
  }
});

test('Kl. 02 natt til 1. januar hører til nyttårsaften', () => {
  const nytt = new Date(2027, 0, 1, 2, 14);
  assert.equal(nightKey(nytt), '2026-12-31');
  assert.equal(ymd(new Date(nightStart(nytt))), '2026-12-31');
});

test('clockTime padder timer og minutter', () => {
  assert.equal(clockTime(new Date(2026, 11, 25, 2, 4).toISOString()), '02:04');
  assert.equal(clockTime(new Date(2026, 11, 25, 23, 0).toISOString()), '23:00');
});

test('Høyeste lyd vises bare når toppen er over 30', () => {
  const rad = (peak) => [{ at: new Date(2026, 11, 25, 23, 10).toISOString(), peak, coughs: 0 }];
  assert.deepEqual(sleepSummary(rad(30), 0, t).details, []);
  assert.deepEqual(sleepSummary(rad(31), 0, t).details, ['sleep.loudestAt 23:10']);
});

test('Hoster summeres på tvers av minutter', () => {
  const rows = [
    { at: new Date(2026, 11, 25, 23, 0).toISOString(), peak: 10, coughs: 2 },
    { at: new Date(2026, 11, 25, 23, 1).toISOString(), peak: 12, coughs: 3 },
  ];
  const r = sleepSummary(rows, 0, t);
  assert.equal(r.coughs, 5);
  assert.equal(r.title, '5 sleep.coughs');
});

test('Siste bolk tar siste måling, også når kurven er ett minutt', () => {
  const rows = [{ at: new Date(2026, 11, 25, 23, 0).toISOString(), peak: 44, coughs: 0 }];
  const r = sleepSummary(rows, 0, t);
  assert.equal(r.bins.length, 60);
  assert.equal(r.bins[0].peak, 44);
  assert.equal(r.start, '23:00');
  assert.equal(r.end, '23:00');
});

test('nightList teller klipp per natt og har alltid med «i natt»', () => {
  const today = nightStart(new Date(2026, 11, 26, 8, 0));
  const clips = [
    { at: new Date(2026, 11, 26, 2, 0).toISOString() },
    { at: new Date(2026, 11, 25, 23, 0).toISOString() },
    { at: new Date(2026, 11, 24, 22, 0).toISOString() },
  ];
  const liste = nightList(clips, today);
  assert.equal(liste[0][0], today);
  const kart = Object.fromEntries(liste);
  assert.equal(kart[today], 2);
  assert.equal(kart[nightStart(new Date(2026, 11, 24, 22, 0))], 1);
});

test('Utfordringen avsløres kl. 20 lokal tid, ikke ved midnatt', () => {
  assert.match(webApp, /var CH_HOUR = 20/);
  assert.match(webApp, /new Date\(\)\.getHours\(\) >= CH_HOUR/);
});

test('iPad-rapporten bruker samme ro-terskel som lib/sleep.js', () => {
  assert.match(live, /peak > 28/);
  assert.match(live, /1200000/);
  assert.match(live, /L\.length - j > 10/);
  const app = readFileSync(new URL('../lib/sleep.js', import.meta.url), 'utf8');
  assert.match(app, /peak <= 28/);
  assert.match(app, /20 \* 60000/);
  assert.match(app, /log\.length - 10/);
});
