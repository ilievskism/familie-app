// Posisjonsdeling: sender din posisjon til familiekartet, også i bakgrunnen (hvis du har sagt ja til det).
// Bare når en voksen har godkjent (barn) og du selv har slått på deling. Databasen sjekker det samme.
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import * as Battery from 'expo-battery';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';

export const LOC_TASK = 'familie-posisjon';
let lastSent = 0;

async function send(coords) {
  const raw = await AsyncStorage.getItem('locShare');
  if (!raw) return;
  const { memberId, familyId } = JSON.parse(raw);
  if (Date.now() - lastSent < 45000) return; // maks omtrent én gang i minuttet
  lastSent = Date.now();
  let battery = null;
  try { battery = await Battery.getBatteryLevelAsync(); } catch (e) {}
  await supabase.from('locations').upsert({
    member_id: memberId, family_id: familyId, lat: coords.latitude, lng: coords.longitude,
    acc: coords.accuracy, battery: battery != null && battery >= 0 ? battery : null, updated_at: new Date().toISOString(),
  });
}

// Bakgrunnsoppgaven må defineres når appen starter (også når iOS vekker appen i bakgrunnen)
TaskManager.defineTask(LOC_TASK, async ({ data, error }) => {
  if (error || !data || !data.locations || !data.locations.length) return;
  try { await send(data.locations[data.locations.length - 1].coords); } catch (e) {}
});

// Slår deling på eller av for denne telefonen. Returnerer 'on', 'off', 'denied'
export async function setSharing(on, me, familyId) {
  if (!on) {
    await AsyncStorage.removeItem('locShare');
    if (await TaskManager.isTaskRegisteredAsync(LOC_TASK)) await Location.stopLocationUpdatesAsync(LOC_TASK).catch(() => {});
    return 'off';
  }
  const fg = await Location.requestForegroundPermissionsAsync();
  if (fg.status !== 'granted') return 'denied';
  await AsyncStorage.setItem('locShare', JSON.stringify({ memberId: me.id, familyId }));
  const now = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced }).catch(() => null);
  lastSent = 0;
  if (now) await send(now.coords).catch(() => {});
  // Bakgrunn: iOS spør om «Alltid». Sier man nei, deles posisjonen bare når appen er åpen.
  const bg = await Location.requestBackgroundPermissionsAsync().catch(() => ({ status: 'denied' }));
  if (bg.status === 'granted') {
    await Location.startLocationUpdatesAsync(LOC_TASK, {
      accuracy: Location.Accuracy.Balanced,
      distanceInterval: 150,
      deferredUpdatesInterval: 120000,
      pausesUpdatesAutomatically: true,
      activityType: Location.ActivityType.Other,
      showsBackgroundLocationIndicator: false,
      foregroundService: { notificationTitle: 'Familie Hjem', notificationBody: 'Deler posisjonen med familien' },
    }).catch(() => {});
  }
  return 'on';
}

// Mens appen er åpen: oppdater oftere
export async function foregroundWatch(me, familyId) {
  const fg = await Location.getForegroundPermissionsAsync();
  if (fg.status !== 'granted') return null;
  await AsyncStorage.setItem('locShare', JSON.stringify({ memberId: me.id, familyId }));
  return Location.watchPositionAsync({ accuracy: Location.Accuracy.Balanced, distanceInterval: 50, timeInterval: 60000 }, (p) => { send(p.coords).catch(() => {}); });
}
