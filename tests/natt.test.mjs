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

test('Stille natt med kurve, uten klipp, blir med i arkivet', () => {
  const today = nightStart(new Date(2026, 11, 26, 8, 0));
  const quiet = new Date(2026, 11, 24, 23, 10).toISOString();
  const nights = nightList([], today, [{ at: quiet }]);
  assert.equal(nights.some(([start]) => start === nightStart(quiet)), true);
});

test('Høyeste lyd vises bare når toppen er over 30', () => {
  const rad = (peak) => [{ at: new Date(2026, 11, 25, 23, 10).toISOString(), peak, coughs: 0 }];
  assert.deepEqual(sleepSummary(rad(30), 0, t).details, []);
  assert.deepEqual(sleepSummary(rad(31), 0, t).details, ['sleep.loudestAt 23:10 · ≈ 45 dB']);
});
