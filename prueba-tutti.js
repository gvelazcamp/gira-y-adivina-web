/* 18/12/2026 — Prueba de Tutti Frutti para publicidad (pedido de Gonzalo).
   Link: girayadivina.com/?ext=tutti-frutti&probar=1
   Quien llega SIN jugador juega una partida REAL de Tutti Frutti de una sola ronda contra la
   máquina (rivales tranquilos), sin registrarse. Al final, "Crear mi jugador" cierra el juego y
   muestra el registro normal; cuando termina de registrarse se abre el Tutti completo. */
(function(){
  try{
    const q=new URLSearchParams(location.search);
    if(q.get("probar")!=="1")return;
    if((localStorage.getItem("gya_nombre")||"").trim())return;
  }catch(e){return;}
  const esperar=(cond,max,cada)=>new Promise(ok=>{let n=0;const t=setInterval(()=>{let r=false;try{r=cond();}catch(e){}if(r||++n>max){clearInterval(t);ok(!!r);}},cada||200);});
  /* Mientras prueba sin jugador, nada de carteles del menú encima (tele, instalar, Play, novedades). */
  let tapar=true;
  const limpiar=()=>{if(!tapar)return;document.querySelectorAll("#popTeleNov,#capaPlayWeb.ver,.ptn-caja").forEach(x=>{if(x.id==="capaPlayWeb")x.classList.remove("ver");else (x.closest("#popTeleNov")||x).remove();});};
  try{new MutationObserver(limpiar).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}
  window.GyaPruebaTutti={
    registrar(){
      tapar=false;
      try{window.TuttiFrutti&&TuttiFrutti.salir();}catch(e){}
      try{window.Extensiones&&Extensiones.cerrar();}catch(e){}
      try{document.querySelectorAll("#extShell").forEach(x=>x.style.display="none");document.body.classList.remove("ext-abierta");}catch(e){}
      try{const p=document.getElementById("pantPerfil");if(p&&getComputedStyle(p).display==="none"&&typeof abrirPerfil==="function")abrirPerfil(null,true);}catch(e){}
      try{window.scrollTo(0,0);}catch(e){}
      /* Cuando ya tiene jugador, directo al Tutti completo. */
      esperar(()=>(localStorage.getItem("gya_nombre")||"").trim()&&typeof perfil!=="undefined"&&perfil&&perfil.nombre,3000,300).then(ok=>{
        if(!ok)return;setTimeout(()=>{try{const sh=document.getElementById("extShell");if(sh&&sh.offsetParent&&document.querySelector(".tf-juego,.qns-pantalla"))return;window.GyaCargaExtensiones&&GyaCargaExtensiones.abrir();setTimeout(()=>{try{Extensiones.abrirJuego("tutti-frutti");}catch(e){}},1200);}catch(e){}},2500);});
    }
  };
  (async()=>{
    if(!(await esperar(()=>document.readyState!=="loading"&&window.GyaCargaExtensiones,150)))return (document.getElementById("gyaPruebaTapa")||{remove(){}}).remove();
    try{GyaCargaExtensiones.abrir();}catch(e){return;}
    if(!(await esperar(()=>window.Extensiones,150)))return;
    try{Extensiones.abrirJuego("tutti-frutti");}catch(e){return;}
    if(!(await esperar(()=>window.TuttiFrutti&&document.getElementById("tfBienvenida")&&!document.getElementById("tfBienvenida").hidden,150)))return;
    try{TuttiFrutti.jugarPrueba();}catch(e){}
    /* Sin esperar la pantalla de carga del menú (5 s): el Tutti ya está listo, se muestra ya. */
    document.documentElement.classList.remove("cargando","gya-carga");
    await esperar(()=>{const b=document.getElementById("tfBienvenida");const e=document.elementFromPoint(innerWidth/2,innerHeight/2);return b&&e&&b.contains(e);},40,100);
    (document.getElementById("gyaPruebaTapa")||{remove(){}}).remove();
  })();
})();
