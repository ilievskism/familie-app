// Mission Control: samtale, sikkerhet, tre språk og Safari 12 på de nye filene.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { callTargets, formatCallTime, isRingForMe, ringPayload } from '../lib/call.js';

const require = createRequire(import.meta.url);
const { stripComments } = require('./hjelp.js');

test('Innkommende anrop treffer riktig person', () => {
  const ring = ringPayload({ callId: 'c1', fromId: 'a', fromName: 'Mamma', toId: 'b', video: true });
  assert.equal(isRingForMe(ring, 'b'), true);
  assert.equal(isRingForMe(ring, 'c'), false);
  assert.equal(isRingForMe({ ...ring, toId: '*' }, 'c'), true);
  assert.equal(callTargets([{ id: 'a', role: 'adult' }, { id: 'h', role: 'home' }], 'a').length, 0);
  assert.equal(formatCallTime(75), '01:15');
});

test('Nye web-filer holder Safari 12-grensen', () => {
  const JS_FORBUD = [/\?\./, /\?\?/, /=>/, /(?:^|[;{}()\n])\s*let\s+[A-Za-z_$]/, /(?:^|[;{}()\n])\s*const\s+[A-Za-z_$]/, /(?:^|[;{}()\n])\s*class\s+[A-Za-z]/, /(?:^|[;{}()\n])\s*async\s+(?:function|\()/];
  for (const navn of ['focus.js', 'games.js', 'call.js', 'archive.js']) {
    const src = stripComments(readFileSync(new URL('../web/' + navn, import.meta.url), 'utf8'));
    for (const re of JS_FORBUD) assert.equal(re.test(src), false, navn + ' ' + re);
  }
  const css = stripComments(readFileSync(new URL('../web/mission.css', import.meta.url), 'utf8'));
  assert.equal(/(^|[^a-z-])gap\s*:/.test(css), false);
  assert.equal(/clamp\s*\(/.test(css), false);
  assert.equal(/(^|[^a-z-])inset\s*:/.test(css), false);
});

test('Nye iPhone-nøkler finnes, og sikkerhetspanelet er på plass', () => {
  const i18n = readFileSync(new URL('../lib/i18n.js', import.meta.url), 'utf8');
  for (const k of ['mc.call', 'fo.title', 'ga.title', 'ca.title', 'ar.title', 'set.sec']) {
    assert.match(i18n, new RegExp("'" + k.replace('.', '\\.') + "'"));
  }
  const set = readFileSync(new URL('../app/settings.js', import.meta.url), 'utf8');
  assert.match(set, /set.secRls/);
  assert.match(set, /rotateInvite/);
  const sql = readFileSync(new URL('../supabase/migrations/20261226210000_mission.sql', import.meta.url), 'utf8');
  assert.match(sql, /my_family_ids/);
  assert.match(sql, /call:/);
});
