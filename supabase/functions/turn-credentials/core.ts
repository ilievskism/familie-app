// Familie Hjem – kjernefunksjoner for JWT-beskyttet TURN-legitimasjon (G2).
// Ren Web Standard TypeScript (ingen tredjepartsavhengigheter; kun Web Crypto + Fetch).
// Normaliserer iceServers for både moderne iOS/nettlesere og Safari 12 (iPad mini 2).

export interface IceServer {
  urls: string;
  username?: string;
  credential?: string;
}

export interface TurnResponseBody {
  iceServers: IceServer[];
  ttl: number;
  expiresAt: string;
  refreshAfter: number;
  provider: 'cloudflare' | 'hmac';
  familyId: string;
}

export interface Membership {
  id: string;
  family_id: string;
  role: string;
}

export interface TurnHandlerDeps {
  getEnv: (name: string) => string | undefined;
  verifyUser: (jwt: string) => Promise<{ id: string } | null>;
  findMembership: (userId: string, requestedFamilyId: string | null) => Promise<Membership | null>;
  fetchImpl?: typeof fetch;
  now?: () => number;
}

export const DEFAULT_STUN_SERVERS: readonly IceServer[] = Object.freeze([
  { urls: 'stun:stun.cloudflare.com:3478' },
  { urls: 'stun:stun.l.google.com:19302' },
]);

export const DEFAULT_TTL_SECONDS = 3600;
export const MIN_TTL_SECONDS = 300;
export const MAX_TTL_SECONDS = 14400;
const MAX_BODY_BYTES = 4096;
const CLOUDFLARE_TIMEOUT_MS = 8000;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ICE_URL_RE = /^(stuns?|turns?):[^\s]+$/i;
const TURN_URL_RE = /^turns?:/i;
const STUN_URL_RE = /^stuns?:/i;
const DEFAULT_ALLOWED_ORIGINS = ['https://ilievskism.github.io'];
const LOCALHOST_ORIGIN_RE = /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/i;

export function resolveTtl(raw: unknown, fallback = DEFAULT_TTL_SECONDS, maxTtl = MAX_TTL_SECONDS): number {
  const cap = Math.max(MIN_TTL_SECONDS, Math.min(MAX_TTL_SECONDS, maxTtl));
  const num = typeof raw === 'number' ? raw : typeof raw === 'string' && raw.trim() !== '' ? Number(raw) : NaN;
  if (!Number.isFinite(num)) return Math.max(MIN_TTL_SECONDS, Math.min(cap, fallback));
  return Math.max(MIN_TTL_SECONDS, Math.min(cap, Math.floor(num)));
}

export function isAllowedOrigin(origin: string | null, configuredOrigins?: string): boolean {
  if (!origin) return true;
  const cleanOrigin = origin.trim().replace(/\/+$/, '');
  if (!cleanOrigin) return true;

  if (configuredOrigins && configuredOrigins.trim() !== '') {
    const list = configuredOrigins
      .split(',')
      .map((s) => s.trim().replace(/\/+$/, ''))
      .filter(Boolean);
    if (list.includes('*')) return true;
    return list.includes(cleanOrigin);
  }

  if (DEFAULT_ALLOWED_ORIGINS.includes(cleanOrigin)) return true;
  return LOCALHOST_ORIGIN_RE.test(cleanOrigin);
}

export function buildHeaders(origin: string | null, configuredOrigins?: string, extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {
    'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
    Pragma: 'no-cache',
    Vary: 'Origin',
    'X-Content-Type-Options': 'nosniff',
  };

  if (origin && isAllowedOrigin(origin, configuredOrigins)) {
    headers['Access-Control-Allow-Origin'] = origin.trim().replace(/\/+$/, '');
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'authorization, x-client-info, apikey, content-type';
    headers['Access-Control-Max-Age'] = '600';
  }

  if (extra) {
    for (const [k, v] of Object.entries(extra)) headers[k] = v;
  }
  return headers;
}

