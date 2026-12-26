// Familiens data og alle handlinger. Holder seg oppdatert i sanntid via Supabase Realtime.
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';
import { CONFIGURED } from './config';
import { deviceLang, makeT } from './i18n';
import { registerPush, scheduleFamilyReminders } from './push';
import { COLORS } from './theme';
import { DAY_MS } from './sleep';

const Ctx = createContext(null);
export const useFamily = () => useContext(Ctx);

// Hent bare når rapporten åpnes. Monitoren på iPaden står for all innsamling.
export async function loadSleep(familyId, start) {
  const from = new Date(start).toISOString();
  const until = new Date(start + DAY_MS).toISOString();
  const since = new Date(Date.now() - 14 * DAY_MS).toISOString();
  const [log, clips0, stamps] = await Promise.all([
    supabase.from('sleep_log').select('at,peak,coughs').eq('family_id', familyId)
      .gte('at', from).lt('at', until).order('at').limit(1500),
    supabase.from('sleep_clips').select('id,at,label,secs,path,heard,favorite,tag,note').eq('family_id', familyId)
      .gt('at', since).order('at', { ascending: false }).limit(400),
    supabase.from('sleep_log').select('at').eq('family_id', familyId)
      .gt('at', since).order('at', { ascending: false }).limit(8000),
  ]);
  let clips = clips0;
  if (clips.error) {
    clips = await supabase.from('sleep_clips').select('id,at,label,secs,path,heard').eq('family_id', familyId)
      .gt('at', since).order('at', { ascending: false }).limit(400);
  }
  if (log.error || clips.error) throw log.error || clips.error;
  return {
    log: log.data, all: clips.data, logAts: stamps.data || [],
    clips: clips.data.filter(c => Date.parse(c.at) >= start && Date.parse(c.at) < start + DAY_MS),
  };
}

export async function sleepClipUrl(familyId, path) {
  if (!path.startsWith(familyId + '/sleep/')) throw new Error('Ugyldig klippsti');
  const { data, error } = await supabase.storage.from('chat').createSignedUrl(path, 3600);
  if (error) throw error;
  return data.signedUrl;
}

export async function markSleepHeard(familyId, id) {
  const { error } = await supabase.from('sleep_clips').update({ heard: true })
    .eq('family_id', familyId).eq('id', id);
  if (error) throw error;
}

export async function saveSleepMeta(familyId, id, patch) {
  const row = {};
  if (patch.favorite != null) row.favorite = !!patch.favorite;
  if (patch.tag !== undefined) row.tag = patch.tag || null;
  if (patch.note !== undefined) row.note = patch.note || null;
  const { error } = await supabase.from('sleep_clips').update(row).eq('family_id', familyId).eq('id', id);
  if (error) throw error;
}

const TABLES = ['members', 'messages', 'items', 'events', 'star_goals', 'star_log', 'tv_picks', 'albums', 'album_photos', 'sky_finds'];
const ymd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

function upsertBy(list, row, key) {
  const k = key || 'id';
  const i = list.findIndex((x) => x[k] === row[k]);
  if (i < 0) return [...list, row];
  const next = list.slice(); next[i] = { ...next[i], ...row }; return next;
}

