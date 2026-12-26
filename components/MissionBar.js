// Ring, Fokus, Spill og Lydarkiv. expo-haptics (MIT).
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { C } from '../lib/theme';

const ITEMS = [
  ['/call', 'call', 'mc.call'],
  ['/focus', 'rocket', 'mc.focus'],
  ['/games', 'game-controller', 'mc.games'],
  ['/sleep', 'mic', 'mc.archive'],
];

export default function MissionBar({ t }) {
  return (
    <View style={{ flexDirection: 'row', marginBottom: 12, backgroundColor: C.card, borderWidth: 1, borderColor: C.line, padding: 4, borderRadius: 18 }}>
      {ITEMS.map(([href, icon, key]) => (
        <Pressable key={href} accessibilityRole="button" onPress={() => {
          Haptics.selectionAsync().catch(() => {});
          router.navigate(href);
        }} style={({ pressed }) => ({
          flex: 1, minHeight: 54, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
          opacity: pressed ? .65 : 1, backgroundColor: href === '/focus' ? C.mine : 'transparent',
        })}>
          <Ionicons name={icon} size={20} color={C.pri} />
          <Text style={{ marginTop: 2, textAlign: 'center', fontSize: 12, fontWeight: '700', color: C.ink }}>{t(key)}</Text>
        </Pressable>
      ))}
    </View>
  );
}
