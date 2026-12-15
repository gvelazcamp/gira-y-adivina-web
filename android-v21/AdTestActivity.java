package io.github.gvelazcamp.twa;

import android.app.Activity;
import android.app.UiModeManager;
import android.content.Context;
import android.content.res.Configuration;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import com.google.android.gms.ads.*;
import com.google.android.gms.ads.interstitial.*;
import com.google.android.gms.ads.rewarded.*;
import com.google.android.ump.*;

public final class AdTestActivity extends Activity {
 private static final String INTER="ca-app-pub-3661734143768014/7819986433";
 private static final String REWARD="ca-app-pub-3661734143768014/3190476287";
 private static final Handler MAIN=new Handler(Looper.getMainLooper());
 private static final long MAX_AGE=55*60*1000L;
 interface BridgeResult {void finished(boolean earned);}
 private static String pendingId;
 private static boolean pendingReward;
 private static BridgeResult pendingCallback;
 private static AdTestActivity current;
 private static Context app;
 private static ConsentInformation consent;
 private static boolean sdkReady,sdkStarting,loadingInter,loadingReward,consentRefreshing,consentChecked,consentFormNeeded;
 private static long nextInter,nextReward;
 private static InterstitialAd inter;
 private static RewardedAd reward;
 private static long interAt,rewardAt;
 private static int epoch;
 private String bridgeId;
 private boolean bridgeReward,bridgeEarned,consentReady,resumed,showing,completed;

