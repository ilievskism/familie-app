// Se hjemme: kamera, søvnmonitor og hundevakt. Lastes på nytt når fanen åpnes, og kobles fra når man går ut.
import React, { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import WebScreen from '../../components/WebScreen';

export default function Camera() {
  const [focused, setFocused] = useState(false);
  useFocusEffect(useCallback(() => { setFocused(true); return () => setFocused(false); }, []));
  return <WebScreen mode="cam" active={focused} />;
}
