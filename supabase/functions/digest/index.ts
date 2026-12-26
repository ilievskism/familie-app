// Planlagt morgen/kveld for alle familier. Samme regler som notify type=digest.
// Krever DIGEST_SECRET. Sletter ingen data. Ett varsel per familie per slag per dag.
import { createClient } from 'npm:@supabase/supabase-js@2';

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
  const secret = Deno.env.get('DIGEST_SECRET') || '';
  if (!secret || req.headers.get('x-digest-secret') !== secret) return json({ error: 'forbidden' }, 403);
  try {
    const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
    const hour = new Date().getUTCHours() + 1; // Norge/Makedonia, vintertid
    const kinds = hour >= 19 ? ['challenge_pm'] : ['sleep_am', 'challenge_am'];
    const { data: families } = await admin.from('families').select('id');
    let sent = 0;
    for (const fam of families ?? []) sent += await runFamily(admin, fam.id, kinds);
    return json({ ok: true, sent });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});

async function runFamily(admin: any, familyId: string, kinds: string[]) {
  const day = ymd(new Date());
  const { data: members } = await admin.from('members').select('id, name, lang, role, push_token, user_id').eq('family_id', familyId);
  const adults = (members ?? []).filter((m: any) => m.push_token && m.user_id && (m.role === 'adult' || m.role === 'grand'));
  let sent = 0;
  for (const kind of kinds) {
    const { data: already } = await admin.from('notify_log').select('id').eq('family_id', familyId).eq('kind', kind).eq('day', day).limit(1);
    if (already?.length) continue;
    const messages = await build(admin, familyId, kind, day, members ?? [], adults);
    await admin.from('notify_log').insert({ family_id: familyId, kind, day });
    if (messages.length) { await push(messages); sent += messages.length; }
  }
  return sent;
}

async function build(admin: any, familyId: string, kind: string, day: string, members: any[], adults: any[]) {
  if (kind === 'sleep_am') {
    const start = nightStart(new Date());
    const until = new Date(start.getTime() + 86400000);
    const { data: clips } = await admin.from('sleep_clips').select('id, at, label').eq('family_id', familyId)
      .gte('at', start.toISOString()).lt('at', until.toISOString()).order('at');
    if (!clips?.length) return [];
    const first = clips[0];
    return adults.map((m) => {
      const t = TXT[m.lang] ?? TXT.no;
      const body = clips.length === 1
        ? t.sleepOne.replace('{name}', first.label || t.home).replace('{time}', clock(first.at))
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
      return quiet(m.push_token, t.family, t.chAm.replace('{task}', challengeText(row, m.lang)), { type: 'challenge', familyId });
    });
  }
  const n = (shots ?? []).length;
  if (!n) return [];
  return adults.map((m) => {
    const t = TXT[m.lang] ?? TXT.no;
    return quiet(m.push_token, t.family, t.chPm.replace('{n}', String(n)), { type: 'challenge', familyId });
  });
}

function quiet(to: string, title: string, body: string, data: Record<string, unknown>) {
  return { to, title, body, sound: null, priority: 'default', data };
}
function challengeText(row: { idx?: number; text?: string } | null, lang: string) {
  if (row?.text) return row.text;
  const i = row?.idx ?? Math.round(Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) / 864e5);
  const c = CH[((i % CH.length) + CH.length) % CH.length];
  return (c as Record<string, string>)[lang] || c.no;
}
function ymd(d: Date) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function clock(iso: string) {
  const d = new Date(iso);
  return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
}
function nightStart(d: Date) {
  const x = new Date(d);
  if (x.getHours() < 12) x.setDate(x.getDate() - 1);
  x.setHours(12, 0, 0, 0);
  return x;
}
async function push(messages: Record<string, unknown>[]) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', Accept: 'application/json' };
  const token = Deno.env.get('EXPO_ACCESS_TOKEN');
  if (token) headers.Authorization = `Bearer ${token}`;
  await fetch('https://exp.host/--/api/v2/push/send', { method: 'POST', headers, body: JSON.stringify(messages) });
}
function cors() {
  return { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-digest-secret' };
}
function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(), 'Content-Type': 'application/json' } });
}
