// expo-haptics og react-native-safe-area-context (MIT).
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { C, s } from '../lib/theme';
import { Celebrate } from './ui';

// Fanelinja tar bunnen. Ved rotasjon flytter iOS utsparingen til siden.
export function TaskScreen({ children, message }) {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1, backgroundColor: C.bg }}>
      <ScrollView contentContainerStyle={[s.pad, { paddingTop: 8, maxWidth: 720, width: '100%', alignSelf: 'center' }]}
        contentInsetAdjustmentBehavior="never" automaticallyAdjustKeyboardInsets
        keyboardDismissMode="interactive" keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
      <Celebrate show={!!message} text={message} />
    </SafeAreaView>
  );
}

export function useFeedback() {
  const [message, setMessage] = useState('');
  const timeout = useRef(null);
  useEffect(() => () => clearTimeout(timeout.current), []);
  function notify(text, success = false) {
    if (success) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    clearTimeout(timeout.current);
    setMessage(text);
    timeout.current = setTimeout(() => setMessage(''), 1800);
  }
  return [message, notify];
}
