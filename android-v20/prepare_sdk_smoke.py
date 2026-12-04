"""Add a disposable Android instrumentation project for Google sample ad units.
Never used by the normal mobile build. Does not launch the game or use its data."""
from pathlib import Path
r=Path("android-v20-build/app")
p=r/"build.gradle"
s=p.read_text()
s=s.replace("versionCode 20; versionName '1.0.0.20'","versionCode 20; versionName '1.0.0.20'; testInstrumentationRunner 'androidx.test.runner.AndroidJUnitRunner'")
s=s.replace("applicationId 'io.github.gvelazcamp.twa'","applicationId 'io.github.gvelazcamp.twa.sdkcheck'")
s=s.replace("dependencies {","dependencies {\n androidTestImplementation 'androidx.test:runner:1.6.2'\n androidTestImplementation 'androidx.test.ext:junit:1.2.1'")
p.write_text(s)
p=r/"src/androidTest/java/io/github/gvelazcamp/twa/AdSdkSmokeTest.java"
p.parent.mkdir(parents=True,exist_ok=True)
p.write_text("""
package io.github.gvelazcamp.twa;

import android.content.Context;
import android.util.Log;
import androidx.test.ext.junit.runners.AndroidJUnit4;
import androidx.test.platform.app.InstrumentationRegistry;
import com.google.android.gms.ads.*;
import com.google.android.gms.ads.interstitial.*;
import com.google.android.gms.ads.rewarded.*;
import org.junit.Test;
import org.junit.runner.RunWith;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicReference;
import static org.junit.Assert.*;

@RunWith(AndroidJUnit4.class)
public class AdSdkSmokeTest {
 private static final String TAG="GYA_SDK_SMOKE";
 @Test public void loadOfficialSampleAds() throws Exception {
  Context ctx=InstrumentationRegistry.getInstrumentation().getTargetContext();
  assertEquals("io.github.gvelazcamp.twa.sdkcheck",ctx.getPackageName());
  CountDownLatch init=new CountDownLatch(1);
  CountDownLatch loads=new CountDownLatch(2);
  AtomicReference<String> inter=new AtomicReference<>("no callback");
  AtomicReference<String> reward=new AtomicReference<>("no callback");
  // Disposable emulator; Google's public SAMPLE app/unit IDs only.
  // No user account, no production requests, no ad clicks, no rewarded grant.
  new Thread(()->MobileAds.initialize(ctx,status->init.countDown())).start();
  assertTrue("SDK initialization timed out",init.await(60,TimeUnit.SECONDS));
  InstrumentationRegistry.getInstrumentation().runOnMainSync(()->{
   InterstitialAd.load(ctx,"ca-app-pub-3940256099942544/1033173712",new AdRequest.Builder().build(),new InterstitialAdLoadCallback(){
    @Override public void onAdLoaded(InterstitialAd ad){inter.set("loaded");loads.countDown();}
    @Override public void onAdFailedToLoad(LoadAdError e){inter.set("failed "+e.getCode()+": "+e.getMessage());loads.countDown();}
   });
   RewardedAd.load(ctx,"ca-app-pub-3940256099942544/5224354917",new AdRequest.Builder().build(),new RewardedAdLoadCallback(){
    @Override public void onAdLoaded(RewardedAd ad){reward.set("loaded");loads.countDown();}
    @Override public void onAdFailedToLoad(LoadAdError e){reward.set("failed "+e.getCode()+": "+e.getMessage());loads.countDown();}
   });
  });
  assertTrue("Test ad callbacks timed out",loads.await(120,TimeUnit.SECONDS));
  Log.i(TAG,"INTERSTITIAL="+inter.get()+" REWARDED="+reward.get());
  assertEquals("Interstitial sample", "loaded",inter.get());
  assertEquals("Rewarded sample", "loaded",reward.get());
 }
}
""".strip()+"\n")
