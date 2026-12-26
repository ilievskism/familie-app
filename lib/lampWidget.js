// Lykta-widgeten er midlertidig parkert: EAS i CI kan ikke signere App Group
// group.com.ilievskism.familie med App Store Connect API-nøkkel.
// widgets/LampWidget.js ligger fortsatt i repoet. Funksjonene her feiler stille
// og krever ikke native widget-target, så TestFlight-bygget kan gå gjennom.
export function syncLampWidget() {}

export function listenLampWidget() {
  return { remove() {} };
}
