// Planlagt morgen/kveld for alle familier. Samme regler som notify type=digest.
// Krever DIGEST_SECRET. Sletter ingen data. Ett varsel per familie per slag per dag.
// Skalerer med paginering, bolkevis kjøring og 100-meldings grense mot Expo Push API.
// Lisens på avhengighet: @supabase/supabase-js (MIT).
import { createClient } from 'npm:@supabase/supabase-js@2';

const TZ = 'Europe/Oslo';
const EXPO_TOKEN_RE = /^Expo(nent)?PushToken\[[^\]]+\]$/;
const PAGE_SIZE = 500;
const CONCURRENCY = 10;

const TXT: Record<string, Record<string, string>> = {
  no: { home: 'Hjemme', family: 'Familiechat', sleepOne: '{name} sa noe kl. {time} – trykk for å høre', sleepMany: '{n} søvnklipp i natt – trykk for å høre', chAm: 'Dagens utfordring er {task}', chPm: '{n} bilder venter på deg' },
  mk: { home: 'Дома', family: 'Семеен чет', sleepOne: '{name} кажа нешто во {time} – допри за да слушнеш', sleepMany: '{n} ноќни снимки – допри за да слушнеш', chAm: 'Денешниот предизвик е {task}', chPm: '{n} слики те чекаат' },
  en: { home: 'Home', family: 'Family chat', sleepOne: '{name} said something at {time} – tap to listen', sleepMany: '{n} sleep clips last night – tap to listen', chAm: "Today's challenge is {task}", chPm: '{n} photos are waiting for you' },
};
const CH = [
  { no: 'Vis fram sokkene dine', mk: 'Покажи ги чорапите', en: 'Show us your socks' },
  { no: 'Finn noe blått', mk: 'Најди нешто сино', en: 'Find something blue' },
  { no: 'Tegn hunden', mk: 'Нацртај го кучето', en: 'Draw the dog' },
  { no: 'Ta et bilde ut av vinduet', mk: 'Сликај низ прозорецот', en: 'Take a picture out of your window' },
  { no: 'Lag det rareste ansiktet du kan', mk: 'Направи најсмешна гримаса', en: 'Pull the silliest face you can' },
  { no: 'Finn noe som vokser', mk: 'Најди нешто што расте', en: 'Find something that grows' },
  { no: 'Vis fram skoene du har på deg i dag', mk: 'Покажи ги чевлите од денес', en: 'Show the shoes you are wearing today' },
  { no: 'Vis fram boka du leser', mk: 'Покажи ја книгата што ја читаш', en: 'Show the book you are reading' },
  { no: 'Vis fram noe du har spist i dag', mk: 'Покажи нешто што го јадеше денес', en: 'Show something you ate today' },
  { no: 'Ta et bilde av noe du er glad i', mk: 'Сликај нешто што го сакаш', en: 'Take a picture of something you love' },
  { no: 'Vis fram det eldste du eier', mk: 'Покажи го најстарото што го имаш', en: 'Show the oldest thing you own' },
  { no: 'Ta et bilde av hendene dine', mk: 'Сликај ги своите раце', en: 'Take a picture of your hands' },
  { no: 'Få med fem farger i ett bilde', mk: 'Фати пет бои на една слика', en: 'Get five colours into one picture' },
  { no: 'Vis fram favorittplassen din hjemme', mk: 'Покажи го омиленото катче дома', en: 'Show your favourite spot at home' },
  { no: 'Ta et bilde av himmelen akkurat nå', mk: 'Сликај го небото сега', en: 'Take a picture of the sky right now' },
  { no: 'Vis fram noe som lager lyd', mk: 'Покажи нешто што прави звук', en: 'Show something that makes a sound' },
  { no: 'Vis fram noe du har ryddet i dag', mk: 'Покажи нешто што го расчисти денес', en: 'Show something you tidied up today' },
  { no: 'Ta et bilde av skyggen din', mk: 'Сликај ја својата сенка', en: 'Take a picture of your shadow' },
  { no: 'Vis fram middagen din', mk: 'Покажи ја вечерата', en: 'Show us your dinner' },
  { no: 'Finn noe helt rundt', mk: 'Најди нешто сосема тркалезно', en: 'Find something perfectly round' },
  { no: 'Vis fram det varmeste du eier', mk: 'Покажи го најтоплото што го имаш', en: 'Show the warmest thing you own' },
  { no: 'Ta et bilde av noe gammelt og fint', mk: 'Сликај нешто старо и убаво', en: 'Take a picture of something old and lovely' },
  { no: 'Finn et spor etter noen: fot, pote eller hjul', mk: 'Најди траг: стапало, шепа или тркало', en: 'Find a track: a foot, a paw or a wheel' },
  { no: 'Ta et bilde sammen med noen', mk: 'Сликај се со некого', en: 'Take a picture together with someone' },
];

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors() });
  if (req.method !== 'POST') return json({ error: 'method not allowed' }, 405);
  const secret = Deno.env.get('DIGEST_SECRET') || '';
  if (!secret || !safeEqual(req.headers.get('x-digest-secret') || '', secret)) {
    return json({ error: 'forbidden' }, 403);
  }
  try {
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const now = new Date();
    const hour = localHour(now);
    const kinds = hour >= 19 ? ['challenge_pm'] : ['sleep_am', 'challenge_am'];
    const day = ymdLocal(now);

    let sent = 0;
    let from = 0;
    while (true) {
      const { data: families, error } = await admin.from('families')
        .select('id').order('id', { ascending: true }).range(from, from + PAGE_SIZE - 1);
      if (error) throw error;
      if (!families?.length) break;

      for (let i = 0; i < families.length; i += CONCURRENCY) {
        const batch = families.slice(i, i + CONCURRENCY);
        const counts = await Promise.all(batch.map((fam) => runFamily(admin, fam.id, kinds, now, day)));
        for (const c of counts) sent += c;
      }
      if (families.length < PAGE_SIZE) break;
      from += PAGE_SIZE;
    }
    return json({ ok: true, sent });
  } catch (e) {
    console.error('digest error:', e);
    return json({ error: 'internal error' }, 500);
  }
});

