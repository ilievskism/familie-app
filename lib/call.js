// Familiesamtale: hvem som ringes, og enkle regler for innkommende anrop.

export function callTargets(members, meId) {
  return (members || []).filter((m) => m.id !== meId && m.role !== 'home');
}

export function ringPayload(opts) {
  return {
    t: 'ring',
    callId: opts.callId,
    fromId: opts.fromId,
    fromName: opts.fromName || '',
    toId: opts.toId || '*',
    video: !!opts.video,
    at: opts.at || Date.now(),
  };
}

export function isRingForMe(msg, meId) {
  if (!msg || msg.t !== 'ring') return false;
  if (!msg.toId || msg.toId === '*') return msg.fromId !== meId;
  return msg.toId === meId;
}

export function formatCallTime(secs) {
  const n = Math.max(0, Math.floor(secs || 0));
  const m = Math.floor(n / 60);
  const r = n % 60;
  return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
}

export function newCallId() {
  return 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
