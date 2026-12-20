// Familie – sender push-varsler gjennom Expo når noe skjer i familien.
// Kalles fra appen etter at en melding er sendt: supabase.functions.invoke('notify', { body: { type: 'message', id } })
import { createClient } from 'npm:@supabase/supabase-js@2';

const TXT: Record<string, Record<string, string>> = {
  no: { photo: '📷 Bilde', family: 'Familiechat', stars: 'fikk stjerner ⭐' },
  mk: { photo: '📷 Слика', family: 'Семеен чет', stars: 'доби ѕвездички ⭐' },
  en: { photo: '📷 Photo', family: 'Family chat', stars: 'got stars ⭐' },
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors() });
  try {
    const auth = req.headers.get('Authorization') ?? '';
    const url = Deno.env.get('SUPABASE_URL')!;
    // Hvem spør? (brukerens egen innlogging)
    const asUser = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!, { global: { headers: { Authorization: auth } } });
    const { data: u } = await asUser.auth.getUser();
    if (!u?.user) return json({ error: 'not signed in' }, 401);
    const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

    const { type, id } = await req.json();
    if (type !== 'message' || typeof id !== 'string') return json({ error: 'bad request' }, 400);

    const { data: msg } = await admin.from('messages').select('id, family_id, sender_id, kind, body').eq('id', id).single();
    if (!msg) return json({ error: 'not found' }, 404);
    // Avsenderen må høre til familien
    const { data: me } = await admin.from('members').select('id').eq('family_id', msg.family_id).eq('user_id', u.user.id).limit(1);
    if (!me?.length) return json({ error: 'forbidden' }, 403);

    const { data: fam } = await admin.from('families').select('name').eq('id', msg.family_id).single();
    const { data: members } = await admin.from('members').select('id, name, lang, push_token, user_id').eq('family_id', msg.family_id);
    const sender = members?.find((m) => m.id === msg.sender_id);
    const targets = (members ?? []).filter((m) => m.push_token && m.user_id && m.user_id !== u.user.id);

    const messages = targets.map((m) => {
      const t = TXT[m.lang] ?? TXT.no;
      const body = msg.kind === 'image' ? t.photo : (msg.body ?? '').slice(0, 180);
      return {
        to: m.push_token,
        title: `${sender?.name ?? '?'} · ${fam?.name ?? t.family}`,
        body,
        sound: 'default',
        priority: 'high',
        channelId: 'chat',
        data: { type: 'message', familyId: msg.family_id, messageId: msg.id },
      };
    });
    if (!messages.length) return json({ sent: 0 });

    const headers: Record<string, string> = { 'Content-Type': 'application/json', Accept: 'application/json' };
    const token = Deno.env.get('EXPO_ACCESS_TOKEN');
    if (token) headers.Authorization = `Bearer ${token}`;
    const res = await fetch('https://exp.host/--/api/v2/push/send', { method: 'POST', headers, body: JSON.stringify(messages) });
    const out = await res.json();

    // Rydd bort tokens som Expo sier ikke finnes lenger
    const tickets = Array.isArray(out?.data) ? out.data : [];
    for (let i = 0; i < tickets.length; i++) {
      if (tickets[i]?.details?.error === 'DeviceNotRegistered') await admin.from('members').update({ push_token: null }).eq('id', targets[i].id);
    }
    return json({ sent: messages.length });
  } catch (e) {
    return json({ error: String(e) }, 500);
  }
});

function cors() {
  return { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
}
function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors(), 'Content-Type': 'application/json' } });
}
