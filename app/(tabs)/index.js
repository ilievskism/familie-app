// Hjem: hilsen, ring noen, i dag og i morgen, stjerner og invitasjon
import React from 'react';
import { Linking, Platform, Pressable, ScrollView, Share, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { WEB_URL } from '../../lib/config';
import { useFamily } from '../../lib/family';
import { dateLong } from '../../lib/i18n';
import { C, s } from '../../lib/theme';
import { Avatar, Btn, Card, Jar } from '../../components/ui';

const ymd = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');

export default function Home() {
  const { t, lang, family, me, members, events, star_goals, starsFor, memberById } = useFamily();
  const { width } = useWindowDimensions();
  const h = new Date().getHours();
  const greet = h < 10 ? t('home.morning') : h < 18 ? t('home.day') : t('home.evening');
  const callable = members.filter((m) => m.id !== (me && me.id) && m.role !== 'kid');
  const kids = members.filter((m) => m.role === 'kid');
  const t0 = ymd(new Date()), t1 = ymd(new Date(Date.now() + 864e5));
  const soon = events.filter((e) => e.day === t0 || e.day === t1);
  const cols = width > 700 ? 4 : 2;

  const call = (m) => {
    if (m.facetime) {
      const ft = String(m.facetime).replace(/[\s()-]/g, '');
      Linking.openURL(Platform.OS === 'ios' ? 'facetime://' + ft : 'tel:' + ft).catch(() => {});
    } else router.push('/settings');
  };
  const invite = () => Share.share({ message: t('home.inviteTxt') + '\n\n' + t('set.code') + ': ' + family.invite_code + '\n' + WEB_URL + '?kode=' + family.invite_code });

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 1100, width: '100%', alignSelf: 'center' }]}>
        <View style={[s.row, { marginBottom: 14 }]}>
          <View style={{ flex: 1 }}>
            <Text style={s.mute}>{family.name}</Text>
            <Text style={s.h1}>{greet}{me ? ', ' + me.name : ''}</Text>
            <Text style={s.mute}>{dateLong(new Date(), lang)}</Text>
          </View>
          <Pressable onPress={() => router.push('/settings')} accessibilityLabel={t('set.title')} hitSlop={10}
            style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ fontSize: 22 }}>⚙︎</Text>
          </Pressable>
        </View>

        <Text style={s.h2}>{t('home.call')}</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -6, marginBottom: 8 }}>
          {callable.map((m) => (
            <View key={m.id} style={{ width: (100 / cols) + '%', padding: 6 }}>
              <Pressable onPress={() => call(m)} style={({ pressed }) => [{ backgroundColor: m.color || '#ffe3d8', borderRadius: 26, paddingVertical: 18, alignItems: 'center',
                transform: [{ scale: pressed ? 0.97 : 1 }] }]} accessibilityRole="button" accessibilityLabel={t('home.facetime') + ' ' + m.name}>
                <View style={{ backgroundColor: '#fff', borderRadius: 60, padding: 4 }}><Avatar m={{ ...m, color: '#fff' }} size={74} /></View>
                <Text style={{ fontFamily: 'Fredoka_600SemiBold', fontSize: 21, color: C.plum, marginTop: 8 }}>{m.name}</Text>
                <View style={{ marginTop: 8, backgroundColor: m.facetime ? C.ok : 'rgba(0,0,0,.12)', borderRadius: 18, paddingHorizontal: 14, paddingVertical: 5 }}>
                  <Text style={{ color: m.facetime ? '#fff' : C.ink, fontWeight: '700', fontSize: 13 }}>{m.facetime ? '📞 ' + t('home.facetime') : t('home.noFt')}</Text>
                </View>
              </Pressable>
            </View>
          ))}
        </View>

        <View style={{ flexDirection: width > 700 ? 'row' : 'column' }}>
          <View style={{ flex: 1, marginRight: width > 700 ? 14 : 0 }}>
            <Card title={t('home.today')}>
              {soon.length ? soon.map((e) => {
                const who = memberById(e.who_id);
                return (
                  <View key={e.id} style={[s.row, { paddingVertical: 8, borderTopWidth: 1, borderTopColor: C.line }]}>
                    <Text style={{ width: 62, fontWeight: '700' }}>{e.at_time ? String(e.at_time).slice(0, 5) : '–'}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={s.mute}>{e.day === t0 ? t('cal.today') : t('cal.tomorrow')}</Text>
                      <Text style={s.txt}>{e.title}{who ? '  ' + who.avatar + ' ' + who.name : ''}</Text>
                    </View>
                  </View>
                );
              }) : <Text style={s.mute}>{t('home.nothing')}</Text>}
              <Pressable onPress={() => router.navigate('/calendar')} hitSlop={8} style={{ marginTop: 10 }}>
                <Text style={{ color: C.pri, fontWeight: '700', fontSize: 16 }}>{t('home.seeCal')}</Text>
              </Pressable>
            </Card>
          </View>
          {kids.length > 0 && (
            <View style={{ flex: 1 }}>
              <Card title={'⭐ ' + t('tab.stars')}>
                {kids.map((k) => {
                  const g = star_goals.find((x) => x.kid_id === k.id) || { goal: 20 };
                  const n = starsFor(k.id);
                  return (
                    <Pressable key={k.id} onPress={() => router.navigate('/stars')} style={[s.row, { marginBottom: 12 }]}>
                      <Avatar m={k} size={48} />
                      <View style={{ flex: 1, marginLeft: 10 }}>
                        <Text style={[s.txt, { fontWeight: '700' }]}>{k.name} · ⭐ {n} / {g.goal}</Text>
                        <View style={{ marginTop: 6 }}><Jar n={n} goal={g.goal} height={12} /></View>
                      </View>
                    </Pressable>
                  );
                })}
              </Card>
            </View>
          )}
        </View>

        <Card title={'💌 ' + t('home.invite')}>
          <Text style={[s.mute, { marginBottom: 10 }]}>{t('home.inviteTxt')}</Text>
          <View style={s.row}>
            <Text style={{ flex: 1, fontSize: 28, letterSpacing: 4, fontWeight: '800', color: C.plum }}>{family.invite_code}</Text>
            <Btn primary title={t('set.share')} onPress={invite} />
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}
