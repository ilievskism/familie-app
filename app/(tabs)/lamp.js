// Lykta: hjemme-iPaden blir en lampe. Herfra styrer du den fra telefonen.
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFamily } from '../../lib/family';
import { C, s, NIGHT } from '../../lib/theme';
import { Btn, Card, Chip } from '../../components/ui';
import BackLink from '../../components/BackLink';

const MODES = [['calm', 'lamp.calm'], ['rainbow', 'lamp.rainbow'], ['night', 'lamp.night'], ['party', 'lamp.party'], ['stars', 'lamp.stars']];
const COLORS = ['#ffb36b', '#ff8fb1', '#7bc6ff', '#8ce0b0', '#c79bff', '#fff2d9'];

export default function Lamp() {
  const { t, lamp, members, memberById, act } = useFamily();
  const L = lamp || { is_on: false, mode: 'calm', color: COLORS[0], note: null, by_id: null };
  const [note, setNote] = useState(L.note || '');
  const hasHome = members.some((m) => m.role === 'home');
  const by = memberById(L.by_id);
  const bg = L.mode === 'stars' ? '#0b0a12' : L.color;

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 900, width: '100%', alignSelf: 'center' }]} keyboardShouldPersistTaps="handled">
        <BackLink />
        <Text style={[s.h1, { marginBottom: 4 }]}>💡 {t('lamp.title')}</Text>
        <Text style={[s.mute, { marginBottom: 14 }]}>{t('lamp.sub')}</Text>

        <Card style={{ alignItems: 'center' }}>
          <View style={{ width: '100%', height: 140, borderRadius: 20, backgroundColor: bg, opacity: L.is_on ? 1 : 0.35, alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 52 }}>{L.is_on ? '💡' : '🌑'}</Text>
          </View>
          <View style={{ width: '100%', marginTop: 14 }}>
            <Btn primary title={L.is_on ? t('lamp.off') : t('lamp.on')} onPress={() => act.setLamp({ is_on: !L.is_on })} />
          </View>
        </Card>

        <Card>
          <Text style={s.mute}>{t('lamp.mode')}</Text>
          <View style={[s.row, { flexWrap: 'wrap', marginTop: 8 }]}>
            {MODES.map(([k, key]) => <Chip key={k} title={t(key)} on={L.mode === k} onPress={() => act.setLamp({ mode: k, is_on: true })} />)}
          </View>
          <Text style={[s.mute, { marginTop: 14 }]}>{t('lamp.color')}</Text>
          <View style={[s.row, { flexWrap: 'wrap', marginTop: 8 }]}>
            {COLORS.map((c) => (
              <Pressable key={c} onPress={() => act.setLamp({ color: c, is_on: true })} accessibilityRole="button" accessibilityState={{ selected: L.color === c }}
                style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: c, marginRight: 10, marginBottom: 10, borderWidth: 3, borderColor: L.color === c ? C.ink : 'transparent' }} />
            ))}
          </View>
        </Card>

        <Card>
          <Text style={s.mute}>{t('lamp.note')}</Text>
          <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { marginTop: 8 }]}
            value={note} onChangeText={setNote} placeholder="Godnatt, Ilina 💛" maxLength={60} />
          <View style={{ marginTop: 8 }}>
            <Btn primary title={t('lamp.send')} onPress={() => act.setLamp({ note: note.trim() || null, is_on: true })} />
          </View>
          {by ? <Text style={[s.mute, { marginTop: 8 }]}>{t('lamp.from')} {by.avatar} {by.name}</Text> : null}
        </Card>

        <Card><Text style={s.mute}>{hasHome ? t('lamp.hint') : t('lamp.noHome')}</Text></Card>
      </ScrollView>
    </SafeAreaView>
  );
}
