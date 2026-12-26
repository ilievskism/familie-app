import test from 'node:test';
import assert from 'node:assert/strict';
import { cacheFresh, cacheKey, distM, formatDist, overpassQuery, parsePlaces, PLACE_TTL_MS } from '../lib/places.js';

test('Overpass-spørringen er liten og har timeout', () => {
  const q = overpassQuery('playground', 59.91, 10.75);
  assert.match(q, /timeout:8/);
  assert.match(q, /leisure"="playground"/);
  assert.match(q, /around:2500,59.91,10.75/);
  assert.match(q, /out 8/);
});

test('Cache varer ei uke, og nøkkelen rundes til to desimaler', () => {
  assert.equal(cacheKey(59.9139, 10.7522, 'park'), '59.91,10.75:park');
  const now = Date.parse('2026-12-26T12:00:00Z');
  assert.equal(cacheFresh('2026-12-20T12:00:00Z', now), true);
  assert.equal(cacheFresh('2026-12-18T12:00:00Z', now), false);
  assert.equal(PLACE_TTL_MS, 7 * 86400000);
});

test('Bare navngitte steder kommer med, nærmest først', () => {
  const json = { elements: [
    { lat: 59.92, lon: 10.76, tags: { name: 'Langt unna' } },
    { lat: 59.911, lon: 10.751, tags: { name: 'Bjørnsletta lekeplass' } },
    { lat: 59.91, lon: 10.75, tags: {} },
  ] };
  const places = parsePlaces(json, 59.91, 10.75);
  assert.equal(places.length, 2);
  assert.equal(places[0].name, 'Bjørnsletta lekeplass');
  assert.ok(places[0].m < places[1].m);
  assert.equal(formatDist(800), '800 m');
  assert.equal(formatDist(1500), '1.5 km');
  assert.ok(distM(59.91, 10.75, 59.91, 10.75) === 0);
});
