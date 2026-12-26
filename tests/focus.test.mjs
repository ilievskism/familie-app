// ADHD-timer, hjernedump og barnerutiner.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dumpItem, formatMs, pauseTimer, pickFocusTask, routineProgress, startTimer, tickTimer, timerProgress, toggleStep } from '../lib/focus.js';

test('Mission Timer teller ned og stopper på null', () => {
  let s = startTimer(5, 1000);
  assert.equal(s.leftMs, 300000);
  s = tickTimer(s, 1000 + 60000);
  assert.equal(formatMs(s.leftMs), '4:00');
  s = pauseTimer(s, 1000 + 60000);
  assert.equal(s.running, false);
  s = tickTimer({ ...s, running: true, startedAt: 0, leftMs: 100 }, 200);
  assert.equal(s.done, true);
  assert.equal(timerProgress({ totalMs: 100, leftMs: 25 }), 0.75);
});

test('Hjernedump legger Nå / I dag / Senere på gjøremålslista', () => {
  assert.equal(dumpItem('  melk  ', 'now').text, 'Nå: melk');
  assert.equal(dumpItem('ringe baba', 'later').list, 'todo');
  assert.equal(dumpItem('', 'today'), null);
  const task = pickFocusTask([
    { list: 'todo', done: false, text: 'Senere: vaske' },
    { list: 'todo', done: false, text: 'Nå: nøkler' },
  ]);
  assert.equal(task.text, 'Nå: nøkler');
});

test('Oppskyting er ferdig først når alle steg er huket av', () => {
  let map = {};
  map = toggleStep(map, 'teeth');
  assert.equal(routineProgress('morning', map).complete, false);
  for (const id of ['dress', 'bag', 'breakfast']) map = toggleStep(map, id);
  assert.equal(routineProgress('morning', map).complete, true);
});

test('Fokus finnes i appen og i nettversjonen', () => {
  const app = readFileSync(new URL('../app/(tabs)/focus.js', import.meta.url), 'utf8');
  const web = readFileSync(new URL('../web/focus.js', import.meta.url), 'utf8');
  assert.match(app, /dumpItem/);
  assert.match(web, /function view/);
  assert.match(web, /dumpform/);
});
