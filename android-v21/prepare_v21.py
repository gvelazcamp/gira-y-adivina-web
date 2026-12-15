from pathlib import Path
import shutil
r=Path("android-v20-build")
p=r/"app/build.gradle"
s=p.read_text()
assert s.count("versionCode 20; versionName '1.0.0.20'")==1
p.write_text(s.replace("versionCode 20; versionName '1.0.0.20'", "versionCode 21; versionName '1.0.0.21'"))
p=r/"app/src/main/java/io/github/gvelazcamp/twa/AdTestActivity.java"
assert "Cargando anuncio oficial de prueba" in p.read_text()
shutil.copyfile("android-v21/AdTestActivity.java",p)
# A translucent, non-dimming window exists only to host the already loaded ad or required UMP form.
p=r/"app/src/main/AndroidManifest.xml"
s=p.read_text()
old='android:name=".AdTestActivity" android:exported="false" android:theme="@android:style/Theme.Material.NoActionBar"'
assert s.count(old)==1
p.write_text(s.replace(old,'android:name=".AdTestActivity" android:exported="false" android:theme="@style/GyaAdOverlay"'))
p=r/"app/src/main/res/values/gya_ad_loading.xml"
p.write_text('<resources><style name="GyaAdOverlay" parent="android:style/Theme.Translucent.NoTitleBar"><item name="android:windowBackground">@android:color/transparent</item><item name="android:windowIsTranslucent">true</item><item name="android:windowDisablePreview">true</item><item name="android:backgroundDimEnabled">false</item><item name="android:windowAnimationStyle">@null</item><item name="android:statusBarColor">@android:color/transparent</item><item name="android:navigationBarColor">@android:color/transparent</item></style></resources>')
# The TWA must initialize ads before the player requests one. No changes to bridge messages.
p=r/"app/src/main/java/io/github/gvelazcamp/twa/LauncherActivity.java"
s=p.read_text()
old="  super.onCreate(b);"
assert s.count(old)==1
s=s.replace(old,old+"\n  if(allowed())AdTestActivity.warmup(this);")
old="   token=UUID.randomUUID().toString();"
assert s.count(old)==1
s=s.replace(old,old+"\n   AdTestActivity.warmup(LauncherActivity.this);")
p.write_text(s)
# No loading UI or sample IDs in the new activity.
a=(r/"app/src/main/java/io/github/gvelazcamp/twa/AdTestActivity.java").read_text()
assert "setContentView" not in a and "#160B24" not in a and "new Button" not in a
assert "ca-app-pub-3661734143768014/7819986433" in a and "ca-app-pub-3661734143768014/3190476287" in a
print("v21: no loading screen, preload from launcher, skip unavailable ad, internal candidate only.")
