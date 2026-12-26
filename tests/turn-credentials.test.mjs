import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import {
  createTurnHandler,
  normalizeIceServers,
  generateHmacTurnCredentials,
  DEFAULT_STUN_SERVERS,
} from '../supabase/functions/turn-credentials/core.ts';

const FAM_A = '11111111-1111-4111-8111-111111111111';
const FAM_B = '22222222-2222-4222-8222-222222222222';
const USER_1 = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
const FIXED_NOW = Date.parse('2026-12-26T20:00:00.000Z');

function makeEnv(map) {
  return (name) => (Object.prototype.hasOwnProperty.call(map, name) ? map[name] : undefined);
}

function makeDeps(overrides = {}) {
  return {
    getEnv: makeEnv(overrides.env || {}),
    verifyUser: overrides.verifyUser || (async (jwt) => (jwt === 'valid-jwt' ? { id: USER_1 } : null)),
    findMembership: overrides.findMembership || (async (userId, requestedFamilyId) => {
      if (userId !== USER_1) return null;
      if (requestedFamilyId && requestedFamilyId !== FAM_A) return null;
      return { id: 'member-1', family_id: FAM_A, role: 'adult' };
    }),
    fetchImpl: overrides.fetchImpl,
    now: () => FIXED_NOW,
  };
}

test('CORS preflight: godkjenner tillatt origin og avviser fremmed origin', async () => {
  const handler = createTurnHandler(makeDeps());

  const okRes = await handler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'OPTIONS',
    headers: { Origin: 'https://ilievskism.github.io' },
  }));
  assert.equal(okRes.status, 204);
  assert.equal(okRes.headers.get('access-control-allow-origin'), 'https://ilievskism.github.io');
  assert.match(okRes.headers.get('cache-control') || '', /no-store/);
  assert.equal(okRes.headers.get('vary'), 'Origin');

  const badRes = await handler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'OPTIONS',
    headers: { Origin: 'https://evil.example' },
  }));
  assert.equal(badRes.status, 403);
  assert.equal(badRes.headers.get('access-control-allow-origin'), null);
});

test('Avviser uautentiserte kall, feil metode og manglende familiemedlemskap', async () => {
  const handler = createTurnHandler(makeDeps({
    env: {
      TURN_SHARED_SECRET: 'super-secret-key',
      TURN_URLS: 'turn:turn.example.com:3478?transport=udp',
    },
  }));

  // Feil HTTP-metode
  const getRes = await handler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'GET',
    headers: { Authorization: 'Bearer valid-jwt' },
  }));
  assert.equal(getRes.status, 405);
  assert.equal(getRes.headers.get('allow'), 'POST, OPTIONS');

  // Mangler Authorization-header
  const noAuth = await handler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'POST',
  }));
  assert.equal(noAuth.status, 401);

  // Ugyldig JWT
  const badAuth = await handler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'POST',
    headers: { Authorization: 'Bearer expired-or-fake' },
  }));
  assert.equal(badAuth.status, 401);

  // Gyldig JWT, men fremmed familie (membership binding)
  const wrongFam = await handler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'POST',
    headers: { Authorization: 'Bearer valid-jwt', 'Content-Type': 'application/json' },
    body: JSON.stringify({ familyId: FAM_B }),
  }));
  assert.equal(wrongFam.status, 403);

  // Ugyldig familyId-format
  const badFam = await handler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'POST',
    headers: { Authorization: 'Bearer valid-jwt', 'Content-Type': 'application/json' },
    body: JSON.stringify({ familyId: 'not-a-uuid' }),
  }));
  assert.equal(badFam.status, 400);
});

