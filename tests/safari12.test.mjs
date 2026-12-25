// Ett treff i web/ = hvit skjerm på iPad mini 2. Kommentarer som *nevner* forbudet telles ikke.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const require = createRequire(import.meta.url);
const { stripComments } = require('./hjelp.js');

const rot = new URL('../web/', import.meta.url);
const filer = readdirSync(rot).filter((n) => /\.(js|css|html)$/.test(n));

const JS_FORBUD = [
  [/\?\./, '?.'],
  [/\?\?/, '??'],
  [/=>/, '=>'],
  [/(?:^|[;{}()\n])\s*let\s+[A-Za-z_$]/, 'let'],
  [/(?:^|[;{}()\n])\s*const\s+[A-Za-z_$]/, 'const'],
  [/(?:^|[;{}()\n])\s*class\s+[A-Za-z]/, 'class'],
  [/(?:^|[;{}()\n])\s*async\s+(?:function|\()/, 'async'],
  [/\breplaceAll\b/, 'replaceAll'],
  [/Promise\.allSettled/, 'Promise.allSettled'],
];

const CSS_FORBUD = [
  [/(^|[^a-z-])gap\s*:/, 'gap'],
  [/clamp\s*\(/, 'clamp('],
  [/:is\s*\(/, ':is('],
  [/aspect-ratio\s*:/, 'aspect-ratio'],
  [/(^|[^a-z-])inset\s*:/, 'inset:'],
];

test('web/*.js bruker ikke syntaks som knekker Safari 12', () => {
  const js = filer.filter((n) => n.endsWith('.js'));
  assert.ok(js.length >= 4);
  for (const navn of js) {
    const raw = readFileSync(new URL(navn, rot), 'utf8');
    const src = stripComments(raw);
    for (const [re, navnForbud] of JS_FORBUD) {
      assert.equal(re.test(src), false, navn + ' inneholder ' + navnForbud);
    }
  }
});

test('web CSS og HTML bruker ikke gap/clamp/:is/aspect-ratio/inset', () => {
  for (const navn of filer.filter((n) => /\.(css|html)$/.test(n))) {
    const src = stripComments(readFileSync(new URL(navn, rot), 'utf8'));
    for (const [re, navnForbud] of CSS_FORBUD) {
      assert.equal(re.test(src), false, navn + ' inneholder ' + navnForbud);
    }
  }
});

test('vendor/confetti.js er også innenfor Safari 12-grensen', () => {
  const src = stripComments(readFileSync(new URL('../web/vendor/confetti.js', import.meta.url), 'utf8'));
  for (const [re, navnForbud] of JS_FORBUD) {
    assert.equal(re.test(src), false, 'confetti.js inneholder ' + navnForbud);
  }
});
