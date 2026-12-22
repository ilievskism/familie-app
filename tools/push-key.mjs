// Installerer Apple-nøkkelen for varsler hos Expo, og viser status for varsler. Skriver aldri ut nøkkelen.
import http2 from 'node:http2';
import crypto from 'node:crypto';
const { EXPO_TOKEN, APNS_KEY_P8 = '', KEY_ID = '', TEAM = 'B3VZA53YVZ', SB_TOKEN, SB_REF, SEND = 'false' } = process.env;
const FULL = '@ilievskism/familie-app', BUNDLE = 'com.ilievskism.familie';
const gql = async (query, variables) => {
  const r = await fetch('https://api.expo.dev/graphql', { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + EXPO_TOKEN }, body: JSON.stringify({ query, variables }) });
  const j = await r.json(); if (j.errors) throw new Error(j.errors.map((e) => e.message).join(' | ')); return j.data;
};
const sql = async (query) => {
  const r = await fetch(`https://api.supabase.com/v1/projects/${SB_REF}/database/query`, { method: 'POST', headers: { 'content-type': 'application/json', authorization: 'Bearer ' + SB_TOKEN }, body: JSON.stringify({ query }) });
  return r.json();
};
const Q = `query($p:String!){app{byFullName(fullName:$p){id ownerAccount{id name appleTeamsPaginated(first:20){edges{node{id appleTeamIdentifier}}}} iosAppCredentials{id appleAppIdentifier{bundleIdentifier} pushKey{id keyIdentifier}}}}}`;
let app = (await gql(Q, { p: FULL })).app.byFullName;
let cred = app.iosAppCredentials.find((c) => c.appleAppIdentifier.bundleIdentifier === BUNDLE);
console.log('PUSH | app hos Expo:', !!cred, '| nøkkel fra før:', cred?.pushKey?.keyIdentifier || 'ingen');

if (APNS_KEY_P8.includes('PRIVATE KEY') && KEY_ID) {
  // 1) Spør Apple om nøkkelen virker (tullete enhet: «BadDeviceToken» betyr at selve nøkkelen er godkjent)
  const b = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const head = b({ alg: 'ES256', kid: KEY_ID }) + '.' + b({ iss: TEAM, iat: Math.floor(Date.now() / 1000) });
  const p8 = APNS_KEY_P8.trim() + '\n';
  const jwt = head + '.' + crypto.sign('sha256', Buffer.from(head), { key: p8, dsaEncoding: 'ieee-p1363' }).toString('base64url');
  const reason = await new Promise((ok, bad) => {
    const c = http2.connect('https://api.push.apple.com'); c.on('error', bad);
    const r = c.request({ ':method': 'POST', ':path': '/3/device/' + '0'.repeat(64), authorization: 'bearer ' + jwt, 'apns-topic': BUNDLE, 'apns-push-type': 'alert' });
    let d = '', st; r.on('response', (h) => { st = h[':status']; }); r.on('data', (x) => { d += x; }); r.on('end', () => { c.close(); ok(st + ' ' + d); }); r.end('{"aps":{"alert":"test"}}');
  });
  console.log('PUSH | Apple svarer:', reason);
  if (!/BadDeviceToken/.test(reason)) throw new Error('Apple godtok ikke nøkkelen');
  // 2) Legg den inn hos Expo og koble den til appen
  if (cred.pushKey?.keyIdentifier !== KEY_ID) {
    const team = app.ownerAccount.appleTeamsPaginated.edges.map((e) => e.node).find((t) => t.appleTeamIdentifier === TEAM);
    const k = (await gql(`mutation($i:ApplePushKeyInput!,$a:ID!){applePushKey{createApplePushKey(applePushKeyInput:$i,accountId:$a){id keyIdentifier}}}`, { i: { keyIdentifier: KEY_ID, keyP8: p8, appleTeamId: team.id }, a: app.ownerAccount.id })).applePushKey.createApplePushKey;
    await gql(`mutation($c:ID!,$k:ID!){iosAppCredentials{setPushKey(id:$c,pushKeyId:$k){id}}}`, { c: cred.id, k: k.id });
    app = (await gql(Q, { p: FULL })).app.byFullName; cred = app.iosAppCredentials.find((c) => c.id === cred.id);
  }
  console.log('PUSH | installert nøkkel:', cred.pushKey?.keyIdentifier || 'FEIL');
}
// 3) Hvilke enheter er klare for varsler?
const M = await sql("select m.name, m.role, m.push_token from public.members m where m.push_token is not null order by m.created_at");
console.log('PUSH | enheter klare for varsler:', Array.isArray(M) ? M.length : JSON.stringify(M).slice(0, 200));
if (SEND === 'true' && Array.isArray(M) && M.length) {
  const r = await (await fetch('https://exp.host/--/api/v2/push/send', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(M.filter((m) => m.role === 'adult').map((m) => ({ to: m.push_token, title: '🪐 Varslene virker!', body: 'Hilsen Familie Hjem', sound: 'default', priority: 'high', data: { type: 'message' } }))) })).json();
  const t = r.data || []; console.log('PUSH | sendt:', JSON.stringify(t.map((x) => x.status + (x.message ? ' ' + x.message.replace(/ExponentPushToken\[[^\]]*\]/g, 'enhet') : ''))));
  await new Promise((z) => setTimeout(z, 15000));
  const rc = await (await fetch('https://exp.host/--/api/v2/push/getReceipts', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ids: t.filter((x) => x.id).map((x) => x.id) }) })).json();
  console.log('PUSH | kvittering:', JSON.stringify(Object.values(rc.data || {}).map((x) => x.status + ' ' + (x.details?.error || ''))));
}
