/* Pack de bienvenida: política de exposición. Sin cobros ni premios en este módulo.
 * El controlador de checkout debe confirmar disponibilidad y propiedad antes de mostrar.
 * Una compra confirmada (servidor) bloquea para siempre la oferta. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.GyaWelcomePolicy=api})(typeof window!=='undefined'?window:globalThis,function(){
'use strict';
const DAY=86400000,KEY='gya_welcome_pack_state_v1';
function normalize(s){s=s&&typeof s==='object'?s:{};return {cohort:s.cohort==='new'?'new':'existing',games:Math.max(0,Math.floor(Number(s.games)||0)),shown:Math.max(0,Math.floor(Number(s.shown)||0)),lastShown:Math.max(0,Number(s.lastShown)||0),nextAt:Math.max(0,Number(s.nextAt)||0),purchased:s.purchased===true,lastGameId:typeof s.lastGameId==='string'?s.lastGameId:''};}
function initial(isNew){return normalize({cohort:isNew?'new':'existing'});}
function completed(state,id){const s=normalize(state);if(!id||s.lastGameId===id||s.purchased)return s;return {...s,lastGameId:id,games:s.games+1};}
function eligible(state,{now=Date.now(),context='home',ready=false,ownerKnown=false,blocked=false}={}){
 const s=normalize(state);if(!ready||!ownerKnown||blocked||s.purchased)return false;
 if(context==='store')return true;
 if(context!=='home'&&context!=='finished')return false;
 if(s.cohort==='new'&&s.games<3)return false;
 if(!s.shown)return s.cohort==='existing'||context==='finished';
 return now>=s.nextAt;
}
function shown(state,now=Date.now()){const s=normalize(state);if(s.purchased)return s;const count=s.shown+1;return {...s,shown:count,lastShown:now,nextAt:now+(count===1?2:7)*DAY};}
function purchased(state){return {...normalize(state),purchased:true};}
function storageKey(profileId){if(!profileId)throw Error('profile required');return KEY+'_'+encodeURIComponent(profileId);}
function load(storage,profileId,isNew=false){const key=storageKey(profileId),raw=storage.getItem(key);if(raw){try{return normalize(JSON.parse(raw))}catch{}}return initial(isNew);}
function save(storage,profileId,state){storage.setItem(storageKey(profileId),JSON.stringify(normalize(state)));return state;}
return {DAY,initial,normalize,completed,eligible,shown,purchased,load,save,storageKey};
});