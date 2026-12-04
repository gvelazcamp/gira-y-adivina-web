#!/usr/bin/env bash
set -euo pipefail
mkdir -p twa-fixture
# Only this directory is exposed. No source checkout, signing key or production user data.
python3 -u - <<'PY' > /tmp/gya-twa-server.log 2>&1 &
import http.server,os
from urllib.parse import urlparse,parse_qs
os.chdir("twa-fixture")
class Handler(http.server.SimpleHTTPRequestHandler):
 def do_GET(self):
  if self.path.startswith("/report?"):
   print("REPORT",parse_qs(urlparse(self.path).query).get("status"),flush=True)
   self.send_response(200);self.end_headers();return
  super().do_GET()
 def end_headers(self):
  self.send_header("Cache-Control","no-store")
  super().end_headers()
http.server.ThreadingHTTPServer(("127.0.0.1",8080),Handler).serve_forever()
PY
curl --fail --silent --show-error --location https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -o /tmp/gya-cloudflared
chmod +x /tmp/gya-cloudflared
/tmp/gya-cloudflared tunnel --no-autoupdate --protocol http2 --url http://127.0.0.1:8080 >/tmp/gya-cloudflared.log 2>&1 &
for i in $(seq 1 60); do
 origin=$(grep -Eo 'https://[a-z0-9-]+\.trycloudflare\.com' /tmp/gya-cloudflared.log | head -1 || true)
 if [[ -n "$origin" ]]; then
  printf 'GYA_FIXTURE_ORIGIN=%s\n' "$origin" >> "$GITHUB_ENV"
  echo "Temporary HTTPS fixture origin ready"
  exit 0
 fi
 sleep 1
done
cat /tmp/gya-cloudflared.log
exit 1
