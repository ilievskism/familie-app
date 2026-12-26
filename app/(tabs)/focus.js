// Fokus & Ro: én ting nå, hjernedump og barnerutiner.
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFamily } from '../../lib/family';
import { C, s, NIGHT } from '../../lib/theme';
import { Btn, Card, Chip, Celebrate } from '../../components/ui';
import { ROUTINES, dumpItem, formatMs, pauseTimer, pickFocusTask, resumeTimer, routineKey, routineProgress, startTimer, tickTimer, timerProgress, toggleStep } from '../../lib/focus';

export default function Focus() {
  const { t, items, members, me, act } = useFamily();
  const kids = members.filter((m) => m.role === 'kid');
  const [timer, setTimer] = useState(() => startTimer(15));
  const [dump, setDump] = useState('');
  const [kind, setKind] = useState(new Date().getHours() < 15 ? 'morning' : 'evening');
  const [kid, setKid] = useState(kids[0] ? kids[0].id : '');
  const [steps, setSteps] = useState({});
  const [cheer, setCheer] = useState('');
  const task = useMemo(() => pickFocusTask(items), [items]);
  const day = new Date().toISOString().slice(0, 10);
  const key = routineKey(kind, kid, day);

  useEffect(() => {
    AsyncStorage.getItem(key).then((v) => { try { setSteps(v ? JSON.parse(v) : {}); } catch (e) { setSteps({}); } });
  }, [key]);

  useEffect(() => {
    if (!timer.running) return undefined;
    const id = setInterval(() => setTimer((cur) => tickTimer(cur)), 250);
    return () => clearInterval(id);
  }, [timer.running]);

  useEffect(() => {
    if (timer.done) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setCheer(t('fo.cheer'));
      setTimeout(() => setCheer(''), 1800);
    }
  }, [timer.done]);

  const saveDump = (bucket) => {
    const row = dumpItem(dump, bucket);
    if (!row) return;
    act.addItem(row.list, row.text, me && me.role === 'kid' ? me.id : null, 0);
    setDump('');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setCheer(t('fo.dumped'));
    setTimeout(() => setCheer(''), 1400);
  };

  const finish = () => {
    if (!task) return;
    act.toggleItem(task);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    if (task.kid_id) act.giveStar(task.kid_id, 1, t('fo.star')).catch(() => {});
    setCheer(t('fo.cheer'));
    setTimeout(() => setCheer(''), 1800);
  };

  const tapStep = (id) => {
    const next = toggleStep(steps, id);
    setSteps(next);
    AsyncStorage.setItem(key, JSON.stringify(next)).catch(() => {});
    Haptics.selectionAsync().catch(() => {});
    if (routineProgress(kind, next).complete) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setCheer(t('fo.launchOk'));
      setTimeout(() => setCheer(''), 1800);
    }
  };

  const prog = routineProgress(kind, steps);
  const pct = Math.round(timerProgress(timer) * 100);

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 720, width: '100%', alignSelf: 'center' }]} keyboardShouldPersistTaps="handled">
        <Pressable onPress={() => router.navigate('/lists')} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Text style={[s.btnTxt, { color: C.pri }]}>‹ {t('tab.lists')}</Text>
        </Pressable>
        <Text style={s.h1}>{t('fo.title')}</Text>
        <Text style={[s.mute, { marginBottom: 12 }]}>{t('fo.sub')}</Text>

        <Card style={{ backgroundColor: NIGHT ? '#1B2150' : '#EEF0FF' }}>
          <Text style={s.mute}>{t('fo.one')}</Text>
          {task ? <Text style={{ fontSize: 26, fontWeight: '800', color: C.ink, marginVertical: 10 }}>{task.text}</Text>
            : <Text style={[s.mute, { marginVertical: 10 }]}>{t('fo.empty')}</Text>}
          {task ? <Btn primary title={t('fo.done')} onPress={finish} /> : null}
          <View style={{ height: 10, borderRadius: 10, backgroundColor: C.soft, marginTop: 16, overflow: 'hidden' }}>
            <View style={{ width: pct + '%', height: 10, backgroundColor: C.star }} />
          </View>
          <Text style={{ fontSize: 40, fontWeight: '800', color: C.ink, marginVertical: 6 }}>{formatMs(timer.leftMs)}</Text>
          <View style={[s.row, { flexWrap: 'wrap' }]}>
            {[5, 15, 25].map((n) => <Chip key={n} title={n + ' min'} on={timer.minutes === n} onPress={() => setTimer(startTimer(n))} />)}
            <Chip title={timer.running ? t('fo.pause') : t('fo.go')} on={false} onPress={() => setTimer((cur) => (cur.running ? pauseTimer(cur) : resumeTimer(cur)))} />
          </View>
        </Card>

        <Card title={t('fo.dump')}>
          <TextInput value={dump} onChangeText={setDump} placeholder={t('fo.dumpPh')} placeholderTextColor={C.mute} style={s.input} />
          <View style={[s.row, { flexWrap: 'wrap', marginTop: 10 }]}>
            <Chip title={t('fo.now')} on={false} onPress={() => saveDump('now')} />
            <Chip title={t('fo.today')} on={false} onPress={() => saveDump('today')} />
            <Chip title={t('fo.later')} on={false} onPress={() => saveDump('later')} />
          </View>
        </Card>

        <Card title={t('fo.launch')}>
          {kids.length ? <View style={[s.row, { flexWrap: 'wrap' }]}>{kids.map((k) => <Chip key={k.id} title={k.name} on={kid === k.id} onPress={() => setKid(k.id)} />)}</View> : null}
          <View style={[s.row, { flexWrap: 'wrap' }]}>
            <Chip title={t('fo.morn')} on={kind === 'morning'} onPress={() => setKind('morning')} />
            <Chip title={t('fo.eve')} on={kind === 'evening'} onPress={() => setKind('evening')} />
          </View>
          <View style={[s.row, { marginVertical: 10 }]}>
            {ROUTINES[kind].map((st) => <View key={st.id} style={{ width: 14, height: 22, borderRadius: 8, marginRight: 6, backgroundColor: steps[st.id] ? C.star : C.soft }} />)}
            <Text style={s.mute}>{prog.done}/{prog.total}</Text>
          </View>
          {ROUTINES[kind].map((st) => (
            <Pressable key={st.id} onPress={() => tapStep(st.id)} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 12, borderRadius: 16, marginTop: 8, backgroundColor: steps[st.id] ? C.pri : C.soft }}>
              <Ionicons name={st.icon} size={22} color={steps[st.id] ? C.onPri : C.ink} />
              <Text style={{ marginLeft: 10, fontWeight: '700', color: steps[st.id] ? C.onPri : C.ink }}>{t('fo.' + st.id)}</Text>
            </Pressable>
          ))}
          {prog.complete ? <Text style={{ marginTop: 12, fontWeight: '800', color: C.star }}>{t('fo.launchOk')}</Text> : null}
        </Card>
      </ScrollView>
      <Celebrate show={!!cheer} text={cheer} />
    </SafeAreaView>
  );
}
