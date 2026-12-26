// Farger og felles stiler: varme papirtoner og myk antikva. Samme uttrykk som nettversjonen (web/familie.css).
import { StyleSheet } from 'react-native';

// Lyst om dagen, varmt mørkt fra kl. 19. isNight() leses på nytt når Hjem lastes.
export function isNight(date) {
  const hour = (date || new Date()).getHours();
  return hour >= 19 || hour < 7;
}
export let NIGHT = isNight();
export function refreshNight() {
  const n = isNight();
  if (n === NIGHT) return NIGHT;
  NIGHT = n;
  const pal = n ? NIGHT_C : DAY_C;
  Object.assign(C, pal, { blue: pal.mine, ok: pal.pri, plum: pal.ink, field: pal.card });
  return NIGHT;
}
const DAY_C = { bg: '#f8f4ec', card: '#fffdf8', soft: '#efe8db', ink: '#2b2622', mute: '#746a5e', line: '#e4dbcb', pri: '#b85838', priDark: '#9c4629', onPri: '#ffffff', star: '#d99a2b', mine: '#e9e0cf', bad: '#b3362b' };
const NIGHT_C = { bg: '#211d1a', card: '#2c2723', soft: '#3a342e', ink: '#f3ece0', mute: '#aca193', line: '#3f3831', pri: '#dd8765', priDark: '#c97350', onPri: '#2a130b', star: '#e8b04b', mine: '#453d35', bad: '#ff8f86' };
const P = NIGHT ? NIGHT_C : DAY_C;
export const C = { ...P, blue: P.mine, ok: P.pri, plum: P.ink, field: P.card, dark: '#2b2622' };
export const AVATARS = ['👨', '👩', '🧔', '👱‍♀️', '👧', '👦', '🧒', '👶', '👵', '👴', '🏠', '🐶', '🦁', '🐼', '🦊', '🐱', '🦄', '🐸', '🐯', '🐻', '⚽️', '🌸'];
export const COLORS = ['#ffd9c9', '#cfe3ff', '#d6f3df', '#ffeab3', '#ead7ff', '#ffd1e3', '#c9f1f1', '#e7e7e7'];
export const STICKERS = ['❤️', '👍', '😂', '😘', '🎉', '😮', '😢', '🐶', '⚽️', '🌞', '🍕', '🙏'];

export const font = { head: 'SourceSerif4_500Medium', headBold: 'SourceSerif4_500Medium' };

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  pad: { padding: 14, paddingBottom: 28 },
  card: { backgroundColor: C.card, borderRadius: 20, padding: 15, marginBottom: 12, borderWidth: 1, borderColor: C.line },
  h1: { fontFamily: font.headBold, fontSize: 28, color: C.plum },
  h2: { fontFamily: font.head, fontSize: 20, color: C.plum, marginBottom: 10 },
  txt: { fontSize: 17, color: C.ink },
  mute: { fontSize: 14, color: C.mute },
  row: { flexDirection: 'row', alignItems: 'center' },
  input: { backgroundColor: C.field, borderWidth: 2, borderColor: C.line, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 11, fontSize: 17, color: C.ink },
  btn: { backgroundColor: C.soft, borderWidth: 2, borderColor: C.soft, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, alignItems: 'center', justifyContent: 'center', minHeight: 48 },
  btnPri: { backgroundColor: C.pri, borderColor: C.pri },
  btnTxt: { fontSize: 17, fontWeight: '600', color: C.ink },
  btnTxtPri: { color: C.onPri },
  chip: { backgroundColor: C.soft, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 6, marginBottom: 6 },
  chipOn: { backgroundColor: C.ink },
  chipTxt: { fontSize: 14, fontWeight: '600', color: C.ink },
});
