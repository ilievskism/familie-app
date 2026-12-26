// Familie – sender push-varsler gjennom Expo når noe skjer i familien.
// Kalles fra appen etter at en melding er sendt: supabase.functions.invoke('notify', { body: { type: 'message', id } })
// A2/A7: type 'digest' sender ett stille morgenvarsel om søvnklipp, og utfordringsvarsel kl. 08/20.
// Lisens på avhengighet: @supabase/supabase-js (MIT).
import { createClient } from 'npm:@supabase/supabase-js@2';

const TZ = 'Europe/Oslo';
const EXPO_TOKEN_RE = /^Expo(nent)?PushToken\[[^\]]+\]$/;
const FRESH_MS = 5 * 60 * 1000; // Hindrer replay-spam av gamle meldinger/varsler

const TXT: Record<string, Record<string, string>> = {
  no: { photo: '📷 Bilde', family: 'Familiechat', stars: 'fikk stjerner ⭐', sound: '🔔 Høy lyd', cry: '🌙 Gråt eller høy lyd', motion: '🐾 Bevegelse', bark: '🐶 Bjeffing', cough: '😮‍💨 Hoster mye', home: 'Hjemme',
    sleepOne: '{name} sa noe kl. {time} – trykk for å høre', sleepMany: '{n} søvnklipp i natt – trykk for å høre',
    chAm: 'Dagens utfordring er {task}', chPm: '{n} bilder venter på deg' },
  mk: { photo: '📷 Слика', family: 'Семеен чет', stars: 'доби ѕвездички ⭐', sound: '🔔 Силен звук', cry: '🌙 Плач или силен звук', motion: '🐾 Движење', bark: '🐶 Лаење', cough: '😮‍💨 Кашла многу', home: 'Дома',
    sleepOne: '{name} кажа нешто во {time} – допри за да слушнеш', sleepMany: '{n} ноќни снимки – допри за да слушнеш',
    chAm: 'Денешниот предизвик е {task}', chPm: '{n} слики те чекаат' },
  en: { photo: '📷 Photo', family: 'Family chat', stars: 'got stars ⭐', sound: '🔔 Loud sound', cry: '🌙 Crying or loud sound', motion: '🐾 Movement', bark: '🐶 Barking', cough: '😮‍💨 Coughing a lot', home: 'Home',
    sleepOne: '{name} said something at {time} – tap to listen', sleepMany: '{n} sleep clips last night – tap to listen',
    chAm: "Today's challenge is {task}", chPm: '{n} photos are waiting for you' },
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
  try {
    const auth = req.headers.get('Authorization') ?? '';
    const url = Deno.env.get('SUPABASE_URL')!;
    const asUser = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } } });
    const { data: u } = await asUser.auth.getUser();
    if (!u?.user) return json({ error: 'not signed in' }, 401);
    const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

    let body: Record<string, unknown>;
    try { body = await req.json(); } catch { return json({ error: 'bad request' }, 400); }
    const type = body?.type;
    if (type === 'alert') {
      if (typeof body.id !== 'string') return json({ error: 'bad request' }, 400);
      return await sendAlert(admin, u.user.id, body.id);
    }
    if (type === 'digest') {
      const requestedFid = typeof body.familyId === 'string' ? body.familyId : null;
      return await sendDigest(admin, u.user.id, String(body.kind ?? ''), requestedFid);
    }
    if (type !== 'message' || typeof body.id !== 'string') return json({ error: 'bad request' }, 400);

    const { data: msg } = await admin.from('messages').select('id, family_id, sender_id, kind, body, created_at').eq('id', body.id).maybeSingle();
    if (!msg) return json({ error: 'not found' }, 404);
    const { data: me } = await admin.from('members').select('id').eq('family_id', msg.family_id).eq('user_id', u.user.id).limit(1);
    if (!me?.length) return json({ error: 'forbidden' }, 403);
    if (Date.now() - Date.parse(msg.created_at) > FRESH_MS) return json({ sent: 0, skipped: true });

    const { data: fam } = await admin.from('families').select('name').eq('id', msg.family_id).maybeSingle();
    const { data: members } = await admin.from('members').select('id, name, lang, push_token, user_id').eq('family_id', msg.family_id);
    const sender = members?.find((m) => m.id === msg.sender_id);
    const targets = (members ?? []).filter((m) => validToken(m.push_token) && m.user_id && m.user_id !== u.user.id);

    const messages = targets.map((m) => {
      const t = TXT[m.lang] ?? TXT.no;
      const text = msg.kind === 'image' ? t.photo : (msg.body ?? '').slice(0, 180);
      return {
        to: m.push_token,
        title: `${sender?.name ?? '?'} · ${fam?.name ?? t.family}`,
        body: text,
        sound: 'default',
        priority: 'high',
        channelId: 'chat',
        data: { type: 'message', familyId: msg.family_id, messageId: msg.id },
      };
    });
    if (!messages.length) return json({ sent: 0 });
    await push(messages);
    return json({ sent: messages.length });
  } catch (e) {
    console.error('notify error:', e);
    return json({ error: 'internal error' }, 500);
  }
});

