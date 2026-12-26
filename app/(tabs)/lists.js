// Lister: handleliste og gjøremål, pluss et moderne bento-rutenett til resten av familiefunksjonene
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useFamily } from '../../lib/family';
import { C, s, NIGHT } from '../../lib/theme';
import { Btn, Card, Chip, Empty, Celebrate } from '../../components/ui';
import MissionBar from '../../components/MissionBar';

const HUB = [
  ['/calendar', 'calendar', 'tab.cal', 'lists.hintCal', '#2563EB', '#E0F0FF'],
  ['/stars', 'star', 'tab.stars', 'lists.hintStars', '#D97706', '#FFF4D6'],
  ['/tonight', 'tv', 'tv.tab', 'lists.hintTv', '#7C3AED', '#F0E7FF'],
  ['/dinner', 'restaurant', 'dn.tab', 'lists.hintDinner', '#FF6B57', '#FFE8E4'],
  ['/challenge', 'camera', 'ch.tab', 'lists.hintCh', '#EA580C', '#FFEDD5'],
  ['/tips', 'leaf', 'tp.tab', 'lists.hintTips', '#0F9F8A', '#D9F7F1'],
  ['/sky', 'telescope', 'sky.tab', 'lists.hintSky', '#4F46E5', '#E8E7FF'],
  ['/album', 'images', 'al.tab', 'lists.hintAlbum', '#DB2777', '#FCE7F3'],
  ['/lamp', 'bulb', 'lamp.tab', 'lists.hintLamp', '#CA8A04', '#FEF3C7'],
  ['/sleep', 'moon', 'sleep.sleepRep', 'lists.hintSleep', '#1D4ED8', '#E0EAFF'],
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
        <Text style={[s.mute, { marginBottom: 14 }]}>{t('lists.hub')}</Text>
        <MissionBar t={t} />

        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5, marginBottom: 14 }}>
          {HUB.map(([href, icon, key, hint, tint, wash]) => (
            <Pressable key={href} onPress={() => go(href)} accessibilityRole="button"
              style={({ pressed }) => ({ width: '50%', padding: 5, opacity: pressed ? 0.86 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] })}>
              <View style={{ backgroundColor: C.card, borderRadius: 22, paddingVertical: 14, paddingHorizontal: 12, minHeight: 108, borderWidth: 1, borderColor: C.line, shadowColor: NIGHT ? '#6B8CFF' : '#121826', shadowOpacity: NIGHT ? 0.16 : 0.06, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 3 }}>
                <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: NIGHT ? C.soft : wash, alignItems: 'center', justifyContent: 'center' }}>
                  <Ionicons name={icon} size={20} color={tint} />
                </View>
                <Text style={{ marginTop: 10, fontWeight: '800', color: C.ink, fontSize: 16, letterSpacing: -0.2 }}>{t(key)}</Text>
                <Text style={{ marginTop: 2, fontSize: 12, color: C.mute }} numberOfLines={1}>{t(hint)}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        <View style={{ flexDirection: 'row', backgroundColor: C.soft, borderRadius: 22, padding: 4, marginBottom: 14 }}>
          {['shop', 'todo'].map((k) => (
            <Pressable key={k} onPress={() => setList(k)} style={{ flex: 1, paddingVertical: 10, borderRadius: 18, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', backgroundColor: list === k ? C.card : 'transparent', shadowColor: '#121826', shadowOpacity: list === k ? 0.06 : 0, shadowRadius: 8, shadowOffset: { width: 0, height: 2 } }}>
              <Ionicons name={k === 'shop' ? 'cart' : 'checkbox'} size={16} color={list === k ? C.pri : C.mute} style={{ marginRight: 6 }} />
              <Text style={{ fontWeight: '700', color: list === k ? C.ink : C.mute }}>{k === 'shop' ? t('lists.shop') + (openShop ? ' · ' + openShop : '') : t('lists.todo') + (openTodo ? ' · ' + openTodo : '')}</Text>
            </Pressable>
          ))}
        </View>

        <Card>
          <View style={s.row}>
            <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { flex: 1, marginRight: 8 }]} value={text} onChangeText={setText} placeholder={t('lists.add')} onSubmitEditing={add} returnKeyType="done" />
            <Pressable onPress={add} accessibilityRole="button" style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: C.pri, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="add" size={26} color={C.onPri} />
            </Pressable>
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
                  style={{ width: 32, height: 32, borderRadius: 10, borderWidth: 2, borderColor: it.done ? C.ok : C.line, backgroundColor: it.done ? C.ok : 'transparent', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}>
                  {it.done ? <Ionicons name="checkmark" size={18} color={C.onPri} /> : null}
                </Pressable>
                <View style={{ flex: 1 }}>
                  <Text style={[s.txt, it.done && { textDecorationLine: 'line-through', color: C.mute }]}>{it.text}{it.stars ? '  +' + it.stars + ' ⭐' : ''}</Text>
                  {k ? <Text style={s.mute}>{k.avatar} {k.name}</Text> : null}
                </View>
                <Pressable onPress={() => act.deleteItem(it.id)} hitSlop={10}><Ionicons name="close" size={20} color={C.mute} /></Pressable>
              </View>
            );
          }) : <Empty emoji={list === 'shop' ? '🛒' : '✅'} text={t('lists.empty')} />}
          {rows.some((r) => r.done) && <View style={{ marginTop: 10 }}><Btn small title={t('lists.clear')} onPress={() => act.clearDone(list)} /></View>}
        </Card>
      </ScrollView>
      <Celebrate show={!!cheer} text={cheer} />
    </SafeAreaView>
  );
}
