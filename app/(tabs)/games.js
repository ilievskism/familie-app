// Familie-arkade: Snake og Ping Pong, med lokale og delte rekorder.
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFamily } from '../../lib/family';
import { supabase } from '../../lib/supabase';
import { C, s } from '../../lib/theme';
import { Btn, Card, Chip } from '../../components/ui';
import { SNAKE_COLS, SNAKE_ROWS, mergeLocalScore, pongAi, pongPaddle, pongStart, pongStep, snakeStart, snakeStep, snakeTurn, swipeDir, topScores } from '../../lib/games';

export default function Games() {
  const { t, family, me, members } = useFamily();
  const [mode, setMode] = useState('menu');
  const [game, setGame] = useState('snake');
  const [diff, setDiff] = useState('kid');
  const [pongMode, setPongMode] = useState('1p');
  const [snake, setSnake] = useState(() => snakeStart());
  const [pong, setPong] = useState(() => pongStart('1p', 'kid'));
  const [scores, setScores] = useState([]);
  const [localOnly, setLocalOnly] = useState(false);
  const snakeRef = useRef(snake);
  const pongRef = useRef(pong);
  snakeRef.current = snake;
  pongRef.current = pong;

  const load = async () => {
    const raw = await AsyncStorage.getItem('gscores');
    const local = raw ? JSON.parse(raw) : [];
    if (!family) { setScores(local); setLocalOnly(true); return; }
    const { data, error } = await supabase.from('game_scores').select('*').eq('family_id', family.id).order('score', { ascending: false }).limit(40);
    if (error) { setScores(local); setLocalOnly(true); }
    else { setScores(data || []); setLocalOnly(false); }
  };
  useEffect(() => { load(); }, [family && family.id]);

  const save = async (g, score) => {
    const row = { family_id: family && family.id, member_id: me && me.id, game: g, score, created_at: new Date().toISOString() };
    const raw = await AsyncStorage.getItem('gscores');
    const next = mergeLocalScore(raw ? JSON.parse(raw) : [], row);
    await AsyncStorage.setItem('gscores', JSON.stringify(next));
    if (family) {
      const { error } = await supabase.from('game_scores').insert({ family_id: family.id, member_id: me.id, game: g, score });
      if (error) setLocalOnly(true);
      else load();
    }
  };

  useEffect(() => {
    if (mode !== 'play') return undefined;
    let raf, last = 0, acc = 0;
    const loop = (ts) => {
      if (!last) last = ts;
      acc += ts - last; last = ts;
      if (game === 'snake') {
        const cur = snakeRef.current;
        if (cur.alive && acc >= cur.speed) {
          acc = 0;
          const next = snakeStep(cur);
          snakeRef.current = next; setSnake(next);
          if (!next.alive) { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {}); save('snake', next.score); }
        }
      } else if (acc >= 16) {
        acc = 0;
        let cur = pongRef.current;
        if (pongMode === '1p') cur = pongAi(cur);
        const next = pongStep(cur);
        pongRef.current = next; setPong(next);
        if (next.over && !cur.over) save('pong', Math.max(next.scoreL, next.scoreR));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mode, game, pongMode]);

  const nameOf = (id) => (members.find((m) => m.id === id) || {}).name || t('ga.crown');
  const start = (g) => {
    setGame(g); setMode('play');
    if (g === 'snake') { const s0 = snakeStart(); snakeRef.current = s0; setSnake(s0); }
    else { const p0 = pongStart(pongMode, diff); pongRef.current = p0; setPong(p0); }
  };

  return (
    <SafeAreaView style={s.screen} edges={['top']}>
      <ScrollView contentContainerStyle={[s.pad, { maxWidth: 720, width: '100%', alignSelf: 'center' }]}>
        <Pressable onPress={() => router.navigate('/lists')} style={{ minHeight: 44, justifyContent: 'center' }}>
          <Text style={[s.btnTxt, { color: C.pri }]}>‹ {t('tab.lists')}</Text>
        </Pressable>
        <Text style={s.h1}>{t('ga.title')}</Text>
        <Text style={[s.mute, { marginBottom: 12 }]}>{t('ga.sub')}</Text>
        {mode === 'menu' ? <>
          <Pressable onPress={() => start('snake')}><Card><Text style={s.h2}>{t('ga.snake')}</Text><Text style={s.mute}>{t('ga.wait')}</Text></Card></Pressable>
          <Pressable onPress={() => start('pong')}><Card><Text style={s.h2}>{t('ga.pong')}</Text><Text style={s.mute}>{t('ga.one')} · {t('ga.two')}</Text></Card></Pressable>
          {['snake', 'pong'].map((g) => (
            <Card key={g} title={t('ga.top') + ' · ' + t(g === 'snake' ? 'ga.snake' : 'ga.pong')}>
              {localOnly ? <Text style={s.mute}>{t('ga.local')}</Text> : null}
              {topScores(scores, g, 3).map((r, i) => <Text key={r.id || i} style={s.txt}>{(i === 0 ? '👑 ' : (i + 1) + '. ') + nameOf(r.member_id) + '  ' + r.score}</Text>)}
            </Card>
          ))}
        </> : <>
          {game === 'pong' ? <View style={[s.row, { flexWrap: 'wrap' }]}>
            <Chip title={t('ga.one')} on={pongMode === '1p'} onPress={() => { setPongMode('1p'); const p0 = pongStart('1p', diff); setPong(p0); }} />
            <Chip title={t('ga.two')} on={pongMode === '2p'} onPress={() => { setPongMode('2p'); const p0 = pongStart('2p', diff); setPong(p0); }} />
            {pongMode === '1p' ? <>
              <Chip title={t('ga.kid')} on={diff === 'kid'} onPress={() => { setDiff('kid'); setPong(pongStart('1p', 'kid')); }} />
              <Chip title={t('ga.pro')} on={diff === 'pro'} onPress={() => { setDiff('pro'); setPong(pongStart('1p', 'pro')); }} />
            </> : null}
          </View> : null}
          {game === 'snake' ? <SnakeBoard snake={snake} onTurn={(d) => setSnake((cur) => snakeTurn(cur, d))} /> : <PongBoard pong={pong} two={pongMode === '2p'} onPad={(side, y) => setPong((cur) => pongPaddle(cur, side, y))} />}
          <Btn title={t('ga.again')} primary onPress={() => start(game)} />
          <View style={{ height: 8 }} />
          <Btn title={t('set.close')} onPress={() => setMode('menu')} />
        </>}
      </ScrollView>
    </SafeAreaView>
  );
}

function SnakeBoard({ snake, onTurn }) {
  const start = useRef({ x: 0, y: 0 });
  return (
    <View>
      <Text style={[s.h2, { textAlign: 'center' }]}>{snake.score}</Text>
      <View
        onStartShouldSetResponder={() => true}
        onResponderGrant={(e) => { start.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY }; }}
        onResponderRelease={(e) => { const d = swipeDir(e.nativeEvent.pageX - start.current.x, e.nativeEvent.pageY - start.current.y); if (d) onTurn(d); }}
        style={{ backgroundColor: '#070B14', borderRadius: 18, padding: 6, aspectRatio: 1 }}
      >
        {Array.from({ length: SNAKE_ROWS }).map((_, y) => (
          <View key={y} style={{ flex: 1, flexDirection: 'row' }}>
            {Array.from({ length: SNAKE_COLS }).map((__, x) => {
              const i = snake.snake.findIndex((p) => p.x === x && p.y === y);
              const food = snake.food.x === x && snake.food.y === y;
              return <View key={x} style={{ flex: 1, margin: 1, borderRadius: 3, backgroundColor: food ? (snake.food.gold ? '#F5C56B' : '#FF8A7A') : i === 0 ? '#A5B4FC' : i > 0 ? '#4F46E5' : '#10182A' }} />;
            })}
          </View>
        ))}
      </View>
      <View style={{ alignItems: 'center', marginVertical: 10 }}>
        <Pressable onPress={() => onTurn({ x: 0, y: -1 })} style={pad}><Text style={padTxt}>▲</Text></Pressable>
        <View style={{ flexDirection: 'row' }}>
          <Pressable onPress={() => onTurn({ x: -1, y: 0 })} style={pad}><Text style={padTxt}>◀</Text></Pressable>
          <Pressable onPress={() => onTurn({ x: 1, y: 0 })} style={pad}><Text style={padTxt}>▶</Text></Pressable>
        </View>
        <Pressable onPress={() => onTurn({ x: 0, y: 1 })} style={pad}><Text style={padTxt}>▼</Text></Pressable>
      </View>
      {!snake.alive ? <Text style={[s.h2, { textAlign: 'center' }]}>{snake.score}</Text> : null}
    </View>
  );
}

