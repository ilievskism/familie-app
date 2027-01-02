"""Manuell Ad Hoc-jobb. Ingen publisering eller opplasting til App Store."""
import base64
import json
import os
import plistlib
import subprocess
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

BUILD = Path("build")
BUNDLE = "com.ilievskism.familie.ipad"


def b64(data):
    return base64.urlsafe_b64encode(data).rstrip(b"=")


def token(key):
    now = int(time.time())
    header = {"alg": "ES256", "kid": os.environ["EXPO_ASC_KEY_ID"], "typ": "JWT"}
    claims = {"iss": os.environ["EXPO_ASC_ISSUER_ID"], "iat": now, "exp": now + 600,
              "aud": "appstoreconnect-v1"}
    message = b".".join(b64(json.dumps(value).encode()) for value in (header, claims))
    der = subprocess.check_output(["openssl", "dgst", "-sha256", "-sign", key], input=message)
    # OpenSSL leverer to DER-heltall. ES256 bruker 32 byte per felt.
    offset = 2
    raw = b""
    for _ in range(2):
        length = der[offset + 1]
        offset += 2
        raw += int.from_bytes(der[offset:offset + length], "big").to_bytes(32, "big")
        offset += length
    return (message + b"." + b64(raw)).decode()


def register(udid, team, key):
    headers = {"Authorization": "Bearer " + token(key), "Content-Type": "application/json"}

    def api(path, body=None):
        request = urllib.request.Request("https://api.appstoreconnect.apple.com/v1/devices" + path,
                                         data=json.dumps(body).encode() if body else None, headers=headers)
        with urllib.request.urlopen(request, timeout=30) as response:
            return json.load(response)["data"]

    devices = api("?" + urllib.parse.urlencode({"filter[udid]": udid}))
    if not devices:
        api("", {"data": {"type": "devices", "attributes": {
            "name": "Familie iPad", "platform": "IOS", "udid": udid}}})
    elif devices[0]["attributes"]["status"] != "ENABLED":
        raise SystemExit("iPaden er deaktivert i Apple Developer.")
    options = {"method": "release-testing", "signingStyle": "automatic", "teamID": team,
               "destination": "export", "manageAppVersionAndBuildNumber": False}
    (BUILD / "ExportOptions.plist").write_bytes(plistlib.dumps(options))


def manifest(udid, team):
    profile = plistlib.loads((BUILD / "profile.plist").read_bytes())
    entitlements = profile["Entitlements"]
    if (udid.upper() not in {d.upper() for d in profile.get("ProvisionedDevices", [])}
            or entitlements.get("get-task-allow", True)
            or team not in profile["TeamIdentifier"]
            or not entitlements["application-identifier"].endswith("." + BUNDLE)):
        raise SystemExit("Ad Hoc-profilen passer ikke til iPaden, teamet eller appen.")
    base = os.environ.get("OTA_BASE_URL") or "https://ilievskism.github.io/familie-app/ipad"
    if not base.startswith("https://"):
        raise SystemExit("Bruk HTTPS for IPAD_OTA_BASE_URL.")
    item = {"assets": [{"kind": "software-package", "url": base.rstrip("/") + "/FamilieIPad.ipa"}],
            "metadata": {"bundle-identifier": BUNDLE, "bundle-version": "1",
                         "kind": "software", "title": "Familie iPad"}}
    (BUILD / "ota/manifest.plist").write_bytes(plistlib.dumps({"items": [item]}))


if __name__ == "__main__":
    device = os.environ["IPAD_UDID"].strip()
    if not device:
        raise SystemExit("Tom IPAD_UDID.")
    team_id = os.environ["EXPO_APPLE_TEAM_ID"]
    if sys.argv[1] == "register":
        register(device, team_id, sys.argv[2])
    elif sys.argv[1] == "manifest":
        manifest(device, team_id)
