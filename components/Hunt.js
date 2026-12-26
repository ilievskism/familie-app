// Stjernejakten på iPhone: 16 kort, vending med haptikk, merker for planetene og hele himmelen.
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Modal, Pressable, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { OBJECTS, objectFact, objectName } from '../lib/sky';
import { huntCount, huntFind, huntObj, huntPlanets, skyKey } from '../lib/hunt';
import { C } from '../lib/theme';

const SKY_BG = '#0d1020';
const GOLD = '#ffd98a';

function FlipTile({ found, emoji, name, fresh, onPress }) {
  const spin = useRef(new Animated.Value(found && !fresh ? 1 : 0)).current;
  useEffect(() => {
    if (!fresh) return;
    spin.setValue(0);
    Animated.timing(spin, { toValue: 1, duration: 900, useNativeDriver: true }).start();
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  }, [fresh, spin]);
  const rot = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });
  const glow = found ? GOLD : 'rgba(150,175,255,0.22)';
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={{ width: '25%', padding: 4 }}>
      <Animated.View style={{
        height: 62, borderRadius: 14, alignItems: 'center', justifyContent: 'center',
        backgroundColor: found ? '#1a2144' : 'rgba(130,160,255,0.12)',
        borderWidth: 1, borderColor: glow,
        transform: [{ rotateY: rot }],
        shadowColor: GOLD, shadowOpacity: found ? 0.45 : 0, shadowRadius: 8,
      }}>
        <Text style={{ fontSize: 26, color: found ? '#fff' : '#5c6796' }}>{found ? emoji : '?'}</Text>
      </Animated.View>
      <Text numberOfLines={2} style={{ marginTop: 4, fontSize: 11, lineHeight: 13, textAlign: 'center', color: found ? '#dfe4ff' : '#7680ad' }}>{name}</Text>
    </Pressable>
  );
}

export default function Hunt({ t, lang, finds, members, scan, onHunt, huntNew }) {
  const [open, setOpen] = useState(null);
  const done = huntCount(finds);
  const tot = OBJECTS.length;
  const pl = huntPlanets(finds);
  const pct = Math.max(0, Math.min(100, Math.round(done / tot * 100)));
  const sheet = open ? huntObj(open) : null;
  const found = sheet ? huntFind(finds, open) : null;
  const who = found && members ? members.find((m) => m.id === found.found_by) : null;
  const row = sheet && scan && scan.list ? scan.list.find((r) => r.o === sheet || skyKey(r.o) === open) : null;
  const up = !!(row && row.from && scan && scan.dark);

  return (
    <View style={{ backgroundColor: SKY_BG, borderRadius: 22, padding: 16, marginBottom: 14 }}>
      <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700' }}>🏅 {t('hu.title')}</Text>
      <Text style={{ color: '#a7b0d8', marginTop: 2 }}>{done} {t('hu.of')} {tot} {t('hu.found')}</Text>
      <View style={{ height: 10, borderRadius: 8, backgroundColor: 'rgba(130,160,255,0.16)', marginTop: 8, overflow: 'hidden' }}>
        <View style={{ width: pct + '%', height: 10, backgroundColor: GOLD }} />
      </View>
      {done
        ? <Text style={{ color: '#a7b0d8', fontSize: 13, marginTop: 8 }}>{t('hu.hint')}</Text>
        : <View style={{ marginTop: 8 }}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>{t('hu.firstT')}</Text>
            <Text style={{ color: '#a7b0d8', marginTop: 2 }}>{t('hu.firstS')}</Text>
          </View>}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4, marginTop: 8 }}>
        {OBJECTS.map((o) => {
          const key = skyKey(o);
          const f = huntFind(finds, key);
          return (
            <FlipTile key={key} found={!!f} emoji={o.e} name={objectName(o, lang)} fresh={huntNew === key}
              onPress={() => { Haptics.selectionAsync().catch(() => {}); setOpen(key); }} />
          );
        })}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 }}>
        <Text style={{ marginRight: 8, marginBottom: 6, paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, overflow: 'hidden',
          backgroundColor: pl.n >= pl.tot ? 'rgba(255,217,138,0.16)' : 'rgba(130,160,255,0.12)',
          color: pl.n >= pl.tot ? GOLD : '#7680ad', fontWeight: '600' }}>🪐 {t('hu.planets')} {pl.n}/{pl.tot}</Text>
        <Text style={{ marginBottom: 6, paddingVertical: 7, paddingHorizontal: 12, borderRadius: 999, overflow: 'hidden',
          backgroundColor: done >= tot ? 'rgba(255,217,138,0.16)' : 'rgba(130,160,255,0.12)',
          color: done >= tot ? GOLD : '#7680ad', fontWeight: '600' }}>🌌 {t('hu.allSky')} {done}/{tot}</Text>
      </View>
      {done >= tot ? <Text style={{ color: '#9fe8c0', fontWeight: '700', marginTop: 4 }}>{t('hu.done')}</Text> : null}

      <Modal visible={!!sheet} animationType="slide" transparent onRequestClose={() => setOpen(null)}>
        <Pressable style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'flex-end' }} onPress={() => setOpen(null)}>
          <Pressable style={{ backgroundColor: '#0b0e1c', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 32 }} onPress={() => {}}>
            {sheet ? <>
              <Text style={{ fontSize: 64, textAlign: 'center' }}>{found ? sheet.e : '?'}</Text>
              <Text style={{ color: '#fff', fontSize: 24, textAlign: 'center', fontWeight: '700' }}>{objectName(sheet, lang)}</Text>
              <Text style={{ color: '#a7b0d8', textAlign: 'center', marginTop: 6 }}>
                {found ? '⭐ ' + t('hu.by') + ' ' + (who ? who.name : t('hu.someone')) + ' · ' + found.found_on : t('hu.locked')}
              </Text>
              <Text style={{ color: GOLD, textAlign: 'center', marginTop: 10, fontSize: 16 }}>
                {up && row.top
                  ? t('hu.tonight') + ' ' + Math.round(row.top.alt) + '°'
                  : t('hu.low')}
              </Text>
              <Text style={{ color: '#c3cbf0', marginTop: 12, lineHeight: 22 }}>{objectFact(sheet, lang)}</Text>
              {up ? (
                <Pressable onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {}); onHunt(open); setOpen(null); }}
                  style={{ marginTop: 16, backgroundColor: GOLD, borderRadius: 14, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ color: '#2a1c05', fontWeight: '700', fontSize: 17 }}>{t('hu.hunt')}</Text>
                </Pressable>
              ) : null}
              <Pressable onPress={() => setOpen(null)} style={{ marginTop: 10, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ color: C.mute }}>{t('set.close')}</Text>
              </Pressable>
            </> : null}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}
