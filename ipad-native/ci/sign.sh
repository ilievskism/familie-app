#!/bin/bash
set -euo pipefail
umask 077
key="$RUNNER_TEMP/AuthKey_${EXPO_ASC_KEY_ID}.p8"
trap 'rm -f "$key"' EXIT
printf '%s\n' "$ASC_KEY_P8" | tr -d '\r' > "$key"
unset ASC_KEY_P8
python3 ci/ota.py register "$key"
auth=(-allowProvisioningUpdates -authenticationKeyPath "$key"
      -authenticationKeyID "$EXPO_ASC_KEY_ID" -authenticationKeyIssuerID "$EXPO_ASC_ISSUER_ID")

# Automatisk signering lar Xcode opprette app-ID, sertifikat og profil for teamet.
xcodebuild archive -project FamilieIPad.xcodeproj -scheme FamilieIPad \
  -destination 'generic/platform=iOS' -configuration Release -archivePath build/FamilieIPad.xcarchive \
  "${auth[@]}" ARCHS=arm64 CODE_SIGN_STYLE=Automatic DEVELOPMENT_TEAM="$EXPO_APPLE_TEAM_ID"
# release-testing er Xcode 16-navnet på Ad Hoc. Profilen kontrolleres før opplasting.
xcodebuild -exportArchive -archivePath build/FamilieIPad.xcarchive -exportPath build/ota \
  -exportOptionsPlist build/ExportOptions.plist "${auth[@]}"
unzip -qp build/ota/FamilieIPad.ipa 'Payload/*.app/embedded.mobileprovision' > build/device.mobileprovision
security cms -D -i build/device.mobileprovision -o build/profile.plist
python3 ci/ota.py manifest
