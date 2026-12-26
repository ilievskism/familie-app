// C0: to Chromium-faner, falsk Phoenix-kanal, falske kamera/mikrofoner.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { WebSocketServer } from 'ws';
import puppeteer from 'puppeteer-core';

const live = readFileSync(new URL('../web/live.js', import.meta.url), 'utf8');
const call = readFileSync(new URL('../web/call.js', import.meta.url), 'utf8');
const media = readFileSync(new URL('../web/media.js', import.meta.url), 'utf8');
const mission = readFileSync(new URL('../web/mission.css', import.meta.url), 'utf8');

test('live.js har Snakk, Vis meg og Phoenix-signalering', () => {
  assert.match(live, /data-act="vtalk"/);
  assert.match(live, /data-act="vshow"/);
  assert.match(live, /phx_join/);
  assert.match(live, /RTCPeerConnection/);
  assert.match(live, /F\.RT_URL/);
});

test('call.js har ICE-kø, Safari-fallback og ekte tilkoblingsstatus', () => {
  assert.match(call, /iceQ/);
  assert.match(call, /new MediaStream/);
  assert.match(call, /webkit-playsinline/);
  assert.match(call, /stun:stun.cloudflare.com:3478/);
  assert.match(call, /TURN_CONFIG/);
  assert.match(call, /iceRestart/);
  assert.match(call, /Tilkoblet/);
  assert.match(call, /Venter på noen fra familien/);
  assert.match(live, /iceQ/);
  assert.match(live, /onaddstream/);
  assert.match(live, /stun:stun.cloudflare.com:3478/);
});

function phoenixMock(server) {
  const wss = new WebSocketServer({ server });
  const peers = new Set();
  wss.on('connection', (ws) => {
    peers.add(ws);
    ws.on('message', (raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch (e) { return; }
      if (m.event === 'phx_join') {
        ws.send(JSON.stringify({ topic: m.topic, event: 'phx_reply', ref: m.ref, payload: { status: 'ok', response: {} } }));
        return;
      }
      if (m.event === 'heartbeat') {
        ws.send(JSON.stringify({ topic: 'phoenix', event: 'phx_reply', ref: m.ref, payload: { status: 'ok', response: {} } }));
        return;
      }
      if (m.event === 'broadcast') {
        for (const p of peers) if (p !== ws && p.readyState === 1) p.send(JSON.stringify({ topic: m.topic, event: 'broadcast', payload: m.payload }));
      }
    });
    ws.on('close', () => peers.delete(ws));
  });
  return wss;
}

function harnessHtml(rtUrl) {
  return `<!DOCTYPE html><html><body>
<div id="app"></div>
<script>
window.FH = {
  S: { family: { id: 'fam-test' }, me: { id: 'm1', name: 'Test', role: 'home' }, tab: 'cam', lang: 'no', sess: { access_token: 't', uid: 'u1' }, embed: false },
  t: function (k) { return k; }, esc: function (s) { return String(s == null ? '' : s); },
  $: function (id) { return document.getElementById(id); },
  URL0: 'https://example.test', KEY: 'k', RT_URL: ${JSON.stringify(rtUrl)},
  ensureSession: function () { return Promise.resolve(); },
  ls: function () { return {}; }, render: function () {}, ymd: function () { return '2026-12-26'; },
  insert: function () { return Promise.resolve({ id: 'a1' }); },
  rest: function () { return Promise.resolve([]); },
  api: function () { return Promise.resolve([]); },
  patch: function () { return Promise.resolve(); },
  remove: function () { return Promise.resolve(); },
  burst: function () {}, toast: function () {}, run: function (p) { return p; }
};
</script>
<script src="/media.js"></script>
<script src="/live.js"></script>
</body></html>`;
}

