// Ekte steder fra OpenStreetMap (ODbL) via Overpass. Caches i place_cache i sju dager.
// Speilene prøves i rekkefølge. Feiler alle, brukes det gamle kartsøket.

export const PLACE_TTL_MS = 7 * 86400000;
export const OVERPASS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter',
  'https://overpass.openstreetmap.fr/api/interpreter',
];

export const OSM_TAG = {
  playground: 'leisure=playground',
  park: 'leisure=park',
  'ice rink': 'leisure=ice_rink',
  'nature reserve': 'leisure=nature_reserve',
  'bbq picnic site': 'tourism=picnic_site',
  viewpoint: 'tourism=viewpoint',
  beach: 'natural=beach',
  pitch: 'leisure=pitch',
  library: 'amenity=library',
  museum: 'tourism=museum',
  'swimming pool': 'leisure=swimming_pool',
  'climbing gym': 'sport=climbing',
  bowling: 'leisure=bowling_alley',
  cinema: 'amenity=cinema',
  cafe: 'amenity=cafe',
};

export function cacheKey(lat, lon, kind) {
  return Number(lat).toFixed(2) + ',' + Number(lon).toFixed(2) + ':' + (kind || '');
}

export function cacheFresh(updatedAt, now) {
  const t = Date.parse(updatedAt);
  if (!t) return false;
  return (now || Date.now()) - t < PLACE_TTL_MS;
}

export function overpassQuery(kind, lat, lon) {
  const tag = OSM_TAG[kind] || 'leisure=playground';
  const parts = tag.split('=');
  return '[out:json][timeout:8];node["' + parts[0] + '"="' + parts[1] + '"](around:2500,' + lat + ',' + lon + ');out 8;';
}

export function distM(aLat, aLon, bLat, bLon) {
  const R = 6371000;
  const dLat = (bLat - aLat) * Math.PI / 180;
  const dLon = (bLon - aLon) * Math.PI / 180;
  const s = Math.sin(dLat / 2) * Math.sin(dLat / 2)
    + Math.cos(aLat * Math.PI / 180) * Math.cos(bLat * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(s))));
}

export function parsePlaces(json, lat, lon) {
  const els = (json && json.elements) || [];
  const out = [];
  for (let i = 0; i < els.length; i++) {
    const e = els[i];
    if (e.lat == null || e.lon == null) continue;
    const name = (e.tags && (e.tags.name || e.tags['name:no'] || e.tags['name:en'])) || '';
    if (!name) continue;
    out.push({ name: String(name).slice(0, 80), lat: e.lat, lon: e.lon, m: distM(lat, lon, e.lat, e.lon) });
  }
  out.sort((a, b) => a.m - b.m);
  return out.slice(0, 5);
}

export function formatDist(m) {
  if (m < 1000) return m + ' m';
  return (Math.round(m / 100) / 10) + ' km';
}
