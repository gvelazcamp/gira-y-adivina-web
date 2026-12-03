/* Adaptador H5 Games aislado. No descarga el SDK, no se activa desde index.html. */
(function(root){
"use strict";
function createH5Provider({adBreak,apiReady=()=>false,consent=()=>false,eligible=()=>false}={}){
 let inFlight=false;
 const ready=()=>!inFlight&&typeof adBreak==="function"&&apiReady()===true&&consent()===true&&eligible()===true;
 function show(kind){
  if(!ready()||!["interstitial","rewarded"].includes(kind))return Promise.resolve(false);
  inFlight=true;
  return new Promise(resolve=>{
   let finished=false,earned=false,started=false,prompted=false;
   let watchdog=setTimeout(()=>{if(!started)finish(false);},8000);
   function finish(value){
    if(finished)return;
    finished=true;clearTimeout(watchdog);inFlight=false;resolve(value===true);
   }
   const active=()=>!finished&&consent()===true&&eligible()===true;
   const settings={
    type:kind==="rewarded"?"reward":"next",
    name:kind==="rewarded"?"gya-extra-life":"gya-between-rounds",
    beforeAd(){if(finished)return;started=true;clearTimeout(watchdog);},
    afterAd(){/* adBreakDone is the single completion point. */},
    adBreakDone(info){finish(kind==="rewarded"?earned:info?.breakStatus==="viewed");}
   };
   if(kind==="rewarded"){
    settings.beforeReward=(showAdFn)=>{if(!active()||prompted)return;prompted=true;try{showAdFn();}catch(_){finish(false);}};
    settings.adViewed=()=>{if(!finished&&started)earned=true;};
    settings.adDismissed=()=>{earned=false;};
   }
   try{adBreak(settings);}catch(_){finish(false);}
  });
 }
 return Object.freeze({ready,show});
}
if(typeof module==="object"&&module.exports)module.exports=createH5Provider;
else root.GYAAdsH5Provider=createH5Provider;
})(typeof window!=="undefined"?window:globalThis);