function PongBoard({ pong, two, onPad }) {
  return (
    <View
      onStartShouldSetResponder={() => true}
      onResponderMove={(e) => {
        const y = Math.max(0, Math.min(1, e.nativeEvent.locationY / 280));
        if (two && y < 0.5) onPad('left', y * 2);
        else if (two) onPad('right', (y - 0.5) * 2);
        else onPad('left', y);
      }}
      style={{ height: 280, backgroundColor: '#070B14', borderRadius: 18, marginVertical: 10, overflow: 'hidden' }}
    >
      <Text style={{ color: '#fff', textAlign: 'center', marginTop: 8, fontWeight: '800' }}>{pong.scoreL} – {pong.scoreR}</Text>
      <View style={{ position: 'absolute', left: 8, top: pong.left * 280 - 28, width: 10, height: 56, backgroundColor: '#818CF8', borderRadius: 6 }} />
      <View style={{ position: 'absolute', right: 8, top: pong.right * 280 - 28, width: 10, height: 56, backgroundColor: '#818CF8', borderRadius: 6 }} />
      <View style={{ position: 'absolute', left: pong.ball.x * 300, top: pong.ball.y * 280, width: 14, height: 14, borderRadius: 7, backgroundColor: '#F5C56B' }} />
    </View>
  );
}

const pad = { width: 56, height: 44, margin: 3, borderRadius: 12, backgroundColor: C.soft, alignItems: 'center', justifyContent: 'center' };
const padTxt = { fontSize: 18, color: C.ink };
