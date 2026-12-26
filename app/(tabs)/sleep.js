// expo-audio, expo-asset og expo-haptics (MIT). Ingen opptak eller mikrofontilgang her.
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Animated, AppState, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useIsFocused } from 'expo-router';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loadSleep, markSleepHeard, saveSleepMeta, sleepClipUrl, useFamily } from '../../lib/family';
import { approxDb, clockTime, nightList, nightStart, sleepSummary } from '../../lib/sleep';
import { PLAY_RATES, filterClips, formatSecs, seekRatio, wavPeaks } from '../../lib/archive';
import { C, s } from '../../lib/theme';
import { Btn, Card, Chip, Empty } from '../../components/ui';

function nightLabel(start, today, t) {
  if (start === today) return t('sleep.thisNight');
  const yesterday = new Date(today);
  if (start === yesterday.setDate(yesterday.getDate() - 1)) return t('sleep.lastNight');
  const d = new Date(start);
  return t('sleep.days').split(' ')[d.getDay()] + ' ' + d.getDate() + '.' + (d.getMonth() + 1) + '.';
}

function NightGraph({ bins, peakTimes, start, end, t }) {
  const [index, setIndex] = useState(null);
  const width = useRef(0);
  const lastTick = useRef(0);
  const rise = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const animation = Animated.timing(rise, { toValue: 1, duration: 800, useNativeDriver: true });
    animation.start();
    return () => animation.stop();
  }, [rise]);

  function select(i) {
    const next = Math.max(0, Math.min(bins.length - 1, i));
    if (next === index) return;
    setIndex(next);
    if (peakTimes[next] !== null && Date.now() - lastTick.current > 90) {
      lastTick.current = Date.now();
      Haptics.selectionAsync().catch(() => {});
    }
  }
  function explore(event) {
    if (width.current) select(Math.floor(event.nativeEvent.locationX / width.current * bins.length));
  }
  let label = t('sleep.explore');
  if (index !== null) {
    const { peak, coughs } = bins[index];
    label = peakTimes[index] === null ? t('sleep.gap')
      : t('sleep.peak', { time: clockTime(peakTimes[index]), level: peak }) + ' · ' + t('sleep.db', { n: approxDb(peak) });
    if (coughs) label += ' · ' + (coughs === 1 ? t('sleep.cough1') : coughs + ' ' + t('sleep.coughs'));
  }
  return (
    <View accessible accessibilityRole="adjustable" accessibilityLabel={t('sleep.explore')}
      accessibilityValue={{ text: index === null ? start + '–' + end : label }}
      accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={({ nativeEvent }) => select(nativeEvent.actionName === 'increment'
        ? (index ?? -1) + 1 : (index ?? bins.length) - 1)}
      onLayout={e => { width.current = e.nativeEvent.layout.width; }}
      onStartShouldSetResponder={() => true} onResponderGrant={explore} onResponderMove={explore}>
      <Animated.View pointerEvents="none" style={[styles.graph, { transform: [{ scaleY: rise }] }]}>
        {bins.map(({ peak, coughs }, i) => (
          <View key={i} style={{
            flex: 1, height: Math.max(3, peak) + '%', borderRadius: 4,
            backgroundColor: index === i ? '#fff' : coughs ? '#ff977d' : peak > 45 ? '#ffdb87' : '#afa9f8',
            opacity: index === null || index === i ? 1 : 0.58,
          }} />
        ))}
        {index !== null && <View style={[styles.cursor, { left: (index + 0.5) / bins.length * 100 + '%' }]} />}
      </Animated.View>
      <View pointerEvents="none" style={[s.row, { justifyContent: 'space-between' }]}>
        <Text style={styles.axis}>{start}</Text>
        <Text style={styles.axis}>{end}</Text>
      </View>
      <Text pointerEvents="none" style={styles.readout}>{label}</Text>
    </View>
  );
}

