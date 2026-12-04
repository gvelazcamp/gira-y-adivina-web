
# Native v20 candidate - mobile only, debug ONLY
from pathlib import Path
import shutil
root=Path("android-v20-build")
def put(p,s):
 f=root/p; f.parent.mkdir(parents=True,exist_ok=True); f.write_text(s.strip()+"\n",encoding="utf-8")
put("settings.gradle", """
pluginManagement { repositories { google(); mavenCentral(); gradlePluginPortal() } }
dependencyResolutionManagement { repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS); repositories { google(); mavenCentral() } }
rootProject.name = 'GYA-V20-PRUEBA'
include ':app'
""")
put("gradle.properties", "android.useAndroidX=true\norg.gradle.jvmargs=-Xmx2048m")
put("app/build.gradle", """
plugins { id 'com.android.application' version '8.9.1' }
android {
 namespace 'io.github.gvelazcamp.twa'
 compileSdk 36
 defaultConfig { applicationId 'io.github.gvelazcamp.twa'; minSdk 24; targetSdk 36; versionCode 20; versionName '1.0.0.20' }
 buildTypes { debug { debuggable true }; release { minifyEnabled false } }
 compileOptions { sourceCompatibility JavaVersion.VERSION_17; targetCompatibility JavaVersion.VERSION_17 }
}
dependencies {
 implementation 'com.google.androidbrowserhelper:androidbrowserhelper:2.7.4'
 implementation 'com.google.androidbrowserhelper:billing:1.2.0'
 implementation 'com.android.billingclient:billing:8.3.0'
 implementation 'com.google.android.gms:play-services-ads:25.5.0'
 implementation 'com.google.android.ump:user-messaging-platform:4.0.0'
}
gradle.taskGraph.whenReady { graph ->
 if(graph.allTasks.any { it.name.toLowerCase().contains('release') }) throw new GradleException('NO PUBLICAR: solo compilacion debug de prueba')
}
""")
put("app/src/main/AndroidManifest.xml", """
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
 <uses-permission android:name="android.permission.INTERNET"/>
 <uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>
 <uses-feature android:name="android.hardware.touchscreen" android:required="true"/>
 <application android:name=".Application" android:allowBackup="true" android:label="@string/appName" android:icon="@mipmap/ic_launcher" android:supportsRtl="true" android:manageSpaceActivity="com.google.androidbrowserhelper.trusted.ManageDataLauncherActivity" android:theme="@android:style/Theme.Translucent.NoTitleBar">
  <meta-data android:name="asset_statements" android:resource="@string/assetStatements"/>
  <meta-data android:name="web_manifest_url" android:value="https://girayadivina.com/manifest.json"/>
  <meta-data android:name="twa_generator" android:value="PWABuilder"/>
  <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-3940256099942544~3347511713"/>
  <meta-data android:name="com.google.android.gms.ads.DELAY_APP_MEASUREMENT_INIT" android:value="true"/>
  <activity android:name=".LauncherActivity" android:label="@string/launcherName" android:exported="true" android:alwaysRetainTaskState="true">
   <meta-data android:name="android.support.customtabs.trusted.DEFAULT_URL" android:value="@string/launchUrl"/>
   <meta-data android:name="android.support.customtabs.trusted.ADDITIONAL_TRUSTED_ORIGINS" android:resource="@array/additional_trusted_origins"/>
   <meta-data android:name="android.support.customtabs.trusted.STATUS_BAR_COLOR" android:resource="@color/themeColor"/>
   <meta-data android:name="android.support.customtabs.trusted.STATUS_BAR_COLOR_DARK" android:resource="@color/themeColor"/>
   <meta-data android:name="android.support.customtabs.trusted.NAVIGATION_BAR_COLOR" android:resource="@color/themeColor"/>
   <meta-data android:name="android.support.customtabs.trusted.NAVIGATION_BAR_COLOR_DARK" android:resource="@color/themeColor"/>
   <meta-data android:name="androix.browser.trusted.NAVIGATION_BAR_DIVIDER_COLOR" android:resource="@color/themeColor"/>
   <meta-data android:name="androix.browser.trusted.NAVIGATION_BAR_DIVIDER_COLOR_DARK" android:resource="@color/themeColor"/>
   <meta-data android:name="android.support.customtabs.trusted.SPLASH_IMAGE_DRAWABLE" android:resource="@drawable/splash"/>
   <meta-data android:name="android.support.customtabs.trusted.SPLASH_SCREEN_BACKGROUND_COLOR" android:resource="@color/themeColor"/>
   <meta-data android:name="android.support.customtabs.trusted.SPLASH_SCREEN_FADE_OUT_DURATION" android:value="300"/>
   <meta-data android:name="android.support.customtabs.trusted.FILE_PROVIDER_AUTHORITY" android:value="io.github.gvelazcamp.twa.fileprovider"/>
   <meta-data android:name="android.app.shortcuts" android:resource="@xml/shortcuts"/>
   <meta-data android:name="android.support.customtabs.trusted.FALLBACK_STRATEGY" android:value="customtabs"/>
   <meta-data android:name="android.support.customtabs.trusted.SCREEN_ORIENTATION" android:value="portrait"/>
   <intent-filter><action android:name="android.intent.action.MAIN"/><category android:name="android.intent.category.LAUNCHER"/></intent-filter>
   <intent-filter android:autoVerify="true"><action android:name="android.intent.action.VIEW"/><category android:name="android.intent.category.DEFAULT"/><category android:name="android.intent.category.BROWSABLE"/><data android:scheme="https" android:host="girayadivina.com"/></intent-filter>
   <intent-filter android:autoVerify="true"><action android:name="android.intent.action.VIEW"/><category android:name="android.intent.category.DEFAULT"/><category android:name="android.intent.category.BROWSABLE"/><data android:scheme="https" android:host="gvelazcamp.github.io"/></intent-filter>
  </activity>
  <service android:name="androidx.browser.customtabs.PostMessageService" android:exported="true"/>
  <activity android:name=".AdTestActivity" android:exported="false" android:theme="@android:style/Theme.Material.NoActionBar" android:label="GYA AdMob SOLO PRUEBA"/>
  <activity android:name="com.google.androidbrowserhelper.trusted.ManageDataLauncherActivity" android:exported="false" android:enabled="true" android:excludeFromRecents="true">
   <meta-data android:name="android.support.customtabs.trusted.MANAGE_SPACE_URL" android:value="@string/launchUrl"/>
   <intent-filter><action android:name="android.intent.action.APPLICATION_PREFERENCES"/><category android:name="android.intent.category.DEFAULT"/></intent-filter>
  </activity>
  <activity android:name="com.google.androidbrowserhelper.trusted.FocusActivity"/>
  <activity android:name="com.google.androidbrowserhelper.trusted.WebViewFallbackActivity" android:configChanges="orientation|screenSize"/>
  <activity android:name="com.google.androidbrowserhelper.trusted.NotificationPermissionRequestActivity"/>
  <provider android:name="androidx.core.content.FileProvider" android:authorities="io.github.gvelazcamp.twa.fileprovider" android:exported="false" android:grantUriPermissions="true">
   <meta-data android:name="android.support.FILE_PROVIDER_PATHS" android:resource="@xml/filepaths"/>
  </provider>
  <service android:name=".DelegationService" android:enabled="true" android:exported="true">
   <meta-data android:name="android.support.customtabs.trusted.SMALL_ICON" android:resource="@drawable/ic_notification_icon"/>
   <intent-filter><action android:name="android.support.customtabs.trusted.TRUSTED_WEB_ACTIVITY_SERVICE"/><category android:name="android.intent.category.DEFAULT"/></intent-filter>
  </service>
  <activity android:name="com.google.androidbrowserhelper.playbilling.provider.PaymentActivity" android:theme="@android:style/Theme.Translucent.NoTitleBar" android:exported="true" android:configChanges="keyboardHidden|keyboard|orientation|screenLayout|screenSize">
   <intent-filter><action android:name="org.chromium.intent.action.PAY"/></intent-filter>
   <meta-data android:name="org.chromium.default_payment_method_name" android:value="https://play.google.com/billing"/>
  </activity>
  <service android:name="com.google.androidbrowserhelper.playbilling.provider.PaymentService" android:exported="true"><intent-filter><action android:name="org.chromium.intent.action.IS_READY_TO_PAY"/></intent-filter></service>
 </application>
</manifest>
""")
put("app/src/main/res/values/values.xml", r"""
<resources>
 <string name="appName">Girá y Adiviná Rioplatense — PRUEBA 20</string>
 <string name="launcherName">Girá y Adiviná — PRUEBA</string>
 <string name="launchUrl">https://girayadivina.com/index.html?comprobar_partida=1&amp;gyaAdsNativeTest=1</string>
 <string name="assetStatements">[{\"relation\":[\"delegate_permission/common.handle_all_urls\"],\"target\":{\"namespace\":\"web\",\"site\":\"https://girayadivina.com\"}},{\"relation\":[\"delegate_permission/common.handle_all_urls\"],\"target\":{\"namespace\":\"web\",\"site\":\"https://gvelazcamp.github.io\"}}]</string>
 <string-array name="additional_trusted_origins"><item>https://gvelazcamp.github.io</item></string-array>
 <color name="themeColor">#160B24</color>
</resources>
""")
put("app/src/main/res/xml/filepaths.xml", '<paths><files-path path="twa_splash/" name="twa_splash"/></paths>')
put("app/src/main/res/xml/shortcuts.xml", '<shortcuts xmlns:android="http://schemas.android.com/apk/res/android"/>')
java="app/src/main/java/io/github/gvelazcamp/twa/"
put(java+"Application.java", "package io.github.gvelazcamp.twa; public class Application extends android.app.Application {}")
put(java+"LauncherActivity.java", """
package io.github.gvelazcamp.twa;
import android.app.UiModeManager;
import android.content.Intent;
import android.content.res.Configuration;
import android.content.pm.ActivityInfo;
import android.content.pm.ApplicationInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import androidx.browser.customtabs.CustomTabsCallback;
import androidx.browser.customtabs.CustomTabsClient;
import androidx.browser.customtabs.CustomTabsServiceConnection;
import android.content.ComponentName;
import androidx.browser.customtabs.CustomTabsService;
import androidx.browser.customtabs.CustomTabsSession;
import com.google.androidbrowserhelper.trusted.QualityEnforcer;
import com.google.androidbrowserhelper.trusted.TwaLauncher;
import java.lang.reflect.Field;
import java.util.UUID;
import org.json.JSONObject;

public class LauncherActivity extends com.google.androidbrowserhelper.trusted.LauncherActivity {
 private static final Uri ORIGIN=Uri.parse("https://girayadivina.com");
 private final Handler handler=new Handler(Looper.getMainLooper());
 private CustomTabsSession session;
 private String token, activeId;
 private boolean validated=false, destroyed=false;
 private boolean warmupBound=false, warmed=false, pageReady=false;
 private int attempts=0;
 private final CustomTabsServiceConnection warmupConnection=new CustomTabsServiceConnection(){
  @Override public void onCustomTabsServiceConnected(ComponentName name,CustomTabsClient client){
   warmed=client.warmup(0L);Log.i("GYAAds","warmup="+warmed+" browser="+name.getPackageName());
   if(pageReady&&warmed)validateOrigin();
  }
  @Override public void onServiceDisconnected(ComponentName name){warmed=false;}
 };
 private void validateOrigin(){
  if(!allowed()||!pageReady||!warmed||validated||attempts>=3)return;
  session=readSession();if(session==null)return;
  attempts++;
  try{boolean accepted=session.validateRelationship(CustomTabsService.RELATION_USE_AS_ORIGIN,ORIGIN,null);Log.i("GYAAds","validate accepted="+accepted+" attempt="+attempts);}
  catch(RuntimeException e){Log.w("GYAAds","validation failed",e);}
 }
 private int generation=0;
 private boolean allowed(){
  UiModeManager ui=(UiModeManager)getSystemService(UI_MODE_SERVICE);
  return !destroyed&&(getApplicationInfo().flags&ApplicationInfo.FLAG_DEBUGGABLE)!=0
   &&(ui==null||ui.getCurrentModeType()!=Configuration.UI_MODE_TYPE_TELEVISION)
   &&!getPackageManager().hasSystemFeature("android.software.leanback");
 }
 // DEBUG-only experiment pinned to ABH 2.7.4. Do not ship reflection in production.
 private CustomTabsSession readSession(){
  try{
   Field launcher=com.google.androidbrowserhelper.trusted.LauncherActivity.class.getDeclaredField("mTwaLauncher");
   launcher.setAccessible(true);Object twa=launcher.get(this);
   if(twa==null)return null;
   Field field=TwaLauncher.class.getDeclaredField("mSession");field.setAccessible(true);
   return (CustomTabsSession)field.get(twa);
  }catch(Exception e){Log.w("GYAAds","Bridge unavailable");return null;}
 }
 private void reset(){generation++;validated=false;pageReady=false;attempts=0;token=null;activeId=null;session=null;}
 private void send(JSONObject message){
  if(allowed()&&session!=null&&validated)try{int rc=session.postMessage(message.toString(),null);Log.i("GYAAds","send "+message.optString("type")+" result="+rc);}catch(RuntimeException e){reset();}
 }
 private void result(String requestToken,String id,String kind,boolean earned){
  if(!requestToken.equals(token)||!id.equals(activeId))return;
  activeId=null;
  try{send(new JSONObject().put("v",1).put("type","gya-admob-result").put("session",requestToken)
    .put("id",id).put("kind",kind).put("earned",earned));}catch(Exception ignored){}
 }
 private final CustomTabsCallback callback=new QualityEnforcer(){
  @Override public void onNavigationEvent(int event,Bundle extras){
   super.onNavigationEvent(event,extras);
   if(event==NAVIGATION_STARTED||event==NAVIGATION_FAILED||event==NAVIGATION_ABORTED){reset();return;}
   if(event!=NAVIGATION_FINISHED||!allowed())return;
   final int n=++generation;
   handler.postDelayed(()->{
    if(n!=generation||!allowed())return;
    pageReady=true;validateOrigin();
   },300);
  }
  @Override public void onRelationshipValidationResult(int relation,Uri origin,boolean ok,Bundle extras){
   super.onRelationshipValidationResult(relation,origin,ok,extras);
   // requestPostMessageChannel itself triggers another relationship callback.
   // Never reopen an already requested channel on that callback.
   if(!allowed()||session==null||validated||relation!=CustomTabsService.RELATION_USE_AS_ORIGIN||!ORIGIN.equals(origin))return;
   Log.i("GYAAds","DAL verified="+ok);
   if(!ok){final int n=generation;handler.postDelayed(()->{if(n==generation)validateOrigin();},2000);return;}
   validated=true;
   try{if(!session.requestPostMessageChannel(ORIGIN,ORIGIN,new Bundle()))reset();}catch(RuntimeException e){reset();}
  }
  @Override public void onMessageChannelReady(Bundle extras){
   super.onMessageChannelReady(extras);
   if(!allowed()||!validated||session==null||token!=null)return;
   token=UUID.randomUUID().toString();
   try{send(new JSONObject().put("v",1).put("type","gya-admob-hello").put("session",token));}catch(Exception ignored){}
  }
  @Override public void onPostMessage(String message,Bundle extras){
   super.onPostMessage(message,extras);
   if(!allowed()||!validated||token==null||message==null||message.length()>2048)return;
   try{
    JSONObject m=new JSONObject(message);
    Log.i("GYAAds","received "+m.optString("type"));
    if(m.optInt("v")==1&&"gya-admob-web-ready".equals(m.optString("type"))){
     send(new JSONObject().put("v",1).put("type","gya-admob-hello").put("session",token));return;
    }
    if(activeId!=null)return;
    String id=m.optString("id"),kind=m.optString("kind"),t=token;
    if(m.optInt("v")!=1||!"gya-admob-request".equals(m.optString("type"))||!t.equals(m.optString("session"))
       ||!id.matches("[a-fA-F0-9-]{36}")||!("rewarded".equals(kind)||"interstitial".equals(kind)))return;
    activeId=id;
    boolean accepted=AdTestActivity.prepareBridge(id,"rewarded".equals(kind),ok->handler.post(()->result(t,id,kind,ok)));
    if(!accepted){result(t,id,kind,false);return;}
    try{startActivity(new Intent(LauncherActivity.this,AdTestActivity.class));}
    catch(RuntimeException e){AdTestActivity.cancelBridge(id);}
    handler.postDelayed(()->{if(t.equals(token)&&id.equals(activeId)){AdTestActivity.cancelBridge(id);result(t,id,kind,false);}},110000);
   }catch(Exception ignored){}
  }
 };
 @Override protected CustomTabsCallback getCustomTabsCallback(){return callback;}
 @Override protected void onCreate(Bundle b){
  if(allowed()){
   String browser=CustomTabsClient.getPackageName(this,null);
   if(browser!=null)warmupBound=CustomTabsClient.bindCustomTabsService(this,browser,warmupConnection);
  }
  super.onCreate(b);
  if(Build.VERSION.SDK_INT>Build.VERSION_CODES.O)setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_USER_PORTRAIT);
  else setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
 }
 @Override protected void onDestroy(){destroyed=true;reset();handler.removeCallbacksAndMessages(null);if(warmupBound){unbindService(warmupConnection);warmupBound=false;}super.onDestroy();}
}
""")
put(java+"DelegationService.java", """
package io.github.gvelazcamp.twa;
import com.google.androidbrowserhelper.playbilling.digitalgoods.DigitalGoodsRequestHandler;
public class DelegationService extends com.google.androidbrowserhelper.trusted.DelegationService {
 @Override public void onCreate(){super.onCreate();registerExtraCommandHandler(new DigitalGoodsRequestHandler(getApplicationContext()));}
}
""")
put(java+"AdTestActivity.java", """
package io.github.gvelazcamp.twa;
import android.app.*;
import android.content.res.Configuration;
import android.content.pm.ApplicationInfo;
import android.os.*;
import android.widget.*;
import com.google.android.gms.ads.*;
import com.google.android.gms.ads.interstitial.*;
import com.google.android.gms.ads.rewarded.*;
import com.google.android.ump.*;
public final class AdTestActivity extends Activity {
 private static final String INTER="ca-app-pub-3940256099942544/1033173712";
 private static final String REWARD="ca-app-pub-3940256099942544/5224354917";
 interface BridgeResult {void finished(boolean earned);}
 private static String pendingId;
 private static boolean pendingReward;
 private static BridgeResult pendingCallback;
 private String bridgeId;
 private boolean bridgeReward;
 private boolean bridgeEarned;
 private boolean bridgeStarted;
 static boolean prepareBridge(String id,boolean reward,BridgeResult cb){
  if(pendingId!=null)return false;
  pendingId=id;pendingReward=reward;pendingCallback=cb;return true;
 }
 static void cancelBridge(String id){
  if(!id.equals(pendingId))return;
  BridgeResult cb=pendingCallback;pendingId=null;pendingCallback=null;
  if(cb!=null)cb.finished(false);
 }
 private void finishBridge(boolean earned){
  if(bridgeId==null)return;
  String id=bridgeId;bridgeId=null;
  if(id.equals(pendingId)){
   BridgeResult cb=pendingCallback;pendingId=null;pendingCallback=null;
   if(cb!=null)cb.finished(earned);
  }
  finish();
 }
 @Override protected void onDestroy(){if(bridgeId!=null)finishBridge(false);super.onDestroy();}
 private ConsentInformation consent;
 private boolean initialized=false,busy=false;
 private int lives=0;
 private Button inter,reward,privacy;
 private TextView status;
 private boolean active(){return !isFinishing()&&!isDestroyed();}
 private void update(String s){
  if(!active())return;
  status.setText(s+"\\nVidas ficticias: "+lives);
  boolean enabled=initialized&&!busy&&consent!=null&&consent.canRequestAds();
  inter.setEnabled(enabled); reward.setEnabled(enabled);
  privacy.setEnabled(!busy&&consent!=null&&consent.getPrivacyOptionsRequirementStatus()==ConsentInformation.PrivacyOptionsRequirementStatus.REQUIRED);
 }
 @Override public void onCreate(Bundle saved){
  super.onCreate(saved);
  android.util.Log.i("GYAAdSDK","AdTestActivity started");
  UiModeManager ui=(UiModeManager)getSystemService(UI_MODE_SERVICE);
  if((getApplicationInfo().flags&ApplicationInfo.FLAG_DEBUGGABLE)==0 || (ui!=null&&ui.getCurrentModeType()==Configuration.UI_MODE_TYPE_TELEVISION) || getPackageManager().hasSystemFeature("android.software.leanback")){finish();return;}
  bridgeId=pendingId;bridgeReward=pendingReward;
  if(bridgeId==null){finish();return;}
  LinearLayout l=new LinearLayout(this);l.setOrientation(1);l.setPadding(32,48,32,32);
  status=new TextView(this);l.addView(status);
  inter=new Button(this);inter.setText("Intersticial de prueba");l.addView(inter);
  reward=new Button(this);reward.setText("Bonificado de prueba");l.addView(reward);
  privacy=new Button(this);privacy.setText("Privacidad");l.addView(privacy);
  setContentView(l);
  inter.setVisibility(android.view.View.GONE);reward.setVisibility(android.view.View.GONE);
  privacy.setOnClickListener(v->UserMessagingPlatform.showPrivacyOptionsForm(this,e->update("Privacidad actualizada")));
  consent=UserMessagingPlatform.getConsentInformation(this); update("PRUEBA AISLADA. No modifica tu partida.");
  consent.requestConsentInfoUpdate(this,new ConsentRequestParameters.Builder().build(),
   ()->UserMessagingPlatform.loadAndShowConsentFormIfRequired(this,e->{
    if(!active()||e!=null||!consent.canRequestAds()){update("Sin consentimiento");finishBridge(false);return;}
    new Thread(()->MobileAds.initialize(getApplicationContext(),s->runOnUiThread(()->{initialized=true;update("SDK listo");if(!bridgeStarted&&bridgeId!=null&&bridgeId.equals(pendingId)){bridgeStarted=true;load(bridgeReward);}else finishBridge(false);}))).start();
   }),e->{update("Consentimiento no disponible");finishBridge(false);});
 }
 private void done(String s){android.util.Log.i("GYAAdSDK","finished "+s+" earned="+bridgeEarned);busy=false;update(s);finishBridge(bridgeEarned);}
 private void load(boolean rewarded){
  if(!active()||busy||!initialized||!consent.canRequestAds()||bridgeId==null||!bridgeId.equals(pendingId)){finishBridge(false);return;}
  busy=true;update("Cargando anuncio oficial de prueba");
  if(rewarded){
   RewardedAd.load(this,REWARD,new AdRequest.Builder().build(),new RewardedAdLoadCallback(){
    @Override public void onAdLoaded(RewardedAd ad){
     if(!active()||!consent.canRequestAds()||bridgeId==null||!bridgeId.equals(pendingId)){done("No disponible");return;}
     android.util.Log.i("GYAAdSDK","sample ad loaded");
     final boolean[] earned={false};
     ad.setFullScreenContentCallback(new FullScreenContentCallback(){
      @Override public void onAdShowedFullScreenContent(){android.util.Log.i("GYAAdSDK","sample ad shown");}
      @Override public void onAdDismissedFullScreenContent(){done(earned[0]?"Recompensa confirmada":"Sin recompensa");}
      @Override public void onAdFailedToShowFullScreenContent(AdError e){done("No se pudo mostrar");}
     });
     ad.show(AdTestActivity.this,r->{if(active()&&!earned[0]){earned[0]=true;bridgeEarned=true;android.util.Log.i("GYAAdSDK","sample reward earned");lives++;update("Vida de prueba");}});
    }
    @Override public void onAdFailedToLoad(LoadAdError e){done("No hay anuncio: "+e.getCode());}
   });
  }else{
   InterstitialAd.load(this,INTER,new AdRequest.Builder().build(),new InterstitialAdLoadCallback(){
    @Override public void onAdLoaded(InterstitialAd ad){
     if(!active()||!consent.canRequestAds()||bridgeId==null||!bridgeId.equals(pendingId)){done("No disponible");return;}
     android.util.Log.i("GYAAdSDK","sample ad loaded");
     ad.setFullScreenContentCallback(new FullScreenContentCallback(){
      @Override public void onAdShowedFullScreenContent(){android.util.Log.i("GYAAdSDK","sample ad shown");}
      @Override public void onAdDismissedFullScreenContent(){bridgeEarned=true;done("Anuncio cerrado");}
      @Override public void onAdFailedToShowFullScreenContent(AdError e){done("No se pudo mostrar");}
     });
     ad.show(AdTestActivity.this);
    }
    @Override public void onAdFailedToLoad(LoadAdError e){done("No hay anuncio: "+e.getCode());}
   });
  }
 }
}
""")
# Source assets are from the current web repo. These are not asserted identical to v19.
res=root/"app/src/main/res"
for name,src in [("mipmap-mdpi/ic_launcher.png","icono-192.png"),("drawable-nodpi/splash.png","icono-512.png"),("drawable-mdpi/ic_notification_icon.png","icono-192.png")]:
 target=res/name;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(src,target)
print("Generated mobile v20 debug project. Release disabled; no native TV activity.")
