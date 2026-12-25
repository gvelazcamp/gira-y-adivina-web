/* Duelo: 1 vs 1 en vivo para las extensiones (Rosco, Silabario, etc.), reutilizando
   el mismo mqtt/BROKERS que ya usa Girá y Adiviná para la sala host/guest, pero con
   su propio canal y su propio cliente para no pisar una partida de la rueda principal.
   Cada juego solo necesita: abrir el lobby, mandar la ronda (el host) o recibirla
   (el guest), avisar el progreso propio y mandar el resultado final. El badge flotante
   y la pantalla de resultado final las dibuja este archivo, iguales para cualquier juego. */
/* Vistas: historial persistente (localStorage, por juego) de palabras/preguntas
   que ya salieron, para que entrando otro día no se repitan hasta haber visto
   todo el banco; cuando se agota, ese grupo vuelve a empezar. */
const Vistas={
  clave:j=>"gya_vistas_"+j,
  cargar(j){try{const a=JSON.parse(localStorage.getItem(this.clave(j)));return new Set(Array.isArray(a)?a:[]);}catch(e){return new Set();}},
  guardar(j,s){try{localStorage.setItem(this.clave(j),JSON.stringify([...s]));}catch(e){}},
  /* Junta en una sola memoria las que antes se guardaban por categoría (j_xxx). */
  unir(j){try{const s=this.cargar(j);let hubo=false;for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k&&k.startsWith(this.clave(j)+"_")){try{(JSON.parse(localStorage.getItem(k))||[]).forEach(x=>s.add(String(x)));}catch(e){}localStorage.removeItem(k);hubo=true;}}if(hubo)this.guardar(j,s);}catch(e){}},
  marcar(j,ids){const s=this.cargar(j);[].concat(ids).forEach(x=>s.add(String(x)));this.guardar(j,s);},
  filtrar(j,lista,id){
    const s=this.cargar(j),libres=lista.filter(x=>!s.has(String(id(x))));
    if(libres.length)return libres;
    lista.forEach(x=>s.delete(String(id(x))));this.guardar(j,s);return lista;
  }
};
window.Vistas=Vistas;
/* Sonido de error común a todas las extensiones (buzzer). Respeta el
   botón de sonido del juego, igual que bip(). */
const sonidoErrorExt=(()=>{let a=null;return function(){
  try{if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;
    if(!a){a=new Audio("assets/audio/error-extensiones.mp3");a.volume=.5;}
    a.currentTime=0;a.play().catch(()=>{});}catch(e){}
};})();
window.sonidoErrorExt=sonidoErrorExt;
/* MultiBroker: conexión a TODOS los servidores MQTT públicos a la vez.
   Antes se probaba uno por uno y cada celular se quedaba con el primero que
   le andaba: si un servidor fallaba solo para uno, quedaban en servidores
   distintos y no se encontraban. Ahora se publica y se escucha en todos los
   que conecten, así se encuentran siempre (también con un celular que tenga
   la versión vieja, que usa uno solo). Los mensajes repetidos (mismo texto
   por dos servidores en menos de 1,5 s) se descartan.
   Misma firma que conectar(): conectar(alConectar, alFallar, asignar). */
