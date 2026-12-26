import React from 'react';
import { Pressable, Text } from 'react-native';
import { router } from 'expo-router';
import { useFamily } from '../lib/family';
import { C, s } from '../lib/theme';

export default function BackLink({ to = '/lists' }) {
  const { t } = useFamily();
  const label = to === '/' ? t('tab.home') : t('tab.lists');
  return (
    <Pressable accessibilityRole="button" onPress={() => router.navigate(to)} style={{ alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center', marginBottom: 4 }}>
      <Text style={[s.btnTxt, { color: C.pri }]}>‹ {label}</Text>
    </Pressable>
  );
}
