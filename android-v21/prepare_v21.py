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
# Set initial native window color too, avoiding a gray flash before onCreate.
p=r/"app/src/main/AndroidManifest.xml"
s=p.read_text()
old='android:name=".AdTestActivity" android:exported="false" android:theme="@android:style/Theme.Material.NoActionBar"'
assert s.count(old)==1
p.write_text(s.replace(old,'android:name=".AdTestActivity" android:exported="false" android:theme="@style/GyaAdLoading"'))
p=r/"app/src/main/res/values/gya_ad_loading.xml"
p.write_text('<resources><style name="GyaAdLoading" parent="android:style/Theme.Material.NoActionBar"><item name="android:windowBackground">#160B24</item><item name="android:statusBarColor">#160B24</item><item name="android:navigationBarColor">#160B24</item><item name="android:windowAnimationStyle">@null</item></style></resources>')
print("v21 generated; actual AdMob IDs retained; internal candidate only.")
