// 2026-løftet: sans-serif, ny palett, bento-lister, kart uten emoji-tittel, lasteskjerm.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Temaet bruker 2026-palett og system-sans, ikke serif', () => {
  const theme = readFileSync(new URL('../lib/theme.js', import.meta.url), 'utf8');
  const css = readFileSync(new URL('../web/familie.css', import.meta.url), 'utf8');
  assert.match(theme, /#F5F7FB/);
  assert.match(theme, /#4F46E5/);
  assert.match(theme, /#0B0F1A/);
  assert.equal(/SourceSerif|Georgia|Times New Roman/.test(theme), false);
  assert.match(css, /--bg: #F5F7FB/);
  assert.match(css, /SF Pro Display/);
  assert.equal(/Source Serif|Georgia, "Times/.test(css), false);
});

test('Lister er bento uten doble emojier og uten venstrestripe', () => {
  const lists = readFileSync(new URL('../app/(tabs)/lists.js', import.meta.url), 'utf8');
  assert.equal(/borderLeftWidth/.test(lists), false);
  assert.equal(/🍿|🍽️|📸|💡|🌙/.test(lists), false);
  assert.match(lists, /Ionicons/);
  assert.match(lists, /lists\.hintSky/);
  assert.match(lists, /borderRadius: 12/);
});

test('Kart bruker ren tittel, profilbilde og batteri-ikon', () => {
  const map = readFileSync(new URL('../app/(tabs)/map.js', import.meta.url), 'utf8');
  assert.equal(/🗺️|📌|🔋/.test(map), false);
  assert.match(map, /usePhotoUrl/);
  assert.match(map, /initials/);
  assert.match(map, /battery-half/);
});

test('WebScreen viser lasteskjerm, ikke tom flate med emoji', () => {
  const web = readFileSync(new URL('../components/WebScreen.js', import.meta.url), 'utf8');
  const html = readFileSync(new URL('../web/index.html', import.meta.url), 'utf8');
  assert.match(web, /load\.cam/);
  assert.match(web, /LoadScreen/);
  assert.equal(/🏡/.test(html), false);
  assert.match(html, /bootcard/);
});
