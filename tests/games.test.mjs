// Snake og Ping Pong: regler som er lette å ødelegge.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { pongAi, pongStart, pongStep, snakeStart, snakeStep, snakeTurn, swipeDir, topScores } from '../lib/games.js';

test('Snake snur ikke 180 grader og dør i veggen', () => {
  let s = snakeStart(() => 0.5);
  s = snakeTurn(s, { x: -1, y: 0 });
  assert.equal(s.next.x, 1);
  s = snakeTurn(s, { x: 0, y: -1 });
  s = snakeStep(s, () => 0.1);
  assert.equal(s.snake[0].y, 7);
  s = { ...s, snake: [{ x: 0, y: 0 }], dir: { x: -1, y: 0 }, next: { x: -1, y: 0 } };
  s = snakeStep(s);
  assert.equal(s.alive, false);
});

test('Sveip gir retning, små bevegelser ignoreres', () => {
  assert.equal(swipeDir(2, 2), null);
  assert.deepEqual(swipeDir(40, 2), { x: 1, y: 0 });
  assert.deepEqual(swipeDir(0, -30), { x: 0, y: -1 });
});

test('Ping Pong gir poeng når ballen går ut, og AI følger ballen', () => {
  let p = pongStart('1p', 'kid');
  p = { ...p, left: 0.2, ball: { x: 0.01, y: 0.8, vx: -0.03, vy: 0 } };
  p = pongStep(p);
  assert.equal(p.scoreR, 1);
  p = pongAi({ ...pongStart('1p', 'pro'), ball: { x: 0.5, y: 0.9, vx: 0.01, vy: 0 }, right: 0.2 });
  assert.ok(p.right > 0.2);
});

test('Familierekorder viser topp 3 og spillskjermen finnes begge steder', () => {
  const top = topScores([
    { game: 'snake', score: 4 }, { game: 'pong', score: 9 }, { game: 'snake', score: 12 }, { game: 'snake', score: 7 }, { game: 'snake', score: 1 },
  ], 'snake', 3);
  assert.deepEqual(top.map((r) => r.score), [12, 7, 4]);
  assert.match(readFileSync(new URL('../app/(tabs)/games.js', import.meta.url), 'utf8'), /snakeStart/);
  assert.match(readFileSync(new URL('../web/games.js', import.meta.url), 'utf8'), /gcan/);
  assert.match(readFileSync(new URL('../supabase/migrations/20261226210000_mission.sql', import.meta.url), 'utf8'), /game_scores/);
});
