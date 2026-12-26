// Hjem på iPhone: bunnmeny med safe area, kort som holder seg innenfor skjermen, fornavn.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { loadFn } = require('./hjelp.js');

test('Fanelinja bruker safe area og låser ikke høyden til 58 px', () => {
  const src = readFileSync(new URL('../app/(tabs)/_layout.js', import.meta.url), 'utf8');
  assert.match(src, /useSafeAreaInsets/);
  assert.match(src, /insets\.bottom/);
  assert.match(src, /height:\s*58\s*\+\s*insets\.bottom/);
  assert.equal(/height:\s*58\s*,/.test(src), false);
  assert.match(src, /paddingBottom:\s*Math\.max\(\s*insets\.bottom/);
});

test('Fornavn tar første ord før mellomrom eller skråstrek', () => {
  const web = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  const firstName = loadFn(web, 'firstName');
  assert.equal(firstName('Aleksander Ilievski'), 'Aleksander');
  assert.equal(firstName('Andrijana / ...'), 'Andrijana');
  assert.equal(firstName('Ilina'), 'Ilina');
  assert.equal(firstName('  Matteo  '), 'Matteo');
  assert.match(web, /firstName\(S\.me\.name\)/);
  assert.match(web, /firstName\(m\.name\)/);
});

test('Hjem-kort på smal skjerm holder seg innenfor bredden', () => {
  const css = readFileSync(new URL('../web/familie.css', import.meta.url), 'utf8');
  assert.match(css, /\.next \{[^}]*max-width:\s*100%/);
  assert.match(css, /@media \(max-width: 600px\)[\s\S]*\.next \{[^}]*width:\s*100%/);
  assert.match(css, /overflow-wrap:\s*break-word/);
});
