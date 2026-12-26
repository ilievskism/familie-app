// Runde 2: invitasjon med som=, feiring, og søvnkurve som kan utforskes.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { loadFn } = require('./hjelp.js');

test('Invitasjonslenke tar med som= når én person inviteres', () => {
  const web = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  const inviteLink = loadFn(web, 'inviteLink', { SELF: 'https://example.test/familie/', S: { family: { invite_code: 'ABCD2345' } } });
  assert.equal(inviteLink(), 'https://example.test/familie/?kode=ABCD2345');
  assert.equal(inviteLink({ id: '11111111-1111-1111-1111-111111111111' }), 'https://example.test/familie/?kode=ABCD2345&som=11111111-1111-1111-1111-111111111111');
  assert.match(web, /som=\(\[0-9a-f-\]\{36\}\)/);
  assert.match(web, /joinAs/);
});

test('Søvnklipp merkes hørt først når lyden faktisk spiller', () => {
  const live = readFileSync(new URL('../web/live.js', import.meta.url), 'utf8');
  const play = live.match(/function playClip\(id, path\) \{[\s\S]*?\n  \}/);
  assert.ok(play, 'fant ikke playClip');
  assert.match(play[0], /playing/);
  assert.equal(/c\.heard = true;\s*var box/.test(play[0]), false);
});

test('Nattkurven på iPad kan trykkes, med tekst på tre språk', () => {
  const live = readFileSync(new URL('../web/live.js', import.meta.url), 'utf8');
  assert.match(live, /data-act="slpbin"/);
  for (const lang of ['no', 'mk', 'en']) {
    assert.match(live, new RegExp(lang + ':[\\s\\S]*explore:'));
  }
});

test('Lister-fanene ligger i to rader, så de ikke må sveipes i det uendelige', () => {
  const web = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
  assert.match(web, /class="seg seg2"/);
  assert.match(web, /class="segrow"/);
});
