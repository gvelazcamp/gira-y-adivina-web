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
s=s.replace('activeId=id;','activeId=id;\n    if(getPackageName().endsWith(".twacheck")){result(t,id,kind,true);return;}')
# This synthetic success exists ONLY in the separately generated fixture APK.
# The normal combined candidate is not changed.
s=s.replace('if(!allowed()||session==null||relation!=CustomTabsService.RELATION_USE_AS_ORIGIN||!ORIGIN.equals(origin)||!ok)return;', 'Log.i("GYA_TWA_TEST","relationship "+relation+" ok="+ok);\n   if(!allowed()||session==null||relation!=CustomTabsService.RELATION_USE_AS_ORIGIN||!ORIGIN.equals(origin)||!ok)return;')
s=s.replace('if(n!=generation||!allowed())return;','Log.i("GYA_TWA_TEST","navigation callback");\n    if(n!=generation||!allowed())return;')
s=s.replace('token=UUID.randomUUID().toString();','Log.i("GYA_TWA_TEST","channel ready");\n   token=UUID.randomUUID().toString();')
p.write_text(s)
fixture=Path("twa-fixture");fixture.mkdir(exist_ok=True)
s=Path("gya-ads-native-provider.js").read_text().replace('https://girayadivina.com',origin).replace("android-app://girayadivina.com/io.github.gvelazcamp.twa","android-app://"+host+"/"+package)
(fixture/"provider.js").write_text(s)
(fixture/"index.html").write_text("""<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"><title>GYA TWA CHECK</title></head><body><h1>TWA transport check</h1><div id="status">Waiting for channel</div><script src="/provider.js"></script><script>
function report(x){document.getElementById('status').textContent=x;fetch('/report?status='+encodeURIComponent(x)).catch(()=>{});}
window.addEventListener('message',e=>report('origin:'+e.origin+' sourceNull:'+(e.source===null)));
let tries=0;const timer=setInterval(async()=>{
 if(++tries>100){clearInterval(timer);report('TIMEOUT');return;}
 if(!window.GYAAdsNativeProvider?.ready())return;
 clearInterval(timer);
 report('READY');
 const ok=await window.GYAAdsNativeProvider.show('rewarded');
 report(ok?'ROUNDTRIP_OK':'ROUNDTRIP_FAIL');
},300);
</script></body></html>""")
(fixture/"manifest.json").write_text('{"name":"GYA fixture","short_name":"GYA fixture","start_url":"/index.html?gyaAdsNativeTest=1","display":"standalone"}')
print("Prepared separate TWA test fixture; no real ads or data")
