// Tester for Tesla Sentry 24-timers søvn- og lydtidslinje (web/timeline.js + web/timeline.css).
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { stripComments } = require('./hjelp.js');

const jsSrc = readFileSync(new URL('../web/timeline.js', import.meta.url), 'utf8');
const cssSrc = readFileSync(new URL('../web/timeline.css', import.meta.url), 'utf8');
const htmlSrc = readFileSync(new URL('../web/index.html', import.meta.url), 'utf8');
const liveSrc = readFileSync(new URL('../web/live.js', import.meta.url), 'utf8');

function loadTimeline() {
  const sandbox = { window: {}, Date, Math, Object, Array, String, Number, RegExp, isFinite, NaN, encodeURIComponent, setTimeout, clearTimeout, setInterval, clearInterval, Promise };
  sandbox.window = sandbox;
  vm.runInNewContext(jsSrc, sandbox, { filename: 'web/timeline.js' });
  return sandbox.F_TIMELINE;
}

test('Smart økt-gruppering samler gjentatte hostevarsler per rom i stedet for 15 flate rader', () => {
  const TL = loadTimeline();
  const now = new Date(2026, 11, 26, 23, 30, 0).getTime();
  const mkAlert = (i, h, m, label, kind) => ({
    id: 'a' + i,
    kind: kind || 'cough',
    label: label || 'Stua',
    created_at: new Date(2026, 11, 26, h, m, 0).toISOString(),
  });

  // 8 hostevarsler i Stua i én kveldsøkt + 2 gråtevarsler i Barnerommet + 1 tidlig morgenøkt i Stua
  const alerts = [
    mkAlert(1, 21, 28, 'Stua', 'cough'),
    mkAlert(2, 21, 10, 'Stua', 'cough'),
    mkAlert(3, 20, 45, 'Stua', 'cough'),
    mkAlert(4, 20, 20, 'Stua', 'cough'),
    mkAlert(5, 19, 55, 'Stua', 'cough'),
    mkAlert(6, 19, 30, 'Stua', 'cough'),
    mkAlert(7, 19, 5, 'Stua', 'cough'),
    mkAlert(8, 18, 40, 'Stua', 'cough'),
    mkAlert(9, 21, 15, 'Barnerommet', 'cry'),
    mkAlert(10, 21, 0, 'Barnerommet', 'cry'),
    mkAlert(11, 8, 10, 'Stua', 'cough'),
  ];

  const events = TL.normalizeEvents(alerts, [], now);
  assert.equal(events.length, 11);

  const groups = TL.groupEvents(events);
  assert.equal(groups.length, 3, '11 varsler skal komprimeres til 3 tydelige økter');
  assert.equal(groups[0].label, 'Stua');
  assert.equal(groups[0].count, 8);
  assert.equal(groups[0].kind, 'cough');
  assert.equal(groups[1].label, 'Barnerommet');
  assert.equal(groups[1].count, 2);
  assert.equal(groups[1].kind, 'cry');
  assert.equal(groups[2].label, 'Stua');
  assert.equal(groups[2].count, 1);
});

test('ADHD-vennlig oppsummering gir svaret først på norsk, makedonsk og engelsk', () => {
  const TL = loadTimeline();
  const now = new Date(2026, 11, 26, 23, 55, 0).getTime();
  const alerts = [
    { id: '1', kind: 'cough', label: 'Stua', created_at: new Date(2026, 11, 26, 21, 55, 0).toISOString() },
    { id: '2', kind: 'cough', label: 'Stua', created_at: new Date(2026, 11, 26, 21, 10, 0).toISOString() },
    { id: '3', kind: 'cough', label: 'Stua', created_at: new Date(2026, 11, 26, 20, 30, 0).toISOString() },
    { id: '4', kind: 'cough', label: 'Stua', created_at: new Date(2026, 11, 26, 19, 50, 0).toISOString() },
  ];

  const events = TL.normalizeEvents(alerts, [], now);
  const groups = TL.groupEvents(events);

  const no = TL.summarize(events, groups, now, 'no');
  assert.equal(no.status, 'calm');
  assert.equal(no.coughCount, 4);
  assert.equal(no.text, 'Rolig siste 2t · 4 hosteanfall i kveld · Siste: Stua 21:55');

  const mk = TL.summarize(events, groups, now, 'mk');
  assert.match(mk.text, /Мирно последниве 2ч/);
  assert.match(mk.text, /4 напади на кашлица/);
  assert.match(mk.text, /Stua 21:55/);

  const en = TL.summarize(events, groups, now, 'en');
  assert.match(en.text, /Calm last 2h/);
  assert.match(en.text, /4 cough bouts/);
  assert.match(en.text, /Latest: Stua 21:55/);

  // Tom tilstand
  const empty = TL.summarize([], [], now, 'no');
  assert.equal(empty.status, 'calm');
  assert.equal(empty.text, 'Rolig siste døgn');

  // Nylig aktivitet (<15 min)
  const freshNow = new Date(2026, 11, 26, 22, 0, 0).getTime();
  const active = TL.summarize(events, groups, freshNow, 'no');
  assert.equal(active.status, 'alert');
  assert.match(active.text, /^Aktivitet nå/);
});

