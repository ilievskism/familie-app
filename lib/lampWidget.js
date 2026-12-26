// Oppdaterer Lykta-widgeten. Feiler stille i Expo Go og på nett, der widgeten ikke finnes.
import { Platform } from 'react-native';

let widget = null;
function load() {
  if (widget !== null) return widget;
  if (Platform.OS !== 'ios') { widget = false; return widget; }
  try {
    widget = require('../widgets/LampWidget').default;
  } catch (e) {
    widget = false;
  }
  return widget;
}

export function syncLampWidget(lamp, t) {
  const w = load();
  if (!w || !w.updateSnapshot) return;
  const L = lamp || {};
  try {
    w.updateSnapshot({
      on: !!L.is_on,
      mode: L.mode || 'calm',
      title: t ? t('lamp.title') : 'Lykta',
      onLabel: t ? t('lamp.on') : 'På',
      offLabel: t ? t('lamp.off') : 'Av',
      nightLabel: t ? t('lamp.nightNow') : 'Nattlys',
    });
  } catch (e) {}
}

export function listenLampWidget(onToggle, onNight) {
  if (Platform.OS !== 'ios') return { remove() {} };
  try {
    const { addUserInteractionListener } = require('expo-widgets');
    return addUserInteractionListener((event) => {
      if (!event || event.source !== 'LampWidget') return;
      if (event.target === 'toggle' && onToggle) onToggle();
      if (event.target === 'night' && onNight) onNight();
    });
  } catch (e) {
    return { remove() {} };
  }
}
