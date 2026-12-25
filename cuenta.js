/* Cuenta opcional: vincula la partida local a una identidad de Google.
   La tabla gya_cuentas tiene RLS por auth.uid(); nunca se une por nombre. */
const Cuenta=(()=>{
  const TABLA="gya_cuentas",ID="gya_cuenta_usuario",REV="gya_cuenta_revision",FIRMA="gya_cuenta_firma";
  const EXCLUIR=new Set(["gya_origen_app","gya_bienvenida_vista","gya_social_ocultos","gya_egg_purchase_device","gya_egg_guest_key_v1","gya_egg_paypal_pending"]);
  let usuario=null,revision=0,firma="",ocupado=false,panelAbierto=false,pospuesto=false,habilitado=false,btnAjustes=null,inicioPendiente=null,temporizadorActivo=false;
  let pendienteConflicto=null,errorSync=null,reintentarEn=0,fallosSeguidos=0,ultimoIntento=0;
  let authCliente=null,authPendiente=null,authEpoca=0,authVerificadoEn=0,authReintentoEn=0,authEstado="checking",authCandidato=null,configRevisadaEn=0;
  const esPC=()=>{try{return window.top===window&&!/Android|iPhone|iPad|iPod|Mobile|GoogleTV|Smart-TV|HbbTV|Tizen|webOS/i.test(navigator.userAgent)&&!document.documentElement.classList.contains("tele-modo")&&!new URLSearchParams(location.search).has("tvhost")&&matchMedia("(hover: hover) and (pointer: fine)").matches;}catch(e){return false;}};
  /* 25/12/2026 (Gonzalo): el botón de la barra de arriba en PC dice lo mismo que el de la pantalla de alta: G «Continuar tus partidas». */
  const textoGoogle=()=>window.GyaRuMenuActive?.()?"Продолжить свои игры":window.GYA_IDIOMA==="en"?"Continue your games":"Continuar tus partidas";
  const cliente=()=>typeof obtenerSupa==="function"?obtenerSupa():null;
  const puedeGuardar=k=>!EXCLUIR.has(k)&&!k.startsWith("gya_cuenta_")&&!k.startsWith("gya_tele_")&&!k.startsWith("gya_admin_")&&!k.startsWith("gya_backup_");
  function partidaLocal(){
    const original=capturarEstadoJuego().localStorage,datos={};
    Object.keys(original).sort().forEach(k=>{if(puedeGuardar(k))datos[k]=original[k];});
    return{version:1,localStorage:datos};
  }
  function huella(p){
    // jsonb puede devolver las claves en otro orden al del localStorage.
    // Ordenarlas mantiene la firma anterior y evita falsos conflictos.
    const datos=p?.localStorage||{};
    const ordenado=Object.fromEntries(Object.keys(datos).sort().map(k=>[k,datos[k]]));
    const t=JSON.stringify(ordenado);let a=2166136261,b=0x9e3779b9;
    for(let i=0;i<t.length;i++){const c=t.charCodeAt(i);a=Math.imul(a^c,16777619);b=Math.imul(b+c,2246822519);}
    return t.length.toString(36)+":"+(a>>>0).toString(36)+":"+(b>>>0).toString(36);
  }
  const tienePerfil=p=>!!(p?.localStorage?.gya_nombre&&p?.localStorage?.gya_avatar&&["uruguay","argentina"].includes(p.localStorage.gya_pais));
  const nombre=p=>p?.localStorage?.gya_nombre||"Sin perfil";
  function marcar(p,r,publicar=true){const primera=localStorage.getItem(ID)!==usuario.id;revision=r;firma=huella(p);localStorage.setItem(ID,usuario.id);localStorage.setItem(REV,String(r));localStorage.setItem(FIRMA,firma);pendienteConflicto=null;errorSync=null;pospuesto=false;fallosSeguidos=0;reintentarEn=0;pintar();if(primera&&publicar){if(typeof empujarUsuario==="function")empujarUsuario();if(typeof empujarRanking==="function")empujarRanking();}}
  function publicarAuth(){pintar();document.dispatchEvent(new CustomEvent("gya-auth-changed"));}
  function cambiarUsuario(nuevo){const previo=usuario?.id||null,proximo=nuevo?.id||null;if(previo!==proximo){revision=0;firma="";pendienteConflicto=null;pospuesto=false;errorSync=null;reintentarEn=0;ultimoIntento=0;}usuario=nuevo;authEstado=nuevo?"ready":"signed-out";publicarAuth();}
  function pintar(){
    const pc=document.getElementById("bGooglePC"),alta=document.getElementById("bTraerPartida");
    if(pc){pc.hidden=!esPC()||!!usuario;pc.textContent=textoGoogle();}
    if(alta&&esPC())alta.textContent=window.GYA_IDIOMA==="en"?"Continue your games":"Continuar tus partidas";
    if(btnAjustes){
      const etiqueta=btnAjustes.querySelector(".btn-txt");
      if(etiqueta)etiqueta.textContent=usuario?(window.GYA_IDIOMA==="en"?"✓ Google account connected":"✓ Cuenta de Google conectada"):(window.GYA_IDIOMA==="en"?"Connect my Google account":"Conectar mi cuenta de Google");
    }
  }
  function interfaz(){
    btnAjustes=document.getElementById("bCuenta");
    const pc=document.getElementById("bGooglePC");if(pc)pc.onclick=entrarPC;
    document.addEventListener("gya-idioma",pintar);
    if(btnAjustes)btnAjustes.onclick=abrirDesdeAjustes;
    const capa=document.createElement("div");capa.id="cuentaCapa";capa.className="cuenta-capa";capa.hidden=true;
    capa.innerHTML='<div class="cuenta-caja" role="dialog" aria-modal="true" aria-labelledby="cuentaTitulo"><button type="button" class="cuenta-x" id="cuentaCerrar" aria-label="Cerrar">✕</button><h2 id="cuentaTitulo">Guardá tu partida</h2><p id="cuentaTexto"></p><div id="cuentaOpciones"></div></div>';
    document.body.append(capa);capa.querySelector("#cuentaCerrar").onclick=cerrar;capa.onclick=e=>{if(e.target===capa)cerrar();};pintar();
  }
  function cerrar(){document.getElementById("cuentaCapa").hidden=true;panelAbierto=false;}
  function mostrar(titulo,texto,acciones){
    const capa=document.getElementById("cuentaCapa");if(!capa)return;
    capa.querySelector("#cuentaTitulo").textContent=titulo;capa.querySelector("#cuentaTexto").textContent=texto;
    const cont=capa.querySelector("#cuentaOpciones");cont.replaceChildren();
    acciones.forEach(a=>{const b=document.createElement("button");b.type="button";b.className=a.principal?"cuenta-principal":"cuenta-secundario";b.textContent=a.texto;b.onclick=a.accion;cont.append(b);});
    capa.hidden=false;panelAbierto=true;
  }
  function abrir(){
    if(usuario&&pendienteConflicto){conflicto(pendienteConflicto.local,pendienteConflicto.nube,true);return;}
    if(usuario){
      mostrar("Cuenta de Google ✓",errorSync
        ?"Tu avance sigue en este dispositivo. La sincronización con Google está pendiente; podés seguir jugando normalmente."
        :`Tu progreso se guarda con ${usuario.email||"tu cuenta de Google"}. En otro dispositivo elegí esta misma cuenta.`,[
        {texto:"Seguir jugando",principal:true,accion:cerrar},
        ...(errorSync?[{texto:"Revisar sincronización",accion:()=>{cerrar();pospuesto=false;reintentarEn=0;revisar();}}]:[]),
        {texto:"Solicitar revisión de mi perfil anterior",accion:solicitarRevisionPerfil},
        {texto:"Cerrar sesión en este dispositivo",accion:salir}
      ]);return;}
    mostrar("Conectar mi cuenta de Google","Conectá tu cuenta una sola vez para guardar tu partida y continuar en girayadivina.com desde la PC con la misma cuenta. Es opcional: podés seguir jugando sin conectarla.",[
      {texto:"Continuar con Google",principal:true,accion:entrar},
      {texto:"Ahora no",accion:cerrar}
    ]);
  }
  async function solicitarRevisionPerfil(){
    if(!usuario)return abrirDesdeAjustes();
    const alias=String(partidaLocal()?.localStorage?.gya_nombre||"").trim().toLowerCase().replace(/\s+/g," ");
    if(!alias||alias==="gonzalo"){mostrar("Revisión del perfil","No hay un perfil anterior para revisar.",[{texto:"Cerrar",principal:true,accion:cerrar}]);return;}
    try{
      const r=await cliente().from("gya_profile_claims").insert({user_id:usuario.id,alias});
      if(r.error&&r.error.code!=="23505")throw r.error;
      mostrar("Solicitud recibida","Tu partida local sigue intacta. El administrador debe verificar que el perfil antiguo te pertenece antes de habilitar su sincronización.",[{texto:"Cerrar",principal:true,accion:cerrar}]);
    }catch(e){
      mostrar("No se pudo solicitar la revisión","Solo se pueden revisar perfiles antiguos sin vincular. Si ya te pertenece, podés seguir jugando.",[{texto:"Cerrar",principal:true,accion:cerrar}]);
    }
  }
  async function abrirDesdeAjustes(){
    document.getElementById("capaMas")?.classList.remove("ver");
    if(!habilitado)await iniciar();
    if(!habilitado){
      mostrar("Inicio de sesión no disponible","No se pudo comprobar la conexión con Google. Tu partida sigue guardada en este dispositivo.",[
        {texto:"Reintentar",principal:true,accion:()=>{cerrar();abrirDesdeAjustes();}},
        {texto:"Cerrar",accion:cerrar}
      ]);
      return;
    }
    if(!panelAbierto){if(usuario)abrir();else await entrar();}
  }
  // Recuperación desde el alta: los perfiles sociales no contienen el respaldo de Google.
  async function abrirRecuperacion(){
    await iniciar();
    if(!habilitado){
      mostrar("Recuperar tu partida","No se pudo conectar con Google. Tu partida guardada sigue intacta.",[
        {texto:"Reintentar",principal:true,accion:()=>{cerrar();abrirRecuperacion();}},
        {texto:"Cerrar",accion:cerrar}
      ]);return;
    }
    if(usuario){
      try{
        const nube=await leer();
        if(nube&&tienePerfil(nube.estado_juego)&&!tienePerfil(partidaLocal())){
          bajar(nube.estado_juego,nube.revision);return;
        }
        if(tienePerfil(partidaLocal())){cerrar();return;}
        mostrar("No encontramos tu partida en esta cuenta","Entrá con la misma cuenta de Google que vinculaste en el otro dispositivo.",[
          {texto:"Cerrar sesión para cambiar de cuenta",principal:true,accion:salir},
          {texto:"Cerrar",accion:cerrar}
        ]);
      }catch(e){
        mostrar("No se pudo recuperar","Tu partida guardada sigue intacta. Probá de nuevo con internet.",[
          {texto:"Reintentar",principal:true,accion:abrirRecuperacion},
          {texto:"Cerrar",accion:cerrar}
        ]);
      }return;
    }
    mostrar("Recuperá tu partida con Google","Tu partida completa está vinculada a una cuenta de Google. Continuá con la misma cuenta que usaste en el otro dispositivo.",[
      {texto:"Continuar con Google",principal:true,accion:entrar},
      {texto:"Ahora no",accion:cerrar}
    ]);
  }
  async function entrarPC(){
    if(!esPC())return abrirRecuperacion();
    await iniciar();
    if(usuario)return abrirRecuperacion();
    if(!habilitado)return abrirDesdeAjustes();
    return entrar();
  }
  async function entrar(){
    const supa=cliente();if(!supa)return;
    try{
      const r=await supa.auth.signInWithOAuth({provider:"google",options:{redirectTo:location.origin+location.pathname}});
      if(r.error)throw r.error;
    }catch(e){mostrar("No se pudo conectar",String(e.message||"Probá de nuevo con internet."),[{texto:"Cerrar",principal:true,accion:cerrar}]);}
  }
  async function salir(){
    try{const resultado=await cliente().auth.signOut();if(resultado.error)throw resultado.error;authEpoca++;authCandidato=null;authVerificadoEn=0;cambiarUsuario(null);revision=0;firma="";localStorage.removeItem(ID);localStorage.removeItem(REV);localStorage.removeItem(FIRMA);cerrar();pintar();try{window.actualizarAccesoPruebas?.();}catch(e){}}
    catch(e){mostrar("No se pudo cerrar sesión","Probá de nuevo con internet.",[{texto:"Cerrar",principal:true,accion:cerrar}]);}
  }
  async function leer(){
    const r=await cliente().from(TABLA).select("estado_juego,revision,actualizado_en").eq("usuario_id",usuario.id).maybeSingle();
    if(r.error)throw r.error;return r.data||null;
  }
  async function subir(p,esperada){
    const uid=usuario?.id;if(!uid)return false;let r;
    if(esperada){r=await cliente().from(TABLA).update({estado_juego:p,revision:esperada+1,actualizado_en:new Date().toISOString()}).eq("usuario_id",usuario.id).eq("revision",esperada).select("revision").maybeSingle();}
    else r=await cliente().from(TABLA).insert({usuario_id:usuario.id,estado_juego:p,revision:1}).select("revision").single();
    // Dos dispositivos pueden ver la tabla vacía a la vez e intentar crear
    // la misma fila. Si otro ganó la carrera, NO sobrescribir su partida:
    // volver a leer y reconciliar como dos partidas existentes.
    if(r.error){
      if(!esperada&&String(r.error.code)==="23505")return false;
      throw r.error;
    }
    if(!r.data||usuario?.id!==uid)return false;
    marcar(p,Number(r.data.revision));return true;
  }
  function respaldo(etiqueta,p){localStorage.setItem("gya_cuenta_respaldo_"+etiqueta,JSON.stringify(p));}
  function bajar(p,r){
    if(!p||!p.localStorage||!tienePerfil(p))throw Error("La partida guardada está incompleta.");
    const antes=partidaLocal();respaldo("local",antes);
    try{
      Object.keys(antes.localStorage).forEach(k=>{if(!(k in p.localStorage))localStorage.removeItem(k);});
      Object.entries(p.localStorage).forEach(([k,v])=>{if(puedeGuardar(k)&&typeof v==="string")localStorage.setItem(k,v);});
      marcar(p,r,false);
      location.reload();
    }catch(e){Object.entries(antes.localStorage).forEach(([k,v])=>localStorage.setItem(k,v));throw e;}
  }
  /* Cuánto avanzó una partida (31/10/2026, Gonzalo: "la partida más avanzada es la que se tiene que trasladar"):
     ciudades ganadas, pasos del mapa, cosas compradas, logros y monedas. */
  function avance(p){
    let n=0;const ls=(p&&p.localStorage)||{};
    const js=v=>{try{return JSON.parse(v);}catch(e){return null;}};
    const cant=x=>Array.isArray(x)?x.length:x&&typeof x==="object"?Object.keys(x).length:0;
    for(const [k,v] of Object.entries(ls)){
      if(typeof v!=="string")continue;
      if(k.startsWith("larueda_mundo"))n+=cant(js(v))*50;
      else if(k.startsWith("larueda_pasos")){const o=js(v)||{};for(const x of Object.values(o))n+=(typeof x==="number"?x:cant(x))*5;}
      else if(/_owned$/.test(k))n+=cant(js(v))*10;
      else if(k==="gya_logros")n+=cant(js(v))*10;
      else if(k==="gya_mundo_meta"){const m=js(v)||{};n+=Math.floor((Number(m.monedas)||0)/100);}
    }
    return n;
  }
  const enInicio=()=>{const s=document.getElementById("setup"),j=document.getElementById("juego"),p=document.getElementById("pantPerfil");return !!s&&getComputedStyle(s).display!=="none"&&(!j||getComputedStyle(j).display==="none")&&(!p||getComputedStyle(p).display==="none")&&!document.body.classList.contains("ext-abierta")&&!document.querySelector(".capa.ver")&&!panelAbierto&&!document.hidden;};
  function conflicto(local,nube,desdeAjustes=false){
    pendienteConflicto={local,nube};ocupado=false;pospuesto=true;
    /* Se queda sola la partida MÁS AVANZADA (la otra queda de respaldo). Solo se pregunta si están parejas. */
    const aL=avance(partidaLocal()),aN=avance(nube.estado_juego);
    if(aL!==aN){
      if(aL>aN){(async()=>{try{ocupado=true;const actual=partidaLocal(),remota=await leer();if(remota)respaldo("nube",remota.estado_juego);
        const ok=await subir(actual,remota?.revision||0);ocupado=false;pendienteConflicto=null;pospuesto=false;
        if(ok){try{window.mostrarToast&&mostrarToast("☁️","Tu cuenta quedó con la partida más avanzada (la de este aparato)");}catch(e){}}else await revisar();
      }catch(e){fallo(e);}})();return;}
      /* La de la cuenta está más avanzada: se trae, pero sin cortar una partida en juego (espera a estar en el inicio). */
      const traer=async()=>{try{const uid=usuario?.id,actual=await leer();if(!actual||usuario?.id!==uid)return;if(!desdeAjustes&&!enInicio()){const t=setInterval(()=>{if(!pendienteConflicto||usuario?.id!==uid){clearInterval(t);return;}if(enInicio()){clearInterval(t);traer();}},3000);return;}sessionStorage.setItem("gya_cuenta_aviso","1");bajar(actual.estado_juego,actual.revision);}catch(e){fallo(e);}};
      if(enInicio()||desdeAjustes){traer();return;}
      const t=setInterval(()=>{if(!pendienteConflicto){clearInterval(t);return;}if(enInicio()){clearInterval(t);traer();}},3000);
      return;
    }
    if(!desdeAjustes)return;
    mostrar("Elegí tu partida",`En este aparato: ${nombre(partidaLocal())}. En tu cuenta: ${nombre(nube.estado_juego)}. Elegí con cuál seguir: la otra queda guardada por las dudas. Si este es el aparato donde más jugás, elegí la de este aparato; si es uno nuevo, la de tu cuenta.`,[
      {texto:"☁️ Usar la de mi cuenta (traerla acá)",principal:true,accion:async()=>{
        try{
          const actual=await leer();
          if(!actual)throw Error("No se encontró la partida de tu cuenta.");
          bajar(actual.estado_juego,actual.revision);
        }catch(e){fallo(e);cerrar();}
      }},
      {texto:"📱 Usar la de este aparato (subirla a mi cuenta)",accion:async()=>{
        try{
          ocupado=true;
          // Tomar el progreso ACTUAL al confirmar, no una copia vieja.
          const localActual=partidaLocal(),remotaActual=await leer();
          if(remotaActual)respaldo("nube",remotaActual.estado_juego);
          const ok=await subir(localActual,remotaActual?.revision||0);
          if(!ok){ocupado=false;pendienteConflicto=null;pospuesto=false;await revisar();}
          ocupado=false;cerrar();
        }catch(e){fallo(e);cerrar();}
      }},
      {texto:"Decidir después",accion:cerrar}
    ]);
  }
  function fallo(e){
    // Un problema de red o una carrera entre dispositivos NUNCA debe
    // mostrar un popup sobre los juegos. La copia local queda intacta.
    ocupado=false;errorSync=String(e?.message||"Sincronización pendiente").slice(0,200);
    fallosSeguidos=Math.min(5,fallosSeguidos+1);
    reintentarEn=Date.now()+Math.min(300000,15000*2**(fallosSeguidos-1));
    try{console.warn("[GyaCuenta] Sincronización diferida:",errorSync);}catch(_){}
  }
  // Link verified farm receipts before uploading or replacing the local save.
  async function vincularComprasGranja(uid){
    if(!window.createEggPlayIdentity||!usuario||usuario.id!==uid)return;
    const alias=(localStorage.getItem("gya_nombre")||"").trim().toLowerCase();
    if(!alias)return;
    const key="gya_agarrame_huevo_v1_"+alias,raw=localStorage.getItem(key);
    const farm=raw?JSON.parse(raw):null,device=()=>localStorage.getItem("gya_egg_purchase_device")||"";
    const identity=window.createEggPlayIdentity(localStorage,a=>crypto.getRandomValues(a),device);
    if(!identity.read()||farm?.eggPremiumAccount&&farm.eggPremiumAccount!==identity.id()&&farm.eggPremiumAccount!==uid)return;
    if(document.body.classList.contains("ext-abierta"))return;
    const session=(await cliente().auth.getSession()).data?.session;
    if(!session||session.user.id!==uid||usuario?.id!==uid)return;
    await identity.link(session,farm?.eggPremiumAccount,next=>{
      if(usuario?.id!==next||localStorage.getItem(key)!==raw)return false;
      if(farm){farm.eggPremiumAccount=next;localStorage.setItem(key,JSON.stringify(farm));}return true;
    });
  }
  async function revisar(){
    if(!usuario||ocupado||pendienteConflicto)return;
    ocupado=true;ultimoIntento=Date.now();const uid=usuario.id;
    try{
      await vincularComprasGranja(uid);if(usuario?.id!==uid){ocupado=false;return;}
      // Reconciliación optimista. Si otro dispositivo creó o actualizó
      // la fila entre SELECT e INSERT/UPDATE, leer la nueva revisión una vez.
      // Nunca usar upsert: pisaría silenciosamente la partida remota.
      for(let intento=0;intento<3;intento++){
        const nube=await leer();if(usuario?.id!==uid){ocupado=false;return;}const local=partidaLocal(),fLocal=huella(local);
        if(!nube){
          if(tienePerfil(local)){
            const creada=await subir(local,0);
            if(!creada){
              if(intento<2)continue;
              throw Error("La cuenta ya tiene una partida en la nube, pero no se pudo leer. Comprobá tu sesión y probá otra vez.");
            }
          }
          ocupado=false;return;
        }
        const fNube=huella(nube.estado_juego),vinculada=localStorage.getItem(ID)===usuario.id,base=vinculada?localStorage.getItem(FIRMA)||"":"";
        if(fLocal===fNube){marcar(local,nube.revision);ocupado=false;return;}
        if(!tienePerfil(local)){if(enInicio()||!document.querySelector(".capa.ver")&&!document.body.classList.contains("ext-abierta")&&!document.hidden){bajar(nube.estado_juego,nube.revision);return;}ocupado=false;return;}
        if(vinculada&&fLocal===base){
          // No hay cambios locales pendientes: la revisión de la nube es la vigente.
          // Aplicarla solamente en el inicio para no interrumpir una partida activa.
          if(enInicio()){bajar(nube.estado_juego,nube.revision);return;}
          ocupado=false;return;
        }
        if(vinculada&&fNube===base){
          const guardada=await subir(local,nube.revision);
          if(!guardada){
            if(intento<2)continue;
            // Una nueva revisión ganó esta carrera. Reintentar después,
            // sin popup ni sobrescritura de ninguna de las dos copias.
            fallo(Error("La revisión remota cambió durante el guardado."));return;
          }
          ocupado=false;return;
        }
        ocupado=false;conflicto(local,nube);return;
      }
    }catch(e){fallo(e);}
  }
  async function tic(){
    if(!usuario||ocupado||panelAbierto||pospuesto||pendienteConflicto||!navigator.onLine||Date.now()<reintentarEn||Date.now()-ultimoIntento<8000)return;
    const actual=partidaLocal();
    if(!tienePerfil(actual)||huella(actual)===firma){
      if(document.hidden||!enInicio()||Date.now()-ultimoIntento<20000)return;
    }
    await revisar();
  }
  async function disponible(){
    const supa=cliente();if(!supa)return false;
    try{
      const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),8000);let config;try{config=await fetch(SUPA_URL+"/auth/v1/settings",{headers:{apikey:SUPA_KEY},signal:controller.signal}).then(r=>r.ok?r.json():null);}finally{clearTimeout(timer);}
      return config?.external?.google===true;
    }catch(e){return false;}
  }
  function observarAuth(){
    const supa=cliente();if(!supa||authCliente===supa)return supa;
    authCliente=supa;
    supa.auth.onAuthStateChange((evento,sesion)=>{
      const id=sesion?.user?.id||null;
      if(evento==="SIGNED_OUT"){authEpoca++;authCandidato=null;authVerificadoEn=0;cambiarUsuario(null);return;}
      if(id!==authCandidato){authEpoca++;authCandidato=id;authVerificadoEn=0;if(usuario&&usuario.id!==id)cambiarUsuario(null);authEstado=id?"checking":"signed-out";publicarAuth();}
      if(id&&(!usuario||usuario.id!==id||evento==="TOKEN_REFRESHED"))setTimeout(()=>void verificarAuth(),0);
    });
    return supa;
  }
  async function verificarAuth(forzar=false){
    const supa=observarAuth();if(!supa)return false;
    if(authPendiente)return authPendiente;
    if(!forzar&&(Date.now()<authReintentoEn||authVerificadoEn&&Date.now()-authVerificadoEn<60000))return !!usuario;
    const epoca=authEpoca;
    authPendiente=(async()=>{
      try{
        const s=await supa.auth.getSession();if(epoca!==authEpoca)return !!usuario;
        if(s.error)throw s.error;
        const id=s.data?.session?.user?.id||null;authCandidato=id;
        if(!id){authVerificadoEn=Date.now();cambiarUsuario(null);return false;}
        if(usuario&&usuario.id!==id)cambiarUsuario(null);
        if(!usuario){authEstado="checking";publicarAuth();}
        const u=await supa.auth.getUser();
        if(epoca!==authEpoca)return !!usuario;
        if(u.error)throw u.error;
        if(!u.data?.user||u.data.user.id!==id)throw Error("No se pudo verificar la sesión");
        authVerificadoEn=Date.now();authReintentoEn=0;cambiarUsuario(u.data.user);return true;
      }catch(e){
        if(epoca!==authEpoca)return !!usuario;
        const code=String(e?.code||"");if(e?.status===401||["session_not_found","refresh_token_not_found","bad_jwt"].includes(code)||e?.name==="AuthSessionMissingError"){authCandidato=null;authVerificadoEn=0;cambiarUsuario(null);}
        else{authReintentoEn=Date.now()+10000;authEstado=usuario?"ready":"checking";publicarAuth();}
        return !!usuario;
      }
    })().finally(()=>{authPendiente=null;if(epoca!==authEpoca&&authCandidato&&!usuario)setTimeout(()=>void verificarAuth(true),0);});
    return authPendiente;
  }
  function iniciar(){
    if(inicioPendiente)return inicioPendiente;
    inicioPendiente=(async()=>{
      if(!document.getElementById("cuentaCapa"))interfaz();
      try{if(sessionStorage.getItem("gya_cuenta_aviso")){sessionStorage.removeItem("gya_cuenta_aviso");setTimeout(()=>{try{window.mostrarToast&&mostrarToast("☁️","Trajimos tu partida más avanzada de tu cuenta de Google");}catch(e){}},1500);}}catch(e){}
      observarAuth();
      if(!temporizadorActivo){
        temporizadorActivo=true;
        const retomar=()=>{void verificarAuth().then(()=>tic());};
        setInterval(()=>{void tic();if(!usuario&&authEstado==="checking")void verificarAuth();},2500);
        window.addEventListener("online",()=>{void verificarAuth(true).then(()=>tic());});
        window.addEventListener("focus",retomar);
        document.addEventListener("visibilitychange",()=>{if(!document.hidden)retomar();else void tic();});
      }
      const sesion=verificarAuth();
      const config=(async()=>{if(!configRevisadaEn||Date.now()-configRevisadaEn>60000){const ok=await disponible();if(ok||!habilitado)habilitado=ok;configRevisadaEn=ok?Date.now():0;}})();
      await sesion;await config;pintar();if(usuario&&!ocupado)void tic();
    })().finally(()=>{inicioPendiente=null;});
    return inicioPendiente;
  }
  if(document.readyState==="complete")void iniciar();else window.addEventListener("load",iniciar,{once:true});
  return{partidaLocal,huella,iniciar,disponible,revisar,abrirRecuperacion,entrarPC,tieneSesion:()=>!!usuario?.id,abrirDesdeAjustes,verificarAuth,estadoAuth:()=>authEstado,verificandoAdministrador:()=>authEstado==="checking"&&authCandidato==="c2bb4da2-24be-4e27-bb50-7060b079bc8a",esAdministrador:()=>usuario?.id==="c2bb4da2-24be-4e27-bb50-7060b079bc8a"};
})();
window.GyaCuenta=Cuenta;