test('Cloudflare Calls TURN API: normaliserer iceServers for både moderne iOS og Safari 12', async () => {
  let calledUrl = '';
  let calledAuth = '';
  let calledBody = '';

  const fakeFetch = async (url, init) => {
    calledUrl = String(url);
    calledAuth = init.headers.Authorization;
    calledBody = String(init.body);
    return new Response(JSON.stringify({
      iceServers: {
        urls: [
          'stun:stun.cloudflare.com:3478',
          'turn:turn.cloudflare.com:3478?transport=udp',
          'turn:turn.cloudflare.com:3478?transport=tcp',
          'turns:turn.cloudflare.com:5349?transport=tcp',
        ],
        username: 'cf-temp-user',
        credential: 'cf-temp-pass',
      },
    }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };

  const handler = createTurnHandler(makeDeps({
    env: {
      CLOUDFLARE_TURN_KEY_ID: 'cf-key-123',
      CLOUDFLARE_TURN_API_TOKEN: 'cf-token-xyz',
      TURN_TTL_SECONDS: '1800',
    },
    fetchImpl: fakeFetch,
  }));

  const res = await handler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'POST',
    headers: {
      Origin: 'https://ilievskism.github.io',
      Authorization: 'Bearer valid-jwt',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ familyId: FAM_A }),
  }));

  assert.equal(res.status, 200);
  assert.match(res.headers.get('cache-control') || '', /no-store/);
  assert.equal(res.headers.get('pragma'), 'no-cache');
  assert.equal(res.headers.get('access-control-allow-origin'), 'https://ilievskism.github.io');

  assert.equal(calledUrl, 'https://rtc.live.cloudflare.com/v1/turn/keys/cf-key-123/credentials/generate-ice-servers');
  assert.equal(calledAuth, 'Bearer cf-token-xyz');
  assert.deepEqual(JSON.parse(calledBody), { ttl: 1800 });

  const data = await res.json();
  assert.equal(data.provider, 'cloudflare');
  assert.equal(data.familyId, FAM_A);
  assert.equal(data.ttl, 1800);
  assert.equal(data.refreshAfter, 1350);
  assert.equal(data.expiresAt, '2026-12-26T20:30:00.000Z');
  assert.ok(Array.isArray(data.iceServers));

  // Safari 12-kompatibilitet: hver oppføring skal ha urls som én streng, aldri array
  for (const s of data.iceServers) {
    assert.equal(typeof s.urls, 'string');
    if (s.urls.startsWith('stun:')) {
      assert.equal(s.username, undefined);
      assert.equal(s.credential, undefined);
    } else {
      assert.equal(s.username, 'cf-temp-user');
      assert.equal(s.credential, 'cf-temp-pass');
    }
  }
  assert.ok(data.iceServers.some((s) => s.urls === 'stun:stun.cloudflare.com:3478'));
  assert.ok(data.iceServers.some((s) => s.urls === 'turn:turn.cloudflare.com:3478?transport=udp'));
  assert.ok(data.iceServers.some((s) => s.urls === 'turns:turn.cloudflare.com:5349?transport=tcp'));
});

test('Ephemer HMAC-SHA1 TURN-legitimasjon (coturn) bruker riktig Web Crypto-signatur og kort TTL', async () => {
  const secret = 'coturn-shared-secret-2026';
  const handler = createTurnHandler(makeDeps({
    env: {
      TURN_SHARED_SECRET: secret,
      TURN_URLS: 'turn:turn.familiehjem.no:3478?transport=udp, turns:turn.familiehjem.no:5349?transport=tcp',
      TURN_TTL_SECONDS: '3600',
    },
  }));

  // Klient kan be om kortere TTL (900), men aldri lengre enn serverens grense
  const res = await handler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'POST',
    headers: { Authorization: 'Bearer valid-jwt', 'Content-Type': 'application/json' },
    body: JSON.stringify({ ttl: 900 }),
  }));

  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.provider, 'hmac');
  assert.equal(data.ttl, 900);
  assert.equal(data.expiresAt, '2026-12-26T20:15:00.000Z');

  const turnEntries = data.iceServers.filter((s) => /^turns?:/i.test(s.urls));
  assert.equal(turnEntries.length, 2);

  const { username, credential } = turnEntries[0];
  const expectedExp = Math.floor(FIXED_NOW / 1000) + 900;
  assert.ok(username.startsWith(`${expectedExp}:fh-`));
  // Lekker ikke rå UUID-er i TURN-brukernavnet
  assert.equal(username.includes(FAM_A), false);
  assert.equal(username.includes(USER_1), false);

  // Verifiser HMAC-SHA1 mot Node crypto
  const expectedCred = crypto.createHmac('sha1', secret).update(username).digest('base64');
  assert.equal(credential, expectedCred);

  // Prøv å be om altfor lang TTL – skal begrenses til TURN_TTL_SECONDS (3600)
  const capRes = await handler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'POST',
    headers: { Authorization: 'Bearer valid-jwt', 'Content-Type': 'application/json' },
    body: JSON.stringify({ ttl: 999999 }),
  }));
  const capData = await capRes.json();
  assert.equal(capData.ttl, 3600);
});

