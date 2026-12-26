// Himmelen i kveld – én ting å lete etter før leggetid.
// Regnestykkene ligger i lib/sky.js (samme som nettversjonen). Kompasset bruker
// expo-location (MIT), haptikk expo-haptics (MIT), grafikken react-native-svg (MIT).
// Skydekke fra Open-Meteo (CC BY 4.0) – samme kilde som været ellers i appen.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, Animated, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useIsFocused } from 'expo-router';
import Svg, { Circle, Line, Path, G, Text as SvgText } from 'react-native-svg';
import * as Location from 'expo-location';
import * as Haptics from 'expo-haptics';
import { useFamily } from '../../lib/family';
import { OBJECTS, best, darkness, look, moonPhase, objectFact, objectName } from '../../lib/sky';
import { C, s } from '../../lib/theme';
import { Card, Chip, Empty } from '../../components/ui';
import { Photo, skyKey } from '../../components/Photo';
import Hunt from '../../components/Hunt';
import { huntCount, huntFind, huntPlanets, huntRow } from '../../lib/hunt';
import { OBJECTS as SKYOBJ } from '../../lib/sky';

const OHRID = { lat: 41.1172, lon: 20.8016 };
const OSLO = { lat: 59.91, lon: 10.75 };
const SKY_BG = '#0d1020';
const GOLD = '#ffd98a';
const HIT = '#74e8a6';
const PHOTOS = {
  andromeda: require('../../assets/sky/andromeda.jpg'),
  nordamerika: require('../../assets/sky/nordamerika.jpg'),
};

const norm360 = (d) => ((d % 360) + 360) % 360;
const clock = (d) => ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);
const dayNum = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const DIRS = ['sky.n', 'sky.ne', 'sky.e', 'sky.se', 'sky.s', 'sky.sw', 'sky.w', 'sky.nw'];
const dirName = (az, t) => t(DIRS[Math.round(norm360(az) / 45) % 8]);
// En knyttneve på strak arm dekker omtrent ti grader av himmelen
const fists = (alt, t) => { const n = Math.max(1, Math.round(alt / 10)); return n === 1 ? t('sky.fist') : t('sky.fists', { n }); };

// Ett gjennomløp av natta: høyde og retning for hele katalogen
function scanNight(lat, lon, now) {
  const dark = darkness(lat, lon, now);
  const list = OBJECTS.map((o) => ({ o, top: null, from: null, to: null }));
  if (!dark) return { dark: null, list };
  const step = 20 * 60000;
  const n = Math.round((dark.end.getTime() - dark.start.getTime()) / step);
  for (let i = 0; i <= n; i++) {
    const at = new Date(dark.start.getTime() + i * step);
    for (const row of list) {
      const r = look(row.o.id, lat, lon, at);
      if (!row.top || r.alt > row.top.alt) row.top = { alt: r.alt, az: r.az, at };
      if (r.alt >= 15) { if (!row.from) row.from = at; row.to = at; }
    }
  }
  return { dark, list };
}

function cloudText(cloud, t) {
  if (cloud == null) return '';
  return cloud < 30 ? t('sky.clear') : cloud < 70 ? t('sky.some') : t('sky.cloudy');
}

// Kompassrose sett ovenfra. Pila snurrer med telefonen når kompasset er på.
function Rose({ az, heading, t }) {
  const turn = heading == null ? 0 : -heading;
  const a = norm360(az);
  const x = 70 + 46 * Math.sin((a * Math.PI) / 180);
  const y = 70 - 46 * Math.cos((a * Math.PI) / 180);
  const hit = heading != null && Math.min(norm360(a - heading), norm360(heading - a)) < 12;
  const col = hit ? HIT : GOLD;
  return (
    <Svg width={140} height={140} viewBox="0 0 140 140">
      <Circle cx="70" cy="70" r="58" fill="rgba(130,160,255,0.07)" stroke="rgba(150,175,255,0.35)" strokeWidth="1.4" />
      <Circle cx="70" cy="70" r="38" fill="none" stroke="rgba(150,175,255,0.18)" strokeWidth="1" />
      <Line x1="70" y1="12" x2="70" y2="128" stroke="rgba(150,175,255,0.18)" strokeWidth="1" />
      <Line x1="12" y1="70" x2="128" y2="70" stroke="rgba(150,175,255,0.18)" strokeWidth="1" />
      {[['sky.cN', 70, 21], ['sky.cE', 125, 75], ['sky.cS', 70, 134], ['sky.cW', 15, 75]].map(([k, tx, ty]) => (
        <SvgText key={k} x={tx} y={ty} fill="#9aa5d6" fontSize="13" fontWeight="700" textAnchor="middle">{t(k)}</SvgText>
      ))}
      <G rotation={turn} origin="70, 70">
        <Line x1="70" y1="70" x2={x} y2={y} stroke={col} strokeWidth="3.4" strokeLinecap="round" />
        <Circle cx={x} cy={y} r="7" fill={col} />
      </G>
      <Circle cx="70" cy="70" r="4" fill="#9aa5d6" />
    </Svg>
  );
}

