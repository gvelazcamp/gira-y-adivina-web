/* 22/12/2026 (Gonzalo): en iPhone el juego instalado en la pantalla de inicio no se puede abrir desde un link de WhatsApp
   (Apple siempre lo abre en Safari). Solución:
   1) Cada invitación (WhatsApp o «Compartir») suma una línea: copiar el mensaje, abrir el juego y tocar «📋 Pegar invitación».
   2) En el juego instalado del iPhone aparece el botón «📋 Pegar invitación» al abrirlo: lee el link y entra a la sala ahí mismo.
   3) Si igual abrió el link en Safari, un cartel le ofrece copiar la invitación para abrirla en el juego instalado.
   Sin listeners de touch/wheel ni reglas de deslizado. */
(function(){
"use strict";
const ua=navigator.userAgent||"";
const ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
let standalone=false;try{standalone=navigator.standalone===true||matchMedia("(display-mode: standalone)").matches;}catch(_){}
const lang=()=>{try{if(window.GyaRuMenuActive?.()||window.GYA_RU)return "ru";}catch(_){}return window.GYA_IDIOMA==="en"?"en":"es";};
const T=(es,en,ru)=>{const l=lang();return l==="ru"?ru:l==="en"?en:es;};
const PARAMS=/[?&](pool|sala|duelo|canta|quien|tutti|itroom|amigo|rosco|cod|tvhost|jug|de)=/;
const esInvitacion=u=>{try{const x=new URL(u);return (x.host===location.host||/girayadivina\.com$/i.test(x.host))&&PARAMS.test(x.search);}catch(_){return false;}};
const linkEn=t=>{const m=String(t||"").match(/https?:\/\/[^\s<>"']+/g)||[];return m.find(esInvitacion)||null;};
const MARCA="📋";
const codigoDe=u=>{try{const q=new URL(u).searchParams;for(const k of ["pool","sala","tutti","canta","quien","rosco","itroom","cod"]){const v=q.get(k);if(v&&/^[A-Za-z0-9]{3,8}$/.test(v))return v.toUpperCase();}}catch(_){}return null;};
const lineaCod=c=>T(`📱 ¿Tenés la app en iPhone? Abrila y entrá con el código ${c}, o copiá este mensaje y tocá «📋 Pegar invitación».`,
  `📱 Got the app on iPhone? Open it and join with the code ${c}, or copy this message and tap «📋 Paste invite».`,
  `📱 Приложение на iPhone? Открой его и войди по коду ${c} или скопируй это сообщение и нажми «📋 Вставить приглашение».`);
const linea=()=>T("📱 ¿Tenés el juego en la pantalla de inicio del iPhone? Copiá este mensaje, abrí el juego y tocá «📋 Pegar invitación».",
  "📱 Got the game on your iPhone home screen? Copy this message, open the game and tap «📋 Paste invite».",
  "📱 Игра на главном экране iPhone? Скопируй это сообщение, открой игру и нажми «📋 Вставить приглашение».");
const conLinea=t=>{t=String(t||"");if(!linkEn(t)||t.includes(MARCA+" "+T("Pegar invitación","Paste invite","Вставить приглашение")))return t;const c=codigoDe(linkEn(t));return t+"\n\n"+(c?lineaCod(c):linea());};

/* 1) invitaciones */
try{const abrir=window.open;window.open=function(u,...r){try{const s=String(u||"");const p="https://wa.me/?text=";
  if(s.startsWith(p)){const q=s.slice(p.length),amp=q.indexOf("&"),txt=decodeURIComponent(amp<0?q:q.slice(0,amp));u=p+encodeURIComponent(conLinea(txt))+(amp<0?"":q.slice(amp));}}catch(_){}
  return abrir.call(window,u,...r);};}catch(_){}
try{if(navigator.share){const sh=navigator.share.bind(navigator);navigator.share=function(d){try{if(d&&typeof d==="object"){const t=String(d.text||"");const lk=linkEn(t)||(d.url&&esInvitacion(d.url)?d.url:null);
  if(lk)d=Object.assign({},d,{text:conLinea(t.includes(lk)?t:(t+"\n"+lk))});}}catch(_){}return sh(d);};}}catch(_){}

if(!ios)return;
const css=document.createElement("style");
css.textContent=`#gyaPegarInv{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 92px);transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:6px;padding:12px 16px;border:2px solid #F5B301;border-radius:999px;background:#2b1a45;color:#fff;font:800 16px Outfit,system-ui,sans-serif;box-shadow:0 8px 24px #0009;white-space:nowrap}
#gyaPegarInv button{border:0;background:none;color:inherit;font:inherit;padding:0;cursor:pointer}#gyaPegarInv .x{opacity:.7;margin-left:6px;font-size:14px}
#gyaSafariInv{position:fixed;left:10px;right:10px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:2147483000;padding:14px;border-radius:16px;background:#2b1a45;border:2px solid #F5B301;color:#fff;font:700 15px/1.35 Outfit,system-ui,sans-serif;box-shadow:0 10px 30px #000a}
#gyaSafariInv .f{display:flex;gap:8px;margin-top:10px}#gyaSafariInv button{flex:1;border:0;border-radius:12px;padding:11px 6px;font:900 15px Outfit,system-ui,sans-serif;background:#F5B301;color:#2a1700}#gyaSafariInv button.sec{background:#4a3a6a;color:#fff}`;
(document.head||document.documentElement).appendChild(css);

/* 2) juego instalado: botón «Pegar invitación» */
if(standalone){
  let tOcultar=0;
  const entrar=t=>{const lk=linkEn(t);if(!lk)return false;const x=new URL(lk);location.href=location.origin+x.pathname+x.search;return true;};
  const noHay=()=>{try{window.mostrarToast?mostrarToast("📋",T("No encontré una invitación. Copiá el mensaje de WhatsApp y probá de nuevo.","No invite found. Copy the WhatsApp message and try again.","Приглашение не найдено. Скопируй сообщение из WhatsApp и попробуй снова.")):alert(T("No encontré una invitación.","No invite found.","Приглашение не найдено."));}catch(_){}};
  const pegar=async()=>{let t="";try{t=await navigator.clipboard.readText();}catch(_){}
    if(entrar(t))return;
    const p=prompt(T("Pegá acá la invitación (mantené apretado y «Pegar»):","Paste the invite here (press and hold, then «Paste»):","Вставь сюда приглашение (нажми и удерживай, затем «Вставить»):"),"");
    if(p==null)return;if(!entrar(p))noHay();};
  const mostrar=()=>{let b=document.getElementById("gyaPegarInv");
    if(!b){b=document.createElement("div");b.id="gyaPegarInv";b.innerHTML=`<button type="button" class="p"></button><button type="button" class="x" aria-label="✕">✕</button>`;
      b.querySelector(".p").onclick=pegar;b.querySelector(".x").onclick=()=>{b.remove();};document.body.appendChild(b);}
    b.querySelector(".p").textContent=MARCA+" "+T("Pegar invitación","Paste invite","Вставить приглашение");
    clearTimeout(tOcultar);tOcultar=setTimeout(()=>{b.remove();},30000);};
  /* solo si se abrió sin invitación (si ya vino con una, no hace falta) */
  const arrancar=()=>{if(!PARAMS.test(location.search))mostrar();};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(arrancar,1500));else setTimeout(arrancar,1500);
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")mostrar();});
  window.GyaPegarInvitacion=pegar;
  return;
}

/* 3) Safari con una invitación: ofrecer abrirla en el juego instalado */
if(PARAMS.test(location.search)&&esInvitacion(location.href)){
  const ver=()=>{if(document.getElementById("gyaSafariInv"))return;const d=document.createElement("div");d.id="gyaSafariInv";
    d.innerHTML=`<div>📱 ${T("¿Tenés el juego en la pantalla de inicio? Se juega mejor ahí: tocá «Copiar», abrí el juego y tocá «📋 Pegar invitación».","Got the game on your home screen? It plays better there: tap «Copy», open the game and tap «📋 Paste invite».","Игра на главном экране? Там играть удобнее: нажми «Копировать», открой игру и нажми «📋 Вставить приглашение».")}</div>
      <div class="f"><button type="button" class="c">📋 ${T("Copiar","Copy","Копировать")}</button><button type="button" class="sec n">${T("Seguir acá","Stay here","Остаться здесь")}</button></div>`;
    d.querySelector(".c").onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(location.href);ok=true;}catch(_){}
      d.firstElementChild.textContent=ok?T("✅ Copiada. Ahora abrí el juego desde la pantalla de inicio y tocá «📋 Pegar invitación».","✅ Copied. Now open the game from your home screen and tap «📋 Paste invite».","✅ Скопировано. Теперь открой игру с главного экрана и нажми «📋 Вставить приглашение».")
        :T("Copiá este link: ","Copy this link: ","Скопируй ссылку: ")+location.href;};
    d.querySelector(".n").onclick=()=>d.remove();document.body.appendChild(d);setTimeout(()=>d.remove(),45000);};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(ver,1200));else setTimeout(ver,1200);
}
})();
