// Tre språk, alltid. Mangler én nøkkel, vises nøkkelen rått på iPad eller telefon.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function parseAssign(src, re) {
  const m = src.match(re);
  assert.ok(m, 'fant ikke tekstblokka');
  return new Function('return ' + m[1])();
}

test('Nett-tekstene D har samme nøkler på norsk, makedonsk og engelsk', () => {
  const D = parseAssign(readFileSync(new URL('../web/app.js', import.meta.url), 'utf8'), /var D = (\{[\s\S]*?\n  \});/);
  const base = Object.keys(D.no);
  assert.ok(base.length > 200);
  for (const lang of ['mk', 'en']) {
    assert.deepEqual(base.filter((k) => D[lang][k] === undefined), [], lang + ' mangler nøkler');
    assert.deepEqual(Object.keys(D[lang]).filter((k) => D.no[k] === undefined), [], lang + ' har ekstra nøkler');
  }
});

test('Kamera-tekstene TX har samme nøkler på alle tre språk', () => {
  const TX = parseAssign(readFileSync(new URL('../web/live.js', import.meta.url), 'utf8'), /var TX = (\{[\s\S]*?\n  \});/);
  const base = Object.keys(TX.no);
  assert.ok(base.length > 80);
  for (const lang of ['mk', 'en']) {
    assert.deepEqual(base.filter((k) => TX[lang][k] === undefined), [], lang);
  }
});

test('App-tekstene i lib/i18n.js har samme nøkler på alle tre språk', () => {
  const D = parseAssign(readFileSync(new URL('../lib/i18n.js', import.meta.url), 'utf8'), /const D = (\{[\s\S]*?\n\});/);
  const base = Object.keys(D.no);
  assert.ok(base.length > 80);
  for (const lang of ['mk', 'en']) {
    assert.deepEqual(base.filter((k) => D[lang][k] === undefined), [], lang + ' mangler');
  }
});

test('Utfordringslista CH har 24 oppdrag på tre språk', () => {
  const src = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  const i = src.indexOf('var CH = [');
  assert.ok(i >= 0);
  const from = src.indexOf('[', i);
  let depth = 0, j = from;
  for (; j < src.length; j++) {
    if (src[j] === '[') depth++;
    else if (src[j] === ']') {
      depth--;
      if (depth === 0) break;
    }
  }
  const CH = new Function('return ' + src.slice(from, j + 1))();
  assert.equal(CH.length, 24);
  for (const row of CH) {
    assert.ok(row[0], 'emoji');
    for (const lang of ['no', 'mk', 'en']) assert.ok(row[1][lang] && row[1][lang].length > 3, lang);
  }
});
