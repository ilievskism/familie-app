// Familiechat: tekst, klistremerker og bilder, med push-varsel til de andre
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useFamily } from '../../lib/family';
import { C, STICKERS, s, NIGHT } from '../../lib/theme';
import { Avatar, Empty } from '../../components/ui';

const urlCache = {};

function ChatImage({ path, act }) {
  const [url, setUrl] = useState(urlCache[path] || null);
  useEffect(() => { if (!url) act.imageUrl(path).then((u) => { if (u) { urlCache[path] = u; setUrl(u); } }); }, [path]);
  if (!url) return <View style={{ width: 220, height: 160, borderRadius: 12, backgroundColor: C.soft, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator color={C.pri} /></View>;
  return <Image source={{ uri: url }} style={{ width: 240, height: 240, borderRadius: 12 }} resizeMode="cover" />;
}

export default function Chat() {
  const { t, me, messages, memberById, act } = useFamily();
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const list = useMemo(() => messages.slice().reverse(), [messages]);   // nyeste nederst (invertert liste)

  const send = async (kind, body, path) => {
    setSending(true);
    try { await act.sendMessage(kind, body, path); } catch (e) { Alert.alert(t('chat.sendFail')); }
    setSending(false);
  };
  const sendText = () => { const v = text.trim(); if (!v) return; setText(''); send('text', v); };
  const pick = async (camera) => {
    const opts = { mediaTypes: ['images'], quality: 0.85, allowsEditing: false };
    const r = camera ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
    if (r.canceled || !r.assets || !r.assets[0]) return;
    setSending(true);
    try { const path = await act.uploadImage(r.assets[0].uri); await act.sendMessage('image', null, path); } catch (e) {}
    setSending(false);
  };

  const render = ({ item: m }) => {
    const from = memberById(m.sender_id), mine = me && m.sender_id === me.id;
    const time = new Date(m.created_at);
    return (
      <View style={{ flexDirection: mine ? 'row-reverse' : 'row', alignItems: 'flex-end', marginVertical: 5 }}>
        <Avatar m={from} size={34} />
        {m.kind === 'sticker' ? (
          <Text style={{ fontSize: 60, marginHorizontal: 8 }}>{m.body}</Text>
        ) : (
          <View style={{ maxWidth: '78%', marginHorizontal: 8, backgroundColor: mine ? C.blue : C.card, borderRadius: 18, padding: 10, borderWidth: 1, borderColor: C.line,
            borderBottomLeftRadius: mine ? 18 : 6, borderBottomRightRadius: mine ? 6 : 18 }}>
            {!mine && <Text style={{ fontWeight: '700', fontSize: 13, marginBottom: 2, color: C.mute }}>{from ? from.name : '?'}</Text>}
            {m.kind === 'image' ? <ChatImage path={m.image_path} act={act} /> : <Text style={[s.txt, mine && { color: C.ink }]}>{m.body}</Text>}
            {m.kind === 'image' && m.body ? <Text style={[s.txt, { marginTop: 6 }, mine && { color: C.ink }]}>{m.body}</Text> : null}
            <Text style={[s.mute, null, { fontSize: 11, textAlign: 'right', marginTop: 3 }]}>{String(time.getHours()).padStart(2, '0')}:{String(time.getMinutes()).padStart(2, '0')}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={Platform.OS === 'ios' ? 50 : 0}>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 6 }}>
          <Text style={[s.h1, { flex: 1 }]}>{t('tab.chat')}</Text>
          <Pressable onPress={() => router.navigate('/call')} accessibilityRole="button" style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: C.soft, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="call" size={20} color={C.pri} />
          </Pressable>
        </View>
        {list.length ? (
          <FlatList data={list} inverted keyExtractor={(m) => m.id} renderItem={render} contentContainerStyle={{ padding: 12 }} />
        ) : <View style={{ flex: 1, justifyContent: 'center' }}><Empty emoji="💬" text={t('chat.empty')} /></View>}

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0 }} contentContainerStyle={{ paddingHorizontal: 10 }}>
          {STICKERS.map((st) => <Pressable key={st} onPress={() => send('sticker', st)} style={{ padding: 6 }}><Text style={{ fontSize: 30 }}>{st}</Text></Pressable>)}
        </ScrollView>
        <View style={[s.row, { padding: 10, borderTopWidth: 1, borderTopColor: C.line, backgroundColor: C.bg }]}>
          <Pressable onPress={() => pick(false)} onLongPress={() => pick(true)} style={circle}><Text style={{ fontSize: 22 }}>📷</Text></Pressable>
          <TextInput style={[s.input, { flex: 1, marginHorizontal: 8, paddingVertical: 9 }]} value={text} onChangeText={setText} placeholder={t('chat.placeholder')} placeholderTextColor={C.mute} keyboardAppearance={NIGHT ? 'dark' : 'light'}
            multiline maxLength={2000} />
          <Pressable onPress={sendText} disabled={sending} style={[circle, { backgroundColor: C.pri, borderColor: C.pri }]}>
            {sending ? <ActivityIndicator color={C.onPri} /> : <Text style={{ fontSize: 20, color: C.onPri }}>➤</Text>}
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const circle = { width: 46, height: 46, borderRadius: 23, backgroundColor: C.soft, borderWidth: 2, borderColor: C.line, alignItems: 'center', justifyContent: 'center' };
