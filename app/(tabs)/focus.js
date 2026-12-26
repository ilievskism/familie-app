// Fokus: én oppgave, en valgfri økt og barnerutiner. expo-haptics (MIT).
import React, { useEffect, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFamily } from '../../lib/family';
import { C, s } from '../../lib/theme';
import { Card, Chip } from '../../components/ui';
import BackLink from '../../components/BackLink';
import FocusTimer from '../../components/FocusTimer';
import { TaskScreen, useFeedback } from '../../components/TaskScreen';
import { DUMP_BUCKETS, ROUTINES, dumpItem, pickFocusTask, routineKey, routineProgress, toggleStep } from '../../lib/focus';

export default function Focus() {
  const { t, items, members, me, act } = useFamily();
  const [message, notify] = useFeedback();
  const [dump, setDump] = useState('');
  const [saving, setSaving] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const task = pickFocusTask(items);

  const saveDump = async (bucket) => {
    const row = dumpItem(dump, bucket, t);
    if (!row || saving) return;
    setSaving(true);
    try {
      const { error } = await act.addItem(row.list, row.text, me?.role === 'kid' ? me.id : null, 0);
      if (error) throw error;
      setDump('');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft).catch(() => {});
      notify(t('fo.dumped'));
    } catch {
      notify(t('lists.failed'));
    } finally {
      setSaving(false);
    }
  };

  const finish = async () => {
    if (!task || finishing) return;
    setFinishing(true);
    try {
      await act.toggleItem(task);
      if (task.kid_id) act.giveStar(task.kid_id, 1, t('fo.star')).catch(() => {});
      notify(t('fo.cheer'), true);
    } catch {
      notify(t('lists.failed'));
    } finally {
      setFinishing(false);
    }
  };

  return (
    <TaskScreen message={message}>
      <View style={[s.row, { justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: 8 }]}>
        <BackLink />
        <Text accessibilityRole="header" style={[s.h1, { fontSize: 24 }]}>{t('fo.title')}</Text>
      </View>
      <Card>
        <Text style={{ color: C.pri, fontWeight: '700', fontSize: 15 }}>{t('fo.one')}</Text>
        {task ? (
          <Pressable accessibilityRole="button" accessibilityLabel={t('fo.done') + ', ' + task.text}
            onPress={finish} disabled={finishing}
            style={({ pressed }) => [s.row, { minHeight: 54, gap: 10, marginTop: 4, opacity: pressed || finishing ? .6 : 1 }]}>
            <Text style={{ flex: 1, fontSize: 24, fontWeight: '800', letterSpacing: -.4, color: C.ink }}>{task.text}</Text>
            <View style={{ alignItems: 'center', maxWidth: '40%' }}>
              <Ionicons name="checkmark-circle-outline" size={32} color={C.pri} />
              <Text style={{ fontSize: 13, fontWeight: '700', color: C.pri }}>{t('fo.done')}</Text>
            </View>
          </Pressable>
        ) : <Text style={[s.txt, { marginTop: 8 }]}>{t('fo.empty')}</Text>}
        <FocusTimer t={t} onFinish={() => notify(t('fo.timeUp'), true)} />
      </Card>

      <Card title={t('fo.dump')}>
        <TextInput value={dump} onChangeText={setDump} editable={!saving} maxLength={200}
          placeholder={t('fo.dumpPh')} placeholderTextColor={C.mute} style={s.input}
          onSubmitEditing={() => saveDump('today')} returnKeyType="done" />
        <View style={[s.row, { marginTop: 8, gap: 6 }]}>
          {DUMP_BUCKETS.map(({ id }) => (
            <Pressable key={id} onPress={() => saveDump(id)} accessibilityRole="button" disabled={!dump.trim() || saving}
              style={{ flex: 1, minHeight: 44, borderRadius: 14, justifyContent: 'center', backgroundColor: C.soft }}>
              <Text style={{ textAlign: 'center', fontWeight: '700', color: dump.trim() ? C.pri : C.mute }}>{t('fo.' + id)}</Text>
            </Pressable>
          ))}
        </View>
      </Card>
      <Routines t={t} kids={members.filter(m => m.role === 'kid')} notify={notify} />
    </TaskScreen>
  );
}

function Routines({ t, kids, notify }) {
  const [expanded, setExpanded] = useState(false);
  const [kind, setKind] = useState(() => new Date().getHours() < 15 ? 'morning' : 'evening');
  const [kid, setKid] = useState(kids[0]?.id || '');
  // Barna kan komme inn etter første tegning. Velg det første barnet da.
  useEffect(() => {
    if (!kid && kids[0]) setKid(kids[0].id);
  }, [kid, kids]);
  const [loaded, setLoaded] = useState(null);
  const now = new Date();
  const day = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, '0'), String(now.getDate()).padStart(2, '0')].join('-');
  const key = routineKey(kind, kid, day);
  const steps = loaded?.key === key ? loaded.steps : null;
  const prog = routineProgress(kind, steps);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(key).then(value => {
      if (active) setLoaded({ key, steps: JSON.parse(value) || {} });
    }).catch(() => { if (active) setLoaded({ key, steps: {} }); });
    return () => { active = false; };
  }, [key]);

  const tapStep = (id) => {
    const next = toggleStep(steps, id);
    setLoaded({ key, steps: next });
    AsyncStorage.setItem(key, JSON.stringify(next)).catch(() => notify(t('lists.failed')));
    if (routineProgress(kind, next).complete) notify(t('fo.launchOk'), true);
    else Haptics.selectionAsync().catch(() => {});
  };

  return (
    <Card style={{ paddingVertical: 8 }}>
      <Pressable onPress={() => setExpanded(!expanded)} accessibilityRole="button" accessibilityState={{ expanded }}
        style={[s.row, { minHeight: 48, gap: 8 }]}>
        <Ionicons name={kind === 'morning' ? 'sunny-outline' : 'moon-outline'} size={21} color={C.pri} />
        <Text style={[s.txt, { flex: 1, fontWeight: '700' }]}>{t('fo.routine')}</Text>
        <Text style={s.mute}>{prog.done}/{prog.total}</Text>
        <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} color={C.mute} size={18} />
      </Pressable>
      {expanded && <View style={{ paddingVertical: 6 }}>
        <View style={[s.row, { flexWrap: 'wrap' }]}>
          {kids.map(k => <Chip key={k.id} title={k.name} on={kid === k.id} onPress={() => setKid(k.id)} />)}
        </View>
        <View style={[s.row, { flexWrap: 'wrap' }]}>
          <Chip title={t('fo.morn')} on={kind === 'morning'} onPress={() => setKind('morning')} />
          <Chip title={t('fo.eve')} on={kind === 'evening'} onPress={() => setKind('evening')} />
        </View>
        {ROUTINES[kind].map(st => (
          <Pressable key={st.id} accessibilityRole="checkbox" accessibilityState={{ checked: !!steps?.[st.id] }}
            disabled={!steps} onPress={() => tapStep(st.id)}
            style={[s.row, { gap: 10, minHeight: 48, borderTopWidth: 1, borderColor: C.line }]}>
            <Ionicons name={st.icon} size={21} color={C.mute} />
            <Text style={[s.txt, { flex: 1, color: steps?.[st.id] ? C.mute : C.ink }]}>{t('fo.' + st.id)}</Text>
            <Ionicons name={steps?.[st.id] ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={steps?.[st.id] ? C.pri : C.mute} />
          </Pressable>
        ))}
        {prog.complete && <Text style={{ fontWeight: '700', color: C.pri }}>{t('fo.launchOk')}</Text>}
      </View>}
    </Card>
  );
}
