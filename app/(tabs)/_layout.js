import React, { useEffect, useState } from 'react';
import { Tabs, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFamily } from '../../lib/family';
import { C } from '../../lib/theme';
import { useTheater } from '../../lib/theater';

const ICON = { index: 'home', chat: 'chatbubble-ellipses', camera: 'videocam', map: 'map', lists: 'checkbox', calendar: 'calendar', stars: 'star', tonight: 'tv', lamp: 'bulb', sky: 'telescope', album: 'images', dinner: 'restaurant', challenge: 'camera', tips: 'leaf', focus: 'rocket', call: 'call', games: 'game-controller', sleep: 'mic' };

export default function TabsLayout() {
  const { t, messages, me } = useFamily();
  const path = usePathname();
  const insets = useSafeAreaInsets();
  const theater = useTheater();
  const [lastSeen, setLastSeen] = useState('');
  useEffect(() => { AsyncStorage.getItem('lastSeenChat').then((v) => { if (v) setLastSeen(v); }); }, []);
  useEffect(() => {
    if (path !== '/chat' || !messages.length) return;
    const at = messages[messages.length - 1].created_at;
    setLastSeen(at);
    AsyncStorage.setItem('lastSeenChat', at).catch(() => {});
  }, [path, messages]);
  const last = messages.length ? messages[messages.length - 1] : null;
  const unread = !!(last && me && last.sender_id !== me.id && last.created_at > lastSeen && path !== '/chat');
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: C.pri,
      tabBarInactiveTintColor: C.mute,
      tabBarLabelStyle: { fontSize: 11, fontWeight: '700', letterSpacing: -0.1 },
      tabBarStyle: theater ? { display: 'none' } : { backgroundColor: C.card, borderTopColor: C.line, borderTopWidth: 1, height: 58 + insets.bottom, paddingTop: 6, paddingBottom: Math.max(insets.bottom, 6) },
      tabBarIcon: ({ color, size, focused }) => <Ionicons name={ICON[route.name] + (focused ? '' : '-outline')} size={size + 2} color={color} />,
    })}>
      <Tabs.Screen name="index" options={{ title: t('tab.home') }} />
      <Tabs.Screen name="chat" options={{ title: t('tab.chat'), tabBarBadge: unread ? '' : undefined }} />
      <Tabs.Screen name="camera" options={{ title: t('tab.cam') }} />
      <Tabs.Screen name="map" options={{ title: t('tab.map') }} />
      <Tabs.Screen name="lists" options={{ title: t('tab.lists') }} />
      <Tabs.Screen name="calendar" options={{ title: t('tab.cal'), href: null }} />
      <Tabs.Screen name="stars" options={{ title: t('tab.stars'), href: null }} />
      <Tabs.Screen name="tonight" options={{ title: t('tv.tonight'), href: null }} />
      <Tabs.Screen name="lamp" options={{ title: t('lamp.title'), href: null }} />
      <Tabs.Screen name="sleep" options={{ title: t('sleep.sleepRep'), href: null }} />
      <Tabs.Screen name="sky" options={{ title: t('sky.tab'), href: null }} />
      <Tabs.Screen name="album" options={{ title: t('al.title'), href: null }} />
      <Tabs.Screen name="dinner" options={{ title: t('dn.tab'), href: null }} />
      <Tabs.Screen name="challenge" options={{ title: t('ch.tab'), href: null }} />
      <Tabs.Screen name="tips" options={{ title: t('tp.tab'), href: null }} />
      <Tabs.Screen name="focus" options={{ title: t('fo.title'), href: null }} />
      <Tabs.Screen name="call" options={{ title: t('ca.title'), href: null }} />
      <Tabs.Screen name="games" options={{ title: t('ga.title'), href: null }} />
    </Tabs>
  );
}