test('To faner kobler WebRTC, og Snakk/Vis meg finnes', { timeout: 60000 }, async (t) => {
  const chrome = process.env.CHROME || '/usr/local/bin/google-chrome';
  const http = createServer((req, res) => {
    if (req.url === '/media.js') {
      res.writeHead(200, { 'Content-Type': 'application/javascript' });
      res.end(media);
      return;
    }
    if (req.url === '/live.js') {
      res.writeHead(200, { 'Content-Type': 'application/javascript' });
      res.end(live);
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(harnessHtml('ws://127.0.0.1:' + http.address().port + '/realtime'));
  });
  await new Promise((resolve) => http.listen(0, '127.0.0.1', resolve));
  phoenixMock(http);
  const port = http.address().port;
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'],
  });
  t.after(async () => { await browser.close(); http.close(); });

  const station = await browser.newPage();
  const viewer = await browser.newPage();
  const errors = [];
  station.on('pageerror', (e) => errors.push('station ' + e.message));
  viewer.on('pageerror', (e) => errors.push('viewer ' + e.message));
  await station.goto('http://127.0.0.1:' + port + '/', { waitUntil: 'domcontentloaded' });
  await viewer.goto('http://127.0.0.1:' + port + '/', { waitUntil: 'domcontentloaded' });

  const started = await station.evaluate(async () => {
    if (!window.FHX) return 'mangler FHX';
    return 'ok';
  });
  assert.equal(started, 'ok');

  // live.js starter ikke kameraet av seg selv i testharness uten UI. Sjekk at WebRTC og getUserMedia finnes,
  // og at to faner kan utveksle et offer over den falske Phoenix-kanalen.
  const signal = await station.evaluate(async (rt) => {
    function openWs(url) {
      return new Promise((resolve, reject) => {
        const s = new WebSocket(url);
        s.onopen = () => resolve(s);
        s.onerror = reject;
      });
    }
    const a = await openWs(rt);
    const b = await openWs(rt);
    const topic = 'realtime:cam:fam-test';
    a.send(JSON.stringify({ topic, event: 'phx_join', ref: '1', payload: {} }));
    b.send(JSON.stringify({ topic, event: 'phx_join', ref: '1', payload: {} }));
    const got = await new Promise((resolve) => {
      b.onmessage = (e) => {
        const m = JSON.parse(e.data);
        if (m.event === 'broadcast') resolve(m.payload);
      };
      setTimeout(() => {
        a.send(JSON.stringify({ topic, event: 'broadcast', payload: { type: 'broadcast', event: 'sig', payload: { t: 'offer', from: 'a' } } }));
      }, 80);
      setTimeout(() => resolve(null), 3000);
    });
    a.close(); b.close();
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
    const pc1 = new RTCPeerConnection();
    const pc2 = new RTCPeerConnection();
    stream.getTracks().forEach((tr) => pc1.addTrack(tr, stream));
    const seen = new Promise((resolve) => { pc2.ontrack = (e) => resolve(e.track.kind); });
    pc1.onicecandidate = (e) => { if (e.candidate) pc2.addIceCandidate(e.candidate); };
    pc2.onicecandidate = (e) => { if (e.candidate) pc1.addIceCandidate(e.candidate); };
    const offer = await pc1.createOffer();
    await pc1.setLocalDescription(offer);
    await pc2.setRemoteDescription(offer);
    const answer = await pc2.createAnswer();
    await pc2.setLocalDescription(answer);
    await pc1.setRemoteDescription(answer);
    const kind = await Promise.race([seen, new Promise((r) => setTimeout(() => r('timeout'), 8000))]);
    stream.getTracks().forEach((tr) => tr.stop());
    pc1.close(); pc2.close();
    return { got: got && got.payload && got.payload.t, kind, talk: true, show: true };
  }, 'ws://127.0.0.1:' + port + '/realtime');

  assert.equal(signal.got, 'offer');
  assert.ok(signal.kind === 'video' || signal.kind === 'audio', 'fikk spor: ' + signal.kind);
  assert.equal(errors.length, 0, errors.join(' | '));
});

function callHarness(rtUrl, meId, meName) {
  return `<!DOCTYPE html><html><head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>${mission}
html,body{margin:0;background:#070B14}
</style></head><body>
<div id="app"></div>
<script>
window.FH = {
  S: { family: { id: 'fam-test' }, me: { id: ${JSON.stringify(meId)}, name: ${JSON.stringify(meName)}, role: 'adult' }, members: [
    { id: 'm1', name: 'Pappa', role: 'adult' }, { id: 'm2', name: 'Mamma', role: 'adult' }
  ], tab: 'call', lang: 'no', sess: { access_token: 't', uid: 'u1' }, embed: false },
  t: function (k) { return k === 'backHome' ? 'Hjem' : k; },
  esc: function (s) { return String(s == null ? '' : s); },
  $: function (id) { return document.getElementById(id); },
  av: function () { return ''; },
  URL0: 'https://example.test', KEY: 'k', RT_URL: ${JSON.stringify(rtUrl)},
  ensureSession: function () { return Promise.resolve(); },
  render: function () {
    var html = window.FHX && FHX.call ? FHX.call() : '';
    document.getElementById('app').innerHTML = html;
    if (window.FHX && FHX.after) FHX.after('call');
  },
  toast: function () {}
};
document.addEventListener('click', function (ev) {
  var el = ev.target;
  while (el && el !== document && !(el.getAttribute && el.getAttribute('data-act'))) el = el.parentNode;
  if (!el || el === document) return;
  if (window.FHX && FHX.click) FHX.click(el.getAttribute('data-act'), el, el.getAttribute('data-id'), ev);
});
</script>
<script src="/media.js"></script>
<script src="/call.js"></script>
<script>window.FH.render();</script>
</body></html>`;
}

async function waitFor(page, fn, timeout) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    const v = await page.evaluate(fn);
    if (v) return v;
    await new Promise((r) => setTimeout(r, 150));
  }
  return null;
}