export function FamilyProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);
  const [langOverride, setLangOverride] = useState(null);
  const [family, setFamily] = useState(null);
  const [me, setMe] = useState(null);
  const [data, setData] = useState({ members: [], messages: [], items: [], events: [], star_goals: [], star_log: [], tv_picks: [], tv_votes: [], lamp: null, albums: [], album_photos: [], sky_finds: [] });
  const chan = useRef(null);
  const famRef = useRef({ fid: null, uid: null });
  famRef.current = { fid: family && family.id, uid: userId };

  const lang = langOverride || (me && me.lang) || deviceLang();
  const t = useMemo(() => makeT(lang), [lang]);

  // ---------- Last alt for en familie
  const load = useCallback(async (fid, uid) => {
    const today = new Date(); today.setDate(today.getDate() - 1);
    const [f, mem, msg, it, ev, sg, sl, tp, tv, lp, al, ap, sf] = await Promise.all([
      supabase.from('families').select('*').eq('id', fid).single(),
      supabase.from('members').select('*').eq('family_id', fid).order('created_at'),
      supabase.from('messages').select('*').eq('family_id', fid).order('created_at', { ascending: false }).limit(200),
      supabase.from('items').select('*').eq('family_id', fid).order('created_at', { ascending: false }),
      supabase.from('events').select('*').eq('family_id', fid).gte('day', ymd(today)).order('day'),
      supabase.from('star_goals').select('*').eq('family_id', fid),
      supabase.from('star_log').select('*').eq('family_id', fid).order('created_at', { ascending: false }).limit(5000),
      supabase.from('tv_picks').select('*').eq('family_id', fid).gte('day', ymd(today)).order('created_at'),
      supabase.from('tv_votes').select('*').eq('family_id', fid).gte('day', ymd(today)),
      supabase.from('lamp').select('*').eq('family_id', fid),
      supabase.from('albums').select('*').eq('family_id', fid).order('created_at', { ascending: false }),
      supabase.from('album_photos').select('*').eq('family_id', fid).order('created_at', { ascending: false }).limit(600),
      supabase.from('sky_finds').select('*').eq('family_id', fid).order('found_on', { ascending: false }),
    ]);
    if (f.error) throw f.error;
    if (mem.error) throw mem.error;
    setFamily(f.data);
    const members = mem.data || [];
    setMe(members.find((m) => m.user_id === uid) || null);
    setData({ members, messages: (msg.data || []).reverse(), items: it.data || [], events: ev.data || [], star_goals: sg.data || [], star_log: sl.data || [], tv_picks: tp.data || [], tv_votes: tv.data || [], lamp: (lp.data && lp.data[0]) || null, albums: al.data || [], album_photos: ap.data || [], sky_finds: sf.data || [] });
    subscribe(fid);
  }, []);

  const reloadMembers = useCallback(async () => {
    const fid = famRef.current.fid;
    const uid = famRef.current.uid;
    if (!fid || !uid) return;
    const { data: members, error } = await supabase.from('members').select('*').eq('family_id', fid).order('created_at');
    if (error || !members) return;
    setMe(members.find((m) => m.user_id === uid) || null);
    setData((d) => ({ ...d, members }));
  }, []);

  // Stemmene i «Hva ser vi i kveld?» har sammensatt nøkkel (ingen id), så de hentes på nytt ved endring
  const reloadVotes = useCallback(async (fid) => {
    const y = new Date(); y.setDate(y.getDate() - 1);
    const { data: v } = await supabase.from('tv_votes').select('*').eq('family_id', fid).gte('day', ymd(y));
    if (v) setData((d) => ({ ...d, tv_votes: v }));
  }, []);

  // ---------- Sanntid
  const subscribe = useCallback((fid) => {
    if (chan.current) supabase.removeChannel(chan.current);
    let c = supabase.channel('fam-' + fid);
    TABLES.forEach((tb) => {
      const key = tb === 'star_goals' ? 'kid_id' : 'id';
      c = c.on('postgres_changes', { event: 'INSERT', schema: 'public', table: tb, filter: 'family_id=eq.' + fid }, (p) =>
        setData((d) => ({ ...d, [tb]: upsertBy(d[tb], p.new, key) })));
      c = c.on('postgres_changes', { event: 'UPDATE', schema: 'public', table: tb, filter: 'family_id=eq.' + fid }, (p) => {
        setData((d) => ({ ...d, [tb]: upsertBy(d[tb], p.new, key) }));
        if (tb === 'members') setMe((cur) => (cur && cur.id === p.new.id ? { ...cur, ...p.new } : cur));
      });
      c = c.on('postgres_changes', { event: 'DELETE', schema: 'public', table: tb }, (p) =>
        setData((d) => ({ ...d, [tb]: d[tb].filter((x) => x[key] !== (p.old && p.old[key])) })));
    });
    c = c.on('postgres_changes', { event: '*', schema: 'public', table: 'tv_votes' }, () => reloadVotes(fid));
    c = c.on('postgres_changes', { event: '*', schema: 'public', table: 'lamp', filter: 'family_id=eq.' + fid }, (p) =>
      setData((d) => ({ ...d, lamp: p.eventType === 'DELETE' ? null : { ...(d.lamp || {}), ...p.new } })));
    c = c.on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'families', filter: 'id=eq.' + fid }, (p) => setFamily((f) => ({ ...f, ...p.new })));
    c.subscribe();
    chan.current = c;
  }, [reloadVotes]);

  // ---------- Oppstart: anonym innlogging på enheten, finn familien
  const boot = useCallback(async () => {
    setError(null);
    try {
      setLangOverride(await AsyncStorage.getItem('lang'));
      if (!CONFIGURED) { setReady(true); return; }
      let { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        const r = await supabase.auth.signInAnonymously();
        if (r.error) throw r.error;
        sess = r.data;
      }
      const uid = sess.session ? sess.session.user.id : sess.user.id;
      setUserId(uid);
      const { data: mine } = await supabase.from('members').select('family_id').eq('user_id', uid);
      const saved = await AsyncStorage.getItem('familyId');
      const fid = (mine || []).some((m) => m.family_id === saved) ? saved : (mine && mine[0] && mine[0].family_id);
      if (fid) { await AsyncStorage.setItem('familyId', fid); await load(fid, uid); }
    } catch (e) {
      setError(String((e && e.message) || e));
    }
    setReady(true);
  }, [load]);

  useEffect(() => { boot(); return () => { if (chan.current) supabase.removeChannel(chan.current); }; }, [boot]);

  // Sanntid kan glippe på mobil. Hent medlemmene på nytt når appen våkner, og jevnlig mens den er åpen.
  useEffect(() => {
    if (!family || !userId) return undefined;
    reloadMembers();
    const iv = setInterval(reloadMembers, 4000);
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        reloadMembers();
        if (family.id) subscribe(family.id);
      }
    });
    return () => { clearInterval(iv); sub.remove(); };
  }, [family, userId, reloadMembers, subscribe]);

  // Registrer push-token når vi vet hvem vi er
  useEffect(() => {
    if (!me) return;
    registerPush((msg) => { supabase.from('client_log').insert({ family_id: me.family_id, member_id: me.id, src: 'push', msg }).then(() => {}, () => {}); }).then((tok) => { if (tok && tok !== me.push_token) supabase.from('members').update({ push_token: tok }).eq('id', me.id); });
    scheduleFamilyReminders(t);
    const hour = new Date().getHours();
    if (hour >= 8 && hour < 12) {
      supabase.functions.invoke('notify', { body: { type: 'digest', kind: 'sleep_am' } }).catch(() => {});
      supabase.functions.invoke('notify', { body: { type: 'digest', kind: 'challenge_am' } }).catch(() => {});
    }
    if (hour >= 20) supabase.functions.invoke('notify', { body: { type: 'digest', kind: 'challenge_pm' } }).catch(() => {});
  }, [me && me.id]);

  // ---------- Handlinger
  const fid = family && family.id;
  const act = {
    setLang: async (l) => { setLangOverride(l); await AsyncStorage.setItem('lang', l); if (me) await supabase.from('members').update({ lang: l }).eq('id', me.id); },

    createFamily: async (name, mine, others) => {
      const { data: id, error: e } = await supabase.rpc('create_family', { p_name: name, p_me: mine, p_others: others });
      if (e) throw e;
      await AsyncStorage.setItem('familyId', id); await load(id, userId);
    },
    peekInvite: async (code) => { const { data: r, error: e } = await supabase.rpc('peek_invite', { p_code: code }); if (e) throw e; return r; },
    joinFamily: async (code, memberId, mine) => {
      const { data: id, error: e } = await supabase.rpc('join_family', { p_code: code, p_member_id: memberId || null, p_me: mine || null });
      if (e) throw e;
      await AsyncStorage.setItem('familyId', id); await load(id, userId);
    },
    rotateInvite: async () => { const { data: c } = await supabase.rpc('rotate_invite', { p_family: fid }); if (c) setFamily((f) => ({ ...f, invite_code: c })); },
    renameFamily: async (name) => supabase.from('families').update({ name }).eq('id', fid),

    saveMember: async (m) => {
      if (m.id) {
        const { data: row, error } = await supabase.from('members').update({ name: m.name, role: m.role, avatar: m.avatar, lang: m.lang, facetime: m.facetime || null, color: m.color }).eq('id', m.id).select().single();
        if (error) return { error };
        if (row) {
          setData((d) => ({ ...d, members: upsertBy(d.members, row) }));
          setMe((cur) => (cur && cur.id === row.id ? { ...cur, ...row } : cur));
        }
        return { data: row };
      }
      const { data: row, error } = await supabase.from('members').insert({ family_id: fid, name: m.name, role: m.role, avatar: m.avatar, lang: m.lang || 'no', color: m.color || COLORS[data.members.length % COLORS.length], facetime: m.facetime || null }).select().single();
      if (error) return { error };
      if (row) setData((d) => ({ ...d, members: upsertBy(d.members, row) }));
      return { data: row };
    },
    deleteMember: async (id) => {
      setData((d) => ({ ...d, members: d.members.filter((x) => x.id !== id) }));
      return supabase.from('members').delete().eq('id', id);
    },
    refreshMembers: reloadMembers,

    sendMessage: async (kind, body, imagePath) => {
      const { data: row, error: e } = await supabase.from('messages').insert({ family_id: fid, sender_id: me.id, kind, body: body || null, image_path: imagePath || null }).select().single();
      if (e) throw e;
      setData((d) => ({ ...d, messages: upsertBy(d.messages, row) }));
      supabase.functions.invoke('notify', { body: { type: 'message', id: row.id } }).catch(() => {});
    },
    uploadImage: async (uri) => {
      const path = fid + '/' + Date.now() + '-' + Math.random().toString(36).slice(2, 8) + '.jpg';
      const buf = await (await fetch(uri)).arrayBuffer();
      const { error: e } = await supabase.storage.from('chat').upload(path, buf, { contentType: 'image/jpeg' });
      if (e) throw e;
      return path;
    },
    imageUrl: async (path) => { const { data: u } = await supabase.storage.from('chat').createSignedUrl(path, 3600); return u && u.signedUrl; },

    // ---------- Album: familiens egne bilder
    addAlbum: async (title, emoji) => {
      const { data: row, error: e } = await supabase.from('albums')
        .insert({ family_id: fid, title: title.slice(0, 60), emoji: emoji || '\u{1F4F8}', created_by: me.id }).select().single();
      if (e) throw e;
      setData((d) => ({ ...d, albums: upsertBy(d.albums, row) }));
      return row;
    },
    addAlbumPhoto: async (albumId, uri, sky) => {
      const path = fid + '/al-' + albumId.slice(0, 8) + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7) + '.jpg';
      const buf = await (await fetch(uri)).arrayBuffer();
      const { error: up } = await supabase.storage.from('chat').upload(path, buf, { contentType: 'image/jpeg' });
      if (up) throw up;
      const { data: row, error: e } = await supabase.from('album_photos')
        .insert({ family_id: fid, album_id: albumId, image_path: path, sky_object: sky || null, created_by: me.id }).select().single();
      if (e) throw e;
      setData((d) => ({ ...d, album_photos: upsertBy(d.album_photos, row) }));
      return row;
    },
    setPhotoSky: async (photoId, sky) => {
      const { data: row, error: e } = await supabase.from('album_photos').update({ sky_object: sky || null }).eq('id', photoId).select().single();
      if (e) throw e;
      setData((d) => ({ ...d, album_photos: upsertBy(d.album_photos, row) }));
    },
    deleteAlbumPhoto: async (id) => {
      setData((d) => ({ ...d, album_photos: d.album_photos.filter((x) => x.id !== id) }));
      await supabase.from('album_photos').delete().eq('id', id);
    },
    deleteAlbum: async (id) => {
      setData((d) => ({ ...d, albums: d.albums.filter((x) => x.id !== id), album_photos: d.album_photos.filter((x) => x.album_id !== id) }));
      await supabase.from('albums').delete().eq('id', id);
    },
    // Profilbilde: skal være hovedveien, ikke emoji
    setMemberPhoto: async (memberId, uri) => {
      const path = fid + '/face-' + memberId + '-' + Date.now() + '.jpg';
      const buf = await (await fetch(uri)).arrayBuffer();
      const { error: up } = await supabase.storage.from('chat').upload(path, buf, { contentType: 'image/jpeg' });
      if (up) throw up;
      const { data: row, error: e } = await supabase.from('members').update({ photo: path }).eq('id', memberId).select().single();
      if (e) throw e;
      setData((d) => ({ ...d, members: upsertBy(d.members, row) }));
      setMe((cur) => (cur && cur.id === memberId ? { ...cur, photo: path } : cur));
    },

    addItem: async (list, text, kidId, stars) => supabase.from('items').insert({ family_id: fid, list, text, kid_id: kidId || null, stars: stars || 0, created_by: me.id }),
    toggleItem: async (it) => {
      const done = !it.done;
      // Bare den som faktisk endret raden skal få kvittering og dele ut stjerner.
      const { data: saved, error } = await supabase.from('items').update({ done, done_by: done ? me.id : null })
        .eq('id', it.id).eq('done', it.done).select().single();
      if (error) throw error;
      if (famRef.current.fid === fid) setData(d => ({ ...d, items: upsertBy(d.items, saved) }));
      if (it.kid_id && it.stars) await supabase.from('star_log').insert({ family_id: fid, kid_id: it.kid_id, delta: done ? it.stars : -it.stars, reason: it.text, by_id: me.id });
    },
    deleteItem: async (id) => supabase.from('items').delete().eq('id', id),
    clearDone: async (list) => supabase.from('items').delete().eq('family_id', fid).eq('list', list).eq('done', true),

    addEvent: async (title, day, atTime, whoId) => supabase.from('events').insert({ family_id: fid, title, day, at_time: atTime || null, who_id: whoId || null, created_by: me.id }),
    deleteEvent: async (id) => supabase.from('events').delete().eq('id', id),

    // Lykta: hjemme-iPaden lyser. Alle i familien kan styre den.
    setLamp: async (patch) => {
      const cur = data.lamp || { is_on: false, mode: 'calm', color: '#ffb36b', note: null };
      const row = { family_id: fid, is_on: !!cur.is_on, mode: cur.mode, color: cur.color, note: cur.note || null, ...patch, by_id: me.id };
      setData((d) => ({ ...d, lamp: { ...(d.lamp || {}), ...row } }));
      const { error: e } = await supabase.from('lamp').upsert(row, { onConflict: 'family_id' });
      if (e) throw e;
    },

    // «Hva ser vi i kveld?» – forslag og én stemme per person per kveld
    addPick: async (title, whereAt, day) => supabase.from('tv_picks').insert({ family_id: fid, day: day || ymd(new Date()), title: title.slice(0, 100), where_at: (whereAt || '').slice(0, 40) || null, created_by: me.id }),
    votePick: async (pick, voterId) => {
      const row = { family_id: fid, member_id: voterId || me.id, day: pick.day, pick_id: pick.id };
      setData((d) => ({ ...d, tv_votes: d.tv_votes.filter((v) => !(v.member_id === row.member_id && v.day === row.day)).concat([row]) }));
      const { error: e } = await supabase.from('tv_votes').upsert(row, { onConflict: 'family_id,member_id,day' });
      if (e) { reloadVotes(fid); throw e; }
    },
    unvote: async (day, voterId) => {
      const who = voterId || me.id;
      setData((d) => ({ ...d, tv_votes: d.tv_votes.filter((v) => !(v.member_id === who && v.day === day)) }));
      await supabase.from('tv_votes').delete().eq('family_id', fid).eq('member_id', who).eq('day', day);
    },
    deletePick: async (id) => supabase.from('tv_picks').delete().eq('id', id),
    clearPicks: async (day) => supabase.from('tv_picks').delete().eq('family_id', fid).eq('day', day),

    giveStar: async (kidId, delta, reason) => supabase.from('star_log').insert({ family_id: fid, kid_id: kidId, delta, reason: reason || '', by_id: me.id }),
    saveFind: async (row) => {
      const { data: saved, error: e } = await supabase.from('sky_finds')
        .upsert(row, { onConflict: 'family_id,sky_key' }).select().single();
      if (e) throw e;
      if (saved) setData((d) => ({ ...d, sky_finds: upsertBy(d.sky_finds, saved) }));
      return saved;
    },
    setGoal: async (kidId, goal, prize, reset) => {
      await supabase.from('star_goals').upsert({ kid_id: kidId, family_id: fid, goal, prize });
      if (reset) {
        // Trekk fra alle stjernene (maks 50 per rad i loggen)
        let left = starsFor(kidId); const rows = [];
        while (left > 0) { const d = Math.min(left, 50); rows.push({ family_id: fid, kid_id: kidId, delta: -d, reason: '🎁', by_id: me.id }); left -= d; }
        if (rows.length) await supabase.from('star_log').insert(rows);
      }
    },

    deleteMe: async () => {
      await supabase.rpc('delete_me');
      await supabase.auth.signOut(); await AsyncStorage.removeItem('familyId');
      setFamily(null); setMe(null); setReady(false); boot();
    },
    reload: () => boot(),
  };

  const starsFor = (kidId) => data.star_log.filter((x) => x.kid_id === kidId).reduce((a, x) => a + x.delta, 0);
  const memberById = (id) => data.members.find((m) => m.id === id) || null;
  const isAdult = !!me && (me.role === 'adult' || me.role === 'grand');

  const value = { ready, error, t, lang, family, me, isAdult, ...data, act, starsFor, memberById, configured: CONFIGURED };
  return React.createElement(Ctx.Provider, { value }, children);
}
