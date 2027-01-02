#!/bin/bash
# WebRTC (BSD), XcodeGen (MIT)
set -euo pipefail
if [[ -d /Applications/Xcode_16.4.app ]]; then
  sudo xcode-select -s /Applications/Xcode_16.4.app
fi
xcodebuild -version
if [[ "$(xcodebuild -version | head -1)" != 'Xcode 16.4' ]]; then
  echo "::error::Byggemaskinen mangler Xcode 16.4."
  exit 1
fi

brew install xcodegen
mkdir -p Frameworks build
curl --fail --location --retry 3 --output build/webrtc.zip \
  https://github.com/stasel/WebRTC/releases/download/159.0.0/WebRTC-M159.xcframework.zip
# SHA-256 fra stasel/WebRTC 159.0.0 Package.swift
echo "34c3be7fbb40818e1f56215d58998811771692c8324d4583a1237ecc6fbaffa7  build/webrtc.zip" | shasum -a 256 -c -
unzip -qo build/webrtc.zip -d Frameworks
test -d Frameworks/WebRTC.xcframework
xcodegen generate
