import test from 'node:test';
import assert from 'node:assert/strict';
import { huntCount, huntFind, huntPlanets, huntRow, skyKey } from '../lib/hunt.js';
import { OBJECTS } from '../lib/sky.js';

test('Stjernejakten teller 16 kort og fem planeter', () => {
  assert.equal(OBJECTS.length, 16);
  assert.equal(huntCount([]), 0);
  assert.deepEqual(huntPlanets([]), { n: 0, tot: 5 });
  const jupiter = OBJECTS.find((o) => o.id === 'jupiter');
  const key = skyKey(jupiter);
  assert.equal(key, 'jupiter');
  const finds = [{ sky_key: 'jupiter' }];
  assert.ok(huntFind(finds, 'jupiter'));
  assert.equal(huntCount(finds), 1);
  assert.equal(huntPlanets(finds).n, 1);
});

test('Faste objekter får samme nøkkel som album_photos.sky_object', () => {
  const polaris = OBJECTS.find((o) => o.n.no === 'Polarstjerna');
  assert.equal(skyKey(polaris), 'rd3796_8926');
});

test('huntRow lagrer norsk navn og dagens dato', () => {
  const o = OBJECTS[0];
  const row = huntRow('fam', 'meg', o, 'en');
  assert.equal(row.sky_key, skyKey(o));
  assert.equal(row.sky_name, o.n.no);
  assert.match(row.found_on, /^\d{4}-\d{2}-\d{2}$/);
});
