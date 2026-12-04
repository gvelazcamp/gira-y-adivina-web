/* Integración piloto con las funciones existentes del juego. Solo localhost + gyaAdsTest=1. */
(function(){
"use strict";
const provider=window.GYAAdsTestProvider||window.GYAAdsNativeProvider;
if(!provider||!window.GYAAdsController)return;
function noTV(){
 return !/^\/tele(?:\/|$)/i.test(location.pathname)&&
 !new URLSearchParams(location.search).has("tele")&&
 !/Android TV|GoogleTV|Smart-TV|SMART-TV|HbbTV|Tizen|Web0S|webOS|BRAVIA|AFT[A-Z0-9]/i.test(navigator.userAgent||"")&&
 !document.documentElement.classList.contains("tele-modo")&&
 !GyaTV.activo("ruleta")&&!GyaTV.activo("ext")&&
 !["tvhost","tvguest","host","guest"].includes(modo)&&
 !($("extShell")&&!$("extShell").hidden);
}
function soloFin(){
 return noTV()&&modo==="bot"&&destino!==null&&S&&S.fase==="fin"&&
 !enTutorial&&!enPruebaPunteros&&!enTorneo&&!esEventoCiudad&&!esEventoFinde&&
 !eventoCiudadResultado&&!eventoFindeResultado&&!esEntrenamientoToss&&!esEntrenamientoBonus&&
 !$("capaSinVidas").classList.contains("ver");
}
let audioWasOn=false;
const ads=window.GYAAdsController({provider,eligible:()=>noTV()&&!meta.sinAnuncios,
 pause(){audioWasOn=musicaOn;silenciarTodo();},resume(){if(audioWasOn&&musicaOn)sincronizarMusica();}});
let resultKey=null;
const originalFin=mostrarFin;
mostrarFin=function(tit,...args){
 const value=originalFin.call(this,tit,...args);
 resultKey=null;
 if(soloFin()&&!tit.startsWith("Partida abandonada")&&tieneVidas()){
  resultKey=matchToken;ads.record(resultKey);
 }
 return value;
};
for(const id of ["fMapa","fBoton","fSalir","fVolverMapaPaso"]){
 const el=$(id),old=el.onclick;
 if(typeof old!=="function")continue;
 el.onclick=function(event){
  if(ads.isBusy())return;
  if(!soloFin()||resultKey!==matchToken||!tieneVidas())return old.call(this,event);
  const key=resultKey;resultKey=null;
  ads.between().finally(()=>{if(matchToken===key&&$("modalFin").classList.contains("ver"))old.call(el,event);});
 };
}
const button=document.createElement("button");
button.id="svAnuncioVida";button.type="button";button.className="ok";
button.style.cssText="width:100%;border-radius:14px;padding:13px;font-weight:800;margin:12px 0 0";
button.textContent="▶ Ver anuncio y recuperar 1 vida (prueba)";
button.hidden=true;$("svCerrar").before(button);
const originalOpen=abrirPopupSinVidas;
abrirPopupSinVidas=function(...args){
 const value=originalOpen.apply(this,args);
 button.hidden=!noTV()||!ads.available()||tieneVidas()||($("juego").style.display==="block"&&S&&S.fase!=="fin");
 return value;
};
button.onclick=async()=>{
 if(button.hidden||button.disabled||!noTV()||!ads.available())return;
 regenerarVidas();if(tieneVidas())return;
 const before=meta,profile=JSON.stringify(perfil||null);
 button.disabled=true;
 try{
  const earned=await ads.reward();
  if(earned&&before===meta&&profile===JSON.stringify(perfil||null)&&noTV()&&!tieneVidas()){
   recuperarVida();mundoActualizarHud();$("capaSinVidas").classList.remove("ver");
   mostrarToast("❤️","+1 vida (anuncio simulado)");
  }
 }finally{button.disabled=false;}
};
})();
