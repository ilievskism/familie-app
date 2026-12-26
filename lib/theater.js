// Fullskjerm for samtale og kamera: fanelinja skjules mens theater er på.
import { useEffect, useState } from 'react';

let on = false;
const subs = new Set();

export function setTheater(next) {
  const v = !!next;
  if (v === on) return;
  on = v;
  subs.forEach((fn) => fn(on));
}

export function isTheater() { return on; }

export function useTheater() {
  const [v, setV] = useState(on);
  useEffect(() => {
    subs.add(setV);
    setV(on);
    return () => { subs.delete(setV); };
  }, []);
  return v;
}
