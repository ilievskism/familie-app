// Farger og felles stiler – varm, vennlig og lettlest. Samme uttrykk som nettversjonen for gamle enheter.
import { StyleSheet } from 'react-native';

export const C = {
  bg: '#fff6ec', card: '#ffffff', ink: '#1d2330', mute: '#6c7280', line: '#f0e3d4',
  pri: '#ff6a45', priDark: '#e4532f', blue: '#2f7de1', ok: '#1f9d63', bad: '#e5484d', star: '#ffb400', plum: '#3b2a5a',
};
export const AVATARS = ['👨', '👩', '🧔', '👱‍♀️', '👧', '👦', '🧒', '👶', '👵', '👴', '🏠', '🐶', '🦁', '🐼', '🦊', '🐱', '🦄', '🐸', '🐯', '🐻', '⚽️', '🌸'];
export const COLORS = ['#ffd9c9', '#cfe3ff', '#d6f3df', '#ffeab3', '#ead7ff', '#ffd1e3', '#c9f1f1', '#e7e7e7'];
export const STICKERS = ['❤️', '👍', '😂', '😘', '🎉', '😮', '😢', '🐶', '⚽️', '🌞', '🍕', '🙏'];

export const font = { head: 'Fredoka_600SemiBold', headBold: 'Fredoka_700Bold' };

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  pad: { padding: 16, paddingBottom: 40 },
  card: { backgroundColor: C.card, borderRadius: 22, padding: 16, marginBottom: 14, shadowColor: '#784f28', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  h1: { fontFamily: font.headBold, fontSize: 30, color: C.plum },
  h2: { fontFamily: font.head, fontSize: 20, color: C.plum, marginBottom: 10 },
  txt: { fontSize: 17, color: C.ink },
  mute: { fontSize: 14, color: C.mute },
  row: { flexDirection: 'row', alignItems: 'center' },
  input: { backgroundColor: '#fff', borderWidth: 2, borderColor: C.line, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 11, fontSize: 17, color: C.ink },
  btn: { backgroundColor: C.card, borderWidth: 2, borderColor: C.line, borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12, alignItems: 'center', justifyContent: 'center', minHeight: 48 },
  btnPri: { backgroundColor: C.pri, borderColor: C.pri },
  btnTxt: { fontSize: 17, fontWeight: '600', color: C.ink },
  btnTxtPri: { color: '#fff' },
  chip: { backgroundColor: '#f3e7da', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 6, marginBottom: 6 },
  chipOn: { backgroundColor: C.pri },
  chipTxt: { fontSize: 14, fontWeight: '600', color: C.ink },
});