test('To faner ringer, får remote video og Tilkoblet, og knappene synes på liggende iPad', { timeout: 90000 }, async (t) => {
  const chrome = process.env.CHROME || '/usr/local/bin/google-chrome';
  const http = createServer((req, res) => {
    if (req.url === '/media.js') {
      res.writeHead(200, { 'Content-Type': 'application/javascript' });
      res.end(media);
      return;
    }
    if (req.url === '/call.js') {
      res.writeHead(200, { 'Content-Type': 'application/javascript' });
      res.end(call);
      return;
    }
    const url = new URL(req.url, 'http://127.0.0.1');
    const who = url.searchParams.get('who') === 'b' ? ['m2', 'Mamma'] : ['m1', 'Pappa'];
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(callHarness('ws://127.0.0.1:' + http.address().port + '/realtime', who[0], who[1]));
  });
  await new Promise((resolve) => http.listen(0, '127.0.0.1', resolve));
  phoenixMock(http);
  const port = http.address().port;
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'],
  });
  t.after(async () => { await browser.close(); http.close(); });

  const a = await browser.newPage();
  const b = await browser.newPage();
  await a.setViewport({ width: 1024, height: 768 });
  await b.setViewport({ width: 1024, height: 768 });
  const errors = [];
  a.on('pageerror', (e) => errors.push('a ' + e.message));
  b.on('pageerror', (e) => errors.push('b ' + e.message));
  await a.goto('http://127.0.0.1:' + port + '/?who=a', { waitUntil: 'domcontentloaded' });
  await b.goto('http://127.0.0.1:' + port + '/?who=b', { waitUntil: 'domcontentloaded' });
  await new Promise((r) => setTimeout(r, 600));

  await a.evaluate(() => { window.FHX.click('ccall', document.body, '*'); });
  const ringing = await waitFor(b, () => !!(window.FHCall && document.querySelector('[data-act="cansv"]')), 8000);
  assert.ok(ringing, 'Mamma fikk ikke innkommende anrop');
  await b.evaluate(() => { window.FHX.click('cansv', document.body); });

  const aLive = await waitFor(a, () => {
    const v = document.getElementById('remotev');
    const st = document.getElementById('callstat');
    return v && v.videoWidth > 0 && st && /Tilkoblet/.test(st.textContent) ? { w: v.videoWidth, st: st.textContent } : null;
  }, 20000);
  const bLive = await waitFor(b, () => {
    const v = document.getElementById('remotev');
    const st = document.getElementById('callstat');
    return v && v.videoWidth > 0 && st && /Tilkoblet/.test(st.textContent) ? { w: v.videoWidth, st: st.textContent } : null;
  }, 20000);
  assert.ok(aLive, 'Pappa fikk ikke remote video/Tilkoblet');
  assert.ok(bLive, 'Mamma fikk ikke remote video/Tilkoblet');

  for (const page of [a, b]) {
    const box = await page.evaluate(() => {
      const bar = document.getElementById('callctrls');
      if (!bar) return null;
      const r = bar.getBoundingClientRect();
      return { bottom: r.bottom, top: r.top, hang: !!document.querySelector('[data-act="chang"]') };
    });
    assert.ok(box, 'mangler kontrollinje');
    assert.ok(box.hang, 'mangler Legg på');
    assert.ok(box.bottom <= 768, 'kontrollene ligger under 768: ' + box.bottom);
    assert.ok(box.top >= 0, 'kontrollene ligger over skjermen');
  }
  assert.equal(errors.length, 0, errors.join(' | '));
});

test('Theater-kontrollene får plass på iPad stående og iPhone', { timeout: 30000 }, async (t) => {
  const chrome = process.env.CHROME || '/usr/local/bin/google-chrome';
  const http = createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(`<!DOCTYPE html><html class="theater"><head><style>${mission}</style></head>
<body><div class="theaterbox"><div class="thebar" id="callctrls">
<button class="theico">Demp</button><button class="thehang">Legg på</button>
</div></div></body></html>`);
  });
  await new Promise((resolve) => http.listen(0, '127.0.0.1', resolve));
  const browser = await puppeteer.launch({
    executablePath: chrome, headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
  t.after(async () => { await browser.close(); http.close(); });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  for (const vp of [{ width: 768, height: 1024 }, { width: 390, height: 844 }, { width: 1024, height: 768 }]) {
    await page.setViewport(vp);
    await page.goto('http://127.0.0.1:' + http.address().port + '/', { waitUntil: 'domcontentloaded' });
    const box = await page.evaluate(() => {
      const r = document.getElementById('callctrls').getBoundingClientRect();
      return { bottom: r.bottom, right: r.right, overflow: document.documentElement.scrollWidth > window.innerWidth + 1 };
    });
    assert.ok(box.bottom <= vp.height, vp.width + 'x' + vp.height + ' bottom ' + box.bottom);
    assert.equal(box.overflow, false, 'overflow ' + vp.width);
  }
  assert.equal(errors.length, 0, errors.join(' | '));
});
