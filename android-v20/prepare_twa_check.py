"""Test-only: isolated app, synthetic origin, actual Chrome/TWA transport.
This fixture never uses the production domain or any real accounts or ad units."""
from pathlib import Path
import os,re
from urllib.parse import urlparse
r=Path("android-v20-build")
origin=os.environ["GYA_FIXTURE_ORIGIN"]
assert re.fullmatch(r"https://[a-z0-9-]+\.trycloudflare\.com",origin)
host=urlparse(origin).hostname
package="io.github.gvelazcamp.twa.twacheck"
real_ad=os.environ.get("GYA_FIXTURE_REAL_AD")=="1"
ad_kind=os.environ.get("GYA_FIXTURE_AD_KIND","interstitial")
assert ad_kind in ("interstitial","rewarded")
p=r/"app/build.gradle"
s=p.read_text().replace("applicationId 'io.github.gvelazcamp.twa'",f"applicationId '{package}'")
p.write_text(s)
p=r/"app/src/main/AndroidManifest.xml"
s=p.read_text().replace('io.github.gvelazcamp.twa.fileprovider',package+'.fileprovider')
s=s.replace("https://girayadivina.com/manifest.json",origin+"/manifest.json").replace('android:host="girayadivina.com"',f'android:host="{host}"')
# No production URL or billing intents are used in this fixture.
p.write_text(s)
p=r/"app/src/main/res/values/values.xml"
s=p.read_text().replace("https://girayadivina.com",origin).replace("https://gvelazcamp.github.io",origin)
p.write_text(s)
p=r/"app/src/main/java/io/github/gvelazcamp/twa/LauncherActivity.java"
s=p.read_text().replace("https://girayadivina.com",origin)
if not real_ad: s=s.replace('activeId=id;','activeId=id;\n    if(getPackageName().endsWith(".twacheck")){result(t,id,kind,true);return;}')
# This synthetic success exists ONLY in the separately generated fixture APK.
# The normal combined candidate is not changed.
s=s.replace('if(n!=generation||!allowed())return;','Log.i("GYA_TWA_TEST","navigation callback");\n    if(n!=generation||!allowed())return;')
s=s.replace('token=UUID.randomUUID().toString();','Log.i("GYA_TWA_TEST","channel ready");\n   token=UUID.randomUUID().toString();')
p.write_text(s)
fixture=Path("twa-fixture");fixture.mkdir(exist_ok=True)
s=Path("gya-ads-native-provider.js").read_text().replace('https://girayadivina.com',origin).replace("android-app://girayadivina.com/io.github.gvelazcamp.twa","android-app://"+host+"/"+package)
(fixture/"provider.js").write_text(s)
(fixture/"index.html").write_text("""<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>GYA TWA CHECK</title></head><body><h1>TWA transport check</h1><div id="status">Waiting for channel</div><button id="start" style="font-size:24px;padding:24px;margin:20px" hidden>Mostrar anuncio de prueba</button><script src="/provider.js"></script><script>
function report(x){document.getElementById('status').textContent=x;fetch('/report?status='+encodeURIComponent(x)).catch(()=>{});}
let seen=0;window.addEventListener('message',e=>{if(++seen<=3)report('origin:'+e.origin+' sourceNull:'+(e.source===null)+' ports:'+e.ports.length+' data:'+String(e.data).slice(0,100));});
let tries=0;const timer=setInterval(async()=>{
 if(++tries>100){clearInterval(timer);report('TIMEOUT');return;}
 if(!window.GYAAdsNativeProvider?.ready())return;
 clearInterval(timer);
 report('READY');
 if(window.GYA_REAL_AD){
  const b=document.getElementById('start');b.hidden=false;
  b.onclick=async()=>{b.disabled=true;report('AD_REQUEST');const ok=await window.GYAAdsNativeProvider.show(window.GYA_AD_KIND);report(ok?'AD_ROUNDTRIP_OK':'AD_ROUNDTRIP_FAIL');};
 }else{
  const ok=await window.GYAAdsNativeProvider.show('rewarded');
  report(ok?'ROUNDTRIP_OK':'ROUNDTRIP_FAIL');
 }
},300);
</script></body></html>""")
if real_ad:
 html=fixture/"index.html"
 html.write_text(html.read_text().replace('<script src="/provider.js">',f'<script>window.GYA_REAL_AD=true;window.GYA_AD_KIND="{ad_kind}";</script><script src="/provider.js">'))
(fixture/"manifest.json").write_text('{"name":"GYA fixture","short_name":"GYA fixture","start_url":"/index.html?gyaAdsNativeTest=1","display":"standalone"}')
print("Prepared separate fixture; official sample ad units only" if real_ad else "Prepared synthetic transport fixture")