test('24-timers tidslinje-bar viser rolige søvnbånd, markører og klikkbar SVG-lydbølge', () => {
  const TL = loadTimeline();
  const now = new Date(2026, 11, 26, 23, 0, 0).getTime();
  const alerts = [
    { id: 'c1', kind: 'cough', label: 'Barnerommet', created_at: new Date(2026, 11, 26, 21, 30, 0).toISOString() },
    { id: 'c2', kind: 'cough', label: 'Barnerommet', created_at: new Date(2026, 11, 26, 21, 5, 0).toISOString() },
  ];
  const clips = [
    { id: 'clip-1', label: 'Barnerommet', at: new Date(2026, 11, 26, 21, 31, 0).toISOString(), secs: 12, peak: 74, path: 'fam/sleep/1.wav', heard: false },
  ];
  const sleepLog = [
    { at: new Date(2026, 11, 26, 20, 0, 0).toISOString(), peak: 14, coughs: 0 },
    { at: new Date(2026, 11, 26, 20, 5, 0).toISOString(), peak: 18, coughs: 0 },
    { at: new Date(2026, 11, 26, 20, 10, 0).toISOString(), peak: 12, coughs: 0 },
    { at: new Date(2026, 11, 26, 21, 30, 0).toISOString(), peak: 74, coughs: 2 },
  ];

  const events = TL.normalizeEvents(alerts, clips, now);
  assert.ok(events[0].clip, 'nærliggende lydklipp skal kobles til varselet');
  assert.equal(events[0].clip.id, 'clip-1');

  const bands = TL.buildCalmBands(sleepLog, now);
  assert.equal(bands.length, 1, 'rolig søvnstrekk skal gi ett grønt bånd');
  assert.ok(bands[0].widthPct > 0);

  const html = TL.render(alerts, clips, sleepLog, { now, lang: 'no' });
  assert.match(html, /class="tl-track"/);
  assert.match(html, /class="tl-calm"/);
  assert.match(html, /data-act="tlmark"/);
  assert.match(html, /data-act="tlgrp"/);
  assert.match(html, /×2/);
  assert.match(html, /class="tl-wavesvg"/);
  assert.match(html, /data-act="tlplay"/);
  assert.match(html, /data-act="tlwave"/);
  assert.match(html, /class="tl-head"/);

  // Klikk på gruppe folder ut detaljradene
  const groups = TL.groupEvents(events);
  assert.equal(TL.click('tlgrp', null, groups[0].id), true);
  const expandedHtml = TL.render(alerts, clips, sleepLog, { now, lang: 'no' });
  assert.match(expandedHtml, /class="tl-gbody"/);
  assert.match(expandedHtml, /21:05/);
});

test('Alle tekstnøkler i timeline.js finnes på norsk, makedonsk og engelsk', () => {
  const TL = loadTimeline();
  const base = Object.keys(TL.TX.no);
  assert.ok(base.length >= 25);
  for (const lang of ['mk', 'en']) {
    const missing = base.filter((k) => !TL.TX[lang][k]);
    assert.deepEqual(missing, [], lang + ' mangler nøkler: ' + missing.join(', '));
  }
});

test('web/timeline.js og web/timeline.css er 100 % Safari 12-sikre og koblet inn i index.html + live.js', () => {
  const cleanJs = stripComments(jsSrc);
  const cleanCss = stripComments(cssSrc);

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
    [/`/, 'template literal'],
    [/\bglobalThis\b/, 'globalThis'],
  ];
  for (const [re, name] of JS_FORBUD) {
    assert.equal(re.test(cleanJs), false, 'timeline.js inneholder ' + name);
  }

  const CSS_FORBUD = [
    [/(^|[^a-z-])gap\s*:/, 'gap'],
    [/clamp\s*\(/, 'clamp('],
    [/:is\s*\(/, ':is('],
    [/aspect-ratio\s*:/, 'aspect-ratio'],
    [/(^|[^a-z-])inset\s*:/, 'inset:'],
  ];
  for (const [re, name] of CSS_FORBUD) {
    assert.equal(re.test(cleanCss), false, 'timeline.css inneholder ' + name);
  }

  assert.ok(htmlSrc.indexOf('timeline.css?v=') > 0, 'timeline.css mangler i index.html');
  const tIdx = htmlSrc.indexOf('timeline.js?v=');
  const lIdx = htmlSrc.indexOf('live.js?v=');
  assert.ok(tIdx > 0 && lIdx > 0 && tIdx < lIdx, 'timeline.js må lastes før live.js i index.html');
  assert.match(liveSrc, /window\.F_TIMELINE/);
});
