#!/usr/bin/env bash
set -euo pipefail
adb wait-for-device
# A fresh emulator displays Android's first-time immersive-mode tutorial over
# the full-screen sample ad. Mark the tutorial acknowledged on this emulator only.
adb shell settings put secure immersive_mode_confirmations confirmed
adb shell settings get secure immersive_mode_confirmations
adb shell dumpsys package com.android.chrome | grep -m1 versionName || true
adb shell pm path com.android.chrome | grep -q '^package:'
# Serve the exact installed test APK certificate via a real DAL statement.
apk=android-v20-build/app/build/outputs/apk/debug/app-debug.apk
fingerprint=$("$ANDROID_HOME/build-tools/36.0.0/apksigner" verify --print-certs "$apk" | sed -n 's/^Signer #1 certificate SHA-256 digest: //p' | head -1)
export fingerprint
python3 - <<'DAL'
import os,re,json
from pathlib import Path
digest=os.environ["fingerprint"]
assert re.fullmatch(r"[0-9a-fA-F]{64}",digest)
cert=":".join(re.findall("..",digest.upper()))
p=Path("twa-fixture/.well-known/assetlinks.json")
p.parent.mkdir(exist_ok=True)
p.write_text(json.dumps([{"relation":[rel],"target":{"namespace":"android_app","package_name":"io.github.gvelazcamp.twa.twacheck","sha256_cert_fingerprints":[cert]}} for rel in ["delegate_permission/common.handle_all_urls","delegate_permission/common.use_as_origin"]]))
print("Fixture DAL created for installed APK certificate",cert)
DAL

# Verify the publicly trusted HTTPS endpoint serves the exact intended DAL.
curl --retry 10 --retry-all-errors --retry-delay 2 --fail --silent --show-error "$GYA_FIXTURE_ORIGIN/.well-known/assetlinks.json" >/tmp/gya-dal-served.json
python3 - <<'CHECK'
import json
assert json.load(open("/tmp/gya-dal-served.json"))==json.load(open("twa-fixture/.well-known/assetlinks.json"))
CHECK
# Independent Google DAL API check: diagnostics only (temporary domains may have cache latency).
python3 - <<'PYDAL'
import os,urllib.request,urllib.parse,json
q={"source.web.site":os.environ["GYA_FIXTURE_ORIGIN"],"relation":"delegate_permission/common.use_as_origin","target.androidApp.packageName":"io.github.gvelazcamp.twa.twacheck","target.androidApp.certificate.sha256Fingerprint":":".join(__import__("re").findall("..",os.environ["fingerprint"].upper()))}
try:
 print("Google DAL API:",urllib.request.urlopen("https://digitalassetlinks.googleapis.com/v1/assetlinks:check?"+urllib.parse.urlencode(q),timeout=15).read().decode())