/**
 * Normaliserer en vilkårlig ICE-serverliste (objekt eller array, streng eller array av URL-er)
 * til flate, enkelt-URL IceServer-objekter som fungerer stabilt i både Safari 12 (iPad mini 2)
 * og moderne iOS/nettlesere.
 */
export function normalizeIceServers(raw: unknown, includeDefaultStun = true): IceServer[] {
  const items: unknown[] = Array.isArray(raw) ? raw : raw && typeof raw === 'object' ? [raw] : [];
  const stunEntries: IceServer[] = [];
  const turnEntries: IceServer[] = [];
  const seen = new Set<string>();

  const pushUrl = (url: string, username?: string, credential?: string) => {
    const clean = url.trim();
    if (!ICE_URL_RE.test(clean)) return;

    if (STUN_URL_RE.test(clean)) {
      const key = `stun|${clean}`;
      if (seen.has(key)) return;
      seen.add(key);
      stunEntries.push({ urls: clean });
      return;
    }

    if (TURN_URL_RE.test(clean)) {
      if (!username || !credential) return;
      const key = `turn|${clean}|${username}`;
      if (seen.has(key)) return;
      seen.add(key);
      turnEntries.push({ urls: clean, username, credential });
    }
  };

  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const rawUrls = rec.urls ?? rec.url;
    const urlList = Array.isArray(rawUrls)
      ? rawUrls.filter((u): u is string => typeof u === 'string')
      : typeof rawUrls === 'string'
        ? [rawUrls]
        : [];
    const username = typeof rec.username === 'string' && rec.username.length > 0 ? rec.username : undefined;
    const credential = typeof rec.credential === 'string' && rec.credential.length > 0 ? rec.credential : undefined;

    for (const u of urlList) pushUrl(u, username, credential);
  }

  if (includeDefaultStun) {
    for (const def of DEFAULT_STUN_SERVERS) pushUrl(def.urls);
  }

  return [...stunEntries, ...turnEntries];
}

