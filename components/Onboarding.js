// Første gang: velg språk, og lag en ny familie eller bli med med en invitasjonskode
import React, { useEffect, useState } from 'react';
import * as Linking from 'expo-linking';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFamily } from '../lib/family';
import { LANGS } from '../lib/i18n';
import { AVATARS, C, COLORS, s, NIGHT } from '../lib/theme';
import { Avatar, Btn, Chip } from './ui';

export default function Onboarding() {
  const { t, lang, act } = useFamily();
  const [mode, setMode] = useState('start');
  const [busy, setBusy] = useState(false);

  // Lag familie
  const [famName, setFamName] = useState('');
  const [myName, setMyName] = useState('');
  const [myAv, setMyAv] = useState('👨');
  const [others, setOthers] = useState([]);
  const addOther = (role) => setOthers([...others, { name: '', role, avatar: role === 'kid' ? '👧' : role === 'grand' ? '👵' : '👩', lang: role === 'grand' ? lang : lang, color: COLORS[(others.length + 1) % COLORS.length] }]);

  // Bli med
  const [code, setCode] = useState('');
  const [peek, setPeek] = useState(null);
  const [joinName, setJoinName] = useState('');
  const [joinAsHint, setJoinAsHint] = useState(null);

  // Åpnet fra en invitasjonslenke (familie://join/KODE): fyll inn koden og finn familien
  useEffect(() => {
    const handle = (url) => {
      const m = /join\/([A-Za-z0-9]{6,12})/.exec(url || '') || /[?&#](?:kode|code|join)=([A-Za-z0-9]{6,12})/.exec(url || '');
      const som = /[?&]som=([0-9a-f-]{36})/.exec(url || '');
      if (m) {
        const c = m[1].toUpperCase(); setCode(c); setMode('join');
        act.peekInvite(c).then((r) => {
          if (!r) return;
          setPeek(r); setMode('pick');
          const hit = som && (r.open || []).find((p) => p.id === som[1]);
          if (hit) setJoinAsHint(hit);
        }).catch(() => {});
      }
    };
    Linking.getInitialURL().then(handle);
    const sub = Linking.addEventListener('url', (e) => handle(e.url));
    return () => sub.remove();
  }, []);

  const run = async (fn) => { setBusy(true); try { await fn(); } catch (e) { Alert.alert(t('err.generic'), String((e && e.message) || e)); } setBusy(false); };

  const create = () => run(async () => {
    const fam = famName.trim() || t('ob.welcome');
    const meRow = { name: myName.trim() || '🙂', role: 'adult', avatar: myAv, lang, color: COLORS[0] };
    const rest = others.filter((o) => o.name.trim()).map((o) => ({ ...o, name: o.name.trim() }));
    await act.createFamily(fam, meRow, rest);
  });
  const find = () => run(async () => {
    const r = await act.peekInvite(code.trim());
    if (!r) { Alert.alert(t('ob.badCode')); return; }
    setPeek(r); setMode('pick');
  });
  const joinAs = (memberId) => run(async () => { await act.joinFamily(code.trim(), memberId, null); });
  const joinNew = () => run(async () => {
    if (!joinName.trim()) return;
    await act.joinFamily(code.trim(), null, { name: joinName.trim(), role: 'adult', avatar: '🙂', lang });
  });

  return (
    <SafeAreaView style={s.screen}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={[s.pad, { maxWidth: 560, width: '100%', alignSelf: 'center' }]} keyboardShouldPersistTaps="handled">
          <View style={[s.row, { justifyContent: 'flex-end', marginBottom: 8 }]}>
            {LANGS.map(([k, label]) => <Chip key={k} title={label} on={lang === k} onPress={() => act.setLang(k)} />)}
          </View>

          {mode === 'start' && (
            <View>
              <Text style={{ fontSize: 72, marginTop: 20 }}>🏡</Text>
              <Text style={[s.h1, { fontSize: 42, marginVertical: 8 }]}>{t('ob.welcome')}</Text>
              <Text style={[s.mute, { fontSize: 17, marginBottom: 26 }]}>{t('ob.sub')}</Text>
              <Btn primary title={t('ob.create')} onPress={() => setMode('create')} />
              <View style={{ height: 12 }} />
              <Btn title={t('ob.join')} onPress={() => setMode('join')} />
            </View>
          )}

          {mode === 'create' && (
            <View>
              <Text style={[s.h1, { marginBottom: 14 }]}>{t('ob.create')}</Text>
              <Text style={s.mute}>{t('ob.famName')}</Text>
              <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { marginBottom: 12 }]} value={famName} onChangeText={setFamName} placeholder="Familien …" />
              <Text style={s.mute}>{t('ob.myName')}</Text>
              <View style={[s.row, { marginBottom: 8 }]}>
                <Pressable onPress={() => setMyAv(AVATARS[(AVATARS.indexOf(myAv) + 1) % AVATARS.length])}><Avatar m={{ avatar: myAv, color: COLORS[0] }} size={50} /></Pressable>
                <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { flex: 1, marginLeft: 10 }]} value={myName} onChangeText={setMyName} placeholder="Aleksander" />
              </View>
              <Text style={[s.h2, { marginTop: 16 }]}>{t('ob.others')}</Text>
              {others.map((o, i) => (
                <View key={i} style={[s.row, { marginBottom: 8 }]}>
                  <Pressable onPress={() => { const n = others.slice(); n[i] = { ...o, avatar: AVATARS[(AVATARS.indexOf(o.avatar) + 1) % AVATARS.length] }; setOthers(n); }}>
                    <Avatar m={o} size={46} />
                  </Pressable>
                  <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { flex: 1, marginHorizontal: 8 }]} value={o.name} placeholder={t('role.' + o.role)}
                    onChangeText={(v) => { const n = others.slice(); n[i] = { ...o, name: v }; setOthers(n); }} />
                  <Pressable onPress={() => setOthers(others.filter((_, j) => j !== i))} hitSlop={10}><Text style={{ fontSize: 22, color: C.mute }}>×</Text></Pressable>
                </View>
              ))}
              <View style={[s.row, { flexWrap: 'wrap', marginBottom: 20 }]}>
                <Chip title={t('ob.addKid')} onPress={() => addOther('kid')} />
                <Chip title={t('ob.addAdult')} onPress={() => addOther('adult')} />
                <Chip title={t('ob.addGrand')} onPress={() => addOther('grand')} />
              </View>
              <Btn primary title={t('ob.go')} onPress={create} disabled={busy} />
              <View style={{ height: 10 }} />
              <Btn title={t('ob.back')} onPress={() => setMode('start')} />
            </View>
          )}

          {mode === 'join' && (
            <View>
              <Text style={[s.h1, { marginBottom: 14 }]}>{t('ob.join')}</Text>
              <Text style={s.mute}>{t('ob.code')}</Text>
              <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { fontSize: 26, letterSpacing: 4, textAlign: 'center', marginBottom: 14 }]} value={code} autoCapitalize="characters" autoCorrect={false}
                onChangeText={(v) => setCode(v.toUpperCase())} placeholder="ABCD2345" maxLength={12} />
              <Btn primary title={t('ob.find')} onPress={find} disabled={busy || code.trim().length < 6} />
              <View style={{ height: 10 }} />
              <Btn title={t('ob.back')} onPress={() => setMode('start')} />
            </View>
          )}

          {mode === 'pick' && peek && (
            <View>
              <Text style={[s.h1, { marginBottom: 4 }]}>{peek.family}</Text>
              {joinAsHint ? <View style={{ marginTop: 12 }}><Btn primary title={t('ob.joinAs', { name: joinAsHint.name })} onPress={() => joinAs(joinAsHint.id)} disabled={busy} /></View> : null}
              <Text style={[s.h2, { marginTop: 10 }]}>{t('ob.whoAreYou')}</Text>
              {(peek.open || []).map((m) => (
                <Pressable key={m.id} onPress={() => joinAs(m.id)} style={[s.card, s.row]} disabled={busy}>
                  <Avatar m={{ avatar: m.avatar, color: '#ffe3d8' }} size={48} />
                  <View style={{ marginLeft: 12 }}><Text style={[s.txt, { fontWeight: '700' }]}>{m.name}</Text><Text style={s.mute}>{t('role.' + m.role)}</Text></View>
                </Pressable>
              ))}
              <Text style={[s.mute, { marginTop: 10 }]}>{t('ob.newPerson')}</Text>
              <View style={[s.row, { marginTop: 6 }]}>
                <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { flex: 1, marginRight: 8 }]} value={joinName} onChangeText={setJoinName} placeholder={t('set.name')} />
                <Btn primary title={t('ob.joinBtn')} onPress={joinNew} disabled={busy || !joinName.trim()} />
              </View>
              <View style={{ height: 14 }} />
              <Btn title={t('ob.back')} onPress={() => setMode('join')} />
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