async function sendAlert(admin: any, uid: string, id: string) {
  const { data: a } = await admin.from('alerts').select('id, family_id, kind, label, created_at').eq('id', id).maybeSingle();
  if (!a) return json({ error: 'not found' }, 404);
  const { data: me } = await admin.from('members').select('id').eq('family_id', a.family_id).eq('user_id', uid).limit(1);
  if (!me?.length) return json({ error: 'forbidden' }, 403);
  if (Date.now() - Date.parse(a.created_at) > FRESH_MS) return json({ sent: 0, skipped: true });

  const { data: members } = await admin.from('members').select('id, lang, role, push_token, user_id').eq('family_id', a.family_id);
  const targets = (members ?? []).filter((m: { push_token: string | null; user_id: string | null; role: string }) =>
    validToken(m.push_token) && m.user_id && m.user_id !== uid && (m.role === 'adult' || m.role === 'grand'));
  const messages = targets.map((m: { push_token: string; lang: string }) => {
    const t = TXT[m.lang] ?? TXT.no;
    return {
      to: m.push_token, title: t[a.kind] ?? t.sound, body: a.label || t.home, sound: 'default', priority: 'high', channelId: 'alerts',
      interruptionLevel: 'time-sensitive',
      data: { type: 'alert', familyId: a.family_id, alertId: a.id },
    };
  });
  if (!messages.length) return json({ sent: 0 });
  await push(messages);
  return json({ sent: messages.length });
}

