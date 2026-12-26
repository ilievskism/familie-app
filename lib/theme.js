// Farger og felles stiler: 2026, HIGH TECH men søtt. Samme uttrykk som nettversjonen (web/familie.css).
import { StyleSheet } from 'react-native';

// Lyst om dagen, kosmisk midnatt fra kl. 19. isNight() leses på nytt når Hjem lastes.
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
const DAY_C = { bg: '#F5F7FB', card: '#FFFFFF', soft: '#EEF1F8', ink: '#121826', mute: '#6B7385', line: '#E8ECF4', pri: '#4F46E5', priDark: '#4338CA', onPri: '#ffffff', star: '#F5B942', mine: '#E8E7FF', bad: '#E11D48', coral: '#FF6B57' };
const NIGHT_C = { bg: '#0B0F1A', card: '#131A2B', soft: '#1B2438', ink: '#F4F7FF', mute: '#9AA3B8', line: '#243049', pri: '#818CF8', priDark: '#6366F1', onPri: '#0B0F1A', star: '#F5C56B', mine: '#1E2750', bad: '#FB7185', coral: '#FF8A7A' };
const P = NIGHT ? NIGHT_C : DAY_C;
export const C = { ...P, blue: P.mine, ok: P.pri, plum: P.ink, field: P.card, dark: '#121826' };
export const AVATARS = ['👨', '👩', '🧔', '👱‍♀️', '👧', '👦', '🧒', '👶', '👵', '👴', '🏠', '🐶', '🦁', '🐼', '🦊', '🐱', '🦄', '🐸', '🐯', '🐻', '⚽️', '🌸'];
export const COLORS = ['#ffd9c9', '#cfe3ff', '#d6f3df', '#ffeab3', '#ead7ff', '#ffd1e3', '#c9f1f1', '#e7e7e7'];
export const STICKERS = ['❤️', '👍', '😂', '😘', '🎉', '😮', '😢', '🐶', '⚽️', '🌞', '🍕', '🙏'];

export const font = { head: undefined, headBold: undefined };

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  pad: { padding: 16, paddingBottom: 28 },
  card: {
    backgroundColor: C.card, borderRadius: 22, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: C.line,
    shadowColor: NIGHT ? '#6B8CFF' : '#121826', shadowOpacity: NIGHT ? 0.16 : 0.06, shadowRadius: 16, shadowOffset: { width: 0, height: 8 }, elevation: 3,
  },
  h1: { fontSize: 30, fontWeight: '800', letterSpacing: -0.4, color: C.plum },
  h2: { fontSize: 20, fontWeight: '700', letterSpacing: -0.3, color: C.plum, marginBottom: 10 },
  txt: { fontSize: 17, color: C.ink },
  mute: { fontSize: 14, color: C.mute },
  row: { flexDirection: 'row', alignItems: 'center' },
  input: { backgroundColor: C.soft, borderWidth: 0, borderRadius: 16, paddingHorizontal: 14, paddingVertical: 12, fontSize: 17, color: C.ink },
  btn: { backgroundColor: C.soft, borderWidth: 0, borderRadius: 16, paddingHorizontal: 16, paddingVertical: 12, alignItems: 'center', justifyContent: 'center', minHeight: 48 },
  btnPri: { backgroundColor: C.pri },
  btnTxt: { fontSize: 17, fontWeight: '700', color: C.ink },
  btnTxtPri: { color: C.onPri },
  chip: { backgroundColor: C.soft, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 6, marginBottom: 6 },
  chipOn: { backgroundColor: C.ink },
  chipTxt: { fontSize: 14, fontWeight: '600', color: C.ink },
});