// Høydemåler sett fra siden
function AltMeter({ alt }) {
  const a = Math.max(0, Math.min(90, alt));
  const x = 16 + 104 * Math.cos((a * Math.PI) / 180);
  const y = 118 - 104 * Math.sin((a * Math.PI) / 180);
  return (
    <Svg width={140} height={140} viewBox="0 0 140 140">
      <Path d="M16 118 A104 104 0 0 1 120 14" fill="none" stroke="rgba(150,175,255,0.3)" strokeWidth="1.4" />
      <Line x1="16" y1="118" x2="128" y2="118" stroke="rgba(150,175,255,0.45)" strokeWidth="1.6" />
      <Line x1="16" y1="118" x2={x} y2={y} stroke={GOLD} strokeWidth="3.4" strokeLinecap="round" />
      <Circle cx={x} cy={y} r="7" fill={GOLD} />
      <SvgText x="74" y="136" fill="#9aa5d6" fontSize="13" fontWeight="700" textAnchor="middle">{Math.round(alt) + '°'}</SvgText>
    </Svg>
  );
}

// Knappene på det mørke himmelkortet har egne farger, så teksten er lesbar
// både i lys og mørk drakt (den vanlige Btn følger appens drakt).
function SkyBtn({ title, onPress, bg, fg, style }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button"
      style={({ pressed }) => [styles.skyBtn, { backgroundColor: bg }, { opacity: pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }, style]}>
      <Text style={{ fontSize: 17, fontWeight: '600', color: fg }}>{title}</Text>
    </Pressable>
  );
}

function Twinkle({ emoji }) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(v, { toValue: 1, duration: 1700, useNativeDriver: true }),
      Animated.timing(v, { toValue: 0, duration: 1700, useNativeDriver: true }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [v]);
  const scale = v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.09] });
  return <Animated.Text style={[styles.emoji, { opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.92, 1] }), transform: [{ scale }] }]}>{emoji}</Animated.Text>;
}