async function sendDigest(admin: any, uid: string, kind: string, requestedFid: string | null) {
  if (kind !== 'sleep_am' && kind !== 'challenge_am' && kind !== 'challenge_pm') return json({ error: 'bad request' }, 400);

  // Stille om natta: tillat bare innenfor riktige tidsvinduer i norsk/makedonsk tid
  const now = new Date();
  const h = localHour(now);
  if ((kind === 'sleep_am' || kind === 'challenge_am') && (h < 7 || h >= 13)) return json({ sent: 0, skipped: true });
  if (kind === 'challenge_pm' && (h < 19 || h >= 23)) return json({ sent: 0, skipped: true });

  let q = admin.from('members').select('id, family_id, role').eq('user_id', uid).order('created_at', { ascending: true });
  if (requestedFid) q = q.eq('family_id', requestedFid);
  const { data: mine } = await q.limit(1);
  if (!mine?.length) return json({ error: 'forbidden' }, 403);
  const familyId = mine[0].family_id;
  const day = ymdLocal(now);

  // Atomisk lås i notify_log FØR sending hindrer dobbeltvarsel ved samtidige kall
  const { error: logErr } = await admin.from('notify_log').insert({ family_id: familyId, kind, day });
  if (logErr) {
    if (logErr.code === '23505') return json({ sent: 0, skipped: true });
    throw logErr;
  }

  const { data: members } = await admin.from('members').select('id, name, lang, role, push_token, user_id').eq('family_id', familyId);
  const adults = (members ?? []).filter((m: { push_token: string | null; user_id: string | null; role: string }) =>
    validToken(m.push_token) && m.user_id && (m.role === 'adult' || m.role === 'grand'));

  let messages: Record<string, unknown>[] = [];
  if (kind === 'sleep_am') {
    const start = nightStart(now);
    const until = new Date(start.getTime() + 86400000);
    const { data: clips } = await admin.from('sleep_clips').select('id, at, label').eq('family_id', familyId)
      .gte('at', start.toISOString()).lt('at', until.toISOString()).order('at');
    if (!clips?.length) return json({ sent: 0 });
    const first = clips[0];
    const time = clockLocal(first.at);
    messages = adults.map((m: { push_token: string; lang: string }) => {
      const t = TXT[m.lang] ?? TXT.no;
      const body = clips.length === 1
        ? t.sleepOne.replace('{name}', first.label || t.home).replace('{time}', time)
        : t.sleepMany.replace('{n}', String(clips.length));
      return quiet(m.push_token, t.home, body, { type: 'sleep', familyId });
    });
  } else {
    const { data: row } = await admin.from('challenges').select('idx, text').eq('family_id', familyId).eq('day', day).maybeSingle();
    const { data: shots } = await admin.from('challenge_shots').select('member_id').eq('family_id', familyId).eq('day', day);
    const done = new Set((shots ?? []).map((s: { member_id: string }) => s.member_id));
    if (kind === 'challenge_am') {
      messages = adults.filter((m: { id: string }) => !done.has(m.id)).map((m: { push_token: string; lang: string }) => {
        const t = TXT[m.lang] ?? TXT.no;
        const task = challengeText(row, m.lang, day);
        return quiet(m.push_token, t.family, t.chAm.replace('{task}', task), { type: 'challenge', familyId });
      });
    } else {
      const n = (shots ?? []).length;
      if (!n) return json({ sent: 0 });
      messages = adults.map((m: { push_token: string; lang: string }) => {
        const t = TXT[m.lang] ?? TXT.no;
        return quiet(m.push_token, t.family, t.chPm.replace('{n}', String(n)), { type: 'challenge', familyId });
      });
    }
  }

  if (!messages.length) return json({ sent: 0 });
  await push(messages);
  return json({ sent: messages.length });
}

function validToken(tok: unknown): tok is string {
  return typeof tok === 'string' && EXPO_TOKEN_RE.test(tok);
}
function quiet(to: string, title: string, body: string, data: Record<string, unknown>) {
  return { to, title, body, sound: null, priority: 'default', channelId: 'chat', data };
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
  // Korriger for lokal tidssone-forskyvning ved kl. 12 lokal tid
  const offsetHours = localParts(noonUtc).h - 12;
  noonUtc.setUTCHours(12 - offsetHours, 0, 0, 0);
  return noonUtc;
}

async function push(messages: Record<string, unknown>[]) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', Accept: 'application/json' };
  const token = Deno.env.get('EXPO_ACCESS_TOKEN');
  if (token) headers.Authorization = `Bearer ${token}`;
  // Expo Push API aksepterer maks 100 meldinger per kall
  for (let i = 0; i < messages.length; i += 100) {
    const chunk = messages.slice(i, i + 100);
    const res = await fetch('https://exp.host/--/api/v2/push/send', { method: 'POST', headers, body: JSON.stringify(chunk) });
    if (!res.ok) console.error('expo push failed:', res.status);
  }
}

function cors() {
  return { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
}
function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(), 'Content-Type': 'application/json' } });
}