async function runFamily(admin: any, familyId: string, kinds: string[], now: Date, day: string) {
  const { data: members } = await admin.from('members').select('id, name, lang, role, push_token, user_id').eq('family_id', familyId);
  const adults = (members ?? []).filter((m: any) => validToken(m.push_token) && m.user_id && (m.role === 'adult' || m.role === 'grand'));
  let sent = 0;
  for (const kind of kinds) {
    // Atomisk lås i notify_log FØR sending hindrer dobbeltvarsel mellom cron og app-kall
    const { error: logErr } = await admin.from('notify_log').insert({ family_id: familyId, kind, day });
    if (logErr) {
      if (logErr.code === '23505') continue;
      console.error('digest notify_log error:', familyId, kind, logErr.code);
      continue;
    }
    const messages = await build(admin, familyId, kind, day, now, adults);
    if (messages.length) {
      await push(messages);
      sent += messages.length;
    }
  }
  return sent;
}

async function build(admin: any, familyId: string, kind: string, day: string, now: Date, adults: any[]) {
  if (!adults.length) return [];
  if (kind === 'sleep_am') {
    const start = nightStart(now);
    const until = new Date(start.getTime() + 86400000);
    const { data: clips } = await admin.from('sleep_clips').select('id, at, label').eq('family_id', familyId)
      .gte('at', start.toISOString()).lt('at', until.toISOString()).order('at');
    if (!clips?.length) return [];
    const first = clips[0];
    const time = clockLocal(first.at);
    return adults.map((m) => {
      const t = TXT[m.lang] ?? TXT.no;
      const body = clips.length === 1
        ? t.sleepOne.replace('{name}', first.label || t.home).replace('{time}', time)
        : t.sleepMany.replace('{n}', String(clips.length));
      return quiet(m.push_token, t.home, body, { type: 'sleep', familyId });
    });
  }
  const { data: row } = await admin.from('challenges').select('idx, text').eq('family_id', familyId).eq('day', day).maybeSingle();
  const { data: shots } = await admin.from('challenge_shots').select('member_id').eq('family_id', familyId).eq('day', day);
  const done = new Set((shots ?? []).map((s: { member_id: string }) => s.member_id));
  if (kind === 'challenge_am') {
    return adults.filter((m) => !done.has(m.id)).map((m) => {
      const t = TXT[m.lang] ?? TXT.no;
      return quiet(m.push_token, t.family, t.chAm.replace('{task}', challengeText(row, m.lang, day)), { type: 'challenge', familyId });
    });
  }
  const n = (shots ?? []).length;
  if (!n) return [];
  return adults.map((m) => {
    const t = TXT[m.lang] ?? TXT.no;
    return quiet(m.push_token, t.family, t.chPm.replace('{n}', String(n)), { type: 'challenge', familyId });
  });
}

function safeEqual(a: string, b: string) {
  const ea = new TextEncoder().encode(a);
  const eb = new TextEncoder().encode(b);
  if (ea.length !== eb.length) return false;
  let diff = 0;
  for (let i = 0; i < ea.length; i++) diff |= ea[i] ^ eb[i];
  return diff === 0;
}
function validToken(tok: unknown): tok is string {
  return typeof tok === 'string' && EXPO_TOKEN_RE.test(tok);
}
function quiet(to: string, title: string, body: string, data: Record<string, unknown>) {
  return { to, title, body, sound: null, priority: 'default', data };
}
function challengeText(row: { idx?: number; text?: string } | null, lang: string, day: string) {
  if (row?.text) return row.text;
  const [y, m, d] = day.split('-').map(Number);
  const i = row?.idx ?? Math.round(Date.UTC(y, m - 1, d) / 864e5);
  const c = CH[((i % CH.length) + CH.length) % CH.length];
  return (c as Record<string, string>)[lang] || c.no;
}
function localParts(d: Date) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '00';
  return { y: get('year'), m: get('month'), d: get('day'), h: Number(get('hour')) % 24, min: get('minute') };
}
function localHour(d: Date) { return localParts(d).h; }
function ymdLocal(d: Date) { const p = localParts(d); return `${p.y}-${p.m}-${p.d}`; }
function clockLocal(iso: string) { const p = localParts(new Date(iso)); return `${String(p.h).padStart(2, '0')}:${p.min}`; }
function nightStart(d: Date) {
  const p = localParts(d);
  const noonUtc = new Date(Date.UTC(Number(p.y), Number(p.m) - 1, Number(p.d), 12, 0, 0));
  if (p.h < 12) noonUtc.setUTCDate(noonUtc.getUTCDate() - 1);
  const offsetHours = localParts(noonUtc).h - 12;
  noonUtc.setUTCHours(12 - offsetHours, 0, 0, 0);
  return noonUtc;
}
async function push(messages: Record<string, unknown>[]) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', Accept: 'application/json' };
  const token = Deno.env.get('EXPO_ACCESS_TOKEN');
  if (token) headers.Authorization = `Bearer ${token}`;
  for (let i = 0; i < messages.length; i += 100) {
    const chunk = messages.slice(i, i + 100);
    const res = await fetch('https://exp.host/--/api/v2/push/send', { method: 'POST', headers, body: JSON.stringify(chunk) });
    if (!res.ok) console.error('expo push failed:', res.status);
  }
}
function cors() {
  return { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-digest-secret' };
}
function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(), 'Content-Type': 'application/json' } });
}
