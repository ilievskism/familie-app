// Lykta: hjemme-iPaden blir en lampe. Herfra styrer du den fra telefonen.
// Låseskjerm-widgeten er parkert til App Group er satt opp i Apple Developer Portal.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { useFamily } from '../../lib/family';
import { C, s, NIGHT } from '../../lib/theme';
import { Btn, Card, Chip } from '../../components/ui';
import BackLink from '../../components/BackLink';
import { syncLampWidget } from '../../lib/lampWidget';

const MODES = [['calm', 'lamp.calm'], ['rainbow', 'lamp.rainbow'], ['night', 'lamp.night'], ['party', 'lamp.party'], ['stars', 'lamp.stars']];
const COLORS = ['#ffb36b', '#ff8fb1', '#7bc6ff', '#8ce0b0', '#c79bff', '#fff2d9'];

function Glow({ on, color, stars }) {
  const pulse = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(pulse, { toValue: 1, duration: 1600, useNativeDriver: true }),
      Animated.timing(pulse, { toValue: 0, duration: 1600, useNativeDriver: true }),
    ]));
    if (on) loop.start();
    return () => loop.stop();
  }, [on, pulse]);
  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] });
  const opacity = on ? pulse.interpolate({ inputRange: [0, 1], outputRange: [0.82, 1] }) : 0.35;
  return (
    <Animated.View style={{ width: '100%', height: 150, borderRadius: 22, backgroundColor: stars ? '#0b0a12' : color, alignItems: 'center', justifyContent: 'center', opacity, transform: [{ scale }] }}>
      <Text style={{ fontSize: 56 }}>{on ? (stars ? '✨' : '💡') : '🌑'}</Text>
    </Animated.View>
  );
}

export default function Lamp() {
  const { t, lamp, members, memberById, act } = useFamily();
  const L = lamp || { is_on: false, mode: 'calm', color: COLORS[0], note: null, by_id: null };
  const [note, setNote] = useState(L.note || '');
  const hasHome = members.some((m) => m.role === 'home');
  const by = memberById(L.by_id);
  const bg = L.mode === 'stars' ? '#0b0a12' : L.color;

  useEffect(() => { syncLampWidget(L, t); }, [L.is_on, L.mode, L.color, t]);

  const tap = (patch) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    act.setLamp(patch);
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 900, width: '100%', alignSelf: 'center' }]} keyboardShouldPersistTaps="handled">
        <BackLink />
        <Text style={[s.h1, { marginBottom: 4 }]}>💡 {t('lamp.title')}</Text>
        <Text style={[s.mute, { marginBottom: 14 }]}>{t('lamp.sub')}</Text>

        <Card style={{ alignItems: 'center' }}>
          <Glow on={!!L.is_on} color={bg} stars={L.mode === 'stars'} />
          <View style={{ width: '100%', marginTop: 14 }}>
            <Btn primary title={L.is_on ? t('lamp.off') : t('lamp.on')} onPress={() => tap({ is_on: !L.is_on })} />
          </View>
          <View style={{ width: '100%', marginTop: 8 }}>
            <Btn title={'🛏 ' + t('lamp.nightNow')} onPress={() => tap({ mode: 'night', is_on: true, color: '#ffb36b' })} />
          </View>
        </Card>

        <Card>
          <Text style={s.mute}>{t('lamp.mode')}</Text>
          <View style={[s.row, { flexWrap: 'wrap', marginTop: 8 }]}>
            {MODES.map(([k, key]) => <Chip key={k} title={t(key)} on={L.mode === k} onPress={() => tap({ mode: k, is_on: true })} />)}
          </View>
          <Text style={[s.mute, { marginTop: 14 }]}>{t('lamp.color')}</Text>
          <View style={[s.row, { flexWrap: 'wrap', marginTop: 8 }]}>
            {COLORS.map((c) => (
              <Pressable key={c} onPress={() => tap({ color: c, is_on: true })} accessibilityRole="button" accessibilityState={{ selected: L.color === c }}
                style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: c, marginRight: 10, marginBottom: 10, borderWidth: 3, borderColor: L.color === c ? C.ink : 'transparent' }} />
            ))}
          </View>
        </Card>

        <Card>
          <Text style={s.mute}>{t('lamp.note')}</Text>
          <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { marginTop: 8 }]}
            value={note} onChangeText={setNote} placeholder="Godnatt, Ilina 💛" maxLength={60} />
          <View style={{ marginTop: 8 }}>
            <Btn primary title={t('lamp.send')} onPress={() => tap({ note: note.trim() || null, is_on: true })} />
          </View>
          {by ? <Text style={[s.mute, { marginTop: 8 }]}>{t('lamp.from')} {by.avatar} {by.name}</Text> : null}
        </Card>

        <Card>
          <Text style={s.mute}>{hasHome ? t('lamp.hint') : t('lamp.noHome')}</Text>
          <Text style={[s.mute, { marginTop: 8 }]}>{t('lamp.widgetHint')}</Text>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
