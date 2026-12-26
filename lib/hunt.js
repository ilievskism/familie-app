// Stjernejakten: samme nøkler og telling som huntFind/huntCount i web/app.js.
import { OBJECTS } from './sky.js';

export function skyKey(o) {
  return typeof o.id === 'string' ? o.id : 'rd' + Math.round(o.id.ra * 100) + '_' + Math.round(o.id.dec * 100);
}

export function huntFind(finds, key) {
  const list = finds || [];
  for (let i = 0; i < list.length; i++) if (list[i].sky_key === key) return list[i];
  return null;
}

export function huntObj(key) {
  for (let i = 0; i < OBJECTS.length; i++) if (skyKey(OBJECTS[i]) === key) return OBJECTS[i];
  return null;
}

export function huntCount(finds) {
  let n = 0;
  OBJECTS.forEach((o) => { if (huntFind(finds, skyKey(o))) n++; });
  return n;
}

export function huntPlanets(finds) {
  let n = 0, tot = 0;
  OBJECTS.forEach((o) => {
    if (typeof o.id === 'string') {
      tot++;
      if (huntFind(finds, skyKey(o))) n++;
    }
  });
  return { n, tot };
}

export function huntRow(familyId, memberId, o, lang) {
  const name = (o.n && (o.n.no || o.n[lang])) || '';
  return {
    family_id: familyId,
    sky_key: skyKey(o),
    sky_name: name.slice(0, 80),
    emoji: o.e || '⭐',
    found_by: memberId,
    found_on: (() => {
      const d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    })(),
  };
}
