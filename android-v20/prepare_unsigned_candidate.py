"""Prepare an UNSIGNED release candidate for review, not for production distribution.
Uses Google sample ad units, with real app identity only. No keys in this project.
Requires the already tested ABH source patch and combined TV preparation.
"""
from pathlib import Path
r=Path("android-v20-build")
def patch(path, pairs):
 p=r/path
 s=p.read_text()
 for old,new in pairs:
  assert old in s, (path,old)
  s=s.replace(old,new)
 p.write_text(s)
patch("app/build.gradle",[
 ("if(graph.allTasks.any { it.name.toLowerCase().contains('release') }) throw new GradleException('NO PUBLICAR: solo compilacion debug de prueba')","if(graph.allTasks.any { it.name.toLowerCase().contains('release') } && !project.hasProperty('gyaUnsignedCandidate')) throw new GradleException('Release candidate requires explicit opt-in; do not distribute')"),
 ("release { minifyEnabled false }","release { minifyEnabled false; debuggable false }")
])
patch("app/src/main/AndroidManifest.xml",[
 ('ca-app-pub-3940256099942544~3347511713','ca-app-pub-3661734143768014~7285031328'),
 ('GYA AdMob SOLO PRUEBA','Girá y Adiviná')
])
patch("app/src/main/res/values/values.xml",[
 ("Girá y Adiviná Rioplatense — PRUEBA 20","Girá y Adiviná Rioplatense"),
 ("Girá y Adiviná — PRUEBA","Girá y Adiviná")
])
patch("app/src/main/java/io/github/gvelazcamp/twa/LauncherActivity.java",[
 ("!destroyed&&(getApplicationInfo().flags&ApplicationInfo.FLAG_DEBUGGABLE)!=0","!destroyed"),
 ("// Keep the launcher alive only for the debug native bridge.","// Keep the verified launcher session alive on supported mobile devices.")
])
patch("app/src/main/java/io/github/gvelazcamp/twa/AdTestActivity.java",[
 ('(getApplicationInfo().flags&ApplicationInfo.FLAG_DEBUGGABLE)==0 || ',''),
 ('PRUEBA AISLADA. No modifica tu partida.','Preparando anuncio de prueba…'),
])
# Intentionally retain SAMPLE ad unit IDs until release validation is complete.
# Neither the isolated test origin nor synthetic result code is allowed here.
for p in (r/"app/src/main").rglob("*.java"):
 s=p.read_text()
 assert ".twacheck" not in s and "trycloudflare.com" not in s
 assert "java.lang.reflect.Field" not in s
print("Prepared non-debuggable UNSIGNED candidate, test ad units only. Not production-ready.")
