// Nye medlemmer, også hjemme-iPad, skal inn i lista og vises på Hjem.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { loadFn } = require('./hjelp.js');

const web = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
const fam = readFileSync(new URL('../lib/family.js', import.meta.url), 'utf8');
const settings = readFileSync(new URL('../app/settings.js', import.meta.url), 'utf8');
const i18n = readFileSync(new URL('../lib/i18n.js', import.meta.url), 'utf8');
const init = readFileSync(new URL('../supabase/migrations/20261220000001_init.sql', import.meta.url), 'utf8');
const sync = readFileSync(new URL('../supabase/migrations/20261226220000_members_sync.sql', import.meta.url), 'utf8');

test('Hjem viser alle medlemmer, også hjemme-iPad', () => {
  const homePeople = loadFn(web, 'homePeople', {
    S: {
      me: { id: 'a1' },
      members: [
        { id: 'a1', name: 'Aleksander', role: 'adult' },
        { id: 'k1', name: 'Ilina', role: 'kid' },
        { id: 'h1', name: 'Hjemme-iPad', role: 'home' },
        { id: 'h2', name: 'Stue-iPad', role: 'home' },
      ],
    },
    unseen: () => 0,
  });
  const ids = homePeople().map((p) => p.m.id);
  assert.deepEqual(ids, ['a1', 'k1', 'h1', 'h2']);
  assert.equal(web.includes("S.members.filter(function (m) { return m.role !== 'home'; }).map(function (m, i)"), false);
  assert.match(web, /m\.role === 'home' \? ' home'/);
});

test('iPad som blir med tar ledig hjemme-plass i stedet for å lage en ny', () => {
  const homeSpotId = loadFn(web, 'homeSpotId');
  assert.equal(homeSpotId({ open: [{ id: 'x', role: 'adult' }, { id: 'pad', role: 'home' }] }), 'pad');
  assert.equal(homeSpotId({ open: [{ id: 'x', role: 'grand' }] }), null);
  assert.equal(homeSpotId(null), null);
  assert.match(web, /function joinAsHome/);
  assert.match(web, /joinAsHome\(S\.onb\.code, S\.onb\.peek\)/);
  assert.match(web, /joinAsHome\(S\.onb\.code, r\)/);
});

test('Nettversjonen henter medlemmer ofte, også når iPaden våkner', () => {
  assert.match(web, /function loadMembers/);
  assert.match(web, /jobs = \[loadMessages\(true\), loadMembers\(\)\]/);
  assert.match(web, /visibilitychange[\s\S]*poll\(\)/);
});

test('iPhone-appen legger inn nye medlemmer med en gang og synker ved fokus', () => {
  assert.match(fam, /from\('members'\)\.insert\([\s\S]*\.select\(\)\.single\(\)/);
  assert.match(fam, /upsertBy\(d\.members, row\)/);
  assert.match(fam, /AppState\.addEventListener\('change'/);
  assert.match(fam, /reloadMembers/);
  assert.match(fam, /setInterval\(reloadMembers, 4000\)/);
  assert.match(fam, /table: tb/);
  assert.match(fam, /'members'/);
  assert.match(settings, /act\.refreshMembers/);
  assert.match(settings, /set\.addHome/);
  assert.match(settings, /role: 'home'/);
});

test('Tilgangsregler og sanntid dekker members, også iPad-rollen', () => {
  assert.match(init, /role in \('adult', 'kid', 'grand', 'home'\)/);
  assert.match(init, /mem_read on public\.members for select using \(family_id in \(select public\.my_family_ids\(\)\)\)/);
  assert.match(init, /alter publication supabase_realtime add table public\.members/);
  assert.match(sync, /replica identity full/);
  assert.match(sync, /tablename = 'members'/);
});

test('Hjemme-iPad-tekstene finnes på norsk, makedonsk og engelsk', () => {
  assert.match(i18n, /'set\.addHome': '\+ Hjemme-iPad'/);
  assert.match(i18n, /'set\.addHome': '\+ Домашен iPad'/);
  assert.match(i18n, /'set\.addHome': '\+ Home iPad'/);
  assert.match(web, /homeR: 'Hjemme-iPad'/);
  assert.match(web, /homeR: 'Домашен iPad'/);
  assert.match(web, /homeR: 'Home iPad'/);
  assert.match(web, /t\(m\.role === 'home' \? 'homeR' : m\.role\)/);
});
