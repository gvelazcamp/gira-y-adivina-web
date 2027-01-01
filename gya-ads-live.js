/* Production bridge: Chrome sends a verified android-app://host/package origin, not the page HTTPS origin. Never accept null, wildcard, or a different app. */
(function(root){
"use strict";
function createNativeProvider({host,origin,eligible=()=>false,random=()=>crypto.randomUUID(),timeout=120000}){
 let port=null,session=null,pending=null;
 const origenes=[origin,origin.replace(/\/[^/]+$/,"")].filter((o,i,a)=>/^android-app:\/\/[^/]+/.test(o)&&a.indexOf(o)===i);
 /* Diagnóstico (solo se muestra a Gonzalo): qué llega de Android, sin datos personales. */
 const diag={ev:0,app:0,okOrigin:0,ports:0,hello:0,ultimoOrigen:"",nopuerto:0};
 const parse=data=>{try{return typeof data==="string"&&data.length<2048?JSON.parse(data):null;}catch(_){return null;}};
 function settle(ok){if(!pending)return;const p=pending;pending=null;clearTimeout(p.timer);p.resolve(ok===true&&eligible());}
 function close(){settle(false);if(port)try{port.close();}catch(_){}port=null;session=null;}
 function acceptHello(x){
  if(session||x?.v!==1||x.type!=="gya-admob-hello"||typeof x.session!=="string"||!/^[a-f0-9-]{36}$/i.test(x.session))return;
  session=x.session;diag.hello++;
 }
 function receive(event){
  diag.ev++;if(typeof event.origin==="string"&&event.origin.startsWith("android-app:")){diag.app++;diag.ultimoOrigen=event.origin.slice(0,90);}
  if(origenes.includes(event.origin)){diag.okOrigin++;if(event.ports?.[0])diag.ports++;else diag.nopuerto++;}
  /* 04/12/2026: en el celular de Gonzalo Chrome entrega el origen verificado SIN el paquete
     ("android-app://girayadivina.com"); en Chrome 124 de prueba llegaba con el paquete. Se aceptan
     solo esas dos formas exactas: una página web nunca puede tener origen android-app://. */
  if(!origenes.includes(event.origin)||event.source!=null||!eligible())return;
  const p=event.ports?.[0];if(!p||p===port)return;
  // 04/12/2026: Android abre un canal NUEVO en cada navegación (también pushState/replaceState del juego).
  // Chrome deja muerto el puerto anterior: si nos quedábamos con el primero, el hello nuevo nunca llegaba
  // y el puente quedaba "no conectado". Siempre se usa el último puerto verificado.
  if(port){settle(false);try{port.close();}catch(_){}port=null;session=null;}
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
 function diagnostico(){return "msgs "+diag.ev+" · android "+diag.app+" · origen OK "+diag.okOrigin+" · puertos "+diag.ports+" · sin puerto "+diag.nopuerto+" · hello "+diag.hello+(diag.ultimoOrigen?" · "+diag.ultimoOrigen:"");}
 /* 15/12/2026: la app de Android v20+ abre este canal; las versiones viejas (sin anuncios) nunca lo hacen. */
 function appNueva(){return diag.okOrigin>0||!!session;}
 return Object.freeze({ready,show,close,diagnostico,appNueva});
}
if(typeof module==="object"&&module.exports)module.exports=createNativeProvider;
else if(location.origin==="https://girayadivina.com"){
 const eligible=()=>window.top===window&&/Android/i.test(navigator.userAgent)&&!(/Android TV|GoogleTV|Smart-TV|SMART-TV|HbbTV|Tizen|Web0S|webOS|BRAVIA|AFT[A-Z0-9]/i.test(navigator.userAgent))&&!new URLSearchParams(location.search).has("tele")&&!/^\/tele(?:\/|$)/i.test(location.pathname);
 root.GYAAdsNativeProvider=createNativeProvider({host:root,origin:"android-app://girayadivina.com/io.github.gvelazcamp.twa",eligible});
}
})(typeof window!=="undefined"?window:globalThis);


/* Ads at completed-game boundaries, shared across native Android pages. No web/TV provider. */
(function(){
"use strict";
const provider=window.GYAAdsNativeProvider, STORE="gya_ads_session_v1";
if(!provider)return;
/* Bloqueo temporal de la música durante AdMob, también en extensiones. */
function createAdAudioGate(host){
 const proto=host.HTMLMediaElement?.prototype;
 if(!proto)return null;
 const play=proto.play,pause=proto.pause,active=new Set(),resume=new Set(),watched=new WeakSet();
 let locked=false;
 function watch(a){
  if(watched.has(a))return;
  watched.add(a);
  const clear=()=>{if(a.paused||a.ended)active.delete(a);};
  a.addEventListener("pause",clear);a.addEventListener("ended",clear);a.addEventListener("error",clear);
 }
 proto.play=function(...args){
  if(this.tagName!=="AUDIO")return play.apply(this,args);
  if(locked){if(this.loop)resume.add(this);return Promise.resolve();}
  resume.delete(this);watch(this);active.add(this);
  const result=play.apply(this,args);
  if(result?.catch)result.catch(()=>{if(this.paused)active.delete(this);});
  return result;
 };
 proto.pause=function(...args){
  if(this.tagName==="AUDIO"){active.delete(this);resume.delete(this);}
  return pause.apply(this,args);
 };
 function restore(){
  if(locked||host.document.hidden)return;
  for(const a of [...resume]){
   resume.delete(a);
   if(a.loop&&!a.ended&&a.paused)try{a.play()?.catch(()=>{});}catch(_){}
  }
 }
 host.document.addEventListener("visibilitychange",restore);
 return {
  begin(){
   locked=true;
   for(const a of [...active]){
    if(!a.paused&&!a.ended){if(a.loop)resume.add(a);try{pause.call(a);}catch(_){}}
    active.delete(a);
   }
   try{host.speechSynthesis?.cancel();}catch(_){}
  },
  end(){locked=false;restore();}
 };
}
const audioGate=/Android/i.test(navigator.userAgent)?createAdAudioGate(window):null;
window.GyaAdAudioGate=audioGate;
function adAudioGates(){
 const gates=[];
 function visit(w){try{if(w.GyaAdAudioGate)gates.push(w.GyaAdAudioGate);for(let i=0;i<w.frames.length;i++)visit(w.frames[i]);}catch(_){}}
 visit(window);return gates;
}
const q=new URLSearchParams(location.search);
function noTV(){
  try{
    if(window.top!==window||q.has("tele")||q.get("tv")==="1"||q.has("tvhost")||q.has("tvguest")||/^\/tele(?:\/|\.html|$)/i.test(location.pathname)||/Android TV|GoogleTV|Smart-TV|SMART-TV|HbbTV|Tizen|Web0S|webOS|BRAVIA|AFT[A-Z0-9]/i.test(navigator.userAgent)||document.documentElement.classList.contains("tele-modo"))return false;
    if(window.GyaTV&&(GyaTV.activo("ext")||GyaTV.activo("ruleta")))return false;
    if(typeof modo!=="undefined"&&["tvhost","tvguest","host","guest"].includes(modo))return false;
    return !document.body?.classList.contains("tvhost");
  }catch(_){return false;}
}
/* Pedido del titular: Gonzalo quiere ver anuncios normalmente hasta nuevo aviso.
   No se modifica ni se elimina el beneficio comprado sin_publicidad. */
/* 15/12/2026 (Gonzalo): el celular que hace de control de la tele (?telecel=) también muestra el anuncio
   entre partidas (nunca en medio): solo dentro de la app de Android, nunca en la tele. */
function celTele(){try{return q.has("telecel")&&window.top===window&&!/Android TV|GoogleTV|Smart-TV|SMART-TV|HbbTV|Tizen|Web0S|webOS|BRAVIA|AFT[A-Z0-9]/i.test(navigator.userAgent);}catch(_){return false;}}
function eligible(reward=false,tele=false){
  try{const m=typeof meta!=="undefined"?meta:JSON.parse(localStorage.getItem("gya_mundo_meta")||"{}");
    /* 15/12/2026: Gonzalo ve anuncios con su perfil, con o sin Google (esGonzalo() exige Google desde el 09/12). */
    const gonzalo=(typeof esGonzalo==="function"&&esGonzalo())||(localStorage.getItem("gya_nombre")||"").trim().toLowerCase()==="gonzalo";
    /* 15/12/2026 (Gonzalo): sus amigos probadores (Vale, Andrés, Mariela, Juan…) ven anuncios como todos, aunque tengan «sin anuncios»/Pase de prueba. */
    const nb=(localStorage.getItem("gya_nombre")||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim().toLowerCase();
    const amigo=["andres","flor","grace","mari","mariela","meg","romina","ruben","vale","juan","juan e."].includes(nb);
    const pase=(Number(m?.paseExtHasta)||0)>Date.now();/* 11/12/2026: el Pase VIP también saca la publicidad */
    return (noTV()||(tele&&celTele()))&&((!m?.sinAnuncios&&!pase)||gonzalo||amigo||(reward&&(window.GyaEggPlatform||window.GyaRuMenuActive)?.()));
  }catch(_){return false;}
}
let state={count:0,last:0,attempt:0};
try{const x=JSON.parse(sessionStorage.getItem(STORE)||"null");if(x&&Number.isFinite(x.count)&&Number.isFinite(x.last)&&Number.isFinite(x.attempt))state=x;}catch(_){}
function save(){try{sessionStorage.setItem(STORE,JSON.stringify(state));}catch(_){}}
let busy=false,queued=false;const seen=new WeakSet(),lastGame=new Map();
function ready(prueba=false,reward=false,tele=false){return eligible(reward,tele)&&provider.ready()===true&&!busy;}
async function show(kind,prueba=false,tele=false){
  if(!ready(prueba,kind==="rewarded",tele)||document.hidden||(kind==="interstitial"&&!prueba&&window.GyaLigaRewards?.noAds()))return false;
  busy=true;let music=false;const gates=adAudioGates();
  try{for(const gate of gates)gate.begin();if(typeof musicaOn!=="undefined")music=musicaOn;if(typeof silenciarTodo==="function")silenciarTodo();return (await provider.show(kind))===true;}
  catch(_){return false;}
  finally{busy=false;for(const gate of gates)try{gate.end();}catch(_){}try{if(music&&typeof sincronizarMusica==="function")sincronizarMusica();}catch(_){}}
}
function pruebaGonzalo(game){
  const marker="gya_ads_prueba_gonzalo_palabra_20261204_v2";
  if(game!=="palabra-secreta"||document.hidden||!noTV())return false;
  try{if(typeof esGonzalo!=="function"||!esGonzalo()||localStorage.getItem(marker)==="mostrado")return false;}catch(_){return false;}
  const aviso=msg=>{try{if(typeof mostrarToast==="function")mostrarToast("📺",msg);else alert(msg);}catch(_){}};
  if(!eligible(true)){aviso("Prueba AdMob: perfil o modo no habilitado.");return true;}
  if(!ready(true)){aviso("Prueba AdMob: Android no conectó el puente de anuncios. ["+(provider.diagnostico?provider.diagnostico():"")+"]");return true;}
  if(queued)return true;
  try{localStorage.setItem(marker,"solicitado");}catch(_){return true;}
  queued=true;
  queueMicrotask(async()=>{
    queued=false;
    if(!ready(true)){aviso("Prueba AdMob: el puente dejó de estar disponible.");try{localStorage.removeItem(marker);}catch(_){}return;}
    aviso("Prueba AdMob: solicitando anuncio a Android…");
    const shown=await show("interstitial",true);
    try{localStorage.setItem(marker,shown?"mostrado":"sin_anuncio");}catch(_){}
    if(shown){state.count=0;state.last=Date.now();save();}
    aviso(shown?"Prueba AdMob: Android confirmó el anuncio.":"Prueba AdMob: Android no confirmó un anuncio.");
  });
  return true;
}
function complete(game,key,opt){
  const tele=!!(opt&&opt.celTele);
  if(!tele&&game!=="impostor")try{const host=window.parent!==window&&window.parent.GyaReferral?window.parent:window;host.GyaReferral?.completed(game);}catch(_){}
  /* Atribución de la partida real, independiente de la publicidad y su disponibilidad. */
  if(!tele)try{const host=window.parent!==window&&window.parent.GyaPinterest?window.parent:window;host.GyaPinterest?.played(game);}catch(_){} 
  /* Aviso de partida terminada (objetivos «Jugá a …»), también desde el iframe del Puzzle. */
  try{window.gyaPartidaTerminada?.(game);if(window.parent!==window)window.parent.gyaPartidaTerminada?.(game);}catch(_){}
  if(!tele&&pruebaGonzalo(game))return true;
  if(!ready(false,false,tele)||document.hidden||!game||window.GyaLigaRewards?.noAds())return false;
  const now=Date.now();
  if(key&&typeof key==="object"){if(seen.has(key))return false;seen.add(key);}
  else if(lastGame.get(game)&&now-lastGame.get(game)<1500)return false;
  lastGame.set(game,now);
  /* 1/1/2027 (Gonzalo: «poné anuncios a Canicas después de una partida»): Canicas también cuenta como dos, anuncio al terminar cada partida. 22/12/2026 (Gonzalo): Reloj Mental (5 rondas) también cuenta como dos: anuncio después de cada partida. 21/12/2026: el Pool Bar también cuenta como dos (partida larga, anuncio al terminar cada una). 20/12/2026 (Gonzalo): el Tutti (mejor de 3 rondas) cuenta como dos partidas: anuncio al terminar la 3.ª ronda. 20/12: el Puzzle (y el 3D) también, anuncio al terminar cada puzzle. 20/12: el Rosco también, anuncio después de cada partida. El resto, cada 2 partidas. */
  state.count=Math.min(2,state.count+(["tutti-frutti","puzzle","puzzle-3d","rosco-rioplatense","pool-uruguayo","reloj-mental","bolitas"].includes(game)?2:1));save();
  /* 15/12/2026 (Gonzalo): anuncio después de la 2.ª partida (antes 3.ª); la recomendación «Probá otro» pasa a la 3.ª. */
  if(state.count<2||queued||now-state.last<180000||now-state.attempt<30000)return false;
  queued=true;
  queueMicrotask(async()=>{queued=false;if(!ready(false,false,tele)||document.hidden)return;
    state.attempt=Date.now();save();try{opt?.alEmpezar?.();}catch(_){}
    let shown=false;try{shown=await show("interstitial",false,tele);}finally{try{opt?.alTerminar?.();}catch(_){}}
    if(shown){state.count=0;state.last=Date.now();save();}
  });
  return true;
}
window.GYAAds=Object.freeze({complete,ready:()=>ready(),rewardReady:()=>ready(false,true),reward:()=>show("rewarded")});
function installMain(){
  if(typeof abrirPopupSinVidas!=="function"||!document.getElementById("svCerrar"))return;
  const button=document.createElement("button");button.id="svAnuncioVida";button.type="button";button.className="ok";
  button.style.cssText="width:100%;border-radius:14px;padding:13px;font-weight:800;margin:12px 0 0";
  button.textContent="▶ Ver anuncio y recuperar 1 vida";button.hidden=true;
  document.getElementById("svCerrar").before(button);
  const old=abrirPopupSinVidas;
  abrirPopupSinVidas=function(...args){const value=old.apply(this,args);button.hidden=!ready()||tieneVidas()||(document.getElementById("juego").style.display==="block"&&S&&S.fase!=="fin");return value;};
  button.onclick=async()=>{if(button.hidden||button.disabled||!ready())return;
    regenerarVidas();if(tieneVidas())return;
    const before=meta,p=JSON.stringify(perfil||null);button.disabled=true;
    try{if(await window.GYAAds.reward()&&before===meta&&p===JSON.stringify(perfil||null)&&eligible()&&!tieneVidas()){
      recuperarVida();guardarMeta();mundoActualizarHud();document.getElementById("capaSinVidas").classList.remove("ver");mostrarToast("❤️","+1 vida");}
      else if(typeof mostrarToast==="function")mostrarToast("📺","No hay un anuncio disponible en este momento.");
    }finally{button.disabled=false;}
  };
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installMain,{once:true});else installMain();
})();
