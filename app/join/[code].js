// familie://join/KODE: uten familie sendes koden inn i oppstarten. Har de alt familie, blir de værende.
import React from 'react';
import { Text, View } from 'react-native';
import { Redirect, useLocalSearchParams, router } from 'expo-router';
import { useFamily } from '../../lib/family';
import { s } from '../../lib/theme';
import { Btn } from '../../components/ui';

export default function JoinRedirect() {
  const { family, t, ready } = useFamily();
  const { code } = useLocalSearchParams();
  if (!ready) return <View style={[s.screen, { alignItems: 'center', justifyContent: 'center' }]}><Text style={s.mute}>…</Text></View>;
  if (!family) return <Redirect href={{ pathname: '/', params: { kode: String(code || '').toUpperCase() } }} />;
  return (
    <View style={[s.screen, { alignItems: 'center', justifyContent: 'center', padding: 24 }]}>
      <Text style={[s.h2, { textAlign: 'center' }]}>{t('ob.joinedOther')}</Text>
      <Btn primary title={t('tab.home')} onPress={() => router.replace('/')} />
    </View>
  );
}
