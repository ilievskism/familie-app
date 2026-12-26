// ADHD-motor: én ting nå, hjernedump og barnerutiner. Ren logikk, uten UI.

export const TIMER_MINUTES = [5, 15, 25];

export const DUMP_BUCKETS = [
  { id: 'now', list: 'todo', prefix: '' },
  { id: 'today', list: 'todo', prefix: '' },
  { id: 'later', list: 'todo', prefix: '' },
];

export const ROUTINES = {
  morning: [
    { id: 'teeth', icon: 'happy-outline' },
    { id: 'dress', icon: 'shirt-outline' },
    { id: 'bag', icon: 'briefcase-outline' },
    { id: 'breakfast', icon: 'cafe-outline' },
  ],
  evening: [
    { id: 'book', icon: 'book-outline' },
    { id: 'teeth2', icon: 'happy-outline' },
    { id: 'nightlight', icon: 'moon-outline' },
    { id: 'sleep', icon: 'bed-outline' },
  ],
};

export function clampMinutes(n) {
  const v = Number(n);
  if (TIMER_MINUTES.indexOf(v) >= 0) return v;
  return 15;
}

export function startTimer(minutes, now) {
  const mins = clampMinutes(minutes);
  const t = now == null ? Date.now() : now;
  return { minutes: mins, totalMs: mins * 60000, leftMs: mins * 60000, running: true, startedAt: t, done: false };
}

export function pauseTimer(state, now) {
  if (!state || !state.running) return state;
  const t = now == null ? Date.now() : now;
  const left = Math.max(0, state.leftMs - (t - state.startedAt));
  return { ...state, running: false, done: left === 0, leftMs: left, startedAt: t };
}

export function resumeTimer(state, now) {
  if (!state || state.running || state.done) return state;
  const t = now == null ? Date.now() : now;
  return { ...state, running: true, startedAt: t };
}

export function tickTimer(state, now) {
  if (!state) return state;
  if (!state.running) return state;
  const t = now == null ? Date.now() : now;
  const left = Math.max(0, state.leftMs - (t - state.startedAt));
  if (left <= 0) return { ...state, leftMs: 0, running: false, done: true, startedAt: t };
  return { ...state, leftMs: left, startedAt: t };
}

export function timerProgress(state) {
  if (!state || !state.totalMs) return 0;
  return Math.max(0, Math.min(1, 1 - state.leftMs / state.totalMs));
}

export function formatMs(ms) {
  const s = Math.max(0, Math.ceil((ms || 0) / 1000));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m) + ':' + String(r).padStart(2, '0');
}

export function dumpItem(text, bucket, t) {
  const clean = String(text || '').trim().slice(0, 200);
  if (!clean) return null;
  const b = DUMP_BUCKETS.find((x) => x.id === bucket) || DUMP_BUCKETS[1];
  const tag = t ? t('fo.' + b.id) : { now: 'Nå', today: 'I dag', later: 'Senere' }[b.id];
  return { list: b.list, text: tag + ': ' + clean, bucket: b.id };
}

export function pickFocusTask(items) {
  const open = (items || []).filter((i) => i.list === 'todo' && !i.done);
  const now = open.find((i) => /^(Nå|Сега|Now):/.test(i.text));
  if (now) return now;
  const today = open.find((i) => /^(I dag|Денес|Today):/.test(i.text));
  if (today) return today;
  return open[0] || null;
}

export function routineKey(kind, kidId, day) {
  return 'routine:' + kind + ':' + (kidId || 'all') + ':' + (day || '');
}

export function toggleStep(doneMap, stepId) {
  const next = { ...(doneMap || {}) };
  next[stepId] = !next[stepId];
  return next;
}

export function routineProgress(kind, doneMap) {
  const steps = ROUTINES[kind] || [];
  const n = steps.filter((s) => doneMap && doneMap[s.id]).length;
  return { done: n, total: steps.length, complete: steps.length > 0 && n === steps.length };
}
