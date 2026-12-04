/* Solo piloto local. No se carga SDK de Google ni se solicitan anuncios. */
(function(w){
"use strict";
const local=["localhost","127.0.0.1","[::1]"].includes(location.hostname);
const test=local&&new URLSearchParams(location.search).get("gyaAdsTest")==="1";
if(!test)return;
function show(kind){
 return new Promise(resolve=>{
  const overlay=document.createElement("div");
  overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");
  overlay.style.cssText="position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:#160b24ed;color:white;font:16px system-ui";
  const panel=document.createElement("div");panel.style.cssText="max-width:340px;text-align:center;padding:24px";
  const title=document.createElement("h2");title.textContent="ANUNCIO SIMULADO (solo prueba)";
  const msg=document.createElement("p");msg.textContent=kind==="rewarded"?"Completalo para recibir 1 vida de prueba.":"Pausa entre partidas.";
  const complete=document.createElement("button");complete.textContent="Completar simulación";
  const close=document.createElement("button");close.textContent="Cerrar sin recompensa";
  const old=document.activeElement;
  let done=false;
  function finish(ok){if(done)return;done=true;overlay.remove();document.removeEventListener("keydown",key,true);if(old&&old.isConnected)old.focus();resolve(ok);}
  function key(e){if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();finish(false);}}
  complete.onclick=()=>finish(true);close.onclick=()=>finish(false);
  panel.append(title,msg,complete,document.createElement("br"),close);overlay.append(panel);document.body.append(overlay);
  document.addEventListener("keydown",key,true);complete.focus();
 });
}
w.GYAAdsTestProvider=Object.freeze({ready:()=>true,show});
})(window);
