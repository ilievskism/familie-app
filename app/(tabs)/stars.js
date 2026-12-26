// Stjerner: barna samler stjerner mot en premie
import React, { useState } from 'react';
import { Modal, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFamily } from '../../lib/family';
import { C, s, NIGHT } from '../../lib/theme';
import { Avatar, Btn, Card, Empty, Jar } from '../../components/ui';
import BackLink from '../../components/BackLink';

export default function Stars() {
  const { t, members, star_goals, star_log, starsFor, memberById, isAdult, act } = useFamily();
  const kids = members.filter((m) => m.role === 'kid');
  const [edit, setEdit] = useState(null);
  const [goal, setGoal] = useState('20');
  const [prize, setPrize] = useState('');
  const open = (k) => { const g = star_goals.find((x) => x.kid_id === k.id) || { goal: 20, prize: '' }; setGoal(String(g.goal)); setPrize(g.prize || ''); setEdit(k); };
  const save = (reset) => { act.setGoal(edit.id, Math.max(1, parseInt(goal, 10) || 20), prize.trim(), reset); setEdit(null); };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 1000, width: '100%', alignSelf: 'center' }]}>
        <BackLink />
        <Text style={[s.h1, { marginBottom: 12 }]}>⭐ {t('tab.stars')}</Text>
        {kids.length ? kids.map((k) => {
          const g = star_goals.find((x) => x.kid_id === k.id) || { goal: 20, prize: '' };
          const n = starsFor(k.id), left = Math.max(0, g.goal - n);
          return (
            <Card key={k.id}>
              <View style={s.row}>
                <Avatar m={k} size={64} />
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text style={{ fontSize: 22, fontWeight: '800', letterSpacing: -0.3, color: C.plum }}>{k.name}</Text>
                  <Text style={{ fontSize: 32, fontWeight: '800', color: C.star }}>{n} <Text style={[s.mute, { fontSize: 16 }]}>⭐ {t('stars.of')} {g.goal}</Text></Text>
                </View>
              </View>
              <View style={{ marginVertical: 10 }}><Jar n={n} goal={g.goal} height={24} /></View>
              <Text style={s.txt}>{g.prize ? '🎁 ' + g.prize + ' – ' : ''}{left ? t('stars.left') + ' ' + left + ' ⭐' : t('stars.done')}</Text>
              {isAdult && (
                <View style={[s.row, { marginTop: 12 }]}>
                  <Btn color={C.ok} title="+1 ⭐" style={{ flex: 1 }} onPress={() => { act.giveStar(k.id, 1, t('stars.good')); }} />
                  <View style={{ width: 8 }} />
                  <Btn title="−1" style={{ flex: 1 }} onPress={() => act.giveStar(k.id, -1, '')} />
                  <View style={{ width: 8 }} />
                  <Btn title="🎁" style={{ flex: 1 }} onPress={() => open(k)} />
                </View>
              )}
            </Card>
          );
        }) : <Card><Empty emoji="⭐" text={t('stars.noKids')} /></Card>}

        <Card title={t('stars.log')}>
          {star_log.slice(0, 15).map((x) => {
            const k = memberById(x.kid_id), d = new Date(x.created_at);
            return (
              <View key={x.id} style={[s.row, { paddingVertical: 6, borderTopWidth: 1, borderTopColor: C.line }]}>
                <Text style={[s.txt, { flex: 1 }]}>{k ? k.avatar + ' ' + k.name : ''}  <Text style={{ fontWeight: '800' }}>{x.delta > 0 ? '+' : ''}{x.delta} ⭐</Text>  {x.reason}</Text>
                <Text style={s.mute}>{d.getDate()}.{d.getMonth() + 1}</Text>
              </View>
            );
          })}
        </Card>
      </ScrollView>

      <Modal visible={!!edit} transparent animationType="slide" onRequestClose={() => setEdit(null)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,.35)', justifyContent: 'flex-end' }}>
          <View style={[s.card, { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, marginBottom: 0, padding: 22 }]}>
            <Text style={s.h2}>🎁 {edit ? edit.name : ''}</Text>
            <Text style={s.mute}>{t('stars.goal')}</Text>
            <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { marginBottom: 10 }]} value={goal} onChangeText={setGoal} keyboardType="number-pad" />
            <Text style={s.mute}>{t('stars.prize')}</Text>
            <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { marginBottom: 14 }]} value={prize} onChangeText={setPrize} placeholder="🍦 🎬 ⚽️" />
            <Btn primary title={t('set.save')} onPress={() => save(false)} />
            <View style={{ height: 8 }} />
            <Btn title={t('stars.reset')} onPress={() => save(true)} />
            <View style={{ height: 8 }} />
            <Btn title={t('set.cancel')} onPress={() => setEdit(null)} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