export function hasTurnServer(servers: readonly IceServer[]): boolean {
  return servers.some((s) => TURN_URL_RE.test(s.urls) && Boolean(s.username) && Boolean(s.credential));
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

function bytesToHex(bytes: Uint8Array): string {
  let hex = '';
  for (let i = 0; i < bytes.length; i++) hex += bytes[i].toString(16).padStart(2, '0');
  return hex;
}

/**
 * Genererer ephemere HMAC-SHA1 TURN-legitimasjon (coturn use-auth-secret / RFC TURN REST API)
 * via Web Crypto. Binder brukernavnet til utløpstidspunkt + anonymisert hash av familie/bruker.
 */
export async function generateHmacTurnCredentials(opts: {
  secret: string;
  urls: string[];
  familyId: string;
  userId: string;
  ttlSeconds: number;
  nowMs?: number;
  usernamePrefix?: string;
}): Promise<{ iceServers: IceServer[]; ttl: number; expiresAt: string; provider: 'hmac' }> {
  const nowMs = opts.nowMs ?? Date.now();
  const ttl = resolveTtl(opts.ttlSeconds);
  const expEpoch = Math.floor(nowMs / 1000) + ttl;
  const prefix = (opts.usernamePrefix || 'fh').replace(/[^a-zA-Z0-9_-]/g, '') || 'fh';

  const enc = new TextEncoder();
  const tagDigest = await crypto.subtle.digest('SHA-256', enc.encode(`${opts.familyId}:${opts.userId}`));
  const opaqueTag = bytesToHex(new Uint8Array(tagDigest)).slice(0, 16);
  const username = `${expEpoch}:${prefix}-${opaqueTag}`;

  const hmacKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(opts.secret),
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', hmacKey, enc.encode(username));
  const credential = bytesToBase64(new Uint8Array(sig));

  const iceServers = normalizeIceServers([{ urls: opts.urls, username, credential }], true);
  if (!hasTurnServer(iceServers)) {
    throw new Error('TURN_URLS mangler gyldig turn:/turns:-adresse');
  }

  return {
    iceServers,
    ttl,
    expiresAt: new Date(expEpoch * 1000).toISOString(),
    provider: 'hmac',
  };
}

/**
 * Henter kortsiktige TURN-legitimasjoner fra Cloudflare Calls TURN API.
 * Støtter både objekt- og array-format fra Cloudflare og normaliserer til Safari 12-trygg form.
 */
export async function fetchCloudflareTurnCredentials(opts: {
  keyId: string;
  apiToken: string;
  ttlSeconds: number;
  fetchImpl?: typeof fetch;
  apiBaseUrl?: string;
  timeoutMs?: number;
  nowMs?: number;
}): Promise<{ iceServers: IceServer[]; ttl: number; expiresAt: string; provider: 'cloudflare' }> {
  const fetchFn = opts.fetchImpl ?? fetch;
  const ttl = resolveTtl(opts.ttlSeconds);
  const baseUrl = (opts.apiBaseUrl || 'https://rtc.live.cloudflare.com').replace(/\/+$/, '');
  const endpoint = `${baseUrl}/v1/turn/keys/${encodeURIComponent(opts.keyId)}/credentials/generate-ice-servers`;

  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), opts.timeoutMs ?? CLOUDFLARE_TIMEOUT_MS);
  try {
    const res = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${opts.apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ttl }),
      signal: ac.signal,
    });

    if (!res.ok) {
      throw new Error(`Cloudflare TURN API svarte HTTP ${res.status}`);
    }

    const payload = (await res.json()) as Record<string, unknown> | null;
    const rawServers = payload && typeof payload === 'object' && 'iceServers' in payload ? payload.iceServers : payload;
    const iceServers = normalizeIceServers(rawServers, true);
    if (!hasTurnServer(iceServers)) {
      throw new Error('Cloudflare TURN API returnerte ingen gyldige TURN-servere');
    }

    const nowMs = opts.nowMs ?? Date.now();
    const expiresAt = new Date((Math.floor(nowMs / 1000) + ttl) * 1000).toISOString();
    return { iceServers, ttl, expiresAt, provider: 'cloudflare' };
  } finally {
    clearTimeout(timer);
  }
}

