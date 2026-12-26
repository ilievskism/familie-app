// Små felles byggeklosser for skjermene
import React, { useEffect, useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { C, s } from '../lib/theme';
import { supabase } from '../lib/supabase';

// Profilbilder ligger i familiens private lager og trenger en midlertidig lenke
const faces = {};
function useFace(path) {
  const [url, setUrl] = useState(path ? faces[path] || null : null);
  useEffect(() => {
    if (!path) { setUrl(null); return; }
    if (faces[path]) { setUrl(faces[path]); return; }
    let on = true;
    supabase.storage.from('chat').createSignedUrl(path, 86400).then(({ data }) => { if (data && data.signedUrl) { faces[path] = data.signedUrl; if (on) setUrl(data.signedUrl); } }).catch(() => {});
    return () => { on = false; };
  }, [path]);
  return url;
}

export function Avatar({ m, size = 44, dot }) {
  const url = useFace(m && m.photo);
  return (
    <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: (m && m.color) || '#eee', alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: size * 0.58 }}>{(m && m.avatar) || '🙂'}</Text>
      {url ? <Image source={{ uri: url }} style={{ position: 'absolute', width: size, height: size, borderRadius: size / 2 }} /> : null}
      {dot ? <View style={{ position: 'absolute', right: 0, bottom: 0, width: size * 0.28, height: size * 0.28, borderRadius: size, backgroundColor: C.ok, borderWidth: 2, borderColor: C.bg }} /> : null}
    </View>
  );
}

export function Btn({ title, onPress, primary, color, style, disabled, small }) {
  return (
    <Pressable onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}); if (onPress) onPress(); }} disabled={disabled} accessibilityRole="button"
      style={({ pressed }) => [s.btn, primary && s.btnPri, color && { backgroundColor: color, borderColor: color }, small && { minHeight: 38, paddingVertical: 7, paddingHorizontal: 12 },
        { opacity: disabled ? 0.5 : pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }, style]}>
      <Text style={[s.btnTxt, (primary || color) && s.btnTxtPri, small && { fontSize: 15 }]}>{title}</Text>
    </Pressable>
  );
}

export function Chip({ title, on, onPress }) {
  return (
    <Pressable onPress={onPress} style={[s.chip, on && s.chipOn]} accessibilityRole="button" accessibilityState={{ selected: !!on }}>
      <Text style={[s.chipTxt, on && { color: C.bg }]}>{title}</Text>
    </Pressable>
  );
}

export function initials(name) {
  const s = String(name || '').trim();
  if (!s) return '?';
  const parts = s.split(/[\s/]+/).filter(Boolean);
  const a = (parts[0] || '?').charAt(0);
  const b = parts.length > 1 ? parts[1].charAt(0) : '';
  return (a + b).toUpperCase();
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
    <View style={{ alignItems: 'center', paddingVertical: 22 }}>
      <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: C.soft, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ fontSize: 36 }}>{emoji}</Text>
      </View>
      <Text style={[s.mute, { marginTop: 10, textAlign: 'center', paddingHorizontal: 12 }]}>{text}</Text>
    </View>
  );
}

export function Celebrate({ show, text }) {
  if (!show) return null;
  return (
    <View pointerEvents="none" style={{ position: 'absolute', left: 16, right: 16, bottom: 18, backgroundColor: C.ink, borderRadius: 16, paddingVertical: 12, paddingHorizontal: 16, alignItems: 'center' }}>
      <Text style={{ color: C.bg, fontWeight: '700', fontSize: 16 }}>{text}</Text>
    </View>
  );
}

export function Jar({ n, goal, height = 18 }) {
  const pct = Math.max(0, Math.min(100, (n / Math.max(1, goal)) * 100));
  return (
    <View style={{ height, backgroundColor: C.soft, borderRadius: height, overflow: 'hidden' }}>
      <View style={{ width: pct + '%', height: '100%', backgroundColor: C.star, borderRadius: height }} />
    </View>
  );
}