function NightSky({ log, count, t }) {
  const { title, details, bins, peakTimes, coughs, start, end } = sleepSummary(log, count, t);
  return (
    <Card style={styles.sky}>
      <View style={s.row}>
        <Text style={[s.h1, styles.title]}>{title}</Text>
        <Text accessible={false} style={{ color: '#ffe5a5', fontSize: 24 }}>✦ ☾</Text>
      </View>
      {details.map(line => <Text key={line} style={styles.detail}>{line}</Text>)}
      {start && <>
        <NightGraph bins={bins} peakTimes={peakTimes} start={start} end={end} t={t} />
        <Text style={[styles.axis, { marginTop: 10 }]}>
          {t('sleep.ranFrom') + ' ' + start + '–' + end + (coughs ? '' : ' · ' + t('sleep.noCough'))}
        </Text>
      </>}
    </Card>
  );
}

// Bare valgt klipp har en spiller. Den frigjøres også når vi forlater rapporten.
function Playback({ familyId, clip, rate, boost, seek, onDone, onError, onHeard, onPeaks }) {
  const player = useAudioPlayer(null, { updateInterval: 200, allowsExternalPlayback: false });
  const status = useAudioPlayerStatus(player);
  const reported = useRef(clip.heard);
  useEffect(() => {
    let active = true;
    sleepClipUrl(familyId, clip.path).then(async (url) => {
      if (!active) return;
      player.replace(url);
      try { player.playbackRate = rate; } catch (e) {}
      try { player.volume = boost ? 1 : 0.85; } catch (e) {}
      player.play();
      try {
        const buf = await (await fetch(url)).arrayBuffer();
        if (active && onPeaks) onPeaks(wavPeaks(new Uint8Array(buf), 40));
      } catch (e) {}
    }).catch(() => { if (active) onError(); });
    return () => { active = false; };
  }, [familyId, clip.path, player, onError]);
  useEffect(() => { try { player.playbackRate = rate; } catch (e) {} }, [rate, player]);
  useEffect(() => { try { player.volume = boost ? 1 : 0.85; } catch (e) {} }, [boost, player]);
  useEffect(() => {
    if (seek == null || !status.duration) return;
    try { player.seekTo(seek * status.duration); } catch (e) {}
  }, [seek]);

  useEffect(() => {
    if (status.error) { onError(); return; }
    if (!reported.current && status.playing && status.currentTime > 0) {
      reported.current = true;
      onHeard(clip.id);
    }
    if (status.didJustFinish) onDone();
  }, [status, clip.id, onDone, onError, onHeard]);

  const progress = Math.min(1, status.currentTime / (status.duration || clip.secs || 1));
  return <View style={styles.track}>
    <View style={{ backgroundColor: C.pri, height: 4, width: progress * 100 + '%' }} />
  </View>;
}

