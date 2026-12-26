// Samme 24 oppdrag som CH i web/app.js. Dagens indeks: Date.UTC-døgn % 24.
export const CH = [
  ['🧦', { no: 'Vis fram sokkene dine', mk: 'Покажи ги чорапите', en: 'Show us your socks' }],
  ['🔵', { no: 'Finn noe blått', mk: 'Најди нешто сино', en: 'Find something blue' }],
  ['🐶', { no: 'Tegn hunden', mk: 'Нацртај го кучето', en: 'Draw the dog' }],
  ['🪟', { no: 'Ta et bilde ut av vinduet', mk: 'Сликај низ прозорецот', en: 'Take a picture out of your window' }],
  ['😜', { no: 'Lag det rareste ansiktet du kan', mk: 'Направи најсмешна гримаса', en: 'Pull the silliest face you can' }],
  ['🌳', { no: 'Finn noe som vokser', mk: 'Најди нешто што расте', en: 'Find something that grows' }],
  ['👟', { no: 'Vis fram skoene du har på deg i dag', mk: 'Покажи ги чевлите од денес', en: 'Show the shoes you are wearing today' }],
  ['📚', { no: 'Vis fram boka du leser', mk: 'Покажи ја книгата што ја читаш', en: 'Show the book you are reading' }],
  ['🍎', { no: 'Vis fram noe du har spist i dag', mk: 'Покажи нешто што го јадеше денес', en: 'Show something you ate today' }],
  ['❤️', { no: 'Ta et bilde av noe du er glad i', mk: 'Сликај нешто што го сакаш', en: 'Take a picture of something you love' }],
  ['🧸', { no: 'Vis fram det eldste du eier', mk: 'Покажи го најстарото што го имаш', en: 'Show the oldest thing you own' }],
  ['✋', { no: 'Ta et bilde av hendene dine', mk: 'Сликај ги своите раце', en: 'Take a picture of your hands' }],
  ['🌈', { no: 'Få med fem farger i ett bilde', mk: 'Фати пет бои на една слика', en: 'Get five colours into one picture' }],
  ['🪑', { no: 'Vis fram favorittplassen din hjemme', mk: 'Покажи го омиленото катче дома', en: 'Show your favourite spot at home' }],
  ['🌙', { no: 'Ta et bilde av himmelen akkurat nå', mk: 'Сликај го небото сега', en: 'Take a picture of the sky right now' }],
  ['🎵', { no: 'Vis fram noe som lager lyd', mk: 'Покажи нешто што прави звук', en: 'Show something that makes a sound' }],
  ['🧹', { no: 'Vis fram noe du har ryddet i dag', mk: 'Покажи нешто што го расчисти денес', en: 'Show something you tidied up today' }],
  ['🕶', { no: 'Ta et bilde av skyggen din', mk: 'Сликај ја својата сенка', en: 'Take a picture of your shadow' }],
  ['🍽️', { no: 'Vis fram middagen din', mk: 'Покажи ја вечерата', en: 'Show us your dinner' }],
  ['⚪️', { no: 'Finn noe helt rundt', mk: 'Најди нешто сосема тркалезно', en: 'Find something perfectly round' }],
  ['🧤', { no: 'Vis fram det varmeste du eier', mk: 'Покажи го најтоплото што го имаш', en: 'Show the warmest thing you own' }],
  ['🖼', { no: 'Ta et bilde av noe gammelt og fint', mk: 'Сликај нешто старо и убаво', en: 'Take a picture of something old and lovely' }],
  ['🐾', { no: 'Finn et spor etter noen: fot, pote eller hjul', mk: 'Најди траг: стапало, шепа или тркало', en: 'Find a track: a foot, a paw or a wheel' }],
  ['🤗', { no: 'Ta et bilde sammen med noen', mk: 'Сликај се со некого', en: 'Take a picture together with someone' }],
];

export function chDayNum(date) {
  const d = date || new Date();
  return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
}

export function chTask(row, lang, date) {
  if (row && row.text) return { emoji: '✨', txt: row.text };
  const i = row && row.idx != null ? row.idx : chDayNum(date);
  const n = CH.length;
  const c = CH[((i % n) + n) % n];
  return { emoji: c[0], txt: c[1][lang] || c[1].no };
}

export function ymd(d) {
  const x = d || new Date();
  return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
}
