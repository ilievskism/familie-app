import React, { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import WebScreen from '../../components/WebScreen';

export default function Dinner() {
  const [focused, setFocused] = useState(false);
  useFocusEffect(useCallback(() => { setFocused(true); return () => setFocused(false); }, []));
  return <WebScreen mode="dinner" active={focused} />;
}
