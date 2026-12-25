import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useFamily } from '../../lib/family';
import { C } from '../../lib/theme';

const ICON = { index: 'home', chat: 'chatbubble-ellipses', camera: 'videocam', map: 'map', lists: 'checkbox', calendar: 'calendar', stars: 'star', tonight: 'tv', lamp: 'bulb', sky: 'telescope', album: 'images' };

export default function TabsLayout() {
  const { t, messages, me } = useFamily();
  const unread = 0; // (kan utvides: uleste meldinger)
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarActiveTintColor: C.ink,
      tabBarInactiveTintColor: C.mute,
      tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
      tabBarStyle: { backgroundColor: C.bg, borderTopColor: C.line },
      tabBarIcon: ({ color, size, focused }) => <Ionicons name={ICON[route.name] + (focused ? '' : '-outline')} size={size + 2} color={color} />,
    })}>
      <Tabs.Screen name="index" options={{ title: t('tab.home') }} />
      <Tabs.Screen name="chat" options={{ title: t('tab.chat'), tabBarBadge: unread || undefined }} />
      <Tabs.Screen name="camera" options={{ title: t('tab.cam') }} />
      <Tabs.Screen name="map" options={{ title: t('tab.map') }} />
      <Tabs.Screen name="lists" options={{ title: t('tab.lists') }} />
      {/* Kalender og stjerner åpnes fra Hjem (for å holde fanelinja enkel) */}
      <Tabs.Screen name="calendar" options={{ title: t('tab.cal'), href: null }} />
      <Tabs.Screen name="stars" options={{ title: t('tab.stars'), href: null }} />
      <Tabs.Screen name="tonight" options={{ title: t('tv.tonight'), href: null }} />
      <Tabs.Screen name="lamp" options={{ title: t('lamp.title'), href: null }} />
      <Tabs.Screen name="sleep" options={{ title: t('sleep.sleepRep'), href: null }} />
      <Tabs.Screen name="sky" options={{ title: t('sky.tab'), href: null }} />
      <Tabs.Screen name="album" options={{ title: t('al.title'), href: null }} />
    </Tabs>
  );
}