test('Fallback til HMAC når Cloudflare feiler, og 503 når ingen TURN er konfigurert', async () => {
  const failingFetch = async () => new Response('upstream error', { status: 500 });
  const fallbackHandler = createTurnHandler(makeDeps({
    env: {
      CLOUDFLARE_TURN_KEY_ID: 'cf-key',
      CLOUDFLARE_TURN_API_TOKEN: 'cf-token',
      TURN_SHARED_SECRET: 'backup-secret',
      TURN_URLS: 'turn:backup.example.com:3478?transport=tcp',
    },
    fetchImpl: failingFetch,
  }));

  const fbRes = await fallbackHandler(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'POST',
    headers: { Authorization: 'Bearer valid-jwt' },
  }));
  assert.equal(fbRes.status, 200);
  const fbData = await fbRes.json();
  assert.equal(fbData.provider, 'hmac');
  assert.ok(fbData.iceServers.some((s) => s.urls === 'turn:backup.example.com:3478?transport=tcp'));

  // Ingen TURN-secrets satt -> 503 med STUN-reserve
  const unconfigured = createTurnHandler(makeDeps({ env: {} }));
  const res503 = await unconfigured(new Request('https://example.supabase.co/functions/v1/turn-credentials', {
    method: 'POST',
    headers: { Authorization: 'Bearer valid-jwt' },
  }));
  assert.equal(res503.status, 503);
  const data503 = await res503.json();
  assert.deepEqual(data503.iceServers, [...DEFAULT_STUN_SERVERS]);
});

test('normalizeIceServers filtrerer bort ugyldige URL-er og TURN uten passord', async () => {
  const normalized = normalizeIceServers([
    { urls: ['javascript:alert(1)', 'https://example.com', 'turn:no-auth.example.com:3478'] },
    { urls: ['turn:ok.example.com:3478?transport=udp', 'turn:ok.example.com:3478?transport=udp'], username: 'u', credential: 'p' },
  ], true);

  assert.equal(normalized.filter((s) => s.urls.startsWith('turn:')).length, 1);
  assert.equal(normalized.some((s) => s.urls.startsWith('javascript:')), false);
  assert.equal(normalized.some((s) => s.urls.startsWith('https:')), false);
  assert.ok(normalized.some((s) => s.urls.startsWith('stun:')));

  await assert.rejects(() => generateHmacTurnCredentials({
    secret: 'abc',
    urls: ['stun:only-stun.example.com:3478'],
    familyId: FAM_A,
    userId: USER_1,
    ttlSeconds: 600,
    nowMs: FIXED_NOW,
  }));
});

test('Supabase config og Edge Function-oppsett har verify_jwt = true og MIT-lisenskommentar', () => {
  const cfg = readFileSync(new URL('../supabase/config.toml', import.meta.url), 'utf8');
  const idx = readFileSync(new URL('../supabase/functions/turn-credentials/index.ts', import.meta.url), 'utf8');
  const wf = readFileSync(new URL('../.github/workflows/supabase.yml', import.meta.url), 'utf8');

  assert.match(cfg, /\[functions\.turn-credentials\][\s\S]*verify_jwt\s*=\s*true/);
  assert.match(idx, /MIT/);
  assert.match(idx, /from\('members'\)/);
  assert.match(wf, /supabase functions deploy turn-credentials/);
});
