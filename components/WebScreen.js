// Viser en skjerm fra nettversjonen i fullskjerm inne i appen, med appens egen innlogging.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, AppState, Linking, Platform, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { homeLayout } from '../lib/homeLayout';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { WebView } from 'react-native-webview';
import { router } from 'expo-router';
import { useFamily } from '../lib/family';
import { supabase } from '../lib/supabase';
import { WEB_URL } from '../lib/config';
import { C, s, isNight } from '../lib/theme';
import { setTheater, useTheater } from '../lib/theater';
import { Btn } from './ui';

const GO = {
  set: '/settings', chat: '/chat', cal: '/calendar', stars: '/stars', lists: '/lists',
  map: '/map', cam: '/camera', home: '/', sky: '/sky', tips: '/tips', chall: '/challenge',
  dinner: '/dinner', album: '/album', lamp: '/lamp', tv: '/tonight', tonight: '/tonight', sleep: '/sleep',
  focus: '/focus', call: '/call', games: '/games',
};

function Pulse({ style, children }) {
  const op = useRef(new Animated.Value(0.45)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(op, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(op, { toValue: 0.45, duration: 800, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [op]);
  return <Animated.View style={[style, { opacity: op }]}>{children}</Animated.View>;
}

function LoadScreen({ mode, t }) {
  const cam = mode === 'cam';
  if (cam) {
    return (
      <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: '#070B14', padding: 24 }}>
        <Pulse style={{ width: 88, height: 88, borderRadius: 28, backgroundColor: '#131A2B', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
          <Ionicons name="videocam" size={36} color="#818CF8" />
        </Pulse>
        <Text style={{ color: '#F4F7FF', fontSize: 18, fontWeight: '700', letterSpacing: -0.3 }}>{t('load.cam')}</Text>
        <View style={{ width: 180, height: 8, borderRadius: 8, backgroundColor: '#1B2438', marginTop: 18, overflow: 'hidden' }}>
          <Pulse style={{ width: 90, height: 8, borderRadius: 8, backgroundColor: '#4F46E5' }} />
        </View>
      </View>
    );
  }
  return (
    <View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: C.bg, padding: 20 }}>
      <Pulse style={{ width: 160, height: 18, borderRadius: 9, backgroundColor: C.soft, alignSelf: 'center', marginTop: 18 }} />
      <Pulse style={{ width: 220, height: 28, borderRadius: 12, backgroundColor: C.soft, alignSelf: 'center', marginTop: 14 }} />
      <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 22 }}>
        {[0, 1, 2, 3].map((i) => <Pulse key={i} style={{ width: 56, height: 56, borderRadius: 28, backgroundColor: C.soft, marginHorizontal: 8 }} />)}
      </View>
      <Pulse style={{ height: 72, borderRadius: 22, backgroundColor: C.card, marginTop: 22, borderWidth: 1, borderColor: C.line }} />
      <Pulse style={{ height: 72, borderRadius: 22, backgroundColor: C.card, marginTop: 10, borderWidth: 1, borderColor: C.line }} />
      <Text style={[s.mute, { textAlign: 'center', marginTop: 18 }]}>{t('load.home')}</Text>
    </View>
  );
}

export default function WebScreen({ mode, active = true }) {
  const iosHome = mode === 'home' && Platform.OS === 'ios' && !Platform.isPad;
  const { family, lang, t } = useFamily();
  const theater = useTheater();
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
    } else if (d === 'theater:on') setTheater(true);
    else if (d === 'theater:off') setTheater(false);
    else if (d.indexOf('go:') === 0 && GO[d.slice(3)]) {
      if (iosHome) Haptics.selectionAsync().catch(() => {});
      router.navigate(GO[d.slice(3)]);
    }
  };
  const onNav = (r) => {
    if (/^(facetime|tel):/.test(r.url)) { Linking.openURL(r.url).catch(() => {}); return false; }
    return true;
  };

  useEffect(() => { if (!active) setTheater(false); }, [active]);
  return (
    <SafeAreaView style={[s.screen, { backgroundColor: theater ? '#070B14' : C.bg }]}
      edges={theater ? [] : iosHome ? ['top', 'left', 'right'] : ['top']}>
      <View style={{ flex: 1 }}>
        {src && !failed ? (
          <WebView ref={web} source={{ uri: src }} onMessage={onMessage} onShouldStartLoadWithRequest={onNav} onError={() => setFailed(true)}
            injectedJavaScriptBeforeContentLoaded={iosHome ? homeLayout : undefined}
            automaticallyAdjustContentInsets={!iosHome}
            onContentProcessDidTerminate={open} originWhitelist={['https://*', 'facetime:*', 'tel:*']}
            allowsInlineMediaPlayback={true} mediaPlaybackRequiresUserAction={false} allowsFullscreenVideo={true}
            mediaCapturePermissionGrantType="grant" allowsBackForwardNavigationGestures={false} javaScriptEnabled={true} domStorageEnabled={true}
            onPermissionRequest={(req) => { if (req && req.nativeEvent && req.nativeEvent.request && req.nativeEvent.request.grant) req.nativeEvent.request.grant(req.nativeEvent.resources); }}
            style={{ flex: 1, backgroundColor: mode === 'cam' || mode === 'call' ? '#070B14' : C.bg }} startInLoadingState renderLoading={() => <LoadScreen mode={mode} t={t} />} renderError={() => <View />} />
        ) : failed ? (
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
            <Text style={[s.h2, { textAlign: 'center' }]}>{t('err.offline')}</Text>
            <Btn primary title="↻" onPress={open} />
          </View>
        ) : <LoadScreen mode={mode} t={t} />}
      </View>
    </SafeAreaView>
  );
}
