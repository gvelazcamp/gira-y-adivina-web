const assert=require("node:assert/strict");
const create=require("../gya-ads-h5-provider.js");
(async()=>{
 let allow=false,api=false,eligible=true,placement;
 const p=create({adBreak:x=>{placement=x;},apiReady:()=>api,consent:()=>allow,eligible:()=>eligible});
 assert.equal(await p.show("rewarded"),false);api=true;allow=true;
 let reward=p.show("rewarded");assert.equal(p.ready(),false);assert.equal(await p.show("rewarded"),false);
 let invoked=0;placement.beforeReward(()=>invoked++);placement.beforeReward(()=>invoked++);assert.equal(invoked,1);
 placement.beforeAd();placement.adViewed();placement.afterAd();placement.adBreakDone({breakStatus:"viewed"});assert.equal(await reward,true);
 placement.adViewed();placement.adBreakDone({breakStatus:"viewed"});
 reward=p.show("rewarded");placement.beforeReward(()=>{});placement.beforeAd();placement.adDismissed();placement.afterAd();placement.adBreakDone({breakStatus:"dismissed"});assert.equal(await reward,false);
 reward=p.show("rewarded");placement.adBreakDone({breakStatus:"noAdPreloaded"});assert.equal(await reward,false);
 let inter=p.show("interstitial");placement.beforeAd();placement.afterAd();placement.adBreakDone({breakStatus:"viewed"});assert.equal(await inter,true);
 eligible=false;assert.equal(await p.show("interstitial"),false);
 eligible=true;allow=false;assert.equal(await p.show("rewarded"),false);
 const err=create({adBreak(){throw Error("test");},apiReady:()=>true,consent:()=>true,eligible:()=>true});assert.equal(await err.show("rewarded"),false);assert.equal(err.ready(),true);
 console.log("OK H5: consentimiento, bloqueo TV, duplicados, cancelación, no-fill y recompensa");
})().catch(e=>{console.error(e);process.exitCode=1});
