import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { approxDb, wakeCount } from '../lib/sleep.js';
import { chDayNum, chTask, CH } from '../lib/challenges.js';

test('dB-tallet følger 0–100-nivået', () => {
  assert.equal(approxDb(0), 28);
  assert.equal(approxDb(100), 83);
  assert.equal(approxDb(70), 67);
});

test('Oppvåkninger telles som lydperioder etter stille strekk', () => {
  const quiet = Array.from({ length: 10 }, () => ({ peak: 10 }));
  const loud = [{ peak: 50 }, { peak: 48 }];
  const log = quiet.concat(loud, quiet, loud);
  assert.equal(wakeCount(log), 2);
  assert.equal(wakeCount(loud), 0);
});

test('Dagens utfordring følger samme døgnformel som iPaden', () => {
  assert.equal(CH.length, 24);
  const d = new Date(2026, 11, 26);
  const task = chTask(null, 'no', d);
  assert.equal(task.txt, CH[chDayNum(d) % 24][1].no);
  assert.equal(chTask({ text: 'Eget' }, 'en', d).txt, 'Eget');
});

test('Nettversjonen viser dB, oppvåkninger og ekte steder', () => {
  const live = readFileSync(new URL('../web/live.js', import.meta.url), 'utf8');
  const app = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  assert.match(live, /function approxDb/);
  assert.match(live, /function wakeCount/);
  assert.match(app, /function loadPlaces/);
  assert.match(app, /place_cache/);
  assert.match(app, /overpass-api.de/);
  for (const lang of ['no', 'mk', 'en']) {
    assert.match(live, new RegExp(lang + ':[\\s\\S]*approxDb:'));
    assert.match(app, new RegExp(lang + ':[\\s\\S]*tpNear:'));
  }
});

test('iPhone-appen har Stjernejakten, og Lykta-widgeten ligger klar uten å knekke CI-signering', () => {
  const sky = readFileSync(new URL('../app/(tabs)/sky.js', import.meta.url), 'utf8');
  const hunt = readFileSync(new URL('../components/Hunt.js', import.meta.url), 'utf8');
  const widget = readFileSync(new URL('../widgets/LampWidget.js', import.meta.url), 'utf8');
  const app = readFileSync(new URL('../app.json', import.meta.url), 'utf8');
  const bridge = readFileSync(new URL('../lib/lampWidget.js', import.meta.url), 'utf8');
  assert.match(sky, /saveFind/);
  assert.match(hunt, /hu.title/);
  assert.match(widget, /createWidget\('LampWidget'/);
  assert.equal(/expo-widgets/.test(app), false);
  assert.equal(/require\(/.test(bridge), false);
  assert.match(bridge, /export function syncLampWidget/);
});
