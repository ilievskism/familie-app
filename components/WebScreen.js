// Viser en skjerm fra nettversjonen i fullskjerm inne i appen, med appens egen innlogging.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, AppState, Linking, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import { router } from 'expo-router';
import { useFamily } from '../lib/family';
import { supabase } from '../lib/supabase';
import { WEB_URL } from '../lib/config';
import { C, s, isNight } from '../lib/theme';
import { Btn } from './ui';

const GO = {
  set: '/settings', chat: '/chat', cal: '/calendar', stars: '/stars', lists: '/lists',
  map: '/map', cam: '/camera', home: '/', sky: '/sky', tips: '/tips', chall: '/challenge',
  dinner: '/dinner', album: '/album', lamp: '/lamp', tv: '/tonight', tonight: '/tonight', sleep: '/sleep',
};
const Center = ({ children }) => <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: C.bg, padding: 24 }}>{children}</View>;

export default function WebScreen({ mode, active = true }) {
  const { family, lang, t } = useFamily();
  const [src, setSrc] = useState(null);
  const [failed, setFailed] = useState(false);
  const web = useRef(null);
  const fid = family && family.id;

  const token = useCallback(async () => {
    const { data } = await supabase.auth.getSession();
    return data.session ? data.session.access_token : null;
  }, []);
  const open = useCallback(() => {
    setFailed(false);
    token().then((at) => {
      if (at) setSrc(WEB_URL + '?v=' + Date.now() + '#embed=' + mode + '&at=' + encodeURIComponent(at) + '&fid=' + fid + '&lang=' + lang + '&tema=' + (isNight() ? 'night' : 'day'));
      else setFailed(true);
    }).catch(() => setFailed(true));
  }, [token, mode, fid, lang]);
  useEffect(() => { if (active && fid) open(); else setSrc(null); }, [active, fid, open]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => { if (state === 'active' && active && fid) open(); });
    return () => sub.remove();
  }, [active, fid, open]);

  const onMessage = async (e) => {
    const d = e.nativeEvent.data;
    if (d === 'token') {
      await supabase.auth.refreshSession().catch(() => {});
      const at = await token();
      if (at && web.current) web.current.injectJavaScript('window.__setToken(' + JSON.stringify(at) + ');true;');
    } else if (d.indexOf('go:') === 0 && GO[d.slice(3)]) router.navigate(GO[d.slice(3)]);
  };
  // FaceTime og telefon åpnes av iPhonen selv
  const onNav = (r) => {
    if (/^(facetime|tel):/.test(r.url)) { Linking.openURL(r.url).catch(() => {}); return false; }
    return true;
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <View style={{ flex: 1 }}>
        {src && !failed ? (
          <WebView ref={web} source={{ uri: src }} onMessage={onMessage} onShouldStartLoadWithRequest={onNav} onError={() => setFailed(true)}
            onContentProcessDidTerminate={open} originWhitelist={['https://*', 'facetime:*', 'tel:*']} allowsInlineMediaPlayback mediaPlaybackRequiresUserAction={false}
            mediaCapturePermissionGrantType="grant" allowsBackForwardNavigationGestures={false} javaScriptEnabled domStorageEnabled
            style={{ flex: 1, backgroundColor: C.bg }} startInLoadingState renderLoading={() => <Center><ActivityIndicator color={C.pri} /></Center>} renderError={() => <View />} />
        ) : failed ? (
          <Center><Text style={[s.h2, { textAlign: 'center' }]}>{t('err.offline')}</Text><Btn primary title="↻" onPress={open} /></Center>
        ) : <Center><ActivityIndicator color={C.pri} /></Center>}
      </View>
    </SafeAreaView>
  );
}
