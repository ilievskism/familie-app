// react-native-svg og expo-haptics (MIT).
import React, { useEffect, useState } from 'react';
import { AppState, Pressable, Text, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { C, s } from '../lib/theme';
import { TIMER_MINUTES, formatMs, pauseTimer, resumeTimer, startTimer, tickTimer, timerProgress } from '../lib/focus';

const circumference = Math.PI * 38;
function ready(minutes) {
  return { ...startTimer(minutes), running: false };
}

export default function FocusTimer({ t, onFinish }) {
  const [timer, setTimer] = useState(() => ready(15));
  const { done, running, minutes, leftMs, totalMs } = timer;
  useEffect(() => {
    if (!running) return;
    const tick = () => setTimer(cur => tickTimer(cur));
    const interval = setInterval(tick, 1000);
    const sub = AppState.addEventListener('change', state => { if (state === 'active') tick(); });
    return () => { clearInterval(interval); sub.remove(); };
  }, [running]);
  useEffect(() => {
    if (done) onFinish();
  }, [done]);

  const toggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft).catch(() => {});
    setTimer(cur => cur.running ? pauseTimer(cur) : cur.done ? startTimer(cur.minutes) : resumeTimer(cur));
  };
  const label = running ? 'fo.pause' : done ? 'fo.again' : leftMs < totalMs ? 'fo.go' : 'fo.start';
  return (
    <View style={{ borderTopWidth: 1, borderColor: C.line, paddingTop: 12, marginTop: 14 }}>
      <View style={[s.row, { flexWrap: 'wrap', gap: 10 }]}>
        <View style={[s.row, { gap: 10, flexGrow: 1 }]}>
          <View accessible={false} style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={46} height={46} viewBox="0 0 46 46">
              <Circle cx={23} cy={23} r={19} stroke={C.soft} strokeWidth={4} fill="none" />
              <Circle cx={23} cy={23} r={19} stroke={C.pri} strokeWidth={4} fill="none"
                strokeDasharray={[circumference, circumference]} strokeLinecap="round"
                strokeDashoffset={circumference * (1 - timerProgress(timer))} transform="rotate(-90 23 23)" />
            </Svg>
            <Ionicons name={done ? 'checkmark' : 'timer-outline'} size={21} color={C.pri} style={{ position: 'absolute' }} />
          </View>
          <Text accessibilityRole="timer" style={{ color: C.ink, fontSize: 34, fontWeight: '700', fontVariant: ['tabular-nums'] }}>{formatMs(leftMs)}</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={toggle}
          style={({ pressed }) => [s.btn, s.btnPri, s.row, { gap: 6, opacity: pressed ? .8 : 1 }]}>
          <Ionicons name={running ? 'pause' : 'play'} size={16} color={C.onPri} />
          <Text style={[s.btnTxt, s.btnTxtPri]}>{t(label)}</Text>
        </Pressable>
      </View>
      {!running && <View style={[s.row, { gap: 6, marginTop: 10 }]}>
        {TIMER_MINUTES.map(n => (
          <Pressable key={n} accessibilityRole="button" accessibilityState={{ selected: minutes === n }}
            onPress={() => {
              if (minutes === n) return;
              Haptics.selectionAsync().catch(() => {});
              setTimer(ready(n));
            }}
            style={{ flex: 1, minHeight: 44, borderRadius: 14, justifyContent: 'center', backgroundColor: minutes === n ? C.mine : C.soft }}>
            <Text style={{ fontWeight: '700', textAlign: 'center', color: minutes === n ? C.pri : C.ink }}>{t('fo.minutes', { n })}</Text>
          </Pressable>
        ))}
      </View>}
    </View>
  );
}
