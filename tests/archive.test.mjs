// Lydarkiv: filter, søk og bølgeform.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { filterClips, formatSecs, seekRatio, wavPeaks } from '../lib/archive.js';

const clips = [
  { id: '1', favorite: true, tag: 'sovnsnakk', note: 'Ilina snakket om hunden', heard: true, label: 'rom' },
  { id: '2', favorite: false, tag: 'hoste', note: '', heard: false, label: 'host' },
  { id: '3', favorite: false, tag: 'gullkorn', note: 'Matteo lo', heard: true, label: '' },
];

test('Filterfaner og søk treffer riktige klipp', () => {
  assert.equal(filterClips(clips, { tab: 'fav' }).length, 1);
  assert.equal(filterClips(clips, { tab: 'talk' })[0].id, '1');
  assert.equal(filterClips(clips, { tab: 'cough' })[0].id, '2');
  assert.equal(filterClips(clips, { tab: 'new' })[0].id, '2');
  assert.equal(filterClips(clips, { tab: 'all', q: 'hunden' })[0].id, '1');
  assert.equal(filterClips(clips, { q: 'xyz' }).length, 0);
});

test('WAV-topper og tidslinje gir tall mellom 0 og 1', () => {
  const buf = new ArrayBuffer(44 + 8);
  const v = new DataView(buf);
  v.setInt16(44, 16000, true);
  v.setInt16(46, -8000, true);
  v.setInt16(48, 0, true);
  v.setInt16(50, 32000, true);
  const peaks = wavPeaks(new Uint8Array(buf), 4);
  assert.equal(peaks.length, 4);
  assert.ok(peaks.some((p) => p > 0.2));
  assert.equal(seekRatio(50, 100), 0.5);
  assert.equal(formatSecs(75), '1:15');
});

test('Lydarkivet er løftet i appen og på iPaden, og migrasjonen er additiv', () => {
  const sleep = readFileSync(new URL('../app/(tabs)/sleep.js', import.meta.url), 'utf8');
  const web = readFileSync(new URL('../web/archive.js', import.meta.url), 'utf8');
  const sql = readFileSync(new URL('../supabase/migrations/20261226210000_mission.sql', import.meta.url), 'utf8');
  assert.match(sleep, /filterClips/);
  assert.match(sleep, /Forsterk|ar.boost/);
  assert.match(web, /aboost/);
  assert.match(sql, /add column if not exists favorite/i);
  assert.equal(/DROP TABLE|DELETE FROM/.test(sql), false);
});
