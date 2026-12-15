package io.github.gvelazcamp.twa;

import android.app.Activity;
import android.app.UiModeManager;
import android.content.Context;
import android.content.res.Configuration;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.SystemClock;
import android.widget.FrameLayout;
import com.google.android.gms.ads.*;
import com.google.android.gms.ads.interstitial.*;
import com.google.android.gms.ads.rewarded.*;
import com.google.android.ump.*;

public final class AdTestActivity extends Activity {
 private static final String INTER="ca-app-pub-3661734143768014/7819986433";
 private static final String REWARD="ca-app-pub-3661734143768014/3190476287";
 private static final Handler MAIN=new Handler(Looper.getMainLooper());
 private static final long MAX_AGE=55*60*1000L;
 private static final long WAIT_MS=25000;
 interface BridgeResult {void finished(boolean earned);}
 private static String pendingId;
 private static boolean pendingReward;
 private static BridgeResult pendingCallback;
 private static AdTestActivity current;
 private static Context app;
 private static ConsentInformation consent;
 private static boolean sdkReady,sdkStarting,loadingInter,loadingReward;
 private static InterstitialAd inter;
 private static RewardedAd reward;
 private static long interAt,rewardAt;
 private static int epoch;
 private String bridgeId;
 private boolean bridgeReward,bridgeEarned,consentReady,resumed,showing,completed;
 private final Runnable timeout=()->{if(!showing)finishBridge(false);};

 static boolean prepareBridge(String id,boolean wantsReward,BridgeResult cb){
  if(pendingId!=null)return false;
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
  completed=true;MAIN.removeCallbacks(timeout);
  String id=bridgeId;bridgeId=null;
  if(current==this)current=null;
  if(id!=null&&id.equals(pendingId)){
   BridgeResult cb=pendingCallback;pendingId=null;pendingCallback=null;
   if(cb!=null)cb.finished(earned);
  }
  finish();
  overridePendingTransition(0,0);
 }
 private static boolean canLoad(){return app!=null&&consent!=null&&consent.canRequestAds()&&sdkReady;}
 private static void clearCache(){
  epoch++;inter=null;reward=null;loadingInter=false;loadingReward=false;
 }
 private static void expire(){
  long now=SystemClock.elapsedRealtime();
  if(inter!=null&&now-interAt>=MAX_AGE)inter=null;
  if(reward!=null&&now-rewardAt>=MAX_AGE)reward=null;
 }
 private static void preload(){
  if(!canLoad())return;
  expire();final int generation=epoch;
  if(inter==null&&!loadingInter){
   loadingInter=true;
   InterstitialAd.load(app,INTER,new AdRequest.Builder().build(),new InterstitialAdLoadCallback(){
    @Override public void onAdLoaded(InterstitialAd ad){
     if(generation!=epoch)return;loadingInter=false;
     if(!canLoad())return;inter=ad;interAt=SystemClock.elapsedRealtime();
     if(current!=null)current.tryShow();
    }
    @Override public void onAdFailedToLoad(LoadAdError e){
     if(generation!=epoch)return;loadingInter=false;
     if(current!=null&&current.consentReady&&!current.bridgeReward&&!current.showing)current.finishBridge(false);
    }
   });
  }
  if(reward==null&&!loadingReward){
   loadingReward=true;
   RewardedAd.load(app,REWARD,new AdRequest.Builder().build(),new RewardedAdLoadCallback(){
    @Override public void onAdLoaded(RewardedAd ad){
     if(generation!=epoch)return;loadingReward=false;
     if(!canLoad())return;reward=ad;rewardAt=SystemClock.elapsedRealtime();
     if(current!=null)current.tryShow();
    }
    @Override public void onAdFailedToLoad(LoadAdError e){
     if(generation!=epoch)return;loadingReward=false;
     if(current!=null&&current.consentReady&&current.bridgeReward&&!current.showing)current.finishBridge(false);
    }
   });
  }
 }
 private void afterConsent(){
  if(!active())return;
  if(!consent.canRequestAds()){clearCache();finishBridge(false);return;}
  consentReady=true;
  if(sdkReady){tryShow();preload();return;}
  if(!sdkStarting){
   sdkStarting=true;
   new Thread(()->MobileAds.initialize(app,s->MAIN.post(()->{
    sdkReady=true;sdkStarting=false;
    if(current!=null)current.tryShow();
    preload();
   }))).start();
  }
 }
 @Override public void onCreate(Bundle saved){
  super.onCreate(saved);
  overridePendingTransition(0,0);
  bridgeId=pendingId;bridgeReward=pendingReward;
  UiModeManager ui=(UiModeManager)getSystemService(UI_MODE_SERVICE);
  if(bridgeId==null||(ui!=null&&ui.getCurrentModeType()==Configuration.UI_MODE_TYPE_TELEVISION)||getPackageManager().hasSystemFeature("android.software.leanback")){finishBridge(false);return;}
  current=this;
  int violet=Color.parseColor("#160B24");
  getWindow().setBackgroundDrawable(new ColorDrawable(violet));
  getWindow().setStatusBarColor(violet);
  getWindow().setNavigationBarColor(violet);
  FrameLayout blank=new FrameLayout(this);blank.setBackgroundColor(violet);setContentView(blank);
  app=getApplicationContext();
  consent=UserMessagingPlatform.getConsentInformation(app);
  MAIN.postDelayed(timeout,WAIT_MS);
  consent.requestConsentInfoUpdate(this,new ConsentRequestParameters.Builder().build(),
   ()->{
    if(!active())return;
    UserMessagingPlatform.loadAndShowConsentFormIfRequired(this,e->{
     if(!active())return;
     if(e!=null){finishBridge(false);return;}
     afterConsent();
    });
   },e->{if(!active())return;finishBridge(false);});
 }
 @Override protected void onResume(){super.onResume();resumed=true;tryShow();}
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
   RewardedAd ad=reward;reward=null;showing=true;MAIN.removeCallbacks(timeout);
   ad.setFullScreenContentCallback(new FullScreenContentCallback(){
    @Override public void onAdDismissedFullScreenContent(){done(bridgeEarned);}
    @Override public void onAdFailedToShowFullScreenContent(AdError e){done(false);}
   });
   try{ad.show(this,r->{if(active())bridgeEarned=true;});}catch(RuntimeException e){done(false);}
  }else{
   if(inter==null)return;
   InterstitialAd ad=inter;inter=null;showing=true;MAIN.removeCallbacks(timeout);
   ad.setFullScreenContentCallback(new FullScreenContentCallback(){
    @Override public void onAdDismissedFullScreenContent(){done(true);}
    @Override public void onAdFailedToShowFullScreenContent(AdError e){done(false);}
   });
   try{ad.show(this);}catch(RuntimeException e){done(false);}
  }
 }
}