export function createTurnHandler(deps: TurnHandlerDeps): (req: Request) => Promise<Response> {
  const getNow = deps.now ?? (() => Date.now());
  const fetchImpl = deps.fetchImpl ?? fetch;

  return async (req: Request): Promise<Response> => {
    const origin = req.headers.get('Origin');
    const configuredOrigins = deps.getEnv('TURN_ALLOWED_ORIGINS');

    const respond = (body: unknown, status = 200, extraHeaders?: Record<string, string>) =>
      new Response(JSON.stringify(body), {
        status,
        headers: buildHeaders(origin, configuredOrigins, { 'Content-Type': 'application/json', ...extraHeaders }),
      });

    if (req.method === 'OPTIONS') {
      if (origin && !isAllowedOrigin(origin, configuredOrigins)) {
        return new Response(null, { status: 403, headers: buildHeaders(null, configuredOrigins) });
      }
      return new Response(null, { status: 204, headers: buildHeaders(origin, configuredOrigins) });
    }

    if (origin && !isAllowedOrigin(origin, configuredOrigins)) {
      return respond({ error: 'origin not allowed' }, 403);
    }

    if (req.method !== 'POST') {
      return respond({ error: 'method not allowed' }, 405, { Allow: 'POST, OPTIONS' });
    }

    const authHeader = req.headers.get('Authorization') ?? '';
    const bearerMatch = /^Bearer\s+([^\s]+)$/i.exec(authHeader.trim());
    if (!bearerMatch) {
      return respond({ error: 'not signed in' }, 401);
    }
    const jwt = bearerMatch[1];

    try {
      const user = await deps.verifyUser(jwt);
      if (!user?.id) {
        return respond({ error: 'not signed in' }, 401);
      }

      let requestedFamilyId: string | null = null;
      let requestedTtl: unknown = undefined;

      const rawBody = await req.text();
      if (rawBody.length > MAX_BODY_BYTES) {
        return respond({ error: 'payload too large' }, 413);
      }
      if (rawBody.trim() !== '') {
        let parsed: unknown;
        try {
          parsed = JSON.parse(rawBody);
        } catch {
          return respond({ error: 'bad request' }, 400);
        }
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          return respond({ error: 'bad request' }, 400);
        }
        const rec = parsed as Record<string, unknown>;
        if (rec.familyId !== undefined && rec.familyId !== null && rec.familyId !== '') {
          if (typeof rec.familyId !== 'string' || !UUID_RE.test(rec.familyId)) {
            return respond({ error: 'invalid familyId' }, 400);
          }
          requestedFamilyId = rec.familyId;
        }
        if (rec.ttl !== undefined) {
          requestedTtl = rec.ttl;
        }
      }

      const membership = await deps.findMembership(user.id, requestedFamilyId);
      if (!membership?.family_id) {
        return respond({ error: 'forbidden' }, 403);
      }

      const serverMaxTtl = resolveTtl(deps.getEnv('TURN_TTL_SECONDS'), DEFAULT_TTL_SECONDS, MAX_TTL_SECONDS);
      const ttl = requestedTtl !== undefined ? resolveTtl(requestedTtl, serverMaxTtl, serverMaxTtl) : serverMaxTtl;

      const cfKeyId = deps.getEnv('CLOUDFLARE_TURN_KEY_ID')?.trim() || '';
      const cfApiToken = deps.getEnv('CLOUDFLARE_TURN_API_TOKEN')?.trim() || '';
      const hasCloudflare = Boolean(cfKeyId && cfApiToken);

      const hmacSecret = deps.getEnv('TURN_SHARED_SECRET')?.trim() || '';
      const hmacUrls = (deps.getEnv('TURN_URLS') || '')
        .split(',')
        .map((u) => u.trim())
        .filter(Boolean);
      const hasHmac = Boolean(hmacSecret && hmacUrls.length > 0);

      if (!hasCloudflare && !hasHmac) {
        return respond({ error: 'turn not configured', iceServers: [...DEFAULT_STUN_SERVERS] }, 503);
      }

      const nowMs = getNow();
      let creds: { iceServers: IceServer[]; ttl: number; expiresAt: string; provider: 'cloudflare' | 'hmac' } | null = null;

      if (hasCloudflare) {
        try {
          creds = await fetchCloudflareTurnCredentials({
            keyId: cfKeyId,
            apiToken: cfApiToken,
            ttlSeconds: ttl,
            fetchImpl,
            apiBaseUrl: deps.getEnv('CLOUDFLARE_TURN_API_BASE_URL'),
            nowMs,
          });
        } catch (err) {
          console.error('turn-credentials cloudflare error:', err instanceof Error ? err.message : 'upstream failed');
          if (!hasHmac) {
            return respond({ error: 'turn provider unavailable', iceServers: [...DEFAULT_STUN_SERVERS] }, 502);
          }
        }
      }

      if (!creds && hasHmac) {
        creds = await generateHmacTurnCredentials({
          secret: hmacSecret,
          urls: hmacUrls,
          familyId: membership.family_id,
          userId: user.id,
          ttlSeconds: ttl,
          nowMs,
          usernamePrefix: deps.getEnv('TURN_USERNAME_PREFIX'),
        });
      }

      if (!creds) {
        return respond({ error: 'turn provider unavailable', iceServers: [...DEFAULT_STUN_SERVERS] }, 502);
      }

      const body: TurnResponseBody = {
        iceServers: creds.iceServers,
        ttl: creds.ttl,
        expiresAt: creds.expiresAt,
        refreshAfter: Math.max(60, Math.floor(creds.ttl * 0.75)),
        provider: creds.provider,
        familyId: membership.family_id,
      };
      return respond(body, 200);
    } catch (err) {
      console.error('turn-credentials internal error:', err instanceof Error ? err.message : 'unknown');
      return respond({ error: 'internal error' }, 500);
    }
  };
}
