// Lister: handleliste og gjøremål, pluss levende kort til resten av familiefunksjonene
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useFamily } from '../../lib/family';
import { C, s, NIGHT } from '../../lib/theme';
import { Btn, Card, Chip, Empty, Celebrate } from '../../components/ui';

const HUB = [
  ['/calendar', '📅', 'tab.cal', '#7a4a1e'],
  ['/stars', '⭐', 'tab.stars', '#8a6a12'],
  ['/tonight', '🍿', 'tv.tab', '#6a3a58'],
  ['/dinner', '🍽️', 'dn.tab', '#8a3d22'],
  ['/challenge', '📸', 'ch.tab', '#2f5a48'],
  ['/tips', '🏞', 'tp.tab', '#2a5270'],
  ['/sky', '🔭', 'sky.tab', '#1f2a52'],
  ['/album', '📸', 'al.tab', '#7a4a1e'],
  ['/lamp', '💡', 'lamp.tab', '#6a4a12'],
  ['/sleep', '🌙', 'sleep.sleepRep', '#39345f'],
];

export default function Lists() {
  const { t, items, members, memberById, act } = useFamily();
  const [list, setList] = useState('shop');
  const [text, setText] = useState('');
  const [kid, setKid] = useState(null);
  const [stars, setStars] = useState(0);
  const [cheer, setCheer] = useState('');
  const kids = members.filter((m) => m.role === 'kid');
  const rows = items.filter((i) => i.list === list).sort((a, b) => (a.done === b.done ? 0 : a.done ? 1 : -1));
  const openShop = items.filter((i) => i.list === 'shop' && !i.done).length;
  const openTodo = items.filter((i) => i.list === 'todo' && !i.done).length;

  const add = () => {
    const v = text.trim(); if (!v) return;
    act.addItem(list, v, list === 'todo' ? kid : null, list === 'todo' ? stars : 0);
    setText('');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  };
  const go = (href) => {
    Haptics.selectionAsync().catch(() => {});
    router.navigate(href);
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 900, width: '100%', alignSelf: 'center' }]} keyboardShouldPersistTaps="handled">
        <Text style={[s.h1, { marginBottom: 4 }]}>{t('tab.lists')}</Text>
        <Text style={[s.mute, { marginBottom: 12 }]}>{t('lists.hub')}</Text>

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4, marginBottom: 12 }}>
          {HUB.map(([href, emo, key, color]) => (
            <Pressable key={href} onPress={() => go(href)} accessibilityRole="button"
              style={({ pressed }) => ({ width: '50%', padding: 4, opacity: pressed ? 0.82 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] })}>
              <View style={{ backgroundColor: C.card, borderRadius: 18, paddingVertical: 14, paddingHorizontal: 12, minHeight: 82, borderWidth: 1, borderColor: C.line, borderLeftWidth: 4, borderLeftColor: NIGHT ? C.pri : color }}>
                <Text style={{ fontSize: 26 }}>{emo}</Text>
                <Text style={{ marginTop: 4, fontWeight: '700', color: NIGHT ? C.ink : color, fontSize: 15 }}>{t(key)}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        <View style={{ flexDirection: 'row', backgroundColor: C.card, borderRadius: 14, padding: 4, marginBottom: 14 }}>
          {['shop', 'todo'].map((k) => (
            <Pressable key={k} onPress={() => setList(k)} style={{ flex: 1, paddingVertical: 10, borderRadius: 11, alignItems: 'center', backgroundColor: list === k ? C.ink : 'transparent' }}>
              <Text style={{ fontWeight: '700', color: list === k ? C.bg : C.mute }}>{k === 'shop' ? '🛒 ' + t('lists.shop') + (openShop ? ' · ' + openShop : '') : '🧹 ' + t('lists.todo') + (openTodo ? ' · ' + openTodo : '')}</Text>
            </Pressable>
          ))}
        </View>

        <Card>
          <View style={s.row}>
            <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { flex: 1, marginRight: 8 }]} value={text} onChangeText={setText} placeholder={t('lists.add')} onSubmitEditing={add} returnKeyType="done" />
            <Btn primary title="+" onPress={add} />
          </View>
          {list === 'todo' && kids.length > 0 && (
            <View style={{ marginTop: 10 }}>
              <View style={[s.row, { flexWrap: 'wrap' }]}>
                {kids.map((k) => <Chip key={k.id} title={k.avatar + ' ' + k.name} on={kid === k.id} onPress={() => setKid(kid === k.id ? null : k.id)} />)}
              </View>
              {kid && <View style={[s.row, { flexWrap: 'wrap' }]}>{[1, 2, 3, 5].map((n) => <Chip key={n} title={'+' + n + ' ⭐'} on={stars === n} onPress={() => setStars(stars === n ? 0 : n)} />)}</View>}
            </View>
          )}
        </Card>

        <Card>
          {rows.length ? rows.map((it) => {
            const k = memberById(it.kid_id);
            return (
              <View key={it.id} style={[s.row, { paddingVertical: 10, borderTopWidth: 1, borderTopColor: C.line }]}>
                <Pressable onPress={() => { const nextDone = !it.done; act.toggleItem(it); Haptics.notificationAsync(nextDone ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning).catch(() => {}); if (nextDone) { setCheer(list === 'shop' ? t('lists.shopDone') : t('lists.todoDone')); setTimeout(() => setCheer(''), 1600); } }} hitSlop={8} accessibilityRole="checkbox" accessibilityState={{ checked: it.done }}
                  style={{ width: 32, height: 32, borderRadius: 10, borderWidth: 3, borderColor: it.done ? C.ok : C.mute, backgroundColor: it.done ? C.ok : 'transparent', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  {it.done ? <Text style={{ color: C.onPri, fontWeight: '900' }}>✓</Text> : null}
                </Pressable>
                <View style={{ flex: 1 }}>
                  <Text style={[s.txt, it.done && { textDecorationLine: 'line-through', color: C.mute }]}>{it.text}{it.stars ? '  +' + it.stars + ' ⭐' : ''}</Text>
                  {k ? <Text style={s.mute}>{k.avatar} {k.name}</Text> : null}
                </View>
                <Pressable onPress={() => act.deleteItem(it.id)} hitSlop={10}><Text style={{ fontSize: 22, color: C.mute }}>×</Text></Pressable>
              </View>
            );
          }) : <Empty emoji={list === 'shop' ? '🛒' : '🧹'} text={t('lists.empty')} />}
          {rows.some((r) => r.done) && <View style={{ marginTop: 10 }}><Btn small title={t('lists.clear')} onPress={() => act.clearDone(list)} /></View>}
        </Card>
      </ScrollView>
      <Celebrate show={!!cheer} text={cheer} />
    </SafeAreaView>
  );
}
