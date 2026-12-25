import test from 'node:test';
import assert from 'node:assert/strict';
import { nightList, nightStart, sleepSummary } from '../lib/sleep.js';

const t = key => key;
const minute = (n, peak, coughs = 0) => ({
  at: new Date(2026, 11, 23, 23, n).toISOString(), peak, coughs,
});

test('Natta bytter klokka 12 lokal tid, også over nyttår', () => {
  const noon = +new Date(2027, 0, 1, 12);
  const previous = +new Date(2026, 11, 31, 12);
  assert.equal(nightStart(noon), noon);
  assert.equal(nightStart(noon - 1), previous);
  assert.deepEqual(nightList([{ at: noon - 1 }, { at: previous }], noon), [[noon, 0], [previous, 2]]);
});

test('Kurven husker første topp i bolken, hoster, hull og siste måling', () => {
  const rows = [minute(0, 10), minute(1, 70, 2), minute(2, 70, 1), minute(180, 0)];
  const r = sleepSummary(rows, 1, t);
  assert.equal(r.bins.length, 60);
  assert.deepEqual(r.bins[0], { peak: 70, coughs: 3 });
  assert.equal(r.peakTimes[0], Date.parse(rows[1].at));
  assert.equal(r.peakTimes[1], null);
  assert.equal(r.peakTimes[59], Date.parse(rows[3].at));
  assert.equal(r.title, '3 sleep.coughs · sleep.sound1');
  assert.deepEqual(r.details, ['sleep.loudestAt 23:01']);
  assert.equal(r.end, '02:00');
});

test('Stille periode og grenser samsvarer med rapporten på iPad', () => {
  const rows = Array.from({ length: 21 }, (_, i) => minute(i, i === 20 ? 30 : 28));
  assert.deepEqual(sleepSummary(rows, 0, t).details, ['sleep.slept 23:00']);
  assert.deepEqual(sleepSummary(rows.slice(1), 0, t).details, []);
  assert.deepEqual(sleepSummary(rows.slice(0, 10), 0, t).details, []);
  assert.deepEqual(sleepSummary(rows.slice(0, 11), 0, t).details, ['sleep.slept 23:00']);
});

test('Klipp uten logg får ingen oppdiktet driftstid', () => {
  const r = sleepSummary([], 2, t);
  assert.equal(r.title, '2 sleep.sounds');
  assert.equal(r.start, null);
  assert.equal(r.end, null);
});

test('Sommertid: natta bytter fortsatt kl. 12 lokal tid', () => {
  // 29.3.2026 kl. 02→03 i Norge. 25.10.2026 kl. 03→02.
  const vår = new Date(2026, 2, 29, 2, 30);
  const høst = new Date(2026, 9, 25, 2, 30);
  assert.equal(new Date(nightStart(vår)).getDate(), 28);
  assert.equal(new Date(nightStart(vår)).getHours(), 12);
  assert.equal(new Date(nightStart(høst)).getDate(), 24);
  const middag = new Date(2026, 2, 29, 12, 0);
  assert.equal(nightStart(middag), +middag);
});
