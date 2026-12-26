// Lister: åpne punkter først. expo-haptics (MIT).
import React, { useState } from 'react';
import { Pressable, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useFamily } from '../../lib/family';
import { C, s, NIGHT } from '../../lib/theme';
import { Btn, Card, Chip } from '../../components/ui';
import { TaskScreen, useFeedback } from '../../components/TaskScreen';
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
  const [showHub, setShowHub] = useState(false);
  const [showDone, setShowDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, notify] = useFeedback();
  const kids = members.filter(m => m.role === 'kid');
  const open = { shop: [], todo: [] };
  const completed = [];
  for (const item of items) {
    if (!item.done) open[item.list]?.push(item);
    else if (item.list === list) completed.push(item);
  }
  const rows = open[list];
  const total = rows.length + completed.length;

  const add = async () => {
    const v = text.trim();
    if (!v || saving) return;
    setSaving(true);
    try {
      const assigned = list === 'todo' && kid;
      const { error } = await act.addItem(list, v, assigned || null, assigned ? stars : 0);
      if (error) throw error;
      setText('');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft).catch(() => {});
    } catch {
      notify(t('lists.failed'));
    } finally {
      setSaving(false);
    }
  };

  const toggle = async (it) => {
    try {
      await act.toggleItem(it);
      if (it.done) Haptics.selectionAsync().catch(() => {});
      else if (rows.length === 1) notify(t('lists.allDone'), true);
      else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft).catch(() => {});
    } catch {
      notify(t('lists.failed'));
    }
  };

  const renderRow = it => {
    const who = memberById(it.kid_id);
    return (
      <View key={it.id} style={[s.row, { borderTopWidth: 1, borderColor: C.line }]}>
        <Pressable onPress={() => toggle(it)} accessibilityRole="checkbox" accessibilityState={{ checked: it.done }}
          style={({ pressed }) => [s.row, { flex: 1, minHeight: 50, gap: 10, paddingVertical: 8, opacity: pressed ? .6 : 1 }]}>
          <Ionicons name={it.done ? 'checkmark-circle' : 'ellipse-outline'} size={25} color={it.done ? C.pri : C.mute} />
          <View style={{ flex: 1 }}>
            <Text style={[s.txt, it.done && { textDecorationLine: 'line-through', color: C.mute }]}>
              {it.text}{it.stars ? '  +' + it.stars + ' ⭐' : ''}
            </Text>
            {who && <Text style={s.mute}>{who.avatar} {who.name}</Text>}
          </View>
        </Pressable>
        <Pressable onPress={() => act.deleteItem(it.id)} accessibilityRole="button"
          accessibilityLabel={t('set.delete') + ', ' + it.text}
          style={{ width: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="close" size={19} color={C.mute} />
        </Pressable>
      </View>
    );
  };

  return (
    <TaskScreen message={message}>
      <View style={[s.row, { flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 8 }]}>
        <Text accessibilityRole="header" style={s.h1}>{t('tab.lists')}</Text>
        <Pressable accessibilityRole="button" accessibilityState={{ expanded: showHub }}
          onPress={() => { setShowHub(!showHub); Haptics.selectionAsync().catch(() => {}); }}
          style={[s.row, { minHeight: 44, gap: 6 }]}>
          <Ionicons name={showHub ? 'chevron-up' : 'grid-outline'} size={18} color={C.pri} />
          <Text style={{ color: C.pri, fontWeight: '700', fontSize: 16 }}>{t('lists.hub')}</Text>
        </Pressable>
      </View>
      <MissionBar t={t} />
      {showHub && <Shortcuts t={t} />}

      <Card style={{ padding: 12 }}>
        <View style={{ flexDirection: 'row', backgroundColor: C.soft, borderRadius: 16, padding: 4 }}>
          {['shop', 'todo'].map(k => (
            <Pressable key={k} disabled={saving} accessibilityRole="tab" accessibilityState={{ selected: list === k }}
              onPress={() => {
                if (k === list) return;
                setList(k);
                setShowDone(false);
                Haptics.selectionAsync().catch(() => {});
              }}
              style={[s.row, { flex: 1, minHeight: 44, paddingHorizontal: 6, gap: 6, borderRadius: 12,
                justifyContent: 'center', backgroundColor: list === k ? C.card : 'transparent' }]}>
              <Ionicons name={k === 'shop' ? 'cart' : 'checkbox'} size={18} color={list === k ? C.pri : C.mute} />
              <Text style={{ flexShrink: 1, fontWeight: '700', fontSize: 15, color: list === k ? C.ink : C.mute }}>
                {t('lists.' + k)} · {open[k].length}
              </Text>
            </Pressable>
          ))}
        </View>
        <View style={[s.row, { marginVertical: 12, gap: 8 }]}>
          <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { flex: 1 }]}
            value={text} editable={!saving} onChangeText={setText} placeholder={t('lists.add')} onSubmitEditing={add} returnKeyType="done" />
          <Pressable onPress={add} disabled={!text.trim() || saving} accessibilityRole="button" accessibilityLabel={t('lists.addItem')}
            style={{ width: 46, height: 46, borderRadius: 16, backgroundColor: C.pri, opacity: text.trim() ? 1 : .55, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="add" size={26} color={C.onPri} />
          </Pressable>
        </View>
        {list === 'todo' && kids.length > 0 && (
          <View style={{ marginBottom: 6 }}>
            <View style={[s.row, { flexWrap: 'wrap' }]}>
              {kids.map(k => <Chip key={k.id} title={k.avatar + ' ' + k.name} on={kid === k.id}
                onPress={() => { setKid(kid === k.id ? null : k.id); setStars(0); }} />)}
            </View>
            {kid && <View style={[s.row, { flexWrap: 'wrap' }]}>
              {[1, 2, 3, 5].map(n => <Chip key={n} title={'+' + n + ' ⭐'} on={stars === n} onPress={() => setStars(stars === n ? 0 : n)} />)}
            </View>}
          </View>
        )}
        {rows.map(renderRow)}
        {!rows.length && <View style={[s.row, { gap: 8, paddingVertical: 12, justifyContent: 'center' }]}>
          <Ionicons name={total ? 'checkmark-circle' : list === 'shop' ? 'cart-outline' : 'list-outline'} size={22} color={C.pri} />
          <Text style={[s.txt, { flexShrink: 1 }]}>{t(total ? 'lists.allDone' : 'lists.empty')}</Text>
        </View>}
        {completed.length > 0 && <>
          <Pressable onPress={() => setShowDone(!showDone)} accessibilityRole="button" accessibilityState={{ expanded: showDone }}
            style={[s.row, { gap: 8, minHeight: 46, borderTopWidth: 1, borderColor: C.line }]}>
            <Ionicons name={showDone ? 'chevron-up' : 'chevron-down'} size={17} color={C.mute} />
            <Text style={[s.mute, { flexShrink: 1, fontWeight: '600' }]}>{t('lists.completed', { n: completed.length })}</Text>
            <View style={{ flex: 1, height: 5, borderRadius: 4, backgroundColor: C.soft }}>
              <View style={{ width: (100 * completed.length / total) + '%', height: 5, borderRadius: 4, backgroundColor: C.pri }} />
            </View>
          </Pressable>
          {showDone && <>
            {completed.map(renderRow)}
            <Btn title={t('lists.clear')} onPress={() => act.clearDone(list)} />
          </>}
        </>}
      </Card>
    </TaskScreen>
  );
}

function Shortcuts({ t }) {
  const { width, fontScale } = useWindowDimensions();
  const single = width < 380 || fontScale > 1.2;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4, marginBottom: 8 }}>
      {HUB.map(([href, icon, key, hint, tint, wash]) => (
        <Pressable key={href} accessibilityRole="button" onPress={() => {
          Haptics.selectionAsync().catch(() => {});
          router.navigate(href);
        }} style={({ pressed }) => ({ width: single ? '100%' : '50%', padding: 4, opacity: pressed ? .7 : 1 })}>
          <View style={[s.row, { flex: 1, minHeight: 68, gap: 8, backgroundColor: C.card, borderRadius: 16, padding: 10, borderWidth: 1, borderColor: C.line }]}>
            <View style={{ width: 34, height: 34, borderRadius: 12, backgroundColor: NIGHT ? C.soft : wash, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name={icon} size={18} color={NIGHT ? C.pri : tint} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontWeight: '700', color: C.ink, fontSize: 15 }}>{t(key)}</Text>
              <Text style={{ marginTop: 2, fontSize: 12, color: C.mute }}>{t(hint)}</Text>
            </View>
          </View>
        </Pressable>
      ))}
    </View>
  );
}
