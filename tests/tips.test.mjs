// «Finn på» velger ute/inne/hjemme ut fra værkode. Feil bøtte = piknik i sludd.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { loadFn } = require('./hjelp.js');

const web = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');

function weatherWith(WX) {
  return loadFn(web, 'tipWeather', { WX });
}

test('Uten værdata antas det pent (1)', () => {
  assert.equal(weatherWith({ code: null, t: null })(), 1);
});

test('Sludd, snø og kulde ≤ −3 er kode 3', () => {
  assert.equal(weatherWith({ code: 71, t: 0 })(), 3);
  assert.equal(weatherWith({ code: 85, t: 1 })(), 3);
  assert.equal(weatherWith({ code: 0, t: -3 })(), 3);
  assert.equal(weatherWith({ code: 0, t: -2.9 })(), 1);
});

test('Regn, yr og tåke er vått (2)', () => {
  assert.equal(weatherWith({ code: 61, t: 8 })(), 2);
  assert.equal(weatherWith({ code: 51, t: 8 })(), 2);
  assert.equal(weatherWith({ code: 45, t: 4 })(), 2);
  assert.equal(weatherWith({ code: 95, t: 12 })(), 2);
});

test('Klart og lettskyet er pent (1)', () => {
  assert.equal(weatherWith({ code: 0, t: 12 })(), 1);
  assert.equal(weatherWith({ code: 2, t: 12 })(), 1);
  assert.equal(weatherWith({ code: 3, t: 12 })(), 1);
});

test('TIPS-lista har 40 forslag med tre språk', () => {
  const i = web.indexOf('var TIPS = [');
  assert.ok(i >= 0);
  const from = web.indexOf('[', i);
  let depth = 0, j = from;
  for (; j < web.length; j++) {
    if (web[j] === '[') depth++;
    else if (web[j] === ']') {
      depth--;
      if (depth === 0) break;
    }
  }
  const TIPS = new Function('return ' + web.slice(from, j + 1))();
  assert.equal(TIPS.length, 40);
  for (const x of TIPS) {
    assert.ok(x[0], 'emoji');
    assert.ok(['u', 'i', 'h'].includes(x[1]), 'sted ' + x[1]);
    for (const lang of ['no', 'mk', 'en']) assert.ok(x[5][lang], lang);
  }
});