except Exception as e: print("Google DAL API diagnostic unavailable",str(e))
PYDAL
adb shell am force-stop com.android.chrome
adb shell am set-debug-app --persistent com.android.chrome
printf '%s\n' "_ --disable-fre --no-first-run" >/tmp/gya-chrome-flags
adb push /tmp/gya-chrome-flags /data/local/tmp/chrome-command-line
trap 'adb shell am clear-debug-app || true; adb shell rm -f /data/local/tmp/chrome-command-line || true' EXIT
adb install -r "$apk"
adb logcat -c
adb shell am start -n io.github.gvelazcamp.twa.twacheck/io.github.gvelazcamp.twa.LauncherActivity
ok=0
if [[ "${GYA_FIXTURE_REAL_AD:-0}" == 1 ]]; then
 for i in $(seq 1 60); do
  if grep -Fq "REPORT ['READY']" /tmp/gya-twa-server.log; then break; fi
  sleep 1
 done
 # Tap only the fixture's own labeled button, never an advertisement.
 for i in $(seq 1 8); do
  adb shell uiautomator dump /sdcard/gya-ui.xml >/dev/null 2>&1 || true
  adb pull /sdcard/gya-ui.xml /tmp/gya-ui.xml >/dev/null 2>&1 || true
  xy=$(python3 - <<'UI'
import re,xml.etree.ElementTree as E
try:
 for n in E.parse("/tmp/gya-ui.xml").iter("node"):
  if n.get("text")=="Mostrar anuncio de prueba" or n.get("content-desc")=="Mostrar anuncio de prueba":
   x,y,x2,y2=map(int,re.findall(r"\d+",n.get("bounds","")));print((x+x2)//2,(y+y2)//2);break
except (OSError,E.ParseError,ValueError): pass
UI
)
  if [[ -n "$xy" ]]; then adb shell input tap $xy; break; fi
  sleep 1
 done
 for i in $(seq 1 100); do
  if adb logcat -d -s GYAAdSDK:I | grep -q "sample ad shown"; then
   # A sample ad may ignore Android Back. Wait for its own close control.
   # Never tap the creative, an install button, a link or arbitrary coordinates.
   if [[ "${GYA_FIXTURE_AD_KIND:-interstitial}" == rewarded ]]; then
    for reward_try in $(seq 1 55); do
     if adb logcat -d -s GYAAdSDK:I | grep -q 'sample reward earned'; then break; fi
     sleep 1
    done
   else
    sleep 5
   fi
   for close_try in $(seq 1 12); do
    if grep -Fq "REPORT ['AD_ROUNDTRIP_OK']" /tmp/gya-twa-server.log; then break; fi
    adb shell uiautomator dump /sdcard/gya-ad-ui.xml >/dev/null 2>&1 || true
    adb pull /sdcard/gya-ad-ui.xml /tmp/gya-ad-ui.xml >/dev/null 2>&1 || true
    close_xy=$(python3 - <<'CLOSE'
import re,xml.etree.ElementTree as E
try:
 for n in E.parse("/tmp/gya-ad-ui.xml").iter("node"):
  labels=[(n.get(k) or "").strip().lower() for k in ("text","content-desc")]
  ident=n.get("resource-id","").rsplit("/",1)[-1].lower()
  system_tutorial=(n.get("package")=="android" and n.get("resource-id")=="android:id/ok" and "got it" in labels)
  if system_tutorial or any(x in {"close","close ad","close advertisement","dismiss","dismiss ad","cerrar","cerrar anuncio","×","✕","✖"} for x in labels) or ident in {"close_button","ad_close_button","close_ad_button"}:
   coords=list(map(int,re.findall(r"\d+",n.get("bounds",""))))
   if len(coords)==4 and coords[2]>coords[0] and coords[3]>coords[1]:
    x,y,x2,y2=coords;print((x+x2)//2,(y+y2)//2);break
except (OSError,E.ParseError,ValueError): pass
CLOSE
)
    if [[ -n "$close_xy" ]]; then
     echo "Acknowledging system tutorial or closing official sample ad via explicitly identified control"
     adb shell input tap $close_xy
     sleep 2
    else
     echo "Sample ad close control not yet accessible"
     sleep 2
    fi
    if adb logcat -d -s GYAAdSDK:I | grep -q 'finished '; then break; fi
   done
   if ! adb logcat -d -s GYAAdSDK:I | grep -q 'finished '; then adb shell input keyevent KEYCODE_BACK; fi
   break
  fi
  if grep -Fq "REPORT ['AD_ROUNDTRIP_FAIL']" /tmp/gya-twa-server.log; then break; fi
  sleep 1
 done
 for i in $(seq 1 35); do
  if grep -Fq "REPORT ['AD_ROUNDTRIP_OK']" /tmp/gya-twa-server.log && adb logcat -d -s GYAAdSDK:I | grep -q 'sample ad shown'; then ok=1; break; fi
  if grep -Fq "REPORT ['AD_ROUNDTRIP_FAIL']" /tmp/gya-twa-server.log; then break; fi
  sleep 1
 done
else
 for i in $(seq 1 80); do
  if grep -Fq "REPORT ['ROUNDTRIP_OK']" /tmp/gya-twa-server.log; then ok=1; break; fi
  sleep 1
 done
fi
cat /tmp/gya-twa-server.log
adb logcat -d -s GYA_TWA_TEST GYAAds GYAAdSDK ActivityTaskManager AndroidRuntime chromium TwaLauncher OriginVerifier cr_OriginVerifier cr_ChromeOriginVerifier > /tmp/gya-twa-android.log || true
cat /tmp/gya-twa-android.log
if [[ -f /tmp/gya-ad-ui.xml ]]; then cat /tmp/gya-ad-ui.xml; fi
adb shell screencap -p /sdcard/twa-check.png
adb pull /sdcard/twa-check.png /tmp/twa-check.png || true
test "$ok" -eq 1
if [[ "${GYA_FIXTURE_AD_KIND:-interstitial}" == rewarded ]]; then
 grep -q 'sample reward earned' /tmp/gya-twa-android.log
 grep -q 'finished Recompensa confirmada earned=true' /tmp/gya-twa-android.log
fi
