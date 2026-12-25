// Tester regnestykkene bak «Himmelen i kveld» (web/sky.js).
// Fasiten er kontrollert mot astronomy-engine 2.1.19 (MIT) 25.12.2026 – se toppen av web/sky.js.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

globalThis.window = {};
new Function(readFileSync(new URL('../web/sky.js', import.meta.url), 'utf8')).call(globalThis);
const SKY = globalThis.window.SKY;

const OSLO = [59.91, 10.75];
const OHRID = [41.1172, 20.8016];
const TROMSO = [69.65, 18.96];

// Fasit: høyde og retning fra astronomy-engine, uten lysbrytning i lufta.
const FASIT = [
  ['sun', OSLO, '2026-12-25T11:00:00Z', 6.63, 176.07],
  ['moon', OSLO, '2026-12-25T20:00:00Z', 24.77, 89.63],
  ['jupiter', OHRID, '2026-12-25T20:00:00Z', 5.73, 77.14],
  ['saturn', OHRID, '2026-12-25T20:00:00Z', 31.83, 238.93],
  ['venus', TROMSO, '2027-03-14T18:00:00Z', -31.67, 316.63],
];

test('Høyde og retning stemmer med astronomy-engine innen 0,2 grader', () => {
  for (const [id, [lat, lon], iso, alt, az] of FASIT) {
    const r = SKY.look(id, lat, lon, new Date(iso));
    assert.ok(Math.abs(r.alt - alt) < 0.2, `${id} høyde ${r.alt.toFixed(2)} mot ${alt}`);
    const d = Math.abs(((r.az - az + 540) % 360) - 180);
    assert.ok(d < 0.2, `${id} retning ${r.az.toFixed(2)} mot ${az}`);
  }
});

test('Månefasen er riktig på kjente ny- og fullmåner', () => {
  // Nymåne 7.1.2027 kl. 20:25 UT, fullmåne 22.1.2027 kl. 12:18 UT
  assert.ok(SKY.moonPhase(new Date('2027-01-07T20:25:00Z')).lit < 0.01);
  assert.ok(SKY.moonPhase(new Date('2027-01-22T12:18:00Z')).lit > 0.99);
  // Voksende mellom ny og full, minkende etterpå
  assert.equal(SKY.moonPhase(new Date('2027-01-14T00:00:00Z')).waxing, true);
  assert.equal(SKY.moonPhase(new Date('2027-01-28T00:00:00Z')).waxing, false);
});

test('Natta finnes om vinteren og mangler i midnattssola', () => {
  const vinter = SKY.darkness(OSLO[0], OSLO[1], new Date('2026-12-25T15:00:00Z'));
  assert.ok(vinter, 'Oslo skal ha mørke i julen');
  assert.ok(vinter.end > vinter.start);
  assert.equal(SKY.darkness(TROMSO[0], TROMSO[1], new Date('2027-06-20T15:00:00Z')), null);
});

test('Samme natt uansett om du ser kl. 22 eller kl. 02', () => {
  const kveld = SKY.darkness(OSLO[0], OSLO[1], new Date(2026, 11, 25, 22, 0));
  const natt = SKY.darkness(OSLO[0], OSLO[1], new Date(2026, 11, 26, 2, 0));
  assert.equal(+kveld.start, +natt.start);
  // Ser du om formiddagen, er det kvelden som kommer som gjelder
  const morgen = SKY.darkness(OSLO[0], OSLO[1], new Date(2026, 11, 26, 11, 30));
  assert.ok(morgen.start > natt.end);
});

test('Jupiter står høyest midt på natta, og «best» finner vinduet', () => {
  const b = SKY.best('jupiter', OSLO[0], OSLO[1], new Date(2026, 11, 25, 18, 0), 15);
  assert.ok(b && b.up, 'Jupiter skal være oppe');
  assert.ok(b.top.alt > 30);
  assert.ok(b.top.az > 160 && b.top.az < 200, 'kulminerer i sør');
  assert.ok(b.from <= b.top.at && b.top.at <= b.to);
});
