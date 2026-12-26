// Rot: laster skrift, kobler til familien, og viser enten oppstart (lag/bli med) eller appen
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, AppState, Text, View } from 'react-native';
import { Stack, router, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import * as Notifications from 'expo-notifications';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FamilyProvider, useFamily } from '../lib/family';
import { listenLampWidget, syncLampWidget } from '../lib/lampWidget';
import '../lib/location'; // bakgrunnsoppgave for posisjonsdeling må registreres ved oppstart
import { C, s, NIGHT, refreshNight } from '../lib/theme';
import { useTheater } from '../lib/theater';
import { Btn } from '../components/ui';
import Onboarding from '../components/Onboarding';
import CallBanner from '../components/CallBanner';

SplashScreen.preventAutoHideAsync().catch(() => {});

function Gate() {
  const { ready, family, error, t, act, configured, lamp } = useFamily();

  useEffect(() => { if (lamp) syncLampWidget(lamp, t); }, [lamp, t]);
  useEffect(() => {
    const sub = listenLampWidget(
      () => { if (lamp) act.setLamp({ is_on: !lamp.is_on }); },
      () => act.setLamp({ is_on: true, mode: 'night' }),
    );
    return () => { if (sub && sub.remove) sub.remove(); };
  }, [lamp, act]);

  // Trykk på et varsel åpner riktig sted
  useEffect(() => {
    const sub = Notifications.addNotificationResponseReceivedListener((r) => {
      const d = r.notification.request.content.data || {};
      if (d.type === 'message') router.navigate('/chat');
      if (d.type === 'alert') router.navigate('/camera');
      if (d.type === 'sleep') router.navigate('/sleep');
      if (d.type === 'challenge') router.navigate('/challenge');
      if (d.type === 'lamp') router.navigate('/lamp');
      if (d.type === 'call') router.navigate('/call');
    });
    return () => sub.remove();
  }, []);

  useEffect(() => { if (ready) SplashScreen.hideAsync().catch(() => {}); }, [ready]);

  if (!ready) return <View style={[s.screen, { alignItems: 'center', justifyContent: 'center' }]}><ActivityIndicator color={C.pri} size="large" /></View>;
  if (!configured) return <View style={[s.screen, { alignItems: 'center', justifyContent: 'center', padding: 24 }]}><Text style={s.h2}>{t('ob.notConfigured')}</Text></View>;
  if (error && !family) {
    return (
      <View style={[s.screen, { alignItems: 'center', justifyContent: 'center', padding: 24 }]}>
        <Text style={[s.h2, { textAlign: 'center' }]}>{t('err.offline')}</Text>
        <Text style={[s.mute, { textAlign: 'center', marginBottom: 16 }]}>{error}</Text>
        <Btn primary title="↻" onPress={act.reload} />
      </View>
    );
  }
  if (!family) return <Onboarding />;
  return (
    <View style={{ flex: 1 }}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="settings" options={{ presentation: 'modal' }} />
      </Stack>
      <CallBanner />
    </View>
  );
}

function Bar() {
  const path = usePathname();
  const theater = useTheater();
  const darkVideo = theater || path === '/games';
  // Lys dag: mørke ikoner. Kveld/natt og mørk video/spill: lyse ikoner.
  return <StatusBar style={NIGHT || darkVideo ? 'light' : 'dark'} />;
}

export default function Root() {
  const [, setTick] = useState(0);
  useEffect(() => {
    const sync = () => { refreshNight(); setTick((n) => n + 1); };
    const sub = AppState.addEventListener('change', (state) => { if (state === 'active') sync(); });
    const id = setInterval(sync, 60000);
    return () => { sub.remove(); clearInterval(id); };
  }, []);
  return (
    <SafeAreaProvider>
      <FamilyProvider>
        <Bar />
        <Gate />
      </FamilyProvider>
    </SafeAreaProvider>
  );
}