function Clips({ familyId, clips, t }) {
  const [selected, setSelected] = useState(null);
  const [failed, setFailed] = useState(false);
  const [heard, setHeard] = useState([]);
  const [tab, setTab] = useState('all');
  const [q, setQ] = useState('');
  const [rate, setRate] = useState(1);
  const [boost, setBoost] = useState(false);
  const [peaks, setPeaks] = useState({});
  const [seek, setSeek] = useState(null);
  const [meta, setMeta] = useState({});
  const stop = React.useCallback(() => setSelected(null), []);
  const fail = React.useCallback(() => { stop(); setFailed(true); }, [stop]);
  useEffect(() => {
    const sub = AppState.addEventListener('change', state => { if (state !== 'active') stop(); });
    return () => sub.remove();
  }, [stop]);
  useEffect(() => {
    AsyncStorage.getItem('clipmeta').then((raw) => { try { setMeta(raw ? JSON.parse(raw) : {}); } catch (e) { setMeta({}); } });
  }, []);
  function mark(id) {
    setHeard(ids => [...ids, id]);
    markSleepHeard(familyId, id).catch(() => setHeard(ids => ids.filter(x => x !== id)));
  }
  function merged(clip) {
    const loc = meta[clip.id] || {};
    return { ...clip, favorite: clip.favorite != null ? clip.favorite : !!loc.favorite, tag: clip.tag || loc.tag || '', note: clip.note || loc.note || '', heard: clip.heard || heard.includes(clip.id) };
  }
  function save(clip, patch) {
    const next = { ...meta, [clip.id]: { ...(meta[clip.id] || {}), ...patch } };
    setMeta(next);
    AsyncStorage.setItem('clipmeta', JSON.stringify(next)).catch(() => {});
    saveSleepMeta(familyId, clip.id, patch).catch(() => {});
  }
  const rows = filterClips(clips.map(merged), { tab, q });
  return (
    <Card title={t('ar.title')}>
      <Text style={[s.mute, { marginBottom: 8 }]}>{t('ar.sub')}</Text>
      <View style={[s.row, { flexWrap: 'wrap' }]}>
        {[['all', 'ar.all'], ['fav', 'ar.fav'], ['talk', 'ar.talk'], ['cough', 'ar.cough'], ['new', 'ar.fresh']].map(([id, key]) => (
          <Chip key={id} title={t(key)} on={tab === id} onPress={() => setTab(id)} />
        ))}
      </View>
      <TextInput value={q} onChangeText={setQ} placeholder={t('ar.search')} placeholderTextColor={C.mute} style={[s.input, { marginVertical: 8 }]} />
      <View style={[s.row, { flexWrap: 'wrap' }]}>
        {PLAY_RATES.map((r) => <Chip key={r} title={r + '×'} on={rate === r} onPress={() => setRate(r)} />)}
        <Chip title={boost ? t('ar.boostOn') : t('ar.boost')} on={boost} onPress={() => setBoost(!boost)} />
      </View>
      {!rows.length && <Text style={s.mute}>{clips.length ? t('ar.empty') : t('sleep.noClips')}</Text>}
      {failed && <Text accessibilityRole="alert" style={{ color: C.bad }}>{t('sleep.clipFail')}</Text>}
      {rows.map(clip => {
        const active = selected === clip.id;
        const isHeard = clip.heard;
        const at = clockTime(clip.at);
        const badge = t(isHeard ? 'sleep.heard' : 'sleep.newClip');
        const wave = peaks[clip.id] || [];
        return (
          <View key={clip.id} style={{ borderTopWidth: StyleSheet.hairlineWidth, borderColor: C.line, paddingVertical: 10 }}>
            <Pressable accessibilityRole="button"
              accessibilityLabel={[t(active ? 'sleep.stop' : 'sleep.play'), at, clip.label, badge].join(' ')}
              onPress={() => { setFailed(false); setSeek(null); setSelected(active ? null : clip.id); }}
              style={({ pressed }) => [s.row, pressed && { opacity: 0.7 }]}>
              <View style={[styles.play, active && { backgroundColor: C.pri }]}>
                <Text style={{ color: active ? C.onPri : C.ink }}>{active ? '■' : '▶'}</Text>
              </View>
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={s.btnTxt}>{at} · {formatSecs(clip.secs)}</Text>
                <Text style={s.mute}>{[clip.note || clip.label, clip.tag].filter(Boolean).join(' · ')}</Text>
              </View>
              <Pressable onPress={() => save(clip, { favorite: !clip.favorite })} hitSlop={8}>
                <Text style={{ fontSize: 20 }}>{clip.favorite ? '★' : '☆'}</Text>
              </Pressable>
              <Text style={[isHeard ? s.mute : styles.fresh, { marginLeft: 8 }]}>{badge}</Text>
            </Pressable>
            <Pressable onPress={(e) => { const w = e.nativeEvent.locationX; setSeek(seekRatio(w, 280)); setSelected(clip.id); }}
              style={{ flexDirection: 'row', alignItems: 'flex-end', height: 36, marginTop: 8 }}>
              {(wave.length ? wave : Array.from({ length: 32 }, () => 0.2)).map((p, i) => (
                <View key={i} style={{ flex: 1, marginRight: 1, height: Math.max(4, p * 36), backgroundColor: C.pri, borderRadius: 2, opacity: 0.85 }} />
              ))}
            </Pressable>
            {active && <Playback familyId={familyId} clip={clip} rate={rate} boost={boost} seek={seek} onDone={stop} onError={fail} onHeard={mark} onPeaks={(p) => setPeaks((cur) => ({ ...cur, [clip.id]: p }))} />}
            <View style={[s.row, { flexWrap: 'wrap', marginTop: 8 }]}>
              {[['gullkorn', 'ar.gold'], ['sovnsnakk', 'ar.talk'], ['hoste', 'ar.cough']].map(([id, key]) => (
                <Chip key={id} title={t(key)} on={clip.tag === id} onPress={() => save(clip, { tag: id })} />
              ))}
            </View>
            <TextInput defaultValue={clip.note} placeholder={t('ar.note')} placeholderTextColor={C.mute} style={[s.input, { marginTop: 8 }]}
              onEndEditing={(e) => save(clip, { note: String(e.nativeEvent.text || '').slice(0, 120) })} />
          </View>
        );
      })}
      <Text style={[s.mute, { marginTop: 12 }]}>{t('sleep.recHint') + ' ' + t('sleep.keptFor')}</Text>
    </Card>
  );
}

