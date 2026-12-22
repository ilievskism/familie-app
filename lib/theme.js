// Farger og felles stiler – plommemørk, varm tekst, korall og gull. Samme uttrykk som nettversjonen (web/familie.css).
import { StyleSheet } from 'react-native';

export const C = {
  bg: '#191522', card: '#2d2437', ink: '#fff3e7', mute: '#b5a9bd', line: '#43374f',
  pri: '#ff786d', priDark: '#e65f55', onPri: '#2b0f12', blue: '#bfa8ff', ok: '#ffd166', bad: '#ff8f86', star: '#ffd166', plum: '#fff3e7',
  field: '#191522', soft: '#3d324a', dark: '#191522',
};
export const AVATARS = ['👨', '👩', '🧔', '👱‍♀️', '👧', '👦', '🧒', '👶', '👵', '👴', '🏠', '🐶', '🦁', '🐼', '🦊', '🐱', '🦄', '🐸', '🐯', '🐻', '⚽️', '🌸'];
export const COLORS = ['#ffd9c9', '#cfe3ff', '#d6f3df', '#ffeab3', '#ead7ff', '#ffd1e3', '#c9f1f1', '#e7e7e7'];
export const STICKERS = ['❤️', '👍', '😂', '😘', '🎉', '😮', '😢', '🐶', '⚽️', '🌞', '🍕', '🙏'];

export const font = { head: 'BricolageGrotesque_700Bold', headBold: 'BricolageGrotesque_800ExtraBold' };

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  pad: { padding: 16, paddingBottom: 40 },
  card: { backgroundColor: C.card, borderRadius: 22, padding: 16, marginBottom: 14, },
  h1: { fontFamily: font.headBold, fontSize: 30, color: C.plum },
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
