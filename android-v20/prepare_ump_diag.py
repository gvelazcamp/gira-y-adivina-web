"""DIAGNÓSTICO (04/12/2026): reproduce en emulador el paso que falla en el celular de Gonzalo.
Usa el ID REAL de la app AdMob (ca-app-pub-3661734143768014~7285031328) con unidades de PRUEBA de Google,
y agrega logs a AdTestActivity para ver consentimiento (UMP) y carga. Solo debug, nunca release."""
from pathlib import Path
r=Path("android-v20-build/app")
def patch(path,pairs):
 p=r/path;s=p.read_text()
 for a,b in pairs:
  assert a in s,(path,a);s=s.replace(a,b)
 p.write_text(s)
patch("src/main/AndroidManifest.xml",[("ca-app-pub-3940256099942544~3347511713","ca-app-pub-3661734143768014~7285031328")])
patch("src/main/java/io/github/gvelazcamp/twa/AdTestActivity.java",[
 ("private void update(String s){","private void update(String s){android.util.Log.i(\"GYAAdSDK\",\"estado: \"+s);"),
 ("e->{update(\"Consentimiento no disponible\");","e->{android.util.Log.i(\"GYAAdSDK\",\"UMP requestConsentInfoUpdate ERROR \"+e.getErrorCode()+\": \"+e.getMessage());update(\"Consentimiento no disponible\");"),
 ("if(!active()||e!=null||!consent.canRequestAds()){","android.util.Log.i(\"GYAAdSDK\",\"UMP form error=\"+(e==null?\"ninguno\":e.getErrorCode()+\": \"+e.getMessage())+\" canRequestAds=\"+consent.canRequestAds()+\" status=\"+consent.getConsentStatus());if(!active()||e!=null||!consent.canRequestAds()){"),
 ("@Override public void onAdFailedToLoad(LoadAdError e){done(\"No hay anuncio: \"+e.getCode());}","@Override public void onAdFailedToLoad(LoadAdError e){android.util.Log.i(\"GYAAdSDK\",\"carga fallo \"+e.getCode()+\": \"+e.getMessage());done(\"No hay anuncio: \"+e.getCode());}"),
])
p=r/"build.gradle";s=p.read_text()
s=s.replace("versionCode 20; versionName '1.0.0.20'","versionCode 20; versionName '1.0.0.20'; testInstrumentationRunner 'androidx.test.runner.AndroidJUnitRunner'")
s=s.replace("dependencies {","dependencies {\n androidTestImplementation 'androidx.test:runner:1.6.2'\n androidTestImplementation 'androidx.test.ext:junit:1.2.1'",1)
p.write_text(s)
t=r/"src/androidTest/java/io/github/gvelazcamp/twa/AdBridgeDiagTest.java";t.parent.mkdir(parents=True,exist_ok=True)
t.write_text("""package io.github.gvelazcamp.twa;
import android.content.Intent;import android.util.Log;
import androidx.test.ext.junit.runners.AndroidJUnit4;import androidx.test.platform.app.InstrumentationRegistry;
import org.junit.Test;import org.junit.runner.RunWith;
import java.util.concurrent.CountDownLatch;import java.util.concurrent.TimeUnit;
@RunWith(AndroidJUnit4.class)
public class AdBridgeDiagTest{
 @Test public void mismoCaminoQueElPuente()throws Exception{
  CountDownLatch fin=new CountDownLatch(1);final boolean[] r={false};
  InstrumentationRegistry.getInstrumentation().runOnMainSync(()->AdTestActivity.prepareBridge("11111111-1111-1111-1111-111111111111",false,ok->{r[0]=ok;fin.countDown();}));
  Intent i=new Intent(InstrumentationRegistry.getInstrumentation().getTargetContext(),AdTestActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
  InstrumentationRegistry.getInstrumentation().getTargetContext().startActivity(i);
  boolean termino=fin.await(75,TimeUnit.SECONDS);
  Log.i("GYAAdSDK","DIAG resultado termino="+termino+" earned="+r[0]);
 }
}
""")
print("Diagnóstico UMP preparado (solo debug)")
