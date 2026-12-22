// Rot: laster skrift, kobler til familien, og viser enten oppstart (lag/bli med) eller appen
import React, { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import * as Notifications from 'expo-notifications';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, BricolageGrotesque_700Bold, BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque';
import { FamilyProvider, useFamily } from '../lib/family';
import '../lib/location'; // bakgrunnsoppgave for posisjonsdeling må registreres ved oppstart
import { C, s } from '../lib/theme';
import { Btn } from '../components/ui';
import Onboarding from '../components/Onboarding';

SplashScreen.preventAutoHideAsync().catch(() => {});

function Gate() {
  const { ready, family, error, t, act, configured } = useFamily();

  // Trykk på et varsel åpner riktig sted
  useEffect(() => {
    const sub = Notifications.addNotificationResponseReceivedListener((r) => {
      const d = r.notification.request.content.data || {};
      if (d.type === 'message') router.navigate('/chat');
      if (d.type === 'alert') router.navigate('/camera');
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
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.bg } }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="settings" options={{ presentation: 'modal' }} />
    </Stack>
  );
}

export default function Root() {
  const [loaded] = useFonts({ BricolageGrotesque_700Bold, BricolageGrotesque_800ExtraBold });
  if (!loaded) return null;
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <FamilyProvider>
        <Gate />
      </FamilyProvider>
    </SafeAreaProvider>
  );
}
