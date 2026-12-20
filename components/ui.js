// Små felles byggeklosser for skjermene
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { C, s } from '../lib/theme';

export function Avatar({ m, size = 44, dot }) {
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: (m && m.color) || '#eee', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: size * 0.58 }}>{(m && m.avatar) || '🙂'}</Text>
      {dot ? <View style={{ position: 'absolute', right: 0, bottom: 0, width: size * 0.28, height: size * 0.28, borderRadius: size, backgroundColor: C.ok, borderWidth: 2, borderColor: '#fff' }} /> : null}
    </View>
  );
}

export function Btn({ title, onPress, primary, color, style, disabled, small }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button"
      style={({ pressed }) => [s.btn, primary && s.btnPri, color && { backgroundColor: color, borderColor: color }, small && { minHeight: 38, paddingVertical: 7, paddingHorizontal: 12 },
        { opacity: disabled ? 0.5 : pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }, style]}>
      <Text style={[s.btnTxt, (primary || color) && s.btnTxtPri, small && { fontSize: 15 }]}>{title}</Text>
    </Pressable>
  );
}

export function Chip({ title, on, onPress }) {
  return (
    <Pressable onPress={onPress} style={[s.chip, on && s.chipOn]} accessibilityRole="button" accessibilityState={{ selected: !!on }}>
      <Text style={[s.chipTxt, on && { color: '#fff' }]}>{title}</Text>
    </Pressable>
  );
}

export function Card({ title, children, style }) {
  return (
    <View style={[s.card, style]}>
      {title ? <Text style={s.h2}>{title}</Text> : null}
      {children}
    </View>
  );
}

export function Empty({ emoji, text }) {
  return (
    <View style={{ alignItems: 'center', paddingVertical: 26 }}>
      <Text style={{ fontSize: 44 }}>{emoji}</Text>
      <Text style={[s.mute, { marginTop: 6, textAlign: 'center' }]}>{text}</Text>
    </View>
  );
}

export function Jar({ n, goal, height = 18 }) {
  const pct = Math.max(0, Math.min(100, (n / Math.max(1, goal)) * 100));
  return (
    <View style={{ height, backgroundColor: '#f3e7da', borderRadius: height, overflow: 'hidden' }}>
      <View style={{ width: pct + '%', height: '100%', backgroundColor: C.star, borderRadius: height }} />
    </View>
  );
}
