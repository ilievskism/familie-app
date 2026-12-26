// Hva ser vi i kveld? Alle foreslår én film eller serie, familien stemmer, og vinneren vises stort.
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFamily } from '../../lib/family';
import { C, s, NIGHT } from '../../lib/theme';
import { Avatar, Btn, Card, Chip, Empty, Jar } from '../../components/ui';
import BackLink from '../../components/BackLink';

const ymd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

export default function Tonight() {
  const { t, tv_picks, tv_votes, members, memberById, me, isAdult, act } = useFamily();
  const today = ymd(new Date());
  const tmr = new Date(); tmr.setDate(tmr.getDate() + 1);
  const tomorrow = ymd(tmr);
  const [day, setDay] = useState(today);
  const [title, setTitle] = useState('');
  const [where, setWhere] = useState('');

  const picks = tv_picks.filter((p) => p.day === day);
  const votes = tv_votes.filter((v) => v.day === day);
  const voters = members.filter((m) => m.role !== 'home');
  const countFor = (id) => votes.filter((v) => v.pick_id === id).length;
  const myVote = votes.find((v) => v.member_id === (me && me.id));

  // Vinneren: flest stemmer. Står det likt mellom flere, sier vi fra i stedet for å velge selv.
  const sorted = picks.slice().sort((a, b) => countFor(b.id) - countFor(a.id));
  const top = sorted[0] ? countFor(sorted[0].id) : 0;
  const leaders = sorted.filter((p) => countFor(p.id) === top && top > 0);
  const missing = voters.filter((m) => !votes.some((v) => v.member_id === m.id));

  const save = () => {
    const v = title.trim(); if (!v) return;
    act.addPick(v, where.trim(), day);
    setTitle(''); setWhere('');
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 900, width: '100%', alignSelf: 'center' }]} keyboardShouldPersistTaps="handled">
        <BackLink />
        <Text style={[s.h1, { marginBottom: 12 }]}>🍿 {t('tv.title')}</Text>

        <View style={[s.row, { marginBottom: 12 }]}>
          <Chip title={t('tv.tonight')} on={day === today} onPress={() => setDay(today)} />
          <Chip title={t('tv.tomorrowN')} on={day === tomorrow} onPress={() => setDay(tomorrow)} />
        </View>

        {leaders.length === 1 && (
          <Card style={{ backgroundColor: C.soft, alignItems: 'center' }}>
            <Text style={[s.mute, { marginBottom: 2 }]}>{t('tv.winner')}</Text>
            <Text style={{ fontSize: 46 }}>🍿</Text>
            <Text style={[s.h1, { textAlign: 'center' }]}>{leaders[0].title}</Text>
            {leaders[0].where_at ? <Text style={s.mute}>{leaders[0].where_at}</Text> : null}
            <Text style={[s.mute, { marginTop: 8, textAlign: 'center' }]}>
              {missing.length ? t('tv.waiting', { who: missing.map((m) => m.name).join(', ') }) : t('tv.allVoted')}
            </Text>
          </Card>
        )}
        {leaders.length > 1 && <Card style={{ backgroundColor: C.soft }}><Text style={[s.txt, { textAlign: 'center' }]}>🤝 {t('tv.tie')}</Text></Card>}

        <Card>
          <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={s.input}
            value={title} onChangeText={setTitle} placeholder={t('tv.add')} maxLength={100} onSubmitEditing={save} returnKeyType="done" />
          <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { marginTop: 8 }]}
            value={where} onChangeText={setWhere} placeholder={t('tv.where')} maxLength={40} onSubmitEditing={save} returnKeyType="done" />
          <View style={{ marginTop: 8 }}><Btn primary title={t('tv.save')} onPress={save} /></View>
        </Card>

        <Card>
          {picks.length ? sorted.map((p) => {
            const n = countFor(p.id);
            const mine = !!myVote && myVote.pick_id === p.id;
            const who = memberById(p.created_by);
            const them = votes.filter((v) => v.pick_id === p.id).map((v) => memberById(v.member_id)).filter(Boolean);
            return (
              <View key={p.id} style={{ paddingVertical: 10, borderTopWidth: 1, borderTopColor: C.line }}>
                <View style={s.row}>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.txt, { fontWeight: '700' }]}>{p.title}</Text>
                    <Text style={s.mute}>{p.where_at ? p.where_at + ' · ' : ''}{who ? t('tv.by') + ' ' + who.avatar + ' ' + who.name : ''}</Text>
                  </View>
                  <Pressable onPress={() => (mine ? act.unvote(p.day) : act.votePick(p))} hitSlop={6}
                    accessibilityRole="button" accessibilityState={{ selected: mine }}
                    style={{ backgroundColor: mine ? C.pri : C.soft, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, marginLeft: 8 }}>
                    <Text style={{ fontWeight: '700', color: mine ? C.onPri : C.ink }}>{mine ? '✓ ' + t('tv.voted') : t('tv.vote')}</Text>
                  </Pressable>
                  {isAdult && <Pressable onPress={() => act.deletePick(p.id)} hitSlop={10}><Text style={{ fontSize: 22, color: C.mute, marginLeft: 10 }}>×</Text></Pressable>}
                </View>
                <View style={{ marginTop: 8 }}><Jar n={n} goal={Math.max(1, voters.length)} height={10} /></View>
                <View style={[s.row, { marginTop: 6 }]}>
                  {them.map((m) => <View key={m.id} style={{ marginRight: 4 }}><Avatar m={m} size={24} /></View>)}
                  <Text style={[s.mute, { marginLeft: them.length ? 6 : 0 }]}>{n === 0 ? t('tv.noVotes') : n === 1 ? t('tv.vote1') : t('tv.votes', { n })}</Text>
                </View>
              </View>
            );
          }) : <Empty emoji="🍿" text={t('tv.empty')} />}
        </Card>

        {isAdult && picks.length > 0 && <Btn small title={t('tv.clear')} onPress={() => act.clearPicks(day)} />}
      </ScrollView>
    </SafeAreaView>
  );
}
