#!/usr/bin/env bash
set -euo pipefail
adb wait-for-device
adb shell pm path com.android.chrome | grep -q '^package:'
openssl req -x509 -newkey rsa:2048 -sha256 -nodes -days 1 -subj '/CN=gya-twa.test' -addext 'subjectAltName=DNS:gya-twa.test' -keyout /tmp/gya-twa-key.pem -out /tmp/gya-twa-cert.pem
spki=$(openssl x509 -in /tmp/gya-twa-cert.pem -pubkey -noout | openssl pkey -pubin -outform der | openssl dgst -sha256 -binary | openssl base64 -A)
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
p.write_text(json.dumps([{"relation":["delegate_permission/common.handle_all_urls","delegate_permission/common.use_as_origin"],"target":{"namespace":"android_app","package_name":"io.github.gvelazcamp.twa.twacheck","sha256_cert_fingerprints":[cert]}}]))
print("Fixture DAL created for installed APK certificate",cert)
DAL
python3 -u - <<'PY' > /tmp/gya-twa-server.log 2>&1 &
import http.server,ssl,os
os.chdir("twa-fixture")
class Handler(http.server.SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path.startswith("/report?"):
   from urllib.parse import urlparse,parse_qs
   print("REPORT",parse_qs(urlparse(self.path).query).get("status"),flush=True)
   self.send_response(200);self.end_headers();return
  super().do_GET()
server=http.server.ThreadingHTTPServer(("0.0.0.0",8443),Handler)
ctx=ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
ctx.load_cert_chain("/tmp/gya-twa-cert.pem","/tmp/gya-twa-key.pem")
server.socket=ctx.wrap_socket(server.socket,server_side=True)
server.serve_forever()
PY
server_pid=$!
trap 'kill "$server_pid" || true; adb shell am clear-debug-app || true; adb shell rm -f /data/local/tmp/chrome-command-line || true' EXIT
# Use real DAL on the isolated origin. Only its ephemeral TLS public key is trusted in Chrome.
adb shell am force-stop com.android.chrome
adb shell am set-debug-app --persistent com.android.chrome
printf '%s\n' "_ --disable-fre --no-first-run --host-resolver-rules=\"MAP gya-twa.test 10.0.2.2\" --ignore-certificate-errors-spki-list=$spki" >/tmp/gya-chrome-flags
adb push /tmp/gya-chrome-flags /data/local/tmp/chrome-command-line
curl --fail --silent --cacert /tmp/gya-twa-cert.pem --resolve gya-twa.test:8443:127.0.0.1 --noproxy '*' https://gya-twa.test:8443/.well-known/assetlinks.json
adb install -r "$apk"
adb logcat -c
adb shell am start -n io.github.gvelazcamp.twa.twacheck/io.github.gvelazcamp.twa.LauncherActivity
ok=0
for i in $(seq 1 80); do
 if grep -q ROUNDTRIP_OK /tmp/gya-twa-server.log; then ok=1; break; fi
 sleep 1
done
cat /tmp/gya-twa-server.log
adb logcat -d -s GYA_TWA_TEST GYAAds AndroidRuntime chromium TwaLauncher OriginVerifier cr_OriginVerifier cr_ChromeOriginVerifier > /tmp/gya-twa-android.log || true
cat /tmp/gya-twa-android.log
adb shell screencap -p /sdcard/twa-check.png
adb pull /sdcard/twa-check.png /tmp/twa-check.png || true
test "$ok" -eq 1
