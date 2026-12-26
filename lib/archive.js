// Lydarkiv 2.0: filter, søk og enkel bølgeform fra 16-bit WAV.

export const CLIP_TAGS = ['gullkorn', 'sovnsnakk', 'hoste'];
export const PLAY_RATES = [0.75, 1, 1.25, 1.5];

export function clipHay(clip) {
  return [clip && clip.note, clip && clip.label, clip && clip.tag, clip && clip.at]
    .filter(Boolean).join(' ').toLowerCase();
}

export function filterClips(clips, opts) {
  const tab = (opts && opts.tab) || 'all';
  const q = String((opts && opts.q) || '').trim().toLowerCase();
  return (clips || []).filter((c) => {
    if (tab === 'fav' && !c.favorite) return false;
    if (tab === 'talk' && c.tag !== 'sovnsnakk') return false;
    if (tab === 'cough' && c.tag !== 'hoste') return false;
    if (tab === 'new' && c.heard) return false;
    if (q && clipHay(c).indexOf(q) < 0) return false;
    return true;
  });
}

export function wavPeaks(bytes, buckets) {
  const n = buckets || 48;
  const peaks = [];
  for (let i = 0; i < n; i++) peaks.push(0);
  if (!bytes || bytes.length < 46) return peaks;
  const view = bytes instanceof DataView ? bytes : new DataView(bytes.buffer || bytes, bytes.byteOffset || 0, bytes.byteLength || bytes.length);
  let offset = 44;
  const samples = Math.floor((view.byteLength - offset) / 2);
  if (samples <= 0) return peaks;
  for (let i = 0; i < samples; i++) {
    const v = Math.abs(view.getInt16(offset + i * 2, true)) / 32768;
    const b = Math.min(n - 1, Math.floor(i / samples * n));
    if (v > peaks[b]) peaks[b] = v;
  }
  return peaks;
}

export function seekRatio(x, width) {
  if (!width) return 0;
  return Math.max(0, Math.min(1, x / width));
}

export function formatSecs(s) {
  const n = Math.max(0, Math.round(Number(s) || 0));
  const m = Math.floor(n / 60);
  const r = n % 60;
  return m + ':' + String(r).padStart(2, '0');
}

export function localMetaKey(id) {
  return 'clipmeta:' + id;
}
