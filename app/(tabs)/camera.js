// Se hjemme: kamera, søvnmonitor og hundevakt. Selve videoen kjøres av nettversjonen (samme kode som
// kamera-iPaden bruker), inne i appen. Appen gir den innloggingen, så den kobler seg rett til familien.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { useFocusEffect } from 'expo-router';
import { useFamily } from '../../lib/family';
import { supabase } from '../../lib/supabase';
import { WEB_URL } from '../../lib/config';
import { C, s } from '../../lib/theme';

export default function Camera() {
  const { family, lang } = useFamily();
  const [src, setSrc] = useState(null);
  const web = useRef(null);
  const [focused, setFocused] = useState(false);
  useFocusEffect(useCallback(() => { setFocused(true); return () => setFocused(false); }, []));

  const token = useCallback(async () => {
    const { data } = await supabase.auth.getSession();
    return data.session ? data.session.access_token : null;
  }, []);

  // Laster siden på nytt hver gang fanen åpnes (frisk innlogging, og kameraet slås av når man går ut)
  useEffect(() => {
    if (!focused || !family) { setSrc(null); return; }
    token().then((at) => {
      if (at) setSrc(WEB_URL + '?v=' + Date.now() + '#embed=cam&at=' + encodeURIComponent(at) + '&fid=' + family.id + '&lang=' + lang);
    });
  }, [focused, family, lang, token]);

  const onMessage = async (e) => {
    if (e.nativeEvent.data === 'token') {
      await supabase.auth.refreshSession().catch(() => {});
      const at = await token();
      if (at && web.current) web.current.injectJavaScript('window.__setToken(' + JSON.stringify(at) + ');true;');
    }
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      {src ? (
        <WebView
          ref={web}
          source={{ uri: src }}
          onMessage={onMessage}
          originWhitelist={['https://*']}
          allowsInlineMediaPlayback
          mediaPlaybackRequiresUserAction={false}
          mediaCapturePermissionGrantType="grant"
          allowsBackForwardNavigationGestures={false}
          javaScriptEnabled
          domStorageEnabled
          style={{ flex: 1, backgroundColor: C.bg }}
          startInLoadingState
          renderLoading={() => <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: C.bg }}><ActivityIndicator color={C.pri} /></View>}
        />
      ) : <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={C.pri} /></View>}
    </SafeAreaView>
  );
}
