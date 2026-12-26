// Kart: hvor er familien? Bare de som har slått på deling vises, og barn bare med godkjenning fra en voksen.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Animated, Image, Pressable, ScrollView, Switch, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import MapView, { Marker } from 'react-native-maps';
import { useFocusEffect } from 'expo-router';
import { useFamily } from '../../lib/family';
import { supabase } from '../../lib/supabase';
import { setSharing, foregroundWatch } from '../../lib/location';
import { C, s } from '../../lib/theme';
import { Avatar, Card, initials } from '../../components/ui';
import { usePhotoUrl } from '../../components/Photo';

function ago(iso, t) {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 2) return t('map.now');
  return m < 60 ? t('map.minAgo').replace('{n}', m) : t('map.hAgo').replace('{n}', Math.round(m / 60));
}

function batteryIcon(level) {
  if (level == null) return null;
  if (level >= 0.7) return 'battery-full';
  if (level >= 0.3) return 'battery-half';
  return 'battery-dead';
}

function MapPin({ m }) {
  const url = usePhotoUrl(m && m.photo);
  const pulse = useRef(new Animated.Value(0.55)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 1100, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0.55, duration: 1100, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [pulse]);
  return (
    <View style={{ alignItems: 'center' }}>
      <View style={{ width: 62, height: 62, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={{ position: 'absolute', width: 62, height: 62, borderRadius: 31, backgroundColor: 'rgba(79, 70, 229, 0.22)', opacity: pulse, transform: [{ scale: pulse }] }} />
        <View style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: (m && m.color) || '#E8E7FF', borderWidth: 3, borderColor: '#fff', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          {url ? <Image source={{ uri: url }} style={{ width: 40, height: 40, borderRadius: 20 }} /> : <Text style={{ fontWeight: '800', fontSize: 15, color: C.ink }}>{initials(m && m.name)}</Text>}
        </View>
      </View>
      <Text style={{ fontWeight: '800', fontSize: 12, color: C.ink, textShadowColor: '#fff', textShadowRadius: 4 }}>{m && m.name}</Text>
    </View>
  );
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

  useEffect(() => {
    if (!focused || !family) return;
    load();
    const c = supabase.channel('loc-' + family.id)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'locations', filter: 'family_id=eq.' + family.id }, () => load())
      .subscribe();
    const iv = setInterval(load, 30000);
    return () => { clearInterval(iv); supabase.removeChannel(c); };
  }, [focused, family, load]);

  useEffect(() => {
    let sub = null;
    if (me && me.loc_on && me.loc_allowed && family) foregroundWatch(me, family.id).then((w) => { sub = w; });
    return () => { if (sub) sub.remove(); };
  }, [me && me.loc_on, me && me.loc_allowed, family]);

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
        <Text style={[s.h1, { marginBottom: 12 }]}>{t('map.title')}</Text>
        <View style={{ height: Math.max(280, height * 0.45), borderRadius: 24, overflow: 'hidden', marginBottom: 14, borderWidth: 1, borderColor: C.line }}>
          <MapView ref={map} style={{ flex: 1 }} initialRegion={region} showsUserLocation={!!(me.loc_on && me.loc_allowed)}>
            {locs.map((l) => {
              const m = memberById(l.member_id) || {};
              return (
                <Marker key={l.member_id} coordinate={{ latitude: l.lat, longitude: l.lng }} title={m.name} description={ago(l.updated_at, t)}>
                  <MapPin m={m} />
                </Marker>
              );
            })}
          </MapView>
        </View>

        <Card>
          {locs.length ? locs.map((l) => {
            const m = memberById(l.member_id) || {};
            const bat = batteryIcon(l.battery);
            return (
              <Pressable key={l.member_id} style={[s.row, { paddingVertical: 10 }]}
                onPress={() => map.current && map.current.animateToRegion({ latitude: l.lat, longitude: l.lng, latitudeDelta: 0.01, longitudeDelta: 0.01 })}>
                <Avatar m={m} size={42} />
                <View style={{ marginLeft: 10, flex: 1 }}>
                  <Text style={{ fontWeight: '700', fontSize: 16, color: C.ink }}>{m.name}</Text>
                  <View style={s.row}>
                    <Text style={s.mute}>{ago(l.updated_at, t)}</Text>
                    {bat ? <View style={[s.row, { marginLeft: 8 }]}><Ionicons name={bat} size={16} color={C.mute} /><Text style={[s.mute, { marginLeft: 4 }]}>{Math.round(l.battery * 100) + '%'}</Text></View> : null}
                  </View>
                </View>
              </Pressable>
            );
          }) : <Text style={s.mute}>{t('map.nobody')}</Text>}
        </Card>

        {me.role !== 'home' && (
          <Card>
            <View style={[s.row, { marginBottom: 10 }]}>
              <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: '#E0F0FF', alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
                <Ionicons name="navigate" size={20} color="#2563EB" />
              </View>
              <Text style={s.h2}>{t('map.share')}</Text>
            </View>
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
          <Card>
            <View style={[s.row, { marginBottom: 10 }]}>
              <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: '#F0E7FF', alignItems: 'center', justifyContent: 'center', marginRight: 10 }}>
                <Ionicons name="people" size={20} color="#7C3AED" />
              </View>
              <Text style={[s.h2, { flex: 1 }]}>{t('map.approve')}</Text>
            </View>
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
