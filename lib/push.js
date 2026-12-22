// Ekte push-varsler (Apple/Google) gjennom Expo sin push-tjeneste
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }),
});

export async function registerPush(report = () => {}) {
  try {
    if (!Device.isDevice) return null;
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('chat', { name: 'Chat', importance: Notifications.AndroidImportance.HIGH, sound: 'default' });
      await Notifications.setNotificationChannelAsync('alerts', { name: 'Kamera og søvn', importance: Notifications.AndroidImportance.MAX, sound: 'default', bypassDnd: true });
    }
    let { status } = await Notifications.getPermissionsAsync();
    if (status !== 'granted') ({ status } = await Notifications.requestPermissionsAsync());
    if (status !== 'granted') { report('varsler ikke tillatt på telefonen: ' + status); return null; }
    const projectId = (Constants.expoConfig && Constants.expoConfig.extra && Constants.expoConfig.extra.eas && Constants.expoConfig.extra.eas.projectId) ||
      (Constants.easConfig && Constants.easConfig.projectId);
    const { data } = await Notifications.getExpoPushTokenAsync(projectId ? { projectId } : undefined);
    report('varsler klare');
    return data;
  } catch (e) {
    report('varsler-FEIL: ' + String((e && e.message) || e).slice(0, 250));
    return null;
  }
}

export async function pushAllowed() {
  try { const { status } = await Notifications.getPermissionsAsync(); return status === 'granted'; } catch (e) { return false; }
}
