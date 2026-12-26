// Nye nøkler må finnes på norsk, makedonsk og engelsk – ellers vises nøkkelen rå.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function lastD(src, start) {
  const blokk = src.match(start);
  assert.ok(blokk, 'fant ikke tekstene');
  return new Function('return ' + blokk[0].replace(/^[\s\S]*?=\s*/, '').replace(/;$/, ''))();
}

test('iPhone-tekstene har samme nøkler på alle tre språk', () => {
  const src = readFileSync(new URL('../lib/i18n.js', import.meta.url), 'utf8');
  const D = lastD(src, /^const D = \{[\s\S]*?\n\};/m);
  const base = Object.keys(D.no);
  for (const k of ['lists.hub', 'dn.tab', 'ch.tab', 'tp.tab', 'chat.sendFail', 'ob.joinedOther', 'ob.joinAs', 'lists.shopDone', 'lists.todoDone']) {
    assert.ok(D.no[k], 'mangler ' + k);
  }
  for (const lang of ['mk', 'en']) {
    const mangler = base.filter((k) => D[lang][k] === undefined);
    assert.deepEqual(mangler, [], lang + ' mangler: ' + mangler.join(', '));
  }
});

test('Nett-hilsenen har natt på alle tre språk', () => {
  const src = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  const D = lastD(src, / {2}var D = \{[\s\S]*?\n {2}\};/);
  for (const lang of ['no', 'mk', 'en']) assert.ok(D[lang].night, lang + ' mangler night');
});

test('Søvnfeil på iPad finnes på alle tre språk', () => {
  const src = readFileSync(new URL('../web/live.js', import.meta.url), 'utf8');
  for (const lang of ['no', 'mk', 'en']) {
    assert.match(src, new RegExp(lang + ':[\\s\\S]*sleepErr:'));
  }
});
