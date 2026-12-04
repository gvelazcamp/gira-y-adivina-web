/* GYA: control de anuncios, sin dependencias ni red. */
(function(root){
"use strict";
function createAds({provider=null,eligible=()=>false,now=()=>Date.now(),pause=()=>{},resume=()=>{}}={}){
  let busy=false,count=0,last=null,pending=false,lastKey;
  const ready=()=>!!provider&&eligible()&&provider.ready()===true;
  const available=()=>!busy&&ready();
  function record(key){
    if(!eligible()||key==null||key===lastKey)return false;
    lastKey=key;count++;pending=count%3===0;return pending;
  }
  async function perform(kind){
    if(!available())return false;
    busy=true;
    try{pause();return (await provider.show(kind))===true;}
    catch(_){return false;}
    finally{try{resume();}catch(_){}busy=false;}
  }
  async function between(){
    if(!pending||!available()||(last!==null&&now()-last<180000))return false;
    pending=false;last=now();return perform("interstitial");
  }
  async function reward(){return perform("rewarded");}
  return Object.freeze({record,between,reward,available,isBusy:()=>busy});
}
if(typeof module==="object"&&module.exports)module.exports=createAds;
else root.GYAAdsController=createAds;
})(typeof window!=="undefined"?window:globalThis);
