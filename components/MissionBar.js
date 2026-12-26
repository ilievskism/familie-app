// Mission Control: ett trykk til Ring, Fokus, Spill og Lydarkiv.
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { C, NIGHT } from '../lib/theme';

const ITEMS = [
  ['/call', 'call', 'mc.call'],
  ['/focus', 'rocket', 'mc.focus'],
  ['/games', 'game-controller', 'mc.games'],
  ['/sleep', 'mic', 'mc.archive'],
];

export default function MissionBar({ t }) {
  return (
    <View style={{ flexDirection: 'row', marginHorizontal: -4, marginBottom: 14 }}>
      {ITEMS.map(([href, icon, key]) => (
        <Pressable key={href} onPress={() => { Haptics.selectionAsync().catch(() => {}); router.navigate(href); }}
          style={({ pressed }) => ({ flex: 1, marginHorizontal: 4, minHeight: 72, borderRadius: 18, backgroundColor: C.card, borderWidth: 1, borderColor: C.line, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.86 : 1, shadowColor: NIGHT ? '#6B8CFF' : '#121826', shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 6 } })}>
          <Ionicons name={icon} size={22} color={C.pri} />
          <Text style={{ marginTop: 4, fontSize: 12, fontWeight: '800', color: C.ink }}>{t(key)}</Text>
        </Pressable>
      ))}
    </View>
  );
}