 static boolean prepareBridge(String id,boolean wantsReward,BridgeResult cb){
  if(pendingId!=null)return false;
  expire();
  if(!consentFormNeeded&&(!consentChecked||!canLoad()||(wantsReward?reward==null:inter==null))){preload();return false;}
  pendingId=id;pendingReward=wantsReward;pendingCallback=cb;return true;
 }
 static void cancelBridge(String id){
  if(!id.equals(pendingId))return;
  if(current!=null&&id.equals(current.bridgeId)){current.finishBridge(false);return;}
  BridgeResult cb=pendingCallback;pendingId=null;pendingCallback=null;
  if(cb!=null)cb.finished(false);
 }
 private boolean active(){
  return !completed&&!isFinishing()&&!isDestroyed()&&bridgeId!=null&&bridgeId.equals(pendingId);
 }
 private void finishBridge(boolean earned){
  if(completed)return;
  completed=true;
  String id=bridgeId;bridgeId=null;
  if(current==this)current=null;
  if(id!=null&&id.equals(pendingId)){
   BridgeResult cb=pendingCallback;pendingId=null;pendingCallback=null;
   if(cb!=null)cb.finished(earned);
  }
  finish();
  overridePendingTransition(0,0);
 }
 private static boolean canLoad(){return app!=null&&consent!=null&&consent.canRequestAds()&&sdkReady&&!consentFormNeeded;}
 private static void clearCache(){
  epoch++;inter=null;reward=null;loadingInter=false;loadingReward=false;
 }
 private static void expire(){
  long now=SystemClock.elapsedRealtime();
  if(inter!=null&&now-interAt>=MAX_AGE)inter=null;
  if(reward!=null&&now-rewardAt>=MAX_AGE)reward=null;
 }
 private static void preload(){
  if(!canLoad()||consentFormNeeded)return;
  expire();final int generation=epoch;
  if(inter==null&&!loadingInter&&SystemClock.elapsedRealtime()>=nextInter){
   loadingInter=true;
   InterstitialAd.load(app,INTER,new AdRequest.Builder().build(),new InterstitialAdLoadCallback(){
    @Override public void onAdLoaded(InterstitialAd ad){
     if(generation!=epoch)return;loadingInter=false;
     if(!canLoad())return;inter=ad;interAt=SystemClock.elapsedRealtime();
     if(current!=null)current.tryShow();
    }
    @Override public void onAdFailedToLoad(LoadAdError e){
     if(generation!=epoch)return;loadingInter=false;nextInter=SystemClock.elapsedRealtime()+30000;MAIN.postDelayed(AdTestActivity::preload,30000);
    }
   });
  }
  if(reward==null&&!loadingReward&&SystemClock.elapsedRealtime()>=nextReward){
   loadingReward=true;
   RewardedAd.load(app,REWARD,new AdRequest.Builder().build(),new RewardedAdLoadCallback(){
    @Override public void onAdLoaded(RewardedAd ad){
     if(generation!=epoch)return;loadingReward=false;
     if(!canLoad())return;reward=ad;rewardAt=SystemClock.elapsedRealtime();
     if(current!=null)current.tryShow();
    }
    @Override public void onAdFailedToLoad(LoadAdError e){
     if(generation!=epoch)return;loadingReward=false;nextReward=SystemClock.elapsedRealtime()+30000;MAIN.postDelayed(AdTestActivity::preload,30000);
    }
   });
  }
 }
 // Called by the existing mobile TWA launcher, before any ad request.
 static void warmup(Activity host){
  if(host.isFinishing()||host.isDestroyed())return;
  app=host.getApplicationContext();
  if(consent==null)consent=UserMessagingPlatform.getConsentInformation(app);
  if(consentChecked){initialize();preload();return;}
  if(consentRefreshing)return;
  consentRefreshing=true;
  consent.requestConsentInfoUpdate(host,new ConsentRequestParameters.Builder().build(),
   ()->{
    consentRefreshing=false;consentChecked=true;
    consentFormNeeded=consent.getConsentStatus()==ConsentInformation.ConsentStatus.REQUIRED;
    if(!consentFormNeeded){initialize();preload();}
    else clearCache();
   },e->{consentRefreshing=false;consentChecked=true;consentFormNeeded=false;initialize();preload();});
 }
 private static void initialize(){
  if(app==null||consent==null||!consent.canRequestAds()||consentFormNeeded||sdkReady||sdkStarting)return;
  sdkStarting=true;
  new Thread(()->MobileAds.initialize(app,s->MAIN.post(()->{
   sdkReady=true;sdkStarting=false;preload();
  }))).start();
 }
 @Override public void onCreate(Bundle saved){
  super.onCreate(saved);
  overridePendingTransition(0,0);
  bridgeId=pendingId;bridgeReward=pendingReward;
  UiModeManager ui=(UiModeManager)getSystemService(UI_MODE_SERVICE);
  if(bridgeId==null||(ui!=null&&ui.getCurrentModeType()==Configuration.UI_MODE_TYPE_TELEVISION)||getPackageManager().hasSystemFeature("android.software.leanback")){finishBridge(false);return;}
  current=this;
  // No content view: the window is translucent, the game remains visible.
  if(consentFormNeeded){
   UserMessagingPlatform.loadAndShowConsentFormIfRequired(this,e->{
    if(!active())return;
    consentFormNeeded=consent.getConsentStatus()==ConsentInformation.ConsentStatus.REQUIRED;
    if(e==null&&consent.canRequestAds()&&!consentFormNeeded){initialize();preload();}
    finishBridge(false);
   });
   return;
  }
  consentReady=true;
 }
 @Override protected void onResume(){super.onResume();resumed=true;if(consentReady){tryShow();if(!showing)finishBridge(false);}}
 @Override protected void onPause(){resumed=false;super.onPause();}
 @Override protected void onDestroy(){if(!completed)finishBridge(false);super.onDestroy();}
 @Override public void onBackPressed(){finishBridge(false);}
 private void done(boolean earned){
  finishBridge(earned);preload();
 }
 private void tryShow(){
  if(!active()||!resumed||showing||!consentReady||!canLoad())return;
  expire();
  if(bridgeReward){
   if(reward==null)return;
   RewardedAd ad=reward;reward=null;showing=true;
   ad.setFullScreenContentCallback(new FullScreenContentCallback(){
    @Override public void onAdDismissedFullScreenContent(){done(bridgeEarned);}
    @Override public void onAdFailedToShowFullScreenContent(AdError e){done(false);}
   });
   try{ad.show(this,r->{if(active())bridgeEarned=true;});}catch(RuntimeException e){done(false);}
  }else{
   if(inter==null)return;
   InterstitialAd ad=inter;inter=null;showing=true;
   ad.setFullScreenContentCallback(new FullScreenContentCallback(){
    @Override public void onAdDismissedFullScreenContent(){done(true);}
    @Override public void onAdFailedToShowFullScreenContent(AdError e){done(false);}
   });
   try{ad.show(this);}catch(RuntimeException e){done(false);}
  }
 }
}
