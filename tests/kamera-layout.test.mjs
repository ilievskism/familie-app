// Kamera/Monitor: emoji-raden skal ligge over glass-kontrollbaren, aldri bak den.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const live = readFileSync(new URL('../web/live.js', import.meta.url), 'utf8');
const style = readFileSync(new URL('../web/style.css', import.meta.url), 'utf8');
const familie = readFileSync(new URL('../web/familie.css', import.meta.url), 'utf8');
const mission = readFileSync(new URL('../web/mission.css', import.meta.url), 'utf8');

test('live.js legger emoji-rad og camctrls i samme thedock', () => {
  assert.match(live, /class="thedock"/);
  assert.match(live, /theaterreacts/);
  assert.match(live, /id="camctrls"/);
  const docks = live.split('class="thedock"').length - 1;
  assert.equal(docks, 2, 'seer og stasjon skal begge ha thedock');
});

function harnessHtml() {
  return `<!DOCTYPE html><html class="theater"><head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>${style}
${familie}
${mission}
html,body{margin:0;background:#070B14}
</style></head>
<body>
<div class="theaterbox" id="theaterbox">
<video class="theater remotev"></video>
<div class="thehud"><button class="theback">‹ Lukk</button><div class="thepill">Tilkoblet</div></div>
<div class="thedock">
<div class="reacts theaterreacts">
<button>❤️</button><button>👋</button><button>😘</button><button>😂</button><button>🐶</button><button>⭐</button>
</div>
<div class="thebar" id="camctrls">
<button class="theico"><b>🎙️</b><span>Snakk</span></button>
<button class="theico"><b>📹</b><span>Vis meg</span></button>
<button class="theico"><b>🌙</b><span>I natt</span></button>
<button class="theico"><b>📣</b><span>Rop på dem</span></button>
<button class="thehang">Lukk</button>
</div>
</div>
</div>
</body></html>`;
}

test('Emoji-raden overlapper ikke kontrollbaren i stående og liggende', { timeout: 30000 }, async (t) => {
  const chrome = process.env.CHROME || '/usr/local/bin/google-chrome';
  const http = createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(harnessHtml());
  });
  await new Promise((resolve) => http.listen(0, '127.0.0.1', resolve));
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage'],
  });
  t.after(async () => { await browser.close(); http.close(); });

  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const porter = [
    { width: 390, height: 844 },
    { width: 844, height: 390 },
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
  ];
  for (const vp of porter) {
    await page.setViewport(vp);
    await page.goto('http://127.0.0.1:' + http.address().port + '/', { waitUntil: 'domcontentloaded' });
    const box = await page.evaluate(() => {
      const emoji = document.querySelector('.theaterreacts');
      const bar = document.getElementById('camctrls');
      if (!emoji || !bar) return null;
      const emojiRect = emoji.getBoundingClientRect();
      const barRect = bar.getBoundingClientRect();
      return {
        emojiBottom: emojiRect.bottom,
        barTop: barRect.top,
        gap: barRect.top - emojiRect.bottom,
        barBottom: barRect.bottom,
        emojiTop: emojiRect.top,
      };
    });
    const label = vp.width + 'x' + vp.height;
    assert.ok(box, 'mangler emoji-rad eller kontrollbar på ' + label);
    assert.ok(box.emojiBottom <= box.barTop, label + ' emoji overlapper bar: ' + box.emojiBottom + ' > ' + box.barTop);
    assert.ok(box.gap >= 8, label + ' for lite luft: ' + box.gap);
    assert.ok(box.gap <= 12, label + ' for mye luft: ' + box.gap);
    assert.ok(box.barBottom <= vp.height, label + ' kontrollbar under skjermen: ' + box.barBottom);
    assert.ok(box.emojiTop >= 0, label + ' emoji over skjermen');
  }
  assert.equal(errors.length, 0, errors.join(' | '));
});
