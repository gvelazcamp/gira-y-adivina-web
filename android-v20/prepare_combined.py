"""Add TV to the debug candidate, using the existing web splash for a provisional banner."""
from pathlib import Path
import shutil
from PIL import Image,ImageOps
r=Path("android-v20-build/app/src/main")
p=r/"AndroidManifest.xml"
s=p.read_text()
old='<uses-feature android:name="android.hardware.touchscreen" android:required="true"/>'
assert s.count(old)==1
s=s.replace(old,'''<uses-feature android:name="android.hardware.touchscreen" android:required="false"/>
 <uses-feature android:name="android.hardware.faketouch" android:required="false"/>
 <uses-feature android:name="android.software.leanback" android:required="false"/>''')
s=s.replace('<application android:name=".Application"', '<application android:banner="@drawable/tv_banner" android:name=".Application"')
s=s.replace('<activity android:name=".LauncherActivity"', '''<activity android:name=".TvActivity" android:exported="true"
  android:theme="@android:style/Theme.Material.NoActionBar" android:screenOrientation="landscape" android:configChanges="keyboardHidden|orientation|screenSize">
  <intent-filter><action android:name="android.intent.action.MAIN"/><category android:name="android.intent.category.LEANBACK_LAUNCHER"/></intent-filter>
 </activity>
 <activity android:name=".LauncherActivity"''')
p.write_text(s)
shutil.copyfile("android-v20/tv/TvActivity.java",r/"java/io/github/gvelazcamp/twa/TvActivity.java")
ImageOps.fit(Image.open("assets/splash-tv.webp").convert("RGB"),(320,180)).save(r/"res/drawable-nodpi/tv_banner.png")
print("Combined debug: mobile + LEANBACK TV; ads remain mobile-only")
