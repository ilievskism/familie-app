// Album: familiens egne bilder. Samme innhold som på iPaden (web/app.js albumList/albumView).
// Bildene ligger i den private lagringsbøtta «chat», og bare familien ser dem.
// expo-image-picker og expo-haptics (MIT).
import React, { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Dimensions, Image, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useIsFocused } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { useFamily } from '../../lib/family';
import { OBJECTS, objectName } from '../../lib/sky';
import { C, s, NIGHT } from '../../lib/theme';
import { Btn, Card, Chip, Empty } from '../../components/ui';
import { Photo, skyKey } from '../../components/Photo';

const EMOJI = ['📸', '🔭', '🏖', '🎂', '🎄', '⚽️', '🐶', '🏔', '🌊', '🎨', '🚗', '👶'];

export default function Album() {
  const { family, t, lang, albums, album_photos: photos, act, isAdult } = useFamily();
  const focused = useIsFocused();
  const [open, setOpen] = useState(null);      // album som er åpnet
  const [title, setTitle] = useState('');
  const [emoji, setEmoji] = useState(0);
  const [busy, setBusy] = useState(0);
  const [big, setBig] = useState(null);        // bilde i stor visning

  const inAlbum = useMemo(() => (albums || []).find((a) => a.id === open) || null, [albums, open]);
  const pics = useMemo(() => (photos || []).filter((p) => p.album_id === open), [photos, open]);

  const create = useCallback(async () => {
    const v = title.trim();
    if (!v) return;
    setTitle('');
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    const row = await act.addAlbum(v, EMOJI[emoji]);
    if (row) setOpen(row.id);
  }, [title, emoji, act]);

  // Flere bilder om gangen, ett opplast av gangen så telefonen ikke går tom for minne
  const add = useCallback(async (albumId) => {
    const r = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true, selectionLimit: 20, quality: 0.8,
    });
    if (r.canceled || !r.assets || !r.assets.length) return;
    setBusy(r.assets.length);
    for (const a of r.assets) {
      try { await act.addAlbumPhoto(albumId, a.uri, null); } catch (e) { /* hopp over det ene bildet */ }
      setBusy((n) => n - 1);
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
  }, [act]);

  const cover = useCallback((a) => {
    if (a.cover_path) return a.cover_path;
    const first = (photos || []).find((p) => p.album_id === a.id);
    return first ? first.image_path : null;
  }, [photos]);

  if (!focused || !family) {
    return <SafeAreaView style={s.screen} edges={['top']}><ActivityIndicator color={C.pri} style={{ marginTop: 40 }} /></SafeAreaView>;
  }

  const back = (
    <Pressable accessibilityRole="button" onPress={() => (open ? setOpen(null) : router.navigate('/lists'))} style={styles.back}>
      <Text style={[s.btnTxt, { color: C.pri }]}>‹ {open ? t('al.title') : t('tab.lists')}</Text>
    </Pressable>
  );

  // ---- Inne i et album
  if (inAlbum) {
    return (
      <SafeAreaView style={s.screen} edges={['top']}>
        <ScrollView contentContainerStyle={[s.pad, styles.page]}>
          {back}
          <Text style={[s.h1, { marginBottom: 4 }]}>{inAlbum.emoji + ' ' + inAlbum.title}</Text>
          <Text style={[s.mute, { marginBottom: 12 }]}>{pics.length + ' ' + t(pics.length === 1 ? 'al.pic1' : 'al.pics')}</Text>
          <Btn primary title={t('al.add')} onPress={() => add(inAlbum.id)} />
          {busy > 0 && <Text style={[s.mute, { marginTop: 10 }]}>{t('al.uploading') + ' (' + busy + ')'}</Text>}
          {!pics.length && !busy
            ? <Empty emoji="📷" text={t('al.emptyS')} />
            : <View style={styles.grid}>
                {pics.map((p) => (
                  <Pressable key={p.id} style={styles.cell} onPress={() => setBig(p)} accessibilityRole="imagebutton">
                    <Photo path={p.image_path} style={styles.cellImg} />
                    {p.sky_object ? <Text style={styles.star}>⭐</Text> : null}
                  </Pressable>
                ))}
              </View>}
          {isAdult && (
            <Btn title={t('al.delAlbum')} style={{ marginTop: 16 }}
              onPress={() => { act.deleteAlbum(inAlbum.id); setOpen(null); }} />
          )}
        </ScrollView>

        <Modal visible={!!big} animationType="fade" onRequestClose={() => setBig(null)} transparent={false}>
          <View style={styles.sheet}>
            <Pressable onPress={() => setBig(null)} style={styles.x} accessibilityRole="button" accessibilityLabel={t('cancel')}>
              <Text style={{ color: '#fff', fontSize: 26 }}>✕</Text>
            </Pressable>
            {big && <Photo path={big.image_path} style={styles.bigImg} resizeMode="contain" />}
            <ScrollView style={{ maxHeight: 210 }} contentContainerStyle={{ padding: 16 }}>
              <Text style={{ color: '#a7b0d8', fontSize: 14, marginBottom: 8 }}>{t('al.sky')}</Text>
              <View style={[s.row, { flexWrap: 'wrap' }]}>
                <Chip title={t('al.noSky')} on={!!big && !big.sky_object}
                  onPress={() => { act.setPhotoSky(big.id, null); setBig({ ...big, sky_object: null }); }} />
                {OBJECTS.map((o) => {
                  const k = skyKey(o);
                  return <Chip key={k} title={o.e + ' ' + objectName(o, lang)} on={!!big && big.sky_object === k}
                    onPress={() => { act.setPhotoSky(big.id, k); setBig({ ...big, sky_object: k }); Haptics.selectionAsync().catch(() => {}); }} />;
                })}
              </View>
              <Btn title={t('al.delPic')} style={{ marginTop: 14 }}
                onPress={() => { act.deleteAlbumPhoto(big.id); setBig(null); }} />
            </ScrollView>
          </View>
        </Modal>
      </SafeAreaView>
    );
  }

  // ---- Oversikt over albumene
  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, styles.page]} keyboardShouldPersistTaps="handled">
        {back}
        <Text style={[s.h1, { marginBottom: 4 }]}>{t('al.title')}</Text>
        <Text style={[s.mute, { marginBottom: 12 }]}>{t('al.sub')}</Text>

        <Card>
          <View style={s.row}>
            <TextInput style={[s.input, { flex: 1, marginRight: 8 }]} value={title} onChangeText={setTitle}
              placeholder={t('al.new')} placeholderTextColor={C.mute} maxLength={60}
              keyboardAppearance={NIGHT ? 'dark' : 'light'} onSubmitEditing={create} returnKeyType="done" />
            <Btn primary title="+" onPress={create} />
          </View>
          <View style={[s.row, { flexWrap: 'wrap', marginTop: 10 }]}>
            {EMOJI.map((e, i) => <Chip key={e} title={e} on={emoji === i} onPress={() => setEmoji(i)} />)}
          </View>
        </Card>

        {!(albums || []).length
          ? <Empty emoji="📸" text={t('al.noneS')} />
          : <View style={styles.albums}>
              {albums.map((a) => {
                const c = cover(a);
                const n = (photos || []).filter((p) => p.album_id === a.id).length;
                return (
                  <Pressable key={a.id} style={styles.album} onPress={() => setOpen(a.id)} accessibilityRole="button">
                    <View style={styles.coverBox}>
                      {c ? <Photo path={c} style={styles.coverImg} /> : <Text style={styles.coverEmoji}>{a.emoji}</Text>}
                    </View>
                    <Text style={styles.albumTitle} numberOfLines={1}>{a.title}</Text>
                    <Text style={s.mute}>{a.emoji + '  ' + n + ' ' + t(n === 1 ? 'al.pic1' : 'al.pics')}</Text>
                  </Pressable>
                );
              })}
            </View>}
      </ScrollView>
    </SafeAreaView>
  );
}

const W = Dimensions.get('window').width;
const styles = StyleSheet.create({
  page: { maxWidth: 900, width: '100%', alignSelf: 'center' },
  back: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  albums: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5 },
  album: { width: '50%', paddingHorizontal: 5, marginBottom: 14 },
  coverBox: { width: '100%', height: (W - 42) / 2 * 0.75, borderRadius: 18, backgroundColor: C.soft, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  coverImg: { width: '100%', height: '100%' },
  coverEmoji: { fontSize: 40 },
  albumTitle: { fontSize: 16, fontWeight: '700', color: C.ink, marginTop: 7 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -3, marginTop: 14 },
  cell: { width: '33.33%', aspectRatio: 1, padding: 3 },
  cellImg: { width: '100%', height: '100%', borderRadius: 14 },
  star: { position: 'absolute', right: 8, bottom: 6, fontSize: 15 },
  sheet: { flex: 1, backgroundColor: '#0c0a11' },
  x: { position: 'absolute', right: 12, top: 52, zIndex: 2, width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  bigImg: { flex: 1, width: '100%' },
});
