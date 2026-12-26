// Kalender: enkle avtaler for familien, med hurtigvalg og hvem det gjelder
import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFamily } from '../../lib/family';
import { dateLong, dayName } from '../../lib/i18n';
import { C, s, NIGHT } from '../../lib/theme';
import { Btn, Card, Chip, Empty } from '../../components/ui';
import BackLink from '../../components/BackLink';

const ymd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

export default function Calendar() {
  const { t, lang, events, members, memberById, act } = useFamily();
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; });
  const [title, setTitle] = useState('');
  const [day, setDay] = useState(ymd(days[0]));
  const [time, setTime] = useState('');
  const [who, setWho] = useState(null);
  const today = ymd(new Date());
  const upcoming = events.filter((e) => e.day >= today).sort((a, b) => (a.day + (a.at_time || '99')).localeCompare(b.day + (b.at_time || '99')));

  const save = () => {
    const v = title.trim(); if (!v) return;
    let tm = time.trim().replace('.', ':');
    if (tm && !/^([01]?\d|2[0-3]):[0-5]\d$/.test(tm)) { Alert.alert(t('cal.time')); return; }
    if (tm && tm.length === 4) tm = '0' + tm;
    act.addEvent(v, day, tm || null, who);
    setTitle(''); setTime(''); setWho(null);
  };

  let last = '';
  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 900, width: '100%', alignSelf: 'center' }]} keyboardShouldPersistTaps="handled">
        <BackLink />
        <Text style={[s.h1, { marginBottom: 12 }]}>{t('tab.cal')}</Text>
        <Card>
          <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={s.input} value={title} onChangeText={setTitle} placeholder={t('cal.title')} />
          <View style={[s.row, { flexWrap: 'wrap', marginTop: 8 }]}>
            {['cal.q1', 'cal.q2', 'cal.q3', 'cal.q4'].map((k) => <Chip key={k} title={t(k)} onPress={() => setTitle(t(k))} />)}
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 6 }}>
            {days.map((d, i) => { const k = ymd(d); return <Chip key={k} title={i === 0 ? t('cal.today') : i === 1 ? t('cal.tomorrow') : dayName(d, lang).slice(0, 3) + ' ' + d.getDate() + '.'} on={day === k} onPress={() => setDay(k)} />; })}
          </ScrollView>
          <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { marginTop: 8 }]} value={time} onChangeText={setTime} placeholder={t('cal.time')} keyboardType="numbers-and-punctuation" maxLength={5} />
          <View style={[s.row, { flexWrap: 'wrap', marginTop: 8 }]}>
            {members.filter((m) => m.role !== 'home').map((m) => <Chip key={m.id} title={m.avatar + ' ' + m.name} on={who === m.id} onPress={() => setWho(who === m.id ? null : m.id)} />)}
          </View>
          <View style={{ marginTop: 8 }}><Btn primary title={t('cal.save')} onPress={save} /></View>
        </Card>

        <Card>
          {upcoming.length ? upcoming.map((e) => {
            const head = e.day !== last; last = e.day;
            const w = memberById(e.who_id);
            return (
              <View key={e.id}>
                {head && <Text style={{ fontWeight: '800', marginTop: 14, marginBottom: 4, color: e.day === today ? C.pri : C.ink }}>{dateLong(new Date(e.day + 'T12:00:00'), lang)}</Text>}
                <View style={[s.row, { paddingVertical: 8, borderTopWidth: 1, borderTopColor: C.line }]}>
                  <Text style={{ width: 58, fontWeight: '700', color: C.ink }}>{e.at_time ? String(e.at_time).slice(0, 5) : '–'}</Text>
                  <Text style={[s.txt, { flex: 1 }]}>{e.title}{w ? '  ' + w.avatar + ' ' + w.name : ''}</Text>
                  <Pressable onPress={() => act.deleteEvent(e.id)} hitSlop={10}><Text style={{ fontSize: 22, color: C.mute }}>×</Text></Pressable>
                </View>
              </View>
            );
          }) : <Empty emoji="📅" text={t('cal.empty')} />}
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
