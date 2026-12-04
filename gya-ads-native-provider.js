/* Experimental debug bridge: Chrome sends a verified android-app://host/package origin, not the page HTTPS origin. Never accept null, wildcard, or a different app. */
(function(root){
"use strict";
function createNativeProvider({host,origin,eligible=()=>false,random=()=>crypto.randomUUID(),timeout=120000}){
 let port=null,session=null,pending=null;
 const parse=data=>{try{return typeof data==="string"&&data.length<2048?JSON.parse(data):null;}catch(_){return null;}};
 function settle(ok){if(!pending)return;const p=pending;pending=null;clearTimeout(p.timer);p.resolve(ok===true&&eligible());}
 function close(){settle(false);if(port)try{port.close();}catch(_){}port=null;session=null;}
 function acceptHello(x){
  if(session||x?.v!==1||x.type!=="gya-admob-hello"||typeof x.session!=="string"||!/^[a-f0-9-]{36}$/i.test(x.session))return;
  session=x.session;
 }
 function receive(event){
  if(event.origin!==origin||event.source!=null||!eligible()||port)return;
  const p=event.ports?.[0];if(!p)return;
  // Chromium transfers the MessagePort in an EMPTY window message.
  // Subsequent application messages arrive over that port, not the window.
  port=p;
  p.onmessage=e=>{
   if(port!==p||!eligible())return;
   const m=parse(e.data);
   if(!session){acceptHello(m);return;}
   if(!pending||m?.v!==1||m.type!=="gya-admob-result"||m.session!==session||m.id!==pending.id||m.kind!==pending.kind)return;
   settle(m.earned===true);
  };
  p.onmessageerror=()=>{if(port===p)close();};
  p.start?.();
  // Also support a verified transfer containing the hello.
  acceptHello(parse(event.data));
  if(!session)try{p.postMessage(JSON.stringify({v:1,type:"gya-admob-web-ready"}));}catch(_){close();}
 }
 host.addEventListener("message",receive);
 host.addEventListener("pagehide",close);
 function ready(){return !!port&&!!session&&!pending&&eligible();}
 function show(kind){
  if(!ready()||!["interstitial","rewarded"].includes(kind))return Promise.resolve(false);
  return new Promise(resolve=>{
   const id=random();pending={id,kind,resolve,timer:setTimeout(()=>{close();},timeout)};
   try{port.postMessage(JSON.stringify({v:1,type:"gya-admob-request",id,kind,session}));}catch(_){close();}
  });
 }
 return Object.freeze({ready,show,close});
}
if(typeof module==="object"&&module.exports)module.exports=createNativeProvider;
else if(location.origin==="https://girayadivina.com"&&new URLSearchParams(location.search).get("gyaAdsNativeTest")==="1"){
 const eligible=()=>window.top===window&&/Android/i.test(navigator.userAgent)&&!(/Android TV|GoogleTV|Smart-TV|SMART-TV|HbbTV|Tizen|Web0S|webOS|BRAVIA|AFT[A-Z0-9]/i.test(navigator.userAgent))&&!new URLSearchParams(location.search).has("tele")&&!/^\/tele(?:\/|$)/i.test(location.pathname);
 root.GYAAdsNativeProvider=createNativeProvider({host:root,origin:"android-app://girayadivina.com/io.github.gvelazcamp.twa",eligible});
}
})(typeof window!=="undefined"?window:globalThis);
