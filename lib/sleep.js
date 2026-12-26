// Samme nattgrenser og terskler som loadSleep og sleepBody i web/live.js.
export const DAY_MS = 86400000;

export function nightStart(date = new Date()) {
  const start = new Date(date);
  if (start.getHours() < 12) start.setDate(start.getDate() - 1);
  return start.setHours(12, 0, 0, 0);
}

export function clockTime(at) {
  const d = new Date(at);
  return [d.getHours(), d.getMinutes()].map(n => String(n).padStart(2, '0')).join(':');
}

export function nightList(all, today, logAts) {
  const counts = new Map([[today, 0]]);
  for (const clip of all) {
    const start = nightStart(clip.at);
    counts.set(start, (counts.get(start) || 0) + 1);
  }
  for (const row of logAts || []) {
    const start = nightStart(row.at);
    if (!counts.has(start)) counts.set(start, 0);
  }
  return [...counts].sort(([a], [b]) => b - a);
}

export function sleepSummary(log, clipCount, t) {
  const times = log.map(x => Date.parse(x.at));
  const first = times[0], last = times[times.length - 1];
  const span = Math.max(60000, last - first);
  const bins = Array.from({ length: 60 }, () => ({ peak: 0, coughs: 0 }));
  const peakTimes = Array(60).fill(null);
  let loudest = null, coughs = 0, calm = null;
  log.forEach((row, i) => {
    const index = Math.min(59, Math.floor((times[i] - first) / span * 60));
    const bin = bins[index];
    if (peakTimes[index] === null || row.peak > bin.peak) peakTimes[index] = times[i];
    bin.peak = Math.max(bin.peak, row.peak);
    bin.coughs += row.coughs || 0;
    coughs += row.coughs || 0;
    if (!loudest || row.peak > loudest.peak) loudest = row;
  });

  // Første stille periode. Nettversjonen krever minst 11 målinger igjen.
  for (let i = 0; i < log.length - 10; i++) {
    let j = i;
    while (j < log.length && times[j] - times[i] < 20 * 60000 && log[j].peak <= 28) j++;
    if (j === log.length || times[j] - times[i] >= 20 * 60000) {
      calm = log[i];
      break;
    }
  }

  const wakes = wakeCount(log);
  const db = loudest ? approxDb(loudest.peak) : null;
  const parts = [];
  if (coughs) parts.push(coughs === 1 ? t('sleep.cough1') : coughs + ' ' + t('sleep.coughs'));
  if (clipCount) parts.push(clipCount === 1 ? t('sleep.sound1') : clipCount + ' ' + t('sleep.sounds'));
  if (wakes) parts.push(wakes === 1 ? t('sleep.wake1') : wakes + ' ' + t('sleep.wakes'));
  if (!parts.length) parts.push(t('sleep.calmNight'));
  const details = [];
  if (loudest && loudest.peak > 30) details.push(t('sleep.loudestAt') + ' ' + clockTime(loudest.at) + (db != null ? ' · ≈ ' + db + ' dB' : ''));
  if (calm) details.push(t('sleep.slept') + ' ' + clockTime(calm.at));
  return {
    title: parts.join(' · '), details, bins, peakTimes, coughs, wakes, db,
    start: log.length ? clockTime(first) : null, end: log.length ? clockTime(last) : null,
  };
}

// Omtrentlig rom-dB fra 0–100-nivået. Ikke kalibrert mot en måler – bare sånn at
// «høyest 72/100» også kan leses som et tall folk kjenner.
export function approxDb(level) {
  const n = Math.max(0, Math.min(100, Number(level) || 0));
  return Math.round(28 + n * 0.55);
}

// Oppvåkning = en periode med lyd (peak > 28) etter minst åtte stille minutter.
export function wakeCount(log) {
  if (!log || !log.length) return 0;
  let wakes = 0, quiet = 0, inNoise = false;
  for (let i = 0; i < log.length; i++) {
    if ((log[i].peak || 0) > 28) {
      if (!inNoise && quiet >= 8) wakes++;
      inNoise = true;
      quiet = 0;
    } else {
      quiet++;
      if (quiet >= 3) inNoise = false;
    }
  }
  return wakes;
}