function Tonight({ t, lang, kids, giveStar, ownPhotos, finds, members, familyId, memberId, saveFind }) {
  const [place, setPlace] = useState('here');
  const [geo, setGeo] = useState(null);
  const [denied, setDenied] = useState(false);
  const [skip, setSkip] = useState(0);
  const [asking, setAsking] = useState(false);
  const [cloud, setCloud] = useState(null);
  const [heading, setHeading] = useState(null);
  const [tick, setTick] = useState(0);
  const [want, setWant] = useState('');
  const [huntNew, setHuntNew] = useState('');
  const wasHit = useRef(false);

  // Posisjon: bare til å regne ut hvor ting står, og hente skydekket der dere er
  useEffect(() => {
    let on = true;
    Location.getForegroundPermissionsAsync()
      .then((p) => (p.granted ? p : Location.requestForegroundPermissionsAsync()))
      .then((p) => {
        if (!on) return null;
        if (!p.granted) { setDenied(true); return null; }
        return Location.getLastKnownPositionAsync().then((l) => l || Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low }));
      })
      .then((l) => { if (on && l) setGeo({ lat: +l.coords.latitude.toFixed(4), lon: +l.coords.longitude.toFixed(4) }); })
      .catch(() => { if (on) setDenied(true); });
    return () => { on = false; };
  }, []);

  // Regn på nytt hvert tiende minutt, så «akkurat nå» stemmer
  useEffect(() => {
    const h = setInterval(() => setTick((n) => n + 1), 600000);
    return () => clearInterval(h);
  }, []);

  const spot = place === 'ohrid' ? OHRID : geo || OSLO;
  const guess = place !== 'ohrid' && !geo;
  const now = useMemo(() => new Date(), [tick]);
  const scan = useMemo(() => scanNight(spot.lat, spot.lon, now), [spot.lat, spot.lon, now]);

  // Skydekke time for time
  useEffect(() => {
    let on = true;
    setCloud(null);
    fetch('https://api.open-meteo.com/v1/forecast?latitude=' + spot.lat + '&longitude=' + spot.lon + '&hourly=cloud_cover&forecast_days=2&timeformat=unixtime&timezone=UTC')
      .then((r) => r.json())
      .then((d) => { if (on && d && d.hourly) setCloud(d.hourly); })
      .catch(() => {});
    return () => { on = false; };
  }, [spot.lat, spot.lon]);

  const pick = useMemo(() => {
    if (want) {
      const hit = scan.list.find((r) => r.from && skyKey(r.o) === want);
      if (hit) return hit;
    }
    const ok = scan.list.filter((r) => r.from && r.top.alt >= 20);
    if (ok.length) return ok[(dayNum() + skip) % ok.length];
    return scan.list.reduce((a, b) => (a && a.top && a.top.alt >= (b.top ? b.top.alt : -99) ? a : b), null);
  }, [scan, skip, want]);

  const rememberFind = (o) => {
    if (!o || !familyId || !memberId) return;
    const key = skyKey(o);
    if (huntFind(finds, key)) return;
    const beforeP = huntPlanets(finds);
    const beforeN = huntCount(finds);
    saveFind(huntRow(familyId, memberId, o, lang)).then(() => {
      setHuntNew(key);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      setTimeout(() => setHuntNew(''), 1800);
      const next = (finds || []).concat([{ sky_key: key }]);
      if (huntCount(next) >= SKYOBJ.length && beforeN < SKYOBJ.length) return;
      if (huntPlanets(next).n >= beforeP.tot && beforeP.n < beforeP.tot) return;
    }).catch(() => {});
  };

  const nowAt = pick ? look(pick.o.id, spot.lat, spot.lon, now) : null;
  const showAz = nowAt && nowAt.alt > 2 ? nowAt.az : pick && pick.top ? pick.top.az : 0;
  const showAlt = nowAt && nowAt.alt > 2 ? nowAt.alt : pick && pick.top ? pick.top.alt : 0;
  const isDark = !!scan.dark && now >= scan.dark.start && now <= scan.dark.end;

  // Ekte kompass: pila peker mens man snur seg, og det kiler når man treffer
  const compassSub = useRef(null);
  const startCompass = useCallback(() => {
    Location.watchHeadingAsync((h) => {
      setHeading(h.trueHeading >= 0 ? h.trueHeading : h.magHeading);
    }).then((sub) => { compassSub.current = sub; }).catch(() => {});
  }, []);
  // Skru av kompasset når skjermen lukkes, så det ikke tapper batteri
  useEffect(() => () => { if (compassSub.current) compassSub.current.remove(); }, []);

  const hit = heading != null && Math.min(norm360(showAz - heading), norm360(heading - showAz)) < 12;
  useEffect(() => {
    if (hit && !wasHit.current) Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    wasHit.current = hit;
  }, [hit]);

  let cloudTxt = '';
  if (cloud && cloud.time && pick && pick.top) {
    const want = Math.round(pick.top.at.getTime() / 1000);
    let bi = -1, bd = 1e12;
    cloud.time.forEach((v, i) => { const d = Math.abs(v - want); if (d < bd) { bd = d; bi = i; } });
    if (bi >= 0 && bd <= 5400) cloudTxt = cloudText(cloud.cloud_cover[bi], t);
  }

  const places = (
    <Card style={{ marginTop: 2 }}>
      <Text style={s.mute}>{t('sky.where')}</Text>
      <View style={[s.row, { flexWrap: 'wrap', marginTop: 8 }]}>
        <Chip title={t('sky.here')} on={place === 'here'} onPress={() => setPlace('here')} />
        <Chip title={t('sky.ohrid')} on={place === 'ohrid'} onPress={() => setPlace('ohrid')} />
      </View>
      {guess && denied ? <Text style={[s.mute, { marginTop: 6 }]}>{t('sky.noGeo')}</Text> : null}
    </Card>
  );

  const hunt = (
    <Hunt t={t} lang={lang} finds={finds} members={members} scan={scan} huntNew={huntNew}
      onHunt={(key) => { setWant(key); setSkip(0); setAsking(false); }} />
  );

  if (!scan.dark) {
    return <>
      <View style={styles.hero}><Text style={styles.heroMute}>{t('sky.title')}</Text><Text style={styles.emoji}>☀️</Text>
        <Text style={styles.heroName}>{t('sky.light')}</Text></View>
      {hunt}
      {places}
    </>;
  }
  if (!pick || !pick.top) return <><Empty emoji="🔭" text={t('sky.nothing')} />{hunt}</>;

  // Har familien tatt bilde av dette selv, vinner deres eget over det som følger med appen
  const own = (ownPhotos || []).find((p) => p.sky_object === skyKey(pick.o)) || null;

  const mp = moonPhase(now);
  const moonEmoji = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'][Math.round(mp.age * 8) % 8];
  const moonNow = look('moon', spot.lat, spot.lon, now);

  const others = scan.list
    .filter((r) => r !== pick && r.from)
    .map((r) => ({ ...r, nowAt: isDark ? look(r.o.id, spot.lat, spot.lon, now) : null }))
    .map((r) => ({ ...r, live: r.nowAt && r.nowAt.alt >= 10 ? r.nowAt : null }))
    .sort((a, b) => (b.live ? b.live.alt + 1000 : b.top.alt) - (a.live ? a.live.alt + 1000 : a.top.alt));

  return (
    <>
      <View style={styles.hero}>
        <Text style={styles.heroMute}>{t('sky.title') + (cloudTxt ? ' · ' + cloudTxt : '')}</Text>
        <Twinkle emoji={pick.o.e} />
        <Text style={styles.heroName}>{objectName(pick.o, lang)}</Text>
        {pick.from ? (
          <>
            <Text style={styles.where}>
              {t('sky.look') + ' '}<Text style={styles.gold}>{dirName(showAz, t)}</Text>{', '}
              <Text style={styles.gold}>{Math.round(showAlt) + '°'}</Text>{' ' + t('sky.above') + ' – ' + fists(showAlt, t)}
            </Text>
            <View style={[s.row, { justifyContent: 'center' }]}>
              <Rose az={showAz} heading={heading} t={t} />
              <AltMeter alt={showAlt} />
            </View>
            <Text style={styles.heroMute}>
              {(nowAt && nowAt.alt >= 15 && isDark ? t('sky.upNow') + ' · ' : '')
                + t('sky.vis', { from: clock(pick.from), to: clock(pick.to) })
                + ' · ' + t('sky.best', { time: clock(pick.top.at) })}
            </Text>
            {!isDark && <Text style={styles.heroMute}>{t('sky.darkAt', { time: clock(scan.dark.start) })}</Text>}
            {heading == null
              ? <SkyBtn title={t('sky.compass')} bg="rgba(130,160,255,0.16)" fg="#dfe4ff" style={{ alignSelf: 'stretch', marginTop: 10 }} onPress={startCompass} />
              : <Text style={[styles.turn, hit && { color: HIT }]}>{hit ? t('sky.found') : t('sky.turn')}</Text>}
          </>
        ) : <Text style={styles.where}>{t('sky.low')}</Text>}
        <Text style={styles.fact}>{objectFact(pick.o, lang)}</Text>
        {own ? (
          <>
            <Text style={[styles.heroMute, { marginTop: 10 }]}>{'\uD83D\uDCF7 ' + t('al.ours')}</Text>
            <Photo path={own.image_path} style={styles.photo} />
          </>
        ) : pick.o.photo && PHOTOS[pick.o.photo] ? (
          <>
            <Text style={[styles.heroMute, { marginTop: 10 }]}>{t('sky.ours')}</Text>
            <Image source={PHOTOS[pick.o.photo]} style={styles.photo} resizeMode="cover" accessibilityLabel={objectName(pick.o, lang)} />
          </>
        ) : null}
        {want && skyKey(pick.o) === want ? (
          <Text style={styles.heroMute}>🎯 {t('hu.want')} {objectName(pick.o, lang)} · <Text onPress={() => setWant('')} style={{ color: '#9fe8c0', fontWeight: '700' }}>{t('hu.wantOff')}</Text></Text>
        ) : null}
        <View style={[s.row, { marginTop: 12 }]}>
          <SkyBtn title={'🔄 ' + t('sky.next')} bg="rgba(130,160,255,0.16)" fg="#dfe4ff" style={{ flex: 1, marginRight: 8 }}
            onPress={() => { setSkip((n) => n + 1); setAsking(false); setWant(''); }} />
          <SkyBtn title={'✨ ' + t('sky.seen')} bg={GOLD} fg="#2a1c05" style={{ flex: 1 }}
            onPress={() => { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {}); rememberFind(pick.o); if (kids.length) setAsking(true); }} />
        </View>
        {asking && kids.length ? (
          <View style={styles.askBox}>
            <Text style={styles.heroMute}>{t('sky.seenWho')}</Text>
            <View style={[s.row, { flexWrap: 'wrap', marginTop: 8 }]}>
              {kids.map((k) => (
                <Chip key={k.id} title={k.avatar + ' ' + k.name}
                  onPress={() => { setAsking(false); giveStar(k.id, 1, '🔭 ' + objectName(pick.o, lang)); Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {}); }} />
              ))}
            </View>
          </View>
        ) : null}
      </View>

      {hunt}

      <Card title={t('sky.moon')}>
        <View style={s.row}>
          <Text style={{ fontSize: 40, width: 56, textAlign: 'center' }}>{moonEmoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.btnTxt}>{t('sky.lit', { n: Math.round(mp.lit * 100) })}</Text>
            <Text style={s.mute}>{mp.waxing ? t('sky.wax') : t('sky.wane')}</Text>
          </View>
        </View>
        <Text style={[s.mute, { marginTop: 8 }]}>
          {moonNow.alt > 0 ? t('sky.moonUp', { alt: Math.round(moonNow.alt), dir: dirName(moonNow.az, t) }) : t('sky.moonDown')}
        </Text>
      </Card>

      <Card title={t('sky.more')}>
        {!others.length && <Text style={s.mute}>{t('sky.nothing')}</Text>}
        {others.map((r) => (
          <View key={objectName(r.o, lang)} style={[s.row, styles.item]}>
            <Text style={{ fontSize: 26, width: 40, textAlign: 'center' }}>{r.o.e}</Text>
            <View style={{ flex: 1 }}>
              <Text style={s.btnTxt}>{objectName(r.o, lang)}</Text>
              <Text style={s.mute}>
                {r.live ? dirName(r.live.az, t) + ' · ' + Math.round(r.live.alt) + '° · ' + t('sky.rightNow')
                  : t('sky.best', { time: clock(r.top.at) }) + ' · ' + dirName(r.top.az, t) + ' ' + Math.round(r.top.alt) + '°'}
              </Text>
            </View>
          </View>
        ))}
      </Card>
      {places}
    </>
  );
}

