// Innstillinger: meg selv, språk, familien, invitasjon, varsler og sletting av konto
import React, { useEffect, useState } from 'react';
import { Alert, Linking, Modal, Pressable, ScrollView, Share, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import QRCode from 'react-native-qrcode-svg';
import { WEB_URL } from '../lib/config';
import { useFamily } from '../lib/family';
import { LANGS } from '../lib/i18n';
import { pushAllowed } from '../lib/push';
import { AVATARS, C, s, NIGHT } from '../lib/theme';
import { Avatar, Btn, Card, Chip } from '../components/ui';
import * as ImagePicker from 'expo-image-picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ROLES = ['adult', 'kid', 'grand', 'home'];

export default function Settings() {
  const { t, lang, family, me, members, isAdult, act } = useFamily();
  const [edit, setEdit] = useState(null);
  const [famName, setFamName] = useState(family.name);
  const [push, setPush] = useState(null);
  const [tfLink, setTfLink] = useState('');
  useEffect(() => { pushAllowed().then(setPush); }, []);
  useEffect(() => { AsyncStorage.getItem('tfLink').then((v) => { if (v) setTfLink(v); }).catch(() => {}); }, []);
  useEffect(() => { if (act.refreshMembers) act.refreshMembers(); }, [act.refreshMembers]);

  // Profilbilde skal være hovedveien – emoji er reserven for den som ikke har lagt inn bilde
  const pickFace = async (m) => {
    const r = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, allowsEditing: true, aspect: [1, 1], quality: 0.8,
    });
    if (r.canceled || !r.assets || !r.assets[0]) return;
    await act.setMemberPhoto(m.id, r.assets[0].uri);
    setEdit((cur) => (cur && cur.id === m.id ? { ...cur, photo: 'venter' } : cur));
  };

  const save = async () => {
    if (!edit.name.trim()) return;
    const r = await act.saveMember({ ...edit, name: edit.name.trim(), facetime: (edit.facetime || '').trim() });
    if (r && r.error) Alert.alert(t('err.generic'), r.error.message); else setEdit(null);
  };
  const remove = () => Alert.alert(t('set.delete') + '?', edit.name, [
    { text: t('set.cancel'), style: 'cancel' },
    { text: t('set.delete'), style: 'destructive', onPress: async () => { await act.deleteMember(edit.id); setEdit(null); } },
  ]);
  const deleteMe = () => Alert.alert(t('set.deleteMe'), t('set.deleteQ'), [
    { text: t('set.cancel'), style: 'cancel' },
    { text: t('set.delete'), style: 'destructive', onPress: () => act.deleteMe() },
  ]);
  const share = () => Share.share({ message: t('home.inviteTxt') + '\n\n' + t('set.code') + ': ' + family.invite_code + '\n' + WEB_URL + '?kode=' + family.invite_code });
  const saveTf = () => AsyncStorage.setItem('tfLink', tfLink.trim()).catch(() => {});
  const sendBeta = async () => {
    const link = tfLink.trim();
    if (!link) { Alert.alert(t('set.tfNeed')); return; }
    await saveTf();
    const message = t('set.tfMsg') + '\n\n' + t('set.code') + ': ' + family.invite_code + '\n' + link;
    try { await Share.share({ message }); } catch (e) { Alert.alert(t('err.generic')); }
  };

  return (
    <SafeAreaView style={s.screen}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 720, width: '100%', alignSelf: 'center' }]} keyboardShouldPersistTaps="handled">
        <View style={[s.row, { marginBottom: 12 }]}>
          <Text style={[s.h1, { flex: 1 }]}>{t('set.title')}</Text>
          <Btn primary title={t('set.close')} onPress={() => router.back()} />
        </View>

        {me && (
          <Card title={t('set.me')}>
            <Pressable onPress={() => setEdit({ ...me })} style={s.row}>
              <Avatar m={me} size={54} />
              <View style={{ marginLeft: 12, flex: 1 }}><Text style={[s.txt, { fontWeight: '700' }]}>{me.name}</Text><Text style={s.mute}>{t('role.' + me.role)}{me.facetime ? ' · 📞 ' + me.facetime : ''}</Text></View>
              <Text style={{ color: C.pri, fontWeight: '700' }}>✎</Text>
            </Pressable>
            <Text style={[s.mute, { marginTop: 14 }]}>{t('set.lang')}</Text>
            <View style={[s.row, { flexWrap: 'wrap', marginTop: 6 }]}>{LANGS.map(([k, label]) => <Chip key={k} title={label} on={lang === k} onPress={() => act.setLang(k)} />)}</View>
          </Card>
        )}

        <Card title={t('set.sec')}>
          <Text style={s.txt}>{t('set.secRls')}</Text>
          <Text style={[s.txt, { marginTop: 6 }]}>{t('set.secAnon')}</Text>
          <Text style={[s.txt, { marginTop: 6 }]}>{t('set.secTrack')}</Text>
          <Text style={[s.mute, { marginTop: 8 }]}>{t('set.secMem', { n: members.filter((m) => m.user_id).length })}</Text>
          {isAdult && <View style={{ marginTop: 10 }}><Btn small title={t('set.newCode')} onPress={act.rotateInvite} /></View>}
        </Card>

        <Card title={t('set.push')}>
          <Text style={s.txt}>{push === null ? '…' : push ? t('set.pushOn') : t('set.pushOff')}</Text>
          {push === false && <View style={{ marginTop: 10 }}><Btn small title="⚙︎" onPress={() => Linking.openSettings()} /></View>}
        </Card>

        <Card title={t('set.family')}>
          {isAdult && (
            <View style={{ marginBottom: 12 }}>
              <Text style={s.mute}>{t('set.famName')}</Text>
              <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={s.input} value={famName} onChangeText={setFamName} onEndEditing={() => famName.trim() && act.renameFamily(famName.trim())} />
            </View>
          )}
          {members.map((m) => (
            <Pressable key={m.id} disabled={!isAdult} onPress={() => setEdit({ ...m })} style={[s.row, { paddingVertical: 9, borderTopWidth: 1, borderTopColor: C.line }]}>
              <Avatar m={m} size={44} dot={!!m.user_id} />
              <View style={{ marginLeft: 12, flex: 1 }}><Text style={[s.txt, { fontWeight: '600' }]}>{m.name}</Text><Text style={s.mute}>{t('role.' + m.role)}{m.user_id ? '' : m.role === 'kid' ? '' : ' · ' + t('home.invite').toLowerCase()}</Text></View>
              {isAdult && <Text style={{ color: C.mute }}>✎</Text>}
            </Pressable>
          ))}
          {isAdult && (
            <View style={[s.row, { marginTop: 10, flexWrap: 'wrap' }]}>
              <Btn small title={t('set.addKid')} onPress={() => setEdit({ name: '', role: 'kid', avatar: '👧', lang })} />
              <View style={{ width: 8 }} />
              <Btn small title={t('set.add')} onPress={() => setEdit({ name: '', role: 'adult', avatar: '🙂', lang })} />
              <View style={{ width: 8 }} />
              <Btn small title={t('set.addHome')} onPress={() => setEdit({ name: '', role: 'home', avatar: '🏠', lang, color: '#d6f3df' })} />
            </View>
          )}
        </Card>

        {isAdult && (
          <Card title={'🚀 ' + t('set.tfTitle')}>
            <Text style={s.mute}>{t('set.tfHint')}</Text>
            <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { marginTop: 10, marginBottom: 10 }]}
              value={tfLink} onChangeText={setTfLink} onEndEditing={saveTf} autoCapitalize="none" autoCorrect={false}
              placeholder="https://testflight.apple.com/join/…" />
            <Btn small title={t('set.tfSave')} onPress={saveTf} />
            <View style={{ marginTop: 8 }}><Btn primary title={t('set.tfSend')} onPress={sendBeta} /></View>
          </Card>
        )}

        <Card title={'💌 ' + t('set.code')}>
          <View style={{ alignItems: 'center', marginVertical: 8 }}>
            <View style={{ backgroundColor: '#fff', padding: 12, borderRadius: 16 }}><QRCode value={WEB_URL + '?kode=' + family.invite_code} size={170} /></View>
            <Text style={{ fontSize: 30, letterSpacing: 5, fontWeight: '800', color: C.plum, marginTop: 10 }}>{family.invite_code}</Text>
          </View>
          <Btn primary title={t('set.share')} onPress={share} />
          {isAdult && <View style={{ marginTop: 8 }}><Btn small title={t('set.newCode')} onPress={act.rotateInvite} /></View>}
        </Card>

        <Card>
          <Btn title={t('set.deleteMe')} color={C.bad} onPress={deleteMe} />
          <Text style={[s.mute, { marginTop: 10, textAlign: 'center' }]}>Familie Hjem · v0.1</Text>
        </Card>
      </ScrollView>

      <Modal visible={!!edit} transparent animationType="slide" onRequestClose={() => setEdit(null)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,.35)', justifyContent: 'flex-end' }}>
          {edit && (
            <ScrollView style={{ maxHeight: '88%' }} contentContainerStyle={[s.card, { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, marginBottom: 0, padding: 22 }]} keyboardShouldPersistTaps="handled">
              <View style={[s.row, { marginBottom: 12 }]}>
                <Avatar m={edit} size={64} />
                <View style={{ flex: 1, marginLeft: 14 }}>
                  <Text style={s.h2}>{edit.name || '…'}</Text>
                  {edit.id ? (
                    <Btn small primary={!edit.photo} title={t(edit.photo ? 'al.changeFace' : 'al.addFace')} onPress={() => pickFace(edit)} />
                  ) : null}
                </View>
              </View>
              {edit.id && !edit.photo ? <Text style={[s.mute, { marginBottom: 10 }]}>{t('al.faceTip')}</Text> : null}
              <Text style={s.mute}>{t('set.name')}</Text>
              <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { marginBottom: 10 }]} value={edit.name} onChangeText={(v) => setEdit({ ...edit, name: v })} />
              <Text style={s.mute}>{t('set.avatar')}</Text>
              <View style={[s.row, { flexWrap: 'wrap', marginVertical: 6 }]}>
                {AVATARS.map((a) => <Pressable key={a} onPress={() => setEdit({ ...edit, avatar: a })} style={{ padding: 6, borderRadius: 12, backgroundColor: edit.avatar === a ? C.soft : 'transparent' }}><Text style={{ fontSize: 28 }}>{a}</Text></Pressable>)}
              </View>
              {isAdult && (
                <>
                  <Text style={s.mute}>{t('set.role')}</Text>
                  <View style={[s.row, { flexWrap: 'wrap', marginVertical: 6 }]}>{ROLES.map((r) => <Chip key={r} title={t('role.' + r)} on={edit.role === r} onPress={() => setEdit({ ...edit, role: r })} />)}</View>
                </>
              )}
              <Text style={s.mute}>{t('set.lang')}</Text>
              <View style={[s.row, { flexWrap: 'wrap', marginVertical: 6 }]}>{LANGS.map(([k, label]) => <Chip key={k} title={label} on={edit.lang === k} onPress={() => setEdit({ ...edit, lang: k })} />)}</View>
              {edit.role !== 'kid' && (
                <>
                  <Text style={s.mute}>{t('set.ft')}</Text>
                  <TextInput placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'} style={[s.input, { marginBottom: 12 }]} value={edit.facetime || ''} onChangeText={(v) => setEdit({ ...edit, facetime: v })} autoCapitalize="none" keyboardType="email-address" placeholder="+47 …" />
                </>
              )}
              <Btn primary title={t('set.save')} onPress={save} />
              {edit.id && me && edit.id !== me.id && isAdult && <View style={{ marginTop: 8 }}><Btn title={t('set.delete')} color={C.bad} onPress={remove} /></View>}
              <View style={{ marginTop: 8 }}><Btn title={t('set.cancel')} onPress={() => setEdit(null)} /></View>
            </ScrollView>
          )}
        </View>
      </Modal>
    </SafeAreaView>
  );
}