window.GYA_VERSION_SALAS="v5 (multi+supabase a demanda)";
const MultiBroker=(()=>{
  const LISTA=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt","wss://mqtt.eclipseprojects.io:443/mqtt"];
  function cargarLib(cb){
    if(typeof mqtt!=="undefined"){cb(true);return;}
    const urls=["lib/mqtt.min.js?v=5.10.1","https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js"];
    const probar=k=>{if(typeof mqtt!=="undefined"){cb(true);return;}if(k>=urls.length){cb(false);return;}
      const sc=document.createElement("script");sc.src=urls[k];sc.onload=()=>cb(typeof mqtt!=="undefined");sc.onerror=()=>probar(k+1);document.head.appendChild(sc);};
    probar(0);
  }
  /* Canal extra por Supabase Realtime (el mismo servidor del Ranking, por el
     puerto 443): si los servidores MQTT públicos no responden desde una red,
     los mensajes igual pasan por acá. Un canal por tema; lo que se manda
     antes de que el canal esté listo queda en cola. */
  function clienteSupabase(alListo){
    let supa=null;try{supa=typeof obtenerSupa==="function"?obtenerSupa():null;}catch(e){}
    if(!supa||typeof supa.channel!=="function")return null;
    const canales=new Map(),oyentes=[],ctrlOy=[];let conectado=false;
    const avisarListo=()=>{if(!conectado){conectado=true;if(alListo)alListo();}};
    const canal=t=>{
      if(canales.has(t))return canales.get(t);
      const ch=supa.channel("gya-"+t.replace(/[^A-Za-z0-9_-]/g,"-"),{config:{broadcast:{self:false}}});
      const st={ch,listo:false,oir:false,cola:[]};
      ch.on("broadcast",{event:"m"},msg=>{const m=msg&&msg.payload&&msg.payload.m;if(st.oir&&typeof m==="string")oyentes.forEach(f=>f(t,m));});
      /* Control (no llega al juego): qué servidores MQTT tiene conectados cada celular. */
      ch.on("broadcast",{event:"p"},msg=>{const m=msg&&msg.payload&&msg.payload.m;if(st.oir&&typeof m==="number")ctrlOy.forEach(f=>f(t,m));});
      ch.subscribe(estado=>{if(estado==="SUBSCRIBED"){st.listo=true;avisarListo();st.cola.splice(0).forEach(([ev,m])=>{try{ch.send({type:"broadcast",event:ev,payload:{m}});}catch(e){}});}});
      canales.set(t,st);return st;
    };
    /* Canal de prueba para saber si Supabase responde desde esta red. */
    canal("gya-ping");
    return{
      get connected(){return conectado;},
      subscribe(t){canal(t).oir=true;},
      unsubscribe(t){const st=canales.get(t);if(st)st.oir=false;},
      publish(t,m,ev="m"){const st=canal(t);if(ev==="m")m=String(m);if(st.listo){try{st.ch.send({type:"broadcast",event:ev,payload:{m}});}catch(e){}}else st.cola.push([ev,m]);},
      on(ev,f){if(ev==="message")oyentes.push(f);if(ev==="ctrl")ctrlOy.push(f);},
      end(){canales.forEach(st=>{try{supa.removeChannel(st.ch);}catch(e){}});canales.clear();}
    };
  }
  function conectar(alConectar,alFallar,asignar){
    const clis=[],subs=new Set(),oyentes=[],vistos=new Map();let sb=null;
    /* Diagnóstico para el mensaje de error: estado de cada servidor. */
    const NOMBRES=["emqx","hivemq","mosquitto","eclipse"],est={emqx:"…",hivemq:"…",mosquitto:"…",eclipse:"…",supabase:"…"};
    const detalle=()=>Object.entries(est).map(([k,v])=>k+" "+v).join(" · ")+" · "+window.GYA_VERSION_SALAS;
    let listo=false,fallo=false,cerrado=false,caidos=0,timer=0;
    /* 22/12/2026 (aviso de Supabase: 2,3 millones de mensajes en el mes, el gratis es 2,2): Supabase ya no lleva TODOS los mensajes, solo cuando hace falta:
       (1) los primeros 25 s de la conexión (para encontrarse igual que antes); (2) si este celular no tiene ningún servidor MQTT; (3) si otro celular de la sala
       no comparte ningún servidor MQTT con este (cada uno avisa por Supabase cuáles tiene, cada 20 s, con un mensaje chiquito); (4) si llega por Supabase un
       mensaje que no llegó por MQTT. Cada aviso de (3) o (4) lo prende 45 s; un celular que de verdad necesita Supabase lo renueva con su aviso cada 20 s. */
    const t0=Date.now(),ARRANQUE=25000,mqVisto=new Map(),ultPres=new Map();let sbHasta=0,presTimer=0;const necesitaSB=()=>{sbHasta=Date.now()+45000;};
    const mascara=()=>clis.reduce((a,c)=>a|(c.connected?1<<c._ix:0),0);
    const usarSB=()=>Date.now()<sbHasta||Date.now()-t0<ARRANQUE||!clis.some(c=>c.connected);
    const presencia=(t,forzar)=>{if(!sb)return;const ah=Date.now();if(!forzar&&ah-(ultPres.get(t)||0)<3000)return;ultPres.set(t,ah);sb.publish(t,mascara(),"p");};
    const w={
      get connected(){return clis.some(c=>c.connected)||!!(sb&&sb.connected);},
      subscribe(t){subs.add(t);clis.forEach(c=>{if(c.connected)try{c.subscribe(t);}catch(e){}});if(sb){sb.subscribe(t);presencia(t,true);}},
      unsubscribe(t){subs.delete(t);clis.forEach(c=>{try{c.unsubscribe(t);}catch(e){}});if(sb)sb.unsubscribe(t);},
      publish(t,m){clis.forEach(c=>{if(c.connected)try{c.publish(t,m);}catch(e){}});if(sb&&usarSB())sb.publish(t,m);},
      get sbActivo(){return !!sb&&usarSB();},
      on(ev,f){if(ev==="message")oyentes.push(f);return w;},
      end(){cerrado=true;clearTimeout(timer);clearInterval(presTimer);clis.forEach(c=>{try{c.end(true);}catch(e){}});if(sb)try{sb.end();}catch(e){}}
    };
    const fallar=motivo=>{if(listo||fallo)return;fallo=true;window.gyaFalloConexion=motivo+" — "+detalle();w.end();if(alFallar)alFallar();};
    const recibir=(t,pl,src)=>{
      const txt=String(pl),clave=t+"|"+txt,ahora=Date.now();
      if(src==="mq"){mqVisto.set(clave,ahora);if(mqVisto.size>400){for(const [k,v] of mqVisto)if(ahora-v>10000)mqVisto.delete(k);}}
      const antes=vistos.get(clave);
      if(src==="sb"&&!(antes&&ahora-antes<1500))setTimeout(()=>{const v=mqVisto.get(clave);if(!cerrado&&!(v&&v>=ahora-2000))necesitaSB();},3000);
      if(antes&&ahora-antes<1500)return;
      vistos.set(clave,ahora);if(vistos.size>300){for(const [k,v] of vistos)if(ahora-v>5000)vistos.delete(k);}
      oyentes.forEach(f=>{try{f(t,pl);}catch(e){}});
    };
    const yaConectado=()=>{if(!listo&&!fallo&&!cerrado){listo=true;clearTimeout(timer);alConectar();}};
    if(asignar)asignar(w);
    sb=clienteSupabase(()=>{est.supabase="✓";yaConectado();});
    if(!sb)est.supabase=typeof window.supabase==="undefined"?"sin librería":"✗";
    if(sb){sb.on("message",(t,m)=>recibir(t,m,"sb"));
      sb.on("ctrl",(t,m)=>{if(!subs.has(t))return;if((m&mascara())===0)necesitaSB();presencia(t,false);});
      presTimer=setInterval(()=>subs.forEach(t=>presencia(t,true)),20000);}
    cargarLib(ok=>{
      if(cerrado)return;
      if(!ok){NOMBRES.forEach(n=>est[n]="sin librería");if(!sb)fallar("sin librería");return;}
      LISTA.forEach((url,ix)=>{
        let c,primera=true;const nom=NOMBRES[ix];
        try{c=mqtt.connect(url,{clientId:"gyx"+Math.random().toString(16).slice(2),connectTimeout:8000,reconnectPeriod:3000,clean:true});}catch(e){est[nom]="error: "+String(e&&e.message||e).slice(0,40);caidos++;return;}
        c._ix=ix;clis.push(c);
        c.on("connect",()=>{
          if(cerrado){try{c.end(true);}catch(e){}return;}
          est[nom]="✓";subs.forEach(t=>{try{c.subscribe(t);}catch(e){}presencia(t,true);});
          yaConectado();
        });
        c.on("message",(t,pl)=>recibir(t,pl,"mq"));
        c.on("error",e=>{if(est[nom]!=="✓")est[nom]="✗ "+String(e&&e.message||"").slice(0,30);});
        c.on("close",()=>{if(est[nom]==="…")est[nom]="✗";if(primera&&!listo){primera=false;caidos++;if(caidos>=LISTA.length&&!sb)fallar("los servidores no responden");}});
      });
    });
    timer=setTimeout(()=>fallar("los servidores no responden"),15000);
  }
  return{conectar};
})();
window.MultiBroker=MultiBroker;
const Duelo=(()=>{
  const CHARS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let cliente=null,juego=null,sala=null,soyHost=false,rival=null,activo=false;
  /* Invitación por link: ?duelo=<juego>&sala=XXXX&de=<nombre> abre ese juego
     con el código cargado. En Palabra Secreta entra directamente a la sala. */
  const DUELO_EXT={reloj:"reloj-mental",pee:"batalla-naval-bano",ahorcado:"ahorcado-rioplatense",cien:"cien-rioplatenses",frases:"frases-en-giro",memoria:"memoria-en-giro",rosco:"rosco-rioplatense",rueda:"rueda-de-letras",silabario:"silabario-rioplatense",sopa:"sopa-fugaz",palabra:"palabra-secreta","palabra-colaborativa":"palabra-secreta",moon:"moon-tap",puzzle:"puzzle",linea:"linea-tiempo","sopa-colab":"sopa-fugaz","cruzadas-colab":"palabras-cruzadas","linea-colab":"linea-tiempo","ahorcado-colab":"ahorcado-rioplatense","cien-colab":"cien-rioplatenses","frases-colab":"frases-en-giro","memoria-colab":"memoria-en-giro","silabario-colab":"silabario-rioplatense","rueda-colab":"rueda-de-letras"};
  let invitacion=null,ligaPendiente=null,ligaReal=null;
  try{
    const q=new URLSearchParams(location.search),j=q.get("duelo"),s=(q.get("sala")||"").toUpperCase();
    if(DUELO_EXT[j]&&/^[A-HJ-NP-Z2-9]{4}$/.test(s))invitacion={juego:j,sala:s,de:(q.get("de")||"").replace(/[^\p{L}\p{N} ]/gu,"").trim().slice(0,14),host:q.get("anfitrion")==="1",def:q.get("def")==="1"};
  }catch(e){}
  function linkInvitacion(){
    let base="";try{base=location.origin+location.pathname;}catch(e){}
    return base+"?duelo="+juego+"&sala="+sala+"&de="+encodeURIComponent((perfil&&perfil.nombre)||"")+(window.gyaDueloDef&&window.gyaDueloDef===juego?"&def=1":"");
  }
  function limpiarUrl(){try{history.replaceState(null,"",location.pathname);}catch(e){}}
  async function abrirInvitacion(){
    if(!invitacion||typeof Extensiones==="undefined")return;
    const invitada=invitacion;
    const abierto=await Extensiones.abrirJuego(DUELO_EXT[invitada.juego]);
    if(!abierto||invitacion!==invitada)return;
    if(invitacion.juego==="pee"){let k=0;const t=setInterval(()=>{if(++k>40){clearInterval(t);return;}if(window.PeeVsPoop?.listoLiga()){clearInterval(t);PeeVsPoop.duelo();}},250);return;}
    let n=0;const t=setInterval(()=>{
      const b=invitacion?.juego==="palabra-colaborativa"?document.querySelector("#psColaborativo"):invitacion?.juego==="palabra"?document.querySelector("#psDuelo"):/-colab$/.test(invitacion?.juego||"")?[...document.querySelectorAll("button[data-equipo]")].find(x=>x.offsetParent):[...document.querySelectorAll("#extContenido button")].find(x=>/con un amigo|👥/i.test(x.textContent)&&x.offsetParent);
      if(b){clearInterval(t);/* 🌎 Defendé tu país (21/12): primero el desafío, después entra a la sala. */if(invitada.def&&invitada.juego==="palabra"&&window.PalabraSecreta?.defDesafio)PalabraSecreta.defDesafio({de:invitada.de,ir:()=>b.click()});else b.click();}else if(++n>24)clearInterval(t);
    },250);
  }
  /* Revancha en la misma sala: al terminar, si los dos tocan "Revancha"
     se vuelve a llamar al onListo del juego (misma conexión, sin invitar
     de nuevo) y arranca otra partida. "Salir" avisa al otro ("chau"). */
  let onListoJuego=null,revancha={yo:false,rival:false},rivalSeFue=false,repintar=null,rondaPendiente=null;
  function chequearRevancha(){
    if(!(revancha.yo&&revancha.rival)||!onListoJuego)return;
    revancha={yo:false,rival:false};finalRival=null;cbFinal=null;cbRonda=null;cbProgreso=null;repintar=null;
    cerrarCapa();activo=true;if(bot)botReiniciar();
    onListoJuego(soyHost,rival);
  }
  let cbChau=null,cbRivalListo=null,cbRonda=null,cbProgreso=null,cbFinal=null,finalRival=null,holaTimer=null,capa=null;
  function codigoNuevo(){return Array.from({length:4},()=>CHARS[Math.floor(Math.random()*CHARS.length)]).join("");}
  function temaOut(){return "gyaduelo/"+juego+"/"+sala+"/"+(soyHost?"host":"guest");}
  function temaIn(){return "gyaduelo/"+juego+"/"+sala+"/"+(soyHost?"guest":"host");}
  function mandar(msg){if(bot){botRecibe(msg);return;}try{cliente&&cliente.connected&&cliente.publish(temaOut(),JSON.stringify(msg));}catch(e){}}
  function conectarSala(listo,fallo,asignar){
    if(juego==="palabra-colaborativa"&&window.SalaPalabra)return SalaPalabra.conectar(sala,soyHost,listo,fallo,asignar);
    return ligaReal?window.GyaLigaTransport.connect(ligaReal,soyHost?"host":"guest",listo,fallo,asignar):MultiBroker.conectar(listo,fallo,asignar);
  }
  /* Salas fijas del colaborativo de Palabra Secreta (como el Puzzle): el código queda guardado y sirve siempre. */
  const SALAS_PS="gya_palabra_salas";
  function salasFijas(){try{const l=JSON.parse(localStorage.getItem(SALAS_PS)||"[]");return Array.isArray(l)?l.filter(x=>x&&/^[A-HJ-NP-Z2-9]{4}$/.test(x.codigo)):[];}catch(e){return[];}}
  /* Salas guardadas de cada juego (6/11/2026, Gonzalo: "Juan me invita a Sopa Fugaz y nos queda esa sala"):
     se recuerda el código, con quién y el rol de cada uno. Quien creó la sala la vuelve a abrir como
     anfitrión; el invitado entra como invitado y puede avisarle por WhatsApp (link con anfitrion=1). */
  const SALAS_DL="gya_salas_duelo";
  function salasTodas(){try{const l=JSON.parse(localStorage.getItem(SALAS_DL)||"[]");return Array.isArray(l)?l.filter(x=>x&&typeof x.juego==="string"&&/^[A-HJ-NP-Z2-9]{4}$/.test(x.codigo)&&(x.rol==="host"||x.rol==="guest")):[];}catch(e){return[];}}
  function salasDe(j){return salasTodas().filter(x=>x.juego===j);}
  function guardarSalaDuelo(cod,r){
    const nueva={juego,codigo:cod,rol:soyHost?"host":"guest",con:String(r&&r.nombre||"").slice(0,30),t:Date.now()};
    const otras=salasTodas().filter(x=>!(x.juego===juego&&x.codigo===cod)&&!(x.juego===juego&&nueva.con&&x.con===nueva.con));
    const deJuego=[nueva].concat(otras.filter(x=>x.juego===juego)),mias=deJuego.slice(0,4);
    deJuego.slice(4).forEach(x=>{try{localStorage.removeItem(claveEstado(x.juego,x.codigo));}catch(e){}});
    try{localStorage.setItem(SALAS_DL,JSON.stringify(mias.concat(otras.filter(x=>x.juego!==juego)).slice(0,40)));}catch(e){}
  }
  /* Cada juego en equipo guarda su partida en curso con esta clave: así, si alguien cierra la app,
     al volver a la sala sigue la misma partida (como el Puzzle). */
  const claveEstado=(j,cod)=>"gya_equipo_"+j+"_"+cod;
  const hayEstado=(j,cod)=>{try{return !!localStorage.getItem(claveEstado(j,cod));}catch(e){return false;}};
  function salasDueloHtml(j){
    const l=salasDe(j);if(!l.length)return "";
    const esc=t=>String(t).replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
    return '<div id="dlFijas" class="dl-fijas"><p>'+gyaT('Tus salas','Your rooms')+'</p>'+l.map(x=>'<button type="button" data-sala-dl="'+x.codigo+'" data-rol="'+x.rol+'" data-con="'+esc(x.con)+'">'+(hayEstado(j,x.codigo)?'▶ '+gyaT('Seguir partida','Resume game'):'🔁')+' '+(x.con?gyaT('con','with')+' <b>'+esc(x.con)+'</b>':gyaT('Sala','Room')+' <b>'+x.codigo+'</b>')+' <small>'+x.codigo+'</small></button>').join("")+'</div>';
  }
  /* Latido: cada 3 s se avisa "sigo acá"; si el compañero no da señales en 10 s el globito lo muestra desconectado. */
  let latidoTimer=null,ultimoRival=0;
  function arrancarLatido(){clearInterval(latidoTimer);ultimoRival=Date.now();latidoTimer=setInterval(()=>{mandar({tipo:"latido"});pintarConexion();},3000);}
  function rivalConectado(){return !!rival&&Date.now()-ultimoRival<10000;}
  function pintarConexion(){if(!badgeEl)return;const off=!!rival&&!rivalSeFue&&Date.now()-ultimoRival>10000;badgeEl.classList.toggle("dl-off",off);}
  function recordarSala(cod,r){
    arrancarLatido();
    if(juego!=="palabra-colaborativa"){guardarSalaDuelo(cod,r);return;}
    const l=salasFijas().filter(x=>x.codigo!==cod);l.unshift({codigo:cod,con:String(r&&r.nombre||"").slice(0,30),t:Date.now()});
    try{localStorage.setItem(SALAS_PS,JSON.stringify(l.slice(0,6)));}catch(e){}
  }
  function salasFijasHtml(){
    const l=salasFijas().slice(0,4);if(!l.length)return "";
    const esc=t=>String(t).replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
    return '<div id="dlFijas" class="dl-fijas"><p>'+gyaT('Tus salas','Your rooms')+'</p>'+l.map(x=>'<button type="button" data-sala-fija="'+x.codigo+'">🔁 <b>'+x.codigo+'</b>'+(x.con?' · con '+esc(x.con):'')+'</button>').join("")+'</div>';
  }
  function avatarHtml(av,frame){
    return '<span class="dl-avatar"><img src="assets/avatars/'+(av||"avatar-01")+'.webp" alt="">'+
      (frame?'<img class="dl-marco" src="assets/frames/frame-'+frame+'.png" alt="">':"")+'</span>';
  }
  /* ===== Rival bot "online" (07/12/2026, Gonzalo: "que sean bot online") =====
     Desde «Jugar online» del inicio: en vez de la sala con código, se simula que se busca un rival y aparece
     un jugador (nombre y avatar al azar, como en la Ruleta y el Tutti). El juego no se entera: arranca como
     anfitrión, y lo que mandaría por internet lo recibe el bot, que contesta con su progreso (parecido al tuyo,
     a veces un poco mejor, a veces peor) y con su resultado final. Solo juegos de carrera (no los colaborativos). */
  const BOT_JUEGOS=["rosco","silabario","sopa","rueda","memoria","cien","frases","ahorcado","palabra","linea","pee"];
  let bot=null,botPedido=0,botLigaPendiente=null,botSeleccionPendiente=null;
  const azarEntre=(a,b)=>a+Math.random()*(b-a);
  /* 25/12/2026 (Gonzalo): rival online «comportamiento humano, difícil pero se le puede ganar, con algo de azar»; al que recién empieza
     (menos de 10 partidas contra rivales online) le toca nivel MEDIANO. */
  const botPartidas=()=>{try{return Number(localStorage.getItem("gya_duelo_bot_n"))||0;}catch(e){return 99;}};
  const botNovato=()=>botPartidas()<10;
  function rivalBot(){
    const yo=String((perfil&&perfil.nombre)||"").trim().toLowerCase();
    let L=[];try{L=(typeof NOMBRES_ONLINE!=="undefined"?NOMBRES_ONLINE:[]).filter(x=>x.n.toLowerCase()!==yo);}catch(e){}
    if(!L.length)L=[{n:"Fede_UY",g:"m"},{n:"Vale_Punta",g:"f"},{n:"Tomi_ARG",g:"m"},{n:"CamiMdeo",g:"f"}];
    const c=L[Math.floor(Math.random()*L.length)];
    let av=[];try{av=c.g==="m"?AVATARES_M:AVATARES_F;}catch(e){}
    return{nombre:c.n,avatar:av.length?av[Math.floor(Math.random()*av.length)]:null,frame:null};
  }
  function lobbyBot(idJuego,onListo,onCancelar){
    const liga=botLigaPendiente?.game===idJuego?botLigaPendiente:null;botLigaPendiente=null;const seleccion=botSeleccionPendiente?.game===idJuego?botSeleccionPendiente.rival:null;botSeleccionPendiente=null;
    onListoJuego=onListo||null;soyHost=true;sala="BOT";
    if(liga||seleccion){
      rival=seleccion||{nombre:liga.nombre,avatar:liga.avatar,frame:null};
      const selected=rival,c=activaCapa();
      c.innerHTML='<div class="dl-tarjeta"><h3>⚔️ '+gyaT("Emparejamiento listo","Match ready")+'</h3><p class="dl-sub">'+(seleccion?gyaT("◆ Rival automático","◆ Automated opponent"):gyaT("Rival virtual","Virtual opponent"))+'</p><p class="dl-estado"><b>'+String(selected.nombre).replace(/[<>&]/g,"")+'</b></p><button type="button" id="dlCancelar" class="dl-cerrar">'+gyaT("Cancelar","Cancel")+'</button></div>';
      let cancelled=false;
      c.querySelector("#dlCancelar").onclick=()=>{cancelled=true;cerrarCapa();if(onCancelar)onCancelar();};
      setTimeout(()=>{if(cancelled||capa!==c||rival!==selected)return;cerrarCapa();bot={juego:idJuego,timer:null,liga};botReiniciar();if(onListo)onListo(true,selected);},750);
      return;
    }
    const c=activaCapa();let cancelado=false;
    c.innerHTML='<div class="dl-tarjeta"><h3>🌐 '+gyaT("Jugar online","Play online")+'</h3><p class="dl-sub">'+String(nombreActual).replace(/[<>&]/g,"")+' · 1 vs 1</p><div class="buscando-spinner" style="margin:14px auto"></div><p id="dlEstado" class="dl-estado" role="status">'+gyaT("Buscando rival…","Looking for an opponent…")+'</p><button type="button" id="dlCancelar" class="dl-cerrar">'+gyaT("Cancelar","Cancel")+'</button></div>';
    c.querySelector("#dlCancelar").onclick=()=>{cancelado=true;cerrarCapa();if(onCancelar)onCancelar();};
    setTimeout(()=>{if(cancelado||!capa)return;
      rival=liga?{nombre:liga.nombre,avatar:liga.avatar,frame:null}:rivalBot();
      c.querySelector("#dlEstado").innerHTML=gyaT("✅ ¡Rival encontrado! <b>","✅ Opponent found! <b>")+String(rival.nombre).replace(/[<>&]/g,"")+"</b>";
      try{if(typeof bip==="function")bip(784,.12);}catch(e){}
      setTimeout(()=>{if(cancelado||!capa)return;cerrarCapa();
        bot={juego:idJuego,timer:null,liga};botReiniciar();
        if(onListo)onListo(true,rival);},1100);
    },1600+Math.random()*1800);
  }
  /* Carrera contra el bot para juegos sin duelo propio (Girá y encajá, Palabras Cruzadas, Puzzle). */
  function carreraBot(nombreJuego,idJuego,onListo,onCancelar){
    nombreActual=nombreJuego;revancha={yo:false,rival:false};rivalSeFue=false;rondaPendiente=null;juego=idJuego;activo=false;rival=null;finalRival=null;ligaReal=null;ligaPendiente=null;cbFinal=null;cbProgreso=null;botParar();
    lobbyBot(idJuego,onListo,onCancelar);
  }
  function botReiniciar(){if(!bot)return;bot.mio=null;bot.prog={};bot.tasa={};bot.n=0;bot.t0=Date.now();bot.tMio=0;bot.prox=Date.now()+azarEntre(20000,32000);bot.factor=botNovato()?azarEntre(.86,1.02):azarEntre(.97,1.14);bot.finalMandado=false;clearInterval(bot.timer);ultimoRival=Date.now();bot.timer=setInterval(botTic,2300);}
  function botParar(){if(bot){clearInterval(bot.timer);bot=null;}}
  function botRecibe(msg){
    if(!bot||!msg)return;
    if(msg.tipo==="progreso"){const d=msg.datos;if(!d||typeof d!=="object"||d.tipo)return;bot.mio=d;bot.tMio=Date.now();}
    else if(msg.tipo==="final"&&!bot.finalMandado){bot.finalMandado=true;const mio=msg.datos||{};
      if(bot.juego==="pee"){finalRival={valor:Math.max(0,Math.min(5,Number(mio.rivalValor)||0))};if(cbFinal)cbFinal(finalRival);else if(repintar)repintar();return;}
      /* El rival "sigue jugando" unos segundos más, como uno de verdad. */
      setTimeout(()=>{if(!bot)return;finalRival=botFinal(mio);if(cbFinal)cbFinal(finalRival);else if(repintar)repintar();},azarEntre(2500,7000));}
    else if(msg.tipo==="revancha"){setTimeout(()=>{if(!bot)return;revancha.rival=true;rivalSeFue=false;if(repintar)repintar();chequearRevancha();},1200+Math.random()*1500);}
    else if(msg.tipo==="chau"){botParar();}
  }
  const CONTADORES=["aciertos","hechas","halladas","pares"];
  /* El bot juega solo, a su ritmo (07/12/2026, Gonzalo: "no quiero que se pause… nivel casi difícil"): toma el mejor
     ritmo que mostraste (por segundo) y avanza con él (un 0-16 % más rápido) aunque vos te quedes quieto. */
  function botTic(){
    if(!bot)return;ultimoRival=Date.now();pintarConexion();
    if(!bot.mio||bot.finalMandado||finalRival||!cbProgreso)return;
    const ahora=Date.now(),el=(ahora-bot.t0)/1000;
    if(bot.juego==="palabra"){if(ahora>=bot.prox&&bot.n<6){bot.n++;bot.prox=ahora+azarEntre(16000,30000);cbProgreso({n:bot.n,gano:false,filas:[]});}return;}
    const m=bot.mio,out={},miEl=Math.max(18,(bot.tMio-bot.t0)/1000);let cambio=false;
    for(const k in m){const v=m[k];
      if(k==="s"){out[k]=el;continue;}
      if(k==="total"||typeof v!=="number"){out[k]=v;continue;}
      bot.tasa[k]=Math.max(bot.tasa[k]||0,v/miEl);
      let meta=bot.tasa[k]*el*bot.factor;
      if(CONTADORES.includes(k)&&typeof m.total==="number")meta=Math.min(meta,m.total*azarEntre(.85,.95));
      const act=bot.prog[k]||0;let nv=act;
      if(meta>act&&Math.random()<.8)nv=Math.max(act,Math.floor(meta));
      if(CONTADORES.includes(k)&&typeof m.total==="number")nv=Math.min(nv,m.total);
      if(nv!==act)cambio=true;bot.prog[k]=nv;out[k]=nv;}
    if(cambio)cbProgreso(out);
  }
  /* Resultado del bot: casi difícil (gana ~58 %), coherente con lo que fue mostrando. */
  function botFinal(mio){
    const V=Math.max(0,Number(mio.valor)||0),gana=Math.random()<(botNovato()?.42:.56),m=bot&&bot.mio||{};try{localStorage.setItem("gya_duelo_bot_n",String(botPartidas()+1));}catch(e){}
    if(bot&&bot.juego==="palabra"){const v=gana?Math.min(6,V+1+Math.floor(Math.random()*2)):Math.max(0,V-1-Math.floor(Math.random()*2));return{valor:v,n:v>0?7-v:6,filas:[]};}
    const tope=typeof m.total==="number"&&["rosco","silabario"].includes(bot&&bot.juego)?m.total:Infinity;
    const clave=CONTADORES.find(k=>typeof m[k]==="number")||(typeof m.puntos==="number"?"puntos":null);
    let est=null;
    if(clave&&bot.prog[clave]!=null){const mioU=Number(m[clave])||0,botU=bot.prog[clave];
      est=["rosco","silabario"].includes(bot.juego)?Math.min(tope,Math.round(botU*1.08)):mioU>0?Math.round(botU*V/mioU):null;}
    const paso=Math.max(1,Math.round(V*azarEntre(.04,.2)));
    let v=gana?V+paso:Math.max(0,V-paso);
    if(est!=null)v=Math.round((v+est)/2);
    if(gana&&v<=V)v=V+1;if(!gana&&v>=V)v=Math.max(0,V-1);
    return{valor:Math.max(0,Math.min(v,tope))};
  }
  const idiomaLocalDuelo=()=>window.GYA_IDIOMA==="en"?"en":"es";
  function recibir(t,pl){
    if(t!==temaIn())return;
    let m;try{m=JSON.parse(pl.toString());}catch(e){return;}
    ultimoRival=Date.now();if(badgeEl&&badgeEl.classList.contains("dl-off"))pintarConexion();
    /* El anfitrión volvió a abrir la sala y el compañero sigue en la partida: le pide que se presente. */
    if(m.tipo!=="hola"&&soyHost&&cbRivalListo&&Date.now()-(recibir.pidio||0)>1500){recibir.pidio=Date.now();mandar({tipo:"hola",pedir:1,idioma:idiomaLocalDuelo(),bilingue:1,lineaBanco:window.LINEA_TIEMPO_DATOS?.temas?.length>=11?2:1,lineaV:window.LINEA_TIEMPO_BANCO||0,nombre:(perfil&&perfil.nombre)||"Jugador",avatar:(perfil&&perfil.avatar)||null,frame:(typeof frameEquipado!=="undefined"?frameEquipado:null)});}
    if(m.tipo==="hola"&&m.pedir&&!soyHost&&!cbRivalListo)mandar({tipo:"hola",idioma:idiomaLocalDuelo(),bilingue:1,lineaBanco:window.LINEA_TIEMPO_DATOS?.temas?.length>=11?2:1,lineaV:window.LINEA_TIEMPO_BANCO||0,nombre:(perfil&&perfil.nombre)||"Jugador",avatar:(perfil&&perfil.avatar)||null,frame:(typeof frameEquipado!=="undefined"?frameEquipado:null)});
    if(m.tipo==="hola"){
      rival={nombre:m.nombre,avatar:m.avatar,frame:m.frame,idioma:m.idioma==="en"?"en":"es",bilingue:m.bilingue===1,lineaBanco:m.lineaV>=3?3:m.lineaBanco===2?2:1};
      if(soyHost)mandar({tipo:"hola",idioma:idiomaLocalDuelo(),bilingue:1,lineaBanco:window.LINEA_TIEMPO_DATOS?.temas?.length>=11?2:1,lineaV:window.LINEA_TIEMPO_BANCO||0,nombre:(perfil&&perfil.nombre)||"Jugador",avatar:(perfil&&perfil.avatar)||null,frame:(typeof frameEquipado!=="undefined"?frameEquipado:null)});
      if(!soyHost&&holaTimer){clearInterval(holaTimer);holaTimer=null;}
      if(cbRivalListo){const f=cbRivalListo;cbRivalListo=null;f(rival);}
    }else if(m.tipo==="ronda"){if(cbRonda)cbRonda(m.datos);else rondaPendiente=m.datos;}
    else if(m.tipo==="revancha"){revancha.rival=true;rivalSeFue=false;if(repintar)repintar();chequearRevancha();}
    else if(m.tipo==="rendido"||(m.tipo==="chau"&&(badgeEl||repintar)&&!badgeColab&&!finalRival)){rivalSeRindio(m.tipo==="rendido");if(cbChau&&m.tipo==="chau")cbChau();}
    else if(m.tipo==="chau"){rivalSeFue=true;revancha.rival=false;if(repintar)repintar();if(cbChau)cbChau();}
    else if(m.tipo==="progreso"&&(m.datos?.tipo==="dl-chat"||m.datos?.tipo==="dl-chat-ok")){recibirChat(m.datos);}
    else if(m.tipo==="progreso"&&cbProgreso){cbProgreso(m.datos);}
    else if(m.tipo==="final"){finalRival=m.datos;if(cbFinal)cbFinal(m.datos);}
  }
  function cerrarCliente(){
    botParar();
    clearInterval(latidoTimer);latidoTimer=null;
    if(holaTimer){clearInterval(holaTimer);holaTimer=null;}
    if(cliente){try{cliente.end(true);}catch(e){}cliente=null;}
  }
  function activaCapa(){
    if(capa)return capa;
    capa=document.createElement("div");capa.className="dl-capa";document.body.appendChild(capa);
    return capa;
  }
  function cerrarCapa(){if(capa){capa.remove();capa=null;}}
  /* --- Lobby: elegir crear o unirse, mostrar código, esperar rival --- */
  let nombreActual="";
  function mostrarLobby(nombreJuego,idJuego,{onListo,onCancelar,detalle,sub,frase,titulo=gyaT("Jugar con un amigo","Play with a friend")}){
    nombreActual=nombreJuego;onListoJuego=onListo||null;revancha={yo:false,rival:false};rivalSeFue=false;rondaPendiente=null;
    juego=idJuego;activo=false;rival=null;finalRival=null;ligaReal=ligaPendiente?.game===idJuego?ligaPendiente:null;ligaPendiente=null;
    if(!ligaReal&&botPedido&&Date.now()-botPedido<8000&&BOT_JUEGOS.includes(idJuego)&&(!botSeleccionPendiente||botSeleccionPendiente.game===idJuego)){botPedido=0;lobbyBot(idJuego,onListo,onCancelar);return;}
    botPedido=0;botSeleccionPendiente=null;botParar();
    const entradaDirecta=idJuego==="pee"||idJuego==="palabra"||idJuego==="palabra-colaborativa"||idJuego==="linea"||/-colab$/.test(idJuego);
    let uniendose=false,yaDecidido=false;
    const c=activaCapa();
    c.innerHTML='<div class="dl-tarjeta"><h3>'+titulo+'</h3><p class="dl-sub">'+(sub||nombreJuego+' · 1 vs 1')+'</p>'+(detalle?'<p class="dl-detalle">'+detalle+'</p>':'')+
      (idJuego==="palabra-colaborativa"?salasFijasHtml():salasDueloHtml(idJuego))+'<div id="dlElegir" class="dl-fila"><button type="button" id="dlCrear" class="dl-principal">'+gyaT('Crear sala','Create room')+'</button><button type="button" id="dlUnirse">'+gyaT('Unirme con código','Join with a code')+'</button></div>'+
      '<div id="dlCodigoZona" hidden><button type="button" id="dlWpp" class="dl-wpp">📲 '+gyaT('Invitar por WhatsApp','Invite on WhatsApp')+'</button><p>'+gyaT('o pasale este código:','or share this code:')+'</p><div class="dl-codigo" id="dlCodigo"></div>'+
      '<div class="dl-fila"><button type="button" id="dlCopiar">'+gyaT('Copiar invitación','Copy invitation')+'</button></div></div>'+
      '<button type="button" id="dlAvisar" class="dl-wpp" hidden>📲 Avisarle por WhatsApp</button>'+
      '<div id="dlEntrarZona" hidden><label class="dl-sr" for="dlInput">Código</label><input id="dlInput" maxlength="4" placeholder="CÓDIGO" autocomplete="off" autocapitalize="characters"><button type="button" id="dlEntrar" class="dl-principal">Unirme</button></div>'+
      '<p id="dlEstado" class="dl-estado" role="status"></p>'+
      '<button type="button" id="dlCancelar" class="dl-cerrar">'+gyaT('Cancelar','Cancel')+'</button></div>';
    const estado=t=>{c.querySelector("#dlEstado").textContent=t;};
    const salirLobby=()=>{const l=ligaReal;ligaReal=null;cerrarCliente();cerrarCapa();if(onCancelar)onCancelar();if(l)l.volver();};
    c.querySelector("#dlCancelar").onclick=salirLobby;
    const crearSala=cod=>{
      soyHost=true;sala=cod;c.querySelector("#dlFijas")?.remove();c.querySelector("#dlElegir").hidden=true;c.querySelector("#dlCodigoZona").hidden=false;
      c.querySelector("#dlCodigo").textContent=sala;estado("Conectando…");
      c.querySelector("#dlWpp").disabled=true;c.querySelector("#dlCopiar").disabled=true;
      conectarSala(()=>{
        cliente.subscribe(temaIn());cliente.on("message",recibir);estado(gyaT("Sala lista. Esperando al otro jugador…","Room ready. Waiting for the other player…"));
        c.querySelector("#dlWpp").disabled=false;c.querySelector("#dlCopiar").disabled=false;
        cbRivalListo=r=>{estado("");cerrarCapa();if(!ligaReal)recordarSala(sala,r);if(onListo)onListo(true,r);};
      },()=>estado(gyaT("No se pudo conectar (","Couldn't connect (")+(window.gyaFalloConexion||gyaT("sin respuesta","no response"))+gyaT("). Probá con otra red (datos del celular).","). Try another network (mobile data).")),cl=>{cliente=cl;});
      const quien=(perfil&&perfil.nombre)||"Un amigo";
      const texto=gyaT("¡"+quien+" "+(frase||"te desafía a")+" "+nombreJuego+" en Girá y Adiviná! 👥 "+(entradaDirecta?"Tocá el link para entrar directamente a la sala: ":"Tocá el link y apretá UNIRME: ")+linkInvitacion()+" (código "+sala+")",quien+" "+(frase||"challenges you to")+" "+nombreJuego+" on Girá y Adiviná! 👥 "+(entradaDirecta?"Tap the link to go straight into the room: ":"Tap the link and press JOIN: ")+linkInvitacion()+" (code "+sala+")");
      c.querySelector("#dlWpp").onclick=()=>window.open("https://wa.me/?text="+encodeURIComponent(texto),"_blank");
      c.querySelector("#dlCopiar").onclick=async()=>{
        try{await navigator.clipboard.writeText(texto);}catch(e){}
        const b=c.querySelector("#dlCopiar");b.textContent=gyaT("¡Copiada!","Copied!");setTimeout(()=>b.textContent=gyaT("Copiar invitación","Copy invitation"),1500);
      };
    };
    c.querySelector("#dlCrear").onclick=()=>crearSala(codigoNuevo());
    c.querySelector("#dlUnirse").onclick=()=>{
      c.querySelector("#dlElegir").hidden=true;c.querySelector("#dlEntrarZona").hidden=false;c.querySelector("#dlInput").focus();
    };
    const entrar=()=>{
      if(uniendose)return;
      const cod=c.querySelector("#dlInput").value.trim().toUpperCase();
      if(!/^[A-HJ-NP-Z2-9]{4}$/.test(cod)){estado(gyaT("El código tiene 4 letras o números. Revisalo y probá otra vez.","The code has 4 letters or numbers. Check it and try again."));return;}
      uniendose=true;c.querySelector("#dlEntrar").disabled=true;
      if(idJuego==="palabra-colaborativa"&&window.SalaPalabra&&!yaDecidido){
        estado(gyaT("Buscando la sala ","Looking for room ")+cod+"…");c.querySelector("#dlFijas")?.remove();
        SalaPalabra.hostActivo(cod).then(hay=>{
          if(!capa)return;
          if(hay!==false){yaDecidido=true;uniendose=false;entrar();}
          else{uniendose=false;c.querySelector("#dlElegir").hidden=true;c.querySelector("#dlEntrarZona").hidden=true;crearSala(cod);estado(gyaT("Abriste la sala "+cod+" con tu partida actual. Esperando a tu compañero…","You opened room "+cod+" with your current game. Waiting for your partner…"));}
        });
        return;
      }
      yaDecidido=false;
      soyHost=false;sala=cod;estado("Conectando…");
      conectarSala(()=>{
        cliente.subscribe(temaIn());cliente.on("message",recibir);estado(gyaT("Buscando la sala ","Looking for room ")+sala+"…");
        cbRivalListo=r=>{estado("");cerrarCapa();if(!ligaReal)recordarSala(sala,r);if(onListo)onListo(false,r);};
        const hola=()=>mandar({tipo:"hola",idioma:idiomaLocalDuelo(),bilingue:1,lineaBanco:window.LINEA_TIEMPO_DATOS?.temas?.length>=11?2:1,lineaV:window.LINEA_TIEMPO_BANCO||0,nombre:(perfil&&perfil.nombre)||"Jugador",avatar:(perfil&&perfil.avatar)||null,frame:(typeof frameEquipado!=="undefined"?frameEquipado:null)});
        hola();holaTimer=setInterval(hola,2000);
      },()=>{
        uniendose=false;c.querySelector("#dlEntrar").disabled=false;c.querySelector("#dlEntrarZona").hidden=false;
        c.querySelector("#dlEntrar").textContent=gyaT("Reintentar conexión","Retry connection");
        estado(gyaT("No se pudo conectar (","Couldn't connect (")+(window.gyaFalloConexion||gyaT("sin respuesta","no response"))+gyaT("). Probá de nuevo o con otra red (datos del celular).","). Try again or use another network (mobile data)."));
      },cl=>{cliente=cl;});
    };
    c.querySelector("#dlEntrar").onclick=entrar;
    c.querySelectorAll("[data-sala-fija]").forEach(b=>b.onclick=()=>{c.querySelector("#dlInput").value=b.dataset.salaFija;c.querySelector("#dlElegir").hidden=true;entrar();});
    c.querySelectorAll("[data-sala-dl]").forEach(b=>b.onclick=()=>{
      const cod=b.dataset.salaDl,con=b.dataset.con||"tu compañero";
      if(b.dataset.rol==="host"){crearSala(cod);return;}
      c.querySelector("#dlFijas")?.remove();c.querySelector("#dlElegir").hidden=true;c.querySelector("#dlInput").value=cod;entrar();
      const av=c.querySelector("#dlAvisar");av.hidden=false;
      av.onclick=()=>{let base="";try{base=location.origin+location.pathname;}catch(e){}
        const texto=gyaT("¡"+(((perfil&&perfil.nombre)||"Tu amigo"))+" te espera en su sala de "+nombreJuego+" en Girá y Adiviná! 👥 Tocá el link para entrar: ",(((perfil&&perfil.nombre)||"Your friend"))+" is waiting for you in their "+nombreJuego+" room on Girá y Adiviná! 👥 Tap the link to join: ")+base+"?duelo="+juego+"&sala="+cod+"&anfitrion=1";
        window.open("https://wa.me/?text="+encodeURIComponent(texto),"_blank");};
      setTimeout(()=>{if(capa&&!activo&&cbRivalListo)estado(gyaT("Esperando a "+con+"… Avisale que entre a la sala.","Waiting for "+con+"… Tell them to enter the room."));},2500);
    });
    c.querySelector("#dlInput").onkeydown=e=>{if(e.key==="Enter")entrar();};
    if(ligaReal){c.querySelector("#dlFijas")?.remove();if(ligaReal.host){crearSala(ligaReal.code);c.querySelector("#dlCodigoZona").hidden=true;}else{c.querySelector("#dlElegir").hidden=true;c.querySelector("#dlInput").value=ligaReal.code;entrar();c.querySelector("#dlEntrarZona").hidden=true;}return;}
    if(invitacion&&invitacion.juego===idJuego){
      const inv=invitacion;invitacion=null;limpiarUrl();
      c.querySelector("#dlFijas")?.remove();
      if(inv.host){crearSala(inv.sala);return;}
      c.querySelector("#dlElegir").hidden=true;c.querySelector("#dlEntrarZona").hidden=false;
      c.querySelector("#dlInput").value=inv.sala;
      if(entradaDirecta){
        c.querySelector("#dlEntrarZona").hidden=true;c.querySelector("#dlInput").readOnly=true;
        entrar();
      }else estado(gyaT((inv.de?inv.de+" te invitó":"Te invitaron")+" a la sala "+inv.sala+". Tocá UNIRME.",(inv.de?inv.de+" invited you":"You were invited")+" to room "+inv.sala+". Tap JOIN."));
    }
  }
  /* --- Durante la partida: progreso propio/rival y badge flotante --- */
  function enviarRonda(datos){mandar({tipo:"ronda",datos});}
  function onRondaRecibida(cb){cbRonda=cb;if(rondaPendiente){const d=rondaPendiente;rondaPendiente=null;cb(d);}}
  function enviarProgreso(datos){mandar({tipo:"progreso",datos});}
  function onProgresoRival(cb){cbProgreso=cb;}
  let badgeEl=null,badgeColab=false;
  function mostrarBadge(){
    if(badgeEl)return badgeEl;
    badgeEl=document.createElement("div");badgeEl.className="dl-badge";
    badgeEl.innerHTML=avatarHtml(rival&&rival.avatar,rival&&rival.frame)+'<span><small>'+((rival&&rival.nombre)||"Rival")+'</small><b id="dlBadgeValor">0</b></span>';
    /* En las extensiones el globito va DENTRO de la barra de arriba (en lugar del título), así no tapa
       nada del juego ni la ✕. Fuera de las extensiones queda flotando como antes. */
    const cab=document.querySelector("#extShell:not([hidden]) .ext-header");
    if(cab){const x=cab.querySelector("#extCerrar");cab.insertBefore(badgeEl,x);badgeEl.classList.add("dl-badge-fila");cab.classList.add("dl-con-globito");}
    else document.body.appendChild(badgeEl);
    badgeColab=false;ponerRendirse();
    activo=true;return badgeEl;
  }
  function actualizarBadge(texto){if(badgeEl){badgeEl.querySelector("#dlBadgeValor").textContent=texto;badgeColab=/🤝/.test(String(texto));const r=document.getElementById("dlRendirse");if(r)r.hidden=badgeColab;}}
  /* 25/12/2026 (Gonzalo, quejas de Plato: «el rival se va y te deja esperando»): botón 🏳️ Rendirse en los duelos 1 vs 1
     (amigos y online). El que se rinde pierde; si el rival se va de la sala en plena partida, gana el que queda. */
  function ponerRendirse(){
    if(!document.getElementById("dlRendirseCss")){const st=document.createElement("style");st.id="dlRendirseCss";st.textContent=".dl-rendirse{flex:none;border:0;border-radius:999px;background:rgba(255,255,255,.14);color:#fff;font:800 12px/1 inherit;padding:6px 8px;margin-left:4px;font-size:15px;cursor:pointer;white-space:nowrap}.dl-rendirse:active{transform:scale(.95)}.dl-rend-acc{display:flex;gap:8px;margin-top:12px}.dl-rend-acc button{flex:1;padding:13px 8px;border-radius:14px;font:800 15px/1.1 inherit;border:0;cursor:pointer}#dlRendNo{background:#3DDC84;color:#062b16}#dlRendSi{background:rgba(255,255,255,.14);color:#fff}";document.head.appendChild(st);}
    const b=document.createElement("button");b.type="button";b.id="dlRendirse";b.className="dl-rendirse";b.textContent="🏳️";b.title=b.ariaLabel=gyaT("Rendirse","Give up");
    b.onclick=ev=>{ev.preventDefault();ev.stopPropagation();confirmarRendirse();};
    badgeEl.appendChild(b);
  }
  function confirmarRendirse(){
    if(!badgeEl||finalRival)return;const c=activaCapa();const nomR=String((rival&&rival.nombre)||gyaT("tu rival","your rival")).replace(/[<>&]/g,"");
    c.innerHTML='<div class="dl-tarjeta dl-resultado"><div class="dl-hero">🏳️</div><h3>'+gyaT("¿Te rendís?","Give up?")+'</h3><p class="dl-frase">'+gyaT("La partida la gana "+nomR+".",nomR+" wins the match.")+'</p><div class="dl-rend-acc"><button type="button" class="dl-salir" id="dlRendNo">'+gyaT("Seguir jugando","Keep playing")+'</button><button type="button" class="dl-principal" id="dlRendSi">'+gyaT("Sí, me rindo","Yes, I give up")+'</button></div></div>';
    c.querySelector("#dlRendNo").onclick=()=>cerrarCapa();
    c.querySelector("#dlRendSi").onclick=()=>{
      const liga=ligaReal||bot?.liga||null;mandar({tipo:"rendido"});
      if(liga&&!liga.reportando){liga.reportando=true;try{Promise.resolve(liga.resultado(0,1)).catch(()=>{});}catch(e){}}
      botParar();quitarBadge();cerrarCapa();
      try{if(typeof mostrarToast==="function")mostrarToast("🏳️",gyaT("Te rendiste. ¡La próxima la ganás!","You gave up. You'll win the next one!"));}catch(e){}
      const x=document.querySelector("#extShell:not([hidden]) #extCerrar");if(x)x.click();if(liga)setTimeout(()=>{try{liga.volver();}catch(e){}},300);
    };
  }
  /* 25/12/2026 (Gonzalo): si el rival se fue, en vez de la revancha «🎮 Buscar otro rival» (liga → vuelve a elegir rival; con amigos → Jugar online). */
  function buscarOtroRival(liga){
    mandar({tipo:"chau"});repintar=null;onListoJuego=null;setTimeout(cerrarCliente,150);cerrarCapa();activo=false;
    const x=document.querySelector("#extShell:not([hidden]) #extCerrar");if(x)x.click();
    setTimeout(()=>{try{if(liga)liga.volver();else document.getElementById("bOnline")?.click();}catch(e){}},350);
  }
  const btnOtroRival='<button type="button" id="dlOtroRival" class="dl-principal dl-revancha">🎮 '+gyaT("Buscar otro rival","Find another opponent")+'</button>';
  function rivalSeRindio(rindio){
    if(finalRival)return;finalRival={valor:-1,rendido:true};rivalSeFue=true;revancha.rival=false;
    if(repintar){repintar();return;}
    const liga=ligaReal||bot?.liga||null;
    if(liga&&!liga.reportando){liga.reportando=true;try{Promise.resolve(liga.resultado(1,0)).catch(()=>{});}catch(e){}}
    quitarBadge();const c=activaCapa();const nomR=String((rival&&rival.nombre)||gyaT("Tu rival","Your rival")).replace(/[<>&]/g,"");
    c.innerHTML='<div class="dl-tarjeta dl-resultado dl-res-gano"><div class="dl-hero dl-hero-gano">🏆</div><h3>'+gyaT("¡GANASTE!","YOU WON!")+'</h3><p class="dl-frase">'+(rindio?gyaT(nomR+" se rindió 🏳️",nomR+" gave up 🏳️"):gyaT(nomR+" salió de la partida",nomR+" left the match"))+'</p>'+btnOtroRival+'<button type="button" class="dl-salir" id="dlRendFin">'+(liga?gyaT("Volver a la liga","Back to the league"):gyaT("Salir","Leave"))+'</button></div>';
    try{window.GYAAds?.complete("duelo-extensiones",finalRival);}catch(e){}
    c.querySelector("#dlOtroRival").onclick=()=>buscarOtroRival(liga);
    c.querySelector("#dlRendFin").onclick=()=>{cerrarCapa();const x=document.querySelector("#extShell:not([hidden]) #extCerrar");if(x)x.click();if(liga)setTimeout(()=>{try{liga.volver();}catch(e){}},300);};
  }
  function quitarBadge(){if(badgeEl){badgeEl.remove();badgeEl=null;}document.querySelectorAll(".dl-con-globito").forEach(x=>x.classList.remove("dl-con-globito"));}
  /* --- Final: mandar mi resultado y mostrar la comparación --- */
  function enviarFinal(datos){mandar({tipo:"final",datos});}
  function mostrarResultado(miResultado,{etiqueta="aciertos",onVolver,extra}={}){
    const liga=ligaReal||bot?.liga||null;let ligaEstado="";
    quitarBadge();
    const c=activaCapa();
    const pintar=()=>{
      if(finalRival&&!rivalSeFue)window.GYAAds?.complete("duelo-extensiones",miResultado);
      const gano=finalRival?(finalRival.rendido?"vos":miResultado.valor>finalRival.valor?"vos":miResultado.valor<finalRival.valor?"rival":"empate"):null;
      if(liga&&finalRival&&!liga.reportando){liga.reportando=true;ligaEstado=liga.real?"Confirmando resultado con el rival…":gyaT("Guardando puntos de prueba…","Saving test points…");Promise.resolve(liga.resultado(miResultado.valor,finalRival.valor)).then(r=>{ligaEstado=liga.real?liga.texto(r):(r.delta>0?"+":"")+r.delta+gyaT(" puntos · Total "," points · Total ")+r.total;if(capa===c)pintar();}).catch(()=>{liga.reportando=false;ligaEstado=gyaT("No se guardó el resultado.","The result wasn't saved.");if(capa===c){const e=c.querySelector("[data-liga-estado]");if(e)e.textContent=ligaEstado;}});}
      /* Popup de ganador (07/12/2026, Gonzalo: "un popup lindo de ganador en todas las partidas"). */
      const nomR=String((rival&&rival.nombre)||gyaT("tu rival","your rival")).replace(/[<>&]/g,"");
      const hero=!finalRival?'<div class="dl-hero dl-hero-espera">⏳</div>':gano==="vos"?'<div class="dl-hero dl-hero-gano">🏆</div>':gano==="rival"?'<div class="dl-hero">🥈</div>':'<div class="dl-hero">🤝</div>';
      const titulo=!finalRival?gyaT("Esperando a ","Waiting for ")+nomR+"…":gano==="vos"?gyaT("¡GANASTE!","YOU WON!"):gano==="rival"?(gyaEn()?nomR+" won":"Ganó "+nomR):gyaT("¡Empataron!","It's a tie!");
      const frase=!finalRival?gyaT("Todavía está jugando","Still playing"):gano==="vos"?gyaT("¡Le ganaste a "+nomR+"! 🎉","You beat "+nomR+"! 🎉"):gano==="rival"?gyaT("¡Estuvo cerca! Pedí la revancha 🔥","So close! Ask for a rematch 🔥"):gyaT("Nadie se lleva la partida","Nobody takes the game");
      c.innerHTML='<div class="dl-tarjeta dl-resultado'+(gano==="vos"?" dl-res-gano":gano==="rival"?" dl-res-perdio":"")+'">'+hero+'<h3>'+titulo+'</h3><p class="dl-frase">'+frase+'</p>'+
        '<div class="dl-vs">'+
        '<div class="dl-vsjugador'+(gano==="vos"?" dl-gano":"")+'">'+avatarHtml(perfil&&perfil.avatar,typeof frameEquipado!=="undefined"?frameEquipado:null)+'<small>'+gyaT('Vos','You')+'</small><b>'+miResultado.valor+'</b></div>'+
        '<span class="dl-vsversus">VS</span>'+
        '<div class="dl-vsjugador'+(gano==="rival"?" dl-gano":"")+'">'+avatarHtml(rival&&rival.avatar,rival&&rival.frame)+'<small>'+((rival&&rival.nombre)||gyaT('Rival','Rival'))+'</small><b>'+(finalRival?(finalRival.rendido?"🏳️":finalRival.valor):"…")+'</b></div>'+
        '</div><p class="dl-sub">'+etiqueta+(finalRival?"":gyaT(" · todavía está jugando"," · still playing"))+'</p>'+
        (extra?'<div class="dl-extra">'+extra(finalRival)+'</div>':'')+
        (finalRival&&!rivalSeFue&&(!liga||(!ligaReal&&!liga.real&&typeof liga.revancha==="function"))?(revancha.rival&&!revancha.yo?'<p class="dl-revancha-aviso">🔥 '+((rival&&rival.nombre)||gyaT('Tu rival','Your rival'))+gyaT(' quiere la revancha',' wants a rematch')+'</p>':'')+
          (revancha.yo?'<p class="dl-revancha-aviso">⏳ '+gyaT('Esperando que ','Waiting for ')+((rival&&rival.nombre)||gyaT('tu rival','your rival'))+gyaT(' acepte la revancha…',' to accept the rematch…')+'</p>':'<button type="button" id="dlRevancha" class="dl-principal dl-revancha">🔄 '+(revancha.rival?gyaT("¡Dale, revancha!","Rematch!"):gyaT("Revancha","Rematch"))+'</button>'):'')+
        (rivalSeFue?'<p class="dl-revancha-aviso">'+((rival&&rival.nombre)||gyaT('Tu rival','Your rival'))+gyaT(' salió de la sala.',' left the room.')+'</p>'+btnOtroRival:'')+
        (finalRival?'<button type="button" id="dlCompartir" class="dl-wpp">📲 '+gyaT('Compartir por WhatsApp','Share on WhatsApp')+'</button>':'')+
        (liga?'<p class="dl-sub" data-liga-estado>'+ligaEstado+'</p>':"")+'<button type="button" id="dlVolver" class="dl-salir">'+(liga?gyaT("Volver a la liga","Back to the league"):gyaT("Salir","Leave"))+'</button></div>';
      if(finalRival&&!pintar.festejado){pintar.festejado=true;
        if(gano==="vos"){const cf=document.createElement("div");cf.className="dl-confeti";const col=["#FFC928","#FF4FA3","#3DDC84","#4FC3F7","#B388FF","#FF8A3D"];
          for(let k=0;k<46;k++){const i=document.createElement("i");i.style.left=Math.random()*100+"%";i.style.background=col[k%col.length];i.style.animationDelay=(Math.random()*1.2)+"s";i.style.animationDuration=(2.4+Math.random()*1.8)+"s";i.style.transform="rotate("+Math.round(Math.random()*360)+"deg)";cf.appendChild(i);}
          c.appendChild(cf);setTimeout(()=>cf.remove(),6000);
          try{if(typeof bip==="function"){bip(659,.12);setTimeout(()=>bip(784,.12),130);setTimeout(()=>bip(1047,.3),260);}}catch(e){}}
        else if(gano==="rival"){try{if(typeof bip==="function"){bip(392,.18);setTimeout(()=>bip(330,.3),180);}}catch(e){}}}
      const rev=c.querySelector("#dlRevancha");
      if(rev)rev.onclick=async()=>{if(rev.disabled)return;
        /* 25/12/2026 (Gonzalo): revancha también en «Jugar online»: pide una partida nueva a la liga y el rival acepta. */
        if(liga&&typeof liga.revancha==="function"){rev.disabled=true;try{await liga.revancha();liga.reportando=false;}catch(e){rev.disabled=false;try{mostrarToast("📶",gyaT("No se pudo empezar la revancha. Probá de nuevo.","Couldn't start the rematch. Try again."));}catch(_){}return;}}
        revancha.yo=true;mandar({tipo:"revancha"});pintar();chequearRevancha();};
      const otro=c.querySelector("#dlOtroRival");if(otro)otro.onclick=()=>buscarOtroRival(liga);
      const comp=c.querySelector("#dlCompartir");
      if(comp)comp.onclick=()=>{
        let base="";try{base=location.origin+location.pathname;}catch(e){}
        const rn=(rival&&rival.nombre)||gyaT("mi rival","my rival");
        const frase=gyaEn()?(gano==="vos"?"I beat "+rn:gano==="rival"?rn+" beat me":"I tied with "+rn):(gano==="vos"?"¡Le gané a "+rn:gano==="rival"?"¡"+rn+" me ganó":"¡Empaté con "+rn);
        const texto=gyaEn()?frase+" at "+nombreActual+"! Me "+miResultado.valor+" · "+rn+" "+(finalRival.rendido?"🏳️":finalRival.valor)+" ("+etiqueta+"). Dare to try? Play free on Girá y Adiviná: "+base:frase+" en "+nombreActual+"! Yo "+miResultado.valor+" · "+rn+" "+(finalRival.rendido?"🏳️":finalRival.valor)+" ("+etiqueta+"). ¿Te animás? Jugá gratis en Girá y Adiviná: "+base;
        try{window.open("https://wa.me/?text="+encodeURIComponent(texto),"_blank");}catch(e){}
      };
      c.querySelector("#dlVolver").onclick=()=>{mandar({tipo:"chau"});repintar=null;onListoJuego=null;setTimeout(cerrarCliente,150);cerrarCapa();activo=false;if(onVolver)onVolver();if(liga)liga.volver();};
    };
    repintar=pintar;
    pintar();
    if(!finalRival)cbFinal=()=>pintar();
  }
  /* --- Chat de los juegos en equipo (6/11/2026, Gonzalo: "así no hay discusiones o pueden hablar") ---
     Va por el mismo canal ("progreso" con tipo dl-chat), cada mensaje se reenvía hasta que el otro confirma,
     y la conversación queda guardada por sala. Propuestas: un mensaje con prop muestra al otro una tarjeta
     "Juan propone CARTA · ✅ / ❌" y la respuesta llega al juego por onVoto. */
  let chat=null;
  const FRASES_CHAT=()=>gyaEn()?["Go for it! 👍","Not that one 😅","Wait ⏳","Nice one! 🙌","Shall we try another? 🤔","I'm off, see you later 👋"]:["¡Dale! 👍","Esa no 😅","Esperá ⏳","¡Bien ahí! 🙌","¿Probamos otra? 🤔","Me voy, seguimos después 👋"];
  const escChat=t=>String(t).replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
  const miNombreChat=()=>String((perfil&&perfil.nombre)||"Yo").slice(0,20);
  const claveChat=()=>"gya_chat_"+juego+"_"+sala;
  function activarChat(){
    if(!juego||!sala)return;
    if(!chat){let msgs=[];try{msgs=JSON.parse(localStorage.getItem(claveChat())||"[]");if(!Array.isArray(msgs))msgs=[];}catch(e){msgs=[];}
      chat={msgs:msgs.slice(-40),pend:new Map(),vistos:new Set(msgs.map(x=>x.id)),votadas:new Set(msgs.filter(x=>x.voto).map(x=>x.voto.id)),sinLeer:0,cbVoto:null};
      chat.timer=setInterval(()=>{chat&&chat.pend.forEach((v,id)=>{if(++v.n>15)chat.pend.delete(id);else mandar({tipo:"progreso",datos:v.m});});},2000);}
    const b=mostrarBadge();
    if(!b.querySelector(".dl-chat-btn")){const x=document.createElement("button");x.type="button";x.className="dl-chat-btn";x.setAttribute("aria-label",gyaT("Abrir el chat","Open chat"));x.innerHTML='💬<i hidden></i>';b.prepend(x);b.classList.add("dl-con-chat");b.onclick=abrirChat;}
    pintarSinLeer();
  }
  function guardarChat(){try{localStorage.setItem(claveChat(),JSON.stringify(chat.msgs.slice(-40)));}catch(e){}}
  function pintarSinLeer(){const i=badgeEl&&badgeEl.querySelector(".dl-chat-btn i");if(!i||!chat)return;i.hidden=!chat.sinLeer;i.textContent=chat.sinLeer>9?"9+":String(chat.sinLeer);}
  function enviarChat(texto,extra){
    if(!chat)return;texto=String(texto||"").trim().slice(0,200);if(!texto&&!extra)return;
    const m={tipo:"dl-chat",id:Math.random().toString(36).slice(2,10),de:miNombreChat(),t:texto,ts:Date.now(),...(extra||{})};
    chat.vistos.add(m.id);chat.msgs.push({...m,yo:true});chat.msgs=chat.msgs.slice(-40);guardarChat();
    chat.pend.set(m.id,{m,n:0});mandar({tipo:"progreso",datos:m});pintarChat();
  }
  function recibirChat(d){
    if(!chat||!d)return;
    if(d.tipo==="dl-chat-ok"){chat.pend.delete(d.id);return;}
    if(typeof d.id!=="string")return;
    mandar({tipo:"progreso",datos:{tipo:"dl-chat-ok",id:d.id}});
    if(chat.vistos.has(d.id))return;chat.vistos.add(d.id);
    const m={id:d.id,de:String(d.de||gyaT("Compañero","Partner")).slice(0,20),t:String(d.t||"").slice(0,200),ts:Number(d.ts)||Date.now()};
    if(d.prop&&typeof d.prop.palabra==="string")m.prop={palabra:d.prop.palabra.slice(0,12),id:d.id};
    if(d.voto&&typeof d.voto.palabra==="string")m.voto={palabra:d.voto.palabra.slice(0,12),si:!!d.voto.si,id:String(d.voto.id||"")};
    chat.msgs.push(m);chat.msgs=chat.msgs.slice(-40);guardarChat();
    if(m.voto&&chat.cbVoto)try{chat.cbVoto(m.voto.palabra,m.voto.si,m.de);}catch(e){}
    if(m.prop)mostrarPropuesta(m);
    if(document.querySelector(".dl-chat"))pintarChat();
    else if(!m.prop){chat.sinLeer++;pintarSinLeer();vistaPrevia(m);}
  }
  function vistaPrevia(m){
    document.querySelector(".dl-chat-previa")?.remove();
    const v=document.createElement("button");v.type="button";v.className="dl-chat-previa";
    v.innerHTML='<b>'+escChat(m.de)+':</b> '+escChat(m.voto?(m.voto.si?"✅ ":"❌ ")+m.t:m.t);v.onclick=()=>{v.remove();abrirChat();};
    document.body.appendChild(v);setTimeout(()=>v.remove(),4000);
  }
  function votar(m,si){
    if(!chat||chat.votadas.has(m.prop.id))return;chat.votadas.add(m.prop.id);
    document.querySelector(".dl-propuesta")?.remove();
    enviarChat(si?gyaT("✅ ¡Dale con "+m.prop.palabra+"!","✅ Let's go with "+m.prop.palabra+"!"):gyaT("❌ "+m.prop.palabra+" no, probemos otra","❌ Not "+m.prop.palabra+", let's try another"),{voto:{palabra:m.prop.palabra,si,id:m.prop.id}});
  }
  function mostrarPropuesta(m){
    document.querySelector(".dl-propuesta")?.remove();
    const c=document.createElement("div");c.className="dl-propuesta";c.setAttribute("role","alertdialog");
    c.innerHTML='<p>💡 <b>'+escChat(m.de)+'</b> '+gyaT('propone','suggests')+'</p><div class="dl-prop-palabra">'+escChat(m.prop.palabra)+'</div><p class="dl-prop-preg">'+gyaT("¿Le damos?","Shall we?")+'</p><div class="dl-fila"><button type="button" class="dl-principal" data-v="1">✅ '+gyaT("Sí","Yes")+'</button><button type="button" data-v="0">❌ No</button></div><button type="button" class="dl-prop-chat">💬 '+gyaT('Hablarlo en el chat','Talk it over in the chat')+'</button>';
    c.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>votar(m,b.dataset.v==="1"));
    c.querySelector(".dl-prop-chat").onclick=()=>{c.remove();abrirChat();};
    document.body.appendChild(c);
  }
  function proponer(palabra){enviarChat(gyaT("💡 Propongo ","💡 I suggest ")+palabra,{prop:{palabra:String(palabra).slice(0,12)}});}
  function abrirChat(){
    if(!chat)return;document.querySelector(".dl-chat-previa")?.remove();
    let p=document.querySelector(".dl-chat");
    if(!p){p=document.createElement("div");p.className="dl-chat";p.setAttribute("role","dialog");p.setAttribute("aria-label","Chat");
      p.innerHTML='<div class="dl-chat-cab"><b>💬 '+gyaT('Chat con ','Chat with ')+escChat((rival&&rival.nombre)||gyaT('tu compañero','your partner'))+'</b><button type="button" class="dl-chat-x" aria-label="Cerrar el chat">✕</button></div><div class="dl-chat-lista"></div>'+
        '<div class="dl-chat-frases">'+FRASES_CHAT().map(f=>'<button type="button">'+escChat(f)+'</button>').join("")+'</div>'+
        '<form class="dl-chat-form"><input type="text" maxlength="200" placeholder="'+gyaT('Escribí un mensaje…','Type a message…')+'" aria-label="'+gyaT('Mensaje','Message')+'" autocomplete="off"><button type="submit" class="dl-principal">'+gyaT('Enviar','Send')+'</button></form>';
      document.body.appendChild(p);
      p.querySelector(".dl-chat-x").onclick=()=>p.remove();
      p.querySelectorAll(".dl-chat-frases button").forEach(b=>b.onclick=()=>enviarChat(b.textContent));
      const inp=p.querySelector("input");inp.addEventListener("keydown",e=>e.stopPropagation());
      p.querySelector("form").onsubmit=e=>{e.preventDefault();enviarChat(inp.value);inp.value="";};
    }
    chat.sinLeer=0;pintarSinLeer();pintarChat();
  }
  function pintarChat(){
    const p=document.querySelector(".dl-chat");if(!p||!chat)return;
    const l=p.querySelector(".dl-chat-lista");
    l.innerHTML=chat.msgs.length?chat.msgs.map(m=>'<div class="dl-msg'+(m.yo?" yo":"")+'">'+(m.yo?"":'<small>'+escChat(m.de)+'</small>')+'<span>'+escChat(m.t)+'</span>'+
      (m.prop&&!m.yo&&!chat.votadas.has(m.prop.id)?'<div class="dl-fila"><button type="button" class="dl-principal" data-si="'+escChat(m.id)+'">✅ '+gyaT("Sí","Yes")+'</button><button type="button" data-no="'+escChat(m.id)+'">❌ No</button></div>':'')+'</div>').join(""):'<p class="dl-chat-vacio">'+gyaT('Todavía no hay mensajes. ¡Saludá! 👋','No messages yet. Say hi! 👋')+'</p>';
    l.querySelectorAll("[data-si],[data-no]").forEach(b=>b.onclick=()=>{const id=b.dataset.si||b.dataset.no,m=chat.msgs.find(x=>x.id===id);if(m)votar(m,!!b.dataset.si);pintarChat();});
    l.scrollTop=l.scrollHeight;
  }
  function cerrarChat(){if(chat){clearInterval(chat.timer);chat=null;}document.querySelectorAll(".dl-chat,.dl-propuesta,.dl-chat-previa").forEach(x=>x.remove());}
  function estaActivo(){return activo;}
  function soyAnfitrion(){return soyHost;}
  function salaActual(){return sala;}
  function leerPartida(){try{return JSON.parse(localStorage.getItem(claveEstado(juego,sala))||"null");}catch(e){return null;}}
  function guardarPartida(d){if(!juego||!sala)return;try{if(d==null)localStorage.removeItem(claveEstado(juego,sala));else localStorage.setItem(claveEstado(juego,sala),JSON.stringify(d));}catch(e){}}
  function rivalActual(){return rival;}
  function salir(){ligaReal=null;ligaPendiente=null;cerrarChat();cbChau=null;if(cliente&&cliente.connected)mandar({tipo:"chau"});repintar=null;onListoJuego=null;rondaPendiente=null;cerrarCliente();cerrarCapa();quitarBadge();activo=false;rival=null;finalRival=null;cbRivalListo=null;cbRonda=null;cbProgreso=null;cbFinal=null;}
  /* Invitación desde «Mis amigos» (09/11): abre el juego y entra directo a la sala elegida, como anfitrión o invitado. */
  function invitarCon(j,cod,host,de){if(!DUELO_EXT[j]||!/^[A-HJ-NP-Z2-9]{4}$/.test(cod))return false;invitacion={juego:j,sala:cod,de:String(de||"").slice(0,14),host:!!host};abrirInvitacion();return true;}
  return{carreraBot,esLigaReal:()=>!!ligaReal,ligaPartidaId:()=>ligaReal?.id||null,prepararLigaReal:liga=>{ligaPendiente=liga;botLigaPendiente=null;botSeleccionPendiente=null;botPedido=0;},prepararBotLiga:liga=>{botLigaPendiente=liga;botSeleccionPendiente=null;botPedido=Date.now();},prepararBot:(rival,game)=>{botLigaPendiente=null;botSeleccionPendiente=rival&&game?{rival,game}:null;botPedido=Date.now();},contraBot:()=>!!bot,BOT_JUEGOS,invitarCon,abrirInvitacion,hayInvitacion:()=>!!invitacion,invitacionPara:j=>!!(invitacion&&invitacion.juego===j),onRivalSeFue:cb=>{cbChau=cb;},mostrarLobby,enviarRonda,onRondaRecibida,enviarProgreso,onProgresoRival,rivalConectado,soyAnfitrion,salaActual,activarChat,enviarChat,proponer,onVoto:cb=>{if(chat)chat.cbVoto=cb;},abrirChat,leerPartida,guardarPartida,mostrarBadge,actualizarBadge,enviarFinal,mostrarResultado,estaActivo,rivalActual,salir};
})();
window.Duelo=Duelo;
/* 12/12/2026: barra fija abajo del juego para invitar a un amigo (equipo o duelo) mientras jugás solo. */
window.GyaBarraInvitar=function(cont,o){
  const T=(a,b)=>typeof gyaT==="function"?gyaT(a,b):a;
  const bar=document.createElement("div");bar.className="gya-invitar-barra";
  bar.style.cssText="display:flex;flex-direction:column;gap:7px;width:100%;max-width:520px;margin:12px auto 8px;padding:0 4px;box-sizing:border-box";
  const est="width:100%;padding:10px 8px;min-height:40px;background:#FFFFFF10;border:1px solid #FFFFFF2A;border-radius:12px;color:#EDE3F7;font:700 .82rem 'Outfit',sans-serif;cursor:pointer";
  const b1=document.createElement("button");b1.type="button";b1.style.cssText=est;b1.textContent=T("🤝 Pedile ayuda a un amigo y jueguen juntos","🤝 Ask a friend for help and play together");b1.onclick=()=>o.equipo();
  const b2=document.createElement("button");b2.type="button";b2.style.cssText=est;b2.textContent=T("⚔️ Jugá contra un amigo","⚔️ Play against a friend");b2.onclick=()=>o.duelo();
  bar.append(b1,b2);
  const tick=()=>{if(!o.vivo()||!cont.isConnected){bar.remove();clearInterval(iv);return;}if(bar.parentNode!==cont)cont.appendChild(bar);bar.hidden=!!o.oculto();bar.style.display=bar.hidden?"none":"flex";};
  const iv=setInterval(tick,700);tick();
};
