// Kart: hvor er familien? Bare de som har slått på deling vises, og barn bare med godkjenning fra en voksen.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Pressable, ScrollView, Switch, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MapView, { Marker } from 'react-native-maps';
import { useFocusEffect } from 'expo-router';
import { useFamily } from '../../lib/family';
import { supabase } from '../../lib/supabase';
import { setSharing, foregroundWatch } from '../../lib/location';
import { C, s } from '../../lib/theme';
import { Avatar, Card } from '../../components/ui';

function ago(iso, t) {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 2) return t('map.now');
  return m < 60 ? t('map.minAgo').replace('{n}', m) : t('map.hAgo').replace('{n}', Math.round(m / 60));
}

export default function FamilyMap() {
  const { t, family, me, members, isAdult, memberById, act } = useFamily();
  const [locs, setLocs] = useState([]);
  const [busy, setBusy] = useState(false);
  const map = useRef(null);
  const [focused, setFocused] = useState(false);
  useFocusEffect(useCallback(() => { setFocused(true); return () => setFocused(false); }, []));
  const { height } = useWindowDimensions();
  const kids = members.filter((m) => m.role === 'kid');

  const load = useCallback(async () => {
    if (!family) return;
    const { data } = await supabase.from('locations').select('*').eq('family_id', family.id).order('updated_at', { ascending: false });
    setLocs(data || []);
  }, [family]);

  // Henter posisjoner når kartet vises, og følger med på endringer
  useEffect(() => {
    if (!focused || !family) return;
    load();
    const c = supabase.channel('loc-' + family.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'locations', filter: 'family_id=eq.' + family.id }, () => load())
      .subscribe();
    const iv = setInterval(load, 30000);
    return () => { clearInterval(iv); supabase.removeChannel(c); };
  }, [focused, family, load]);

  // Mens appen er åpen og deling er på: oppdater egen posisjon
  useEffect(() => {
    let sub = null;
    if (me && me.loc_on && me.loc_allowed && family) foregroundWatch(me, family.id).then((w) => { sub = w; });
    return () => { if (sub) sub.remove(); };
  }, [me && me.loc_on, me && me.loc_allowed, family]);

  // Zoom slik at alle synes
  useEffect(() => {
    if (!map.current || !locs.length) return;
    map.current.fitToCoordinates(locs.map((l) => ({ latitude: l.lat, longitude: l.lng })), { edgePadding: { top: 80, right: 60, bottom: 60, left: 60 }, animated: true });
  }, [locs.length]);

  const toggleMine = async (on) => {
    setBusy(true);
    try {
      const r = await setSharing(on, me, family.id);
      if (r === 'denied') { Alert.alert(t('map.title'), t('map.denied')); return; }
      await supabase.from('members').update({ loc_on: on }).eq('id', me.id);
      await act.reload(); load();
    } finally { setBusy(false); }
  };
  const approve = async (kid, on) => {
    await supabase.from('members').update({ loc_allowed: on }).eq('id', kid.id);
    await act.reload(); load();
  };

  const region = useMemo(() => ({ latitude: 59.91, longitude: 10.75, latitudeDelta: 0.3, longitudeDelta: 0.3 }), []);
  if (!me) return null;

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 1000, width: '100%', alignSelf: 'center' }]}>
        <Text style={[s.h1, { marginBottom: 12 }]}>🗺️ {t('map.title')}</Text>
        <View style={{ height: Math.max(280, height * 0.45), borderRadius: 22, overflow: 'hidden', marginBottom: 14 }}>
          <MapView ref={map} style={{ flex: 1 }} initialRegion={region} showsUserLocation={!!(me.loc_on && me.loc_allowed)}>
            {locs.map((l) => {
              const m = memberById(l.member_id) || {};
              return (
                <Marker key={l.member_id} coordinate={{ latitude: l.lat, longitude: l.lng }} title={m.name} description={ago(l.updated_at, t)}>
                  <View style={{ alignItems: 'center' }}>
                    <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: m.color || '#fff', borderWidth: 3, borderColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
                      <Text style={{ fontSize: 24 }}>{m.avatar || '🙂'}</Text>
                    </View>
                    <Text style={{ fontWeight: '800', fontSize: 12, color: C.dark, textShadowColor: '#fff', textShadowRadius: 4 }}>{m.name}</Text>
                  </View>
                </Marker>
              );
            })}
          </MapView>
        </View>

        <Card>
          {locs.length ? locs.map((l) => {
            const m = memberById(l.member_id) || {};
            return (
              <Pressable key={l.member_id} style={[s.row, { paddingVertical: 8 }]}
                onPress={() => map.current && map.current.animateToRegion({ latitude: l.lat, longitude: l.lng, latitudeDelta: 0.01, longitudeDelta: 0.01 })}>
                <Avatar m={m} size={38} />
                <View style={{ marginLeft: 10, flex: 1 }}>
                  <Text style={{ fontWeight: '700', fontSize: 16, color: C.ink }}>{m.name}</Text>
                  <Text style={s.mute}>{ago(l.updated_at, t)}{l.battery != null ? ' · 🔋 ' + Math.round(l.battery * 100) + '%' : ''}</Text>
                </View>
              </Pressable>
            );
          }) : <Text style={s.mute}>{t('map.nobody')}</Text>}
        </Card>

        {me.role !== 'home' && (
          <Card title={'📍 ' + t('map.share')}>
            {me.loc_allowed ? (
              <View style={s.row}>
                <Text style={[s.txt, { flex: 1 }]}>{me.loc_on ? t('map.sharing') : t('map.notSharing')}</Text>
                <Switch value={!!me.loc_on} disabled={busy} onValueChange={toggleMine} trackColor={{ true: C.ok }} />
              </View>
            ) : <Text style={s.mute}>{t('map.needApproval')}</Text>}
            {me.loc_on ? <Text style={[s.mute, { marginTop: 8 }]}>{t('map.bgInfo')}</Text> : null}
          </Card>
        )}

        {isAdult && kids.length > 0 && (
          <Card title={'👨‍👩‍👧 ' + t('map.approve')}>
            {kids.map((k) => (
              <View key={k.id} style={[s.row, { paddingVertical: 6 }]}>
                <Avatar m={k} size={38} />
                <View style={{ marginLeft: 10, flex: 1 }}>
                  <Text style={{ fontWeight: '700', fontSize: 16, color: C.ink }}>{k.name}</Text>
                  <Text style={s.mute}>{k.loc_allowed ? t('map.approved') : t('map.notApproved')}</Text>
                </View>
                <Switch value={!!k.loc_allowed} onValueChange={(v) => approve(k, v)} trackColor={{ true: C.ok }} />
              </View>
            ))}
            <Text style={[s.mute, { marginTop: 6 }]}>{t('map.kidInfo')}</Text>
          </Card>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
