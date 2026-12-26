// Innkommende familiesamtale: pulserende banner øverst, også når man er i native skjermer.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { supabase } from '../lib/supabase';
import { useFamily } from '../lib/family';
import { isRingForMe } from '../lib/call';
import { C } from '../lib/theme';

export default function CallBanner() {
  const { family, me, t } = useFamily();
  const [ring, setRing] = useState(null);
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!family) return undefined;
    const ch = supabase.channel('call:' + family.id, { config: { broadcast: { self: false }, private: true } });
    ch.on('broadcast', { event: 'sig' }, ({ payload }) => {
      if (isRingForMe(payload, me && me.id)) {
        setRing(payload);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
      }
      if (payload && (payload.t === 'hangup' || payload.t === 'reject')) setRing(null);
    }).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [family && family.id, me && me.id]);

  useEffect(() => {
    if (!ring) return undefined;
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1.03, duration: 500, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 1, duration: 500, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [ring, pulse]);

  if (!ring) return null;
  return (
    <Animated.View style={{ position: 'absolute', left: 10, right: 10, top: 48, zIndex: 50, backgroundColor: '#1B2150', borderRadius: 18, padding: 12, transform: [{ scale: pulse }] }}>
      <Text style={{ color: '#fff', fontWeight: '800', marginBottom: 8 }}>{(ring.fromName || '') + ' ' + t('ca.incoming')}</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        <Pressable onPress={() => { setRing(null); router.navigate('/call'); }} style={btn}><Text style={btnTxt}>{t('ca.ansV')}</Text></Pressable>
        <Pressable onPress={() => { setRing(null); router.navigate('/call'); }} style={btn}><Text style={btnTxt}>{t('ca.ansA')}</Text></Pressable>
        <Pressable onPress={() => setRing(null)} style={[btn, { backgroundColor: 'transparent' }]}><Text style={[btnTxt, { color: '#fff' }]}>{t('ca.deny')}</Text></Pressable>
      </View>
    </Animated.View>
  );
}

const btn = { backgroundColor: C.pri, borderRadius: 12, paddingVertical: 8, paddingHorizontal: 10, marginRight: 8, marginTop: 4 };
const btnTxt = { color: C.onPri, fontWeight: '700' };
