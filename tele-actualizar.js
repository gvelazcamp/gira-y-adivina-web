/* 20/12/2026 (Gonzalo): cartel amarillo en la tele (girayadivina.com/tele) cuando hay una versión nueva publicada,
   con «↻ Actualizar» y ✕ (como el del celular). leerVersion() devuelve la versión cargada (meta gya-web-release). */
window.gyaTeleActualizar=function(leerVersion){
  if(window.__gyaTeleAct)return;window.__gyaTeleAct=1;
  const L=(document.documentElement.lang||new URLSearchParams(location.search).get("lang")||"es").slice(0,2);
  const T={es:["¡Hay una versión nueva!","↻ Actualizar","Se recarga la tele."],en:["A new version is available!","↻ Update","The TV will reload."],ru:["Вышла новая версия!","↻ Обновить","Экран перезагрузится."]}[L]||null;
  const tx=T||["¡Hay una versión nueva!","↻ Actualizar","Se recarga la tele."];
  let box=null;
  const meta=(d,n)=>d.querySelector('meta[name="'+n+'"]')?.content||"";
  function mostrar(nueva,detalle){
    if(box)box.remove();
    box=document.createElement("aside");box.id="gyaTeleAct";
    box.style.cssText="position:fixed;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);z-index:2147483000;max-width:calc(100vw - 20px);background:#ffe36b;color:#2d2100;border:2px solid #c69717;border-radius:12px;padding:10px 40px 10px 14px;font:700 16px/1.3 system-ui,sans-serif;box-shadow:0 4px 16px #0007;text-align:left";
    const h=document.createElement("div");h.style.fontWeight="900";h.textContent=tx[0];
    const d=document.createElement("div");d.style.cssText="font:600 13px/1.3 system-ui,sans-serif;max-width:420px;margin-top:2px";d.textContent=(detalle?detalle+" · ":"")+tx[2];
    const b=document.createElement("button");b.type="button";b.textContent=tx[1];
    b.style.cssText="margin-top:8px;background:#3a2b05;color:#fff;border:0;border-radius:8px;padding:9px 16px;font:800 15px system-ui,sans-serif;cursor:pointer";
    b.onclick=async()=>{b.disabled=true;try{const r=await navigator.serviceWorker?.getRegistration("/");await r?.update();}catch(_){}
      const u=new URL(location.href);u.searchParams.set("v",Date.now());location.replace(u.href);};
    const x=document.createElement("button");x.type="button";x.textContent="✕";x.setAttribute("aria-label","Cerrar");
    x.style.cssText="position:absolute;top:4px;right:6px;background:none;border:0;color:#2d2100;font:900 20px/1 system-ui;padding:6px 8px;cursor:pointer";
    x.onclick=()=>{try{localStorage.setItem("gya_tele_act_cerrada",nueva);}catch(_){}box.remove();box=null;};
    box.append(x,h,d,b);document.body.appendChild(box);
  }
  async function comprobar(){
    try{
      const actual=leerVersion();if(!actual)return;
      const r=await fetch("/index.html?gyaCheck="+Date.now(),{cache:"no-store"});if(!r.ok)return;
      const doc=new DOMParser().parseFromString(await r.text(),"text/html");
      const nueva=meta(doc,"gya-web-release");
      if(!nueva||nueva===actual){if(box){box.remove();box=null;}return;}
      if(localStorage.getItem("gya_tele_act_cerrada")===nueva||box)return;
      mostrar(nueva,meta(doc,"gya-web-change"));
    }catch(_){}
  }
  setTimeout(comprobar,6000);setInterval(comprobar,4*60*1000);
};