export default function Sky() {
  const { family, t, lang, members, me, act, album_photos: ownPhotos, sky_finds: finds } = useFamily();
  const focused = useIsFocused();
  const kids = members.filter((m) => m.role === 'kid');
  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 720, width: '100%', alignSelf: 'center' }]}>
        <Pressable accessibilityRole="button" onPress={() => router.navigate('/lists')} style={styles.back}>
          <Text style={[s.btnTxt, { color: C.pri }]}>‹ {t('tab.lists')}</Text>
        </Pressable>
        <Text style={[s.h1, { marginBottom: 14 }]}>{t('sky.tab')}</Text>
        {focused && family
          ? <Tonight key={family.id} t={t} lang={lang} kids={kids} giveStar={act.giveStar} ownPhotos={ownPhotos}
              finds={finds} members={members} familyId={family.id} memberId={me && me.id} saveFind={act.saveFind} />
          : <ActivityIndicator color={C.pri} />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  back: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  hero: { backgroundColor: SKY_BG, borderRadius: 22, padding: 18, marginBottom: 14, alignItems: 'center' },
  heroMute: { color: '#a7b0d8', fontSize: 14, textAlign: 'center', marginTop: 4 },
  emoji: { fontSize: 50, marginTop: 6 },
  heroName: { fontSize: 25, color: '#fff', textAlign: 'center', marginTop: 2, marginBottom: 6 },
  where: { fontSize: 17, lineHeight: 24, color: '#dfe4ff', textAlign: 'center', marginBottom: 8 },
  gold: { color: GOLD, fontWeight: '700' },
  fact: { fontSize: 15, lineHeight: 22, color: '#c3cbf0', marginTop: 12, alignSelf: 'stretch' },
  skyBtn: { borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, alignItems: 'center', justifyContent: 'center', minHeight: 48 },
  turn: { color: '#9fe8c0', fontSize: 15, fontWeight: '600', marginTop: 10, textAlign: 'center' },
  photo: { width: '100%', height: 190, borderRadius: 18, marginTop: 8 },
  askBox: { alignSelf: 'stretch', backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 16, padding: 12, marginTop: 12 },
  item: { paddingVertical: 10, borderTopWidth: StyleSheet.hairlineWidth, borderColor: C.line },
});