function Report({ familyId, t }) {
  const [today] = useState(() => nightStart());
  const [start, setStart] = useState(today);
  const [report, setReport] = useState(null);
  const [failed, setFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    loadSleep(familyId, start).then(data => {
      if (active) setReport({ ...data, start });
    }).catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [familyId, start, retry]);

  const nights = nightList(report?.all || [], today, report?.logAts);
  return (
    <ScrollView contentContainerStyle={[s.pad, styles.page]}>
      <Pressable accessibilityRole="button" onPress={() => router.navigate('/lists')} style={styles.back}>
        <Text style={[s.btnTxt, { color: C.pri }]}>‹ {t('tab.lists')}</Text>
      </Pressable>
      <Text style={[s.h1, { marginBottom: 14 }]}>{t('ar.title')}</Text>
      {nights.length > 1 && <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 10 }}>
        {nights.map(([key, n]) => <Chip key={key} title={nightLabel(key, today, t) + (n ? '  ' + n : '')}
          on={key === start} onPress={() => { if (key !== start) { setFailed(false); setStart(key); } }} />)}
      </ScrollView>}
      {failed ? <Card>
        <Text style={[s.txt, { marginBottom: 12 }]}>{t('err.generic')}</Text>
        <Btn title={t('sleep.retry')} onPress={() => { setFailed(false); setRetry(i => i + 1); }} />
      </Card> : report?.start !== start ? <ActivityIndicator color={C.pri} />
        : !report.log.length && !report.clips.length ? <Empty emoji="💤" text={t('sleep.noNight')} />
        : <>
          <NightSky log={report.log} count={report.clips.length} t={t} />
          <Clips familyId={familyId} clips={report.clips} t={t} />
        </>}
    </ScrollView>
  );
}

export default function Sleep() {
  const { family, t } = useFamily();
  const focused = useIsFocused();
  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      {focused && family && <Report key={family.id} familyId={family.id} t={t} />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: { maxWidth: 720, width: '100%', alignSelf: 'center' },
  back: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  sky: { backgroundColor: '#282544', padding: 20 },
  title: { flex: 1, color: '#fff5df', fontSize: 26 },
  detail: { color: '#f5eaff', fontSize: 17, marginTop: 4 },
  graph: { flexDirection: 'row', alignItems: 'flex-end', height: 94, marginVertical: 8, gap: 1, transformOrigin: 'bottom' },
  axis: { color: '#d1cdec', fontSize: 14, fontVariant: ['tabular-nums'] },
  cursor: { position: 'absolute', width: 1, height: '100%', backgroundColor: '#fff9' },
  readout: { color: '#ffe5a5', fontSize: 14, fontWeight: '600', marginTop: 6 },
  clip: { paddingVertical: 10, gap: 12, borderTopWidth: StyleSheet.hairlineWidth, borderColor: C.line },
  play: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.soft, justifyContent: 'center', alignItems: 'center' },
  fresh: { color: C.onPri, backgroundColor: C.pri, borderRadius: 12, overflow: 'hidden', paddingVertical: 4, paddingHorizontal: 10, fontWeight: '700' },
  track: { backgroundColor: C.soft, borderRadius: 2, overflow: 'hidden', marginTop: 6 },
});
