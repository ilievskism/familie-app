// «Hold kamera klart» / Hjemme-iPad: Safari 12 skal bare spørre om kamera én gang så lenge fanen er åpen.
// Kjører web/media.js i node med falske spor og en falsk getUserMedia – ingen nettleser.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import vm from 'node:vm';

const require = createRequire(import.meta.url);
const { loadFn, stripComments } = require('./hjelp.js');

const mediaSrc = readFileSync(new URL('../web/media.js', import.meta.url), 'utf8');
const appSrc = readFileSync(new URL('../web/app.js', import.meta.url), 'utf8');
const liveSrc = readFileSync(new URL('../web/live.js', import.meta.url), 'utf8');
const callSrc = readFileSync(new URL('../web/call.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('../web/index.html', import.meta.url), 'utf8');

function fakeTrack(kind, log) {
  return {
    kind, enabled: true, readyState: 'live',
    stop() { if (this.readyState !== 'ended') log.stopped.push(kind); this.readyState = 'ended'; },
  };
}
class FakeStream {
  constructor(tracks) { this.t = (tracks || []).slice(); }
  getTracks() { return this.t.slice(); }
  getAudioTracks() { return this.t.filter((x) => x.kind === 'audio'); }
  getVideoTracks() { return this.t.filter((x) => x.kind === 'video'); }
  addTrack(tr) { if (this.t.indexOf(tr) < 0) this.t.push(tr); }
  removeTrack(tr) { this.t = this.t.filter((x) => x !== tr); }
}

// role: 'home' = hjemme-iPaden. keep: verdien som ligger i localStorage (null = ikke valgt).
function setup(role, keep) {
  const log = { asks: [], stopped: [] };
  const store = { keepcam: keep === undefined ? null : keep };
  let onVisible = null;
  const W = {
    MediaStream: FakeStream,
    FH: {
      S: { me: { role } },
      ls(k, v) { if (arguments.length === 1) return store[k] === undefined ? null : store[k]; store[k] = v; },
    },
    document: { hidden: false, addEventListener(ev, fn) { if (ev === 'visibilitychange') onVisible = fn; } },
    navigator: {
      mediaDevices: {
        getUserMedia(cons) {
          log.asks.push(cons);
          const tr = [];
          if (cons.audio) tr.push(fakeTrack('audio', log));
          if (cons.video) tr.push(fakeTrack('video', log));
          return Promise.resolve(new FakeStream(tr));
        },
      },
    },
  };
  vm.runInNewContext(mediaSrc, { window: W });
  return { M: W.F_MEDIA, log, store, visible: () => onVisible && onVisible() };
}
const AV = { audio: true, video: true };

test('Hjemme-iPad: ledige spor dempes i stedet for å stoppes', async () => {
  const { M, log } = setup('home');
  const s = await M.get('station', AV);
  assert.equal(log.asks.length, 1);
  M.drop('station');
  assert.deepEqual(log.stopped, [], 'ingen spor skal stoppes når strømmen er ledig');
  s.getTracks().forEach((tr) => {
    assert.equal(tr.readyState, 'live');
    assert.equal(tr.enabled, false, tr.kind + ' skal være dempet');
  });
  assert.equal(M.ready(), true);
  assert.equal(M.busy(), false);
});

test('Hjemme-iPad: samme strøm gjenbrukes – babymonitor, samtale og ny start spør ikke igjen', async () => {
  const { M, log } = setup('home');
  const a = await M.get('station', AV);
  M.drop('station');
  const b = await M.get('call', AV);
  assert.equal(b, a, 'samtalen skal få nøyaktig samme MediaStream');
  b.getTracks().forEach((tr) => assert.equal(tr.enabled, true));
  M.drop('call');
  const c = await M.get('station', AV);
  assert.equal(c, a);
  assert.equal(log.asks.length, 1, 'getUserMedia skal bare kalles én gang i fanen');
});

test('Mangler strømmen lyd eller bilde, hentes bare det som mangler og slås sammen', async () => {
  const { M, log } = setup('home');
  const mic = await M.get('vtalk', { audio: true });
  const audio = mic.getAudioTracks()[0];
  assert.equal(mic.getVideoTracks().length, 0, 'den som bare ber om lyd, får bare lyd');
  const both = await M.get('call', AV);
  assert.equal(log.asks.length, 2);
  assert.equal(log.asks[1].audio, false, 'andre gang skal den ikke be om mikrofon på nytt');
  assert.ok(log.asks[1].video, 'andre gang ber den bare om kamera');
  assert.equal(both.getAudioTracks()[0], audio, 'lydsporet er det samme som før');
  assert.equal(both.getVideoTracks().length, 1);
  await M.get('vshow', { video: true });
  assert.equal(log.asks.length, 2, 'nå har fanen alt, ingen nye spørsmål');
});

test('Delte spor: når babymonitoren slipper, fortsetter samtalen med lyd og bilde', async () => {
  const { M } = setup('home');
  await M.get('station', AV);
  const call = await M.get('call', AV);
  M.drop('station');
  call.getTracks().forEach((tr) => { assert.equal(tr.enabled, true); assert.equal(tr.readyState, 'live'); });
});

test('Uten modusen (vanlig telefon/PC) stoppes sporene som før', async () => {
  const { M, log } = setup('adult');
  await M.get('call', AV);
  M.drop('call');
  assert.deepEqual(log.stopped.sort(), ['audio', 'video']);
  assert.equal(M.ready(), false);
  await M.get('call', AV);
  assert.equal(log.asks.length, 2);
});

test('«Hold kamera klart» slått på manuelt på en voksen-iPad virker som hjemme-iPaden', async () => {
  const { M, log } = setup('adult', true);
  await M.get('station', AV);
  M.drop('station');
  assert.deepEqual(log.stopped, []);
  await M.get('station', AV);
  assert.equal(log.asks.length, 1);
});

test('Hjemme-iPaden kan slå av modusen: ledige spor stoppes og valget lagres', async () => {
  const { M, log, store } = setup('home');
  await M.get('station', AV);
  M.drop('station');
  M.setKeep(false);
  assert.equal(store.keepcam, false);
  assert.deepEqual(log.stopped.sort(), ['audio', 'video']);
  assert.equal(M.ready(), false);
});

test('«Slå av kamera» stopper alt, og neste gang spør Safari igjen', async () => {
  const { M, log } = setup('home');
  await M.get('station', AV);
  M.drop('station');
  M.stopAll();
  assert.deepEqual(log.stopped.sort(), ['audio', 'video']);
  assert.equal(M.ready(), false);
  await M.get('station', AV);
  assert.equal(log.asks.length, 2);
});

test('Fanen kommer tilbake og iOS har avsluttet bildet: bare bildet hentes, uten sidelasting', async () => {
  const { M, log, visible } = setup('home');
  const swaps = [];
  M.on((ev) => { if (ev.type === 'swap') swaps.push(ev.kind); });
  const s = await M.get('station', AV);
  s.getVideoTracks()[0].readyState = 'ended';
  visible();
  await new Promise((r) => setTimeout(r, 10));
  assert.equal(log.asks.length, 2);
  assert.equal(log.asks[1].audio, false);
  assert.ok(log.asks[1].video);
  assert.deepEqual(swaps, ['video']);
  assert.equal(M.stream().getVideoTracks()[0].readyState, 'live');
});

test('Bytt kamera stopper det gamle videosporet og varsler om det nye', async () => {
  const { M, log } = setup('home');
  const swaps = [];
  M.on((ev) => { if (ev.type === 'swap') swaps.push(ev.track); });
  const a = await M.get('call', AV);
  const old = a.getVideoTracks()[0];
  const b = await M.flip('call', 'environment');
  assert.equal(old.readyState, 'ended');
  assert.notEqual(b.getVideoTracks()[0], old);
  assert.equal(swaps.length, 1);
  assert.equal(log.asks[1].audio, false, 'mikrofonen spørres ikke om igjen ved kamerabytte');
});

test('live.js og call.js går via F_MEDIA, ikke rett til getUserMedia eller track.stop på egne spor', () => {
  for (const [navn, src] of [['live.js', liveSrc], ['call.js', callSrc]]) {
    const ren = stripComments(src);
    assert.equal(/getUserMedia\(/.test(ren), false, navn + ' kaller getUserMedia direkte');
    assert.match(ren, /F_MEDIA|MED\.get/, navn + ' bruker ikke F_MEDIA');
  }
  assert.match(liveSrc, /MED\.drop\('station'\)/);
  assert.match(liveSrc, /MED\.drop\('vtalk'\)/);
  assert.match(callSrc, /F_MEDIA\.drop\('call'\)/);
  assert.equal(/stopStream\(C\.local\)/.test(callSrc), false, 'samtalen skal ikke stoppe den delte strømmen');
});

test('media.js lastes før live.js og call.js, med ?v=', () => {
  const m = html.indexOf('media.js?v='), l = html.indexOf('live.js?v='), c = html.indexOf('call.js?v=');
  assert.ok(m > 0, 'media.js mangler i index.html');
  assert.ok(m < l && m < c, 'media.js må lastes før live.js og call.js');
  assert.ok(html.indexOf('app.js?v=') < m, 'media.js leser FH fra app.js');
});

test('media.js er Safari 12-trygg', () => {
  const src = stripComments(mediaSrc);
  const forbud = [/\?\./, /\?\?/, /=>/, /\blet\s/, /\bconst\s/, /\bclass\s/, /\basync\s/, /replaceAll/, /Promise\.allSettled/, /\.includes\(/];
  for (const re of forbud) assert.equal(re.test(src), false, 'media.js inneholder ' + re);
});

test('Ingen location.reload ved fanebytte eller gjenoppkobling – bare bak en knapp man trykker på', () => {
  for (const [navn, src] of [['app.js', appSrc], ['live.js', liveSrc], ['call.js', callSrc], ['media.js', mediaSrc]]) {
    const uten = stripComments(src).replace(/onclick="location\.reload\(\)"/g, '');
    assert.equal(/location\.reload\(/.test(uten), false, navn + ' laster siden på nytt av seg selv');
  }
});

function lastD(src) {
  const blokk = src.match(/ {2}var D = \{[\s\S]*?\n {2}\};/);
  assert.ok(blokk, 'fant ikke D');
  return new Function('return ' + blokk[0].replace(/^[\s\S]*?=\s*/, '').replace(/;$/, ''))();
}

test('Kamera klart-tekstene finnes på norsk, makedonsk og engelsk', () => {
  const D = lastD(appSrc);
  for (const k of ['keepCam', 'keepCamSub', 'keepOn', 'keepOff', 'camReady', 'camOff', 'camTip']) {
    for (const lang of ['no', 'mk', 'en']) assert.ok(D[lang][k], lang + ' mangler ' + k);
    assert.notEqual(D.no[k], D.en[k], k + ' er ikke oversatt');
  }
  assert.equal(D.no.camReady, 'Kamera klart – ingen flere spørsmål i denne fanen');
  assert.match(D.no.camTip, /Begrenset tilgang/);
  assert.match(D.en.camTip, /Guided Access/);
});

test('Statuspillen vises bare når modusen er på og strømmen er klar', () => {
  const D = lastD(appSrc);
  const esc = (s) => String(s);
  const lag = (ready, busy, tip) => loadFn(appSrc, 'camPill', {
    window: { F_MEDIA: { ready: () => ready, busy: () => busy } },
    esc, t: (k) => D.no[k], S: { camTip: tip },
  })();
  assert.equal(lag(false, false, false), '');
  const pill = lag(true, false, false);
  assert.match(pill, /class="campill"/);
  assert.match(pill, /Kamera klart – ingen flere spørsmål i denne fanen/);
  assert.match(pill, /data-act="camoff"/);
  assert.equal(/class="camtip"/.test(pill), false, 'tipset er skjult til man trykker ⓘ');
  assert.equal(/data-act="camoff"/.test(lag(true, true, false)), false, 'ingen av-knapp mens kameraet er i bruk');
  assert.match(lag(true, false, true), /Begrenset tilgang/);
});
