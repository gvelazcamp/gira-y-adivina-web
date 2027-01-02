/* Juegos en la tele (SALA_TV_PLAN.md, Gonzalo 26/10/2026).
   La tele (index.html?tele=1) muestra el juego en grande y es la que manda;
   los celulares (index.html?telecel=CÓDIGO) solo responden. Conexión: la de
   los duelos (MultiBroker: 4 servidores MQTT + Supabase), tema gya/tele/<código>.
   Es aparte de la Sala TV de la Ruleta (sala-tv.js, ?tvhost=1): no la toca.
   Juegos: Tutti Frutti (todos responden), Rosco (juega uno, los demás miran),
   Ahorcado (el celular es el teclado), 100 Rioplatenses (juega el grupo). Las palabras salen
   de los mismos bancos y la misma memoria que en el celular: no se repiten. */
(()=>{
  "use strict";
  const P=new URLSearchParams(location.search);
  /* 07/12/2026: Truco desde «Jugar online» (?trucoSolo=1&rival=<nombre>): la compu juega con ese nombre. */
  const RIVAL_TR=(P.get("rival")||"").replace(/[^\p{L}\p{N}._ ]/gu,"").slice(0,14);
  const esTele=P.get("tele")==="1";
  let codCel=(P.get("telecel")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6);
  let esCel=!!codCel&&!esTele;
  const CHARS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const yo=(()=>{try{const llave=P.get("teleespejo")==="1"?"gya_tele_pid_espejo":"gya_tele_pid";let id=sessionStorage.getItem(llave);if(!id){id="t"+Math.random().toString(36).slice(2,10);sessionStorage.setItem(llave,id);}return id;}catch(e){return"t"+Math.random().toString(36).slice(2,10);}})();
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const limpio=(s,max)=>String(s||"").replace(/[<>&"'\u0000-\u001F]/g,"").trim().slice(0,max);
  const mezclar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const sinTilde=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase();
  const sonar=(f,d,t,g)=>{try{if(typeof bip==="function")bip(f,d,t,g);}catch(e){}};
  const sfx=id=>{try{if(typeof sonarSFX==="function")sonarSFX(id);}catch(e){}};
  /* Sonidos iguales en todos los juegos de la tele (30/10/2026): acierto, error, cuenta regresiva,
     arranque, tiempo que se acaba y turno/palabra/ronda nueva. */
  /* 24/12/2026 (Gonzalo: «Silabario no tiene sonido de acierto»): el sonido corto de acierto de los videos. */
  /* 24/12/2026 (Gonzalo): Quién soy y Mímica con dos botones grandes bajo la palabra (✔ Acertó verde / ⏭ Pasó rojo),
     elegibles con el control (←/→ + OK). El que se apretó (desde la tele o el celular) se ilumina un momento con un cartel. */
  function botonesOkPaso(foco,ult){const reciente=ult&&Date.now()-ult.t<900;
    return `<div class="tl-op">${[["ok","✔ "+LRM("Acertó","Got it","Угадал")],["paso","⏭ "+LRM("Pasó","Skip","Пропуск")]].map(([k,txt],i)=>`<button class="tl-op-b tl-op-${k}${foco===i?" tl-op-foco":""}${reciente&&(ult.ok?"ok":"paso")===k?" tl-op-apretado":""}" data-op="${k}">${txt}</button>`).join("")}</div>${reciente?`<div class="tl-op-cartel tl-op-c${ult.ok?"ok":"paso"}">${ult.ok?"✔ ¡"+LRM("ACERTÓ","GOT IT","УГАДАЛ")+"!":"⏭ "+LRM("PASÓ","SKIPPED","ПРОПУСК")}</div>`:""}`;}
  function aciertoCorto(){try{const a=new Audio("assets/audio/acierto-corto.mp3");a.volume=.9;a.play().catch(()=>SND.ok());}catch(_){SND.ok();}}
  const SND={
    ok(){sonar(720,.12,"triangle",.08);setTimeout(()=>sonar(980,.2,"sine",.08),110);},
    mal(){sonar(170,.3,"sawtooth",.05);},
    tic(){sonar(520,.06,"sine",.04);},
    arranca(){sonar(880,.18,"triangle",.07);},
    tiempo(){sonar(330,.18,"square",.05);setTimeout(()=>sonar(220,.5,"square",.05),190);},
    turno(){sonar(660,.1,"sine",.05);setTimeout(()=>sonar(880,.16,"triangle",.06),100);},
    /* Explosión (carta bomba de Memoria): ruido que se apaga + golpe grave. */
    boom(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const ac=SND._ac||(SND._ac=new C());if(ac.state==="suspended")ac.resume();
      const n=ac.sampleRate*1.2,buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.5);
      const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=buf;f.type="lowpass";f.frequency.value=900;g.gain.value=.5;src.connect(f);f.connect(g);g.connect(ac.destination);src.start();
      const o=ac.createOscillator(),og=ac.createGain();o.frequency.setValueAtTime(110,ac.currentTime);o.frequency.exponentialRampToValueAtTime(35,ac.currentTime+.6);og.gain.setValueAtTime(.45,ac.currentTime);og.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.7);o.connect(og);og.connect(ac.destination);o.start();o.stop(ac.currentTime+.75);}catch(e){}}
  };
  /* Últimos 5 segundos del reloj: un tic por segundo. */
  /* 24/12/2026 (Gonzalo: «con las flechas y doy OK en la letra, simple»): jugar con el control de la tele sin celular.
     navCtl mueve el recuadro al elemento más cercano en esa dirección; marcarCtl lo pinta; ayudaCtl es el texto chico de abajo. */
  function navCtl(els,i,dir){if(!els.length)return -1;if(i<0||i>=els.length)return 0;const r=els[i].getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;let best=-1,bs=1e9;
    els.forEach((e,k)=>{if(k===i)return;const q=e.getBoundingClientRect(),dx=q.left+q.width/2-x,dy=q.top+q.height/2-y,pri=dir==="down"?dy:dir==="up"?-dy:dir==="right"?dx:-dx,sec=dir==="down"||dir==="up"?Math.abs(dx):Math.abs(dy);if(pri>2&&pri+sec*2<bs){bs=pri+sec*2;best=k;}});return best<0?i:best;}
  function marcarCtl(raiz,sel,i){const els=[...raiz.querySelectorAll(sel)];els.forEach((e,k)=>e.classList.toggle("tl-ctl-foco",k===i));return els;}
  const ayudaCtl=t=>`<div class="tl-ctl-ayuda">🎮 ${t}</div>`;
  const ayudaOkPaso=()=>ayudaCtl(LRM("OK ✔ Acertó · ▶ Pasó","OK ✔ Got it · ▶ Pass","OK ✔ Угадал · ▶ Пас"));
  const ticFinal=(antes,ahora)=>{const a=Math.ceil(antes/1000),b=Math.ceil(ahora/1000);if(b!==a&&b>0&&b<=5)SND.tic();};
  /* Cierre con podio para todos los juegos (30/10/2026), como el del Rosco: estudio, Giro festejando, ganador,
     podio (1.º al medio), papelitos, aplausos y la voz de Giro. Se cierra solo a los 10 s, tocando o con OK. */
  let podio=null;
  function cerrarPodio(){if(!podio)return;const p=podio;podio=null;clearTimeout(p.t);document.removeEventListener("keydown",p.k,true);p.el.classList.add("tl-podio-sale");setTimeout(()=>p.el.remove(),500);}
  function podioTele(o){
    cerrarPodio();const GB="presentacion-y-locucion-extensiones/Giro/";
    const filas=(o.filas||[]).slice(0,8),top=filas.slice(0,3),orden=[top[1],top[0],top[2]];
    const el=document.createElement("div");el.className="tl-podio";el.setAttribute("role","dialog");el.setAttribute("aria-label",o.titulo||"Resultado");
    const cols=["#F5B301","#E5197C","#37D6C0","#7B3FE4","#2F9BFF","#FF7A1A","#fff"];let conf="";
    for(let i=0;i<110;i++)conf+=`<i style="left:${Math.random()*100}%;background:${cols[i%cols.length]};animation-delay:${(Math.random()*2.6).toFixed(2)}s;animation-duration:${(2.8+Math.random()*2.4).toFixed(2)}s;--g:${Math.round(Math.random()*720-360)}deg"></i>`;
    el.innerHTML=`<img class="tl-podio-fondo" src="${GB}estudios/Giro_estudio_principal_16x9.webp" alt="">
      <img class="tl-podio-giro" src="${GB}Giro_festejando_cuerpo.webp" alt="">
      <div class="tl-podio-caja"><p class="tl-podio-juego">${esc(o.juego||"")}</p><h1>${esc(o.titulo||"")}</h1>${o.sub?`<p class="tl-podio-sub">${esc(o.sub)}</p>`:""}
        ${o.equipo?`<div class="tl-podio-equipo">${filas[0]&&filas[0].av&&fotoFestejo(filas[0].av)?`<span>${esc(filas[0].n)}</span><img class="tl-podio-av" src="${fotoFestejo(filas[0].av)}" alt="" onerror="this.remove()"><div class="tl-podio-base"></div><b>${esc(filas[0].pts)}</b>`:`<b>${esc(filas[0]?filas[0].pts:"")}</b><span>${esc(filas[0]?filas[0].n:"")}</span>`}</div>`:
        `<div class="tl-podio-gradas">${orden.map((f,k)=>f?`<div class="tl-podio-col tl-podio-p${k===1?1:k===0?2:3}"><span class="tl-podio-nom">${k===1?"👑 ":""}${esc(f.n)}</span><span class="tl-podio-pts">${esc(f.pts)}</span>${f.av&&fotoFestejo(f.av)?`<img class="tl-podio-av" src="${fotoFestejo(f.av)}" alt="" onerror="this.remove()">`:""}<div class="tl-podio-escalon">${k===1?1:k===0?2:3}</div></div>`:"<div></div>").join("")}</div>
        ${filas.length>3?`<p class="tl-podio-resto">${filas.slice(3).map((f,i)=>`${i+4}. ${esc(f.n)} · ${esc(f.pts)}`).join(" &nbsp; ")}</p>`:""}`}</div>
      <div class="tl-podio-conf">${conf}</div>`;
    document.body.appendChild(el);
    sfx("aplausos");setTimeout(()=>sfx("festejo"),400);
    try{const a=new Audio(GB+"voz/reacciones/giro-acierto-"+(1+Math.floor(Math.random()*4))+".mp3");setTimeout(()=>a.play().catch(()=>{}),900);}catch(e){}
    const k=e=>{if(e.key==="Enter"||e.key==="Escape"||e.key===" "){e.preventDefault();e.stopPropagation();cerrarPodio();}};
    el.addEventListener("click",cerrarPodio);document.addEventListener("keydown",k,true);
    podio={el,k,t:setTimeout(cerrarPodio,10000)};
  }
  const nombreDe=(T,pid)=>{const j=T.jug.find(x=>x.pid===pid);return j?j.n:"Jugador";};
  /* Cada uno juega con su avatar (30/10/2026): atril (assets/atril/<avatar>.webp, los 35 gratis + el de Gonzalo)
     y festejo (assets/festejos, mapa RTV_AVATAR_FESTEJO de index.html). Si no hay, queda el personaje genérico. */
  const ATRIL_AV=new Set([...Array.from({length:22},(_,i)=>"avatar-"+String(i+1).padStart(2,"0")),"avatar-33",...Array.from({length:13},(_,i)=>"avatar-"+(42+i))]);
  const avDe=(T,pid)=>{const j=T.jug.find(x=>x.pid===pid);return j&&j.av||"";};
  const fotoAtril=av=>ATRIL_AV.has(av)?"assets/atril/"+av+".webp":"";
  const fotoFestejo=av=>{try{if(typeof RTV_AVATAR_FESTEJO!=="undefined"&&RTV_AVATAR_FESTEJO[av])return "assets/festejos/"+RTV_AVATAR_FESTEJO[av]+".webp";}catch(e){}return fotoAtril(av);};
  const JUEGOS=[
    {id:"rosco",nombre:"El Rosco",icono:"assets/rosco/logo.webp",desc:"Juega uno, los demás miran",ok:true},
    {id:"silabario",nombre:"Silabario",icono:"logo-silabario-rioplatense.svg",desc:"Armá la palabra con las sílabas",ok:true},
    {id:"frases",nombre:"Frases en Giro",icono:"logo-frases-en-giro.svg",desc:"Ordená la frase antes que nadie",ok:true},
    {id:"ahorcado",nombre:"Ahorcado",icono:"assets/ahorcado/logo.webp",desc:"El celular es el teclado",ok:true},
    {id:"cien",nombre:"100 Rioplatenses",icono:"assets/cien/logo.webp",desc:"Un celular, juega el grupo",ok:true},
    {id:"ruleta",nombre:"La Ruleta",icono:"assets/logo.webp",desc:"Cada uno con su celular",ok:true},
    {id:"tutti",nombre:"Tutti Frutti",icono:"assets/tutti/logo.webp",desc:"Todos juegan desde su celular",ok:true},
    {id:"sopa",nombre:"Sopa Fugaz",icono:"logo-sopa-fugaz.svg",desc:"Encontrá las palabras antes que los demás",ok:true},
    {id:"puzzle",nombre:"Puzzle",icono:"assets/puzzle-arte/icono.webp",desc:"Armalo en tu celular y se ve en la tele",ok:true},
    /* El Puzzle no andaba bien en la tele (31/10/2026): se cambió por Sopa Fugaz. Su código (juegoPuzzle) queda por si vuelve. */
    {id:"palabra",nombre:"Palabra Secreta",icono:"logo-palabra-secreta.svg",desc:"Por niveles, como en el celular: adivinen entre todos",ok:true},
    {id:"memoria",nombre:"Memoria del Guardián",icono:"assets/memoria-guardian/logo.webp",desc:"De a 1 por niveles o en 2 equipos: encontrá lo que pide el guardián",ok:true},
    {id:"rueda",nombre:"Rueda de Letras",icono:"logo-rueda-de-letras.svg",desc:"Por niveles, como en el celular: armá palabras",ok:true},
    {id:"impostor-trivia",nombre:"Impostor Trivia",icono:"logo-impostor.svg",desc:"Encontrá al intruso con el celular o el control remoto",ok:true},
    {id:"duelo",nombre:"Duelo de Conocimiento",icono:"logo-duelo-conocimiento.webp",desc:"Respondé hablando al celular",ok:true},
    {id:"quien",nombre:"¿Quién soy?",icono:"assets/quien-soy/icono.webp",desc:"La tele muestra quién sos: adiviná de espaldas",ok:true},
    {id:"mimica",nombre:"Mímica",icono:"assets/mimica/icono.webp",desc:"Uno de espaldas adivina, los demás actúan",ok:true},
    {id:"numero",nombre:"¿Qué número soy?",icono:"assets/que-numero-soy/icono.webp",desc:"La tele muestra el número: adiviná de espaldas",ok:true},
    {id:"tiro",nombre:"Tiro al blanco",icono:"assets/tiro-tv/logo.svg",desc:"Apuntá con tu celular, cargá y dispará",ok:true},
    {id:"sapo",nombre:"El Sapo",icono:"assets/sapo-tv/logo.svg",desc:"Embocá la ficha en la boca del sapo",ok:true},
    {id:"penales",nombre:"Penales",icono:"assets/penales-tv/logo.svg",desc:"Elegí dónde patear y dónde atajar",ok:true},
    {id:"reloj",nombre:"Reloj Mental",icono:"assets/reloj-tv/logo.svg",desc:"Pará el cronómetro a ciegas justo en la meta",ok:true},
    {id:"barril",nombre:"Atrapá el Barril",icono:"assets/barril-tv/logo.svg",desc:"Agarralo antes de que toque el piso",ok:true},
    {id:"huevo",nombre:"¡Agarrame un huevo!",icono:"logo-agarrame-un-huevo-v2.png",desc:"Explorá la granja 3D con tu celular como mando",ok:true},
    {id:"pool",nombre:"Pool Bar",icono:"logo-pool.svg",desc:"Jugá con el celular o con el control de la tele",ok:true},
    {id:"truco",nombre:"Truco Uruguayo",icono:"assets/truco-tv/cartas/espada1.webp",desc:"Muestra, flor, envido y truco: 1 contra 1 o parejas",ok:true}
  ];

  /* ---------- Conexión ---------- */
  let red=null,seq=0;
  function conectar(cod,alListo,alFallar,alMensaje){
    const tema="gya/tele/"+cod;
    /* ?telered=local: entre pestañas del mismo navegador (pruebas). */
    if(P.get("telered")==="local"&&"BroadcastChannel" in window){
      const bc=new BroadcastChannel(tema);bc.onmessage=e=>{const m=e.data;if(m&&m.pid!==yo)alMensaje(m);};
      red={mandar:m=>{m.pid=yo;m.s=++seq;bc.postMessage(m);},cerrar:()=>bc.close()};setTimeout(alListo,30);return;
    }
    let cli=null;
    red={mandar:m=>{m.pid=yo;m.s=++seq;try{if(cli)cli.publish(tema,JSON.stringify(m));}catch(e){}},cerrar:()=>{try{if(cli)cli.end(true);}catch(e){}}};
    if(typeof MultiBroker==="undefined"){alFallar&&alFallar();return;}
    MultiBroker.conectar(()=>{
      cli.subscribe(tema);
      cli.on("message",(t,pl)=>{if(t!==tema)return;let m;try{m=JSON.parse(String(pl));}catch(e){return;}if(!m||typeof m!=="object"||m.pid===yo)return;alMensaje(m);});
      alListo();
    },alFallar,c=>{cli=c;});
  }
  /* En la tele y en el celular de la tele no salen los carteles del juego normal. */
  function silenciarApp(){
    try{if(typeof detenerMusica==="function")detenerMusica();}catch(e){}
    try{if(typeof cortarSFX==="function")cortarSFX();}catch(e){}
    ["tutChequearBienvenida","ptChequearAutoPopup","mostrarPromptIOS","pdChequearAutoPopup"].forEach(f=>{try{if(typeof window[f]==="function")window[f]=()=>{};}catch(e){}});
  }
  /* Pantalla siempre encendida (31/10/2026, Gonzalo: "se nos apaga por inactividad jugando por audio"): en la tele
     y en los celulares de la sala se pide el Wake Lock y se vuelve a pedir cada vez que la app vuelve a primer plano. */
  let wakeTele=null,wakeOn=false;
  async function pedirWakeTele(){try{if(wakeOn&&"wakeLock" in navigator&&!wakeTele&&document.visibilityState==="visible"){wakeTele=await navigator.wakeLock.request("screen");wakeTele.addEventListener("release",()=>{wakeTele=null;});}}catch(e){wakeTele=null;}}
  function despierta(){wakeOn=true;pedirWakeTele();}
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")pedirWakeTele();});
  ["pointerdown","keydown"].forEach(ev=>document.addEventListener(ev,()=>{if(wakeOn&&!wakeTele)pedirWakeTele();},{passive:true}));

  /* ---------- Entrada desde Extensiones ---------- */
  function abrir(contenedor){
    contenedor.innerHTML=`<div class="tl-entrada"><button type="button" class="ext-volver" id="tlVolver">⟵ Extensiones</button>
      <h2>📺 Juegos en la tele</h2><p>La tele muestra el juego en grande y se responde desde el celular.</p>
      <button type="button" class="tl-boton tl-oro" id="tlSoyCelular">📱 Crear sala o entrar desde el celular</button>
      <button type="button" class="tl-boton tl-oro" id="tlSoyTele">📺 Esta pantalla es la tele</button>
      <small>En la tele también podés entrar a girayadivina.com y tocar «Sala TV / Familia».</small></div>`;
    contenedor.querySelector("#tlVolver").onclick=()=>{try{Extensiones.abrirLobby();}catch(e){}};
    contenedor.querySelector("#tlSoyCelular").onclick=()=>{location.href="tele/";};
    contenedor.querySelector("#tlSoyTele").onclick=()=>{location.href="index.html?tele=1";};
  }
  function salir(){}
  /* ---------- Botón 📺 de la pantalla de inicio (prueba, solo Gonzalo, 31/10/2026) ----------
     Como el ícono de transmitir de YouTube: si hay una tele con Chromecast/Google TV en el wifi,
     se elige y la tele abre la sala sola (Presentation API de Chrome) y este celular queda
     conectado sin escribir código. Si no, muestra las otras dos formas: girayadivina.com/tele con
     código, o duplicar la pantalla del celular. */
  /* Menú del 📺: las 3 formas de jugar en la tele. Al elegir una, un popup la explica con su
     dibujo (assets/tele/), los pasos y el botón para hacerla. */
  const FORMAS_TELE=[
    {id:"instalar",tag:"⭐ NUEVO · TELES CON GOOGLE TV / ANDROID TV",titulo:"📲 Instalar en la tele desde Google Play",para:"Para teles con Play Store y la misma cuenta de Google que tu celular.",
      pasos:["Tocá <b>«Abrir Google Play»</b>: se abre la página de Girá y Adiviná en tu celular.","Al lado de «Instalar» tocá la flechita <b>«Instalar en más dispositivos»</b>.","Elegí <b>tu tele</b>: Google la instala sola, sin tocar el control.","En la tele abrí <b>Girá y Adiviná</b> y unite con el código desde tu celular."],
      pie:"✔ Una sola vez · si no aparece tu tele, en la tele buscá «Girá y Adiviná Rioplatense» en Google Play",boton:"📲 Abrir Google Play"},
    {id:"transmitir",oculto:true,tag:"⭐ LA MÁS FÁCIL",titulo:"📡 Transmitir",para:"Teles con Play Store, Google TV o Chromecast (como la Panavox).",
      pasos:["Tele y celular en el <b>mismo wifi</b>.","Tocá <b>«Buscar teles»</b> y elegí tu tele.","La tele abre la sala sola y tu celular queda de control."],
      pie:"✔ Sin navegador · sin código · 1 celular alcanza",boton:"📡 Buscar teles"},
    {id:"codigo",tag:"🌐 CUALQUIER TELE CON INTERNET",titulo:"🌐 Navegador de la tele",para:"Teles con navegador (Samsung, LG, cualquiera con internet).",
      pasos:["En la tele entrá a <b>girayadivina.com/tele</b>.","Tocá <b>«Esta pantalla es la tele»</b>: sale un código.","En el celular poné tu nombre y ese <b>código</b>.","No hace falta el mismo wifi."],
      pie:"✔ Anda en casi todas · hay que escribir el código",boton:"🔢 Poner el código"},
    {id:"celular-tele",tag:"📱 PLAN B",titulo:"📱➜📺 Un celular de tele",para:"Teles sin navegador ni Chromecast: un celular hace de tele y se emite.",
      pasos:["En el celular que va a ser la tele tocá <b>«Este celular es la tele»</b>.","Ese celular hace <b>«Emitir»</b> (o Smart View) a la tele y queda acostado al lado.","Los demás se unen desde su celular con el <b>código</b>."],
      pie:"✔ Cualquier tele que acepte emitir · hacen falta 2 celulares",boton:"📱 Este celular es la tele"}
  ];
  /* «Transmitir» oculto (31/10/2026): en Android (app y Chrome) no encuentra la tele (Presentation API sin app de
     Google Cast registrada). Para volver a mostrarlo hace falta un Custom Receiver en cast.google.com (Gonzalo no quiso). */
  function compartirPantalla(abrirId){
    document.querySelector(".tl-cast-capa")?.remove();
    const capa=document.createElement("div");capa.className="tl-cast-capa";document.body.appendChild(capa);
    const cerrar=()=>capa.remove();capa.addEventListener("click",e=>{if(e.target===capa)cerrar();});
    const menu=()=>{
      capa.innerHTML=`<div class="tl-cast-caja" role="dialog" aria-label="Jugar en la tele"><button type="button" class="tl-cast-x" aria-label="Cerrar">✕</button>
        <h2>📺 Jugar en la tele</h2><p class="tl-cast-sub">Elegí según la tele que tengas</p>
        ${FORMAS_TELE.filter(f=>!f.oculto).map((f,i)=>`<button type="button" class="tl-cast-forma${i===0?" tl-cast-uno":""}" data-f="${f.id}"><img src="assets/tele/${f.id}.webp" alt=""><span><small>${f.tag}</small><b>${f.titulo}</b><em>${f.para}</em></span></button>`).join("")}</div>`;
      capa.querySelector(".tl-cast-x").onclick=cerrar;
      capa.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>detalle(FORMAS_TELE.find(f=>f.id===b.dataset.f)));
    };
    const detalle=f=>{
      const hayCast=typeof window.PresentationRequest==="function";
      capa.innerHTML=`<div class="tl-cast-caja" role="dialog" aria-label="${f.titulo}"><button type="button" class="tl-cast-x" aria-label="Cerrar">✕</button>
        ${f.id==="instalar"?`<h2 style="margin:2px 0 8px">${f.titulo}</h2>`:`<span class="tl-cast-tag">${f.tag}</span><h2>${f.titulo}</h2><p class="tl-cast-sub">${f.para}</p>`}
        ${f.id==="instalar"?`<img class="tl-cast-dibujo" src="assets/tele/como-instalar.webp" alt="Cómo instalar en la tele en 4 pasos" style="display:block;width:auto;max-width:100%;height:calc(100dvh - 215px);max-height:none;margin:0 auto;border-radius:14px;object-fit:contain">`:`<img class="tl-cast-dibujo" src="assets/tele/${f.id}.webp" alt="">
        <ol class="tl-cast-pasos">${f.pasos.map(p=>`<li>${p}</li>`).join("")}</ol>`}${f.id==="instalar"?"":`<p class="tl-cast-pie">${f.pie}</p>`}
        <button type="button" class="tl-cast-btn" id="tlCastIr" ${f.id==="transmitir"&&!hayCast?"disabled":""}>${f.id==="transmitir"&&!hayCast?"Este celular no lo permite":f.boton}</button>
        <p class="tl-cast-estado" id="tlCastEstado">${f.id==="transmitir"&&!hayCast?"Abrí girayadivina.com en Chrome y probá de nuevo.":""}</p>
        <button type="button" class="tl-cast-btn tl-cast-sec" id="tlCastVolver">⟵ Ver las otras formas</button></div>`;
      capa.querySelector(".tl-cast-x").onclick=cerrar;capa.querySelector("#tlCastVolver").onclick=menu;
      const estado=t=>{const el=capa.querySelector("#tlCastEstado");if(el)el.textContent=t;};
      const ir=capa.querySelector("#tlCastIr");
      if(f.id==="instalar"){ir.onclick=()=>{location.href="https://play.google.com/store/apps/details?id=io.github.gvelazcamp.twa";};return;}
      if(f.id==="codigo"){ir.onclick=()=>{location.href="tele/";};return;}
      if(f.id==="celular-tele"){ir.onclick=()=>{location.href="tele/pantalla.html";};return;}
      if(!hayCast)return;
      try{new PresentationRequest([location.href]).getAvailability().then(a=>{const pinta=()=>estado(a.value?"✅ Hay una tele disponible en tu wifi":"No veo teles con Chromecast en tu wifi (igual podés buscar).");pinta();a.onchange=pinta;}).catch(()=>{});}catch(e){}
      ir.onclick=()=>{estado("Buscando teles…");transmitirDirecto(n=>{
        if(n==="ok"){estado("¡Conectado! La tele está abriendo la sala…");setTimeout(cerrar,800);}
        else if(n==="NotAllowedError"||n==="AbortError")estado("");
        else if(n==="NotFoundError")estado("No encontré teles con Chromecast en tu wifi. Probá con el código o con un celular de tele.");
        else estado("No se pudo transmitir ("+n+"). Probá con el código.");});};
    };
    const fd=abrirId&&FORMAS_TELE.find(f=>f.id===abrirId&&!f.oculto);if(fd)detalle(fd);else menu();
  }
  function transmitirDirecto(aviso){
    if(typeof window.PresentationRequest!=="function"){aviso&&aviso("NotSupportedError");return;}
    let nombre="";try{nombre=limpio((typeof perfil!=="undefined"&&perfil&&perfil.nombre)||localStorage.getItem("gya_tele_nombre")||"",14);}catch(e){}
    const cod=Array.from({length:5},()=>CHARS[Math.floor(Math.random()*CHARS.length)]).join("");
    let pedido;try{pedido=new PresentationRequest([new URL("index.html?tele=1&cod="+cod,location.href).href]);}catch(e){aviso&&aviso("NotSupportedError");return;}
    pedido.start().then(conexion=>{
      window.gyaConexionTele=conexion;try{localStorage.setItem("gya_tele_vinculada",cod);}catch(e){}
      aviso&&aviso("ok");setTimeout(()=>unirseTele(cod,nombre),800);
    }).catch(err=>{aviso&&aviso((err&&err.name)||"error");});
  }
  /* Entra a la sala de la tele desde este celular sin recargar (así no se corta la transmisión). */
  function unirseTele(cod,nombre){
    if(esCel)return;codCel=cod;esCel=true;setTimeout(()=>versionTele(),0);
    silenciarApp();document.documentElement.classList.add("tele-modo");
    iniciarCel(nombre);
  }
  /* Celular: entrar a la Ruleta (Sala TV) con el código que mandó la tele, con su nombre, sin tocar nada. */
  let yendoRuleta=false,ruletaDesde=0,ruletaT=null;
  function irRuleta(sala,nombre){if(yendoRuleta)return;yendoRuleta=true;
    const u=new URL("index.html",location.href);u.searchParams.set("tv",sala);u.searchParams.set("tvname",nombre||"");u.searchParams.set("tvauto","1");if(codCel)u.searchParams.set("telesala",codCel);if(P.get("telered")==="local")u.searchParams.set("telered","local");location.href=u.href;}
  /* Tele en la Ruleta (index.html?tvhost=1&avisar=<código de Juegos en la tele>): apenas la Sala TV tiene
     código, se lo avisa a los celulares que estaban en la sala de la tele (durante 90 s). */
  function avisarRuleta(codTele){
    if(!/^[A-Z0-9]{5}$/.test(codTele))return;let n=0;
    /* 29/11/2026 (Vale: la Ruleta quedó con 0 jugadores): antes se mandaba el primer código que aparecía, que es uno
       provisorio de 4 letras; el de verdad (6, el primero es el número del servidor) llega cuando la tele se conecta.
       Ahora se espera ese y en cada aviso se manda el código vigente. */
    const salaActual=()=>{try{return typeof sala==="string"&&/^[0-9][0-9A-Z]{5}$/.test(sala)&&typeof mq!=="undefined"&&mq&&mq.connected?sala:"";}catch(e){return "";}};
    const t=setInterval(()=>{let s="",ok=false;try{s=salaActual();ok=typeof modo!=="undefined"&&modo==="tvhost";}catch(e){}
      if(++n>400){clearInterval(t);return;}if(!ok||!s)return;clearInterval(t);
      conectar(codTele,()=>{let k=0;const env=()=>{const sv=salaActual()||s;red&&red.mandar({t:"ruleta_sala",cod:codTele,sala:sv});if(++k>=45){clearInterval(rep);setTimeout(()=>{try{red.cerrar();}catch(e){}},500);}};const rep=setInterval(env,2000);env();},()=>{},()=>{});
    },300);
  }
  function prepararBotonCast(){
    const b=document.getElementById("btnTeleCast");if(!b)return;
    /* Gonzalo (31/10/2026): el 📺 abre el menú con las 3 formas (transmitir, código, celular de tele).
       Desde el 30/10/2026 lo ven todos (antes solo Gonzalo). */
    b.hidden=false;b.onclick=compartirPantalla;
    popupNovedadTele(); // Único recordatorio de inicio: regreso o TV, sin otro aviso flotante.
  }
  /* Gonzalo (02/12/2026): popup de inicio con video "Ahora se juega en la tele" (promo/video-tele-inicio.html).
     Reemplaza a los dos popups diarios del inicio: sale una vez por día (gya_popup_tele_dia), cuando se ve el inicio. */
  // Campaña única de inicio: ¡Agarrame un huevo!, hasta el 13/12 inclusive.
  // Regreso y TV quedan suspendidos solo durante la campaña; vuelven el 14/12.
  let inicioPopupTimer=0;
  function campanaHuevoActiva(){return Date.now()<new Date(2026,11,14).getTime();}
  let inicioRotHecho=false;
  const ROT_JUEGOS=["conga","bolitas","futbol-tapitas","pool-uruguayo","impostor-trivia","tutti-frutti","rosco-rioplatense","reloj-mental","truco-uruguayo"],ROT_CUARENTENA=3*86400000;
  function rotLeer(){try{return JSON.parse(localStorage.getItem("gya_pop_rot")||"{}")||{};}catch(e){return{};}}
  function marcarRotacion(id){try{const r=rotLeer();r[id]=Date.now();localStorage.setItem("gya_pop_rot",JSON.stringify(r));}catch(e){}}
  function elegirRotacion(){const r=rotLeer(),ahora=Date.now();let mejor=null,mt=Infinity;
    for(const id of ROT_JUEGOS){const x=(window.EXTENSIONES||[]).find(e=>e.id===id);if(!x||x.estado!=="disponible"||x.grupo==="previa")continue;
      try{if(typeof extensionVisible==="function"&&!extensionVisible(x))continue;}catch(e){continue;}
      const ts=Number(r[id])||0;if(ts&&ahora-ts<ROT_CUARENTENA)continue;if(ts<mt){mt=ts;mejor=id;}}
    return mejor;}
  function popupInicioHabitual(){
    if(campanaHuevoActiva())return;
    /* 23/12/2026: Android en el navegador → al entrar solo sale el cartel de Google Play. */
    try{if(window.gyaSoloPlay&&window.gyaSoloPlay())return;}catch(e){}
    const dia=()=>String(Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/86400000));
    const sinVideo=()=> (typeof esGonzalo==="function"&&esGonzalo()) ||
      (typeof esGonzaloGuardado==="function"&&esGonzaloGuardado()) ||
      !!localStorage.getItem("gya_tele_vinculada");
    const probar=P.get("probar")==="1";
    /* 2/1/2027 (Gonzalo): «en el primer ingreso un popup, tiene un tiempo de cuarentena; al segundo ingreso otro…, por ingreso,
       para mostrar distintos juegos; los juegos de previa no». ROTACIÓN: cada vez que se abre la app sale el popup de UN juego;
       ese juego queda 3 días en cuarentena (gya_pop_rot = {id: fecha}) y en el ingreso siguiente sale otro. Se elige en el orden
       de ROT_JUEGOS el que hace más tiempo que no salió (primero los que nunca salieron). Si están todos en cuarentena, no sale nada.
       Reemplaza a los popups diarios de regreso/tele y a los únicos de Fut Tap y Conga (que ahora entran en la rotación).
       El de iPhone «jugá en la tele» sigue siendo el primero del día en iPhone (si no tocó «No mostrar más»). */
    if(inicioRotHecho&&!probar)return;
    if(inicioPopupTimer||document.getElementById("popTeleNov"))return;
    /* 21/12/2026: no tapar invitaciones (?tutti=…&def=1 de Defendé tu país, salas, juegos por link). */
    try{if(!probar&&[...P.keys()].some(k=>/^(ext|amigo|tv|tele|tutti|sala|pool|puzzle|duelo|canta|quien|def|rosa|cap|trucoSolo|tvhost)$/.test(k)))return;}catch(e){}
    inicioRotHecho=true;
    let n=0;const t=inicioPopupTimer=setInterval(()=>{const b=document.getElementById("btnTeleCast");
      const stop=()=>{clearInterval(t);inicioPopupTimer=0;};
      if(++n>120){stop();return;}
      const pp=document.getElementById("pantPerfil");
      if(!b||b.offsetParent===null||document.hidden||document.body.classList.contains("ext-abierta")||(pp&&pp.style.display==="block")||(!probar&&typeof perfilExiste==="function"&&!perfilExiste())||document.querySelector("dialog[open],.capa.ver,#capaBienvenidaTV.ver,#rosaCapa,#popTeleNov"))return;
      try{
        const hoy=dia();
        /* 24/12/2026 (Gonzalo): a todos los iPhone/iPad, el popup de inicio es «jugá en la tele con el control».
           La primera vez del todo sale solo el «Instalá Girá y Adiviná» (index.html mostrarPromptIOS). */
        if(esIOSTele()&&!probar){if(window.gyaIOSInstalarHoy){stop();return;}
          if(!localStorage.getItem("gya_ios_prompt_visto")&&!navigator.standalone){const k="gya_ios_tele_primer_dia";if(!localStorage.getItem(k))localStorage.setItem(k,hoy);if(localStorage.getItem(k)===hoy){stop();return;}}
          if(localStorage.getItem("gya_pop_ios_tele_no")!=="1"&&localStorage.getItem("gya_popup_tele_dia")!==hoy){stop();localStorage.setItem("gya_popup_tele_dia",hoy);mostrarIOSTele();return;}}
        const id=P.get("rotjuego")||elegirRotacion();stop();if(!id)return;
        marcarRotacion(id);
        if(id==="conga")mostrarConga();else if(id==="futbol-tapitas")mostrarFutTap();else mostrarJuegoRot(id);
      }catch(e){stop();}
    },probar?300:1000);
    function esIOSTele(){try{const u=navigator.userAgent;return P.get("iostele")==="1"||/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);}catch(e){return false;}}
    function mostrarIOSTele(){
      const ru=!!(window.GYA_RU||window.GyaRuMenuActive?.()),en=!ru&&window.GYA_IDIOMA==="en",L=(es,e,r)=>ru?r:en?e:es;
      const pant=ru?"assets/logo-ru-inicio.webp":en?"assets/logo-en-inicio.webp":"assets/salatv-bienvenida.webp";
      const chips=[["🔤",L("Ahorcado","Hangman","Виселица")],["🧩",L("Silabario","Syllables","Слоги")],["⚽",L("Penales","Penalties","Пенальти")],["🎱","Pool Bar"],["⏱️",L("Reloj Mental","Mental Clock","Часы в голове")],["🕵️","Impostor Trivia"],["🎡",L("La Ruleta","The Wheel","Рулетка")],["",L("+ muchos más","+ many more","+ и многое другое")]];
      const c=document.createElement("div");c.id="popTeleNov";c.className="gya-ios-tele";
      c.innerHTML=`<style>
#popTeleNov.gya-ios-tele{position:fixed;inset:0;z-index:99999;background:#0b0618d9;display:grid;place-items:center;padding:8px;box-sizing:border-box;font-family:Outfit,system-ui,sans-serif;color:#fff;--u:min(1vw,.56dvh,4.1px)}
.gya-ios-tele .it-pop{position:relative;box-sizing:border-box;width:min(380px,100%);max-height:calc(100dvh - 16px);overflow:hidden;background:linear-gradient(180deg,#3a1f6b,#1d1036);border:3px solid #f5b301;border-radius:22px;padding:calc(var(--u)*3) calc(var(--u)*3.6) calc(var(--u)*2);text-align:center;box-shadow:0 12px 40px #000c}
.gya-ios-tele .it-x{position:absolute;z-index:3;right:8px;top:8px;width:32px;height:32px;border-radius:50%;border:0;background:#ffffff22;color:#fff;font-size:17px;cursor:pointer}
.gya-ios-tele .it-esc{position:relative;height:calc(var(--u)*27);margin:0 0 calc(var(--u)*1.2)}
.gya-ios-tele .it-tv{position:absolute;left:50%;top:5%;transform:translateX(-50%);width:56%;height:82%;background:#140a2a;border:5px solid #2b2b2b;border-radius:10px;box-shadow:0 0 20px #4fa3ff88;overflow:hidden}
.gya-ios-tele .it-tv img{position:absolute;inset:0;width:100%;height:100%;object-fit:${ru||en?"contain":"cover"}}
.gya-ios-tele .it-ctl{position:absolute;left:4%;bottom:0;width:10%;height:64%;background:#222;border:2px solid #444;border-radius:14px;transform:rotate(-14deg);box-shadow:0 4px 10px #000a}
.gya-ios-tele .it-ctl:before{content:"";position:absolute;left:50%;top:12%;width:64%;aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:#f5b301;box-shadow:0 0 0 4px #333,0 0 0 6px #555}
.gya-ios-tele .it-giro{position:absolute;right:-4px;bottom:-4px;height:88%}
.gya-ios-tele h2{margin:0 0 calc(var(--u)*1.2);font-size:calc(var(--u)*5.6);line-height:1.12;color:#ffd23f}
.gya-ios-tele p{margin:0 0 calc(var(--u)*2);font-size:calc(var(--u)*3.75);line-height:1.3;color:#e9e1ff}
.gya-ios-tele .it-chips{display:flex;flex-wrap:wrap;gap:calc(var(--u)*1.3);justify-content:center;margin:0 0 calc(var(--u)*2)}
.gya-ios-tele .it-chips span{background:#ffffff18;border:1px solid #ffffff33;border-radius:999px;padding:calc(var(--u)*.7) calc(var(--u)*2);font-size:calc(var(--u)*3.1);font-weight:700}
.gya-ios-tele .it-modo{display:flex;gap:calc(var(--u)*2.4);align-items:center;text-align:left;background:#0c0620aa;border:1px solid #ffffff2a;border-radius:12px;padding:calc(var(--u)*2);margin:0 0 calc(var(--u)*1.6)}
.gya-ios-tele .it-ic{flex:0 0 calc(var(--u)*10);height:calc(var(--u)*10);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5.6);background:#fff}
.gya-ios-tele .it-ic.lupa{background:#4fa3ff}
.gya-ios-tele .it-t{display:block;font-size:calc(var(--u)*3.6);font-weight:800;color:#fff}
.gya-ios-tele small{display:block;font-size:calc(var(--u)*3.25);color:#cfc4ee;line-height:1.28}.gya-ios-tele small b{color:#fff}
.gya-ios-tele code{font-family:inherit;font-weight:800;color:#ffd23f}
.gya-ios-tele .it-ok{display:block;width:100%;margin:calc(var(--u)*2.2) 0 calc(var(--u)*.6);border:0;border-radius:13px;padding:calc(var(--u)*3);font:900 calc(var(--u)*4.2) Outfit,system-ui,sans-serif;background:linear-gradient(180deg,#ffd23f,#f5a201);color:#2a1700;cursor:pointer}
.gya-ios-tele .it-no{background:none;border:0;color:#bfb3e3;font:600 calc(var(--u)*3.2) Outfit,system-ui,sans-serif;text-decoration:underline;padding:calc(var(--u)*1) 12px;cursor:pointer}
</style><div class="it-pop">
<button type="button" class="it-x" data-cerrar aria-label="${L("Cerrar","Close","Закрыть")}">✕</button>
<div class="it-esc"><div class="it-tv"><img src="${pant}" alt=""></div><div class="it-ctl"></div><img class="it-giro" src="presentacion-y-locucion-extensiones/Giro/Giro_presentando.webp" alt=""></div>
<h2>📺 ${L("¡Ahora se juega en la tele con el control!","Now you can play on your TV with the remote!","Теперь можно играть на телевизоре с пультом!")}</h2>
<p>${L("Adaptamos casi todos los juegos para jugarlos <b>en la tele solo con el control remoto</b>. Sin celular: flechitas para elegir y OK para jugar. 🎮","We adapted almost every game so you can play it <b>on your TV with just the remote</b>. No phone needed: arrows to choose and OK to play. 🎮","Мы адаптировали почти все игры, чтобы в них можно было играть <b>на телевизоре только с пультом</b>. Без телефона: стрелки — выбрать, OK — играть. 🎮")}</p>
<div class="it-chips">${chips.map(([e,n])=>`<span>${e?e+" ":""}${n}</span>`).join("")}</div>
<div class="it-modo"><div class="it-ic">▶️</div><div><span class="it-t">${L("Tele con Google TV o Android TV","TV with Google TV or Android TV","Телевизор с Google TV или Android TV")}</span><small>${L("Abrí la <b>Play Store</b> de la tele, buscá <code>Girá y Adiviná</code> y descargalo gratis.","Open the <b>Play Store</b> on your TV, search for <code>Gira y Adivina</code> and download it for free.","Открой <b>Play Store</b> на телевизоре, найди <code>Gira y Adivina</code> и скачай бесплатно.")}</small></div></div>
<div class="it-modo"><div class="it-ic lupa">🔍</div><div><span class="it-t">${L("Cualquier Smart TV con navegador","Any Smart TV with a browser","Любой Smart TV с браузером")}</span><small>${L("Abrí el <b>buscador</b> 🔍 de la tele y entrá a <code>girayadivina.com</code>.","Open the <b>browser</b> 🔍 on your TV and go to <code>girayadivina.com</code>.","Открой <b>браузер</b> 🔍 на телевизоре и зайди на <code>girayadivina.com</code>.")}</small></div></div>
<button type="button" class="it-ok" data-cerrar>${L("¡Dale, lo pruebo en la tele! 📺","Great, I'll try it on my TV! 📺","Отлично, попробую на телевизоре! 📺")}</button>
<button type="button" class="it-no" data-no>${L("No mostrar más","Don't show again","Больше не показывать")}</button>
</div>`;
      document.body.appendChild(c);
      const cerrar=()=>c.remove();
      c.querySelectorAll("[data-cerrar]").forEach(b=>b.onclick=cerrar);
      c.querySelector("[data-no]").onclick=()=>{try{localStorage.setItem("gya_pop_ios_tele_no","1");}catch(e){}cerrar();};
      c.onclick=e=>{if(e.target===c)cerrar();};
    }
    function mostrarFutTap(){
      const ru=!!(window.GYA_RU||window.GyaRuMenuActive?.()),en=!ru&&window.GYA_IDIOMA==="en",L=(es,e,r)=>ru?r:en?e:es;
      const c=document.createElement("div");c.id="popTeleNov";c.className="gya-futtap";
      c.innerHTML=`<style>
#popTeleNov.gya-futtap{position:fixed;inset:0;z-index:99999;background:#10051bd8;display:grid;place-items:center;padding:12px;box-sizing:border-box;font-family:Outfit,system-ui,sans-serif;color:#fff}
.gya-futtap .ft-card{position:relative;width:min(390px,100%);max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;border:2px solid #a765e8;border-radius:26px;background:radial-gradient(ellipse at 50% 32%,#643393 0%,#2d174c 44%,#170e2c 86%);box-shadow:0 0 30px #a765e855;padding:18px 18px 14px;text-align:center}
.gya-futtap .ft-x{position:absolute;right:9px;top:9px;border:1px solid #c89aff66;background:#200d40aa;color:#fff;width:34px;height:34px;border-radius:50%;font-size:18px;cursor:pointer}
.gya-futtap .ft-tag{display:inline-block;background:#ff4ea7;color:#fff;font-weight:900;font-size:.8rem;letter-spacing:1px;padding:4px 12px;border-radius:999px;box-shadow:0 0 14px #ff4ea788}
.gya-futtap h2{font-size:27px!important;line-height:1.08;font-weight:950;margin:8px 10px 10px!important;color:#ffdc64;text-shadow:0 3px #743718,0 0 16px #f6ad4166}
.gya-futtap .ft-arte{margin:0 auto 12px;border-radius:18px;overflow:hidden;border:2px solid #ffffff30;box-shadow:0 8px 18px #0008}
.gya-futtap .ft-arte img{display:block;width:100%;height:auto;aspect-ratio:806/535}
.gya-futtap p{font-size:.96rem!important;color:#f3e9ff;margin:0 0 12px!important;line-height:1.3}
.gya-futtap .ft-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 14px}
.gya-futtap .ft-chips span{background:#ffffff14;border:1px solid #ffffff26;border-radius:999px;padding:5px 9px;font-size:.78rem;font-weight:800}
.gya-futtap .ft-play{display:block;width:100%;border:1px solid #ff87cc;border-radius:16px;background:linear-gradient(#ff4ea7,#df127a);box-shadow:0 5px 0 #7e1256,0 0 18px #fa329744;padding:14px;color:#fff;font-size:1.08rem;font-weight:900;cursor:pointer}
.gya-futtap .ft-no{border:0;background:transparent;color:#cebbdf;font-size:.92rem;margin:12px 0 0;padding:4px 14px;cursor:pointer}
@media(max-height:560px){.gya-futtap .ft-arte{width:70%}.gya-futtap .ft-card{padding:10px 14px}}
</style><div class="ft-card" role="dialog" aria-modal="true">
<button type="button" class="ft-x" data-cerrar aria-label="${L("Cerrar","Close","Закрыть")}">✕</button>
<span class="ft-tag">⚽ ${L("NUEVO JUEGO","NEW GAME","НОВАЯ ИГРА")}</span>
<h2>${L("¡Llegó Fut Tap!","Fut Tap is here!","Fut Tap уже здесь!")}</h2>
<div class="ft-arte"><img src="assets/futbol/popup-cancha.webp" alt=""></div>
<p>${L("El fútbol de tapitas de toda la vida, con las banderas de tu país. Apuntá, cargá la fuerza y… ¡golazo!","Classic bottle-cap soccer, with your country's flags. Aim, charge the power and… goal!","Футбол крышками, как в детстве, с флагами твоей страны. Целься, набирай силу и… гол!")}</p>
<div class="ft-chips"><span>🌎 ${L("Defendé tu país","Defend your country","Защити свою страну")}</span><span>👥 ${L("Jugá con un amigo","Play with a friend","Играй с другом")}</span><span>📋 ${L("Elegí tu formación","Pick your formation","Выбери схему")}</span></div>
<button type="button" class="ft-play" data-jugar>▶ ${L("Jugar Fut Tap","Play Fut Tap","Играть в Fut Tap")}</button>
<button type="button" class="ft-no" data-cerrar>${L("Ahora no","Not now","Не сейчас")}</button>
</div>`;
      document.body.appendChild(c);
      const cerrar=()=>c.remove();
      c.querySelectorAll("[data-cerrar]").forEach(b=>b.onclick=cerrar);c.onclick=e=>{if(e.target===c)cerrar();};
      c.querySelector("[data-jugar]").onclick=()=>{cerrar();try{window.Extensiones?.abrirJuego("futbol-tapitas");}catch(e){}};
    }
    /* 2/1/2027: popup de un juego de la rotación (violeta con borde dorado, como todos). Conga y Fut Tap usan los suyos. */
    function mostrarJuegoRot(id){
      const ru=!!(window.GYA_RU||window.GyaRuMenuActive?.()),en=!ru&&window.GYA_IDIOMA==="en",L=(es,e,r)=>ru?r:en?e:es;
      const x=(window.EXTENSIONES||[]).find(e=>e.id===id);if(!x)return;
      const on=["🌐",L("Rivales online","Online rivals","Соперники онлайн")],am=["👥",L("Jugá con amigos","Play with friends","Играй с друзьями")];
      const D={
        "bolitas":["🔵",L("¡Jugá a las Canicas!","Play Marbles!","Играй в шарики!"),L("Como en el patio: apuntá deslizando, pegale a las canicas del otro y llevate las que toques.","Just like the schoolyard: swipe to aim, hit the other player's marbles and keep the ones you touch.","Как во дворе: целься свайпом, бей по шарикам соперника и забирай те, в которые попал."),[on,am,["🏆",L("Ganá canicas","Win marbles","Выигрывай шарики")]],L("Canicas","Marbles","Шарики")],
        "pool-uruguayo":["🎱",L("¿Una de Pool?","Fancy a game of Pool?","Сыграем в пул?"),L("Como en el bar: meté tus bolas y terminá con la negra en la tronera de tu última.","Just like at the bar: sink your balls and finish with the black in the pocket of your last one.","Как в баре: забей свои шары и закончи чёрным в лузу последнего."),[on,am,["🍺","Pool Bar"]],"Pool"],
        "impostor-trivia":["🕵️",L("¿Quién es el impostor?","Who's the impostor?","Кто самозванец?"),L("Preguntas de trivia con un intruso: descubrilo antes de que te engañe. Solo o con amigos, de 2 a 12.","Trivia questions with an intruder: find them before they fool you. Solo or with friends, 2 to 12 players.","Вопросы викторины и один самозванец: вычисли его, пока он тебя не обманул. Один или с друзьями, от 2 до 12."),[on,am,["📺",L("También en la tele","On your TV too","И на телевизоре")]],"Impostor Trivia"],
        "tutti-frutti":["🍉","¡Tutti Frutti!",L("Sale una letra y completás las categorías antes que los demás. ¡BASTA!","A letter comes up and you fill in the categories before everyone else. STOP!","Выпадает буква — заполни категории быстрее всех. СТОП!"),[on,am,["🏆",L("Al mejor de 3","Best of 3","До двух побед")]],"Tutti Frutti"],
        "rosco-rioplatense":["🔤",L("¿Te animás al Rosco?","Up for the Rosco?","Рискнёшь сыграть в Роско?"),L("Una pista por cada letra: descubrí todas las palabras antes de que se termine el tiempo.","One clue for each letter: find every word before time runs out.","Одна подсказка на каждую букву: отгадай все слова, пока не кончилось время."),[["🅰️",L("De la A a la Z","From A to Z","От А до Я")],["⏱️",L("Contra reloj","Against the clock","На время")],am],L("Rosco","Rosco","Роско")],
        "reloj-mental":["⏱️",L("¿Tenés el reloj en la cabeza?","Got a clock in your head?","Часы у тебя в голове?"),L("El cronómetro se tapa: contá en tu cabeza y frená justo en el tiempo. Ranking mundial de los que clavan el 10,00.","The stopwatch gets covered: count in your head and stop it right on time. World ranking of those who nail 10.00.","Секундомер закрывается: считай про себя и останови ровно вовремя. Мировой рейтинг тех, кто попал в 10,00."),[on,am,["🏆",L("Ranking mundial","World ranking","Мировой рейтинг")]],L("Reloj Mental","Mental Clock","Часы в голове")],
        "truco-uruguayo":["🃏",L("¿Un truquito?","Fancy some Truco?","Сыграем в труко?"),L("El truco uruguayo de siempre, con muestra, flor y envido. ¡Quiero vale cuatro!","Classic Uruguayan Truco, with the muestra, flor and envido. Vale cuatro!","Классическое уругвайское труко: муэстра, флор и энвидо. Вале куатро!"),[["🌸",L("Con flor","With flor","С флор")],["💬",L("Envido","Envido","Энвидо")],["✊",L("Truco y retruco","Truco and retruco","Труко и ретруко")]],L("Truco","Truco","Труко")]
      }[id];if(!D)return;
      const [emo,tit,txt,chips,nom]=D,img=String(x.icono||"");
      const c=document.createElement("div");c.id="popTeleNov";c.className="gya-rotj";
      c.innerHTML=`<style>
#popTeleNov.gya-rotj{position:fixed;inset:0;z-index:99999;background:#10051bd8;display:grid;place-items:center;padding:12px;box-sizing:border-box;font-family:Outfit,system-ui,sans-serif;color:#fff}
.gya-rotj .rj-card{position:relative;width:min(390px,100%);max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;border:2px solid #f5b301;border-radius:26px;background:linear-gradient(#3a2766,#22163f);box-shadow:0 0 30px #f5b30144;padding:18px 18px 14px;text-align:center}
.gya-rotj .rj-x{position:absolute;right:9px;top:9px;border:1px solid #f5b30166;background:#1a0f33aa;color:#fff;width:34px;height:34px;border-radius:50%;font-size:18px;cursor:pointer}
.gya-rotj .rj-tag{display:inline-block;background:#f5b301;color:#2a1650;font-weight:900;font-size:.8rem;letter-spacing:1px;padding:4px 12px;border-radius:999px;box-shadow:0 0 14px #f5b30188}
.gya-rotj h2{font-size:26px!important;line-height:1.1;font-weight:950;margin:8px 10px 10px!important;color:#ffdc64;text-shadow:0 3px #5a2e0c,0 0 16px #f6ad4166}
.gya-rotj .rj-arte{width:min(190px,52vw);aspect-ratio:1;margin:0 auto 12px;border-radius:24px;display:grid;place-items:center;background:radial-gradient(circle,#5b3a9c 0%,#2a1a52 70%);border:2px solid #ffffff30;box-shadow:0 8px 18px #0008}
.gya-rotj .rj-arte img{width:84%;height:84%;object-fit:contain;filter:drop-shadow(0 4px 8px #0008)}
.gya-rotj p{font-size:.96rem!important;color:#f3e9ff;margin:0 0 12px!important;line-height:1.3}
.gya-rotj .rj-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 14px}
.gya-rotj .rj-chips span{background:#ffffff14;border:1px solid #ffffff26;border-radius:999px;padding:5px 9px;font-size:.78rem;font-weight:800}
.gya-rotj .rj-play{display:block;width:100%;border:1px solid #ffc76a;border-radius:16px;background:linear-gradient(#ffb02e,#f07c0a);box-shadow:0 5px 0 #8a4300,0 0 18px #f5b30144;padding:14px;color:#fff;font-size:1.08rem;font-weight:900;cursor:pointer;text-shadow:0 1px 2px #0006}
.gya-rotj .rj-no{border:0;background:transparent;color:#cebbdf;font-size:.92rem;margin:12px 0 0;padding:4px 14px;cursor:pointer}
@media(max-height:560px){.gya-rotj .rj-arte{width:110px}.gya-rotj .rj-card{padding:10px 14px}}
</style><div class="rj-card" role="dialog" aria-modal="true">
<button type="button" class="rj-x" data-cerrar aria-label="${L("Cerrar","Close","Закрыть")}">✕</button>
<span class="rj-tag">${emo} ${L("¿JUGAMOS?","LET'S PLAY?","СЫГРАЕМ?")}</span>
<h2>${tit}</h2>
<div class="rj-arte"><img src="${img}" alt="" onerror="this.parentNode.style.display='none'"></div>
<p>${txt}</p>
<div class="rj-chips">${chips.map(([e,t])=>`<span>${e} ${t}</span>`).join("")}</div>
<button type="button" class="rj-play" data-jugar>▶ ${L("Jugar ","Play ","Играть: ")+nom}</button>
<button type="button" class="rj-no" data-cerrar>${L("Ahora no","Not now","Не сейчас")}</button>
</div>`;
      document.body.appendChild(c);
      const cerrar=()=>c.remove();
      c.querySelectorAll("[data-cerrar]").forEach(b=>b.onclick=cerrar);c.onclick=e=>{if(e.target===c)cerrar();};
      c.querySelector("[data-jugar]").onclick=()=>{cerrar();try{window.Extensiones?.abrirJuego(id);}catch(e){}};
    }
    function mostrarConga(){
      const ru=!!(window.GYA_RU||window.GyaRuMenuActive?.()),en=!ru&&window.GYA_IDIOMA==="en",L=(es,e,r)=>ru?r:en?e:es;
      const pa=(window.paisOrigenActual&&window.paisOrigenActual())||"UY",v=pa==="UY"?"conga":pa==="AR"?"chinchon":["BR","PT","AO","MZ"].includes(pa)?"pife":"rummy",fr=v==="rummy"||v==="pife";
      const tit=v==="conga"?L("¡Llegó la Conga!","Conga is here!","Конга уже здесь!"):v==="chinchon"?L("¡Llegó el Chinchón!","Chinchón is here!","Чинчон уже здесь!"):v==="pife"?(window.GYA_PT?"Chegou o Pife!":L("¡Llegó el Pife!","Pife is here!","Пифе уже здесь!")):L("¡Llegó el Rummy!","Rummy is here!","Рамми уже здесь!");
      const txt=v==="conga"?L("La conga uruguaya de toda la vida: armá tus juegos con el comodín y cortá antes que los demás.","The classic Uruguayan Conga: build your sets with the joker and go out before everyone else.","Уругвайская конга: собирай комбинации с джокером и заканчивай раньше всех.")
        :v==="chinchon"?L("El chinchón de siempre: armá tus juegos, cortá con 5 o menos y buscá el ¡Chinchón! para ganar de una.","Classic Chinchón: build your sets, go out with 5 or less and hit a Chinchón to win at once.","Классический чинчон: собирай комбинации, заканчивай с 5 и меньше и собери «Чинчон», чтобы выиграть сразу.")
        :v==="pife"?(window.GYA_PT?"O pife brasileiro: 9 cartas e dois baralhos. Forme trincas e sequências com as 9 e bata antes dos outros.":L("El pife brasileño: 9 cartas y dos mazos. Armá trincas y secuencias con las 9 y batí antes que los demás.","Brazilian Pife: 9 cards and two decks. Make sets and runs with all 9 and go out before everyone else.","Бразильский пифе: 9 карт и две колоды. Собери все 9 в комбинации и закончи раньше всех."))
        :L("Rummy con cartas francesas: armá escaleras y piernas, usá el joker y cortá antes que los demás.","Rummy with a standard deck: build runs and sets, use the joker and go out before everyone else.","Рамми с французской колодой: собирай серии и наборы, используй джокера и заканчивай раньше всех.");
      const nom=v==="conga"?L("Conga","Conga","Конгу"):v==="chinchon"?L("Chinchón","Chinchón","Чинчон"):v==="pife"?"Pife":L("Rummy","Rummy","Рамми");
      const c=document.createElement("div");c.id="popTeleNov";c.className="gya-conga";
      c.innerHTML=`<style>
#popTeleNov.gya-conga{position:fixed;inset:0;z-index:99999;background:#10051bd8;display:grid;place-items:center;padding:12px;box-sizing:border-box;font-family:Outfit,system-ui,sans-serif;color:#fff}
.gya-conga .cg-card{position:relative;width:min(390px,100%);max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;border:2px solid #f5b301;border-radius:26px;background:linear-gradient(#3a2766,#22163f);box-shadow:0 0 30px #f5b30144;padding:18px 18px 14px;text-align:center}
.gya-conga .cg-x{position:absolute;right:9px;top:9px;border:1px solid #f5b30166;background:#1a0f33aa;color:#fff;width:34px;height:34px;border-radius:50%;font-size:18px;cursor:pointer}
.gya-conga .cg-tag{display:inline-block;background:#f5b301;color:#2a1650;font-weight:900;font-size:.8rem;letter-spacing:1px;padding:4px 12px;border-radius:999px;box-shadow:0 0 14px #f5b30188}
.gya-conga h2{font-size:27px!important;line-height:1.08;font-weight:950;margin:8px 10px 10px!important;color:#ffdc64;text-shadow:0 3px #5a2e0c,0 0 16px #f6ad4166}
.gya-conga .cg-arte{margin:0 auto 12px;border-radius:18px;overflow:hidden;border:2px solid #ffffff30;box-shadow:0 8px 18px #0008}
.gya-conga .cg-arte img{display:block;width:100%;height:auto;aspect-ratio:806/450}
.gya-conga p{font-size:.96rem!important;color:#f3e9ff;margin:0 0 12px!important;line-height:1.3}
.gya-conga .cg-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 14px}
.gya-conga .cg-chips span{background:#ffffff14;border:1px solid #ffffff26;border-radius:999px;padding:5px 9px;font-size:.78rem;font-weight:800}
.gya-conga .cg-play{display:block;width:100%;border:1px solid #ffc76a;border-radius:16px;background:linear-gradient(#ffb02e,#f07c0a);box-shadow:0 5px 0 #8a4300,0 0 18px #f5b30144;padding:14px;color:#fff;font-size:1.08rem;font-weight:900;cursor:pointer;text-shadow:0 1px 2px #0006}
.gya-conga .cg-no{border:0;background:transparent;color:#cebbdf;font-size:.92rem;margin:12px 0 0;padding:4px 14px;cursor:pointer}
@media(max-height:560px){.gya-conga .cg-arte{width:70%}.gya-conga .cg-card{padding:10px 14px}}
</style><div class="cg-card" role="dialog" aria-modal="true">
<button type="button" class="cg-x" data-cerrar aria-label="${L("Cerrar","Close","Закрыть")}">✕</button>
<span class="cg-tag">🃏 ${L("NUEVO JUEGO","NEW GAME","НОВАЯ ИГРА")}</span>
<h2>${tit}</h2>
<div class="cg-arte"><img src="assets/conga/popup-${fr?"fr":"es2"}.webp" alt="" onerror="if(!this.dataset.r){this.dataset.r=1;this.src='assets/conga/popup-${fr?"fr":"es"}.webp?r='+Date.now();}else this.parentNode.style.display='none'"></div>
<p>${txt}</p>
<div class="cg-chips"><span>🌐 ${L("Rivales online","Online rivals","Соперники онлайн")}</span><span>👥 ${L("Jugá con amigos","Play with friends","Играй с друзьями")}</span><span>🔥 ${L("Defendé tu invicto","Defend your streak","Защити свою серию")}</span></div>
<button type="button" class="cg-play" data-jugar>▶ ${L("Jugar ","Play ","Играть в ")+nom}</button>
<button type="button" class="cg-no" data-cerrar>${L("Ahora no","Not now","Не сейчас")}</button>
</div>`;
      document.body.appendChild(c);
      const cerrar=()=>c.remove();
      c.querySelectorAll("[data-cerrar]").forEach(b=>b.onclick=cerrar);c.onclick=e=>{if(e.target===c)cerrar();};
      c.querySelector("[data-jugar]").onclick=()=>{cerrar();try{window.Extensiones?.abrirJuego("conga");}catch(e){}};
    }
    function mostrarRegreso(){
      const tr=(es,en)=>typeof gyaT==="function"?gyaT(es,en):es;
      let ultimo="";try{const raw=JSON.parse(localStorage.getItem("gya_ultimo_juego")||"null");ultimo=typeof raw==="string"?raw:raw?.n||"";}catch(e){}
      /* 21/12/2026 (Gonzalo): esta semana (hasta el domingo 27/12 inclusive) el popup de inicio muestra Impostor Trivia a todos
         (antes, 14–20/12: Tutti Frutti). En inglés/ruso Impostor Trivia no está, así que sigue el último jugado. */
      if(Date.now()<new Date(2026,11,28).getTime()){const it=(window.EXTENSIONES||[]).find(x=>x.id==="impostor-trivia");if(it&&(typeof extensionVisible!=="function"||extensionVisible(it)))ultimo="impostor-trivia";}
      const norm=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
      const key=norm(ultimo);
      const ext=(window.EXTENSIONES||[]).find(x=>(norm(x.nombre)===key||norm(x.id)===key)&&x.estado==="disponible"&&(typeof extensionVisible!=="function"?!x.soloGonzalo&&!x.soloUsuarios:extensionVisible(x)));
      const principal=key===norm("Girá y Adiviná")?"bBot":key===norm("Girá y Adiviná con amigos")?"bJugarOnline":key===norm("Sala TV")?"bTV":"";
      const nombre=ext?(typeof gyaTraducir==="function"?gyaTraducir(ext.nombre):ext.nombre):principal?ultimo:"";
      const arte=ext?.icono||(principal==="bTV"?"assets/social/tv-familia-icono.webp":principal==="bJugarOnline"?"assets/social/amigos-icono.webp":"assets/logo-inicio.webp");
      const c=document.createElement("div");c.id="popTeleNov";c.className="gya-regreso";
      const st=document.createElement("style");st.textContent=`
#popTeleNov.gya-regreso{position:fixed;inset:0;z-index:99999;background:#10051bce;display:grid;place-items:center;padding:12px;box-sizing:border-box}
#popTeleNov.gya-regreso .gr-card{position:relative;isolation:isolate;box-sizing:border-box;width:min(390px,100%);max-height:calc(100dvh - 24px);overflow:auto;border:2px solid #a765e8;border-radius:26px;background:radial-gradient(ellipse at 50% 32%,#643393 0%,#2d174c 44%,#170e2c 86%);box-shadow:0 0 32px #a246d34d,inset 0 0 0 3px #fff1,0 18px 50px #000b;padding:16px 18px 12px;text-align:center;color:white}
#popTeleNov.gya-regreso .gr-close{position:absolute;z-index:2;right:9px;top:9px;border:1px solid #c89aff66;background:#200d40aa;color:white;width:34px;height:34px;border-radius:50%;font-size:18px;cursor:pointer}
#popTeleNov.gya-regreso .gr-title{font-size:clamp(21px,6vw,29px)!important;line-height:1.08;font-weight:950;margin:8px 12px 0!important;color:#ffdc64;letter-spacing:-.5px;text-shadow:0 3px #743718,0 0 16px #f6ad4166}
#popTeleNov.gya-regreso .gr-art{height:clamp(126px,26dvh,205px);position:relative;display:grid;place-items:center;margin:4px auto 0;max-width:330px}
#popTeleNov.gya-regreso .gr-glow{position:absolute;inset:5% 10%;border-radius:50%;background:repeating-conic-gradient(from 0deg,#f8baff20 0deg 10deg,transparent 10deg 25deg);mask-image:radial-gradient(ellipse,#000,transparent 72%)}
#popTeleNov.gya-regreso .gr-game{position:relative;width:52%;height:82%;object-fit:contain;z-index:1;filter:drop-shadow(0 8px 8px #10041b) drop-shadow(0 0 14px #d2a4ff66)}
#popTeleNov.gya-regreso .gr-trophy,#popTeleNov.gya-regreso .gr-coins{position:absolute;bottom:5%;width:25%;height:49%;object-fit:contain;filter:drop-shadow(0 6px 5px #120821);z-index:2}
#popTeleNov.gya-regreso .gr-trophy{left:2%;transform:rotate(-10deg)}#popTeleNov.gya-regreso .gr-coins{right:2%;transform:rotate(9deg)}
#popTeleNov.gya-regreso .gr-star{position:absolute;color:#ffd952;font-size:25px;text-shadow:0 0 14px #ffb928;line-height:1}#popTeleNov.gya-regreso .gr-s1{left:12%;top:10%}#popTeleNov.gya-regreso .gr-s2{right:12%;top:6%}#popTeleNov.gya-regreso .gr-s3{right:28%;top:0%;font-size:15px}
#popTeleNov.gya-regreso .gr-streak{font-size:clamp(15px,4.5vw,19px);font-weight:800;margin:3px 0 2px;color:#e5d0ff}
#popTeleNov.gya-regreso .gr-name{font-size:clamp(22px,6vw,30px);font-weight:950;color:#ffdf70;line-height:1.12;margin:0 0 10px;text-shadow:0 2px #6e3113}
#popTeleNov.gya-regreso .gr-copy{font-size:.96rem!important;color:#f3e9ff;margin:0 0 16px!important;line-height:1.25}
#popTeleNov.gya-regreso .gr-play{display:block;width:100%;border:1px solid #ff87cc;border-radius:16px;background:linear-gradient(#ff4ea7,#df127a);box-shadow:0 5px 0 #7e1256,0 0 18px #fa329744;padding:14px 10px;color:#fff;font-size:1.04rem;font-weight:900;cursor:pointer}
#popTeleNov.gya-regreso .gr-no{border:0;background:transparent;color:#cebbdf;font-size:.92rem;margin:13px 0 0;padding:4px 14px;cursor:pointer}
@media(max-height:480px){#popTeleNov.gya-regreso .gr-art{height:105px}#popTeleNov.gya-regreso .gr-card{padding:10px 14px}#popTeleNov.gya-regreso .gr-title{font-size:20px!important}#popTeleNov.gya-regreso .gr-copy{margin-bottom:8px!important}#popTeleNov.gya-regreso .gr-play{padding:8px}}
`;
      c.innerHTML=`<div class="gr-card" role="dialog" aria-modal="true" aria-labelledby="gr-titulo">
        <button type="button" class="gr-close" data-cerrar aria-label="${tr("Cerrar","Close")}">✕</button>
        <h2 id="gr-titulo" class="gr-title">${tr("¡Qué bueno tenerte de vuelta!","Great to have you back!")}</h2>
        <div class="gr-art" aria-hidden="true"><div class="gr-glow"></div><span class="gr-star gr-s1">✦</span><span class="gr-star gr-s2">✧</span><span class="gr-star gr-s3">✦</span>
          <img class="gr-game" alt=""><img class="gr-trophy" src="assets/quien-soy/trofeo.webp" alt=""><img class="gr-coins" src="assets/mini/shop/monedas-3.webp" alt=""></div>
        <div class="gr-streak">${nombre?tr("Continuá tu racha en","Keep your streak going in"):tr("Continuá tu racha","Keep your streak going")}</div>
        <div class="gr-name"></div><p class="gr-copy">${tr("Cumplí tu objetivo diario y canjeá tus monedas.","Complete your daily goal and claim your coins.")}</p>
        <button type="button" class="gr-play" data-jugar></button><button type="button" class="gr-no" data-no>${tr("Ahora no","Not now")}</button>
      </div>`;
      c.querySelector(".gr-game").src=arte;
      c.querySelector(".gr-name").textContent=nombre||"Girá y Adiviná";
      c.querySelector("[data-jugar]").textContent=nombre?tr("▶ Jugar "+nombre,"▶ Play "+nombre):tr("▶ Elegir un juego","▶ Pick a game");
      const cerrar=()=>{c.remove();st.remove();};
      c.querySelector("[data-cerrar]").onclick=cerrar;c.querySelector("[data-no]").onclick=cerrar;c.onclick=e=>{if(e.target===c)cerrar();};
      c.querySelector("[data-jugar]").onclick=()=>{cerrar();if(ext&&window.Extensiones)window.Extensiones.abrirJuego(ext.id);else if(principal)document.getElementById(principal)?.click();else window.Extensiones?.abrirLobby();};
      document.head.appendChild(st);document.body.appendChild(c);
    }
    function mostrar(){
      const c=document.createElement("div");c.id="popTeleNov";
      /* 07/12/2026 (Gonzalo, mejorar el 9 %): primero jugar ya en el celu con un toque; la tele abajo y más chica.
         El video es chico y se baja recién después de mostrar el cartel. */
      try{window.GyaPromoConsola?.paso("popup");}catch(e){}
      c.innerHTML=`<div class="ptn-caja" role="dialog" aria-label="¿Jugamos?">
        <button type="button" class="ptn-x" aria-label="Cerrar">✕</button>
        <h2 class="ptn-tit">🎮 ¿Jugamos una ya?</h2>
        <button type="button" class="ptn-ya" data-prueba="tutti-frutti"><img src="logo-tutti-frutti.svg" alt=""><span><b>▶ Jugar ya</b><small>Tutti Frutti contra la máquina</small></span></button>
        <div class="ptn-otros"><small>O elegí otro:</small><div class="ptn-juegos">${PRUEBA_TELE.filter(j=>j.id!=="tutti-frutti").map(j=>`<button type="button" data-prueba="${j.id}"><img src="${j.logo}" alt=""><span>${j.n}</span></button>`).join("")}</div></div>
        <div class="ptn-tele"><div class="ptn-vid"><video muted playsinline loop preload="none"></video><button type="button" class="ptn-son" aria-label="Activar sonido">🔇</button></div>
          <div><b>📺 También se juega en la tele</b><p>La ruleta, el Rosco y más en pantalla gigante. Cada uno con su celu.</p>
          <button type="button" class="ptn-si">📺 Jugar en la tele</button><button type="button" class="ptn-inst">📲 ¿Cómo la instalo?</button></div></div>
        <button type="button" class="ptn-no">Ahora no</button></div>`;
      const st=document.createElement("style");st.textContent=`#popTeleNov{position:fixed;inset:0;z-index:99999;background:#0009;display:flex;align-items:center;justify-content:center;padding:14px;animation:ptnIn .25s ease}
#popTeleNov .ptn-caja{position:relative;width:min(360px,100%);max-height:96vh;overflow:auto;background:linear-gradient(#2a1745,#160B24);border:2px solid #F5B30188;border-radius:22px;padding:12px 12px 14px;text-align:center;color:#fff;box-shadow:0 18px 50px #000c}
#popTeleNov .ptn-tit{font-size:1.45rem!important;margin:4px 30px 10px!important}
#popTeleNov .ptn-ya{display:flex;align-items:center;gap:12px;width:100%;border:0;border-radius:18px;padding:12px 14px;background:linear-gradient(#ff3d96,#E5197C);color:#fff;box-shadow:0 5px 0 #8a0f4b;text-align:left;cursor:pointer;animation:ptnLate 1.6s ease-in-out infinite}
#popTeleNov .ptn-ya img{width:58px;height:58px;border-radius:14px;background:#fff2}#popTeleNov .ptn-ya b{display:block;font-size:1.45rem;line-height:1.1}#popTeleNov .ptn-ya small{font-size:.95rem;opacity:.95}
@keyframes ptnLate{50%{transform:scale(1.03)}}
#popTeleNov .ptn-otros{margin:12px 0 10px}#popTeleNov .ptn-otros>small{display:block;color:#cbbfd8;margin-bottom:6px}
#popTeleNov .ptn-tele{display:flex;gap:10px;align-items:center;text-align:left;padding:10px;border:1px solid #ffffff22;border-radius:14px;background:#0003}
#popTeleNov .ptn-tele b{color:#F5B301;font-size:.95rem}#popTeleNov .ptn-tele p{font-size:.8rem!important;margin:3px 0 6px!important}
#popTeleNov .ptn-tele .ptn-si,#popTeleNov .ptn-tele .ptn-inst{padding:8px!important;font-size:.85rem!important;margin-top:5px}
#popTeleNov .ptn-vid{position:relative;flex:none;width:30%;border-radius:12px;overflow:hidden;background:#000;aspect-ratio:9/16}
#popTeleNov video{width:100%;height:100%;object-fit:cover;display:block}
#popTeleNov .ptn-son{position:absolute;right:4px;bottom:4px;width:30px;height:30px;font-size:14px!important;border-radius:50%;border:0;background:#000a;color:#fff;font-size:18px}
#popTeleNov .ptn-x{position:absolute;right:8px;top:8px;z-index:2;width:34px;height:34px;border-radius:50%;border:0;background:#000a;color:#fff;font-size:16px}
#popTeleNov h2{margin:10px 0 4px;font-size:1.2rem;color:#F5B301}
#popTeleNov p{margin:0 0 10px;font-size:.92rem;color:#E4D8EB}
#popTeleNov .ptn-si{display:block;width:100%;border:0;border-radius:14px;padding:13px;font:800 1.05rem inherit;background:linear-gradient(#ff3d96,#E5197C);color:#fff;box-shadow:0 4px 0 #8a0f4b}
#popTeleNov .ptn-inst{display:block;width:100%;margin-top:8px;border:2px solid #3ddc84;border-radius:14px;padding:11px;font:800 .98rem inherit;background:#123a2a;color:#3ddc84}
#popTeleNov .ptn-prob{margin:0 0 10px;padding:8px;border:1px solid #F5B30155;border-radius:14px;background:#0003}#popTeleNov .ptn-prob b{display:block;font-size:.88rem;color:#ffe08a;margin-bottom:6px}#popTeleNov .ptn-juegos{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#popTeleNov .ptn-juegos button{border:0;border-radius:12px;background:#3a2456;color:#fff;padding:6px 2px;font:800 .7rem inherit;display:flex;flex-direction:column;align-items:center;gap:3px}#popTeleNov .ptn-juegos img{width:42px;height:42px;object-fit:contain}
#popTeleNov .ptn-no{margin-top:8px;border:0;background:none;color:#cbbfd8;font-size:.9rem;padding:6px}
@keyframes ptnIn{from{opacity:0}to{opacity:1}}`;
      document.head.appendChild(st);document.body.appendChild(c);
      const v=c.querySelector("video"),son=c.querySelector(".ptn-son");
      setTimeout(()=>{try{if(!document.body.contains(v))return;v.src="assets/tele/video-tele-inicio.mp4";v.play().catch(()=>{});}catch(e){}},1500);
      son.onclick=()=>{v.muted=!v.muted;son.textContent=v.muted?"🔇":"🔊";if(!v.muted){v.currentTime=0;v.play().catch(()=>{});}};
      const cerrar=()=>{try{v.pause();}catch(e){}c.remove();st.remove();};
      c.querySelector(".ptn-x").onclick=cerrar;c.querySelector(".ptn-no").onclick=cerrar;
      c.onclick=e=>{if(e.target===c)cerrar();};
      c.querySelector(".ptn-si").onclick=()=>{cerrar();compartirPantalla();};
      c.querySelector(".ptn-inst").onclick=()=>{cerrar();compartirPantalla("instalar");};
      c.querySelectorAll("[data-prueba]").forEach(b=>b.onclick=()=>{cerrar();probarJuegoTele(b.dataset.prueba,true);});
    }
  }
  function popupNovedadTele(){
    if(!campanaHuevoActiva()){popupInicioHabitual();return;}
    const key="gya_popup_huevo_20261208_dia";
    const day=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
    const enabled=()=>day()<="2026-12-13";
    const eligible=()=>{try{return enabled()&&localStorage.getItem(key)!==day();}catch(e){return false;}};
    if(esTele||esCel||!eligible()||inicioPopupTimer||document.getElementById("popTeleNov"))return;
    // No interceptar enlaces de partida, invitaciones ni campañas explícitas.
    try{if([...P.keys()].some(k=>/^(ext|amigo|tv|tele|tutti|sala|probar|revisar|rosa|cap|trucoSolo|tvhost|probarperfil|probarplay|probaractualizar)$/.test(k)))return;}catch(e){}
    let n=0;
    const timer=inicioPopupTimer=setInterval(()=>{
      const stop=()=>{clearInterval(timer);inicioPopupTimer=0;};
      if(++n>120||!eligible()){stop();return;}
      const b=document.getElementById("btnTeleCast"),setup=document.getElementById("setup"),pp=document.getElementById("pantPerfil"),ext=document.getElementById("extShell");
      if(!b||b.offsetParent===null||!setup||setup.offsetParent===null||document.hidden||document.documentElement.classList.contains("cargando")||document.body.classList.contains("ext-abierta")||(ext&&!ext.hidden)||(pp&&pp.style.display==="block")||(typeof perfilExiste==="function"&&!perfilExiste())||document.querySelector("dialog[open],.capa.ver,#capaBienvenidaTV.ver,#rosaCapa,#popTeleNov"))return;
      stop();
      const tr=(es,en)=>typeof gyaT==="function"?gyaT(es,en):es;
      const c=document.createElement("div");c.id="popTeleNov";c.className="gya-huevo-novedad";
      const st=document.createElement("style");st.textContent=`
#popTeleNov.gya-huevo-novedad{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;padding:12px;box-sizing:border-box;background:#10051bce}
#popTeleNov .gh-card{position:relative;width:min(390px,100%);max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;padding:18px 18px 12px;border:2px solid #aa64e9;border-radius:26px;background:radial-gradient(ellipse at 50% 30%,#643393,#2d174c 52%,#170e2c);box-shadow:0 0 25px #a246d344;text-align:center;color:white}
#popTeleNov .gh-close{position:absolute;right:9px;top:9px;z-index:2;border:1px solid #fff4;border-radius:50%;width:34px;height:34px;background:#200d40;color:white;padding:0;font-size:17px}
#popTeleNov .gh-nov{color:#ffdf70;font-size:13px;font-weight:900;letter-spacing:2px}
#popTeleNov .gh-title{font-size:28px!important;font-weight:950;color:#ffdc64;margin:5px 0;text-shadow:0 3px #743718}
#popTeleNov .gh-art{position:relative;margin:8px auto;height:clamp(110px,26dvh,205px);display:grid;place-items:center;background:radial-gradient(ellipse,#a45adb44,transparent 72%)}
#popTeleNov .gh-art img{width:100%;height:100%;max-width:240px;object-fit:contain;filter:drop-shadow(0 6px 9px #13051d)}
#popTeleNov .gh-art span{position:absolute;color:#ffe16b;font-size:30px;pointer-events:none}
#popTeleNov .gh-e1{left:3%;bottom:8%;transform:rotate(-15deg)}#popTeleNov .gh-e2{right:3%;bottom:16%}
#popTeleNov .gh-name{font-size:25px;font-weight:950;line-height:1.1;color:#ffdf70}
#popTeleNov .gh-desc{font-size:15px!important;line-height:1.4;color:#f3e9ff;margin:10px 0}
#popTeleNov .gh-tv{padding:10px 6px;background:#120b2777;border:1px solid #fff3;border-radius:14px;margin:10px 0}
#popTeleNov .gh-tv b{display:block;color:#ffdc64;font-size:17px;margin-top:3px}
#popTeleNov .gh-tv p{font-size:13px!important;color:#dfcbea;margin:5px 0 0}
#popTeleNov .gh-available{font-size:13px!important;color:#ded0eb;margin:0 0 12px}
#popTeleNov .gh-play{display:block;width:100%;border:1px solid #ff87cc;border-radius:15px;padding:13px;background:linear-gradient(#ff4ea7,#df127a);box-shadow:0 5px 0 #7e1256;color:white;font-size:19px;font-weight:900}
#popTeleNov .gh-no{border:0;background:transparent;color:#cebbdf;margin-top:12px;font-size:14px;padding:6px}
@media(max-height:500px){#popTeleNov .gh-card{padding:10px 14px}#popTeleNov .gh-art{height:85px}#popTeleNov .gh-title{font-size:20px!important}#popTeleNov .gh-name{font-size:21px}#popTeleNov .gh-desc{margin:4px 0;font-size:13px!important}#popTeleNov .gh-tv{padding:4px;margin:5px 0}#popTeleNov .gh-play{padding:8px}}
`;
      c.innerHTML='<div class="gh-card" role="dialog" aria-modal="true" aria-labelledby="gh-title"><button class="gh-close" type="button" data-close aria-label="'+tr("Cerrar","Close")+'">✕</button><div class="gh-nov">🔥 '+tr("¡NOVEDAD!","NEW!")+'</div><h2 class="gh-title" id="gh-title">'+tr("¡Nuevo juego!","New game!")+'</h2><div class="gh-art"><span class="gh-e1">🥚</span><img src="'+(window.GYA_RU?"logo-agarrame-un-huevo-ru.png":"logo-agarrame-un-huevo-v2.png")+'" alt="'+tr("¡Agárrame un huevo!","Catch an Egg!")+'"><span class="gh-e2">🥚</span></div><div class="gh-name">¡Agárrame un huevo!</div><p class="gh-desc">'+tr("¡Las gallinas se escaparon!<br>6 mapas y un millón de huevos.<br><b>¿Te animás a juntarlos todos?</b>","The chickens escaped!<br>6 maps and a million eggs.<br><b>Can you collect them all?</b>")+'</p><div class="gh-tv"><div style="font-size:26px">📺 🎮</div><b>'+tr("¡Imaginate jugarlo en tu TV!","Imagine playing on your TV!")+'</b><p>'+tr("Tu celular se convierte en el mando.","Your phone becomes the controller.")+'</p></div><p class="gh-available">'+tr("Disponible en TV, PC y «Jugá más juegos».","Available on TV, PC and More Games.")+'</p><button class="gh-play" type="button" data-play>'+tr("▶ ¡Jugar ahora!","▶ Play now!")+'</button><button class="gh-no" type="button" data-no>'+tr("Ahora no","Not now")+'</button></div>';
      const close=()=>{c.remove();st.remove();};
      c.querySelector("[data-close]").onclick=close;c.querySelector("[data-no]").onclick=close;c.onclick=e=>{if(e.target===c)close();};
      c.querySelector("[data-play]").onclick=()=>{close();if(window.Extensiones?.abrirJuego)window.Extensiones.abrirJuego("agarrame-un-huevo");else location.href="agarrame-un-huevo.html?v=1.28-balance1125";};
      try{localStorage.setItem(key,day());}catch(e){return;}
      document.head.append(st);document.body.append(c);
    },1000);
  }
  /* Probar un juego de la tele en el celular (05/12/2026, Gonzalo: el que llega del video de la tele prueba uno ya,
     contra la máquina en nivel medio, y queda como «partida» con nivel para que vuelva). */
  const PRUEBA_TELE=[{id:"tutti-frutti",n:"Tutti Frutti",logo:"logo-tutti-frutti.svg"},{id:"palabra-secreta",n:"Palabra Secreta",logo:"logo-palabra-secreta.svg"},{id:"rosco-rioplatense",n:"El Rosco",logo:"logo-rosco-rioplatense.svg"},{id:"ahorcado-rioplatense",n:"Ahorcado",logo:"logo-ahorcado-rioplatense.svg"}];
  const K_PRUEBA="gya_prueba_tele";
  function leerPrueba(){try{return JSON.parse(localStorage.getItem(K_PRUEBA)||"null");}catch(e){return null;}}
  function probarJuegoTele(id,nuevo){const j=PRUEBA_TELE.find(x=>x.id===id);if(!j||!window.Extensiones)return;
    let pr=leerPrueba();if(nuevo||!pr||pr.id!==id)pr={id,nivel:1};else pr.nivel=(pr.nivel||1)+1;pr.t=Date.now();try{localStorage.setItem(K_PRUEBA,JSON.stringify(pr));}catch(e){}
    try{window.GyaPromoConsola?.probo(id);}catch(e){}
    /* Mientras prueba, que no le salte encima el cartel de Google Play (sale en otra visita). */
    try{sessionStorage.setItem("gya_aviso_play_web","1");}catch(e){}
    Extensiones.abrirJuego(id);vigilarFinPrueba();
    /* Tutti Frutti: directo contra la máquina en nivel normal (medio). */
    if(id==="tutti-frutti"){let k=0;const t=setInterval(()=>{const b=document.getElementById("tfBots");if(++k>40){clearInterval(t);return;}if(!b||b.offsetParent===null)return;clearInterval(t);b.click();setTimeout(()=>{const m=document.querySelector('.tf-modos [data-m="normal"]');if(m)m.click();},150);},150);}}
  /* 07/12/2026 (mejorar el 9 %): al salir del juego de prueba, si no tiene perfil, se le ofrece guardar su
     progreso en ese momento (como en Doña Rosa). Una vez por visita; «Ahora no» no bloquea nada. */
  let vigilando=0;
  function vigilarFinPrueba(){clearInterval(vigilando);let abierto=false,n=0;
    vigilando=setInterval(()=>{const e=document.getElementById("extShell");if(++n>3600){clearInterval(vigilando);return;}
      const ve=!!e&&!e.hidden;if(ve){abierto=true;return;}if(!abierto)return;clearInterval(vigilando);
      try{window.GyaPromoConsola?.paso("fin");}catch(x){}
      let tiene=true;try{tiene=typeof perfilExiste==="function"&&perfilExiste();}catch(x){}
      if(tiene||sessionStorage.getItem("gya_pidio_perfil"))return;try{sessionStorage.setItem("gya_pidio_perfil","1");}catch(x){}
      setTimeout(pedirPerfilPrueba,600);},500);}
  function pedirPerfilPrueba(){try{window.GyaPromoConsola?.paso("pidio");}catch(x){}
    const c=document.createElement("div");c.id="popGuardar";
    c.innerHTML='<div style="position:fixed;inset:0;z-index:99999;background:#0009;display:flex;align-items:center;justify-content:center;padding:16px"><div style="width:min(340px,100%);background:linear-gradient(#2a1745,#160B24);border:2px solid #F5B301;border-radius:22px;padding:20px 16px;text-align:center;color:#fff;font-family:inherit">'
      +'<div style="font-size:54px">🎉</div><h2 style="margin:4px 0 6px;color:#F5B301">¡Buena partida!</h2><p style="margin:0 0 14px;color:#E4D8EB">¿Guardamos tu progreso? Elegí nombre y avatar en 10 segundos y seguí sumando niveles.</p>'
      +'<button type="button" data-si style="display:block;width:100%;border:0;border-radius:14px;padding:13px;font:800 1.05rem inherit;background:linear-gradient(#ff3d96,#E5197C);color:#fff;box-shadow:0 4px 0 #8a0f4b">💾 Guardar mi progreso</button>'
      +'<button type="button" data-no style="margin-top:10px;border:0;background:none;color:#cbbfd8;font-size:.95rem;padding:6px">Ahora no, sigo jugando</button></div></div>';
    document.body.appendChild(c);
    c.querySelector("[data-no]").onclick=()=>c.remove();
    c.querySelector("[data-si]").onclick=()=>{c.remove();try{abrirPerfil();}catch(x){}};}
  /* Al volver: «▶ Seguí tu partida: Rosco · Nivel 2». */
  function avisoPartidaPrueba(){if(campanaHuevoActiva())return;const pr=leerPrueba();if(!pr||Date.now()-pr.t<20*60000)return;const j=PRUEBA_TELE.find(x=>x.id===pr.id);if(!j)return;
    /* Espera a que pasen los carteles de inicio (bienvenida, tele) y que la pantalla quede libre 3 s seguidos. */
    let n=0,libre=0;const t=setInterval(()=>{const b=document.getElementById("btnTeleCast");if(++n>60){clearInterval(t);return;}
      if(!b||b.offsetParent===null||document.hidden||document.querySelector("#popTeleNov,dialog[open],.capa.ver,#rosaCapa,#capaPlayWeb.ver")){libre=0;return;}if(++libre<3)return;clearInterval(t);
      const a=document.createElement("button");a.type="button";a.id="seguiPrueba";a.innerHTML=`<img src="${j.logo}" alt=""><span>▶ Seguí tu partida<br><b>${j.n} · Nivel ${(pr.nivel||1)+1}</b></span><i aria-label="Cerrar">✕</i>`;
      a.style.cssText="position:fixed;left:50%;bottom:calc(84px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9998;display:flex;align-items:center;gap:10px;max-width:92vw;padding:8px 14px 8px 8px;border:2px solid #F5B301;border-radius:16px;background:#2a1745;color:#fff;font:700 .9rem system-ui,sans-serif;text-align:left;box-shadow:0 8px 24px #000a";
      a.querySelector("img").style.cssText="width:44px;height:44px;object-fit:contain";a.querySelector("i").style.cssText="font-style:normal;opacity:.7;margin-left:6px;padding:4px";
      a.onclick=e=>{a.remove();if(e.target.tagName==="I")return;probarJuegoTele(pr.id,false);};document.body.appendChild(a);setTimeout(()=>a.remove(),20000);},1000);}
  window.Tele={abrir,salir,compartirPantalla,_podio:podioTele,mostrarInicio:popupNovedadTele};
  if(!esTele&&!esCel&&P.get("tvhost")==="1"&&P.get("avisar")&&P.get("puente")!=="1")avisarRuleta(String(P.get("avisar")).toUpperCase());
  if(P.get("trucoSolo")!=="1"&&!esTele&&!esCel){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",prepararBotonCast);else prepararBotonCast();return;}
  silenciarApp();
  if(P.get("trucoSolo")!=="1")document.documentElement.classList.add("tele-modo");
  /* 04/12/2026 (Gonzalo: con el celular como tele, al tocar la pantalla se elegía un juego sin querer): si esta tele
     está dentro de tele/pantalla.html, los toques no eligen nada; se juega desde los controles. */
  try{if(window.parent!==window&&/\/tele\/pantalla\.html$/.test(window.parent.location.pathname))document.documentElement.classList.add("tele-en-celu");}catch(e){}
  if(P.get("teleespejo")==="1")document.documentElement.classList.add("tele-espejo");
  /* 14/12/2026 (Gonzalo: «cuando soy la tele y también juego, casi ningún empezar partida anda»): con el celu de costado
     los botones de empezar quedaban fuera de la pantalla. En ese modo, si un botón de empezar no se ve, se repite en una
     barra fija abajo que toca el botón original. */
  if(P.get("teleespejo")==="1")setInterval(()=>{
    const r=document.getElementById("teleCel");let bar=document.getElementById("tlBarraEmp");
    const RX=/^\s*(▶|¡Empezar|¡A jugar|🔄 Jugar otra vez|Jugar otra vez)|\d+ malas y \d+ buenas/;
    const esconder=()=>{if(bar){bar.remove();}if(r)r.style.paddingBottom="";};
    if(!r||document.querySelector("[data-tiro-tuto],[data-sapo-tuto]")){esconder();return;}
    const H=innerHeight,orig=[...r.querySelectorAll("button")].filter(b=>!b.closest("#tlBarraEmp")&&!b.disabled&&b.offsetParent&&RX.test(b.textContent||""));
    const fuera=orig.filter(b=>{const q=b.getBoundingClientRect();return q.bottom>H-(bar?bar.offsetHeight:0)-2||q.top<0;});
    if(!fuera.length&&!(bar&&orig.some(b=>b.getBoundingClientRect().bottom>H-bar.offsetHeight-2))){esconder();return;}
    const lista=(fuera.length?fuera:orig).map(b=>(b.textContent||"").trim()),sig=lista.join("|");
    if(!bar||bar.parentNode!==r){bar=document.createElement("div");bar.id="tlBarraEmp";bar.style.cssText="position:fixed;left:0;right:0;bottom:0;z-index:70;display:flex;gap:8px;padding:8px 12px max(8px,env(safe-area-inset-bottom));background:#160B24F2;border-top:2px solid #F5B301";r.appendChild(bar);}
    if(bar.dataset.sig!==sig){bar.dataset.sig=sig;bar.innerHTML="";lista.forEach(t=>{const b=document.createElement("button");b.type="button";b.className="tl-boton tl-oro";b.style.cssText="flex:1;margin:0";b.textContent=t;
      b.onclick=()=>{const o=[...r.querySelectorAll("button")].find(x=>!x.closest("#tlBarraEmp")&&!x.disabled&&(x.textContent||"").trim()===t);if(o)o.click();};bar.appendChild(b);});}
    r.style.paddingBottom=(bar.offsetHeight+16)+"px";
  },400);

  /* =====================================================================
     TELE (anfitrión): tiene el estado y lo manda a los celulares.
     ===================================================================== */
  /* QR para unirse desde el celular (30/10/2026): lleva a girayadivina.com/tele/?codigo=XXXXX con el código ya puesto.
     Usa lib/qrcode-generator.js (MIT, guardado en el repo); se carga solo en la tele y, si falla, queda el código escrito. */
  let qrLib=null,qrCache={};
  function cargarQR(alListo){
    if(window.qrcode){qrLib=window.qrcode;return;}if(qrLib==="cargando")return;qrLib="cargando";
    const sc=document.createElement("script");sc.src="lib/qrcode-generator.js?v=1";sc.onload=()=>{qrLib=window.qrcode||null;alListo&&alListo();};sc.onerror=()=>{qrLib=null;};document.head.appendChild(sc);
  }
  function qrSala(cod,vincular){const ck=cod+(vincular?"v":"");
    if(qrCache[ck])return qrCache[ck];
    if(typeof qrLib!=="function")return "";
    try{const url=new URL("tele/?codigo="+cod+(vincular?"&vincular=1":""),location.href).href;const q=qrLib(0,"M");q.addData(url);q.make();
      qrCache[ck]=q.createSvgTag({cellSize:4,margin:3,scalable:true});}catch(e){return "";}
    return qrCache[ck];
  }
  function iniciarTele(){
    despierta();
    let cod="";
    const pedido=(P.get("cod")||"").toUpperCase();if(pedido.length===5&&[...pedido].every(c=>CHARS.includes(c))){cod=pedido;try{localStorage.setItem("gya_tele_codigo",cod);}catch(e){}}
    if(!cod)try{const guardado=localStorage.getItem("gya_tele_codigo")||"";if(guardado.length===5&&[...guardado].every(c=>CHARS.includes(c)))cod=guardado;}catch(e){}
    if(!cod){cod=Array.from({length:5},()=>CHARS[Math.floor(Math.random()*CHARS.length)]).join("");try{localStorage.setItem("gya_tele_codigo",cod);}catch(e){}}
    const T={cod,fase:"menu",jug:[],mando:null,juego:null,g:null,sel:0,sacados:new Set()};
    versionTele.mostrar=()=>T.jug.some(j=>sinTilde(String(j.n||"").trim())==="GONZALO")||(()=>{try{const c=cuentaTV();return!!c&&sinTilde(String(c.n||"").trim())==="GONZALO";}catch(e){return false;}})();
    // Beta limitada al nombre Vale en el mando de esta sala TV (compatible con clientes anteriores).
    const esValeTiro=j=>!!j&&["VALE","GONZALO"].includes(sinTilde(String(j.n||"").trim()));
    const puedeTiro=()=>esValeTiro(T.jug.find(j=>j.pid===T.mando));
    /* 05/12/2026 (Gonzalo): Tiro al blanco, El Sapo y Penales son para todos; siguen en prueba Reloj Mental y Atrapá el Barril. */
    /* 22/12/2026 (Gonzalo): Reloj Mental para todos. */const soloVale=id=>id==="barril"||id==="huevo";
    /* 15/12/2026 (Gonzalo): Truco, Tiro al blanco, El Sapo y Duelo de Conocimiento en la tele solo para Gonzalo. */
    const soloGonz=id=>/* Truco para todos en la tele desde el 24/12/2026 */id==="tiro"||id==="sapo"||id==="duelo",esGonzJ=j=>!!j&&sinTilde(String(j.n||"").trim())==="GONZALO",puedeGonz=id=>esGonzJ(T.jug.find(j=>j.pid===T.mando))||(id==="papa"&&(T.jug.some(esGonzJ)||esGonzJ(cuentaTV())||(typeof esGonzalo==="function"&&esGonzalo())||(typeof esGonzaloGuardado==="function"&&esGonzaloGuardado()))),bloqueado=id=>id==="huevo"/* 23/12/2026 (Gonzalo): Agarrame un huevo oculto en la tele para todos hasta arreglarlo (en la tele queda trabado). */||(soloVale(id)&&!puedeTiro())||(soloGonz(id)&&!puedeGonz(id));
    const noEs=()=>window.GYA_IDIOMA==="en"||window.GYA_RU||(window.GyaRuMenuActive&&window.GyaRuMenuActive());
    const juegosSala=()=>JUEGOS.filter(j=>!bloqueado(j.id)&&!(j.id==="truco"&&noEs())).map(j=>j.id==="impostor-trivia"?{...j,nombre:window.ImpostorIdioma?.t(j.nombre)??j.nombre,desc:window.ImpostorIdioma?.t(j.desc)??j.desc,icono:["en","ru"].includes(window.ImpostorIdioma?.idioma())?"assets/logos-"+window.ImpostorIdioma.idioma()+"/impostor.webp":j.icono}:j); /* Impostor Trivia para todos en ES/EN/RU */ /* 11/12/2026: Truco solo en español */
    /* ✕ al lado de cada jugador en la tele (29/11/2026, Gonzalo: «eliminar usuarios conectados desde la tele con el
       control»): OK una vez lo marca («¿Sacar?») y OK otra vez (en 4 s) lo saca. */
    function sacarJugador(pid){const j=T.jug.find(x=>x.pid===pid);if(!j)return;T.jug=T.jug.filter(x=>x.pid!==pid);T.sacados.add(pid);
      if(T.mando===pid)T.mando=T.jug[0]?T.jug[0].pid:null;if(bloqueado(T.juego))volverMenu();for(let k=0;k<3;k++)setTimeout(()=>mandar({t:"echado",cod,para:pid}),k*300);sonar(300,.12,"sine",.05);pintar();difundir();
      const prim=raiz.querySelector(".tl-sacar")||raiz.querySelector(".tl-tarjeta:not([disabled])");if(prim)prim.focus({preventScroll:true});}
    const raiz=document.createElement("div");raiz.id="teleTV";raiz.className="tl-tv";document.body.appendChild(raiz);
    /* «⟵ Menú» siempre a mano en la tele, también con el control (29/11/2026, prueba de Vale): OK una vez lo
       arma y OK otra vez (en 4 s) vuelve al menú de juegos, para no salir de un juego por error. */
    const volverTV=document.createElement("button");volverTV.type="button";volverTV.className="tl-volver-tv";volverTV.hidden=true;document.body.appendChild(volverTV);
    let volverArmado=0,volverT=null;
    const itTvTxt=v=>T.juego==="impostor-trivia"?(window.ImpostorIdioma?.t(v)??v):v;
    const volverTexto=()=>{volverArmado=0;clearTimeout(volverT);volverTV.textContent=itTvTxt("⟵ Menú de juegos");volverTV.classList.remove("tl-volver-armado");};volverTexto();
    volverTV.onclick=()=>{if(volverArmado&&Date.now()-volverArmado<4000){volverTexto();volverMenu();return;}
      volverArmado=Date.now();volverTV.textContent=itTvTxt("OK otra vez para volver al menú");volverTV.classList.add("tl-volver-armado");clearTimeout(volverT);volverT=setTimeout(volverTexto,4000);};
    let timerJuego=null,ultimoTic=0;
    const mandar=m=>{if(red)red.mandar(m);};
    /* 24/12/2026 (Gonzalo: «los juegos que tengan preguntas, que tengan que hablar, salen por el celu»): vale para TODOS los juegos de la tele
       que leen con la voz del navegador (100 Rioplatenses, Duelo de Conocimiento —su iframe habla con la voz de esta página—, etc.). El Rosco lo hace
       aparte (T.vozCel, abre el micrófono al terminar) y la Trivia ya la lee el celular. Antes:
       en 100 Rioplatenses la voz que lee (speechSynthesis, la del navegador) en la tele no sale; suena en el
       celular del que tiene el control, como el Rosco y la Trivia. La tele la sigue leyendo en silencio (volume 0) para no cambiar los tiempos.
       SOLO 100 Rioplatenses: la voz de Giro, la música y los sonidos (grabados) salen bien en la tele y no se tocan. Sin celular, suena en la tele. */
    const vozCienPara=()=>{if(T.fase!=="juego"||T.juego==="impostor-trivia"||T.juego==="rosco")return null;const h=T.jug.filter(j=>!j.espejo);return h.length?(h.find(j=>j.pid===T.mando)||h[0]).pid:null;};
    let vozCienN=0;const vozSes=Math.random().toString(36).slice(2,8);
    if(window.speechSynthesis){const ss=window.speechSynthesis,speak0=ss.speak.bind(ss),cancel0=ss.cancel.bind(ss);
      ss.speak=u=>{try{const para=vozCienPara();if(para){mandar({t:"vozcien",cod,para,s:vozSes,n:++vozCienN,txt:String(u.text||"").slice(0,400),lang:u.lang||"es-UY",rate:u.rate||1,pitch:u.pitch||1});u.volume=0;}}catch(e){}return speak0(u);};
      ss.cancel=()=>{try{const para=vozCienPara();if(para)mandar({t:"vozcien",cod,para,s:vozSes,n:++vozCienN,cx:1});}catch(e){}return cancel0();};}
    /* 24/12/2026 (Gonzalo: «no sale audio, que salga en el celu el Rosco»): el Rosco manda la pista al celular y abre el micrófono
       cuando el celular avisa que terminó de leerla («vozfin»), así no se escucha a sí mismo. */
    T.vozCel=(o,pid)=>{try{const h=T.jug.filter(j=>!j.espejo);if(!h.length)return false;const para=(h.find(j=>j.pid===pid)||h.find(j=>j.pid===T.mando)||h[0]).pid;T.vozCelPara=para;mandar({t:"vozcien",cod,para,s:vozSes,n:++vozCienN,...o});return true;}catch(e){return false;}};
    /* Música de juego en la tele (01/11/2026, Gonzalo: "que los demás tengan su música de juego, sin ser el Rosco").
       Cada juego usa su música de siempre (assets/audio/*-musica.mp3), bajita para no tapar el micrófono de los
       celulares. Se calla mientras habla Giro (presentación), en el podio y en el menú. El Rosco y el Duelo
       (se juegan hablando) no llevan. */
    const MUSICA_TELE={ahorcado:"ahorcado-rioplatense",cien:"cien-rioplatenses",frases:"frases-en-giro",silabario:"silabario-rioplatense",
      memoria:"memoria-en-giro",palabra:"palabra-secreta",puzzle:"puzzle",rueda:"rueda-de-letras",sopa:"sopa-fugaz",tutti:"tutti-frutti",
      quien:"musica-bonus",mimica:"musica-bonus",numero:"musica-bonus",
      /* 23/12/2026 (Gonzalo): la música del Pool también en Impostor Trivia y Penales. */
      "impostor-trivia":"assets/pool/musica.mp3",penales:"assets/pool/musica.mp3",
      /* 23/12/2026 (Gonzalo): también en Duelo de Conocimiento (baja sola mientras se habla al micrófono). */
      duelo:"assets/pool/musica.mp3"};
    let musTele=null,musTeleId="",musPausada=false;const micTele={};
    const fundir=(a,hasta,fin)=>{if(a._t)clearInterval(a._t);a._t=setInterval(()=>{let v=a.volume;v=hasta>v?Math.min(hasta,v+.02):Math.max(hasta,v-.04);try{a.volume=v;}catch(e){}if(v===hasta){clearInterval(a._t);a._t=null;fin&&fin();}},60);};
    setInterval(()=>{
      let id="";
      if(T.fase==="juego"&&T.g&&T.g.cel?.().pantalla!=="numero-voz"&&MUSICA_TELE[T.juego]&&!document.querySelector(".grp-overlay,.grp-apertura,.tl-podio,.tl-rd-presenta"))id=MUSICA_TELE[T.juego];
      const ahora=Date.now();Object.keys(micTele).forEach(k=>{if(micTele[k]<ahora)delete micTele[k];});
      const hablan=Object.keys(micTele).length>0;
      if(id!==musTeleId){
        const viejo=musTele;musTele=null;musTeleId=id;musPausada=false;
        if(viejo)fundir(viejo,0,()=>{try{viejo.pause();}catch(e){}});
        if(!id)return;
        try{const a=new Audio(id.includes("/")?id:"assets/audio/"+(id.startsWith("musica-")?id:id+"-musica")+".mp3");a.loop=true;a.volume=0;musTele=a;
          if(!hablan)a.play().then(()=>{if(musTele===a&&!musPausada)fundir(a,.2);}).catch(()=>{});else musPausada=true;}catch(e){}
        return;}
      if(!musTele)return;
      /* Alguien está hablando al celular: la música baja y se pausa; vuelve donde estaba al terminar. */
      if(hablan&&!musPausada){musPausada=true;const a=musTele;fundir(a,0,()=>{if(musPausada)try{a.pause();}catch(e){}});}
      else if(!hablan&&musPausada){musPausada=false;const a=musTele;a.play().then(()=>{if(musTele===a&&!musPausada)fundir(a,.2);}).catch(()=>{});}
      /* 23/12/2026: en el Duelo, mientras la tele lee la pregunta la música queda bajita para que se entienda. */
      else if(!musPausada&&!musTele.paused&&!musTele._t&&T.juego==="duelo"){let v=false;try{v=speechSynthesis.speaking;}catch(e){}const obj=v?.05:.2;if(Math.abs(musTele.volume-obj)>.01)fundir(musTele,obj);}
    },400);
    let pausaPubTimer=0;
    function pausaPublicidad(){
      const viendo=T.jug.filter(j=>j.anuncio&&Date.now()-j.anuncio<75000);
      let c=document.getElementById("tlPausaPub");
      if(!viendo.length){if(c)c.remove();clearTimeout(pausaPubTimer);return;}
      if(!c){c=document.createElement("div");c.id="tlPausaPub";
        c.style.cssText="position:fixed;inset:0;z-index:2147483600;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#160B24EE;color:#F6EFE2;font-family:'Archivo Black',system-ui,sans-serif;text-align:center";
        document.body.appendChild(c);}
      const en=window.GYA_IDIOMA==="en";
      c.innerHTML='<div style="font-size:clamp(40px,7vw,90px)">⏸</div><div style="font-size:clamp(26px,4vw,52px);color:#F5B301">'+(en?"Ad break… we'll be right back!":"Pausa publicitaria… ¡ya volvemos!")+'</div><div style="font-family:system-ui,sans-serif;font-size:clamp(16px,2vw,26px);opacity:.8"></div>';
      c.lastChild.textContent=(en?"Watching on their phone: ":"Mirando en el celu: ")+viendo.map(j=>j.n).join(", ");
      clearTimeout(pausaPubTimer);pausaPubTimer=setTimeout(pausaPublicidad,5000);
    }
    function estadoCel(){
      if(T.fase==="menu")return{pantalla:"menu",juegos:juegosSala().map(j=>({id:j.id,nombre:j.nombre,ok:j.ok,icono:j.icono,desc:j.desc}))};
      if(T.fase==="ruleta")return{pantalla:"ruleta"};
      if(T.fase==="intro")return{pantalla:"intro",nombre:(JUEGOS.find(j=>j.id===T.juego)||{}).nombre||""};
      if(T.fase==="rosco_modo")return{pantalla:"rosco_modo",jug:T.jug.map(j=>({pid:j.pid,n:j.n}))};
      if(T.fase==="tutti_modo")return{pantalla:"tutti_modo",humanos:humanosTele(T).length};
      if(T.fase==="tutti_cel")return{pantalla:"tutti_cel"};
      if(!T.g)return{pantalla:"menu"};
      return T.g.cel();
    }
    T.avisarVistas=(para,l)=>{const f=()=>mandar({t:"vistas",cod,para,j:"rosco",l});f();setTimeout(f,2500);setTimeout(f,7000);};
    function difundir(){const cel=estadoCel();try{if(T.fase==="juego"&&(cel.pantalla==="fin"||cel.fase==="fin")&&T.juego)window.GyaPinterest?.played("tele-"+T.juego);}catch(_){}mandar({t:"estado",cod,idioma:window.GYA_IDIOMA==="en"?"en":"es",fase:T.fase,juego:T.juego,jug:T.jug.map(j=>({pid:j.pid,n:j.n})),mando:T.mando,cel});}
    function recibir(m){
      if(m.t==="hola"){
        /* Sacado desde la tele con ✕: no vuelve a entrar solo; solo si toca «Volver a entrar» en su celular. */
        if(T.sacados.has(m.pid)){if(!m.reingreso){mandar({t:"echado",cod,para:m.pid});return;}T.sacados.delete(m.pid);}
        const n=limpio(m.n,14)||"Jugador";let j=T.jug.find(x=>x.pid===m.pid),cambio=false;
        /* Repetido (29/11/2026): si entra otro con el mismo nombre y el anterior hace rato que no da señales
           (celular que se reconectó con otra sesión), el viejo se saca solo. */
        if(!j){const viejo=T.jug.find(x=>x.n===n&&Date.now()-(x.visto||0)>12000);if(viejo){T.jug=T.jug.filter(x=>x!==viejo);if(T.mando===viejo.pid)T.mando=null;cambio=true;}}
        if(!j){if(T.jug.length>=8)return;j={pid:m.pid,n,t0:Date.now()};T.jug.push(j);sonar(880,.12,"triangle",.06);cambio=true;}
        if(m.niv&&typeof m.niv==="object"){j.niv=m.niv;if(vincularCuentaTV(j,m.vincular===true||(cuentaPanel&&(j.t0||0)>=cuentaPanelT)))cambio=true;}
        if(j.n!==n){j.n=n;cambio=true;}const pruebaTiro=m.pruebaTiro===true&&sinTilde(n)==="VALE";if(!!j.pruebaTiro!==pruebaTiro){j.pruebaTiro=pruebaTiro;cambio=true;}if(!!j.espejo!==(m.espejo===true)){j.espejo=m.espejo===true;cambio=true;}if(m.pj==="hombre"||m.pj==="mujer")j.pj=m.pj;if(/^avatar-\d{2}$/.test(m.av||""))j.av=m.av;if(Array.isArray(m.vr))j.vr=new Set(m.vr.slice(-3000).map(String));j.visto=Date.now();if(!T.mando||!T.jug.some(x=>x.pid===T.mando)){T.mando=m.pid;cambio=true;}
        if(bloqueado(T.juego)){volverMenu();return;}if(cambio){pintar();difundir();}return;
      }
      const j=T.jug.find(x=>x.pid===m.pid);if(!j)return;j.visto=Date.now();
      /* 15/12/2026: un celular está mostrando un anuncio entre partidas → cartel de pausa en la tele. */
      if(m.t==="accion"&&m.a==="anuncio"){j.anuncio=m.on?Date.now():0;pausaPublicidad();return;}
      if(m.t==="chau"){T.jug=T.jug.filter(x=>x.pid!==m.pid);if(T.mando===m.pid)T.mando=T.jug[0]?T.jug[0].pid:null;
        /* «🚪 Salir de la sala» en el celular (29/11/2026, Vale): si se fueron todos, la tele deja el juego y vuelve al menú con el código. */
        if(bloqueado(T.juego)||(m.salir&&!T.jug.length&&T.fase!=="menu")){volverMenu();return;}pintar();difundir();return;}
      if(m.t==="tomar"){if((soloVale(T.juego)&&!esValeTiro(j))||(soloGonz(T.juego)&&!esGonzJ(j)))return;if(T.juego==="tutti"&&T.g&&!T.g.participa(m.pid))return;T.mando=m.pid;pintar();difundir();return;}
      if(m.t!=="accion")return;
      /* Micrófono de un celular prendido/apagado: la música de la tele se pausa mientras alguien habla. */
      if(m.a==="mic"){if(m.on)micTele[m.pid]=Date.now()+20000;else delete micTele[m.pid];return;}
      const numeroVozAccion=T.fase==="juego"&&T.juego==="numero"&&T.g?.cel?.().pantalla==="numero-voz"&&/^nv_/.test(m.a||"");
      if(m.pid!==T.mando&&!numeroVozAccion&&!(T.fase==="juego"&&((T.juego==="ruleta"&&m.a==="rul")||(T.juego==="impostor-trivia"&&m.a==="itc"&&m.cmd==="resp")||(T.juego==="tutti"&&m.a!=="menu"&&m.a!=="otra"&&m.a!=="siguiente")||(T.juego==="sapo"&&/^sapo_(ready|aim|fire)$/.test(m.a))||(T.juego==="penales"&&/^pen_(pj|listo|zona)$/.test(m.a))||((T.juego==="reloj"||T.juego==="barril")&&m.a==="bt_ya")||(T.juego==="truco"&&/^tr_(carta|canto|resp|mazo|pj)$/.test(m.a))||(T.juego==="duelo"&&/^dc_(voz|listo|pasar|texto)$/.test(m.a))||(T.juego==="quien"&&(m.a==="qs_ok"||m.a==="qs_paso"))||(T.juego==="mimica"&&(m.a==="mm_ok"||m.a==="mm_paso"))||(T.juego==="sopa"&&m.a==="sp_marca")||(T.juego==="cien"&&m.a==="responder")||(T.juego==="palabra"&&m.a==="ps_intento")||(T.juego==="memoria"&&(m.a==="mg_carta"||m.a==="gd_carta"))||(T.juego==="rueda"&&m.a==="rl_palabra")||((T.juego==="silabario"||T.juego==="frases")&&(m.a==="or_resp"||m.a==="or_arma"))||(T.juego==="rosco"&&["responder","pasar","dc_voz","rs_apelar","rs_ver","rs_voto","rs_pausa","rs_reanudar","rs_rev"].includes(m.a))||(T.juego==="puzzle"&&["pz_bajar","pz_mover","pz_soltar","pz_girar","pz_acercar","pz_alejar","pz_encuadrar","pz_guia","pz_imagen"].includes(m.a)))))return;
      if(m.a==="elegir"&&T.fase==="menu"){elegir(String(m.juego||""));return;}
      if(m.a==="rosco_modo"&&T.fase==="rosco_modo"){
        /* De a 2 a 6 (01/11/2026; antes hasta 4): el del control elige con quiénes juega (hasta 5 más). */
        const pedidos=(Array.isArray(m.rivales)?m.rivales:[m.rival]).map(x=>String(x||""));
        const rivales=[...new Set(pedidos)].filter(r=>r!==T.mando&&T.jug.some(j=>j.pid===r)).slice(0,5);
        T.roscoModo=m.modo==="dos"&&rivales.length?{dos:true,rival:rivales[0],rivales}:null;T.roscoListo=true;elegir("rosco");return;}
      if(m.a==="tutti_modo"&&T.fase==="tutti_modo"){const nv=["facil","normal","dificil"].includes(m.nivel)?m.nivel:"normal",n=Math.max(0,Math.min(3,Number(m.n)||0));
        T.tuttiCompu=n?{n,nivel:nv}:null;T.tuttiListo=true;elegir("tutti");return;}
      if(m.a==="menu"){volverMenu();return;}
      if(m.a==="intro_seguir"&&T.fase==="intro"){try{window.GiroRoscoPiloto.avanzar();}catch(e){}return;}
      if(T.g&&T.fase==="juego")T.g.accion(m);
    }
    function elegir(id,revancha){
      const j=juegosSala().find(x=>x.id===id);if(!j||!j.ok)return;
      /* 25/12/2026 (Gonzalo: «en Android TV el Rosco y Duelo de conocimiento que te dejen entrar solo con el cel, así las preguntas
         se transmiten en el cel»): sin un celular en la sala no arrancan; avisa que hay que entrar con el celular. */
      if(soloConCel(id)){avisoSoloCel();return;}
      /* Tutti Frutti (05/12/2026, Gonzalo: «que se pueda jugar contra la máquina con niveles»): primero el del control
         elige si juegan entre ustedes o contra la máquina (fácil/normal/difícil). */
      /* 20/12/2026 (Gonzalo: «todo tiene que ser igual al celular»): con un solo celular que es tele y control a la vez
         (/tele/pantalla.html, solo jugadores espejo), se abre el Tutti Frutti del celular tal cual (categorías, letra,
         carteles, apelar, contra la máquina) a pantalla completa en ese celular. */
      if(id==="tutti"&&T.jug.length&&!T.jug.some(j=>!j.espejo)){cerrarPodio();clearInterval(timerJuego);if(T.g&&T.g.fin)T.g.fin();T.g=null;T.fase="tutti_cel";T.juego="tutti";pintar();difundir();return;}
      if(id==="tutti"&&!revancha&&!T.tuttiListo){T.fase="tutti_modo";T.juego="tutti";pintar();difundir();return;}
      if(id==="tutti"){
        /* El iPhone que duplica la TV puede jugar a los demás juegos, pero no es
           participante de Tutti Frutti: sus respuestas quedarían en la TV. */
        /* 20/12/2026 (Gonzalo: «le doy jugar y no pasa nada»): con un solo celular que es tele y control a la vez
           (/tele/pantalla.html), ese celular juega; antes quedaba afuera y no arrancaba. */
        const participantes=humanosTele(T);
        T.tuttiListo=false;
        if(participantes.length+((T.tuttiCompu&&T.tuttiCompu.n)||0)<2){avisoTele("Tutti Frutti: sumá otro celular o jugá contra la máquina");return;}
        if(!participantes.length){avisoTele("Tutti Frutti necesita al menos un celular que responda");return;}
        if(!participantes.some(j=>j.pid===T.mando))T.mando=participantes[0].pid;
      }
      despierta();
      /* Todos los juegos arrancan con el programa: apertura y Giro presentando (el Rosco tiene su propio show). */
      /* Rosco con 2 o más celulares: el que tiene el control elige "solo" o "de a dos" (y contra quién). */
      if(id==="rosco"&&!revancha&&T.jug.length>=2&&!T.roscoListo){T.roscoModo=null;T.fase="rosco_modo";T.juego="rosco";pintar();difundir();return;}
      T.roscoListo=false;
      if(id==="rosco"){if(!revancha){giroAperturaVista=false;if(T.jug.length<2)T.roscoModo=null;}arrancar(id);return;}
      /* 23/12/2026 (Gonzalo): ¿Qué número soy? también entra con la presentación de Giro, como los demás. */
      if(!revancha&&GIRO_INTROS[id]){introTele(id,j,()=>arrancar(id));return;}
      arrancar(id);
    }
    function introTele(id,j,despues){
      cerrarPodio();clearInterval(timerJuego);if(T.g&&T.g.fin)T.g.fin();T.g=null;T.fase="intro";T.juego=id;pintar();difundir();
      const sigue=()=>T.fase==="intro"&&T.juego===id;
      cargarGiro(ok=>{
        if(!sigue())return;const G=window.GiroRoscoPiloto;
        if(!ok||!G||!G.habilitado()||!G.presentarJuego){despues();return;}
        giroListo().then(()=>{
          if(!sigue())return;
          const t=GIRO_INTROS[id];
          const introsEn={numero:{titulo:"Welcome to What Number Am I?",descripcion:"Back to the TV: listen to the question and say the number.",locucion:"Welcome to What Number Am I? The player turns their back to the TV. The TV reads a question and you answer the number by speaking to your phone. You have thirty seconds. Are you ready?"},tutti:{titulo:"Welcome to Tutti Frutti!",descripcion:"A letter appears and everyone fills in the categories.",locucion:"Welcome to Tutti Frutti! A letter appears, and each player fills in the categories on their phone. The first one to finish shouts, Stop! Are you ready?"},silabario:{titulo:"Welcome to Syllables!",descripcion:"Read the clue and build the word from syllables on your phone.",locucion:"Welcome to Syllables! A clue and some mixed-up syllables appear on the TV. Everyone builds the word on their phone. The fastest player earns more points!"},frases:{titulo:"Welcome to Frases en Giro!",descripcion:"Put the words of the phrase in order before everyone else.",locucion:"Welcome to Frases en Giro! The words of the phrase are all mixed up, and there may be an extra one. Put them in order on your phone. The first to finish earns more points!"},ahorcado:{titulo:"Welcome to Hangman!",descripcion:"Guess the word letter by letter before the figure is complete.",locucion:"Welcome to Hangman! Choose letters on your phone and discover the word before the figure is complete. Watch out for letters that aren’t in the word!"},cien:{titulo:"Welcome to 100 Survey Answers!",descripcion:"Find the most popular survey answers.",locucion:"Welcome to 100 Survey Answers! We surveyed a hundred people, and you have to find the most popular answers. Three wrong answers and the round is over. Let’s go!"},ruleta:{titulo:"Welcome to the Wheel!",descripcion:"Spin the wheel and solve the puzzle.",locucion:"Welcome to the Wheel! Spin the wheel, buy vowels, and solve the puzzle before everyone else. May luck be on your side!"},palabra:{"titulo":"Welcome to Secret Word!","descripcion":"Find the hidden five-letter word.","locucion":"Welcome to Secret Word! A five-letter word is hidden. Type it or say it on your phone. Green means the letter is in the right place, yellow means it's in a different spot. Find the word to score!"},memoria:{"titulo":"Welcome to Memory Guardian!","descripcion":"Remember the cards and find what the guardian asks for.","locucion":"Welcome to Guardian's Memory! Look closely at the cards before they're covered. The guardian shows an object. Tap the card hiding it on your phone, and your animal will go and fetch it. The first team to find everything wins the round!"},rueda:{"titulo":"Welcome to Letter Wheel!","descripcion":"Build words from the letters on your wheel.","locucion":"Welcome to Letter Wheel! Build words from the letters on the wheel using your phone. Every word you find is revealed in the crossword. Let's see who can find the most!"},sopa:{"titulo":"Welcome to Word Search!","descripcion":"Find hidden words before the letters change places.","locucion":"Welcome to Word Search! There's a word search on the TV. Swipe your finger across each word on your phone. Every so often, the letters change places. Whoever finds the most wins!"},"puzzle":{"titulo":"Welcome to the Puzzle!","descripcion":"Solve the puzzle together on the TV.","locucion":"Welcome to the Puzzle! One player solves the puzzle on their phone, and everything they do appears here on the TV. Everyone else, keep your eyes open and help out!"},"quien":{"titulo":"Welcome to Who Am I?","descripcion":"One player faces away from the TV; the others give clues.","locucion":"Welcome to Who Am I? One player turns their back to the TV while everyone else gives clues without saying the word. Guess before time runs out!"},"numero":{"titulo":"Welcome to What Number Am I?","descripcion":"Use clues to guess the hidden number.","locucion":"Welcome to What Number Am I? The player turns their back to the TV, and everyone else gives clues to help them guess their number. Higher or lower?"},"mimica":{"titulo":"Welcome to Charades!","descripcion":"Act out the phrase without speaking.","locucion":"Welcome to Charades! One player turns their back to the TV while the others act out the phrase without speaking. Whoever guesses the most phrases in their time wins. No talking, start acting!"}};
          const introEn=window.GYA_IDIOMA==="en"&&introsEn[id];
          const vozIntro=id==="numero"?"":GIRO_B+(introEn?"voz/en/tele/":"voz/tele/")+"giro-intro-"+(id==="memoria"?"memoria-guardian":id)+".mp3";
          const intro=introEn?{...t,...introsEn[id]}:t;
          if(!G.presentarJuego({...intro,rotulo:"GIRÁ Y ADIVINÁ · "+j.nombre.toUpperCase(),audio:vozIntro,despues:()=>{if(sigue())despues();}})){despues();return;}
          /* Si nadie toca «Siguiente», Giro termina de presentar y arranca solo. */
          let prev="",acc=0;timerJuego=setInterval(()=>{if(!sigue()){clearInterval(timerJuego);return;}const e=G.etapa();if(e!==prev){prev=e;acc=0;}else acc+=500;if(e==="giro"&&acc>16000){acc=-1e9;G.avanzar();}},500);
        });
      });
    }
    function arrancar(id){
      /* La Ruleta es el juego principal (Sala TV): la tele la abre y, cuando tiene el código, se lo pasa a los
         celulares de esta sala, que entran solos (31/10/2026: "que no haya que poner otro código"). */
      /* 23/12/2026 (Gonzalo: «la Ruleta tiene que entrar como cualquier juego»): ya no recarga la tele ni los
         celulares; se abre adentro (juegoRuletaTV) y usa la conexión de esta sala. */
      T.fase="juego";T.juego=id;T.g=(id==="ruleta"?juegoRuletaTV:id==="pool"?juegoPoolTV:id==="huevo"?juegoHuevoTV:id==="tiro"?juegoTiroTV:id==="sapo"?juegoSapoTV:id==="penales"?juegoPenalesTV:id==="reloj"?juegoRelojTV:id==="barril"?juegoBarrilTV:id==="truco"?juegoTrucoTV:id==="silabario"?juegoSilabario:id==="frases"?juegoFrases:id==="mimica"?juegoMimica:id==="numero"?juegoPapaTV/* 24/12/2026: el globo para todos */:id==="quien"?juegoQuien:id==="duelo"?juegoDuelo:id==="impostor-trivia"?juegoImpostorTriviaTV:id==="puzzle"?juegoPzEspejo:id==="sopa"?juegoSopa:id==="palabra"?juegoPalabra:id==="memoria"?juegoGuardian:id==="rueda"?juegoRueda:id==="tutti"?juegoTutti:id==="rosco"?juegoRosco:id==="ahorcado"?juegoAhorcado:juegoCien)(T,actualizar);
      ultimoTic=performance.now();clearInterval(timerJuego);
      timerJuego=setInterval(()=>{const a=performance.now(),dt=a-ultimoTic;ultimoTic=a;if(T.g&&T.g.tic)T.g.tic(dt);},200);
      actualizar();
    }
    function volverMenu(){cerrarPodio();T.roscoModo=null;T.roscoListo=false;T.tuttiListo=false;T.tuttiCompu=null;clearInterval(timerJuego);if(T.g&&T.g.fin)T.g.fin();T.fase="menu";T.juego=null;T.g=null;
      try{if(window.GiroRoscoPiloto&&document.querySelector(".grp-apertura,.grp-overlay"))window.GiroRoscoPiloto.cerrar();}catch(e){}pintar();difundir();}
    function actualizar(){pintar();difundir();}
    T.volverMenu=volverMenu;T.otra=()=>elegir(T.juego,true);T.mandar=mandar;
    function nombreMando(){const j=T.jug.find(x=>x.pid===T.mando);return j?j.n:"";}
    function pintar(){
      volverTV.hidden=T.fase==="menu"||T.fase==="ruleta";if(volverTV.hidden)volverTexto();
      if(T.fase==="juego"&&T.g){if(T.juego==="impostor-trivia"&&!volverArmado)volverTexto();raiz.className="tl-tv tl-juego-"+T.juego;T.g.pintar(raiz,nombreMando());try{T.g.ctlPintar?.(raiz);}catch(e){}return;}
      raiz.className="tl-tv";
      if(T.fase==="tutti_cel"){raiz.innerHTML=`<div class="tl-centro"><img class="tl-logo" src="logo-tutti-frutti.svg" alt=""><h1>Tutti Frutti en el celular</h1><p class="tl-ayuda">Se juega igual que en el celular: categorías, letra y ¡BASTA!</p></div>`;return;}
      if(T.fase==="tutti_modo"){raiz.innerHTML=`<div class="tl-centro"><img class="tl-logo" src="logo-tutti-frutti.svg" alt=""><h1>¿Entre ustedes o contra la máquina?</h1><p class="tl-ayuda">🎮 ${esc(nombreMando())} elige desde su celular</p></div>`;return;}
      if(T.fase==="rosco_modo"){raiz.innerHTML=`<div class="tl-centro"><img class="tl-logo" src="assets/rosco/logo.webp" alt="" onerror="this.src='assets/logo.webp'"><h1>¿Rosco solo o de a dos?</h1><p class="tl-ayuda">🎮 ${esc(nombreMando())} elige desde su celular</p></div>`;return;}
      if(T.fase==="intro"){raiz.innerHTML=`<div class="tl-centro tl-rosco tl-estudio"><img class="tl-logo" src="assets/logo.webp" alt=""><h1>Preparando el estudio…</h1></div>`;return;}
      if(T.fase==="ruleta"){raiz.innerHTML=`<div class="tl-centro"><img class="tl-logo" src="assets/logo.webp" alt=""><h1>Abriendo la Ruleta…</h1><p>Los celulares de esta sala entran solos en unos segundos 📱</p></div>`;return;}
      if(cuentaPanel){const qrV=qrSala(cod,true);if(!qrV)cargarQR(pintar);
        raiz.innerHTML=`<div class="tl-centro tl-cuenta-panel"><h1>🔗 ${LRM("Continuá tus partidas","Continue your games","Продолжи свои игры")}</h1>
          <div class="tl-cuenta-dos">${qrV?`<div class="tl-cuenta-col"><div class="tl-qr tl-cuenta-qr" role="img">${qrV}</div><p class="tl-paso">📷 ${LRM("Escaneá con la cámara","Scan with the camera","Отсканируй камерой")}</p></div><div class="tl-cuenta-o">${LRM("o","or","или")}</div>`:""}
            <div class="tl-cuenta-col"><p class="tl-paso">📱 ${LRM("En el celular entrá a","On your phone go to","На телефоне открой")}</p><p class="tl-url">girayadivina.com/tele</p><p class="tl-paso tl-cuenta-app">${LRM("o, si tenés la app descargada, entrá a","or, if you have the app, open","или, если у тебя есть приложение, открой")} <b>📺 ${LRM("Sala TV / Familia","TV Room / Family","Комната ТВ / Семья")}</b></p><p class="tl-paso">${LRM("y poné este código","and enter this code","и введи этот код")}</p><div class="tl-codigo">${cod}</div></div></div>
          <p class="tl-ayuda">${LRM("Entrá desde el celular donde jugás. La tele se queda con tus niveles y la próxima vez sigue sola, aunque no conectes el celular.","Join from the phone you play on. The TV keeps your levels and next time it continues on its own, even without the phone.","Войди с телефона, на котором играешь. Телевизор запомнит твои уровни и в следующий раз продолжит сам, даже без телефона.")}</p>
          <button type="button" class="tl-boton" data-cuenta-volver>⟵ ${LRM("Volver","Back","Назад")}</button></div>`;
        raiz.querySelector("[data-cuenta-volver]").onclick=()=>{cuentaPanel=false;pintar();};return;}
      const idiomaFoco=document.activeElement?.dataset?.tvIdioma;
      const qr=qrSala(cod);if(!qr)cargarQR(pintar);
      const jug=T.jug.length?T.jug.map(j=>`<li class="${j.pid===T.mando?"tl-mando":""}">${j.pid===T.mando?"🎮 ":""}${esc(j.n)}<button type="button" class="tl-sacar" data-sacar="${esc(j.pid)}" aria-label="Sacar a ${esc(j.n)}">✕</button></li>`).join(""):"<li class='tl-vacio'>Esperando celulares…</li>";
      raiz.innerHTML=`<div class="tl-menu${puedeTiro()?" tl-menu-tiro":""}">
        <section class="tl-sala"><div class="tl-idiomas" role="group" aria-label="Idioma / Language" style="display:flex;justify-content:flex-end;gap:.6vw;width:100%;flex-shrink:0"><button type="button" data-tv-idioma="es" aria-label="Español" style="font:inherit;font-size:2.6vh;line-height:1.15;padding:.35vh .75vw;border-radius:.65vw;border:2px solid #ffffff33;background:#2a1a3c;color:white;cursor:pointer">🇪🇸</button><button type="button" data-tv-idioma="en" aria-label="English" style="font:inherit;font-size:2.6vh;line-height:1.15;padding:.35vh .75vw;border-radius:.65vw;border:2px solid #ffffff33;background:#2a1a3c;color:white;cursor:pointer">🇺🇸</button><button type="button" data-tv-idioma="ru" aria-label="Русский" style="font:inherit;font-size:2.6vh;line-height:1.15;padding:.35vh .75vw;border-radius:.65vw;border:2px solid #ffffff33;background:#2a1a3c;color:white;cursor:pointer">🇷🇺</button></div><img class="tl-logo" src="assets/logo.webp" alt="Girá y Adiviná">
          ${qr?`<div class="tl-qr" role="img" aria-label="Código QR para unirse">${qr}</div><p class="tl-paso tl-qr-txt">📷 Escaneá con la cámara del celular</p><p class="tl-paso">o entrá a <b class="tl-url-chica">girayadivina.com/tele</b> con el código</p>`:`<p class="tl-paso">En el celular entrá a</p><p class="tl-url">girayadivina.com/tele</p>
          <p class="tl-paso">y poné el código</p>`}<div class="tl-codigo">${cod}</div>
          ${cuentaHTML()}<ul class="tl-jugadores">${jug}</ul>
          ${T.mando?`<p class="tl-ayuda">🎮 ${esc(nombreMando())} elige el juego desde su celular (o con el control remoto).</p>`:""}
          ${navigator.userActivation&&!navigator.userActivation.hasBeenActive?`<p class="tl-ayuda tl-sonido">🔊 Para que suene la música y la voz de Giro: tocá la tele o apretá OK en el control una vez.</p>`:""}</section>
        <section class="tl-juegos">${juegosSala().map((j,i)=>`<button type="button" class="tl-tarjeta${j.ok?"":" tl-pronto"}" data-j="${j.id}" ${j.ok?"":"disabled"}><img src="${j.icono}" alt="" onerror="this.style.visibility='hidden'"><b>${esc(j.nombre)}</b><small>${esc(j.desc)}</small></button>`).join("")}</section></div>`;
      const banderas=[...raiz.querySelectorAll("[data-tv-idioma]")];
      const marcarIdioma=()=>banderas.forEach(b=>{const activo=b.dataset.tvIdioma===(window.GYA_RU?"ru":(window.GYA_IDIOMA||"es"));b.setAttribute("aria-pressed",String(activo));b.style.borderColor=activo?"#F5B301":"#ffffff33";b.style.opacity=activo?"1":".65";});
      marcarIdioma();banderas.forEach(b=>{b.onclick=()=>{const l=b.dataset.tvIdioma;if((l==="ru"||window.GYA_RU)&&typeof window.GyaRuMenuSelect==="function"){window.GyaRuMenuSelect(l);return;}if(typeof window.gyaCambiarIdioma==="function")window.gyaCambiarIdioma(l);marcarIdioma();};});
      if(idiomaFoco)banderas.find(b=>b.dataset.tvIdioma===idiomaFoco)?.focus({preventScroll:true});
      raiz.querySelector("[data-cuenta]")?.addEventListener("click",()=>{cuentaPanel=true;cuentaPanelT=Date.now();pintar();});
      raiz.querySelector("[data-cuenta-quitar]")?.addEventListener("click",e=>{const b=e.currentTarget;if(b.dataset.armado&&Date.now()-Number(b.dataset.armado)<4000){guardarCuentaTV(null);pintar();return;}
        b.dataset.armado=Date.now();b.textContent=LRM("¿Seguro? OK otra vez","Sure? OK again","Точно? Ещё раз OK");});
      raiz.querySelectorAll("[data-sacar]").forEach(b=>b.onclick=()=>{const pid=b.dataset.sacar;
        if(b.dataset.armado&&Date.now()-Number(b.dataset.armado)<4000){sacarJugador(pid);return;}
        b.dataset.armado=String(Date.now());b.textContent="¿Sacar? OK";b.classList.add("tl-sacar-armado");
        setTimeout(()=>{if(b.isConnected&&Date.now()-Number(b.dataset.armado||0)>=3900){delete b.dataset.armado;b.textContent="✕";b.classList.remove("tl-sacar-armado");}},4000);});
      /* 24/12/2026 (Gonzalo: «sin el cel conectado quiero entrar a ver el juego con el control»): se puede abrir cualquier juego sin celulares, para verlo; para jugar se une un celular. Atrás vuelve al menú. */
      raiz.querySelectorAll(".tl-tarjeta").forEach(b=>b.onclick=()=>{if(soloConCel(b.dataset.j)){avisoSoloCel();return;}elegir(b.dataset.j);if(!T.jug.length)setTimeout(()=>avisoTele(["ahorcado","silabario","frases","impostor-trivia","quien","mimica","numero","cien","memoria","ruleta"].includes(b.dataset.j)?LRM("🎮 Jugá con las flechas y OK del control · o uní un celular","🎮 Play with the arrows and OK · or join with a phone","🎮 Играй стрелками и OK · или подключи телефон"):LRM("Modo vista: para jugar uní un celular con el código 📱 · Atrás vuelve al menú","Preview: to play, join with a phone using the code 📱 · Back returns to the menu","Просмотр: чтобы играть, подключи телефон по коду 📱 · Назад — в меню")),400);});
      const prim=raiz.querySelector(".tl-tarjeta:not([disabled])");if(prim&&!raiz.contains(document.activeElement))prim.focus({preventScroll:true});
    }
    function avisoTele(t,ms){let a=raiz.querySelector(".tl-aviso");if(!a){a=document.createElement("div");a.className="tl-aviso";raiz.appendChild(a);}a.textContent=t;a.classList.add("tl-ver");clearTimeout(avisoTele.t);avisoTele.t=setTimeout(()=>a.classList.remove("tl-ver"),ms||2600);}
    const soloConCel=id=>(id==="rosco"||id==="duelo")&&!T.jug.some(x=>!x.espejo);
    function avisoSoloCel(){avisoTele(LRM("📱 Este juego se juega con el celular: escaneá el código y entrá a la sala, así el celular lee las preguntas en voz alta","📱 This game is played with a phone: scan the code and join the room, so the phone reads the questions out loud","📱 В эту игру играют с телефоном: отсканируй код и войди в комнату — телефон будет читать вопросы вслух"),5000);}
    /* Control remoto (29/11/2026, prueba de Vale: «el comando siguiente solo funciona desde el celular»): la app de
       la tele manda TODAS las teclas del control a gyaTVRemote (no llegan al navegador), así que acá se maneja
       también el show de Giro («Siguiente», «Saltar», «¡A jugar!»), el podio y el botón «⟵ Menú de juegos».
       Las flechas van al botón más cercano en esa dirección. */
    const visibleTV=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=="hidden";};
    /* Vincula la tele al celular: el primero que se une si la tele no tiene dueño, el mismo dueño (actualiza niveles) o
       quien escaneó el QR de «Continuá tus partidas» (forzar). Junta los niveles (el mayor de cada juego) en los dos lados. */
    function vincularCuentaTV(j,forzar){
      const c=cuentaTV(),humanos=humanosTele(T);if(j.espejo)return false;
      if(c&&c.n!==j.n&&!forzar)return false;if(!c&&!forzar&&humanos.length>1)return false;
      const nuevo=!c||c.n!==j.n,niv={...(c&&c.n===j.n?c.niv:{})};
      Object.entries(j.niv||{}).forEach(([k,v])=>{if(Number(v)>=1)niv[k]=Math.max(Number(niv[k])||1,Math.floor(Number(v)));});
      Object.entries(niv).forEach(([k,v])=>{if(v>(Number((j.niv||{})[k])||1)){j.niv[k]=v;for(let i=0;i<3;i++)setTimeout(()=>{try{mandar({t:"nivel",para:j.pid,juego:k,n:v});}catch(e){}},i*400);}});
      guardarCuentaTV({n:j.n,niv});if(forzar)cuentaPanel=false;if(nuevo||forzar){cuentaPanel=false;avisoTele(LRM("🔗 La tele sigue las partidas de "+j.n,"🔗 The TV now continues "+j.n+"'s games","🔗 Телевизор продолжает игры: "+j.n));}
      return nuevo||!!forzar;
    }
    let cuentaPanel=false,cuentaPanelT=0;
    function cuentaHTML(){const c=cuentaTV();
      if(c)return`<p class="tl-cuenta">🔗 ${LRM("Partidas de","Games of","Игры:")} <b>${esc(c.n)}</b><button type="button" class="tl-cuenta-x" data-cuenta-quitar>${LRM("Desvincular","Unlink","Отвязать")}</button></p>`;
      return`<button type="button" class="tl-boton tl-chico tl-cuenta-btn" data-cuenta>🔗 ${LRM("Continuá tus partidas","Continue your games","Продолжи свои игры")}</button>`;}
    function botonesTV(){
      const giro=[...document.querySelectorAll(".grp-apertura,.grp-overlay")].filter(visibleTV).pop();
      if(giro)return{giro:true,bs:[...giro.querySelectorAll("button:not([disabled])")].filter(visibleTV)};
      return{giro:false,bs:[...raiz.querySelectorAll("button:not([disabled])"),...(volverTV.hidden?[]:[volverTV])].filter(visibleTV)};
    }
    window.gyaTVRemote=direction=>{
      if(podio){if(direction==="select")cerrarPodio();return;}
      if(T.fase==="juego"&&T.g&&typeof T.g.tecla==="function"&&!showGiro()){try{if(T.g.tecla(direction,raiz))return;}catch(e){}}
      const{giro,bs}=botonesTV();
      if(!bs.length){if(giro&&direction==="select"){try{window.GiroRoscoPiloto.avanzar();}catch(e){}}return;}
      const act=document.activeElement;
      if(!bs.includes(act)){const pref=(giro&&(bs.find(b=>b.classList.contains("grp-accion"))||bs.find(b=>b.classList.contains("grp-ap-saltar"))))||bs[0];
        pref.focus({preventScroll:true});if(direction==="select")pref.click();return;}
      if(direction==="select"){act.click();return;}
      const r=act.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
      const cand=bs.filter(e=>e!==act).map(e=>{const t=e.getBoundingClientRect(),dx=t.left+t.width/2-x,dy=t.top+t.height/2-y;
        const pri=direction==="down"?dy:direction==="up"?-dy:direction==="right"?dx:-dx,sec=direction==="down"||direction==="up"?Math.abs(dx):Math.abs(dy);return{e,pri,score:pri+sec*2};})
        .filter(t=>t.pri>2).sort((a,b)=>a.score-b.score);
      if(cand.length){cand[0].e.focus({preventScroll:true});return;}
      const paso=direction==="right"||direction==="down"?1:-1,i=bs.indexOf(act);bs[(i+paso+bs.length)%bs.length].focus({preventScroll:true});
    };
    const showGiro=()=>!!document.querySelector(".grp-apertura,.grp-overlay");
    /* 24/12/2026: «Atrás» también sale de las pantallas de elegir modo y de la presentación (modo vista sin celular). */
    const fueraMenu=()=>["juego","tutti_modo","rosco_modo","tutti_cel","intro"].includes(T.fase);
    window.gyaTVBack=()=>{if(showGiro()&&T.jug.length){try{window.GiroRoscoPiloto.avanzar();}catch(e){}return true;}if(!fueraMenu())return false;const g=showGiro();volverMenu();if(g)try{window.GiroRoscoPiloto.cerrar?.();}catch(e){}return true;};
    /* Control remoto: flechas mueven entre botones, Enter elige (lo hace el navegador). */
    document.addEventListener("keydown",e=>{
      if(e.key==="Backspace"||e.key==="Escape"){if(showGiro()&&T.jug.length)return;if(fueraMenu()){e.preventDefault();window.gyaTVBack();}return;}
      if(e.key==="Enter"&&!podio&&T.fase==="juego"&&T.g&&typeof T.g.tecla==="function"&&!showGiro()){try{if(T.g.tecla("select",raiz)){e.preventDefault();return;}}catch(x){}}
      const direction={ArrowRight:"right",ArrowDown:"down",ArrowLeft:"left",ArrowUp:"up"}[e.key];
      if(direction){e.preventDefault();window.gyaTVRemote(direction);}
    });
    /* Si la tele se cierra (app o navegador), los celulares se enteran enseguida (29/11/2026). */
    window.addEventListener("pagehide",()=>{if(T.fase!=="ruleta")try{mandar({t:"cerrada",cod});}catch(e){}});
    pintar();
    setTimeout(()=>{precargarGiro();precargarAhorcado();},1500);
    /* El navegador no deja sonar música hasta el primer toque: al tocar, se saca el aviso. */
    ["pointerdown","keydown"].forEach(ev=>document.addEventListener(ev,()=>{if(T.fase==="menu")setTimeout(pintar,50);},{once:true}));
    conectar(cod,()=>{difundir();setInterval(difundir,2500);},()=>{avisoTele("No se pudo conectar. Revisá el internet de la tele y recargá.");},recibir);
  }


  /* Tiro al blanco: TV autoritativa; solo una diana; sensores únicamente en el mando. */
  const TIRO_NIVELES=[
    {n:"Campo de tiro",f:"arena-fondo",v:0.85,color:"#477852"},
    {n:"Bosque encantado",f:"nivel-02-bosque-encantado",v:1,color:"#21574a"},
    {n:"Montañas nevadas",f:"nivel-03-montana-nevada",v:1.12,color:"#567c9b"},
    {n:"Cañón al atardecer",f:"nivel-04-canon-atardecer",v:1.3,color:"#a75838"}
  ];
  const tiroLim=(v,a,b)=>Math.max(a,Math.min(b,v));
  const tiroNum=(v)=>typeof v==="number"&&Number.isFinite(v);
  /* Hacia dónde apunta la cámara de atrás (03/12/2026, Gonzalo: «apunto parado con la cámara: muevo a la derecha y
     se mueve a la derecha»). Matriz completa de orientación (sin el bloqueo de alpha/beta con el celu vertical):
     h = giro a los costados, p = arriba/abajo, en grados. */
  const tiroDir=o=>{const r=Math.PI/180,a=o.a*r,b=o.b*r,g=(o.g||0)*r,cA=Math.cos(a),sA=Math.sin(a),cB=Math.cos(b),sB=Math.sin(b),cG=Math.cos(g),sG=Math.sin(g);
    const x=-(cG*sA*sB+cA*sG),y=-(sA*sG-cA*cG*sB),z=-(cB*cG);return{h:Math.atan2(x,y)/r,p:Math.asin(Math.max(-1,Math.min(1,z)))/r};};
  /* Mira como el dedo (03/12/2026, 2.ª prueba de Gonzalo: «se trancaba»): se mueve con el giroscopio
     (velocidad de giro), igual que un mouse: girar a la derecha = derecha, celu para atrás = arriba, para abajo = abajo.
     El «arriba» del celular se saca de beta/gamma, así anda parado o inclinado. dt en segundos. */
  /* 05/12/2026 (Gonzalo: «cuando llegás arriba se tranca»): con el celu apuntando para arriba beta/gamma dan vuelta
     (bloqueo de ejes). El «arriba» se saca de la gravedad (accelerationIncludingGravity, filtrada), que no se traba. */
  /* Sensibilidad de la mira (05/12/2026, Gonzalo: «o está muy fija o muy sensible, un número para elegir»): 1 a 10,
     5 es la de siempre; cada punto mueve la mira un 30% más (o menos). Se guarda en el celular. */
  /* Sensibilidad de arranque 1 para todos (Gonzalo, 05/12/2026: «es lo mejor, que lo cambien si quieren»). */
  let tiroSens=1;try{const v=+localStorage.getItem("gya_tiro_sens2");if(v>=1&&v<=10)tiroSens=v;}catch(e){}
  const tiroSensF=()=>Math.pow(1.3,tiroSens-5);
  const sensHTML=()=>'<div data-sens-fila style="display:flex;align-items:center;justify-content:center;gap:10px;margin:2px 0"><span style="font-weight:800">🎚️ Sensibilidad</span><button type="button" class="tl-boton tl-chico" data-sens="-1" style="width:auto;margin:0;padding:4px 14px;font-size:20px">−</button><b data-sens-n style="font-size:22px;min-width:28px;color:#F5B301">'+tiroSens+'</b><button type="button" class="tl-boton tl-chico" data-sens="1" style="width:auto;margin:0;padding:4px 14px;font-size:20px">+</button></div>';
  window.gyaTiroSens={get:()=>tiroSens,set:n=>{tiroSens=Math.max(1,Math.min(10,Math.round(n)));try{localStorage.setItem("gya_tiro_sens2",String(tiroSens));}catch(e){}document.querySelectorAll("[data-sens-n]").forEach(e=>e.textContent=tiroSens);return tiroSens;}};
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-sens]");if(b)window.gyaTiroSens.set(tiroSens+(+b.dataset.sens));});
  const tiroGiro=(rr,o,dt,gr)=>{if(!rr||!o||![rr.alpha,rr.beta,rr.gamma].every(tiroNum))return null;
    const r=Math.PI/180,b=o.b*r,g=(o.g||0)*r,w=[rr.beta,rr.gamma,rr.alpha];let u=[-Math.cos(b)*Math.sin(g),Math.sin(b),Math.cos(b)*Math.cos(g)];
    if(gr&&[gr.x,gr.y,gr.z].every(tiroNum)){const m=Math.hypot(gr.x,gr.y,gr.z);if(m>6&&m<14){const G=tiroGiro.g||(tiroGiro.g=[gr.x/m,gr.y/m,gr.z/m]);G[0]+=(gr.x/m-G[0])*.2;G[1]+=(gr.y/m-G[1])*.2;G[2]+=(gr.z/m-G[2])*.2;const n=Math.hypot(G[0],G[1],G[2])||1;u=[G[0]/n,G[1]/n,G[2]/n];}}
    /* 05/12/2026 (Gonzalo: con el celu de costado arriba/abajo anda pero izquierda/derecha no): el eje de «arriba/abajo»
       es el horizontal perpendicular a la gravedad y a hacia dónde apunta el celu (cámara de atrás, -Z). Así sirve parado
       o de costado; antes se usaba el eje X del celu, que de costado queda casi vertical y mezclaba los giros. */
    let yaw=w[0]*u[0]+w[1]*u[1]+w[2]*u[2];let xr=[u[1],-u[0],0];let n=Math.hypot(xr[0],xr[1],xr[2]);
    if(n<.2){xr=[1-u[0]*u[0],-u[0]*u[1],-u[0]*u[2]];n=Math.hypot(xr[0],xr[1],xr[2])||1;}
    let pitch=(w[0]*xr[0]+w[1]*xr[1]+w[2]*xr[2])/n;
    /* Más firme (03/12/2026, Gonzalo: «casi ni muevo el cel y se va para todos lados»): filtro del temblor de la
       mano, zona muerta de 4°/s y menos sensible (100° de giro = ancho de la tele, 70° = alto). */
    /* Mira «de consola» (04/12/2026, Gonzalo: «fija como un Xbox, que no se tranque»): filtro adaptivo — quieto o
       lento filtra fuerte (la mira queda clavada, sin temblor); rápido casi no filtra (responde al instante, sin retraso).
       Más un poco de aceleración: giros chicos = precisión fina, giros rápidos llegan lejos. */
    const f=tiroGiro.f||(tiroGiro.f={y:0,p:0});const vel=Math.hypot(yaw,pitch),k=Math.max(.1,Math.min(.85,.1+vel/90));
    f.y+=(yaw-f.y)*k;f.p+=(pitch-f.p)*k;yaw=f.y;pitch=f.p;
    const dz=v=>Math.abs(v)<.8?0:v-Math.sign(v)*.8;yaw=dz(yaw);pitch=dz(pitch);
    const ac=1+Math.min(.6,Math.hypot(yaw,pitch)/200);
    /* Diagnóstico (05/12/2026): últimos valores para ver en el celular-tele qué mide el sensor. */
    try{window.gyaTiroDiag={rr:[rr.alpha,rr.beta,rr.gamma],u,gr:gr?[gr.x,gr.y,gr.z]:null,yaw,pitch,ang:(screen.orientation&&screen.orientation.angle)||0};}catch(e){}
    /* Mientras se mueve la mira con las flechas, el sensor no la empuja. */
    if(window.gyaDedo&&Date.now()-window.gyaDedo<250)return{dx:0,dy:0};
    const sf=tiroSensF();return{dx:-yaw*ac*sf*dt/60,dy:-pitch*ac*sf*dt/42};};
  const tiroMira=(o,cal)=>{const d=tiroDir(o),c=tiroDir(cal),dh=((d.h-c.h+540)%360)-180,f=tiroSensF();return{x:.5+dh*f/60,y:.5-(d.p-c.p)*f/42};};
  /* Celulares sin giroscopio (05/12/2026: el Redmi de Gonzalo — «sin datos del sensor», arriba/abajo bien e
     izquierda/derecha «va y vuelve»): no hay rotationRate y el giro a los costados sale de la brújula, que salta.
     Ahí se apunta inclinando: a los costados como un volante (inclinar a la derecha = mira a la derecha) y arriba/abajo
     levantando o bajando la punta. Todo sale de la gravedad, que es estable. 35° de volante = ancho de la tele. */
  const tiroInclina=(g,g0)=>{const n=v=>Math.hypot(v.x,v.y,v.z)||1,a=Math.atan2(g.x,g.y),a0=Math.atan2(g0.x,g0.y),d=((a-a0)*180/Math.PI+540)%360-180;
    const e=Math.asin(Math.max(-1,Math.min(1,g.z/n(g))))*180/Math.PI,e0=Math.asin(Math.max(-1,Math.min(1,g0.z/n(g0))))*180/Math.PI,f=tiroSensF();
    /* 05/12/2026 (Gonzalo: «hago derecha y va a izquierda»): se da vuelta el sentido de los costados. */
    /* 05/12/2026 (diagnóstico de Gonzalo: con sens 2 hacían falta ~36° para el borde y al forzar el celu giraba la pantalla):
       menos giro para llegar al borde y el volante se corta en ±60° para que no se dé vuelta. */
    const dd=Math.max(-60,Math.min(60,d));return{x:.5+dd*f/16,y:.5+(e-e0)*f/22};};
  /* 05/12/2026 (Gonzalo: con sensibilidad baja la mira no llegaba al borde): si la mira está contra un borde y se
     sigue inclinando para ese lado, sigue corriéndose (como empujar), así se llega a cualquier lugar con poca
     sensibilidad. Al volver, el corrimiento queda (la mira no salta). */
  const tiroEmpuje=(m,off)=>{const px=m.x+off.x,py=m.y+off.y;
    if(px>.9)off.x+=.012*Math.min(1,(px-.9)/.1);else if(px<.1)off.x-=.012*Math.min(1,(.1-px)/.1);
    if(py>.85)off.y+=.01*Math.min(1,(py-.85)/.1);else if(py<.18)off.y-=.01*Math.min(1,(.18-py)/.1);
    off.x=Math.max(-1.5,Math.min(1.5,off.x));off.y=Math.max(-1.2,Math.min(1.2,off.y));};
  /* Mira fija (05/12/2026, Gonzalo: «que no se tambalee, como una mira de verdad»): filtro adaptivo — si el celu está
     casi quieto la mira queda clavada (zona muerta + filtro fuerte); si lo movés con ganas, sigue rápido. */
  const tiroFiltro=m=>{const F=tiroFiltro.s||(tiroFiltro.s={x:m.x,y:m.y});const dx=m.x-F.x,dy=m.y-F.y,dist=Math.hypot(dx,dy);
    if(dist<.006)return{x:F.x,y:F.y};const k=Math.max(.05,Math.min(.55,(dist-.006)*6));F.x+=dx*k;F.y+=dy*k;return{x:F.x,y:F.y};};
  function juegoTiroTV(T,actualizar){
    const W=1920,H=1080,BASE="assets/tiro-tv/",DUR=25;
    let fase="config",nivel=0,score=0,combo=0,mejor=0,aciertos=0,tiros=0,resta=DUR,token=0,owner=T.mando;
    let gpCruz={x:0,y:0},ctl="",gpAt=-1e9,gpCarga=0,gpAviso=false,gpBase={},gpUlt=-1,asis={x:0,y:0},aim={x:.5,y:.5},input={x:.5,y:.5},power=0,prevSeq=-1,lastShot=-1,lastFire=0,raf=0,canvas=null,ctx=null,root=null,last=0,startAt=0,nextAt=0,transitionAt=0,noticeUntil=0,notice="",target=null,arrow=null,releaseUntil=0,dead=false,lastSync=-1,lastInput=0;
    const img=(file)=>{const i=new Image();i.src=BASE+file+".webp";return i;};
    const backgrounds=TIRO_NIVELES.map(l=>img(l.f)),archer=img("arquero-poses"),discs=img("dianas-sprites");
    const valid=i=>i.complete&&i.naturalWidth>0;
    /* 06/12: algunos celulares (Xiaomi) convierten el joystick en un puntero de mouse y no le pasan los ejes al juego:
       con «control» elegido, la mira sigue a ese puntero. */
    const alMouse=e=>{if(e.pointerType==="touch")return;vioCtl=true;if(ctl!=="joy"||!canvas)return;const r=canvas.getBoundingClientRect(),k=Math.min(r.width/W,r.height/H),ox=r.left+(r.width-W*k)/2,oy=r.top+(r.height-H*k)/2;
      input={x:tiroLim((e.clientX-ox)/(W*k),.025,.975),y:tiroLim((e.clientY-oy)/(H*k),.13,.88)};gpAt=performance.now();lastInput=gpAt;};
    window.addEventListener("pointermove",alMouse,true);window.addEventListener("mousemove",alMouse,true);
    window.gyaTiroPuntero=(x,y)=>alMouse({clientX:x,clientY:y,pointerType:"mouse"});
    /* Si el celu manda la cruz del control como flechas del teclado, también mueven la mira. */
    const teclas={};window.gyaTiroTecla=(k,v,pant)=>{teclas[k]=v;if(!pant)vioCtl=true;};
    /* Sensibilidad propia del control (06/12, Gonzalo: arranca en 1 y se ajusta con el − / + de la pantalla). */
    let ctlSens=1;try{const g=localStorage.getItem("gya_tiro_sens_ctl2");if(g!==null&&isFinite(+g))ctlSens=Math.max(-5,Math.min(10,+g));}catch(_){}
    window.gyaTiroCtl={modo:()=>ctl,sens:{get:()=>ctlSens,set:v=>{ctlSens=Math.max(-5,Math.min(10,Math.round(v)));try{localStorage.setItem("gya_tiro_sens_ctl2",ctlSens);}catch(_){}return ctlSens;}}};
    const velCtl=()=>.36*Math.pow(1.25,ctlSens-1);/* 1 = 0,36 pantalla/s; 0 y negativos más lentos (hasta −5) */
    const alTecla=e=>{if(/^Arrow/.test(e.key))window.gyaTiroTecla(e.key,e.type==="keydown");};let vioCtl=false;addEventListener("keydown",alTecla,true);addEventListener("keyup",alTecla,true);
    function hayControl(){if(vioCtl)return true;try{return[...(navigator.getGamepads?navigator.getGamepads():[])].some(g=>g&&g.connected);}catch(_){return false;}}
    function notify(msg,t=850){notice=msg;noticeUntil=performance.now()+t;}
    function spawn(now){
      const vals=[10,25,50,100],k=Math.random()<.16?3:Math.floor(Math.random()*3),points=vals[k];
      const radius=[94,81,82,72][k];
      let life=(3600-420*k)/TIRO_NIVELES[nivel].v;
      const side=Math.floor(Math.random()*4),/* 06/12: todas cruzan la pantalla entera (antes algunas aparecían y se iban en el medio) */ ry=190+Math.random()*585, rx=330+Math.random()*1280;
      let a,b;
      if(side===0){a={x:-radius,y:ry};b={x:W+radius,y:tiroLim(ry+Math.random()*260-130,180,830)};}
      else if(side===1){a={x:W+radius,y:ry};b={x:-radius,y:tiroLim(ry+Math.random()*260-130,180,830)};}
      else if(side===2){a={x:rx,y:100-radius};b={x:tiroLim(rx+Math.random()*420-210,270,1780),y:920+radius};}
      else if(side===3){a={x:rx,y:940+radius};b={x:tiroLim(rx+Math.random()*300-150,270,1780),y:100-radius};}
      else {a={x:rx,y:ry+90};b={x:rx+Math.random()*100-50,y:ry-50};}
      // Las dianas de 50 y 100 se equilibran para jugadores con mando por movimiento.
      if(k>=2){const velocidad=(k===2?250:215)*(1+nivel*.03);life=Math.max(k===2?4500:5000,Math.hypot(b.x-a.x,b.y-a.y)/velocidad*1000);}
      /* 06/12 (Gonzalo): las de 10 y 25 iban demasiado rápido en los últimos niveles para apuntarles con el control. */
      else{const velocidad=(k===0?330:300)*(1+nivel*.06);life=Math.max(3600,Math.hypot(b.x-a.x,b.y-a.y)/velocidad*1000);}
      target={k,points,r:radius,a,b,start:now,life,x:a.x,y:a.y};
    }
    function targetAt(t,now){
      const u=tiroLim((now-t.start)/t.life,0,1);
      return {x:t.a.x+(t.b.x-t.a.x)*u,y:t.a.y+(t.b.y-t.a.y)*u+Math.sin(u*Math.PI*2)*18};
    }
    function startLevel(now){fase="juego";startAt=now;resta=DUR;target=null;arrow=null;power=0;combo=0;nextAt=now+450;lastSync=-1;notify("Nivel "+(nivel+1)+" · "+TIRO_NIVELES[nivel].n,1700);actualizar();}
    function start(){if(!T.mando)return;token++;lastInput=0;nivel=0;score=combo=mejor=aciertos=tiros=0;prevSeq=-1;lastShot=-1;lastFire=0;owner=T.mando;input={x:.5,y:.5};aim={x:.5,y:.5};ctl="";gpCarga=0;fase="calibrar";actualizar();}
    function fire(now,x,y,p){
      /* 06/12 (Gonzalo): sin potencia, siempre tira a fondo. */p=1;if(fase!=="juego"||now-lastFire<330||arrow)return;
      x=tiroLim(x+asis.x,0,1);y=tiroLim(y+asis.y,0,1);
      lastFire=now;tiros++;power=0;releaseUntil=now+300;
      // Para 50/100, un disparo bien apuntado al salir no se pierde por el tiempo de vuelo.
      const t=target&&target.k>=2&&now-target.start<=target.life?targetAt(target,now):null;
      const impacto=t&&Math.hypot(x*W-t.x,y*H-t.y)<=target.r*1.2?target:null;
      arrow={start:now,life:190+(1-p)*210,x:x*W,y:y*H,x0:370,y0:740,impacto};
      sonar(430,.08,"triangle",.055);
    }
    function sync(){actualizar();}
    function frame(now){
      if(dead)return;
      const dt=Math.min(60,last?now-last:16);last=now;
      if(owner!==T.mando){owner=T.mando;prevSeq=lastShot=-1;power=0;lastInput=0;}
      /* Control de consola (06/12/2026, Gonzalo tiene un control de PlayStation): joystick izquierdo mueve la mira,
         X / R2 cargan mientras están apretados y al soltar dispara. Mientras se usa, la mira del celular no la pisa. */
      {/* 06/12: el celular puede tener otros «controles» falsos (la app de mirror, sensores) con ejes trabados en 1:
           se elige el control de verdad (mapeo estándar / Sony / el último que apretó un botón) y los ejes se miden
           respecto a cómo estaban en reposo al conectarlo, así nunca queda la mira pegada en una esquina. */
        const lista=[...((navigator.getGamepads&&navigator.getGamepads())||[])].filter(g=>g&&g.connected);
        for(const g of lista){if(!gpBase[g.index])gpBase[g.index]=[...g.axes];if((g.buttons||[]).some(b=>b&&b.pressed))gpUlt=g.index;}
        const gp=lista.find(g=>g.index===gpUlt)||lista.find(g=>g.mapping==="standard")||lista.find(g=>/054c|sony|dualshock|wireless|playstation/i.test(g.id))||null;
        if(gp&&!gpAviso){gpAviso=true;notify("🎮 Control conectado · joystick apunta · X dispara",3500);}
        if(gp){const base=gpBase[gp.index]||[],eje=i=>{const v=(gp.axes[i]||0)-(gpBase.cero?gpBase.cero[i]||0:(Math.abs(base[i]||0)>.5?base[i]:0));return Math.max(-1,Math.min(1,v));},
          dz=v=>Math.abs(v)<.22?0:(v-Math.sign(v)*.22)/.78,B=i=>!!(gp.buttons&&gp.buttons[i]&&gp.buttons[i].pressed);
          /* Joystick izquierdo, o el derecho, o la cruz: lo que se mueva. */
          let ax=dz(eje(0)),ay=dz(eje(1));if(!ax&&!ay){ax=dz(eje(2));ay=dz(eje(3));}
          if(!ax&&!ay){gpCruz={x:(B(15)?1:0)-(B(14)?1:0),y:(B(13)?1:0)-(B(12)?1:0)};}else gpCruz={x:0,y:0};
          let aprieta=B(0)||B(5)||!!(gp.buttons&&gp.buttons[7]&&gp.buttons[7].value>.3);
          /* 06/12 (idea de Gonzalo): antes de arrancar se elige cómo jugar. X = con el control, ⭕ = moviendo el celu. */
          if(fase==="calibrar"&&!ctl){if(B(1)){ctl="cel";notify("📱 Jugás moviendo el celu",1800);}else if(aprieta&&!gpCarga){ctl="joy";input={x:.5,y:.5};gpAt=now;gpCarga=-1;gpBase.cero=[...gp.axes];/* reposo real de este control (algunos clones quedan corridos) */}}
          if(gpCarga===-1){if(!aprieta)gpCarga=0;aprieta=false;}
          if(ctl==="cel"){ax=ay=0;aprieta=false;gpCarga=0;}
          if(B(9)&&!gpBase.o9){gpBase.dg=!gpBase.dg;}gpBase.o9=B(9);
          if(gpBase.dg)notify("🎮 "+lista.length+" · "+gp.mapping+" · ejes "+[...gp.axes].map(v=>v.toFixed(2)).join(" ")+" · btn "+(gp.buttons||[]).map((b,i)=>b&&b.pressed?i:null).filter(v=>v!==null).join(",")+" · mira "+input.x.toFixed(2),300);
          if(ax||ay||aprieta){gpAt=now;lastInput=now;}
          /* 06/12: como en la Play — velocidad suave y pareja (cruza la pantalla en ~2,5 s a fondo), curva para apuntar fino. */
          if(ax||ay){const v=dt/1000*velCtl(),cx=ax*ax*Math.abs(ax)*.6+ax*.4,cy=ay*ay*Math.abs(ay)*.6+ay*.4;input={x:tiroLim(input.x+cx*v,.025,.975),y:tiroLim(input.y+cy*v*16/9,.13,.88)};}
          if(aprieta&&!gpCarga){gpCarga=now;if(fase==="juego"){fire(now,input.x,input.y,1);gpCarga=-1;}}
          if(aprieta&&fase==="juego")power=tiroLim(.3+(now-gpCarga)/750,.3,1);
          if(!aprieta&&gpCarga>0){gpCarga=0;if(fase==="calibrar"){startLevel(now);SND.arranca();}}}}
      if(ctl==="joy"){/* Cruz del control o flechas (teclado / pantalla): misma velocidad para los cuatro lados. */const kx=Math.sign(((teclas.ArrowRight||gpCruz.x>0)?1:0)-((teclas.ArrowLeft||gpCruz.x<0)?1:0)),ky=Math.sign(((teclas.ArrowDown||gpCruz.y>0)?1:0)-((teclas.ArrowUp||gpCruz.y<0)?1:0));if(kx||ky){const v=dt/1000*velCtl();input={x:tiroLim(input.x+kx*v,.025,.975),y:tiroLim(input.y+ky*v*16/9,.13,.88)};lastInput=gpAt=now;}}
      if(now-lastInput>1300)power=0;
      const f=1-Math.exp(-dt/55);aim.x+=(input.x-aim.x)*f;aim.y+=(input.y-aim.y)*f;
      /* Asistencia de puntería como en consola (04/12/2026, Gonzalo: niveles 3 y 4 imposibles): cerca de la diana la
         mira se «pega» un poco y la acompaña; lejos no hace nada. */
      {let gx=0,gy=0;const mov=Math.hypot((input.x-(asis.px??input.x))*W,(input.y-(asis.py??input.y))*H)/Math.max(1,dt);asis.px=input.x;asis.py=input.y;asis.mv=(asis.mv||0)*.8+mov*.2;
        /* Nunca «tranca»: si el jugador mueve la mira con ganas, la ayuda se apaga y la mira va donde él quiere. */
        if(fase==="juego"&&target&&!arrow&&asis.mv<.35){const dx=target.x-aim.x*W,dy=target.y-aim.y*H,d=Math.hypot(dx,dy),R=target.r*2;if(d<R){const s=.35*(1-d/R)*(1-asis.mv/.35);gx=dx*s/W;gy=dy*s/H;}}
        const g=1-Math.exp(-dt/90);asis.x+=(gx-asis.x)*g;asis.y+=(gy-asis.y)*g;}
      if(fase==="juego"){
        resta=Math.max(0,DUR-(now-startAt)/1000);
        if(target){const p=targetAt(target,now);target.x=p.x;target.y=p.y;}
        if(arrow&&now-arrow.start>=arrow.life){
          const hit=target&&(arrow.impacto===target||(now-target.start<=target.life&&Math.hypot(arrow.x-target.x,arrow.y-target.y)<=target.r*(target.k>=2?1.05:.94)));
          if(hit){combo++;mejor=Math.max(mejor,combo);aciertos++;const pts=target.points*(combo>=5?3:combo>=3?2:1);score+=pts;notify("+"+pts+(combo>=3?" · COMBO x"+(combo>=5?3:2):""));target=null;nextAt=now+360;SND.ok();}
          else{combo=0;notify("¡Casi!",600);SND.mal();}
          arrow=null;sync();
        }
        if(target&&now-target.start>target.life&&(!arrow||arrow.impacto!==target)){target=null;combo=0;nextAt=now+260;}
        if(!target&&!arrow&&now>=nextAt&&resta>0)spawn(now);
        if(Math.ceil(resta)!==lastSync){lastSync=Math.ceil(resta);sync();}
        if(resta<=0){target=null;arrow=null;power=0;fase=nivel===3?"fin":"cambio";transitionAt=now+2600;SND.tiempo();sync();}
      }else if(fase==="cambio"&&now>=transitionAt){nivel++;startLevel(now);}
      draw(now);raf=requestAnimationFrame(frame);
    }
    function txt(text,x,y,size=42,color="#fff",align="center"){text=window.GyaRuGameT?.(text)??text;ctx.font="900 "+size+"px system-ui,sans-serif";ctx.textAlign=align;ctx.textBaseline="middle";ctx.lineWidth=8;ctx.strokeStyle="#170d2a";ctx.strokeText(text,x,y);ctx.fillStyle=color;ctx.fillText(text,x,y);}
    function chip(x,y,w,label){ctx.fillStyle="#21113ce8";ctx.strokeStyle="#c292ff";ctx.lineWidth=4;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,85,22);else ctx.rect(x,y,w,85);ctx.fill();ctx.stroke();txt(label,x+w/2,y+43,38);}
    function draw(now){
      if(!ctx)return;
      const bg=backgrounds[nivel];ctx.fillStyle=TIRO_NIVELES[nivel].color;ctx.fillRect(0,0,W,H);
      if(valid(bg))ctx.drawImage(bg,0,0,W,H);
      const pose=now<releaseUntil?3:power>.24?2:fase==="juego"?1:0;
      if(valid(archer)){const z=archer.naturalWidth/2,h=archer.naturalHeight/2;/* (03/12/2026) el nene apoyado abajo de todo: cada pose tiene distinto margen transparente abajo */const fondo=[463,463,442,442][pose]/512;ctx.drawImage(archer,(pose%2)*z,Math.floor(pose/2)*h,z,h,-70,H+2-560*fondo,560,560);}
      else{txt("🏹",195,830,160);}
      if(target&&fase==="juego"){
        const t=target,d=t.r*2;
        ctx.save();ctx.beginPath();ctx.arc(t.x,t.y,t.r,0,Math.PI*2);ctx.clip();
        if(valid(discs)){const z=discs.naturalWidth/2,h=discs.naturalHeight/2;ctx.drawImage(discs,(t.k%2)*z+8,Math.floor(t.k/2)*h+8,z-16,h-16,t.x-t.r,t.y-t.r,d,d);}
        else{ctx.fillStyle=["#e7a018","#1d86e3","#9e35db","#e73542"][t.k];ctx.fillRect(t.x-t.r,t.y-t.r,d,d);ctx.strokeStyle="#fff";ctx.lineWidth=10;ctx.beginPath();ctx.arc(t.x,t.y,t.r*.72,0,7);ctx.stroke();txt(String(t.points),t.x,t.y,55);}
        ctx.restore();
      }
      if(arrow){const p=tiroLim((now-arrow.start)/arrow.life,0,1),x=arrow.x0+(arrow.x-arrow.x0)*p,y=arrow.y0+(arrow.y-arrow.y0)*p-35*Math.sin(p*Math.PI),ang=Math.atan2(arrow.y-arrow.y0,arrow.x-arrow.x0);ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.strokeStyle="#ffe496";ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-95,0);ctx.lineTo(10,0);ctx.stroke();ctx.fillStyle="#fff";ctx.beginPath();ctx.moveTo(25,0);ctx.lineTo(0,-12);ctx.lineTo(0,12);ctx.fill();ctx.restore();}
      /* Calibrar (03/12/2026, Gonzalo): diana de 100 fija en el medio y la mira en vivo; le tirás y arranca. */
      if(fase==="calibrar"){
        const cx=W/2,cy=H/2,r=110;ctx.save();ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.clip();
        if(valid(discs)){const z=discs.naturalWidth/2,h=discs.naturalHeight/2;ctx.drawImage(discs,z+8,h+8,z-16,h-16,cx-r,cy-r,r*2,r*2);}else{ctx.fillStyle="#e73542";ctx.fillRect(cx-r,cy-r,r*2,r*2);}
        ctx.restore();if(!valid(discs))txt("100",cx,cy,60);
        /* Siempre se pregunta: el navegador recién «ve» el control cuando se aprieta un botón. */
        if(!ctl){ctx.fillStyle="#120a24ee";ctx.fillRect(0,0,W,H);txt("¿Cómo querés jugar?",960,300,92,"#ffe14d");
          ctx.fillStyle="#2a1650";ctx.fillRect(260,430,640,300);ctx.fillRect(1020,430,640,300);
          txt("🎮",580,520,90);txt("Con el control",580,620,52);txt("Apretá  ✖",580,690,40,"#9fd0ff");
          txt("📱",1340,520,90);txt("Moviendo el celu",1340,620,52);txt("Apretá  ⭕",1340,690,40,"#ff9f9f");
          txt("(o elegilo tocando en el celu)",960,820,36,"#e9dcff");return;}
        if(ctl==="joy"){txt("🎮 Movés la mira con el joystick",960,150,54,"#ffe14d");txt("Apuntale a la diana y soltá ✖ para disparar",960,215,34);}else{
        txt("🎯 Apuntale a la diana del medio y disparale",960,150,54,"#ffe14d");txt("Así queda calibrado y arranca el juego",960,215,34);}
        if(lastInput){const x=(aim.x+asis.x)*W,y=(aim.y+asis.y)*H;ctx.strokeStyle="#160b24";ctx.lineWidth=12;ctx.beginPath();ctx.arc(x,y,33,0,7);ctx.stroke();ctx.strokeStyle="#fff";ctx.lineWidth=6;ctx.beginPath();ctx.arc(x,y,33,0,7);ctx.moveTo(x-48,y);ctx.lineTo(x-18,y);ctx.moveTo(x+18,y);ctx.lineTo(x+48,y);ctx.moveTo(x,y-48);ctx.lineTo(x,y-18);ctx.moveTo(x,y+18);ctx.lineTo(x,y+48);ctx.stroke();}
        else if(ctl!=="joy")txt("En el celular tocá «🎯 Calibrar»",960,H/2+190,40,"#e9dcff");
        if(now<noticeUntil)txt(notice,960,H-80,36,"#ffe14d");
        if(ctl==="joy"&&!lastInput)lastInput=1;
      }
      if(fase==="juego"){
        const x=(aim.x+asis.x)*W,y=(aim.y+asis.y)*H;ctx.strokeStyle="#160b24";ctx.lineWidth=12;ctx.beginPath();ctx.arc(x,y,33,0,7);ctx.stroke();ctx.strokeStyle="#fff";ctx.lineWidth=6;ctx.beginPath();ctx.arc(x,y,33,0,7);ctx.moveTo(x-48,y);ctx.lineTo(x-18,y);ctx.moveTo(x+18,y);ctx.lineTo(x+48,y);ctx.moveTo(x,y-48);ctx.lineTo(x,y-18);ctx.moveTo(x,y+18);ctx.lineTo(x,y+48);ctx.stroke();
        chip(42,24,440,"NIVEL "+(nivel+1)+" / 4");chip(510,24,420,"PUNTOS "+score);chip(958,24,360,"TIEMPO "+Math.ceil(resta));chip(1346,24,525,"COMBO "+combo);
        if(now<noticeUntil)txt(notice,960,150,50,"#ffe14d");
      }
    }
    function pintar(el){
      root=el;
      if(!canvas||!el.contains(canvas)){
        el.innerHTML='<div style="position:absolute;inset:0;background:#160b24;display:grid;place-items:center"><canvas data-tiro-canvas width="1920" height="1080" style="display:block;width:100%;height:100%;object-fit:contain"></canvas><div data-tiro-overlay style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none"></div></div>';
        canvas=el.querySelector("[data-tiro-canvas]");ctx=canvas.getContext("2d");
      }
      const o=el.querySelector("[data-tiro-overlay]");
      if(fase==="juego"||fase==="calibrar"){o.innerHTML="";o.style.background="none";}
      else{const title=fase==="config"?"Tiro al blanco":fase==="calibrar"?"Prepará tu puntería":fase==="cambio"?"¡Siguiente nivel!":"¡Partida terminada!";
        const sub=fase==="config"?"Conectá tu celular, calibrá la mira y jugá.":fase==="calibrar"?"Activá el movimiento y calibrá desde tu celular.":fase==="cambio"?TIRO_NIVELES[nivel+1].n:"Puntos: "+score+" · Aciertos: "+aciertos+" / "+tiros+" · Mejor combo: "+mejor;
        o.style.background="#120a2499";o.innerHTML='<div style="text-align:center;color:white;text-shadow:0 4px 12px #000;padding:4vw"><h1 style="font-size:clamp(36px,7vw,110px);color:#ffda42;margin:0">'+title+'</h1><p style="font-size:clamp(20px,3vw,45px)">'+sub+'</p><p style="font-size:clamp(16px,2vw,30px)">'+(fase==="config"?"El jugador con el mando empieza desde el celular.":fase==="fin"?"Jugá otra vez desde el celular.":"")+'</p></div>';}
      if(!raf)raf=requestAnimationFrame(frame);
    }
    function accion(m){
      if(m.pid!==T.mando)return;
      if(m.a==="tiro_start"&&(fase==="config"||fase==="fin")){start();return;}
      if(m.token!==token)return;
      if(ctl==="joy"&&(m.a==="tiro_aim"||m.a==="tiro_ready"||m.a==="tiro_fire"))return;
      if(m.a==="tiro_ready"&&fase==="calibrar"&&m.como==="joy"){ctl="joy";input={x:.5,y:.5};gpAt=performance.now();gpCarga=0;notify("🎮 Jugás con el control · ✖ dispara",2200);return;}
      if((m.a==="tiro_ready"||m.a==="tiro_fire")&&fase==="calibrar"){/* Con control conectado no se saltea la pregunta (salvo que se elija el celu tocando). */if(!ctl&&hayControl()&&m.como!=="cel")return;ctl="cel";startLevel(performance.now());SND.arranca();return;}
      if(fase==="calibrar"&&m.a==="tiro_aim"&&ctl!=="joy"&&tiroNum(m.x)&&tiroNum(m.y)&&Number.isSafeInteger(m.q)&&m.q>prevSeq){prevSeq=m.q;lastInput=performance.now();input={x:tiroLim(m.x,.025,.975),y:tiroLim(m.y,.13,.88)};return;}
      if(fase!=="juego")return;
      /* Con el control de Play en uso, la inclinación del celular no mueve la mira (si no, al soltar el joystick la mira se iba sola). */
      
      if(m.a==="tiro_aim"&&tiroNum(m.x)&&tiroNum(m.y)&&tiroNum(m.p)&&Number.isSafeInteger(m.q)&&m.q>prevSeq){prevSeq=m.q;lastInput=performance.now();input={x:tiroLim(m.x,.025,.975),y:tiroLim(m.y,.13,.88)};power=tiroLim(m.p,0,1);}
      if(m.a==="tiro_fire"&&Number.isSafeInteger(m.q)&&m.q>lastShot&&tiroNum(m.x)&&tiroNum(m.y)&&tiroNum(m.p)){lastShot=m.q;fire(performance.now(),tiroLim(m.x,.025,.975),tiroLim(m.y,.13,.88),tiroLim(m.p,0,1));}
    }
    function cel(){return{pantalla:"tiro",fase,token,nivel,score,combo,resta:Math.ceil(resta),aciertos,tiros,mejor};}
    function fin(){dead=true;removeEventListener("keydown",alTecla,true);removeEventListener("keyup",alTecla,true);window.removeEventListener("pointermove",alMouse,true);window.removeEventListener("mousemove",alMouse,true);cancelAnimationFrame(raf);raf=0;target=arrow=null;canvas=ctx=null;}
    return{pintar,accion,cel,fin};
  }
  function crearTiroCel(raiz,enviar){
    let lastG=null,calG=null,calRef=null,tiltOk=false,vx=null,vy=null,off={x:0,y:0},gyroT=0,gyroOk=false,active=false,token=-1,seq=0,phase="",mode="touch",enabled=false,cal=null,lastOri=null,x=.5,y=.5,p=0,lastSend=0,chargeAt=0,armed=false,lastFire=0,view="",dispose=()=>{},sensorNote="",motionAt=0;
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
    const delta=(a,b)=>((a-b+540)%360)-180;
    let txTimer=0;
    /* Siempre manda la última posición (04/12/2026: si el envío caía en la pausa de 55 ms, la mira quedaba corta en la tele). */
    function tx(force=false){const now=performance.now();if(!active)return;if(!force&&now-lastSend<60){if(!txTimer)txTimer=setTimeout(()=>{txTimer=0;tx(true);},60-(now-lastSend));return;}lastSend=now;enviar("tiro_aim",{token,x,y,p,q:++seq});}
    function status(t){sensorNote=t;const el=raiz.querySelector("[data-tiro-status]");if(el)el.textContent=t;}
    function meter(){const el=raiz.querySelector("[data-tiro-power]");if(el)el.value=p;const dot=raiz.querySelector("[data-tiro-dot]");if(dot){dot.style.left=(x*100)+"%";dot.style.top=(y*100)+"%";}}
    function shot(){if(active&&phase==="calibrar"&&mode==="motion"&&lastOri){calibrarYa();return;}if(!active||phase!=="juego"||performance.now()-lastFire<500)return;lastFire=performance.now();p=1;enviar("tiro_fire",{token,x,y,p,q:++seq});p=0;armed=false;chargeAt=0;tx(true);meter();try{navigator.vibrate?.(55);}catch(e){}status(mode==="motion"?"Apuntá y volvé a cargar":"Arrastrá para apuntar y mantené CARGAR");}
    function orient(e){
      if(!active||mode!=="motion")return;
      if(![e.alpha,e.beta].every(tiroNum))return;
      lastOri={a:e.alpha,b:e.beta,g:tiroNum(e.gamma)?e.gamma:0};
      if(!cal||gyroOk||tiltOk)return;
      const m=tiroMira(lastOri,cal);x=clamp(m.x+off.x,.025,.975);y=clamp(m.y+off.y,.13,.88);tx();meter();
    }
    function calibrarYa(){cal=lastOri;off={x:0,y:0};x=y=.5;vx=null;p=0;armed=false;lastFire=performance.now();raiz.querySelector("[data-tiro-tuto]")?.remove();try{navigator.vibrate?.(80);}catch(e){}enviar("tiro_fire",{token,x,y,p:1,q:++seq});status("✅ Calibrado. Si la mira se corre, tocá «Recentrar mira» apuntando al centro.");}
    function motion(e){
      if(!active||(phase!=="juego"&&phase!=="calibrar")||mode!=="motion"||!cal)return;
      {const G=e.accelerationIncludingGravity;if(G&&[G.x,G.y,G.z].every(tiroNum)){lastG=lastG?{x:lastG.x+(G.x-lastG.x)*.18,y:lastG.y+(G.y-lastG.y)*.18,z:lastG.z+(G.z-lastG.z)*.18}:{x:G.x,y:G.y,z:G.z};if(calRef!==cal){calRef=cal;calG=lastG;off={x:0,y:0};tiroFiltro.s=null;}}}
      if(!gyroOk&&!(e.rotationRate&&tiroNum(e.rotationRate.alpha))&&calG&&lastG){tiltOk=true;window.gyaTiltMode=true;
        {/* inclinación + flechas juntas: las flechas suman un corrimiento, el sensor sigue andando */const m=tiroFiltro(tiroInclina(lastG,calG));x=clamp(m.x+off.x,.025,.975);y=clamp(m.y+off.y,.13,.88);tx();meter();
          try{const a=Math.atan2(lastG.x,lastG.y)*180/Math.PI,a0=Math.atan2(calG.x,calG.y)*180/Math.PI;window.gyaTiroDiag={modo:"inclinación (sin giroscopio)",gr:[lastG.x,lastG.y,lastG.z],vol:((a-a0+540)%360)-180,mx:m.x,ox:off.x,x,y,sens:tiroSens};}catch(_){}}}
      {const t=performance.now(),d=tiroGiro(e.rotationRate,lastOri,Math.min(.05,(t-(gyroT||t))/1000),e.accelerationIncludingGravity);gyroT=t;if(d){gyroOk=true;tiltOk=false;if(vx===null){vx=x;vy=y;}/* Sin «saldo» fuera de la pantalla (04/12/2026: la mira se trancaba en el borde y al volver no se movía). */vx=clamp(vx+d.dx,.025,.975);vy=clamp(vy+d.dy,.13,.88);x=vx;y=vy;tx();meter();}}
      const a=e.acceleration;if(!a||!tiroNum(a.z))return;
      const now=performance.now();motionAt=now;
      /* En vertical, pantalla mirando al jugador: +Z hacia el jugador, -Z hacia la tele. */
      if(!armed&&a.z>2.4&&now-lastFire>550){armed=true;chargeAt=now;p=.35;status("Arco cargado · empujá suavemente hacia adelante");}
      if(armed){p=clamp(.35+(now-chargeAt)/850,.35,1);if(a.z< -2.8&&now-chargeAt>180){shot();return;}if(now-chargeAt>6500){p=0;armed=false;status("Volvé a cargar");}tx();meter();}
    }
    function stop(){active=false;enabled=false;cal=lastOri=null;p=0;armed=false;window.removeEventListener("deviceorientation",orient);window.removeEventListener("devicemotion",motion);dispose();dispose=()=>{};}
    async function enable(){
      if(!active)return;const epoch=token;
      try{const asks=[];if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function")asks.push(DeviceOrientationEvent.requestPermission());if(typeof DeviceMotionEvent!=="undefined"&&typeof DeviceMotionEvent.requestPermission==="function")asks.push(DeviceMotionEvent.requestPermission());if((await Promise.all(asks)).some(a=>a!=="granted"))throw Error("permiso denegado");if(!active||token!==epoch)return;
        if(!("DeviceOrientationEvent" in window)||!("DeviceMotionEvent" in window))throw Error("sin sensores");
        mode="motion";enabled=true;cal=null;lastOri=null;motionAt=0;window.removeEventListener("deviceorientation",orient);window.removeEventListener("devicemotion",motion);window.addEventListener("deviceorientation",orient);window.addEventListener("devicemotion",motion);
        /* PC: Chrome de escritorio tiene el evento pero nunca manda datos → se juega con el dedo/mouse. */
        for(let k=0;k<10&&!lastOri;k++)await new Promise(r=>setTimeout(r,100));if(!lastOri){window.removeEventListener("deviceorientation",orient);window.removeEventListener("devicemotion",motion);throw Error("sin datos");}
        {const be=raiz.querySelector("[data-tiro-enable]");if(be)be.style.display="none";}
        status("Sostené el celular vertical, apuntá al centro de la TV y tocá Calibrar.");
      }catch(e){mode="touch";enabled=false;status("Sensores no disponibles. Usá el control táctil.");}
    }
    function pintar(c,cab,mando,tomar){
      const control=["calibrar","juego","cambio"].includes(c.fase),key=[mando,control?"control":c.fase,c.token].join("|");
      if(key===view&&raiz.querySelector("[data-tiro-cel]")){phase=c.fase;const el=raiz.querySelector("[data-tiro-info]");if(el)el.textContent=phase==="calibrar"?"Preparación":phase==="cambio"?"Siguiente nivel…":"Nivel "+(c.nivel+1)+" / 4 · "+c.score+" puntos · "+c.resta+" s";const b=raiz.querySelector("[data-tiro-ready]");if(b)b.hidden=phase!=="calibrar";if(phase!=="calibrar")raiz.querySelector("[data-tiro-tuto]")?.remove();if(phase==="cambio"){p=0;armed=false;meter();}return;}
      stop();view=key;token=c.token;phase=c.fase;mode="touch";seq=Date.now()*1000;x=y=.5;vx=null;sensorNote="";
      const menu='<button type="button" class="tl-boton tl-chico" data-tiro-menu>⟵ Menú</button>';
      if(!mando){raiz.innerHTML=cab+'<div class="tl-cel-caja" data-tiro-cel><h2>🏹 Tiro al blanco</h2><p>Mirá la tele. Otro jugador tiene el mando.</p><button type="button" class="tl-boton" data-tiro-tomar>Tomar el control</button></div>';raiz.querySelector("[data-tiro-tomar]").onclick=tomar;return;}
      if(!control){
        raiz.innerHTML=cab+'<div class="tl-cel-caja" data-tiro-cel><h2>🏹 '+(phase==="fin"?"¡Terminaste!":phase==="cambio"?"Siguiente nivel":"Tiro al blanco")+'</h2><p>'+ (phase==="fin"?c.score+" puntos · "+c.aciertos+" aciertos":phase==="cambio"?"Mirá la tele":"Sujetá el celular firmemente, con espacio alrededor. No lo sueltes. Podés jugar con sensores o con la pantalla.")+'</p>'+(phase==="cambio"?"":'<button type="button" class="tl-boton tl-oro" data-tiro-start>'+(phase==="fin"?"Jugar otra vez":"Empezar")+'</button>')+menu+'</div>';
        const st=raiz.querySelector("[data-tiro-start]");if(st)st.onclick=()=>enviar("tiro_start");raiz.querySelector("[data-tiro-menu]").onclick=()=>enviar("menu");return;
      }
      active=true;
      raiz.innerHTML=cab+'<div class="tl-cel-caja" data-tiro-cel><h2>🏹 Mirá la tele</h2><p data-tiro-info></p><button type="button" class="tl-boton tl-oro" data-tiro-hold style="touch-action:none;font-size:1.5em;padding:18px">🏹 DISPARAR<br><small style="font-size:.55em;font-weight:600">tocá · mantené para más fuerza</small></button>'+sensHTML()+'<progress data-tiro-power max="1" value="0" style="width:100%;height:18px"></progress><p data-tiro-status>Arrastrá en el panel para apuntar, o activá los sensores.</p><div data-tiro-pad style="height:clamp(105px,23vh,210px);background:#24153e;border:2px solid #a47aff;border-radius:18px;position:relative;touch-action:none;overflow:hidden"><span data-tiro-dot style="position:absolute;width:22px;height:22px;border:3px solid white;border-radius:50%;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none"></span></div><button type="button" class="tl-boton tl-chico" data-tiro-cal>🎯 Recentrar mira</button><button type="button" class="tl-boton tl-chico" data-tiro-enable>Activar movimiento</button><button type="button" class="tl-boton tl-oro" data-tiro-ready>▶ Empezar partida</button>'+menu+'</div>';
      raiz.querySelector("[data-tiro-info]").textContent="Nivel "+(c.nivel+1)+" / 4 · "+c.score+" puntos · "+c.resta+" s";
      const ready=raiz.querySelector("[data-tiro-ready]");ready.hidden=phase!=="calibrar";ready.onclick=()=>{if(mode==="motion"&&!cal){status("Calibrá la mira antes de empezar o usá el panel táctil.");return;}enviar("tiro_ready",{token,como:"cel"});};
      {const be=raiz.querySelector("[data-tiro-enable]");be.onclick=enable;if(enabled&&mode==="motion")be.style.display="none";}
      raiz.querySelector("[data-tiro-cal]").onclick=()=>{if(enabled&&!lastOri){status("Todavía no llegan datos del giroscopio. Probá el control táctil.");return;}cal=lastOri;x=y=.5;vx=null;p=0;armed=false;tx(true);meter();status("Mira centrada. Mové el celular suavemente para apuntar.");};
      const pad=raiz.querySelector("[data-tiro-pad]"),hold=raiz.querySelector("[data-tiro-hold]");
      /* Mover la mira con el dedo desde el celular-tele (joystick de tele/pantalla.html). */
      /* ⊙ Centrar (05/12/2026): la posición actual del celu pasa a ser el centro y se borra el corrimiento. */
      window.gyaTiroCentrar=()=>{if(!active)return;tiroFiltro.s=null;if(lastG)calG=lastG;if(lastOri)cal=lastOri;calRef=cal;off={x:0,y:0};vx=null;x=y=.5;tx(true);meter();};
      window.gyaTiroNudge=(dx,dy)=>{if(!active)return;if(tiltOk){off.x=clamp(off.x+dx,-1.5,1.5);off.y=clamp(off.y+dy,-1.5,1.5);x=clamp(x+dx,.025,.975);y=clamp(y+dy,.13,.88);tx();meter();return;}if(vx===null){vx=x;vy=y;}vx=clamp(vx+dx,.025,.975);vy=clamp(vy+dy,.13,.88);x=vx;y=vy;tx();meter();};
      const point=e=>{const b=pad.getBoundingClientRect();if(mode!=="motion")mode="touch";armed=false;x=clamp((e.clientX-b.left)/b.width,.025,.975);y=clamp((e.clientY-b.top)/b.height,.13,.88);vx=null;if(mode==="motion"&&cal&&lastOri&&!gyroOk){const m=tiroMira(lastOri,cal);off={x:x-m.x,y:y-m.y};}tx();meter();};
      let finger=null,holding=null,interval=0;
      pad.onpointerdown=e=>{if(finger!==null)return;finger=e.pointerId;pad.setPointerCapture(finger);point(e);};pad.onpointermove=e=>{if(e.pointerId===finger)point(e);};pad.onpointerup=pad.onpointercancel=e=>{if(e.pointerId===finger)finger=null;};
      hold.onpointerdown=e=>{if(phase!=="juego"||holding!==null)return;holding=e.pointerId;try{hold.setPointerCapture(holding);}catch(_){}armed=false;p=.3;chargeAt=performance.now();tx(true);meter();interval=setInterval(()=>{p=clamp(.3+(performance.now()-chargeAt)/750,.3,1);tx();meter();},60);};
      const release=(e,fire)=>{if(e.pointerId!==holding)return;holding=null;clearInterval(interval);if(fire&&phase==="juego")shot();else{p=0;tx(true);meter();}};
      hold.onpointerup=e=>release(e,true);hold.onpointercancel=e=>release(e,false);
      const hidden=()=>{if(document.hidden){clearInterval(interval);holding=finger=null;armed=false;p=0;tx(true);meter();}};
      document.addEventListener("visibilitychange",hidden);dispose=()=>{clearInterval(interval);document.removeEventListener("visibilitychange",hidden);};
      raiz.querySelector("[data-tiro-menu]").onclick=()=>{stop();enviar("menu");};
      /* Gonzalo (03/12/2026): arranca con un popup tipo tutorial: explica, calibra y recién después «Jugar». */
      if(phase==="calibrar"){
        const ov=document.createElement("div");ov.setAttribute("data-tiro-tuto","");
        ov.style.cssText="position:fixed;inset:0;z-index:60;background:#0b0614f2;display:flex;align-items:center;justify-content:center;padding:14px;overflow:auto";
        ov.innerHTML='<div style="width:min(420px,100%);background:#2a1a3c;border:2px solid #f5b301;border-radius:22px;padding:18px;text-align:center;color:#fff"><h2 style="margin:0 0 4px;color:#f5b301">🏹 Antes de jugar</h2><ol style="text-align:left;margin:8px 0 10px;padding-left:22px;line-height:1.5"><li>Agarrá el celular <b>firme y derecho</b>. No lo sueltes.</li><li><b>Calibrá:</b> apuntá al <b>centro de la tele</b> y tocá el botón. Así la mira queda donde vos apuntás.</li><li><b>Tirá:</b> acercá el celular al cuerpo para cargar y empujalo hacia la tele para disparar (o mantené apretado el botón y soltá).</li></ol><p data-tt-msg style="min-height:1.4em;color:#d7c8e5;margin:6px 0;font-weight:700"></p><button type="button" class="tl-boton tl-oro" data-tt-cal>🎯 Calibrar <small style="font-weight:600;opacity:.85">(tu celu es el arco 🏹)</small></button><button type="button" class="tl-boton tl-oro" data-tt-jugar style="display:none">▶ Jugar</button><button type="button" class="tl-boton tl-chico" data-tt-dedo>Jugar con el dedo <small>(sin mover el celu)</small></button><button type="button" class="tl-boton tl-chico" data-tt-joy>🎮 Juego con el control <small>(joystick)</small></button></div>';
        raiz.appendChild(ov);
        const msg=t=>{ov.querySelector("[data-tt-msg]").textContent=t;},bc=ov.querySelector("[data-tt-cal]"),bj=ov.querySelector("[data-tt-jugar]");let paso=0;
        const listo=t=>{msg(t);bc.style.display="none";bj.style.display="";};
        bc.onclick=async()=>{
          if(paso===0){await enable();if(mode!=="motion"){listo("Este celular no tiene sensores (o es una PC): jugás con el dedo o el mouse en el panel.");return;}
            cal=lastOri;x=y=.5;vx=null;tx(true);meter();paso=1;bc.textContent="🎯 Le estoy apuntando: ¡listo!";msg("Mirá la tele: apuntale a la diana del medio y disparale (celu atrás y empujá) o tocá el botón.");return;}
          if(!lastOri){msg("Todavía no llegan datos del celular. Esperá un segundo y probá de nuevo.");return;}
          calibrarYa();};
        bj.onclick=()=>{ov.remove();enviar("tiro_ready",{token,como:"cel"});};
        ov.querySelector("[data-tt-dedo]").onclick=()=>{mode="touch";ov.remove();enviar("tiro_ready",{token,como:"cel"});};
        /* 14/12/2026 (Gonzalo): elegir con un toque si se juega con el control o con el celu. */
        ov.querySelector("[data-tt-joy]").onclick=()=>{ov.remove();enviar("tiro_ready",{token,como:"joy"});};
      }
      tx(true);
    }
    return{pintar,parar:stop};
  }
  /* El Sapo (03/12/2026, beta solo Vale como Tiro al blanco): el juego de bar. La tele es la mesa; cada jugador
     tira desde su celular cuando le toca (sensores con calibración o control táctil). 6 fichas cada uno. */
  function juegoSapoTV(T,actualizar){
    const W=1920,H=1080,FICHAS=6,COL=["#F5B301","#5CE1FF","#FF6FB5","#7CFF6B"],cl=tiroLim;
    const M={yF:430,yN:880,wF:860,wN:1460,cx:960};
    const P=(u,v)=>{const y=M.yF+(M.yN-M.yF)*v,w=M.wF+(M.wN-M.wF)*v;return{x:M.cx+(u-.5)*w,y,s:w/M.wN};};
    const HOLES=[[.17,.30,75],[.83,.30,75],[.30,.52,100],[.70,.52,100],[.14,.62,50],[.86,.62,50],[.30,.80,25],[.50,.86,25],[.70,.80,25],[.12,.90,10],[.88,.90,10]].map(([u,v,p])=>({...P(u,v),p,r:46}));
    const MOL={...P(.5,.56),p:150,r:48},SAPO={x:960,y:P(.5,.17).y-150,r:40,p:500};
    const req=y=>cl((M.yN+40-y)/(M.yN+40-(SAPO.y-20)),.12,1);
    let ctlTurno=false,gpPrev=false,gpBase0=null,fase="config",token=0,jug=[],turno=0,aim={x:960,y:620},input={x:.5,y:.5},power=0,vuelo=null,caidas=[],aviso=null,conf=[],sapoAbre=0,wig=0,prevSeq=-1,lastShot=-1,turnoDesde=0,pasarEn=0,lastInput=0,raf=0,canvas=null,ctx=null,dead=false,last=0;
    const presente=j=>!!j&&T.jug.some(x=>x.pid===j.pid);
    /* Control de Play (06/12/2026, Gonzalo): en el turno de cada uno, joystick / cruz / flechas / flechita de mouse
       mueven la mira y ✖ tira al instante con la fuerza justa. Si en ese turno se usó el control, el celu no la pisa. */
    const sTeclas={};let sSens=1;try{const g=localStorage.getItem("gya_tiro_sens_ctl2");if(g!==null&&isFinite(+g))sSens=Math.max(-5,Math.min(10,+g));}catch(_){}
    const sVel=()=>.36*Math.pow(1.25,sSens-1);
    const usaCtl=()=>{if(fase==="juego"&&!vuelo&&!pasarEn){ctlTurno=true;lastInput=performance.now();}};
    const hayGp=()=>{try{return[...(navigator.getGamepads?navigator.getGamepads():[])].some(g=>g&&g.connected);}catch(_){return false;}};
    const sMouse=e=>{if(e.pointerType==="touch"||!canvas||fase!=="juego"||vuelo||pasarEn||!hayGp())return;const r=canvas.getBoundingClientRect(),k=Math.min(r.width/W,r.height/H),ox=r.left+(r.width-W*k)/2,oy=r.top+(r.height-H*k)/2,X=(e.clientX-ox)/k,Y=(e.clientY-oy)/k;
      input={x:cl((X-320)/1280,0,1),y:cl((Y-(SAPO.y-60))/(M.yN+20-(SAPO.y-60)),0,1)};usaCtl();};
    const sTecla=e=>{if(/^Arrow/.test(e.key))sTeclas[e.key]=e.type==="keydown";};
    addEventListener("pointermove",sMouse,true);addEventListener("mousemove",sMouse,true);addEventListener("keydown",sTecla,true);addEventListener("keyup",sTecla,true);
    window.gyaTiroPuntero=(x,y)=>sMouse({clientX:x,clientY:y,pointerType:"mouse"});
    window.gyaTiroTecla=(k,v)=>{sTeclas[k]=v;};
    window.gyaTiroCtl={modo:()=>ctlTurno?"joy":"",sens:{get:()=>sSens,set:v=>{sSens=Math.max(-5,Math.min(10,Math.round(v)));try{localStorage.setItem("gya_tiro_sens_ctl2",sSens);}catch(_){}return sSens;}}};
    function controlSapo(now,dt){
      let gp=null;try{gp=[...(navigator.getGamepads?navigator.getGamepads():[])].filter(g=>g&&g.connected).find(g=>g.mapping==="standard")||null;}catch(_){}
      let ax=0,ay=0,aprieta=false,cx=0,cy=0;
      if(gp){if(!gpBase0)gpBase0=[...gp.axes];const B=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed),dz=v=>Math.abs(v)<.22?0:(v-Math.sign(v)*.22)/.78,e=i=>(gp.axes[i]||0)-(Math.abs(gpBase0[i]||0)>.5?gpBase0[i]:0);
        ax=dz(e(0));ay=dz(e(1));if(!ax&&!ay){ax=dz(e(2));ay=dz(e(3));}aprieta=B(0)||B(5)||B(7);cx=(B(15)?1:0)-(B(14)?1:0);cy=(B(13)?1:0)-(B(12)?1:0);}
      cx=Math.sign(cx+((sTeclas.ArrowRight?1:0)-(sTeclas.ArrowLeft?1:0)));cy=Math.sign(cy+((sTeclas.ArrowDown?1:0)-(sTeclas.ArrowUp?1:0)));
      if(!ax&&!ay&&(cx||cy)){ax=cx;ay=cy;}
      const nuevo=aprieta&&!gpPrev;gpPrev=aprieta;
      if(fase==="calibrar"&&nuevo){empezar();return;}
      if(fase!=="juego"||vuelo||pasarEn)return;
      if(ax||ay){const v=dt/1000*sVel(),k=1280/(M.yN+20-(SAPO.y-60));input={x:cl(input.x+ax*Math.sqrt(Math.abs(ax))*v,0,1),y:cl(input.y+ay*Math.sqrt(Math.abs(ay))*v*k*.6,0,1)};usaCtl();}
      if(nuevo){usaCtl();aim.x=320+input.x*1280;aim.y=(SAPO.y-60)+input.y*(M.yN+20-(SAPO.y-60));tirar(cl(req(aim.y)+(Math.random()-.5)*.04,0,1));}
    }
    function start(){const lista=T.jug.slice(0,4);if(!lista.length)return;token++;jug=lista.map((j,i)=>({pid:j.pid,n:String(j.n||"Jugador").slice(0,12),c:COL[i],pts:0,tir:0,listo:false}));turno=0;caidas=[];conf=[];aviso=null;vuelo=null;pasarEn=0;power=0;fase="calibrar";actualizar();}
    function empezar(){fase="juego";turno=-1;siguiente(true);SND.arranca();}
    function siguiente(primero){
      for(let k=1;k<=jug.length;k++){const i=((primero?-1:turno)+k+jug.length)%jug.length,j=jug[i];if(j.tir<FICHAS&&presente(j)){turno=i;turnoDesde=performance.now();prevSeq=lastShot=-1;power=0;input={x:.5,y:.5};lastInput=0;ctlTurno=false;SND.turno();actualizar();return;}}
      fase="fin";SND.ok();setTimeout(()=>SND.ok(),260);actualizar();
    }
    function tirar(p){const r=req(aim.y),err=r-p;const to={x:aim.x+(Math.random()-.5)*28,y:aim.y+err*420+(Math.random()-.5)*16};vuelo={t0:performance.now(),dur:650,from:{x:960,y:1120},to,peak:260+p*120};power=0;sonar(520,.1,"sine",.06);}
    function caer(p,rebote){caidas.push({x:p.x+(rebote?(Math.random()-.5)*80:0),y:Math.min(p.y+(rebote?30:0),M.yN+60),s:P(.5,cl((p.y-M.yF)/(M.yN-M.yF),0,1)).s,c:jug[turno].c});}
    function resolver(p,now){
      const j=jug[turno];let pts=0,t="",big=false;
      if(Math.hypot(p.x-SAPO.x,p.y-SAPO.y)<SAPO.r*(.75+.25*sapoAbre)&&sapoAbre>.35){pts=SAPO.p;t="¡SAPO!";big=true;}
      else if(Math.hypot(p.x-MOL.x,(p.y-MOL.y)*2.1)<MOL.r){const ang=(now/600)%(Math.PI/2);if(ang<.35||ang>Math.PI/2-.35){t="¡Pegó en el molinete!";caer(p,true);}else{pts=MOL.p;t="¡Molinete!";}}
      else{for(const h of HOLES){if(Math.hypot(p.x-h.x,(p.y-h.y)*2.1)<h.r*h.s*1.05){pts=h.p;t="¡Adentro!";break;}}if(!pts&&!t){t="Afuera…";caer(p);}}
      j.pts+=pts;j.tir++;aviso={t:now,txt:pts?t+" +"+pts:t,big,col:pts?"#ffe14d":"#ddd"};
      if(pts){sonar(big?880:660,.25,"square",.06);setTimeout(()=>sonar(big?1320:990,.3,"square",.05),110);for(let i=0;i<(big?140:40);i++)conf.push({x:p.x,y:p.y,vx:(Math.random()-.5)*(big?1600:700),vy:-Math.random()*(big?1500:700),c:["#FFD60A","#FF2E88","#5CE1FF","#7CFF6B","#fff"][i%5],t:now});if(big)wig=now;}
      else SND.mal();
      pasarEn=now+(big?1500:900);actualizar();
    }
    function txt(t,X,Y,s,col="#fff",al="center"){ctx.font="900 "+s+"px system-ui,sans-serif";ctx.textAlign=al;ctx.textBaseline="middle";ctx.lineWidth=s/5;ctx.strokeStyle="#170d2a";ctx.strokeText(t,X,Y);ctx.fillStyle=col;ctx.fillText(t,X,Y);}
    function rr(a,b,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(a,b,w,h,r);else ctx.rect(a,b,w,h);}
    function ficha(X,Y,r,col){const g=ctx.createRadialGradient(X-r*.3,Y-r*.3,2,X,Y,r);g.addColorStop(0,"#fff6c8");g.addColorStop(.5,"#d4a017");g.addColorStop(1,"#7a5a08");ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(X,Y,r,r*.55,0,0,7);ctx.fill();ctx.strokeStyle=col;ctx.lineWidth=4;ctx.stroke();}
    function fondo(now){const x=ctx;let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#3b1f12");g.addColorStop(.55,"#5a3420");g.addColorStop(.56,"#2b1a10");g.addColorStop(1,"#1a0f08");x.fillStyle=g;x.fillRect(0,0,W,H);
      for(let i=0;i<9;i++){x.fillStyle=i%2?"#4a2b1a":"#55321e";x.fillRect(i*W/9,0,W/9,590);}
      x.strokeStyle="#222";x.lineWidth=3;x.beginPath();x.moveTo(0,70);for(let i=0;i<=24;i++)x.lineTo(i*80,70+Math.sin(i)*14+18*Math.abs(Math.sin(i*.5)));x.stroke();
      for(let i=0;i<24;i++){const bx=i*80+40,by=86+Math.sin(i)*14+18*Math.abs(Math.sin(i*.5)),a=.6+.4*Math.sin(now/300+i);const rg=x.createRadialGradient(bx,by,0,bx,by,40);rg.addColorStop(0,"rgba(255,210,120,"+a+")");rg.addColorStop(1,"rgba(255,180,80,0)");x.fillStyle=rg;x.beginPath();x.arc(bx,by,40,0,7);x.fill();x.fillStyle="#ffe7a8";x.beginPath();x.arc(bx,by,7,0,7);x.fill();}
      if(fase!=="juego")txt("BAR · EL SAPO",960,200,34,"#e8b06a");}
    function mesa(){const x=ctx,a=P(0,1),b=P(1,1);x.fillStyle="#6b3b1d";x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.lineTo(b.x,b.y+140);x.lineTo(a.x,a.y+140);x.fill();
      for(let i=1;i<4;i++){x.strokeStyle="#4a2812";x.lineWidth=4;const yy=a.y+i*35;x.beginPath();x.moveTo(a.x,yy);x.lineTo(b.x,yy);x.stroke();}
      const f0=P(0,0),f1=P(1,0),g=x.createLinearGradient(0,M.yF,0,M.yN);g.addColorStop(0,"#9a5a2c");g.addColorStop(1,"#c27a3e");x.fillStyle=g;x.beginPath();x.moveTo(f0.x,f0.y);x.lineTo(f1.x,f1.y);x.lineTo(b.x,b.y);x.lineTo(a.x,a.y);x.closePath();x.fill();x.strokeStyle="#3a1d0b";x.lineWidth=10;x.stroke();
      x.fillStyle="#7a4220";x.beginPath();x.moveTo(f0.x,f0.y);x.lineTo(f1.x,f1.y);x.lineTo(f1.x,f1.y-70);x.lineTo(f0.x,f0.y-70);x.fill();x.strokeStyle="#3a1d0b";x.lineWidth=6;x.stroke();
      for(const h of HOLES){x.fillStyle="#140a05";x.beginPath();x.ellipse(h.x,h.y,h.r*h.s,h.r*h.s*.47,0,0,7);x.fill();x.strokeStyle="#e0b070";x.lineWidth=5;x.stroke();txt(String(h.p),h.x,h.y+h.r*h.s*.47+24*h.s+6,30*h.s+8,"#fff3d6");}}
    function molinete(now){const x=ctx,m=MOL;x.fillStyle="#140a05";x.beginPath();x.ellipse(m.x,m.y,m.r*m.s,m.r*m.s*.47,0,0,7);x.fill();
      x.save();x.translate(m.x,m.y-70*m.s);const ang=now/600;x.fillStyle="#d9d9d9";x.strokeStyle="#555";x.lineWidth=3;
      for(let i=0;i<4;i++){x.save();x.rotate(ang+i*Math.PI/2);x.beginPath();x.moveTo(0,0);x.lineTo(70*m.s,-14);x.lineTo(70*m.s,14);x.closePath();x.fill();x.stroke();x.restore();}
      x.fillStyle="#b8860b";x.beginPath();x.arc(0,0,10,0,7);x.fill();x.restore();x.fillStyle="#666";x.fillRect(m.x-5,m.y-70*m.s,10,70*m.s);txt("150",m.x,m.y+40*m.s,30,"#fff3d6");}
    function sapo(now){const x=ctx,s=SAPO,w=now-wig<900?Math.sin((now-wig)/40)*6*(1-(now-wig)/900):0;sapoAbre=.5+.5*Math.sin(now/700);
      const bx=960+w,by=s.y+70;x.fillStyle="#5c3215";rr(bx-150,by+40,300,120,16);x.fill();
      const g=x.createRadialGradient(bx-50,by-40,20,bx,by,220);g.addColorStop(0,"#9fbf5a");g.addColorStop(.5,"#4f7a2a");g.addColorStop(1,"#203d12");x.fillStyle=g;
      x.beginPath();x.ellipse(bx,by+20,175,110,0,0,7);x.fill();x.beginPath();x.ellipse(bx-120,by+105,60,28,0,0,7);x.ellipse(bx+120,by+105,60,28,0,0,7);x.fill();x.beginPath();x.ellipse(bx,by-55,150,95,0,0,7);x.fill();
      for(const ex of[-80,80]){x.fillStyle=g;x.beginPath();x.arc(bx+ex,by-130,48,0,7);x.fill();x.fillStyle="#fff7d0";x.beginPath();x.arc(bx+ex,by-133,30,0,7);x.fill();x.fillStyle="#111";x.beginPath();x.arc(bx+ex+(aim.x-960)/90,by-131+(aim.y-600)/120,15,0,7);x.fill();}
      const mh=18+48*sapoAbre;x.fillStyle="#3a0b0b";x.beginPath();x.ellipse(bx,s.y,78,mh,0,0,7);x.fill();x.strokeStyle="#c0392b";x.lineWidth=9;x.stroke();
      x.fillStyle="#e86a7a";x.beginPath();x.ellipse(bx,s.y+mh*.45,40,mh*.35,0,0,7);x.fill();txt("500",bx,by+120,40,"#ffe14d");SAPO.x=bx;}
    function hud(now){
      const n=jug.length,w=n>2?440:520,gap=n>2?24:420,x0=(W-(n*w+(n-1)*gap))/2;
      jug.forEach((j,i)=>{const X=x0+i*(w+gap),act=fase==="juego"&&turno===i;ctx.fillStyle=act?"#3a2160f0":"#21113ce8";ctx.strokeStyle=act?j.c:"#c292ff";ctx.lineWidth=act?7:4;rr(X,24,w,110,22);ctx.fill();ctx.stroke();
        txt(j.n+"  "+j.pts,X+w/2,62,40,presente(j)?j.c:"#8a7aa8");for(let k=0;k<FICHAS;k++){ctx.globalAlpha=k<FICHAS-j.tir?1:.2;ficha(X+w/2-145+k*58,108,16,j.c);}ctx.globalAlpha=1;});
      if(fase!=="juego"||!jug[turno])return;
      txt("Turno de "+jug[turno].n,960,170,46,jug[turno].c);
      if(!ctlTurno){const r=req(aim.y);ctx.fillStyle="#21113ce8";ctx.fillRect(600,983,720,65);ctx.fillStyle="#7CFF6B66";ctx.fillRect(610+700*(r-.06),993,700*.12,45);ctx.fillStyle="#ffc92a";ctx.fillRect(610,993,700*power,45);txt("POTENCIA",960,1016,30);}else txt("🎮 ✖ tira",960,1016,36,"#ffe14d");
      const quedan=Math.ceil(30-(now-turnoDesde)/1000);if(quedan<=10&&!vuelo&&!pasarEn)txt(quedan+" s",1680,1016,40,"#ffb3b3");}
    function frame(now){
      if(dead)return;const dt=Math.min(60,last?now-last:16);last=now;
      controlSapo(now,dt);
      if(now-lastInput>1300&&!ctlTurno)power=0;
      const f=1-Math.exp(-dt/110),tx=320+input.x*1280,ty=(SAPO.y-60)+input.y*(M.yN+20-(SAPO.y-60));aim.x+=(tx-aim.x)*f;aim.y+=(ty-aim.y)*f;
      if(fase==="juego"){
        const j=jug[turno];
        if(pasarEn&&now>=pasarEn){pasarEn=0;siguiente();}
        else if(!vuelo&&!pasarEn&&j&&!presente(j))siguiente();
        else if(!vuelo&&!pasarEn&&j&&now-turnoDesde>30000){j.tir++;aviso={t:now,txt:"Se le pasó el tiempo a "+j.n,big:false,col:"#ddd"};pasarEn=now+900;SND.tiempo();actualizar();}
      }
      if(ctx){
        fondo(now);mesa();molinete(now);for(const c of caidas)ficha(c.x,c.y,30*c.s+6,c.c);sapo(now);
        if(fase==="juego"&&!vuelo&&!pasarEn){const X=aim.x,Y=aim.y;ctx.strokeStyle="#160b24";ctx.lineWidth=12;ctx.beginPath();ctx.arc(X,Y,30,0,7);ctx.stroke();ctx.strokeStyle="#fff";ctx.lineWidth=6;ctx.beginPath();ctx.arc(X,Y,30,0,7);ctx.moveTo(X-44,Y);ctx.lineTo(X-16,Y);ctx.moveTo(X+16,Y);ctx.lineTo(X+44,Y);ctx.moveTo(X,Y-44);ctx.lineTo(X,Y-16);ctx.moveTo(X,Y+16);ctx.lineTo(X,Y+44);ctx.stroke();}
        if(vuelo){const p=cl((now-vuelo.t0)/vuelo.dur,0,1),X=vuelo.from.x+(vuelo.to.x-vuelo.from.x)*p,Y=vuelo.from.y+(vuelo.to.y-vuelo.from.y)*p-vuelo.peak*Math.sin(p*Math.PI),sEnd=P(.5,cl((vuelo.to.y-M.yF)/(M.yN-M.yF),0,1)).s;
          ficha(X,Y,70+(30*sEnd+6-70)*p,jug[turno]?jug[turno].c:"#fff");if(p>=1){const to=vuelo.to;vuelo=null;resolver(to,now);}}
        conf=conf.filter(q=>now-q.t<1600);for(const q of conf){const d=(now-q.t)/1000;ctx.globalAlpha=cl(1.6-d,0,1);ctx.fillStyle=q.c;ctx.fillRect(q.x+q.vx*d*.6,q.y+q.vy*d*.6+900*d*d,18,9);}ctx.globalAlpha=1;
        if(jug.length)hud(now);
        if(aviso&&now-aviso.t<1300){const k=cl((now-aviso.t)/180,0,1);ctx.save();ctx.translate(960,aviso.big?470:300);ctx.scale(.6+.4*k,.6+.4*k);txt(aviso.txt,0,0,aviso.big?170:70,aviso.col);ctx.restore();}
      }
      raf=requestAnimationFrame(frame);
    }
    function pintar(el){
      if(!canvas||!el.contains(canvas)){
        el.innerHTML='<div style="position:absolute;inset:0;background:#1a0f08;display:grid;place-items:center"><canvas data-sapo-canvas width="1920" height="1080" style="display:block;width:100%;height:100%;object-fit:contain"></canvas><div data-sapo-overlay style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none"></div></div>';
        canvas=el.querySelector("[data-sapo-canvas]");ctx=canvas.getContext("2d");
      }
      const o=el.querySelector("[data-sapo-overlay]");
      if(fase==="juego"){o.innerHTML="";o.style.background="none";}
      else{let title,sub,extra="";
        if(fase==="config"){title="🐸 El Sapo";sub="Embocá la ficha en la boca del sapo con tu celular. 6 fichas cada uno, hasta 4 jugadores.";extra="El jugador con el mando empieza desde el celular.";}
        else if(fase==="calibrar"){title="Prepará tu tiro";sub="En cada celular: activá el movimiento y calibrá apuntando al centro de la tele (o jugá con la pantalla) y tocá «Estoy listo».";extra=jug.map(j=>(j.listo?"✅ ":"⏳ ")+esc(j.n)).join(" &nbsp; ");}
        else{const max=Math.max(...jug.map(j=>j.pts)),gan=jug.filter(j=>j.pts===max);title=gan.length===1?"¡Ganó "+esc(gan[0].n)+"!":"¡Empate!";sub=jug.slice().sort((a,b)=>b.pts-a.pts).map(j=>esc(j.n)+" "+j.pts).join(" · ");extra="Jugá otra vez desde el celular.";}
        o.style.background="#120a24b0";o.innerHTML='<div style="text-align:center;color:white;text-shadow:0 4px 12px #000;padding:4vw"><h1 style="font-size:clamp(36px,7vw,110px);color:#ffda42;margin:0">'+title+'</h1><p style="font-size:clamp(20px,3vw,45px)">'+sub+'</p><p style="font-size:clamp(16px,2.4vw,36px)">'+extra+'</p></div>';}
      if(!raf)raf=requestAnimationFrame(frame);
    }
    function accion(m){
      if(m.a==="sapo_start"){if(m.pid===T.mando&&(fase==="config"||fase==="fin"))start();return;}
      if(m.token!==token)return;
      if(m.a==="sapo_ready"&&fase==="calibrar"){const j=jug.find(x=>x.pid===m.pid);if(j&&!j.listo){j.listo=true;SND.tic();if(jug.every(x=>x.listo||!presente(x)))empezar();else actualizar();}return;}
      if(m.a==="sapo_go"&&fase==="calibrar"&&m.pid===T.mando){empezar();return;}
      const j=jug[turno];if(fase!=="juego"||!j||m.pid!==j.pid||vuelo||pasarEn)return;
      if(m.a==="sapo_aim"&&!ctlTurno&&tiroNum(m.x)&&tiroNum(m.y)&&tiroNum(m.p)&&Number.isSafeInteger(m.q)&&m.q>prevSeq){prevSeq=m.q;lastInput=performance.now();input={x:cl(m.x,0,1),y:cl(m.y,0,1)};power=cl(m.p,0,1);}
      if(m.a==="sapo_fire"&&Number.isSafeInteger(m.q)&&m.q>lastShot&&tiroNum(m.x)&&tiroNum(m.y)&&tiroNum(m.p)&&m.p>=.08){lastShot=m.q;input={x:cl(m.x,0,1),y:cl(m.y,0,1)};aim.x=320+input.x*1280;aim.y=(SAPO.y-60)+input.y*(M.yN+20-(SAPO.y-60));tirar(cl(m.p,0,1));}
    }
    function cel(){return{pantalla:"sapo",fase,token,turno:fase==="juego"&&jug[turno]?jug[turno].pid:"",jug:jug.map(j=>({pid:j.pid,n:j.n,pts:j.pts,q:FICHAS-j.tir,listo:j.listo}))};}
    function fin(){dead=true;removeEventListener("pointermove",sMouse,true);removeEventListener("mousemove",sMouse,true);removeEventListener("keydown",sTecla,true);removeEventListener("keyup",sTecla,true);cancelAnimationFrame(raf);raf=0;canvas=ctx=null;}
    return{pintar,accion,cel,fin};
  }
  function crearSapoCel(raiz,enviar,yo){
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),delta=(a,b)=>((a-b+540)%360)-180;
    let lastG=null,calG=null,calRef=null,tiltOk=false,vx=null,vy=null,off={x:0,y:0},gyroT=0,gyroOk=false,on=false,token=-1,seq=Date.now()*1000,mode="touch",enabled=false,cal=null,lastOri=null,x=.5,y=.5,p=0,armed=false,chargeAt=0,lastFire=0,lastSend=0,view="",miTurno=false,fase="",listo=false,holding=null,iv=0,finger=null;
    const st=t=>{const el=raiz.querySelector("[data-sapo-status]");if(el)el.textContent=t;};
    const meter=()=>{const el=raiz.querySelector("[data-sapo-power]");if(el)el.value=p;const d=raiz.querySelector("[data-sapo-dot]");if(d){d.style.left=(x*100)+"%";d.style.top=(y*100)+"%";}};
    function tx(force){const now=performance.now();if(!on||!miTurno||(!force&&now-lastSend<55))return;lastSend=now;enviar("sapo_aim",{token,x,y,p,q:++seq});}
    function shot(){if(!miTurno||p<.08||performance.now()-lastFire<700)return;lastFire=performance.now();enviar("sapo_fire",{token,x,y,p,q:++seq});p=0;armed=false;meter();try{navigator.vibrate?.(60);}catch(e){}st("¡Allá va! Mirá la tele 🐸");}
    function orient(e){if(!on||mode!=="motion"||![e.alpha,e.beta].every(tiroNum))return;lastOri={a:e.alpha,b:e.beta,g:tiroNum(e.gamma)?e.gamma:0};if(!cal||gyroOk||tiltOk)return;const m=tiroMira(lastOri,cal);x=clamp(m.x+off.x,0,1);y=clamp(m.y+off.y,0,1);tx();meter();}
    function motion(e){if(!on||!miTurno||mode!=="motion")return;
      /* 05/12/2026: si al empezar no había llegado la orientación, igual se arranca: el centro es la posición actual. */
      if(!cal)cal=lastOri||{a:0,b:0,g:0};
      {const G=e.accelerationIncludingGravity;if(G&&[G.x,G.y,G.z].every(tiroNum)){lastG=lastG?{x:lastG.x+(G.x-lastG.x)*.18,y:lastG.y+(G.y-lastG.y)*.18,z:lastG.z+(G.z-lastG.z)*.18}:{x:G.x,y:G.y,z:G.z};if(calRef!==cal){calRef=cal;calG=lastG;off={x:0,y:0};tiroFiltro.s=null;}}}
      if(!gyroOk&&!(e.rotationRate&&tiroNum(e.rotationRate.alpha))&&calG&&lastG){tiltOk=true;window.gyaTiltMode=true;{/* inclinación + flechas juntas: las flechas suman un corrimiento, el sensor sigue andando */const m0=tiroFiltro(tiroInclina(lastG,calG)),m={x:.5+(m0.x-.5)*1.7,y:.5+(m0.y-.5)*1.3};/* 05/12/2026: en El Sapo costaba llegar a los costados: más recorrido con la misma inclinación. */x=clamp(m.x+off.x,0,1);y=clamp(m.y+off.y,0,1);tx();meter();try{window.gyaTiroDiag={modo:"inclinación (sin giroscopio) · Sapo",gr:[lastG.x,lastG.y,lastG.z],x,y,sens:tiroSens,mx:m.x,ox:off.x,vol:0};}catch(_){}}}
      {const t=performance.now(),d=tiroGiro(e.rotationRate,lastOri,Math.min(.05,(t-(gyroT||t))/1000),e.accelerationIncludingGravity);gyroT=t;if(d){gyroOk=true;if(vx===null){vx=x;vy=y;}vx=clamp(vx+d.dx,0,1);vy=clamp(vy+d.dy,0,1);x=vx;y=vy;tx();meter();}}const a=e.acceleration;if(!a||!tiroNum(a.z))return;const now=performance.now();
      if(!armed&&a.z>2.4&&now-lastFire>650){armed=true;chargeAt=now;p=.1;st("Ficha cargada · empujá hacia la tele para tirar");}
      if(armed){p=clamp(.1+(now-chargeAt)/1100,.1,1);if(a.z< -2.8&&now-chargeAt>180){shot();return;}if(now-chargeAt>6500){p=0;armed=false;st("Volvé a cargar");}tx();meter();}}
    async function activar(){try{const asks=[];if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function")asks.push(DeviceOrientationEvent.requestPermission());if(typeof DeviceMotionEvent!=="undefined"&&typeof DeviceMotionEvent.requestPermission==="function")asks.push(DeviceMotionEvent.requestPermission());if((await Promise.all(asks)).some(a=>a!=="granted"))throw Error("permiso");
        if(!("DeviceOrientationEvent" in window)||!("DeviceMotionEvent" in window))throw Error("sin sensores");
        mode="motion";enabled=true;cal=null;lastOri=null;window.removeEventListener("deviceorientation",orient);window.removeEventListener("devicemotion",motion);window.addEventListener("deviceorientation",orient);window.addEventListener("devicemotion",motion);
        /* PC (03/12/2026): Chrome de escritorio tiene el evento pero nunca manda datos → control con el mouse. */
        for(let k=0;k<10&&!lastOri;k++)await new Promise(r=>setTimeout(r,100));if(!lastOri){window.removeEventListener("deviceorientation",orient);window.removeEventListener("devicemotion",motion);throw Error("sin datos");}
        st("Sostené el celular vertical, apuntá al centro de la tele y tocá Calibrar.");
      }catch(e){mode="touch";enabled=false;st("Sensores no disponibles. Usá el control táctil.");}}
    const hidden=()=>{if(document.hidden){clearInterval(iv);holding=finger=null;armed=false;p=0;tx(true);meter();}};
    function parar(){on=false;enabled=false;cal=lastOri=null;p=0;armed=false;clearInterval(iv);view="";window.removeEventListener("deviceorientation",orient);window.removeEventListener("devicemotion",motion);document.removeEventListener("visibilitychange",hidden);}
    function pintar(c,cab,mando,tomar){
      const juega=(c.jug||[]).some(j=>j.pid===yo),control=juega&&(c.fase==="calibrar"||c.fase==="juego");
      if(c.token!==token){if(token!==-1)listo=false;token=c.token;}
      fase=c.fase;const antes=miTurno;miTurno=c.fase==="juego"&&c.turno===yo;
      const yoJ=(c.jug||[]).find(j=>j.pid===yo),turnoJ=(c.jug||[]).find(j=>j.pid===c.turno);
      if(!control){on=false;clearInterval(iv);
        const key=["sin",c.fase,mando,c.token,JSON.stringify(c.jug)].join("|");if(key===view&&raiz.querySelector("[data-sapo-cel]"))return;view=key;
        let h;
        if(c.fase==="config"||c.fase==="fin"){const res=c.fase==="fin"?'<p>'+(c.jug||[]).slice().sort((a,b)=>b.pts-a.pts).map(j=>esc(j.n)+" "+j.pts).join(" · ")+'</p>':"";
          h=mando?'<h2>🐸 '+(c.fase==="fin"?"¡Terminó!":"El Sapo")+'</h2>'+res+'<p>Juegan hasta 4 de la sala, por turnos. Sujetá el celular firme y con espacio alrededor. Podés jugar con sensores o con la pantalla.</p><button type="button" class="tl-boton tl-oro" data-sapo-start>'+(c.fase==="fin"?"Jugar otra vez":"Empezar")+'</button><button type="button" class="tl-boton tl-chico" data-sapo-menu>⟵ Menú</button>'
            :'<h2>🐸 El Sapo</h2>'+res+'<p>Mirá la tele. Quien tiene el mando empieza la partida.</p><button type="button" class="tl-boton" data-sapo-tomar>Tomar el control</button>';}
        else h='<h2>🐸 El Sapo</h2><p>Esta partida ya empezó. Mirá la tele: entrás en la próxima.</p>'+(mando?'<button type="button" class="tl-boton tl-chico" data-sapo-menu>⟵ Menú</button>':"");
        raiz.innerHTML=cab+'<div class="tl-cel-caja" data-sapo-cel>'+h+'</div>';
        const b1=raiz.querySelector("[data-sapo-start]");if(b1)b1.onclick=()=>enviar("sapo_start");
        const b2=raiz.querySelector("[data-sapo-menu]");if(b2)b2.onclick=()=>{parar();enviar("menu");};
        const b3=raiz.querySelector("[data-sapo-tomar]");if(b3)b3.onclick=tomar;return;}
      const key="ctl|"+c.token+"|"+mando;
      if(key!==view||!raiz.querySelector("[data-sapo-cel]")){view=key;on=true;
        raiz.innerHTML=cab+'<div class="tl-cel-caja" data-sapo-cel><h2 data-sapo-tit>🐸 El Sapo</h2><p data-sapo-info></p><p data-sapo-status>Arrastrá en el panel para apuntar.</p><div data-sapo-pad style="height:clamp(105px,23vh,210px);background:#3a2214;border:2px solid #e0b070;border-radius:18px;position:relative;touch-action:none;overflow:hidden"><span style="position:absolute;left:50%;top:8px;transform:translateX(-50%);font-size:26px;pointer-events:none">🐸</span><span data-sapo-dot style="position:absolute;width:22px;height:22px;border:3px solid white;border-radius:50%;left:50%;top:50%;transform:translate(-50%,-50%);pointer-events:none"></span></div>'+sensHTML()+'<progress data-sapo-power max="1" value="0" style="width:100%;height:18px"></progress><button type="button" class="tl-boton tl-oro" data-sapo-hold style="touch-action:none">MANTENÉ PARA CARGAR · SOLTÁ PARA TIRAR</button><button type="button" class="tl-boton tl-chico" data-sapo-cal>🎯 Recalibrar</button>'+(mando?'<button type="button" class="tl-boton" data-sapo-go>▶ Empezar ya</button><button type="button" class="tl-boton tl-chico" data-sapo-menu>⟵ Menú</button>':"")+'</div>';
        raiz.querySelector("[data-sapo-cal]").onclick=()=>{if(!lastOri){st("Apuntá con el dedo en el panel.");return;}cal=lastOri;off={x:0,y:0};x=y=.5;vx=null;tx(true);meter();st("✅ Mira centrada.");};
        /* Igual que Tiro (03/12/2026, Gonzalo: «simple: calibrar o sin calibrar»): popup al empezar. */
        /* 05/12/2026 (Gonzalo: «en el sapo sacá lo de la calibración, no tiene sentido»): sin popup; se activan los
           sensores solos y en cada turno la mira arranca en el centro (la posición del celu en ese momento es el centro). */
        if(c.fase==="calibrar"&&!listo){listo=true;(async()=>{try{await activar();}catch(_){}
          for(let k=0;k<10&&mode==="motion"&&!lastOri;k++)await new Promise(r=>setTimeout(r,100));
          if(lastOri)cal=lastOri;x=y=.5;vx=null;meter();enviar("sapo_ready",{token});})();}
        const go=raiz.querySelector("[data-sapo-go]");if(go)go.onclick=()=>enviar("sapo_go",{token});
        const mn=raiz.querySelector("[data-sapo-menu]");if(mn)mn.onclick=()=>{parar();enviar("menu");};
        const pad=raiz.querySelector("[data-sapo-pad]"),hold=raiz.querySelector("[data-sapo-hold]");
        window.gyaTiroCentrar=()=>{if(!on)return;tiroFiltro.s=null;if(lastG)calG=lastG;if(lastOri)cal=lastOri;calRef=cal;off={x:0,y:0};vx=null;x=y=.5;tx(true);meter();};
        window.gyaTiroNudge=(dx,dy)=>{if(!on)return;if(tiltOk){off.x=clamp(off.x+dx,-1.5,1.5);off.y=clamp(off.y+dy,-1.5,1.5);x=clamp(x+dx,0,1);y=clamp(y+dy,0,1);tx();meter();return;}if(vx===null){vx=x;vy=y;}vx=clamp(vx+dx,0,1);vy=clamp(vy+dy,0,1);x=vx;y=vy;tx();meter();};
        const point=e=>{const b=pad.getBoundingClientRect();if(mode!=="motion")mode="touch";armed=false;x=clamp((e.clientX-b.left)/b.width,0,1);y=clamp((e.clientY-b.top)/b.height,0,1);vx=null;if(mode==="motion"&&cal&&lastOri&&!gyroOk){const m=tiroMira(lastOri,cal);off={x:x-m.x,y:y-m.y};}tx();meter();};
        pad.onpointerdown=e=>{if(finger!==null)return;finger=e.pointerId;try{pad.setPointerCapture(finger);}catch(_){}point(e);};pad.onpointermove=e=>{if(e.pointerId===finger)point(e);};pad.onpointerup=pad.onpointercancel=e=>{if(e.pointerId===finger)finger=null;};
        hold.onpointerdown=e=>{if(!miTurno||holding!==null)return;holding=e.pointerId;try{hold.setPointerCapture(holding);}catch(_){}armed=false;p=.08;chargeAt=performance.now();tx(true);meter();clearInterval(iv);iv=setInterval(()=>{p=clamp(.08+(performance.now()-chargeAt)/1100,.08,1);tx();meter();},60);};
        const rel=(e,f)=>{if(e.pointerId!==holding)return;holding=null;clearInterval(iv);if(f&&miTurno)shot();else{p=0;tx(true);meter();}};
        hold.onpointerup=e=>rel(e,true);hold.onpointercancel=e=>rel(e,false);
        document.removeEventListener("visibilitychange",hidden);document.addEventListener("visibilitychange",hidden);
      }
      if(miTurno&&!antes){if(mode!=="motion"&&!activar.intentado){activar.intentado=true;activar();}p=0;armed=false;x=y=.5;vx=null;if(lastOri)cal=lastOri;calRef=null;off={x:0,y:0};tiroFiltro.s=null;meter();tx(true);try{navigator.vibrate?.([80,60,80]);}catch(e){}st(mode==="motion"?"¡Te toca! Apuntá, llevá el celu hacia atrás y empujá hacia la tele.":"¡Te toca! Apuntá en el panel y mantené CARGAR.");}
      if(!miTurno&&antes){clearInterval(iv);holding=null;p=0;armed=false;meter();}
      const tit=raiz.querySelector("[data-sapo-tit]");if(tit)tit.textContent=miTurno?"🐸 ¡Te toca!":"🐸 El Sapo";
      const info=raiz.querySelector("[data-sapo-info]");if(info)info.textContent=fase==="calibrar"?(listo?"Listo ✅ · esperando a los demás":"Preparación"):(yoJ?yoJ.pts+" puntos · te quedan "+yoJ.q+" fichas":"")+(miTurno?"":turnoJ?" · Turno de "+turnoJ.n:"");
      if(fase!=="calibrar"||listo)raiz.querySelector("[data-sapo-tuto]")?.remove();
      const rc=raiz.querySelector("[data-sapo-cal]");if(rc)rc.style.display=mode==="motion"&&fase==="juego"?"":"none";
      const go=raiz.querySelector("[data-sapo-go]");if(go)go.style.display=fase!=="calibrar"?"none":"";
      /* 04/12/2026 (Gonzalo: a Vale le aparecía el panel cuando no era su turno): si no te toca, solo «esperá tu turno». */
      {const espera=fase==="juego"&&!miTurno;let ce=raiz.querySelector("[data-sapo-espera]");const caja=raiz.querySelector("[data-sapo-cel]");
        if(espera&&!ce&&caja){ce=document.createElement("div");ce.setAttribute("data-sapo-espera","");ce.style.cssText="margin:14px 0;padding:22px 14px;border:2px dashed #e0b070;border-radius:18px;font-size:1.25em;font-weight:900;color:#ffe9b0";caja.insertBefore(ce,raiz.querySelector("[data-sapo-pad]"));}
        if(ce){ce.style.display=espera?"":"none";ce.textContent="⏳ Turno de "+(turnoJ?turnoJ.n:"otro jugador")+". Mirá la tele, ya te toca.";}
        ["[data-sapo-pad]","[data-sapo-hold]","[data-sapo-power]","[data-sapo-status]"].forEach(q=>{const el=raiz.querySelector(q);if(el)el.style.display=espera?"none":"";});
        if(espera){const rc2=raiz.querySelector("[data-sapo-cal]");if(rc2)rc2.style.display="none";}}
      const hd=raiz.querySelector("[data-sapo-hold]");if(hd){hd.disabled=!miTurno;hd.style.opacity=miTurno?"1":".45";}
    }
    return{pintar,parar};
  }
  /* Penales (03/12/2026, idea de Gonzalo; beta solo Vale/Gonzalo como Tiro y El Sapo): arco en 8 zonas. Cada uno
     elige su pateador y su golero (personajes inventados, dibujados acá). En cada penal el que patea y el que ataja
     eligen zona a escondidas en su celular; la tele anima la patada y la atajada. Tanda de verdad: cada uno elige su equipo (pateador + golero del mismo número), se turnan, 5 cada uno y muerte súbita.
     Con un solo celular se juega contra la compu. */
  const PEN_DIR="assets/penales-tv/";
  const PEN_GOL=[{n:"El Muro"},{n:"El Pulpo"},{n:"La Araña"},{n:"El Gato"}];
  const PEN_PAT=[{n:"Pibe Rayo"},{n:"Cañonero"},{n:"Zurdo de Oro"},{n:"El Tano"}];
  const PEN_N=4,PEN_EQ=["Celeste","Rojo","Blanco","Azul"];
  const penFoto=(tipo,i)=>PEN_DIR+(tipo==="gol"?"gol":"pat")+(i+1)+(tipo==="gol"?"-1":"-3")+".webp";
  function juegoPenalesTV(T,actualizar){
    const W=1920,H=1080,GX=515,GY=300,GW=890,GH=295,LINEA=598,SPOT={x:960,y:903},ELEGIR=8,cl=tiroLim;
    const img={};const im=f=>{if(!img[f]){img[f]=new Image();img[f].src=PEN_DIR+f+".webp";}return img[f];};
    const spr=(f,cx,by,s,flip)=>{const o=im(f);if(!o.complete||!o.naturalWidth)return;const w=o.naturalWidth*s,h=o.naturalHeight*s;ctx.save();ctx.translate(cx,by);if(flip)ctx.scale(-1,1);ctx.drawImage(o,-w/2,-h,w,h);ctx.restore();};
    let fase="config",sub="",token=0,jug=[],k=0,elegidos={},resta=ELEGIR,pickDesde=0,anim=null,canvas=null,ctx=null,raf=0,dead=false,ultSeg=-1,res=null,finEn=0;
    const zc=z=>({x:GX+GW*((z%4)+.5)/4,y:GY+GH*((z<4?0:1)+.5)/2});
    const presente=j=>j&&(j.pid==="cpu"||j.pid==="ptele"||T.jug.some(x=>x.pid===j.pid));
    /* 24/12/2026 (Gonzalo): Penales con el control de la tele. Sin celular juega la tele (pid "ptele") contra la máquina;
       con celular, el control maneja al del mando (el celular sigue andando). ◀ ▶ ▲ ▼ eligen el número del arco, OK patea
       o ataja; antes, ◀ ▶ cambian el equipo y OK = listo. OK en la portada/final: empezar. */
    let ctlZ=5;const ctlPid=()=>T.jug.some(j=>!j.espejo)?T.mando:"ptele",ctlJ=()=>jug.find(j=>j.pid===ctlPid());
    const ctlRol=()=>{if(fase!=="tanda"||sub!=="pick")return"";const j=ctlJ();if(!j)return"";const i=jug.indexOf(j);
      if(i===pateaI()&&elegidos.pat===undefined)return"pat";if(i===atajaI()&&elegidos.gol===undefined)return"gol";return"";};
    function tecla(d){
      if(fase==="config"||fase==="fin"){if(d==="select")start();return true;}
      const j=ctlJ();if(!j)return false;
      if(fase==="elegir"){if(j.listo)return true;const o=jug.find(x=>x!==j);
        if(d==="left"||d==="right"){let i=j.pj<0?0:j.pj;for(let q=0;q<PEN_N;q++){i=(i+(d==="right"?1:PEN_N-1))%PEN_N;if(!(o&&o.pid!=="cpu"&&o.pj===i))break;}j.pj=i;if(o&&o.pid==="cpu"&&o.pj===i)o.pj=otroEq(i);SND.tic();actualizar();}
        else if(d==="select"){if(j.pj<0){j.pj=[0,1,2,3].find(i=>!(o&&o.pj===i));}j.listo=true;SND.tic();if(jug.every(x=>x.listo||!presente(x)))arrancarTanda();else actualizar();}
        return true;}
      const rol=ctlRol();if(!rol)return true;
      if(d==="left"&&ctlZ%4>0)ctlZ--;else if(d==="right"&&ctlZ%4<3)ctlZ++;else if(d==="up"&&ctlZ>=4)ctlZ-=4;else if(d==="down"&&ctlZ<4)ctlZ+=4;
      else if(d==="select"){elegir(rol,ctlZ);return true;}
      return true;}
    const pateaI=()=>k%2,atajaI=()=>1-k%2;
    const otroEq=n=>{const L=[0,1,2,3].filter(i=>i!==n);return L[Math.floor(Math.random()*L.length)];};
    const suddenNow=()=>{const a=jug[0],b=jug[1];return!!(a&&b&&(a.tiros.length>5||b.tiros.length>5||(a.tiros.length===5&&b.tiros.length===5&&a.tiros.filter(Boolean).length===b.tiros.filter(Boolean).length)));};
    function start(){let lista=T.jug.filter(j=>!j.espejo).slice(0,2);if(!lista.length)lista=[{pid:"ptele",n:((typeof cuentaTV==="function"&&cuentaTV())||{}).n||LRM("Tele","TV","ТВ")}];token++;ctlZ=5;
      jug=lista.map(j=>({pid:j.pid,n:String(j.n||"Jugador").slice(0,12),pj:-1,listo:false,tiros:[]}));
      if(jug.length===1)jug.push({pid:"cpu",n:botOnlineTV(T),pj:Math.floor(Math.random()*PEN_N),listo:true,tiros:[]});
      ["estadio","pelota"].concat(...[1,2,3,4].map(n=>[1,2,3,4,5].map(q=>"gol"+n+"-"+q).concat([1,2,3,4].map(q=>"pat"+n+"-"+q)))).forEach(im);
      k=0;elegidos={};anim=null;res=null;fase="elegir";actualizar();}
    function arrancarTanda(){jug.forEach(x=>{if(x.pj<0){const o=jug.find(y=>y!==x);x.pj=otroEq(o?o.pj:-1);}});fase="tanda";k=0;nuevoPenal();SND.arranca();}
    function nuevoPenal(){sub="pick";elegidos={};pickDesde=performance.now();resta=ELEGIR;ultSeg=-1;res=null;
      const cpu=[pateaI(),atajaI()].find(i=>jug[i].pid==="cpu");if(cpu!==undefined)setTimeout(()=>{if(sub==="pick")elegir(cpu===pateaI()?"pat":"gol",Math.floor(Math.random()*8));},900+Math.random()*1500);
      SND.turno();actualizar();}
    function elegir(rol,z){if(sub!=="pick"||elegidos[rol]!==undefined)return;elegidos[rol]=z;SND.tic();if(elegidos.pat!==undefined&&elegidos.gol!==undefined)patear();else actualizar();}
    function patear(){
      const zp=elegidos.pat,col=zp%4,arriba=zp<4,esquina=col===0||col===3;
      /* Contra la compu, nivel medio: la compu adivina a veces (15% justo, 20% al lado) y también erra algún penal. */
      if(jug[atajaI()].pid==="cpu"){const q=Math.random();if(q<.15)elegidos.gol=zp;else if(q<.35){const v=[col-1,col+1].filter(c=>c>=0&&c<4);elegidos.gol=(arriba?0:4)+v[Math.floor(Math.random()*v.length)];}}
      const zg=elegidos.gol,vecina=(zp<4)===(zg<4)&&Math.abs(zp%4-zg%4)===1,cpuPat=jug[pateaI()].pid==="cpu";
      /* 05/12/2026 (Gonzalo: «me pegaron 2 en el palo y una afuera, es mucho»): la persona erra solo 7% al tirar a una
         esquina (antes 20%) y nunca dos penales seguidos por palo/afuera. */
      const pj=jug[pateaI()],erroAntes=pj.erroUlt===true;
      let r;const pErra=cpuPat?(esquina?.15:(arriba?.08:0)):(esquina&&!erroAntes?.07:0);
      if(Math.random()<pErra)r=Math.random()<.5?"palo":"afuera";
      pj.erroUlt=false;if(r==="palo"||r==="afuera")pj.erroUlt=true;
      else if(zp===zg||(vecina&&Math.random()<.3))r="atajo";else r="gol";
      const t=zc(zp);let dest={...t};
      if(r==="afuera")dest=esquina?{x:col===0?GX-120:GX+GW+120,y:arriba?GY-60:LINEA-50}:{x:t.x,y:GY-110};
      if(r==="palo")dest=esquina?{x:col===0?GX+4:GX+GW-4,y:arriba?GY+40:LINEA-60}:{x:t.x,y:GY-6};
      anim={t0:performance.now(),zp,zg,r,dest};sub="anim";actualizar();}
    function terminarPenal(r){
      const pi=pateaI();jug[pi].tiros.push(r==="gol");const a=jug[0],b=jug[1];
      const ga=a.tiros.filter(Boolean).length,gb=b.tiros.filter(Boolean).length,ka=a.tiros.length,kb=b.tiros.length;
      let gana=null;
      if(ka<=5&&kb<=5){if(ga+Math.max(0,5-ka)<gb)gana=1;else if(gb+Math.max(0,5-kb)<ga)gana=0;}
      if(gana===null&&ka>=5&&kb>=5&&ka===kb&&ga!==gb)gana=ga>gb?0:1;
      if(gana!==null){res=gana;fase="fin";SND.ok();setTimeout(()=>SND.ok(),300);actualizar();return;}
      k++;nuevoPenal();
    }
    function frame(now){
      if(dead)return;
      if(fase==="tanda"&&sub==="pick"){resta=Math.max(0,ELEGIR-(now-pickDesde)/1000);const s=Math.ceil(resta);if(s!==ultSeg){ultSeg=s;actualizar();if(s<=3&&s>0)SND.tic();}
        if(resta<=0){if(elegidos.pat===undefined)elegir("pat",Math.floor(Math.random()*8));if(elegidos.gol===undefined)elegir("gol",Math.floor(Math.random()*8));}}
      if(fase==="tanda"&&sub==="anim"&&anim){const t=now-anim.t0;
        if(t>900&&!anim.pum){anim.pum=1;sonar(95,.18,"sine",.25);}
        if(t>1500&&!anim.son){anim.son=1;actualizar();if(anim.r==="gol"){SND.ok();ruido(.9);}else if(anim.r==="atajo"){SND.mal();ruido(.5);}else{sonar(anim.r==="palo"?1400:200,.25,anim.r==="palo"?"square":"sawtooth",.06);}}
        if(t>3400){const r=anim.r;anim=null;terminarPenal(r);}}
      if(ctx)draw(now);
      raf=requestAnimationFrame(frame);
    }
    function ruido(d){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const ac=SND._ac||(SND._ac=new C());const n=ac.sampleRate*d,buf=ac.createBuffer(1,n,ac.sampleRate),q=buf.getChannelData(0);for(let i=0;i<n;i++)q[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n)*.5;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;f.type="bandpass";f.frequency.value=900;g.gain.value=.35;s.connect(f);f.connect(g);g.connect(ac.destination);s.start();}catch(e){}}
    function txt(t,X,Y,s,col="#fff",al="center"){t=window.GyaRuGameT?.(t)??t;ctx.font="900 "+s+"px system-ui,sans-serif";ctx.textAlign=al;ctx.textBaseline="middle";ctx.lineWidth=Math.max(4,s/6);ctx.strokeStyle="#0d1420";ctx.strokeText(t,X,Y);ctx.fillStyle=col;ctx.fillText(t,X,Y);}
    function zonas(){const x=ctx;x.strokeStyle="#ffe14dcc";x.lineWidth=4;x.setLineDash([14,10]);
      for(let i=1;i<4;i++){x.beginPath();x.moveTo(GX+i*GW/4,GY);x.lineTo(GX+i*GW/4,LINEA);x.stroke();}
      x.beginPath();x.moveTo(GX,GY+GH/2);x.lineTo(GX+GW,GY+GH/2);x.stroke();x.setLineDash([]);
      for(let z=0;z<8;z++){const c=zc(z);txt(String(z+1),c.x,c.y,52,"#ffffffcc");}
      if(ctlRol()){const c=zc(ctlZ),w=GW/4,h=GH/2,p=.5+.5*Math.sin(performance.now()/160);x.save();x.fillStyle="rgba(255,225,77,"+(.18+.14*p)+")";x.fillRect(c.x-w/2+4,c.y-h/2+4,w-8,h-8);
        x.strokeStyle="#ffe14d";x.lineWidth=9;x.strokeRect(c.x-w/2+4,c.y-h/2+4,w-8,h-8);x.restore();txt(String(ctlZ+1),c.x,c.y,74,"#ffe14d");}}
    function draw(now){
      const fo=im("estadio");if(fo.complete&&fo.naturalWidth)ctx.drawImage(fo,0,0,W,H);else{ctx.fillStyle="#134d20";ctx.fillRect(0,0,W,H);}
      const pick=fase==="tanda"&&sub==="pick";
      const A=jug[0],B=jug[1];
      if(fase==="tanda"||fase==="fin"){
        const pat=jug[pateaI()],gol=jug[atajaI()],nP=Math.max(0,pat.pj)+1,nG=Math.max(0,gol.pj)+1,KS=1.05,PS=1.25;
        if(pick)zonas();
        let gf="gol"+nG+"-1",gx=960,gb=LINEA,flip=false,bx=SPOT.x,by=SPOT.y+22,bs=.3,ballDetras=false,muestraPelota=true;
        let pf="pat"+nP+"-1",px=850,pb=1075;
        if(anim){const t=now-anim.t0,run=cl(t/850,0,1);px=760+90*run;pb=1100-25*run;
          if(t>780){pf="pat"+nP+"-2";px=880;}
          const u=cl((t-900)/600,0,1),e=1-Math.pow(1-u,2);bx=SPOT.x+(anim.dest.x-SPOT.x)*e;by=SPOT.y+22+(anim.dest.y+12-SPOT.y-22)*e-70*Math.sin(u*Math.PI);bs=.3-.14*e;
          if(anim.r==="palo"&&t>1500){const v=cl((t-1500)/500,0,1),c=anim.zp%4;bx=anim.dest.x+(c<2?-1:1)*180*v;by=anim.dest.y+320*v;bs=.16+.08*v;}
          if(anim.r==="gol"&&u>=1){ballDetras=true;by=anim.dest.y+12+cl((t-1500)/400,0,1)*Math.max(0,LINEA-22-anim.dest.y);}
          const d=cl((t-950)/450,0,1),dg=1-Math.pow(1-d,3),gz=zc(anim.zg),col=anim.zg%4,arr=anim.zg<4,lado=col===0||col===3;
          if(d>.1){flip=col<2;
            if(arr&&lado){gf="gol"+nG+"-2";gx=960+(gz.x-960)*dg;gb=LINEA+(gz.y+95-LINEA)*dg;}
            else if(arr){gf="gol"+nG+"-4";gx=960+(gz.x-960)*dg;gb=LINEA-30*Math.sin(dg*Math.PI/2);flip=false;}
            else{gf="gol"+nG+"-3";gx=960+(gz.x-960)*dg;gb=LINEA+4;}}
          if(t>1500){
            if(anim.r==="atajo"){muestraPelota=false;gf="gol"+nG+"-5";gb=LINEA+4;gx=cl(gx,GX+120,GX+GW-120);flip=false;}
            pf="pat"+nP+"-"+(anim.r==="gol"?3:4);px=880;pb=1075;}}
        const pel=()=>{if(muestraPelota)spr("pelota",bx,by,bs);};
        if(ballDetras)pel();
        spr(gf,gx,gb,KS,flip);
        if(!ballDetras)pel();
        spr(pf,px,pb,PS);
        if(anim&&now-anim.t0>1500){const k2=cl((now-anim.t0-1500)/200,0,1),t=anim.r==="gol"?"¡GOOOL!":anim.r==="atajo"?"¡ATAJÓ!":anim.r==="palo"?"¡AL PALO!":"¡AFUERA!";
          ctx.save();ctx.translate(960,175);ctx.scale(.6+.4*k2,.6+.4*k2);txt(t,0,0,140,anim.r==="gol"?"#ffe14d":"#ff7b7b");ctx.restore();}
        if(pick){txt("⚽ Patea "+pat.n+"  ·  🧤 Ataja "+gol.n,960,222,60,"#ffe14d");
          txt((elegidos.pat!==undefined?"✅":"🤫")+" Pateador   "+(elegidos.gol!==undefined?"✅":"🤫")+" Golero   ⏱ "+Math.ceil(resta),960,660,46);
          const rc=ctlRol();if(rc)txt("🎮 ◀ ▶ ▲ ▼ "+LRM("elegí el número","pick the number","выбери номер")+" · OK "+(rc==="pat"?LRM("patea","shoots","бьёт"):LRM("ataja","saves","ловит")),960,735,42,"#ffe14d");}
      }
      if(jug.length===2&&(fase==="tanda"||fase==="fin")){
        const sd=suddenNow(),BH=sd?175:120;
        [A,B].forEach((j,i)=>{const X=i?W-500:40,act=fase==="tanda"&&pateaI()===i;ctx.fillStyle=act?"#1d2f55f0":"#0d1420e0";ctx.strokeStyle=act?"#ffe14d":"#5c7aa8";ctx.lineWidth=act?6:3;ctx.beginPath();if(ctx.roundRect)ctx.roundRect(X,20,460,BH,22);else ctx.rect(X,20,460,BH);ctx.fill();ctx.stroke();
          const dot=(v,cx,cy)=>{ctx.fillStyle=v===undefined?"#ffffff30":v?"#2ecc71":"#e74c3c";ctx.beginPath();ctx.arc(cx,cy,15,0,7);ctx.fill();};
          txt(j.n+"  "+j.tiros.filter(Boolean).length,X+230,58,40,"#fff");for(let q=0;q<5;q++)dot(j.tiros[q],X+230-88+q*44,108);
          if(sd){txt("M. Súbita",X+105,158,28,"#ffb347");const ex=j.tiros.slice(5),desde=Math.max(0,ex.length-4);for(let q=0;q<5;q++)dot(ex[desde+q],X+230+q*44,158);}});
        if(fase==="tanda")txt(sd?"¡Muerte súbita! Se patea hasta que uno erre":"Penal "+(Math.floor(k/2)+1)+" de 5",960,60,40,sd?"#ffb347":"#e9f1ff");
      }
    }
    function pintar(el){
      if(!canvas||!el.contains(canvas)){
        el.innerHTML='<div style="position:absolute;inset:0;background:#0b1630;display:grid;place-items:center"><canvas data-pen-canvas width="1920" height="1080" style="display:block;width:100%;height:100%;object-fit:contain"></canvas><div data-pen-overlay style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none"></div></div>';
        canvas=el.querySelector("[data-pen-canvas]");ctx=canvas.getContext("2d");}
      const o=el.querySelector("[data-pen-overlay]");
      if(fase==="tanda"){o.innerHTML="";o.style.background="none";}
      else{let h;const ctlTxt=fase==="config"?LRM("🎮 OK: empezar (también sin celular, contra la máquina)","🎮 OK: start (no phone needed, against the machine)","🎮 OK: начать (можно без телефона, против машины)")
        :fase==="fin"?LRM("🎮 OK: jugar otra vez","🎮 OK: play again","🎮 OK: сыграть ещё"):ctlJ()&&!ctlJ().listo?LRM("🎮 ◀ ▶ cambiar equipo · OK: listo","🎮 ◀ ▶ change team · OK: ready","🎮 ◀ ▶ сменить команду · OK: готово"):"";
        if(fase==="config")h='<h1 style="font-size:clamp(36px,7vw,110px);color:#ffda42;margin:0">⚽ Penales</h1><p style="font-size:clamp(20px,3vw,44px);margin:.3em 0">Tanda de penales de verdad: cada uno elige su equipo y se turnan para patear y atajar. El arco tiene 8 zonas y se elige a escondidas en el celular.</p><p style="font-size:clamp(16px,2.2vw,32px)">5 penales cada uno; si empatan, muerte súbita hasta que uno erre. Con un solo celular jugás contra la compu.</p>';
        else if(fase==="elegir")h='<h1 style="font-size:clamp(32px,5.5vw,90px);color:#ffda42;margin:0 0 .3em">Elijan su equipo</h1><div style="display:flex;gap:4vw;justify-content:center">'+jug.map(j=>'<div style="background:#0d1420cc;border:3px solid '+(j.listo?"#2ecc71":"#5c7aa8")+';border-radius:24px;padding:1.2vw 2vw;min-width:22vw"><b style="font-size:clamp(22px,3vw,48px)">'+esc(j.n)+(j.listo?" ✅":"")+'</b><div style="display:flex;gap:1vw;justify-content:center;margin-top:1vw">'+["pat","gol"].map(t=>'<div style="width:9vw;height:9vw;border-radius:18px;background:#22303c;overflow:hidden">'+(j.pj>=0?'<img src="'+penFoto(t,j.pj)+'" style="width:100%;height:100%;object-fit:contain">':'<span style="font-size:6vw;line-height:9vw">❔</span>')+'</div>').join("")+'</div><small style="font-size:clamp(14px,1.8vw,30px)">'+(j.pj>=0?"Equipo "+PEN_EQ[j.pj]+": "+esc(PEN_PAT[j.pj].n)+" y "+esc(PEN_GOL[j.pj].n):"Eligiendo…")+'</small></div>').join("")+'</div>';
        else{const g=jug[res],ga=jug[0].tiros.filter(Boolean).length,gb=jug[1].tiros.filter(Boolean).length;h='<h1 style="font-size:clamp(40px,8vw,130px);color:#ffda42;margin:0">🏆 ¡Ganó '+esc(g?g.n:"")+'!</h1><p style="font-size:clamp(24px,4vw,64px);margin:.2em 0">'+esc(jug[0].n)+" "+ga+" – "+gb+" "+esc(jug[1].n)+(jug[0].tiros.length>5?" (en muerte súbita)":"")+'</p><p style="font-size:clamp(16px,2.2vw,32px)">Jugá otra vez desde el celular.</p>';}
        if(ctlTxt)h+='<p style="font-size:clamp(16px,2.2vw,34px);color:#ffe14d;margin-top:.8em">'+ctlTxt+'</p>';
        o.style.background="#0b1630c8";o.innerHTML='<div style="text-align:center;color:white;text-shadow:0 4px 12px #000;padding:3vw">'+h+'</div>';}
      if(!raf)raf=requestAnimationFrame(frame);
    }
    function accion(m){
      if(m.a==="pen_start"){if(m.pid===T.mando&&(fase==="config"||fase==="fin"))start();return;}
      if(m.token!==token)return;const j=jug.find(x=>x.pid===m.pid);
      if(fase==="elegir"&&j){
        if(m.a==="pen_pj"&&Number.isInteger(m.i)&&m.i>=0&&m.i<PEN_N&&!j.listo){
          const o=jug.find(x=>x!==j);if(o&&o.pid!=="cpu"&&o.pj===m.i)return;
          j.pj=m.i;if(o&&o.pid==="cpu"&&o.pj===m.i)o.pj=otroEq(m.i);actualizar();return;}
        if(m.a==="pen_listo"&&j.pj>=0){j.listo=true;SND.tic();if(jug.every(x=>x.listo||!presente(x)))arrancarTanda();else actualizar();return;}}
      if(m.a==="pen_go"&&fase==="elegir"&&m.pid===T.mando){jug.forEach(x=>{x.listo=true;});arrancarTanda();return;}
      if(m.a==="pen_zona"&&fase==="tanda"&&sub==="pick"&&m.k===k&&Number.isInteger(m.z)&&m.z>=0&&m.z<8){
        if(jug[pateaI()].pid===m.pid)elegir("pat",m.z);else if(jug[atajaI()].pid===m.pid)elegir("gol",m.z);}
    }
    function cel(){return{pantalla:"penales",fase,sub,token,k,resta:Math.ceil(resta),
      patea:fase==="tanda"?jug[pateaI()].pid:"",ataja:fase==="tanda"?jug[atajaI()].pid:"",
      ya:{pat:elegidos.pat!==undefined,gol:elegidos.gol!==undefined},res:anim&&now0()-anim.t0>1500?anim.r:"",gana:fase==="fin"&&jug[res]?jug[res].pid:"",
      subita:fase==="tanda"&&suddenNow(),jug:jug.map(j=>({pid:j.pid,n:j.n,pj:j.pj,listo:j.listo,goles:j.tiros.filter(Boolean).length,tiros:j.tiros.length}))};}
    const now0=()=>performance.now();
    function fin(){dead=true;cancelAnimationFrame(raf);raf=0;canvas=ctx=null;}
    return{pintar,accion,cel,fin,tecla};
  }
  function crearPenalesCel(raiz,enviar,yo){
    let view="",listoLocal=false,tokenV=-1;
    function parar(){view="";}
    function pintar(c,cab,mando,tomar){
      if(c.token!==tokenV){tokenV=c.token;listoLocal=false;}
      const yoJ=(c.jug||[]).find(j=>j.pid===yo),menuB=mando?'<button type="button" class="tl-boton tl-chico" data-pen-menu>⟵ Menú</button>':"";
      let key,h;
      if(c.fase==="config"||c.fase==="fin"||!yoJ){
        key=["a",c.fase,mando,c.token,!!yoJ].join("|");
        const resu=c.fase==="fin"?'<p>'+(c.jug||[]).map(j=>esc(j.n)+" "+j.goles).join(" – ")+(c.gana===yo?" · ¡Ganaste! 🏆":"")+'</p>':"";
        /* 20/12/2026 (Gonzalo): al terminar, popup con el resultado como en los demás juegos. */
        if(c.fase==="fin"&&yoJ){const J=c.jug||[],gano=c.gana===yo,gan=J.find(j=>j.pid===c.gana);
          h='<div class="tl-sb-pop"><div class="tl-sb-pop-caja"><h2>'+(gano?'🏆 <span>¡Ganaste!</span>':'😢 <span>Ganó</span> '+esc(gan?gan.n:""))+'</h2>'
            +'<div class="tl-pen-pop-marc">'+J.map(j=>'<span>'+esc(j.n)+'</span><b>'+j.goles+'</b>').join('<i>–</i>')+'</div>'
            +(mando?'<button type="button" class="tl-boton tl-oro" data-pen-start>⚽ <span>Jugar otra vez</span></button>'+menuB:'<p>📺 <span>Mirá la tele</span></p>')+'</div></div>';}
        else if(c.fase==="config"||c.fase==="fin")h=mando?'<h2>⚽ '+(c.fase==="fin"?"¡Terminó!":"Penales")+'</h2>'+resu+'<p>Juegan los 2 primeros de la sala. Si estás solo, juega un rival online.</p><button type="button" class="tl-boton tl-oro" data-pen-start>'+(c.fase==="fin"?"Jugar otra vez":"Empezar")+'</button>'+menuB
          :'<h2>⚽ Penales</h2>'+resu+'<p>Mirá la tele. Quien tiene el mando empieza.</p><button type="button" class="tl-boton" data-pen-tomar>Tomar el control</button>';
        else h='<h2>⚽ Penales</h2><p>Esta tanda es de '+(c.jug||[]).map(j=>esc(j.n)).join(" y ")+'. Mirá la tele 📺</p>'+menuB;
      }else if(c.fase==="elegir"){
        const otro=(c.jug||[]).find(j=>j.pid!==yo),bloq=otro&&otro.pid!=="cpu"?otro.pj:-1;
        key=["e",c.token,yoJ.pj,yoJ.listo,mando,bloq].join("|");
        const grilla='<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">'+PEN_EQ.map((eq,i)=>{const no=bloq===i,sel=yoJ.pj===i;return'<button type="button" data-pen-pj="eq" data-i="'+i+'" '+(no?'disabled ':'')+'style="padding:6px;border-radius:14px;border:3px solid '+(sel?"#f5b301":"#3b2f55")+';background:'+(sel?"#3a2a10":"#1e1530")+';color:#fff;font:700 12px system-ui;'+(no?'opacity:.35':'')+'"><span style="display:flex;gap:4px">'+["pat","gol"].map(t=>'<img src="'+penFoto(t,i)+'" style="width:50%;aspect-ratio:1;object-fit:contain;background:#2a3d2a;border-radius:10px">').join("")+'</span><b style="display:block;margin-top:3px">Equipo '+eq+'</b><span style="display:block;line-height:1.15;font-weight:600">'+(no?"Ya lo eligió "+esc(otro.n):esc(PEN_PAT[i].n)+" y "+esc(PEN_GOL[i].n))+'</span></button>';}).join("")+'</div>';
        h=yoJ.listo?'<h2>✅ ¡Listo!</h2><p>Esperando al otro jugador…</p>'+(mando?'<button type="button" class="tl-boton" data-pen-go>▶ Empezar ya</button>':"")
          :'<h2>⚽ Elegí tu equipo</h2><p>Tu pateador patea tus penales y tu golero ataja los del otro.</p>'+grilla+'<button type="button" class="tl-boton tl-oro" data-pen-listo '+(yoJ.pj>=0?"":"disabled")+'>✅ Listo</button>'+(mando?'<button type="button" class="tl-boton" data-pen-go>▶ Empezar ya</button>':"");
        h+=menuB;
      }else{
        const rol=c.patea===yo?"pat":c.ataja===yo?"gol":"",ya=rol&&c.ya[rol];
        key=["t",c.token,c.k,c.sub,rol,ya,c.resta,c.res,mando].join("|");
        const marca=(c.subita?'<p style="color:#ffb347;font-weight:800">⚡ Muerte súbita</p>':'')+'<p style="opacity:.85">'+(c.jug||[]).map(j=>esc(j.n)+" "+j.goles).join(" – ")+'</p>';
        if(c.sub==="pick"&&rol&&!ya){
          h='<h2>'+(rol==="pat"?"🦶 ¿Dónde pateás?":"🧤 ¿Dónde te tirás?")+'</h2><p>⏱ '+c.resta+' s · que no vea el otro 🤫</p><div style="border:8px solid #f4f4f4;border-bottom:none;border-radius:6px 6px 0 0;background:repeating-linear-gradient(90deg,#ffffff14 0 2px,transparent 2px 22px),repeating-linear-gradient(0deg,#ffffff14 0 2px,transparent 2px 22px),#1d6b2e;display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(2,1fr);aspect-ratio:2.2;gap:4px;padding:4px">'+[0,1,2,3,4,5,6,7].map(z=>'<button type="button" data-pen-z="'+z+'" style="border:2px dashed #ffe14d99;border-radius:10px;background:#ffffff10;color:#fff;font:900 22px system-ui">'+(z+1)+'</button>').join("")+'</div>'+marca;
        }else h='<h2>'+(c.res==="gol"?"⚽ ¡GOOOL!":c.res==="atajo"?"🧤 ¡ATAJÓ!":c.res==="palo"?"¡AL PALO!":c.res==="afuera"?"¡AFUERA!":rol?"✓ Elegido":"📺 Mirá la tele")+'</h2><p>'+(c.sub==="pick"?(rol?"Esperando al otro… ⏱ "+c.resta+" s":"Están eligiendo…"):"Mirá la tele 📺")+'</p>'+marca;
        /* 23/12/2026 (Gonzalo): durante la tanda no va el «⟵ Menú» (apurado lo tocaban después de patear y salían del juego). Sigue al elegir equipo y al terminar. */
      }
      if(key===view&&raiz.querySelector("[data-pen-cel]"))return;view=key;
      raiz.innerHTML=cab+'<div class="tl-cel-caja" data-pen-cel>'+h+'</div>';
      const q=s=>raiz.querySelector(s);
      if(q("[data-pen-start]"))q("[data-pen-start]").onclick=()=>enviar("pen_start");
      if(q("[data-pen-tomar]"))q("[data-pen-tomar]").onclick=tomar;
      if(q("[data-pen-menu]"))q("[data-pen-menu]").onclick=()=>enviar("menu");
      if(q("[data-pen-go]"))q("[data-pen-go]").onclick=()=>enviar("pen_go",{token:c.token});
      if(q("[data-pen-listo]"))q("[data-pen-listo]").onclick=()=>enviar("pen_listo",{token:c.token});
      raiz.querySelectorAll("[data-pen-pj]").forEach(b=>b.onclick=()=>enviar("pen_pj",{token:c.token,tipo:b.dataset.penPj,i:+b.dataset.i}));
      raiz.querySelectorAll("[data-pen-z]").forEach(b=>b.onclick=()=>{try{navigator.vibrate?.(40);}catch(e){}raiz.querySelectorAll("[data-pen-z]").forEach(x=>x.disabled=true);b.style.background="#f5b301";enviar("pen_zona",{token:c.token,k:c.k,z:+b.dataset.penZ});});
    }
    return{pintar,parar};
  }

  /* Truco Uruguayo (04/12/2026, pedido de Gonzalo; para todos desde v134). 1 contra 1 en la tele: la mesa de boliche,
     las cartas jugadas y los cantos en grande; cada uno ve sus 3 cartas en el celular. Con un solo celular se juega
     contra Don Ramón (la compu). Reglas uruguayas: muestra, piezas (2,4,5,11,10 del palo de la muestra; si la muestra
     es pieza, el 12 toma su lugar), matas, flor obligatoria, envido / real envido / falta envido, truco / retruco /
     vale cuatro, irse al mazo. Arte de ChatGPT en assets/truco-tv/ (cartas armadas con PIL). */
  const TR_DIR="assets/truco-tv/",TR_PALOS=["espada","basto","oro","copa"],TR_VAL=[1,2,3,4,5,6,7,10,11,12];
  const trImg=c=>TR_DIR+"cartas/"+(c?c.p+c.v:"dorso")+".webp?v=3";
  /* Personajes sentados (04/12/2026): cada jugador elige uno en el celular; pj/<id>-1 de espaldas (asiento de acá),
     -2 de frente (asiento de enfrente), -3 mirando a la derecha (asiento izquierdo), -4 mirando a la izquierda. */
  const TR_PJ=[{id:"ramon",n:"Don Ramón"},{id:"pibe",n:"El Pibe"},{id:"tano",n:"El Tano"},{id:"doctor",n:"El Doctor"},{id:"rosa",n:"Doña Rosa"},{id:"flaca",n:"La Flaca"},{id:"colorada",n:"La Colorada"},{id:"profe",n:"La Profe"}];
  const trCad=p=>p.cadena.map(c=>typeof c==="number"?c+" tantos de "+(p.tipo==="flor"?"flor":"envido"):TR_TXT[c]).join(" + ");
  const TR_VOZ={ramon:"h1",doctor:"h1",tano:"h2",pibe:"h2",rosa:"m1",profe:"m1",flaca:"m2",colorada:"m2"};
  const trPjImg=(id,k)=>TR_DIR+"pj/"+id+"-"+k+".webp";
  const TR_TXT={flor:"Flor",contraflor:"Contra flor al resto",envido:"Envido",real:"Real envido",falta:"Falta envido",truco:"Truco",retruco:"Retruco",vale4:"Vale cuatro",quiero:"Quiero",noquiero:"No quiero",mazo:"Me voy al mazo"};
  const TR_SUBE={1:"truco",2:"retruco",3:"vale4"};
  function trReglas(muestra){
    const PZ=[2,4,5,11,10],PV={2:30,4:29,5:28,11:27,10:27};
    const pv=c=>c.p!==muestra.p?0:(PZ.includes(c.v)?c.v:(c.v===12&&PZ.includes(muestra.v)?muestra.v:0));
    const esP=c=>pv(c)>0,val=c=>PV[pv(c)]||0,tanto=c=>c.v>=10?0:c.v,extra=c=>esP(c)?val(c)%10:tanto(c);
    const fuerza=c=>{const v=pv(c);if(v)return 100-PZ.indexOf(v);const k=c.p+c.v;
      if(k==="espada1")return 90;if(k==="basto1")return 89;if(k==="espada7")return 88;if(k==="oro7")return 87;
      return{3:80,2:79,1:78,12:77,11:76,10:75,7:74,6:73,5:72,4:71}[c.v];};
    function envido(m){const pz=m.filter(esP).sort((a,b)=>val(b)-val(a));
      if(pz.length){const r=m.filter(c=>c!==pz[0]);return val(pz[0])+(r.length?Math.max(...r.map(extra)):0);}
      let best=Math.max(0,...m.map(tanto));
      for(const p of TR_PALOS){const t=m.filter(c=>c.p===p).map(tanto).sort((a,b)=>b-a);if(t.length>=2)best=Math.max(best,20+t[0]+t[1]);}
      return best;}
    function flor(m){if(m.length<3)return 0;const pz=m.filter(esP).sort((a,b)=>val(b)-val(a)),np=m.filter(c=>!esP(c));
      if(pz.length>=2||(pz.length===1&&np[0].p===np[1].p)){const r=m.filter(c=>c!==pz[0]);return val(pz[0])+r.reduce((s,c)=>s+extra(c),0);}
      if(!pz.length&&m.every(c=>c.p===m[0].p))return 20+m.reduce((s,c)=>s+tanto(c),0);return 0;}
    return{fuerza,envido,flor,esP};
  }
  function juegoTrucoTV(T,actualizar){
    /* 1 contra 1 o en parejas (2 contra 2, pedido de Gonzalo 04/12/2026). Asientos: 0 de espaldas (acá), 1 a la
       derecha, 2 de frente (enfrente), 3 a la izquierda; se juega en ese orden (a la derecha). Parejas: 0 y 2
       contra 1 y 3. Si faltan jugadores, completa la compu. pts/bazas/truco.puede son por pareja (eq). */
    let ultimaCarta=null; const solo=P.get("trucoSolo")==="1";
    let fase="config",token=0,jug=[],N=2,meta=30,pts=[0,0],mano=0,manos=[],mesa=[],lider=[],bazas=[],turno=0,muestra=null,R=null;
    let truco={nivel:1,puede:-1},pend=null,trucoPend=null,envidoHecho=false,envV=[],florV=[],florDicha=[];
    let cargandoTr=false,voces=true,anuncio=null,resumen=null,finMano=false,ganador=-1,cpuOcupado=false,dead=false,numMano=0,tim=[];
    const later=(f,ms)=>{const t=setTimeout(()=>{if(!dead)f();},ms);tim.push(t);return t;};
    const esCPU=i=>jug[i]&&jug[i].cpu;
    const eq=i=>i%2,rivales=t=>jug.map((j,i)=>i).filter(i=>eq(i)!==t);
    const eqN=t=>N===2?(jug[t]?jug[t].n:""):jug[t].n+" y "+jug[t+2].n;
    const elegido={};
    function pjLibre(no){const f=TR_PJ.find(p=>!no.includes(p.id));return(f||TR_PJ[0]).id;}
    function start(m,modo,vz){voces=vz!==false;const hum=T.jug.slice(0,modo==="2v2"?4:2);if(!hum.length)return;token++;meta=m===20?40:30;
      const H=hum.map(j=>({pid:j.pid,n:String(j.n||"Jugador").slice(0,12)})),C=()=>({pid:"cpu"+Math.random().toString(36).slice(2,7),n:"",cpu:true});
      if(modo==="2v2")jug=H.length===1?[H[0],C(),C(),C()]:H.length===2?[H[0],C(),H[1],C()]:H.length===3?[H[0],H[1],H[2],C()]:H;
      else jug=H.length===1?[H[0],C()]:H;
      N=jug.length;
      jug.forEach((j,i)=>{const usados=jug.slice(0,i).map(x=>x.pj);let e=j.cpu?(usados.includes("ramon")?pjLibre(usados):"ramon"):elegido[j.pid];
        if(!e||(usados.includes(e)&&TR_PJ.length>=N))e=pjLibre(usados);j.pj=e;
        if(j.cpu)j.n=(solo&&RIVAL_TR&&N===2?RIVAL_TR:"")||(TR_PJ.find(p=>p.id===e)||{}).n||"La compu";});
      pts=[0,0];ganador=-1;mano=Math.floor(Math.random()*N);numMano=0;fase="juego";
      const pre=[...TR_PALOS.flatMap(p=>TR_VAL.map(v=>trImg({p,v}))),trImg(null),TR_DIR+"boliche.webp",TR_DIR+"mesa-sola.webp",...jug.flatMap(j=>[1,2,3,4].map(k=>trPjImg(j.pj,k)))];
      /* 04/12/2026 (Gonzalo: «aparece primero un hombre, después otro, después la mesa»): no se muestra la mesa hasta
         tener todas las imágenes (o 6 s como máximo); mientras, «Barajando…». */
      const tk=token;cargandoTr=true;actualizar();
      const listas=pre.map(src=>new Promise(r=>{const o=new Image();o.onload=o.onerror=()=>r();o.src=src;if(o.complete)r();}));
      Promise.race([Promise.all(listas),new Promise(r=>setTimeout(r,6000))]).then(()=>{if(dead||tk!==token||!cargandoTr)return;cargandoTr=false;nuevaMano();});}
    function nuevaMano(){ultimaCarta=null;
      const mz=TR_PALOS.flatMap(p=>TR_VAL.map(v=>({p,v})));
      for(let i=mz.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[mz[i],mz[k]]=[mz[k],mz[i]];}
      mano=(mano+1)%N;numMano++;manos=jug.map((j,i)=>[mz[i],mz[i+N],mz[i+2*N]]);muestra=mz[3*N];R=trReglas(muestra);
      mesa=jug.map(()=>[]);lider=[];bazas=[];turno=mano;truco={nivel:1,puede:-1};pend=null;trucoPend=null;envidoHecho=false;florDicha=jug.map(()=>false);
      envV=manos.map(m=>R.envido(m));florV=manos.map(m=>R.flor(m));anuncio=null;resumen=null;finMano=false;
      SND.arranca();act();}
    function avisar(txt,sub,quien,color,voz){anuncio={txt,sub:sub||"",quien,color:color||"#ffe14d",t:performance.now()};
      if(voz&&voces&&jug[quien]){try{const au=new Audio(TR_DIR+"voz/"+(TR_VOZ[jug[quien].pj]||"h1")+"-"+voz+".mp3?v=2");au.play().catch(()=>{});}catch(e){}}
      later(actualizar,2700);sonar(/Truco|Retruco|Vale|Flor/.test(txt)?440:620,.18,"triangle",.08);}
    function sumar(t,p){if(fase!=="juego")return;pts[t]=Math.min(meta,pts[t]+p);if(pts[t]>=meta){ganador=t;fase="fin";finMano=true;if(P.get("trucoSolo")==="1")window.GYAAds?.complete("truco-uruguayo");SND.ok();setTimeout(()=>SND.ok(),300);}}
    const florPend=i=>florV[i]&&!florDicha[i]&&mesa[i].length===0;
    const florNoQ=p=>p.cadena.length===1?4:6+p.cadena.slice(0,-1).filter(x=>typeof x==="number").reduce((s,x)=>s+x,0);
    const florRival=t=>rivales(t).some(k=>florV[k]&&!florDicha[k]);
    const puedeEnvido=i=>!envidoHecho&&!florDicha.some(x=>x)&&!florV[i]&&bazas.length===0&&mesa[i].length===0&&!trucoPend&&truco.nivel===1&&(!pend||(pend.tipo==="truco"&&pend.nivel===2&&eq(pend.por)!==eq(i)));
    function opciones(i){const o=[];if(fase!=="juego"||finMano||i<0||cargandoTr)return o;
      if(pend){if(eq(pend.por)===eq(i))return o;
        if(pend.tipo==="flor"){if(!florV[i])return o;o.push("quiero","noquiero");if(pend.cadena[pend.cadena.length-1]!=="contraflor")o.push("tantos","contraflor");o.push("mazo");return o;}
        if(pend.tipo==="envido"&&florPend(i)){o.push("flor","mazo");return o;}
        o.push("quiero","noquiero");
        if(pend.tipo==="envido"){const u=pend.cadena[pend.cadena.length-1],ne=pend.cadena.filter(x=>x==="envido").length;
          if(u==="envido"){if(ne<2)o.push("envido");o.push("real","tantos","falta");}else if(u!=="falta")o.push("tantos","falta");}
        else{if(pend.nivel<4)o.push(TR_SUBE[pend.nivel]);if(florPend(i))o.push("flor");else if(puedeEnvido(i))o.push("envido","real","tantos","falta");}
        o.push("mazo");return o;}
      if(turno!==i)return o;
      if(florPend(i)){o.push("flor","mazo");return o;}
      o.push("carta");
      if(puedeEnvido(i))o.push("envido","real","tantos","falta");
      if(truco.nivel<4&&(truco.puede===-1||truco.puede===eq(i)))o.push(TR_SUBE[truco.nivel]);
      o.push("mazo");return o;}
    /* falta envido: si el que va ganando está en las malas, gana el partido; si está en las buenas, lo que le falta */
    const valorEnv=(c,g)=>typeof c==="number"?c:c==="envido"?2:c==="real"?3:Math.max(...pts)<meta/2&&g!==undefined?meta-pts[g]:Math.max(1,meta-Math.max(...pts));
    const mejor=(arr,t)=>Math.max(0,...jug.map((j,i)=>eq(i)===t?arr[i]:0));
    function ganadorMano(){const B=bazas,c0=B.filter(x=>x===0).length,c1=B.filter(x=>x===1).length;
      if(c0>=2)return 0;if(c1>=2)return 1;
      if(B.length===2){if(B[0]===-1&&B[1]!==-1)return B[1];if(B[0]!==-1&&B[1]===-1)return B[0];}
      if(B.length===3){if(B[2]===-1)return B[0]!==-1?B[0]:(B[1]!==-1?B[1]:eq(mano));return B[2];}
      return null;}
    function terminarMano(g,p,motivo,forzar){if(finMano&&!forzar)return;if(fase!=="juego"){act();return;}
      finMano=true;sumar(g,p);resumen={g,p,motivo};
      SND[jug.some((j,i)=>eq(i)===g&&!j.cpu)?"ok":"mal"]();act();if(fase==="juego")later(nuevaMano,4200);}
    function jugarCarta(i,idx){const c=manos[i][idx];if(!c)return;manos[i].splice(idx,1);const b=bazas.length;
      if(!mesa.some(x=>x.length>b))lider[b]=i;mesa[i].push(c);ultimaCarta={n:jug[i].n,c};SND.tic();
      if(mesa.every(x=>x.length>b)){
        let top=-1,quien=-1;for(let s=0;s<N;s++){const k=(lider[b]+s)%N,f=R.fuerza(mesa[k][b]);if(f>top){top=f;quien=k;}}
        const eqs=new Set(jug.map((j,k)=>k).filter(k=>R.fuerza(mesa[k][b])===top).map(eq)),w=eqs.size>1?-1:eq(quien);bazas.push(w);
        const g=ganadorMano();if(g!==null){finMano=true;act();later(()=>terminarMano(g,truco.nivel,"bazas",true),900);return;}
        turno=quien;}
      else turno=(i+1)%N;
      act();}
    /* Flor (04/12/2026, como pidió Gonzalo): quien tiene flor la canta antes de tirar su primera carta (si le
       cantan envido, contesta con flor y el envido se anula). Si los rivales no tienen flor: +3. Si tienen: «con flor
       quiero» (+6 a la pareja de la flor más alta), «con flor me achico» (+4 a los que cantaron), «N tantos de flor»
       o «contra flor al resto». */
    function cantar(i,c,n){const t=eq(i);
      if(c==="flor"){florDicha[i]=true;envidoHecho=true;if(pend&&pend.tipo==="envido"){pend=trucoPend;trucoPend=null;}
        if(florRival(t)){if(pend&&pend.tipo==="truco")trucoPend=pend;pend={tipo:"flor",por:i,cadena:["flor"]};avisar("¡Flor!",jug[i].n+" canta flor",i,"#ff9f43","flor");}
        else{avisar("¡Flor!",jug[i].n+" tiene flor: +3",i,"#ff9f43","flor");sumar(t,3);if(fase!=="juego")finMano=true;}
        act();return;}
      if(pend&&pend.tipo==="flor"&&(c==="tantos"||c==="contraflor")){florDicha[i]=true;pend.cadena.push(c==="tantos"?n:c);pend.por=i;
        avisar(c==="tantos"?"¡"+n+" tantos de flor!":"¡Contra flor al resto!",jug[i].n+" canta",i,"#ff9f43",c==="tantos"?"tantosflor":"contraflor");act();return;}
      if(c==="envido"||c==="real"||c==="falta"||c==="tantos"){const v=c==="tantos"?n:c;
        if(pend&&pend.tipo==="envido")pend.cadena.push(v),pend.por=i;
        else{if(pend&&pend.tipo==="truco")trucoPend=pend;pend={tipo:"envido",por:i,cadena:[v]};}
        avisar("¡"+(c==="tantos"?n+" tantos de envido":TR_TXT[c])+"!",jug[i].n+" canta",i,null,c);}
      else{const resp=!!(pend&&pend.tipo==="truco"),nv=resp?pend.nivel+1:truco.nivel+1;
        if(resp)truco.nivel=pend.nivel;
        pend={tipo:"truco",por:i,nivel:nv};avisar("¡"+(resp?"Quiero ":"")+TR_TXT[c]+"!",jug[i].n+" canta",i,"#ff6b6b",(resp&&c!=="truco"?"q":"")+c);}
      act();}
    function responder(i,r){const p=pend;if(!p)return;const tp=eq(p.por);
      if(p.tipo==="flor"){jug.forEach((j,k)=>{if(florV[k])florDicha[k]=true;});pend=trucoPend;trucoPend=null;
        if(r==="quiero"){const a=mejor(florV,0),b=mejor(florV,1),g=a>b?0:b>a?1:eq(mano),v=p.cadena.includes("contraflor")?valorEnv("falta",g):6+p.cadena.filter(x=>typeof x==="number").reduce((s,x)=>s+x,0);
          avisar("Flor: gana "+eqN(g),eqN(0)+" "+a+" · "+eqN(1)+" "+b+" → +"+v,i,"#ff9f43",p.cadena.length===1?"conflor":"quiero");sumar(g,v);}
        else{const v=florNoQ(p);avisar(p.cadena.length===1?"Con flor me achico":"No quiero",eqN(tp)+" se lleva"+(N>2?"n ":" ")+v,i,"#c8d6e5",p.cadena.length===1?"achico":"noquiero");sumar(tp,v);}
        if(fase!=="juego")finMano=true;act();return;}
      if(p.tipo==="envido"){envidoHecho=true;pend=trucoPend;trucoPend=null;
        if(r==="quiero"){const a=mejor(envV,0),b=mejor(envV,1),g=a>b?0:b>a?1:eq(mano),pts2=p.cadena.reduce((s,c)=>s+valorEnv(c,g),0);
          avisar("Envido: gana "+eqN(g),eqN(0)+" "+a+" · "+eqN(1)+" "+b+" → +"+pts2,i,null,"quiero");sumar(g,pts2);}
        else{const pts2=Math.max(1,p.cadena.slice(0,-1).reduce((s,c)=>s+valorEnv(c),0));avisar("No quiero",eqN(tp)+" se lleva"+(N>2?"n ":" ")+pts2,i,"#c8d6e5","noquiero");sumar(tp,pts2);}
        if(fase!=="juego")finMano=true;act();return;}
      if(r==="quiero"){truco.nivel=p.nivel;truco.puede=eq(i);pend=null;avisar("¡Quiero!",jug[i].n+" acepta el "+TR_TXT[TR_SUBE[p.nivel-1]].toLowerCase(),i,"#2ecc71","quiero");act();return;}
      pend=null;avisar("No quiero",jug[i].n+" no acepta",i,"#c8d6e5","noquiero");terminarMano(tp,p.nivel-1,"noquiero");}
    function mazo(i){let p=truco.nivel;const t=eq(i);
      if(pend&&eq(pend.por)!==t){const tp=eq(pend.por);if(pend.tipo==="truco")p=pend.nivel-1;else if(pend.tipo==="flor"){sumar(tp,florNoQ(pend));if(trucoPend)p=trucoPend.nivel-1;}else{const e=Math.max(1,pend.cadena.slice(0,-1).reduce((s,c)=>s+valorEnv(c),0));sumar(tp,e);if(trucoPend)p=trucoPend.nivel-1;}}
      pend=null;trucoPend=null;avisar("Me voy al mazo",(N>2?eqN(t)+" se van":jug[i].n+" se va"),i,"#c8d6e5","mazo");terminarMano(1-t,p,"mazo");}
    /* La compu (Don Ramón y compañía): juega parejo, ni regalado ni imposible. */
    function cpuMira(){if(cpuOcupado||fase!=="juego"||finMano)return;const i=jug.findIndex((j,k)=>j.cpu&&opciones(k).length);if(i<0)return;
      cpuOcupado=true;
      later(()=>{cpuOcupado=false;if(fase!=="juego"||finMano)return;const o2=opciones(i);if(!o2.length){cpuMira();return;}cpuJuega(i,o2);},1300+Math.random()*1200);}
    function cpuJuega(i,op){const t=eq(i),m=manos[i],fz=m.map(c=>R.fuerza(c)),best=Math.max(0,...fz),gan=bazas.filter(x=>x===t).length,per=bazas.filter(x=>x===1-t).length,rnd=Math.random();
      if(op.includes("flor"))return cantar(i,"flor");
      if(pend){
        if(pend.tipo==="flor"){const f=florV[i];if(op.includes("contraflor")&&f>=35&&rnd<.3)return cantar(i,"contraflor");return responder(i,f>=31||rnd<.3?"quiero":"noquiero");}
        if(pend.tipo==="envido"){const u=pend.cadena[pend.cadena.length-1],thr=typeof u==="number"?25+Math.min(u,8):{envido:26,real:28,falta:30}[u],e=mejor(envV,t);
          if(e>=31&&op.includes("real")&&rnd<.45)return cantar(i,"real");
          return responder(i,e>=thr||rnd<.08?"quiero":"noquiero");}
        if(op.includes("envido")&&envV[i]>=28&&rnd<.65)return cantar(i,envV[i]>=31?"real":"envido");
        let pr=.15+(best-75)/28+.3*gan-.3*per;const sube=TR_SUBE[pend.nivel];
        if(best>=96&&sube&&op.includes(sube)&&Math.random()<.35)return cantar(i,sube);
        return responder(i,Math.random()<pr?"quiero":"noquiero");}
      if(op.includes("envido")&&envV[i]>=27&&rnd<.55)return cantar(i,envV[i]>=31&&Math.random()<.4?"real":"envido");
      const sube=TR_SUBE[truco.nivel];
      if(sube&&op.includes(sube)&&((best>=88+(truco.nivel-1)*4&&Math.random()<.45)||(truco.nivel===1&&Math.random()<.08)||(gan>=1&&best>=80&&Math.random()<.3)))return cantar(i,sube);
      const b=bazas.length,ord=m.map((c,k)=>({k,f:R.fuerza(c)})).sort((a,b2)=>a.f-b2.f);
      const fOpp=Math.max(-1,...jug.map((j,k)=>eq(k)!==t&&mesa[k][b]?R.fuerza(mesa[k][b]):-1)),fCom=Math.max(-1,...jug.map((j,k)=>k!==i&&eq(k)===t&&mesa[k][b]?R.fuerza(mesa[k][b]):-1));
      let k;
      if(fOpp<0&&fCom<0)k=b===0&&ord.length===3?ord[1].k:ord[ord.length-1].k;
      else if(fCom>fOpp)k=ord[0].k;
      else{const g2=ord.find(x=>x.f>fOpp);k=g2?g2.k:ord[0].k;}
      jugarCarta(i,k);}
    function act(){actualizar();cpuMira();}
    function accion(m){
      if(m.a==="tr_pj"){if((fase==="config"||fase==="fin")&&TR_PJ.some(p=>p.id===m.id)&&T.jug.some(j=>j.pid===m.pid)){
        const ocupado=Object.entries(elegido).some(([k,v])=>k!==m.pid&&v===m.id&&T.jug.some(j=>j.pid===k));
        if(!ocupado||TR_PJ.length<2){elegido[m.pid]=m.id;actualizar();}}return;}
      if(m.a==="tr_start"){if(m.pid===T.mando&&(fase==="config"||fase==="fin"))start(m.meta,m.modo,m.voz);return;}
      if(m.token!==token||fase!=="juego"||finMano)return;const i=jug.findIndex(j=>j.pid===m.pid);if(i<0)return;const op=opciones(i);
      if(m.a==="tr_carta"&&op.includes("carta")&&Number.isInteger(m.i)&&m.i>=0&&m.i<manos[i].length)return jugarCarta(i,m.i);
      if(m.a==="tr_canto"&&m.c==="tantos"&&!(Number.isInteger(m.n)&&m.n>=1&&m.n<=30))return;
      if(m.a==="tr_canto"&&op.includes(m.c)&&m.c!=="quiero"&&m.c!=="noquiero"&&m.c!=="mazo"&&m.c!=="carta")return cantar(i,m.c,m.n);
      if(m.a==="tr_resp"&&(m.r==="quiero"||m.r==="noquiero")&&op.includes(m.r))return responder(i,m.r);
      if(m.a==="tr_mazo"&&op.includes("mazo"))return mazo(i);}
    /* Tele: escena en coordenadas 1920x1080 (1920 = 100vw). Asiento -> pose del personaje y lugar de sus cartas. */
    const ASIENTO={2:[{k:1,cx:960,by:1335,h:700,z:3,cx0:820,cy:680,dx:104,dy:0},{k:2,cx:960,by:885,h:470,z:1,cx0:840,cy:585,dx:104,dy:0}],
      4:[{k:1,cx:960,by:1335,h:700,z:3,cx0:830,cy:690,dx:55,dy:0},{k:4,cx:1325,by:1010,h:520,z:3,cx0:1020,cy:590,dx:0,dy:36},{k:2,cx:960,by:885,h:470,z:1,cx0:830,cy:565,dx:55,dy:0},{k:3,cx:595,by:1010,h:520,z:3,cx0:740,cy:590,dx:0,dy:36}]};
    const CAJA={2:[[2,80],[62,38]],4:[[2,80],[80,46],[62,30],[2,46]]};
    /* 24/12/2026 (Gonzalo: «en Android TV el truco se agranda y achica»): la mesa se repinta entera; las animaciones
       ahora corren solo la primera vez (cartas nuevas, resumen nuevo) y el cartel grande sigue desde donde iba. */
    const trVistas=new Set();let trResVisto=null;
    function pintar(el){
      const now=performance.now();
      if(fase==="juego"&&cargandoTr){el.innerHTML='<div style="position:absolute;inset:0;background:#1a0f08;display:grid;place-items:center;color:#ffda42;font:900 4vw system-ui,sans-serif;text-shadow:0 .3vw 1vw #000">🃏 Barajando las cartas…</div>';return;}
      let h='<style>@keyframes trPop{0%{transform:translate(-50%,-50%) scale(.4);opacity:0}15%{transform:translate(-50%,-50%) scale(1.1);opacity:1}25%{transform:translate(-50%,-50%) scale(1)}85%{opacity:1}100%{opacity:0}}@keyframes trIn{from{opacity:0;transform:translateY(-3vw) scale(1.2)}to{opacity:1}}</style>';
      h+='<div style="position:absolute;inset:0;background:#1a0f08 url('+TR_DIR+'boliche.webp) center/cover no-repeat;overflow:hidden;color:#fff;font-family:system-ui,sans-serif">';
      const v=n=>(n/19.2).toFixed(2)+"vw",pjE=(id,k,cx,by,alto,z)=>'<img src="'+trPjImg(id,k)+'" style="position:absolute;left:'+v(cx)+';transform:translateX(-50%);top:'+v(by-alto)+';height:'+v(alto)+';z-index:'+z+';filter:drop-shadow(0 .6vw 1vw #0008)">';
      if(fase!=="config"){h+='<div style="position:absolute;left:0;top:50%;width:100vw;height:56.25vw;transform:translateY(-50%)">';
        const A=ASIENTO[N]||ASIENTO[2];
        jug.forEach((j,i)=>{const a=A[i];h+=pjE(j.pj,a.k,a.cx,a.by,a.h,a.z);});
        h+='<img src="'+TR_DIR+'mesa-sola.webp" style="position:absolute;left:'+v(640)+';top:'+v(578)+';width:'+v(640)+';height:'+v(472)+';z-index:2;filter:drop-shadow(0 1vw 1.4vw #0009)">';
        const W=solo?125:(N>2?76:88),cm=(c,x,y,rot,extra)=>'<img src="'+trImg(c)+'" style="position:absolute;left:'+v(x)+';top:'+v(y)+';width:'+v(W)+';transform:rotate('+(rot||0)+'deg);border-radius:'+v(8)+';box-shadow:0 '+v(8)+' '+v(18)+' #000a;z-index:4;'+(extra||"")+'">';
        const MW=solo?80:50;
        h+=cm(muestra,1124,712,90,"width:"+v(MW)+";border:"+v(3)+" solid #ffda42")+cm(null,1192,698,-6,"width:"+v(MW)+";box-shadow:"+v(2)+" "+v(2)+" 0 #e8dcc0,"+v(4)+" "+v(4)+" 0 #c9b98f,"+v(6)+" "+v(6)+" 0 #e8dcc0,0 "+v(8)+" "+v(14)+" #000a")+'<div style="position:absolute;left:'+v(1095)+';top:'+v(780)+';width:'+v(110)+';text-align:center;font:900 '+v(19)+' system-ui;color:#ffda42;text-shadow:0 '+v(2)+' '+v(6)+' #000;z-index:5">MUESTRA</div>';
        jug.forEach((j,i)=>mesa[i].forEach((c,b)=>{const a=A[i],w=bazas[b],gris=w!==undefined&&w!==-1&&w!==eq(i);h+=cm(c,a.cx0+b*a.dx,a.cy+b*a.dy,((i*3+b*7)%9-4),(gris?"filter:brightness(.55);":"")+(w===eq(i)?"outline:"+v(5)+" solid #2ecc71;":"")+(()=>{const k=numMano+"|"+i+"|"+b+"|"+c;if(trVistas.has(k))return"";trVistas.add(k);if(trVistas.size>400)trVistas.clear(),trVistas.add(k);return"animation:trIn .35s ease-out";})());}));
        h+='</div>';}
      const caja=(x,y,w,inner,borde)=>'<div style="position:absolute;left:'+x+'%;top:'+y+'%;width:'+w+'%;background:#120a05dd;border:.25vw solid '+(borde||"#c9a25a")+';border-radius:1.2vw;padding:.8vw 1vw;text-align:center;box-shadow:0 .5vw 1.5vw #000a">'+inner+'</div>';
      if(fase==="config"){
        h+='<div style="position:absolute;inset:0;display:grid;place-items:center;background:#0008"><div style="text-align:center;text-shadow:0 .3vw 1vw #000;max-width:80vw"><h1 style="font-size:6vw;color:#ffda42;margin:0">🃏 Truco Uruguayo</h1><p style="font-size:2.3vw;margin:.6em 0">Muestra, piezas, flor, envido y truco. Cada uno ve sus cartas en el celular.</p><p style="font-size:1.8vw">1 contra 1 o en parejas (2 contra 2); si faltan jugadores, completa la compu 🧉. El del mando elige 15 malas y 15 buenas, o 20 y 20. Los puntos se anotan con porotos.</p></div></div>';}
      else{
        /* porotos: de a 5 juntitos; al entrar en las buenas, un poroto negro grande y sigue la cuenta */
        const mitad=meta/2,poroto=n=>'<i style="display:inline-block;width:1.25vw;height:1.65vw;margin:0 -.1vw;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fffaf0,#efe0bd 45%,#b89462);box-shadow:inset -.1vw -.12vw .2vw #7a5a3299,0 .12vw .18vw #0009;transform:rotate('+((n*37)%40-20)+'deg)"></i>',
          negro='<i style="display:inline-block;width:1.7vw;height:2.3vw;margin:0 .5vw;border-radius:50%;background:radial-gradient(circle at 35% 28%,#777,#222 50%,#000);box-shadow:0 .12vw .25vw #000c;vertical-align:middle"></i>',
          grupos=(a,b)=>{let o="";for(let k=a;k<b;k+=5){o+='<span style="display:inline-flex;margin-right:.55vw;vertical-align:middle">';for(let q=k;q<Math.min(b,k+5);q++)o+=poroto(q);o+='</span>';}return o;},
          fila=t=>{const p=pts[t];return'<div style="display:flex;align-items:center;gap:.6vw;height:2.6vw;margin:.25vw 0"><b style="width:'+(N>2?19:8.5)+'vw;text-align:right;font-size:'+(N>2?1.4:1.6)+'vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(eqN(t))+'</b><b style="width:3.4vw;text-align:center;font-size:2.2vw;color:#ffda42">'+p+'</b><span style="display:inline-flex;align-items:center;min-width:36vw">'+grupos(0,Math.min(p,mitad))+(p>=mitad?negro+grupos(mitad,p):"")+'</span><span style="font-size:1.05vw;opacity:.85;width:4.5vw">'+(p>=mitad?"buenas":"malas")+'</span></div>';};
        h+='<div style="position:absolute;left:50%;top:1.2%;transform:translateX(-50%);background:#120a05e6;border:.25vw solid #c9a25a;border-radius:1.2vw;padding:.5vw 1.2vw;box-shadow:0 .5vw 1.5vw #000a;z-index:6"><div style="font-size:1.1vw;opacity:.8;text-align:center">'+mitad+' malas y '+mitad+' buenas</div>'+fila(0)+fila(1)+'</div>';
        /* jugadores */
        const CJ=CAJA[N]||CAJA[2];
        jug.forEach((j,i)=>{const [x,y]=CJ[i],act2=!finMano&&fase==="juego"&&((pend&&opciones(i).length>0)||(!pend&&turno===i));
          h+=caja(x,y,N>2?17:20,'<div style="font-size:'+(N>2?1.7:2)+'vw;font-weight:900">'+esc(j.n)+(mano===i?' <span style="font-size:1.1vw;background:#ffda42;color:#000;border-radius:.6vw;padding:.1vw .5vw;vertical-align:middle">MANO</span>':'')+'</div>'+(N>2?'<div style="font-size:1.1vw;opacity:.8">Pareja '+(eq(i)?"B":"A")+'</div>':'')+(act2?'<div style="font-size:1.3vw;color:#ffe14d;margin-top:.3vw">'+(pend?"Tiene que responder…":"Le toca jugar")+'</div>':''),act2?"#ffe14d":"#c9a25a");});
        if(pend){const t=pend.tipo==="truco"?TR_TXT[TR_SUBE[pend.nivel-1]]:trCad(pend);
          h+='<div style="position:absolute;left:50%;bottom:3%;transform:translateX(-50%);background:#000c;border-radius:1.4vw;padding:.8vw 2vw;font-size:2vw;font-weight:900;color:#ffe14d;white-space:nowrap;z-index:6">'+esc(jug[pend.por].n)+' cantó '+t+' · ¿'+esc(eqN(1-eq(pend.por)))+(N>2?' quieren?':' quiere?')+'</div>';}
        else if(truco.nivel>1)h+='<div style="position:absolute;left:2%;top:4%;background:#a51c1ccc;border-radius:1vw;padding:.5vw 1.2vw;font-size:1.6vw;font-weight:900">🔥 '+TR_TXT[TR_SUBE[truco.nivel-1]]+' (vale '+truco.nivel+')</div>';
        if(anuncio&&now-anuncio.t<2600)h+='<div style="position:absolute;left:50%;top:30%;transform:translate(-50%,-50%);text-align:center;animation:trPop 2.6s ease-out forwards;animation-delay:-'+Math.round(now-anuncio.t)+'ms;pointer-events:none;z-index:7"><div style="font:900 7vw system-ui;color:'+anuncio.color+';-webkit-text-stroke:.35vw #1a0f08;paint-order:stroke;white-space:nowrap">'+esc(anuncio.txt)+'</div><div style="font:800 2.2vw system-ui;background:#000b;border-radius:1vw;padding:.4vw 1.4vw;display:inline-block">'+esc(anuncio.sub)+'</div></div>';
        if(resumen&&fase==="juego"&&!(anuncio&&now-anuncio.t<2600))h+='<div style="position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);background:#120a05ee;border:.3vw solid #ffda42;border-radius:1.6vw;padding:1.5vw 3vw;text-align:center;'+(trResVisto===resumen?'':(trResVisto=resumen,'animation:trIn .3s;'))+'z-index:7"><div style="font:900 3.6vw system-ui;color:#ffda42">'+esc(eqN(resumen.g))+(N>2?' ganan la mano':' gana la mano')+'</div><div style="font-size:2vw;margin-top:.4vw">+'+resumen.p+(resumen.motivo==="mazo"?" (se fueron al mazo)":resumen.motivo==="noquiero"?" (no quisieron)":truco.nivel>1?" ("+TR_TXT[TR_SUBE[truco.nivel-1]].toLowerCase()+")":"")+'</div></div>';
        if(fase==="fin")h+='<div style="position:absolute;inset:0;display:grid;place-items:center;background:#000a;z-index:8"><div style="text-align:center;text-shadow:0 .3vw 1vw #000"><h1 style="font-size:'+(N>2?5.5:7)+'vw;color:#ffda42;margin:0">🏆 ¡Gan'+(N>2?'aron ':'ó ')+esc(eqN(ganador))+'!</h1><p style="font-size:3.4vw;margin:.3em 0">'+esc(eqN(0))+' '+pts[0]+' – '+pts[1]+' '+esc(eqN(1))+'</p><p style="font-size:2vw">Jugá otra vez desde el celular.</p></div></div>';
      }
      h+='</div>';el.innerHTML=h;}
    function cel(){const o={},mm={},ev={},fl={},eqs={};jug.forEach((j,i)=>{o[j.pid]=opciones(i);mm[j.pid]=manos[i];ev[j.pid]=envV[i];fl[j.pid]=florV[i];eqs[j.pid]=eq(i);});
      const sala={};T.jug.forEach(j=>{if(elegido[j.pid])sala[j.pid]={id:elegido[j.pid],n:String(j.n||"").slice(0,12)};});
      return{pantalla:"truco",ultimaCarta,fase,token,meta,pts,finMano,numMano,N,jug:jug.map(j=>({pid:j.pid,n:j.n,pj:j.pj})),eqs,eqN:[0,1].map(t=>jug.length?eqN(t):""),pjs:sala,mano:jug[mano]?jug[mano].pid:"",turno:jug[turno]?jug[turno].pid:"",muestra,
        bazas,truco:truco.nivel,pend:pend?{tipo:pend.tipo,por:jug[pend.por].pid,canto:pend.tipo==="truco"?TR_TXT[TR_SUBE[pend.nivel-1]]:trCad(pend),largo:pend.tipo==="truco"?0:pend.cadena.length}:null,
        op:o,manos:mm,env:ev,flor:fl,gana:fase==="fin"?ganador:-1};}
    function fin(){dead=true;tim.forEach(clearTimeout);}
    return{pintar,accion,cel,fin};
  }
  function crearTrucoCel(raiz,enviar,yo){
    let view="",trN=5,trModo="1v1",trVoz=true,trPaso=1;
    function parar(){view="";}
    function pintar(c,cab,mando,tomar){
      const yoJ=(c.jug||[]).find(j=>j.pid===yo),menuB=mando?'<button type="button" class="tl-boton tl-chico" data-tr-menu>Volver</button>':"";
      const marca='<p style="font-weight:800">'+(c.eqN||[]).map((n,i)=>esc(n)+" "+c.pts[i]).join(" – ")+' <small style="opacity:.7">('+(c.meta/2)+' y '+(c.meta/2)+')</small></p>';
      let h;const key=JSON.stringify([c,mando]);
      if(key===view&&raiz.querySelector("[data-tr-cel]"))return;view=key;
      if(c.fase!=="juego"){
        const resu=c.fase==="fin"?marca+'<p>'+(c.eqs&&c.eqs[yo]!==undefined&&c.eqs[yo]===c.gana?"¡Ganaste! 🏆":"¡Terminó!")+'</p>':"";
        const pjs=c.pjs||{},mio=(pjs[yo]||{}).id;
        const elegir='<p style="font-weight:800;margin-bottom:4px">Elegí tu personaje</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:10px">'+TR_PJ.map(p=>{
          const de=Object.entries(pjs).find(([k,x])=>k!==yo&&x.id===p.id),bloq=de&&TR_PJ.length>=2;
          return'<button type="button" data-tr-pj="'+p.id+'" '+(bloq?"disabled":"")+' style="padding:4px 2px;border-radius:12px;border:3px solid '+(mio===p.id?"#ffda42":"#ffffff22")+';background:'+(mio===p.id?"#3a2a08":"#0004")+';color:#fff;opacity:'+(bloq?.45:1)+'"><img src="'+trPjImg(p.id,2)+'" style="width:100%;height:70px;object-fit:contain;display:block"><span style="font-size:11px;font-weight:800;display:block;line-height:1.1">'+esc(p.n)+'</span>'+(bloq?'<span style="font-size:10px;display:block">'+esc(de[1].n)+'</span>':"")+'</button>';}).join("")+'</div>';
        /* 14/12/2026 (Gonzalo): en dos pasos para que entre en el celu de costado: 1) personaje, 2) cómo juegan y a cuánto. */
        h=mando&&trPaso===1?'<h2>🃏 Truco Uruguayo</h2>'+resu+elegir+'<button type="button" class="tl-boton tl-oro" data-tr-sig>Siguiente ▶</button>'+menuB
          :mando?'<h2>🃏 Truco Uruguayo</h2>'+resu+'<p style="font-weight:800;margin-bottom:4px">¿Cómo juegan?</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+['1v1','2v2'].map(x=>'<button type="button" class="tl-boton '+(trModo===x?"tl-oro":"")+'" data-tr-modo="'+x+'" style="margin:0;padding:10px;font-size:15px">'+(x==="1v1"?"👤 1 contra 1":"👥 En parejas (2 contra 2)")+'</button>').join("")+'</div><p style="font-size:13px;opacity:.8">'+(trModo==="2v2"?"Parejas: el 1.º y el 3.º de la sala contra el 2.º y el 4.º (con 2, juegan juntos contra la compu). Si faltan, completa la compu 🧉.":"Juegan los 2 primeros de la sala. Si estás solo, contra Don Ramón 🧉.")+'</p><button type="button" class="tl-boton" data-tr-voz style="margin:0 0 8px">'+(trVoz?"🔊 Con voces (los jugadores hablan en la tele)":"🔇 Sin voces")+'</button><button type="button" class="tl-boton tl-oro" data-tr-start="15">15 malas y 15 buenas</button><button type="button" class="tl-boton" data-tr-start="20">20 malas y 20 buenas</button><button type="button" class="tl-boton tl-chico" data-tr-atras>◀ Cambiar personaje</button>'
          :'<h2>🃏 Truco Uruguayo</h2>'+resu+elegir+'<p>Mirá la tele. Quien tiene el mando empieza.</p><button type="button" class="tl-boton" data-tr-tomar>Tomar el control</button>';
      }else if(!yoJ){h='<h2>🃏 Truco</h2>'+marca+'<p>Esta partida es de '+(c.jug||[]).map(j=>esc(j.n)).join(" y ")+'. Mirá la tele 📺</p>'+menuB;}
      else{
        const op=(c.op||{})[yo]||[],mia=(c.manos||{})[yo]||[],juega=op.includes("carta"),E=c.eqs||{},miEq=E[yo];
        const nom=pid=>((c.jug||[]).find(j=>j.pid===pid)||{}).n||"",turnoN=nom(c.turno),compa=(c.jug||[]).find(j=>j.pid!==yo&&E[j.pid]===miEq);
        let est;
        if(c.finMano)est=P.get("trucoSolo")==="1"?"Mirá la mesa":"Mirá la tele 📺";
        else if(c.pend&&E[c.pend.por]!==miEq)est='<b style="color:#ff6b6b">'+esc(nom(c.pend.por))+(c.N>2?' les cantó ':' te cantó ')+esc(c.pend.canto)+'</b>'+(c.N>2&&!op.length?'<br><small>Contesta tu compañero</small>':'');
        else if(c.pend)est=(c.pend.por===yo?"":esc(nom(c.pend.por))+" cantó "+esc(c.pend.canto)+". ")+"Esperando la respuesta…";
        else if(op.includes("flor"))est='<b style="color:#ff9f43">🌸 Tenés flor: cantala</b>';
        else if(juega)est='<b style="color:#2ecc71">Te toca: tocá una carta</b>';
        else est="Juega "+esc(turnoN||"el otro")+"…";
        const cartas='<div style="display:flex;gap:6px;justify-content:center">'+mia.map((k,i)=>'<button type="button" data-tr-carta="'+i+'" '+(juega?"":"disabled")+' style="flex:1;max-width:31%;padding:0;border:3px solid '+(juega?"#ffe14d":"transparent")+';border-radius:10px;background:none"><img src="'+trImg(k)+'" style="width:100%;display:block;border-radius:8px"></button>').join("")+'</div>';
        const B=(a,t,cl)=>'<button type="button" class="tl-boton '+(cl||"")+'" '+a+' style="padding:10px;font-size:15px">'+t+'</button>';
        const cantos=["flor","contraflor","envido","real","falta","truco","retruco","vale4"].filter(x=>op.includes(x)).map(x=>B('data-tr-canto="'+x+'"',(x==="truco"||x==="retruco"||x==="vale4"?"🔥 ":x==="flor"||x==="contraflor"?"🌸 ":"")+(c.pend&&c.pend.por!==yo&&/truco|retruco|vale4/.test(x)?"Quiero ":"")+TR_TXT[x],/truco|retruco|vale4/.test(x)?"tl-oro":""));
        /* 04/12/2026 (Gonzalo: «no vi la opción de gritar truco»): si todavía no podés cantarlo, se ve igual, apagado. */
        if(!op.some(x=>/^(truco|retruco|vale4)$/.test(x))&&(c.truco||1)<4&&!c.pend)cantos.push('<button type="button" class="tl-boton" disabled style="padding:10px;font-size:15px;opacity:.45">🔥 '+TR_TXT[["truco","retruco","vale4"][(c.truco||1)-1]]+'<br><small>cuando te toque</small></button>');
        const fl1=c.pend&&c.pend.tipo==="flor"&&c.pend.largo===1;
        const resp=op.includes("quiero")?'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+B('data-tr-resp="quiero"',fl1?"✅ Con flor quiero":"✅ Quiero","tl-oro")+B('data-tr-resp="noquiero"',fl1?"❌ Con flor me achico":"❌ No quiero")+'</div>':"";
        const tantos=op.includes("tantos")?'<div style="display:flex;gap:6px;align-items:center;margin-top:6px"><input type="number" inputmode="numeric" min="1" max="30" value="'+(trN||5)+'" data-tr-n style="width:64px;font-size:20px;padding:6px;border-radius:10px;border:2px solid #c9a25a;text-align:center"><button type="button" class="tl-boton" data-tr-tantos style="flex:1;padding:10px;font-size:15px;margin:0">'+(c.pend&&c.pend.tipo==="flor"?"🌸 Tantos de flor":"Tantos de envido")+'</button></div>':"";
        /* Truco en el celu (06/12/2026, Gonzalo): la muestra queda fija y al mismo tamaño que la carta que se va tirando, lado a lado. */
        const solo=P.get("trucoSolo")==="1";
        h=(solo?'<div style="display:flex;justify-content:center;align-items:center;gap:8px">'+marca+'</div>'
            +'<div class="tr-par"><div><b>⭐ Muestra</b><img src="'+trImg(c.muestra)+'" alt="Muestra"></div><div>'+(c.ultimaCarta?'<b>'+esc(c.ultimaCarta.n)+' tiró</b><img src="'+trImg(c.ultimaCarta.c)+'" alt="Carta jugada">':'<b>En la mesa</b><span class="tr-vacia">—</span>')+'</div></div>'
          :'<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">'+marca+'<span class="tr-muestra" style="display:flex;align-items:center;gap:6px;font-weight:800;font-size:13px">Muestra <img src="'+trImg(c.muestra)+'" style="width:42px;border-radius:4px"></span></div>')
          +'<p>'+est+'</p>'+resp
          +'<p style="font-size:13px;opacity:.8">'+((c.flor||{})[yo]?"🌸 Tenés flor ("+c.flor[yo]+")":"Tu envido: "+((c.env||{})[yo]||0))+(c.truco>1?" · 🔥 vale "+c.truco:"")+(c.mano===yo?" · sos mano":"")+(compa?" · compañero: "+esc(compa.n):"")+'</p>'
          +(cantos.length?'<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px">'+cantos.join("")+'</div>':"")+tantos
          +(op.includes("mazo")?B("data-tr-mazo","🏳️ Me voy al mazo","tl-chico"):'<button type="button" class="tl-boton tl-chico" disabled style="padding:10px;font-size:15px;opacity:.35">🏳️ Me voy al mazo</button>')+'<p style="font-size:13px;opacity:.75;margin-top:6px">Tus cartas (solo las ves vos)</p>'+cartas+menuB;
      }
      raiz.innerHTML=cab+'<div class="tl-cel-caja" data-tr-cel data-fase="'+c.fase+'">'+h+'</div>';
      const q=s=>raiz.querySelector(s),qa=s=>raiz.querySelectorAll(s);
      qa("[data-tr-pj]").forEach(b=>b.onclick=()=>enviar("tr_pj",{id:b.dataset.trPj}));
      qa("[data-tr-modo]").forEach(b=>b.onclick=()=>{trModo=b.dataset.trModo;view="";pintar(c,cab,mando,tomar);});
      qa("[data-tr-start]").forEach(b=>b.onclick=()=>(trPaso=1,enviar("tr_start",{meta:+b.dataset.trStart,modo:trModo,voz:trVoz})));
      qa("[data-tr-voz]").forEach(b=>b.onclick=()=>{trVoz=!trVoz;view="";pintar(c,cab,mando,tomar);});
      if(q("[data-tr-sig]"))q("[data-tr-sig]").onclick=()=>{trPaso=2;view="";pintar(c,cab,mando,tomar);};
      if(q("[data-tr-atras]"))q("[data-tr-atras]").onclick=()=>{trPaso=1;view="";pintar(c,cab,mando,tomar);};
      if(q("[data-tr-tomar]"))q("[data-tr-tomar]").onclick=tomar;
      if(q("[data-tr-menu]"))q("[data-tr-menu]").onclick=()=>enviar("menu");
      qa("[data-tr-carta]").forEach(b=>b.onclick=()=>{qa("[data-tr-carta]").forEach(x=>x.disabled=true);try{navigator.vibrate?.(30);}catch(e){}enviar("tr_carta",{token:c.token,i:+b.dataset.trCarta});});
      if(q("[data-tr-n]"))q("[data-tr-n]").oninput=e=>{trN=Math.max(1,Math.min(30,Math.round(+e.target.value)||1));};
      if(q("[data-tr-tantos]"))q("[data-tr-tantos]").onclick=e=>{const n=Math.max(1,Math.min(30,Math.round(+q("[data-tr-n]").value)||1));trN=n;e.target.disabled=true;enviar("tr_canto",{token:c.token,c:"tantos",n});};
      qa("[data-tr-canto]").forEach(b=>b.onclick=()=>{b.disabled=true;enviar("tr_canto",{token:c.token,c:b.dataset.trCanto});});
      qa("[data-tr-resp]").forEach(b=>b.onclick=()=>{qa("[data-tr-resp]").forEach(x=>x.disabled=true);enviar("tr_resp",{token:c.token,r:b.dataset.trResp});});
      if(q("[data-tr-mazo]"))q("[data-tr-mazo]").onclick=()=>{if(confirm("¿Te vas al mazo? El otro se lleva los puntos de la mano."))enviar("tr_mazo",{token:c.token});};
    }
    return{pintar,parar};
  }
  /* Reloj Mental y Atrapá el Barril (04/12/2026, idea de Gonzalo a partir de un video; beta solo Vale/Gonzalo
     como Tiro, Sapo y Penales). Hasta 4 jugadores, cada uno con su celular (con uno solo se suma La Compu) y un
     botón grande. Reloj Mental: el reloj corre 3 s a la vista y se tapa; gana la ronda quien lo para más cerca de
     10,00 s (3 rondas). Atrapá el Barril: los barriles cuelgan, caen de golpe y hay que apretar antes de que toquen
     el piso (5 rondas, cada vez caen más rápido; si apretás antes de que caiga, se te rompe). Para que la demora de
     la red no favorezca a nadie, el tiempo de cada toque es el promedio entre lo que midió el celular (desde que le
     llegó la ronda) y lo que midió la tele: la demora de ida y la de vuelta se compensan. */
  const BT_COL=["#2e86de","#e74c3c","#27ae60","#f1c40f"];
  /* 22/12/2026 (Gonzalo: «Reloj Mental no me gusta para nada»): rehecho. Cronómetro de verdad con la meta marcada,
     5 rondas con meta distinta y cada vez menos tiempo a la vista (la última vale doble), repetición que muestra dónde
     frenó cada uno y puntos por cercanía (perfecto ±0,10 s = 3, muy cerca ±0,40 = 2, cerca ±1 = 1, +1 al más cerca). */
  const LRM=(es,en,ru)=>{const i=(window.GYA_RU||window.GyaRuMenuActive?.())?"ru":window.GYA_IDIOMA==="en"?"en":"es";return i==="ru"?ru:i==="en"?en:(window.gyaPtS?gyaPtS(es):es);};
  const rmFmt=ms=>(Math.max(0,ms||0)/1000).toFixed(2).padStart(5,"0"),rmSeg=ms=>LRM((ms/1000)+" segundos",(ms/1000)+" seconds",(ms/1000)+" сек.");
  const rmTier=t=>[LRM("¡PERFECTO!","PERFECT!","ИДЕАЛЬНО!"),LRM("¡Muy cerca!","So close!","Очень близко!"),LRM("Cerca","Close","Близко"),LRM("Lejos","Too far","Далеко"),LRM("No apretó","Didn't press","Не нажал")][t]||"";
  const RM_TC=["#ffd23f","#3dff8a","#7fd0ff","#ff9a9a","#ff9a9a"];
  /* 23/12/2026 (Gonzalo: «nunca contra la compu, siempre bots online»): rival con nombre de jugador online. */
  function botOnlineTV(T){const L=(typeof NOMBRES_ONLINE!=="undefined"&&NOMBRES_ONLINE.length?Array.from(NOMBRES_ONLINE).map(x=>String(x&&x.n||x)):["Fede_UY","Male98","Tomi_ARG","CamiMdeo","Vale_Punta","Nacho_10"]).filter(n=>n&&!T.jug.some(j=>String(j.n||"").toLowerCase()===n.toLowerCase()));return L[Math.floor(Math.random()*L.length)]||"Fede_UY";}
  function juegoRelojTV(T,actualizar){return juegoBotonTV(T,actualizar,"reloj");}
  function juegoBarrilTV(T,actualizar){return juegoBotonTV(T,actualizar,"barril");}
  function juegoBotonTV(T,actualizar,tipo){
    const W=1920,H=1080,cl=tiroLim,R=tipo==="reloj",RONDAS=5,TOPE=20000,SC=20000,DREP=2800,CAIDA=[1000,880,760,650,560];
    let metas=[],tRep=0,popM=false,tapSon=false,repOrd=[],repI=0;const metaR=()=>metas[ronda]||10000,visR=()=>[3000,2500,2000,1500,1000][Math.min(ronda,4)];
    let fase="config",sub="",token=0,ronda=0,jug=[],t0=0,hasta=0,dropIn=0,cayo=false,canvas=null,ctx=null,raf=0,dead=false,ultSeg=-1,gana=null;
    const mk=(pid,n,i)=>({pid,n:String(n||"Jugador").slice(0,12),pts:0,suma:0,ms:null,ok:false,antes:false,gano:false,plan:null,gan:0,tier:4,pop:false});
    const caida=()=>CAIDA[Math.min(ronda,CAIDA.length-1)];
    /* 24/12/2026 (Gonzalo): Reloj Mental con el control de la tele. Sin celulares juega la tele (pid "ptele") contra un
       rival online; con celulares, el OK del control aprieta por el del mando (también puede tocar el celular). En la
       tele aparece el botón ya marcado («▶ Empezar», «✋ ¡PARAR!», «🔁 Jugar otra vez») y solo hay que apretar OK. */
    const sinCelR=()=>!T.jug.some(j=>!j.espejo),ctlPid=()=>sinCelR()?"ptele":T.mando;let ctlKey="";
    function start(){let l=humanosTele(T).slice(0,4);if(!l.length){if(!R)return;l=[{pid:"ptele",n:((typeof cuentaTV==="function"&&cuentaTV())||{}).n||LRM("Tele","TV","ТВ")}];}token++;
      jug=l.map((j,i)=>mk(j.pid,j.n,i));if(jug.length===1)jug.push(mk("cpu",botOnlineTV(T),1));
      ronda=0;gana=null;fase="juego";const r2=()=>Math.random()<.5?0:1;metas=[5+r2(),7+r2(),10,12+r2(),15].map(x=>x*1000);precargar();nuevaRonda();}
    function nuevaRonda(){sub="listo";cayo=false;ultSeg=-1;hasta=performance.now()+(R?3000:1800);
      tapSon=false;jug.forEach(j=>{j.ms=null;j.ok=false;j.antes=false;j.gano=false;j.plan=null;j.gan=0;j.tier=4;j.pop=false;});SND.turno();actualizar();}
    function correr(now){sub="corre";t0=now;dropIn=R?0:1400+Math.random()*3600;
      jug.forEach(j=>{if(j.pid!=="cpu")return;if(R){const g=(Math.random()+Math.random()+Math.random()-1.5)*900*(metaR()/10000+.3);j.plan=metaR()+g;}
        else j.plan=Math.random()<.12?dropIn-250-Math.random()*700:dropIn+240+Math.random()*520;});
      SND.arranca();actualizar();}
    function registrar(j,ms){if(j.ms!=null)return;j.ms=Math.round(ms);
      if(!R){if(ms<0){j.antes=true;SND.mal();}else{j.ok=ms<=caida();if(j.ok)SND.tic();}}else SND.tic();actualizar();}
    function resultado(now){
      if(R){const mul=ronda===RONDAS-1?2:1,d=j=>j.ms==null?TOPE:Math.abs(j.ms-metaR()),m=Math.min(...jug.filter(j=>j.ms!=null).map(d));
        jug.forEach(j=>{const dd=d(j),dr=Math.round(dd/10)*10;j.suma+=dd;j.tier=j.ms==null?4:dr<=100?0:dr<=400?1:dr<=1000?2:3;let g=[3,2,1,0,0][j.tier];
          if(jug.length>1&&j.ms!=null&&dd===m){j.gano=true;g+=2;/* 24/12/2026 (Gonzalo): ganar la ronda da +2 ⭐ */}j.gan=g*mul;j.pop=false;});
        /* 24/12/2026 (Gonzalo: «que siga el reloj de Ro_Colonia y después el de Gonzalo, que muestre los dos tiempos»): el reloj del
           medio repite el tiempo de cada uno, de a uno (el que quedó más lejos primero, el mejor al final). */
        repOrd=jug.map((j,i)=>i).filter(i=>jug[i].ms!=null).sort((a,b)=>d(jug[b])-d(jug[a]));repI=0;ultSeg=-1;
        sub="repe";tRep=now;popM=false;actualizar();return;}
      sub="res";hasta=now+3800;
      {const ok=jug.filter(j=>j.ok).sort((a,b)=>a.ms-b.ms);
        jug.forEach(j=>{j.suma+=j.ok?j.ms:caida()+500;if(j.ok)j.pts++;});if(ok.length){ok.filter(j=>j.ms===ok[0].ms).forEach(j=>{j.gano=true;j.pts++;});}
        if(jug.some(j=>!j.ok))SND.boom();}
      if(jug.some(j=>j.gano))SND.ok();actualizar();}
    const repRun=j=>cl(j.ms*.32,1500,3800),REPH=2200,repJ=()=>repI<repOrd.length?jug[repOrd[repI]]:null;
    const repT=now=>{const j=repJ();return j?Math.min(SC,j.ms)*cl((now-tRep)/repRun(j),0,1):0;};
    function aRes(now){sub="res";hasta=now+9500;/* 24/12/2026: más tiempo para ver los resultados */jug.forEach(j=>{j.pts+=j.gan;j.pop=true;});
      if(jug.some(j=>j.tier===0)){SND.ok();setTimeout(()=>SND.ok(),220);setTimeout(()=>sfx("aplausos"),300);}else if(jug.some(j=>j.gano))SND.ok();actualizar();}
    function finalizar(){fase="fin";sub="";const o=jug.slice().sort((a,b)=>b.pts-a.pts||a.suma-b.suma);gana=o[0];SND.ok();setTimeout(()=>SND.ok(),300);actualizar();
      if(R)try{const emp=o.length>1&&o[0].pts===o[1].pts&&o[0].suma===o[1].suma;podioTele({juego:LRM("RELOJ MENTAL","MENTAL CLOCK","ЧАСЫ В ГОЛОВЕ"),titulo:emp?LRM("¡EMPATE!","IT'S A TIE!","НИЧЬЯ!"):LRM("¡GANÓ ","","ПОБЕДИЛ ")+String(gana.n).toUpperCase()+LRM("!"," WINS!","!"),
        sub:LRM("El que mejor cuenta los segundos","The best at counting seconds","Лучше всех считает секунды"),filas:o.map(j=>({n:j.n,av:j.pid==="cpu"?"":avDe(T,j.pid),pts:j.pts+" ⭐"}))});}catch(e){}}
    function frame(now){
      if(dead)return;
      if(fase==="juego"){
        if(sub==="listo"){const s=Math.ceil((hasta-now)/1000);if(R&&s!==ultSeg&&s>0){ultSeg=s;SND.tic();}if(now>=hasta){ultSeg=-1;correr(now);}}
        else if(sub==="repe"){const j=repJ();if(!j)aRes(now);else{const e=now-tRep,run=repRun(j);
          if(e<run){const s=Math.floor(repT(now)/1000);if(s!==ultSeg){ultSeg=s;sonar(1250,.025,"square",.02);}}
          else if(!j.pop){j.pop=true;sonar(520+120*repI,.16,"triangle",.08);if(j.tier===0)SND.ok();}
          if(e>=run+REPH){repI++;tRep=now;ultSeg=-1;if(repI>=repOrd.length)aRes(now);}}}
        else if(sub==="corre"){const e=now-t0;
          if(R){if(e<visR()){const s=Math.floor(e/1000);if(s!==ultSeg){ultSeg=s;sonar(1000,.05,"sine",.05);}}else if(!tapSon){tapSon=true;sonar(196,.4,"sine",.07);}}
          jug.forEach(j=>{if(j.pid==="cpu"&&j.ms==null&&e>=j.plan)registrar(j,j.plan-dropIn);});
          if(!R&&!cayo&&e>=dropIn){cayo=true;sonar(240,.25,"triangle",.06);}
          if(R?(jug.every(j=>j.ms!=null)||e>metaR()+8000):e>=dropIn+caida()+650)resultado(now);}
        else if(sub==="res"&&now>=hasta){ronda++;if(ronda>=RONDAS)finalizar();else nuevaRonda();}
      }
      if(ctx)(R?drawReloj:drawBarril)(now);
      raf=requestAnimationFrame(frame);
    }
    /* Arte: el estudio de la tele, los atriles oficiales y el avatar de cada uno (pose de atril; el que gana o
       frena el barril pasa a su pose de festejo), como los demás juegos de la Sala TV. */
    const GB="presentacion-y-locucion-extensiones/Giro/",ESTUDIO=GB+"estudios/Giro_estudio_principal_16x9.webp",ATRIL=GB+"elementos/Giro_atril_oficial.png",imgs={};
    const img=src=>{if(!src)return null;let i=imgs[src];if(!i){i=imgs[src]=new Image();i.src=src;}return i.complete&&i.naturalWidth?i:null;};
    const fotoJ=(j,fest)=>{if(j.pid==="cpu")return GB+"participantes/participante_mujer.webp";const av=avDe(T,j.pid);if(fest&&av){const f=fotoFestejo(av);if(f)return f;}
      return fotoAtril(av)||GB+"participantes/participante_"+(((T.jug.find(x=>x.pid===j.pid)||{}).pj)==="mujer"?"mujer":"hombre")+".webp";};
    const precargar=()=>{[ESTUDIO,ATRIL,...(R?[]:["fondo","barril","barril-roto","cadena",...[1,2,3,4].flatMap(n=>["espera","atrapa","mareado"].map(q=>"pj"+n+"-"+q))].map(n=>"assets/barril-tv/"+n+".webp"))].forEach(img);jug.forEach(j=>{img(fotoJ(j,false));img(fotoJ(j,true));});};
    const POS={1:[960],2:[420,1500],3:[330,960,1590],4:[270,730,1190,1650]};
    const lanes=()=>POS[jug.length]||POS[4];
    const ATY=770;
    function txt(t,X,Y,s,col="#fff",al="center",font="system-ui,sans-serif"){ctx.font="900 "+s+"px "+font;ctx.textAlign=al;ctx.textBaseline="middle";ctx.lineJoin="round";ctx.lineWidth=Math.max(4,s/6);ctx.strokeStyle="#06102e";ctx.strokeText(t,X,Y);ctx.fillStyle=col;ctx.fillText(t,X,Y);}
    function caja(x,y,w,h,r,fill,stroke,lw){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||4;ctx.stroke();}}
    function led(t,X,Y,s,col){const x=ctx;x.save();x.font="800 "+s+"px ui-monospace,'Consolas','Courier New',monospace";x.textAlign="center";x.textBaseline="middle";
      x.fillStyle="#ffffff0c";x.fillText(t.replace(/[0-9?]/g,"8"),X,Y);x.shadowColor=col;x.shadowBlur=s/5;x.fillStyle=col;x.fillText(t,X,Y);x.shadowBlur=0;x.restore();}
    function estudio(){const b=img(ESTUDIO);if(b)ctx.drawImage(b,0,0,W,H);else{ctx.fillStyle="#0b1d55";ctx.fillRect(0,0,W,H);}}
    function pantalla(titulo){const x=ctx;
      const g=x.createLinearGradient(0,215,0,660);g.addColorStop(0,"#0a1a4f");g.addColorStop(1,"#050c2a");caja(612,214,700,446,22,g,"#3fa0ff",5);
      caja(624,226,676,422,16,null,"#ffffff22",2);txt(titulo,962,272,46,"#ffd23f");}
    function podio(j,i,X,now,o){const x=ctx,fest=!!o.fest,sh=o.sacude?Math.sin(now/30)*9:0;
      const src=fotoJ(j,fest),a=img(src)||img(fotoJ(j,false));
      if(a){const h=o.h?(fest?o.h+40:o.h):(fest?450:400),w=a.naturalWidth*h/a.naturalHeight,salto=fest?Math.abs(Math.sin(now/180))*18:0;x.drawImage(a,X-w/2+sh,ATY+(fest?70:42)-h-salto,w,h);}
      const at=img(ATRIL);if(at){const w=420,h=w*at.naturalHeight/at.naturalWidth;x.drawImage(at,X-w/2,ATY-8,w,h);}
      else caja(X-200,ATY,400,270,20,"#12245e","#ffc63a",6);
      caja(X-158,ATY+26,316,52,14,"#06102ef0",BT_COL[i],4);txt(j.n+"  ⭐"+j.pts,X,ATY+53,30,"#fff");
      caja(X-150,ATY+92,300,104,18,"#040a20",o.marco||"#ffc63a",o.marco?7:5);
      if(o.led)led(o.led,X,ATY+146,o.ledS||68,o.ledC||"#ffd23f");else if(o.texto)txt(o.texto,X,ATY+146,o.textoS||40,o.ledC||"#fff");}
    function cronometro(CX,CY,RR,now,o){const x=ctx,ang=t=>-Math.PI/2+2*Math.PI*Math.min(Math.max(t,0),SC)/SC;
      x.save();x.shadowColor="#3fa0ff";x.shadowBlur=45;
      caja(CX-26,CY-RR-64,52,46,8,"#c9a23a","#4a3008",4);caja(CX-50,CY-RR-86,100,28,14,"#ffd86b","#4a3008",4);
      for(const sg of[-1,1]){x.save();x.translate(CX,CY);x.rotate(sg*Math.PI/4);caja(-17,-RR-50,34,32,7,"#c9a23a","#4a3008",4);x.restore();}
      x.beginPath();x.arc(CX,CY,RR+24,0,7);const gb=x.createLinearGradient(CX-RR,CY-RR,CX+RR,CY+RR);gb.addColorStop(0,"#fff3c4");gb.addColorStop(.45,"#e3ad33");gb.addColorStop(1,"#7a5212");x.fillStyle=gb;x.fill();
      x.shadowBlur=0;x.lineWidth=5;x.strokeStyle="#3d2806";x.stroke();x.restore();
      x.beginPath();x.arc(CX,CY,RR,0,7);const gf=x.createRadialGradient(CX,CY-RR*.35,RR*.1,CX,CY,RR);gf.addColorStop(0,"#1b3a8c");gf.addColorStop(1,"#050c2a");x.fillStyle=gf;x.fill();
      const band=RR*.12,arc=(a,b,c)=>{x.beginPath();x.arc(CX,CY,RR-band/2-3,ang(a),ang(b));x.lineWidth=band;x.strokeStyle=c;x.stroke();};
      arc(o.meta-1000,o.meta+1000,"#7fd0ff40");arc(o.meta-400,o.meta+400,"#3dff8a90");arc(o.meta-100,o.meta+100,"#ffd23f");
      for(let i=0;i<100;i++){const a=-Math.PI/2+i/100*2*Math.PI,m=i%25===0?3:i%5===0?2:1,l=m===3?RR*.17:m===2?RR*.11:RR*.05;
        x.beginPath();x.moveTo(CX+Math.cos(a)*(RR-4),CY+Math.sin(a)*(RR-4));x.lineTo(CX+Math.cos(a)*(RR-4-l),CY+Math.sin(a)*(RR-4-l));x.lineWidth=m===3?6:m===2?4:2;x.strokeStyle=m>1?"#fff":"#ffffff80";x.stroke();}
      [0,5,10,15].forEach(sx=>{const a=ang(sx*1000);txt(String(sx),CX+Math.cos(a)*RR*.66,CY+Math.sin(a)*RR*.66,RR*.16,"#ffffffd0");});
      caja(CX-RR*.46,CY+RR*.2,RR*.92,RR*.3,12,"#020617","#3fa0ff88",3);led(o.dig,CX,CY+RR*.35,RR*.22,o.digC);
      if(o.tapa<1){x.save();x.globalAlpha=1-o.tapa;x.translate(CX,CY);x.rotate(ang(o.tH)+Math.PI/2);x.lineCap="round";
        x.beginPath();x.moveTo(0,RR*.2);x.lineTo(0,-RR*.84);x.lineWidth=RR*.045;x.strokeStyle="#ff3b30";x.shadowColor="#ff3b30";x.shadowBlur=14;x.stroke();x.restore();}
      if(o.tapa>0){x.save();x.globalAlpha=o.tapa;x.beginPath();x.arc(CX,CY,RR-band-5,0,7);const gc=x.createRadialGradient(CX,CY,10,CX,CY,RR);gc.addColorStop(0,"#43228a");gc.addColorStop(1,"#140b3a");x.fillStyle=gc;x.fill();
        const p=1+Math.sin(now/240)*.07;txt("?",CX,CY+RR*.08,RR*.95*p,"#ffd23f");x.restore();}
      txt("🎯 "+(o.meta/1000)+" s",CX,CY-RR*.33,RR*.17,"#ffd23f");
      x.beginPath();x.arc(CX,CY,RR*.075,0,7);x.fillStyle="#ffd86b";x.fill();x.lineWidth=3;x.strokeStyle="#4a3008";x.stroke();
      const am=ang(o.meta),r1=RR+30,r2=RR+62;x.beginPath();x.moveTo(CX+Math.cos(am)*r1,CY+Math.sin(am)*r1);x.lineTo(CX+Math.cos(am+.07)*r2,CY+Math.sin(am+.07)*r2);x.lineTo(CX+Math.cos(am-.07)*r2,CY+Math.sin(am-.07)*r2);x.closePath();
      x.fillStyle="#ffd23f";x.fill();x.lineWidth=3;x.strokeStyle="#3d2806";x.stroke();
      if(o.big){x.save();const k=1-((hasta-now)%1000)/1000;x.beginPath();x.arc(CX,CY,RR-band-5,0,7);x.fillStyle="#050c2acc";x.fill();x.globalAlpha=1-k*.45;txt(o.big,CX,CY+RR*.06,RR*(1.05-k*.25),"#fff");x.restore();
        txt("🎯 "+(o.meta/1000)+" s",CX,CY-RR*.55,RR*.15,"#ffd23f");}
      if(o.flags){const fl=jug.map((j,i)=>({j,i})).filter(f=>f.j.ms!=null&&f.j.pop).sort((a,b)=>a.j.ms-b.j.ms),rr=RR+58,D=62/rr;let prev=-1e9;
        fl.forEach(f=>{const a0=ang(f.j.ms),a=Math.max(a0,prev+D);prev=a;const fx=CX+Math.cos(a)*rr,fy=CY+Math.sin(a)*rr;
          x.beginPath();x.moveTo(CX+Math.cos(a0)*(RR+20),CY+Math.sin(a0)*(RR+20));x.lineTo(fx,fy);x.lineWidth=4;x.strokeStyle="#fff";x.stroke();
          x.beginPath();x.arc(fx,fy,27,0,7);x.fillStyle=BT_COL[f.i];x.fill();x.lineWidth=4;x.strokeStyle="#fff";x.stroke();txt(String(f.j.n).charAt(0).toUpperCase(),fx,fy+1,30,"#fff");});}
    }
    function drawReloj(now){estudio();
      const n=jug.length,chico=n>=3,CX=960,CY=chico?372:418,RR=chico?145:190,meta=metaR(),ult=ronda===RONDAS-1;
      let tH=0,tapa=0,big="",dig="00.00",digC="#ffd23f",flags=false,msg=LRM("Pará el cronómetro justo en la meta","Stop the stopwatch right on the target","Останови секундомер ровно на цели");
      if(fase==="juego"){
        if(sub==="listo"){big=String(Math.max(1,Math.ceil((hasta-now)/1000)));msg=(ult?LRM("¡Última ronda: vale doble! ","Last round: double points! ","Последний раунд: очки x2! "):"")+LRM("Meta: ","Target: ","Цель: ")+rmSeg(meta);}
        else if(sub==="corre"){const e=now-t0,v=visR();tH=e;if(e<v){dig=rmFmt(e);msg=LRM("¡Mirá y contá en tu cabeza!","Watch and count in your head!","Смотри и считай про себя!");}
          else{tapa=cl((e-v)/450,0,1);dig="??.??";digC="#8fb8ff";msg=LRM("¡Se tapó! Seguí contando y apretá en ","It's covered! Keep counting and press at ","Закрыто! Считай дальше и нажми на ")+(meta/1000)+" s";}}
        else if(sub==="repe"){const j=repJ();tH=repT(now);dig=rmFmt(tH);flags=true;
          if(j){digC=BT_COL[jug.indexOf(j)];if(j.pop){const d=(j.ms-meta)/1000;msg=j.n+": "+(j.ms/1000).toFixed(2)+" s  ("+(d>=0?"+":"-")+Math.abs(d).toFixed(2)+" s)";}
            else msg=LRM("A ver dónde frenó ","Let's see where ","Смотрим, где остановил(а) ")+j.n+LRM("…"," stopped…","…");}}
        else if(sub==="res"){tH=meta;dig=rmFmt(meta);digC="#3dff8a";flags=true;const g=jug.filter(j=>j.gano);
          /* 24/12/2026 (Gonzalo: «tiene que festejar el que gana; que diga ronda ganó Andrés y los puntos que va sumando»). */
          msg=g.length?"🏆 "+LRM("¡Ganó la ronda ","","Раунд выиграл: ")+g.map(j=>j.n).join(LRM(" y "," & "," и "))+LRM("!"," wins the round!",""):LRM("Nadie apretó","Nobody pressed","Никто не нажал");}}
      caja(520,16,880,104,28,"#0a1a4fee","#ffc63a",5);
      txt("⏱ "+LRM("RELOJ MENTAL","MENTAL CLOCK","ЧАСЫ В ГОЛОВЕ")+(fase==="juego"?"  ·  "+(ult?LRM("FINAL x2","FINAL x2","ФИНАЛ x2"):LRM("RONDA ","ROUND ","РАУНД ")+(ronda+1)+"/"+RONDAS):""),960,50,38,"#ffd23f");
      txt(msg,960,93,28,"#e9f1ff");
      cronometro(CX,CY,RR,now,{tH,tapa,big,dig,digC,meta,flags});
      if(fase==="juego"&&sub==="repe"&&repJ()){const j=repJ(),c=BT_COL[jug.indexOf(j)];caja(610,128,700,62,20,"#06102ef0",c,5);txt("⏱ "+LRM("EL RELOJ DE ","","ЧАСЫ: ")+String(j.n).toUpperCase()+LRM(""," 'S CLOCK",""),960,160,34,c);}
      if(fase==="juego"&&sub==="res"){caja(560,128,800,58,20,"#06102ef0","#ffc63a",4);txt(jug.map(j=>(j.gano?"🏆 ":"")+j.n+" ⭐ "+j.pts).join("   ·   "),960,158,30,"#ffe14d");}
      if(fase!=="juego")return;
      const xs=lanes(),hA=chico?320:0;jug.forEach((j,i)=>{let o={h:hA,led:"--.--",ledC:"#33406b"};
        if(sub==="corre"&&j.ms!=null)o={h:hA,texto:"✋ "+LRM("¡Listo!","Done!","Готово!"),ledC:"#fff"};
        else if(sub==="repe"){const ac=repJ()===j;o=j.ms==null?{h:hA,texto:rmTier(4),ledC:"#ff8a8a"}:j.pop?{h:hA,led:rmFmt(j.ms),ledC:"#fff",marco:BT_COL[i]}:ac?{h:hA,led:rmFmt(repT(now)),ledC:BT_COL[i],marco:BT_COL[i]}:{h:hA,led:"??.??",ledC:"#5aa9ff"};}
        else if(sub==="res"){if(j.ms==null)o={h:hA,texto:rmTier(4),ledC:"#ff8a8a"};else o={h:hA,led:rmFmt(j.ms),ledC:j.gano?"#3dff8a":"#c9d3ea",marco:j.gano?"#ffd23f":"",fest:j.gano};}
        podio(j,i,xs[i],now,o);
        if(sub==="res"){const X=xs[i],dd=j.ms==null?"":((j.ms-meta>=0?"+":"-")+Math.abs((j.ms-meta)/1000).toFixed(2)+" s  "),t=(j.gano?"🏆 ":"")+dd+rmTier(j.tier)+(j.gan?"  +"+j.gan+" ⭐":""),tc=j.gano?"#3dff8a":"#c9d3ea";caja(X-185,ATY+212,370,54,16,"#06102ef0",tc,4);txt(t,X,ATY+240,t.length>18?23:28,tc);}});
    }
    /* Atrapá el Barril como el video que mandó Gonzalo: arte de ChatGPT (assets/barril-tv/): escenario con 4
       carriles, gancho y plataforma; barril colgado de su cadena; 4 personajes inventados, cada uno con 3 poses
       (espera, atrapa con el barril arriba, mareado entre las astillas). Medidas tomadas sobre fondo.webp (1920×1080). */
    const BAR="assets/barril-tv/",HX=[330,757,1165,1593],PX=[300,745,1175,1620],HOOKY=-12,PIE=902,SPJ=.46,BW=94,BH=126,CW=98;
    const carril=()=>({2:[1,2],3:[0,1,2],4:[0,1,2,3]})[jug.length]||[1];
    const BY1=PIE-344*SPJ-BH/2+28;
    /* Como en el video: cada barril cuelga a distinta altura (cadenas largas desde el techo) y sube y baja para
       engañar; cae desde donde estaba en ese momento, así que el recorrido es largo. */
    const alto=(k,t)=>{const base=82+60*(((k*37+ronda*53+token*11)%100)/100),ola=Math.sin(t/650+k*1.7)*16,tiron=Math.max(0,Math.sin(t/260+k*2.3))**12*20;return base+ola+tiron;};
    function dibPj(k,pose,X,now,o={}){const a=img(BAR+"pj"+(k+1)+"-"+pose+".webp");if(!a)return;const h=a.naturalHeight*SPJ,w=a.naturalWidth*SPJ,sh=o.sacude?Math.sin(now/28)*8:0,sal=o.salto?Math.abs(Math.sin(now/170))*16:0;ctx.drawImage(a,X-w/2+sh,PIE-h-sal,w,h);}
    function cadena(X,ang,CL){const c=img(BAR+"cadena.webp");if(!c)return;const s=CW/c.naturalWidth,src=Math.min(c.naturalHeight,CL/s);ctx.save();ctx.translate(X,HOOKY);ctx.rotate(ang);ctx.drawImage(c,0,c.naturalHeight-src,c.naturalWidth,src,-CW/2,0,CW,CL);ctx.restore();}
    function barrilImg(cx,cy,ang){const b=img(BAR+"barril.webp");if(!b)return;ctx.save();ctx.translate(cx,cy);ctx.rotate(ang||0);ctx.drawImage(b,-BW/2,-BH/2,BW,BH);ctx.restore();}
    function drawBarril(now){const x=ctx,f=img(BAR+"fondo.webp");if(f)x.drawImage(f,0,0,W,H);else{x.fillStyle="#1a1050";x.fillRect(0,0,W,H);}
      if(fase!=="juego")return;
      const e=now-t0,caido=(sub==="corre"||sub==="res")&&cayo,p=caido?cl((e-dropIn)/caida(),0,1):0,eRes=sub==="res"?now-(hasta-3800):0,lc=carril();
      jug.forEach((j,i)=>{const k=lc[i],hx=HX[k],X=PX[k],frenado=j.ok&&j.ms!=null,roto=sub==="res"&&!frenado;
        const amenaza=sub==="corre"&&!cayo?Math.sin(now/45+i)*((((now/650)+i)|0)%3===0?.05:.012):0;
        const hy=alto(k,caido?t0+dropIn:now),CL=hy-BH/2+25-HOOKY;cadena(hx,amenaza,caido?CL:CL);
        if(roto){const r=img(BAR+"barril-roto.webp");if(r){const w=200,h=w*r.naturalHeight/r.naturalWidth;x.drawImage(r,X-w/2,PIE-h+18,w,h);}
          dibPj(k,"mareado",X,now,{sacude:eRes<600});}
        else if(frenado&&(sub==="res"||sub==="corre"))dibPj(k,"atrapa",X,now,{salto:sub==="res"&&j.gano});
        else{dibPj(k,"espera",X,now);
          const q=caido?p*p:0,by=hy+(BY1-hy)*q,bx=hx+(X-hx)*q;
          if(!caido){const a=amenaza,d=CL-25+BH/2;barrilImg(hx-Math.sin(a)*d,HOOKY+Math.cos(a)*d,a);}else barrilImg(bx,by,0);}
        const col=BT_COL[k];caja(X-125,922,250,70,18,"#0b0726ee",j.gano&&sub==="res"?"#ffe14d":col,j.gano&&sub==="res"?7:5);
        txt(j.n+"  ⭐"+j.pts,X,940,28,"#fff");
        let r="",rc="#fff";if(sub==="res"){if(frenado){r=(j.ms/1000).toFixed(2)+" s";rc=j.gano?"#ffe14d":"#3dff8a";}else{r=j.antes?"¡Se apuró! 💥":"💥 ¡Se le cayó!";rc="#ff8a8a";}}
        else if(sub==="corre"&&j.antes){r="¡Se apuró!";rc="#ff8a8a";}else if(sub==="corre"&&frenado){r="✋ ¡La agarró!";rc="#3dff8a";}
        if(r)txt(r,X,972,26,rc);});
      caja(8,8,250,52,16,"#0b0726dd","#ffc63a",3);txt("Ronda "+(ronda+1)+" de "+RONDAS,133,35,28,"#ffe9b0");
      if(sub==="listo"){x.save();x.globalAlpha=.7+.3*Math.sin(now/120);txt("¡ATENTOS!",W/2,560,150,"#ffe14d");x.restore();}
      else if(sub==="corre"&&cayo&&p<1)txt("¡YA!",W/2,560,150,"#ff6b5a");
      else if(sub==="res"&&jug.some(j=>j.gano))txt("⭐ "+jug.filter(j=>j.gano).map(j=>j.n).join(" y ")+" fue el más rápido",W/2,560,52,"#ffe14d");
    }
    function pintar(el){
      if(!canvas||!el.contains(canvas)){
        el.innerHTML='<div style="position:absolute;inset:0;background:#06102e;display:grid;place-items:center"><canvas data-bt-canvas width="1920" height="1080" style="display:block;width:100%;height:100%;object-fit:contain"></canvas><div data-bt-overlay style="position:absolute;inset:0;display:grid;place-items:center;pointer-events:none"></div></div>';
        canvas=el.querySelector("[data-bt-canvas]");ctx=canvas.getContext("2d");}
      const o=el.querySelector("[data-bt-overlay]");
      if(fase==="juego"){o.innerHTML="";o.style.background="none";}
      else{let h;
        if(fase==="config")h=R?'<h1 style="font-size:clamp(36px,7vw,110px);color:#ffda42;margin:0">⏱️ '+LRM('Reloj Mental','Mental Clock','Часы в голове')+'</h1><p style="font-size:clamp(20px,3vw,44px);margin:.3em 0">'+LRM('El cronómetro arranca a la vista y después se tapa. Seguí contando en tu cabeza y apretá en tu celular justo en la meta 🎯.','The stopwatch starts in plain sight and then gets covered. Keep counting in your head and press on your phone right at the target 🎯.','Секундомер идёт на виду, а потом закрывается. Считай про себя и нажми на телефоне ровно на цели 🎯.')+'</p><p style="font-size:clamp(16px,2.2vw,32px)">'+LRM('5 rondas, cada una con otra meta y menos tiempo a la vista. Perfecto (±0,10 s) = 3 ⭐ · muy cerca = 2 · cerca = 1 · el más cerca +1. ¡La última vale doble! Hasta 4 jugadores; si estás solo, juega un rival online.','5 rounds, each with a new target and less time in sight. Perfect (±0.10 s) = 3 ⭐ · so close = 2 · close = 1 · closest +1. The last one counts double! Up to 4 players; if you are alone, an online rival plays.','5 раундов, у каждого своя цель и всё меньше времени на виду. Идеально (±0,10 с) = 3 ⭐ · очень близко = 2 · близко = 1 · ближе всех +1. Последний раунд — очки x2! До 4 игроков; если ты один, играет онлайн-соперник.')+'</p><p style="font-size:clamp(16px,2.2vw,32px);color:#ffe14d">🎮 '+LRM('También sin celular: jugá con el control de la tele y apretá OK para parar.','No phone? Play with the TV remote and press OK to stop.','Без телефона: играй пультом от телевизора и жми OK, чтобы остановить.')+'</p>'
          :'<h1 style="font-size:clamp(36px,7vw,110px);color:#ffda42;margin:0">🛢️ Atrapá el Barril</h1><p style="font-size:clamp(20px,3vw,44px);margin:.3em 0">Los barriles cuelgan arriba y caen de golpe. Apretá en tu celular antes de que toquen el piso… ¡pero no antes de que caigan!</p><p style="font-size:clamp(16px,2.2vw,32px)">5 rondas, cada vez más rápido. Agarrarlo da ⭐ y el más rápido gana otra ⭐. Solo, jugás contra la compu.</p>';
        else{const l=jug.slice().sort((a,b)=>b.pts-a.pts||a.suma-b.suma);h='<h1 style="font-size:clamp(40px,8vw,130px);color:#ffda42;margin:0">🏆 ¡Ganó '+esc(gana?gana.n:"")+'!</h1><p style="font-size:clamp(22px,3.4vw,56px);margin:.2em 0">'+l.map(j=>esc(j.n)+" ⭐"+j.pts).join(" · ")+'</p><p style="font-size:clamp(16px,2.2vw,32px)">Jugá otra vez desde el celular.</p>';}
        o.style.background="#06102ecc";o.innerHTML='<div style="text-align:center;color:white;text-shadow:0 4px 12px #000;padding:3vw">'+h+'</div>';}
      ctlPintar(el);
      if(!raf)raf=requestAnimationFrame(frame);
    }
    function accion(m){
      if(m.a==="bt_start"){if(m.pid===T.mando&&fase!=="juego")start();return;}
      if(m.a!=="bt_ya"||m.token!==token||m.ronda!==ronda||fase!=="juego"||sub!=="corre")return;
      const j=jug.find(x=>x.pid===m.pid);if(!j||j.ms!=null)return;
      const rec=performance.now()-t0-dropIn,e=Number(m.e);
      registrar(j,Number.isFinite(e)&&Math.abs(e-rec)<1500?(e+rec)/2:rec);
    }
    function ctlOk(){if(!R)return false;if(fase!=="juego"){start();return true;}
      if(sub==="corre"){const j=jug.find(x=>x.pid===ctlPid());if(j&&j.ms==null){registrar(j,performance.now()-t0-dropIn);const b=document.querySelector("[data-bt-ctl]");if(b){b.classList.remove("tl-op-apretado");void b.offsetWidth;b.classList.add("tl-op-apretado");}}}
      return true;}
    function ctlPintar(el){if(!R)return;let b=el.querySelector("[data-bt-ctl]");
      if(!b){const w=document.createElement("div");w.style.cssText="position:absolute;left:50%;bottom:6%;transform:translateX(-50%);z-index:6";
        w.innerHTML='<button type="button" data-bt-ctl class="tl-op-b"></button>';el.firstElementChild.appendChild(w);b=w.firstElementChild;b.onclick=()=>ctlOk();ctlKey="-";}
      const yoJ=jug.find(x=>x.pid===ctlPid());let k="",tx="",cls="";
      if(fase==="config"){k="cfg";tx="▶ "+LRM("Empezar","Start","Начать");cls="tl-op-ok tl-op-foco";}
      else if(fase==="fin"){k="fin";tx="🔁 "+LRM("Jugar otra vez","Play again","Сыграть ещё");cls="tl-op-ok tl-op-foco";}
      else if(yoJ&&jug.length<=2&&(sub==="listo"||sub==="corre")){if(sub==="listo"){k="listo";tx="⏳ "+LRM("Preparate…","Get ready…","Приготовься…");cls="tl-op-paso";}
        else if(yoJ.ms==null){k="parar";tx="✋ "+LRM("¡PARAR!","STOP!","СТОП!");cls="tl-op-paso tl-op-foco";}else{k="ya";tx="✅ "+LRM("¡Listo!","Done!","Готово!");cls="tl-op-ok";}}
      if(k===ctlKey)return;ctlKey=k;b.parentNode.style.display=k?"":"none";if(!k)return;b.textContent=tx;b.className="tl-op-b "+cls;}
    function cel(){const ver=sub==="res"||fase==="fin";return{pantalla:tipo,fase,sub,token,ronda,rondas:RONDAS,meta:R&&fase==="juego"?metaR():0,dropIn:sub==="corre"?Math.round(dropIn):0,gana:gana?gana.pid:"",
      jug:jug.map(j=>({pid:j.pid,n:j.n,pts:j.pts,ya:j.ms!=null,ms:ver?j.ms:null,ok:ver?j.ok:false,antes:j.antes,gano:ver&&j.gano,gan:ver?j.gan:0,tier:ver?j.tier:4}))};}
    function fin(){dead=true;cancelAnimationFrame(raf);raf=0;canvas=ctx=null;}
    return{pintar,accion,cel,fin,tecla:R?(d=>{if(d==="select")ctlOk();return true;}):undefined};
  }
  function crearBotonCel(raiz,enviar,yo){
    let view="",visto="",desde=0,mio="";
    function parar(){view="";}
    function pintar(c,cab,mando,tomar){
      const R=c.pantalla==="reloj",kR=c.token+"|"+c.ronda;
      if(c.sub==="corre"&&visto!==kR){visto=kR;desde=performance.now();}
      const yoJ=(c.jug||[]).find(j=>j.pid===yo),tit=R?"⏱️ Reloj Mental":"🛢️ Atrapá el Barril",menuB=mando?'<button type="button" class="tl-boton tl-chico" data-bt-menu>⟵ Menú</button>':"";
      const marca='<p style="opacity:.85">'+(c.jug||[]).map(j=>esc(j.n)+" ⭐"+j.pts).join(" · ")+'</p>';
      const boton=(on,t)=>'<button type="button" data-bt-ya '+(on?"":"disabled")+' style="display:block;width:min(100%,300px);aspect-ratio:1;margin:14px auto;border-radius:50%;border:8px solid '+(on?"#fff":"#ffffff40")+';background:'+(on?"radial-gradient(circle at 35% 30%,#ff8a7a,#d62d20)":"#3b2a55")+';color:#fff;font:900 clamp(26px,9vw,40px) system-ui;touch-action:manipulation;box-shadow:0 10px 0 #7a1810">'+t+'</button>';
      let key=JSON.stringify([c.fase,c.sub,c.token,c.ronda,mando,c.jug,mio===kR]),h;
      if(c.fase!=="juego"||!yoJ){
        if(c.fase!=="juego")h=mando?'<h2>'+tit+'</h2>'+(c.fase==="fin"?'<p>'+(c.gana===yo?"¡Ganaste! 🏆":"¡Terminó!")+'</p>'+marca:'<p>Juegan hasta 4 de la sala. Si estás solo, juega un rival online.</p>')+'<button type="button" class="tl-boton tl-oro" data-bt-start>'+(c.fase==="fin"?"Jugar otra vez":"Empezar")+'</button>'+menuB
          :'<h2>'+tit+'</h2>'+(c.fase==="fin"?marca:"")+'<p>Mirá la tele. Quien tiene el mando empieza.</p><button type="button" class="tl-boton" data-bt-tomar>Tomar el control</button>';
        else h='<h2>'+tit+'</h2><p>Esta partida es de '+(c.jug||[]).map(j=>esc(j.n)).join(", ")+'. Mirá la tele 📺</p>'+menuB;
      }else{
        const ronda='<p style="margin:0">Ronda '+(c.ronda+1)+' de '+c.rondas+'</p>';
        if(c.sub==="listo")h='<h2>'+tit+'</h2>'+ronda+(R?'<p style="font-size:26px;font-weight:900;color:#ffd23f;margin:.3em 0">🎯 '+LRM("Meta: ","Target: ","Цель: ")+rmSeg(c.meta)+'</p><p style="font-size:18px;font-weight:800">'+LRM("¡Mirá la tele!","Look at the TV!","Смотри на ТВ!")+'</p>':'<p style="font-size:20px;font-weight:800">¡Atentos! Mirá la tele 👀</p>')+boton(false,"…");
        else if(c.sub==="repe")h='<h2>'+tit+'</h2>'+ronda+'<p style="font-size:20px;font-weight:800">👀 '+LRM("¡Mirá la tele! A ver dónde frenó cada uno","Look at the TV! Let's see where everyone stopped","Смотри на ТВ! Смотрим, кто где остановил")+'</p>'+marca;
        else if(c.sub==="corre"){const ya=yoJ.ya||mio===kR;h='<h2>'+tit+'</h2>'+ronda+'<p style="font-size:18px;font-weight:800">'+(ya?(R?"✋ "+LRM("¡Listo! Mirá la tele","Done! Look at the TV","Готово! Смотри на ТВ"):"✋ ¡Listo! Mirá la tele"):R?"🎯 "+LRM("Apretá cuando creas que van ","Press when you think it's at ","Нажми, когда решишь, что прошло ")+(c.meta/1000)+" s":"¡Apretá cuando caiga!")+'</p>'+boton(!ya,ya?"✋":R?LRM("¡YA!","NOW!","СТОП!"):"¡AGARRAR!");}
        else{let t;if(R)t=yoJ.ms==null?LRM("No apretaste 😅","You didn't press 😅","Ты не нажал 😅"):LRM("Paraste en ","You stopped at ","Ты остановил на ")+(yoJ.ms/1000).toFixed(2)+" s ("+(yoJ.ms>=c.meta?"+":"")+((yoJ.ms-c.meta)/1000).toFixed(2)+')<br><span style="color:'+(yoJ.gano?"#3dff8a":"#c9d3ea")+'">'+rmTier(yoJ.tier)+(yoJ.gan?" +"+yoJ.gan+" ⭐":"")+'</span>';
          else t=yoJ.antes?"¡Te apuraste! 💥":yoJ.ok?"¡Lo agarraste! "+(yoJ.ms/1000).toFixed(2)+" s":"Se te rompió 💥";
          const gR=(c.jug||[]).filter(j=>j.gano).map(j=>esc(j.n));
          h='<h2>'+(yoJ.gano?"🏆 "+LRM("¡Ganaste la ronda!","You won the round!","Раунд твой!"):R&&gR.length?LRM("Ganó la ronda: ","Round winner: ","Раунд выиграл: ")+gR.join(" y "):tit)+'</h2>'+ronda+'<p style="font-size:20px;font-weight:800">'+t+'</p>'+marca;}
        h+=menuB;
      }
      if(key===view&&raiz.querySelector("[data-bt-cel]"))return;view=key;
      raiz.innerHTML=cab+'<div class="tl-cel-caja" data-bt-cel>'+h+'</div>';
      const q=s=>raiz.querySelector(s);
      if(q("[data-bt-start]"))q("[data-bt-start]").onclick=()=>enviar("bt_start");
      if(q("[data-bt-tomar]"))q("[data-bt-tomar]").onclick=tomar;
      if(q("[data-bt-menu]"))q("[data-bt-menu]").onclick=()=>enviar("menu");
      const b=q("[data-bt-ya]:not([disabled])");
      if(b)b.onpointerdown=ev=>{ev.preventDefault();if(mio===kR)return;mio=kR;const e=performance.now()-desde-(c.dropIn||0);try{navigator.vibrate?.(50);}catch(er){}b.disabled=true;b.textContent="✋";b.style.background="#3b2a55";enviar("bt_ya",{token:c.token,ronda:c.ronda,e:Math.round(e)});};
    }
    return{pintar,parar};
  }

  /* ---------- Tutti Frutti: todos responden; la tele revela palabras al terminar la letra ---------- */
  function juegoTutti(T,actualizar){
    const BASE=["Nombre","Apellido","País o ciudad","Comida","Animal","Cosa"];
    const LETRAS="ABCDEFGHIJLMNOPRSTUV".split(""),RONDAS=3;
    let config={};try{config=JSON.parse(localStorage.getItem("gya_tutti")||"{}")||{};}catch(e){}
    const elegidas=Array.isArray(config.cats)?config.cats.filter(c=>["Nombre","Apellido","País o ciudad","Comida","Animal","Color","Marca","Fruta o verdura","Cosa","Profesión","Famoso","Película o serie"].includes(c)).slice(0,12):[];
    const cats=elegidas.length>=3?elegidas:BASE.slice();
    const duracion=[60,90,120].includes(config.tiempo)?config.tiempo:90;
    /* Rivales de la máquina (05/12/2026): escriben categoría por categoría a su ritmo y, si completan todo, cantan BASTA. */
    const NIV={facil:{seg:[8,12],hab:[.65,.8]},normal:{seg:[4.5,6.5],hab:[.85,.95]},dificil:{seg:[2.6,3.8],hab:[.95,1]}};
    /* Nombres al azar como en «Jugar online» del celular (05/12/2026, Gonzalo), no «Compu». */
    const POOL=(typeof NOMBRES_ONLINE!=="undefined"&&Array.isArray(NOMBRES_ONLINE)&&NOMBRES_ONLINE.length?NOMBRES_ONLINE.map(x=>String(x&&x.n||x)):["Fede_UY","Male98","Tomi_ARG","CamiMdeo","PatoCanario","Vale_Punta","Juli.Salto","Nacho_10","Sofi.Cba","Lucho_MVD"]).filter(n=>n&&!T.jug.some(j=>String(j.n||"").toLowerCase()===n.toLowerCase()));
    for(let i=POOL.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[POOL[i],POOL[k]]=[POOL[k],POOL[i]];}
    const cpu=(T.tuttiCompu&&T.tuttiCompu.n)?POOL.slice(0,T.tuttiCompu.n).map((n,k)=>({pid:"cpu"+k,n:n.slice(0,14),cpu:true})):[];
    const nivelCpu=NIV[(T.tuttiCompu&&T.tuttiCompu.nivel)||"normal"]||NIV.normal;let cpuTimers=[],cpuParcial={};
    const jugadores=humanosTele(T).map(j=>({pid:j.pid,n:j.n})).concat(cpu),ids=new Set(jugadores.map(j=>j.pid));
    const humanos=()=>jugadores.filter(j=>!j.cpu).length;
    function arrancarCpu(){cpuTimers.forEach(clearTimeout);cpuTimers=[];cpuParcial={};const r0=ronda;
      cpu.forEach(b=>{const hab=nivelCpu.hab[0]+Math.random()*(nivelCpu.hab[1]-nivelCpu.hab[0]);const resp=cats.map(c=>{try{return TuttiFrutti._respuestaBot(c,letra,hab)||"";}catch(e){return "";}});
        cpuParcial[b.pid]=cats.map(()=>"");let t=0;
        resp.forEach((w,i)=>{t+=(nivelCpu.seg[0]+Math.random()*(nivelCpu.seg[1]-nivelCpu.seg[0]))*1000;cpuTimers.push(setTimeout(()=>{if(muerto||ronda!==r0||fase!=="jugando")return;cpuParcial[b.pid][i]=w;
          if(i===cats.length-1){progreso[b.pid]=true;if(resp.every(Boolean))cortar(b.pid,resp);else actualizar();}},t));});});}
    function entregarCpu(){cpu.forEach(b=>{if(!recibidas[b.pid]){respuestas[b.pid]=limpiar(cpuParcial[b.pid]||[]);recibidas[b.pid]=true;}});}
    const totales=Object.fromEntries(jugadores.map(j=>[j.pid,0])),ganadas=Object.fromEntries(jugadores.map(j=>[j.pid,0]));
    const historial=[];
    let ronda=0,letra="",restante=0,fase="jugando",ganador=null,muerto=false,timer=null,corteEn=0,resolucionProgramada=false;
    let respuestas={},recibidas={},progreso={},marcas={},extra={},anuladas={},pendientes={},resueltas={};
    const clave=(pid,i)=>pid+"|"+i;
    const puntos=()=>{
      const out=Object.fromEntries(jugadores.map(j=>[j.pid,cats.map(()=>0)]));
      cats.forEach((cat,i)=>{
        const validos=jugadores.filter(j=>{const k=clave(j.pid,i);return !anuladas[k]&&(respuestas[j.pid]||[])[i]&&(marcas[j.pid]?.[i]||extra[k]>0);});
        validos.forEach(j=>{const iguales=validos.filter(o=>o.pid!==j.pid&&sinTilde((respuestas[o.pid]||[])[i]).trim()===sinTilde((respuestas[j.pid]||[])[i]).trim()).length;
          const k=clave(j.pid,i);out[j.pid][i]=!marcas[j.pid]?.[i]&&extra[k]!=null?extra[k]:validos.length===1?20:iguales?5:10;});
      });return out;
    };
    const suma=a=>a.reduce((n,x)=>n+x,0);
    function elegirLetra(){
      let usadas=[];try{usadas=JSON.parse(localStorage.getItem("gya_tf_letras_usadas")||"[]");}catch(e){}
      if(!Array.isArray(usadas))usadas=[];
      let libres=LETRAS.filter(l=>!usadas.includes(l));if(!libres.length){usadas=[];libres=LETRAS.slice();}
      const l=libres[Math.floor(Math.random()*libres.length)];usadas.push(l);
      try{localStorage.setItem("gya_tf_letras_usadas",JSON.stringify(usadas));}catch(e){}return l;
    }
    function nueva(){ronda++;letra=elegirLetra();restante=duracion*1000;fase="jugando";if(ronda>1)SND.turno();ganador=null;respuestas={};recibidas={};progreso={};marcas={};extra={};anuladas={};pendientes={};resueltas={};resolucionProgramada=false;arrancarCpu();}
    const limpiar=r=>cats.map((_,i)=>{const v=limpio(Array.isArray(r)?r[i]:"",30);return v.length>=2&&sinTilde(v)[0]===letra?v:"";});
    function cortar(pid,r){if(fase!=="jugando")return;ganador=pid;fase="cortada";corteEn=Date.now();if(pid){respuestas[pid]=limpiar(r);recibidas[pid]=true;progreso[pid]=true;
        try{if(typeof sonidoErrorExt==="function")sonidoErrorExt();}catch(e){}}
      cpuTimers.forEach(clearTimeout);entregarCpu();
      clearTimeout(timer);timer=setTimeout(resolver,4200);actualizar();siEstanTodos();}
    function siEstanTodos(){if(fase!=="cortada"||resolucionProgramada||!jugadores.every(j=>recibidas[j.pid]))return;
      resolucionProgramada=true;clearTimeout(timer);timer=setTimeout(resolver,Math.max(0,1700-(Date.now()-corteEn)));}
    async function resolver(){if(muerto||fase!=="cortada")return;fase="validando";actualizar();const actual=ronda;
      const filas=await Promise.all(jugadores.map(async j=>{const r=respuestas[j.pid]||[];
        const m=await Promise.all(cats.map(async(c,i)=>{if(!r[i])return false;try{return(await TuttiFrutti._revisar(c,r[i]))!==false;}catch(e){return true;}}));return[j.pid,m];}));
      if(muerto||actual!==ronda||fase!=="validando")return;marcas=Object.fromEntries(filas);fase="resultado";actualizar();}
    function cerrarRonda(){const pr=puntos(),sumas=Object.fromEntries(jugadores.map(j=>[j.pid,suma(pr[j.pid])]));
      historial.push({letra,puntos:sumas});const max=Math.max(...Object.values(sumas));
      jugadores.forEach(j=>{totales[j.pid]+=sumas[j.pid];if(max>0&&sumas[j.pid]===max)ganadas[j.pid]++;});
      if(ronda>=RONDAS){fase="fin";
        const f=jugadores.map(j=>({n:j.n,av:avDe(T,j.pid),g:ganadas[j.pid],t:totales[j.pid]})).sort((a,b)=>b.g-a.g||b.t-a.t);
        const emp=f.length>1&&f[0].g===f[1].g&&f[0].t===f[1].t;
        podioTele({juego:"TUTTI FRUTTI",titulo:emp?"¡EMPATE!":"¡GANÓ "+String(f[0]?f[0].n:"").toUpperCase()+"!",sub:emp?"Nadie se sacó ventaja":"El mejor de "+RONDAS+" rondas",
          filas:f.map(x=>({n:x.n,av:x.av,pts:x.g+(x.g===1?" ronda":" rondas")+" · "+x.t+" pts"}))});
      }else nueva();actualizar();}
    function accion(m){
      if(m.a==="otra"&&fase==="fin"&&m.pid===T.mando){T.otra();return;}
      if(m.a==="siguiente"&&fase==="resultado"&&m.pid===T.mando&&!Object.keys(pendientes).length){cerrarRonda();return;}
      if(!ids.has(m.pid)||Number(m.r)!==ronda)return;
      if(m.a==="progreso"&&fase==="jugando"){const v=!!m.completo;if(progreso[m.pid]!==v){progreso[m.pid]=v;actualizar();}return;}
      if(m.a==="basta"&&fase==="jugando"){const r=limpiar(m.respuestas);if(r.every(Boolean))cortar(m.pid,r);return;}
      if(m.a==="respuesta"&&fase==="cortada"&&!recibidas[m.pid]){respuestas[m.pid]=limpiar(m.respuestas);recibidas[m.pid]=true;actualizar();siEstanTodos();return;}
      if(fase!=="resultado")return;
      const i=Number(m.i),a=String(m.aid||""),k=clave(a,i);
      if(m.a==="apelar"&&a===m.pid&&Number.isInteger(i)&&i>=0&&i<cats.length&&(respuestas[a]||[])[i]&&!marcas[a]?.[i]&&!anuladas[k]&&!pendientes["apelar:"+k]&&!resueltas["apelar:"+k]){
        if(humanos()<2){extra[k]=10;resueltas["apelar:"+k]=true;try{TuttiFrutti._aprobarPalabra?.(cats[i],(respuestas[a]||[])[i]);}catch(e){}actualizar();return;}
        pendientes["apelar:"+k]={tipo:"apelar",solicita:m.pid,a,i};actualizar();return;}
      if(m.a==="anular"&&a!==m.pid&&ids.has(a)&&Number.isInteger(i)&&i>=0&&i<cats.length&&puntos()[a][i]>0&&!pendientes["anular:"+k]&&!resueltas["anular:"+k]){
        if(humanos()<2||jugadores.find(j=>j.pid===a)?.cpu){anuladas[k]=true;resueltas["anular:"+k]=true;actualizar();return;}
        pendientes["anular:"+k]={tipo:"anular",solicita:m.pid,a,i};actualizar();return;}
      if(m.a==="devolver"&&m.pid===T.mando&&anuladas[k]){delete anuladas[k];delete resueltas["anular:"+k];actualizar();return;}
      if(m.a!=="decidir")return;
      const id=String(m.id||""),p=pendientes[id];if(!p||p.solicita===m.pid)return;
      if(p.tipo==="apelar"){
        const valor=Number(m.p);if(![0,5,10,20].includes(valor))return;extra[clave(p.a,p.i)]=valor;
        if(valor>0&&window.TuttiFrutti?._aprobarPalabra)TuttiFrutti._aprobarPalabra(cats[p.i],(respuestas[p.a]||[])[p.i]);
      }else{if(m.v!==true&&m.v!==false)return;if(m.v)anuladas[clave(p.a,p.i)]=true;}
      delete pendientes[id];resueltas[id]=true;actualizar();
    }
    function tic(dt){if(fase!=="jugando")return;const antes=restante;restante=Math.max(0,restante-dt);ticFinal(antes,restante);
      const el=document.querySelector("#tlTuttiReloj");if(el){el.textContent=String(Math.ceil(restante/1000));el.classList.toggle("tl-urgente",restante<=10000);}
      if(restante<=0){SND.tiempo();cortar(null,null);}}
    function pintar(raiz){
      if(fase==="jugando"){
        raiz.innerHTML=`<div class="tl-tutti"><header><img src="assets/tutti/logo.webp" alt=""><h1>RONDA ${ronda} DE ${RONDAS}</h1></header>
          <div class="tl-tutti-centro"><p>LETRA</p><strong>${letra}</strong><div id="tlTuttiReloj" class="tl-tutti-reloj${restante<=10000?" tl-urgente":""}">${Math.ceil(restante/1000)}</div></div>
          <ul class="tl-tutti-jug">${jugadores.map(j=>`<li class="${progreso[j.pid]?"tl-listo":""}">${esc(j.n)} <b>${progreso[j.pid]?"✓":"·"}</b></li>`).join("")}</ul></div>`;return;}
      if(fase==="cortada"||fase==="validando"){
        raiz.innerHTML=`<div class="tl-centro tl-tutti-espera"><h1>${fase==="cortada"?(ganador?"¡BASTA!":"¡TIEMPO!"):"Revisando respuestas…"}</h1>
          <p>${fase==="cortada"?(ganador?esc((jugadores.find(j=>j.pid===ganador)||{}).n||"Alguien")+" terminó primero":"Terminó el tiempo de la letra "+letra):"Los jugadores revisan desde sus celulares"}</p></div>`;return;}
      if(fase==="resultado"){
        const pr=puntos(),pend=Object.values(pendientes);
        raiz.innerHTML=`<div class="tl-tutti-resultado"><header><h1>🍓 LETRA ${letra} · RONDA ${ronda}/${RONDAS}</h1>
          <p>Respuestas y puntajes · apelaciones desde los celulares${pend.length?` · ⏳ ${pend.length} pendiente${pend.length===1?"":"s"}`:""}</p></header>
          <div class="tl-tf-board${cats.length>8||jugadores.length>5?" tl-tf-board-densa":""}" style="--tf-jug:${jugadores.length};--tf-cats:${cats.length}">
            <div class="tl-tf-board-esquina">CATEGORÍA</div>${jugadores.map(j=>`<div class="tl-tf-board-nombre">${esc(j.n)}${j.pid===ganador?" 🏁":""}</div>`).join("")}
            ${cats.map((cat,i)=>`<div class="tl-tf-board-cat">${esc(cat)}</div>${jugadores.map(j=>{const v=(respuestas[j.pid]||[])[i]||"",k=clave(j.pid,i),p=pr[j.pid][i],solicitud=pend.find(x=>x.a===j.pid&&x.i===i);
              const estado=anuladas[k]?"🚫 Anulada":solicitud?"⏳ En revisión":v&&!marcas[j.pid]?.[i]&&extra[k]==null?"⚠️ Dudosa":"";
              return`<div class="tl-tf-board-celda${anuladas[k]?" tl-tf-board-anulada":solicitud?" tl-tf-board-pendiente":v&&!marcas[j.pid]?.[i]&&extra[k]==null?" tl-tf-board-dudosa":""}"><span>${esc(v)||"—"}</span><small>+${p}${estado?` · ${estado}`:""}</small></div>`;}).join("")}`).join("")}
            <div class="tl-tf-board-total">TOTAL LETRA</div>${jugadores.map(j=>`<div class="tl-tf-board-suma">+${suma(pr[j.pid])}<small>Acumulado: ${totales[j.pid]+suma(pr[j.pid])}</small></div>`).join("")}</div>
          <footer>Los puntos se actualizan al resolver apelaciones y anulaciones. 🎮 Siguiente letra desde el celular con el control.</footer></div>`;return;}
      const orden=[...jugadores].sort((a,b)=>ganadas[b.pid]-ganadas[a.pid]||totales[b.pid]-totales[a.pid]);
      raiz.innerHTML=`<div class="tl-tutti-final"><h1>🏆 TUTTI FRUTTI · RESULTADO FINAL</h1>
        <div class="tl-tutti-tabla"><div class="tl-tutti-fila tl-tutti-final-cab"><span>JUGADOR</span>${historial.map(h=>`<span>LETRA ${h.letra}</span>`).join("")}<span>TOTAL</span><span>RONDAS</span></div>
        ${orden.map((j,i)=>`<div class="tl-tutti-fila"><span>${["🥇","🥈","🥉"][i]||""} ${esc(j.n)}</span>${historial.map(h=>`<b>+${h.puntos[j.pid]||0}</b>`).join("")}<b>${totales[j.pid]}</b><b>${ganadas[j.pid]}</b></div>`).join("")}</div>
        <p>En el celular con el control: jugar otra vez o volver al menú.</p></div>`;
    }
    function cel(){const comun={pantalla:"tutti",fase,r:ronda,letra,cats,jug:jugadores,ganador,resta:Math.ceil(restante),recibidas};
      if(fase==="jugando"||fase==="cortada"||fase==="validando")return comun;
      if(fase==="fin")return{...comun,totales,ganadas,historial};
      return{...comun,respuestas,marcas,extra,anuladas,pendientes,resueltas,puntos:puntos(),totales,ganadas};}
    nueva();return{accion,tic,pintar,cel,participa:pid=>ids.has(pid),fin(){muerto=true;clearTimeout(timer);cpuTimers.forEach(clearTimeout);}};
  }

  /* ---------- ¿Qué número soy?: la tele muestra el número; el que juega, de espaldas ---------- */

  /* Impostor Trivia TV: banco de la edición móvil (15/12/2026), servidor de la
     partida en la pantalla; el mando envía acciones, nunca decide el resultado. */
  function juegoImpostorTriviaTV(T,actualizar){
    let root=null,history=0,dead=false;
    const api=window.ImpostorConcurso;
    if(!api)return{accion(){},tic(){},fin(){},cel:()=>({pantalla:"impostor-trivia-error"}),pintar(r){r.innerHTML='<div class="tl-centro"><h1>'+(window.ImpostorIdioma?.t("No se cargó Trivia")||"No se cargó Trivia")+'</h1><button type="button">'+(window.ImpostorIdioma?.t("Volver al menú")||"Volver al menú")+'</button></div>';r.querySelector("button").onclick=T.volverMenu;}};
    /* 20/12/2026 (Gonzalo: «que sea fluido»): en la tele la pregunta se lee en voz alta, al responder se marca en verde/rojo
       con sonido y sigue sola; al final, podio como en el Tutti o el Rosco. 10 preguntas de 15 s. */
    let tokVisto=-1,revVisto=-1,podioVisto=false;
    const decirPreg=t=>{try{if(!window.speechSynthesis||dead)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);const L=window.GYA_IDIOMA||"es";u.lang=L==="en"?"en-US":L==="ru"?"ru-RU":"es-UY";u.rate=1;
      if(L==="es"){const vm=typeof obtenerVozMasculina==="function"?obtenerVozMasculina():null;if(vm)u.voice=vm;}speechSynthesis.speak(u);}catch(e){}};
    const alCambiar=()=>{const e=engine.estado();
      /* 24/12/2026 (Gonzalo): la tele no habla en su Android TV; la pregunta la lee el celular del que tiene el control (pintarImpostorTrivia). */
      if(e.fase==="pregunta"&&e.token!==tokVisto){tokVisto=e.token;podioVisto=false;}
      if(e.fase==="respuesta"&&e.rev!==revVisto&&e.reveal){revVisto=e.rev;try{speechSynthesis.cancel();}catch(_){}const ok=e.reveal.res.filter(r=>r.ok).length,mal=e.reveal.res.some(r=>!r.ok);if(ok){/* 24/12/2026 (Gonzalo): el sonido corto de acierto de los videos de YouTube. */try{const a=new Audio("assets/audio/acierto-corto.mp3");a.volume=.9;a.play().catch(()=>SND.ok());}catch(_){SND.ok();}}
        /* 24/12/2026 (Gonzalo: «darle un sonido de error»): si alguien erró o nadie contestó, suena el error de las extensiones. */
        if(mal)setTimeout(()=>{try{const a=new Audio("assets/audio/error-extensiones.mp3");a.volume=.9;a.play().catch(()=>SND.mal());}catch(_){SND.mal();}},ok?450:0);}
      if(e.fase==="fin"&&!podioVisto){podioVisto=true;const f=e.ranking||[],emp=f.length>1&&f[0].aciertos===f[1].aciertos&&f[0].ms===f[1].ms;
        podioTele({juego:"IMPOSTOR TRIVIA",titulo:f.length===1?"¡"+f[0].aciertos+" DE "+e.total+"!":emp?"¡EMPATE!":"¡GANÓ "+String(f[0]?.n||"").toUpperCase()+"!",sub:f.length===1?(f[0].aciertos>=e.total*.7?"¡Una máquina!":"Buen intento"):"El que más acertó",equipo:f.length===1,
          filas:f.map(x=>({n:x.n,av:avDe(T,x.pid),pts:x.aciertos+"/"+e.total}))});}
      if(e.fase==="config")podioVisto=false;};
    const engine=api.motor({minJug:1,todas:false,auto:2300,primero:true,jugadores:()=>{const h=humanosTele(T).slice(0,12).map(j=>({pid:j.pid,n:j.n}));return h.length?h:[{pid:"tv",n:LRM("Tele","TV","ТВ")}];},anfitrion:()=>T.mando||"tv",cambio:()=>{if(!dead){history=0;alCambiar();actualizar();}}});
    function pintar(r){root=r;api.render(r,engine.estado(),{pid:T.mando||"tv",host:true,tv:true,history,onHistory:h=>{history=h;pintar(r);},send:(a,v)=>engine.accion(T.mando||"tv",a,v),leave:T.volverMenu});api.reloj(r,engine.estado());}
    return{accion(m){if(m.a==="itc"&&m.v&&typeof m.v==="object")engine.accion(m.pid,m.cmd,m.v);},tic(){engine.tick();if(root)api.reloj(root,engine.estado());},pintar,cel:()=>({pantalla:"impostor-trivia",...engine.estado(),ahora:Date.now()}),fin(){dead=true;root=null;try{speechSynthesis.cancel();}catch(_){}}};
  }

  function juegoNumero(T,actualizar){
    return NumeroVoz.crearTele(T,actualizar,{SND,podioTele});
  }

  /* ---------- Papa caliente (24/12/2026, idea de Gonzalo; prueba solo para Gonzalo) ----------
     ¿Qué número soy? por turnos con un globo que se infla (antes papa): el del turno tiene el celular y lee la pregunta (sin mirar la tele);
     la tele muestra el número para los demás, que marcan ✔ Acertó (o ⏭ Otra pregunta, el reloj sigue). Si acierta, pasa el
     celular al siguiente y el globo vuelve a 30 s. Si se acaba el tiempo, el globo explota y ese jugador queda afuera.
     Gana el último que queda. Se juega con el control o con los botones del celular. */
  /* 24/12/2026 (Gonzalo: «era reemplazar ¿Qué número soy? por patata caliente, no otro juego»): ¿Qué número soy? en la tele
     se juega así (globo) cuando está Gonzalo (prueba); para los demás sigue el de antes (juegoNumero) hasta que él diga. */
  function gonzaloEnTele(T){const es=j=>!!j&&sinTilde(String(j.n||"").trim())==="GONZALO";
    try{return T.jug.some(es)||es(cuentaTV())||(typeof esGonzalo==="function"&&esGonzalo())||(typeof esGonzaloGuardado==="function"&&esGonzaloGuardado());}catch(e){return false;}}
  function juegoPapaTV(T,actualizar){
    const SEG=30,MS=SEG*1000;
    const datos=()=>((window.NUMERO_VOZ_DATOS||[]).map(q=>Array.isArray(q)?{id:q[0],pregunta:q[1],respuesta:q[2]}:q).filter(q=>q&&q.pregunta&&q.respuesta!=null));
    const conectados=()=>T.jug.filter(j=>!j.espejo);
    let fase="config",jug=[],turno=0,resta=MS,q=null,usadas=new Set(),pausaMs=0,focoOP=0,ultOP=null,opT=0,cantSin=2,muerto=false,ultSeg=SEG,boomPid=null,serie=0;
    function armarJug(){const c=conectados();jug=c.length>=2?c.slice(0,8).map(j=>({n:j.n,av:j.av||"",vivo:true,ok:0})):
      (c.length===1?[{n:c[0].n,av:c[0].av||"",vivo:true,ok:0}]:[]).concat(Array.from({length:Math.max(0,cantSin-c.length)},(_,i)=>({n:LRM("Jugador ","Player ","Игрок ")+(c.length+i+1),av:"",vivo:true,ok:0})));}
    function nuevaPregunta(){let L=datos();if(!L.length){q={id:"x",pregunta:"—",respuesta:"?"};return;}
      let libres=L.filter(x=>!usadas.has(x.id));if(!libres.length){usadas.clear();libres=L;}
      q=libres[Math.floor(Math.random()*libres.length)];usadas.add(q.id);serie++;}
    const vivos=()=>jug.map((j,i)=>i).filter(i=>jug[i].vivo);
    function siguienteVivo(desde){for(let k=1;k<=jug.length;k++){const i=(desde+k)%jug.length;if(jug[i].vivo)return i;}return desde;}
    function empezar(){armarJug();if(jug.length<2)return;turno=0;prepararTurno(true);}
    function prepararTurno(primero){fase="pasar";pausaMs=primero?3500:3000;resta=MS;ultSeg=SEG;nuevaPregunta();SND.turno();actualizar();}
    /* 24/12/2026 (Gonzalo): no hay «otra pregunta»: tiene que adivinar esa; si no llega, explota el globo y pierde. */
    function marcar(ok){if(fase!=="jugando"||!ok)return;aciertoCorto();jug[turno].ok++;turno=siguienteVivo(turno);prepararTurno(false);}
    function explotar(){fase="boom";boomPid=turno;jug[turno].vivo=false;pausaMs=4200;
      try{const a=new Audio("assets/audio/error-extensiones.mp3");a.volume=1;a.play().catch(()=>SND.mal());}catch(_){SND.mal();}
      setTimeout(()=>{if(!muerto)sfx("abucheo");},500);actualizar();}
    function despuesBoom(){const v=vivos();if(v.length<=1){terminar(v[0]);return;}turno=siguienteVivo(turno);prepararTurno(false);}
    function terminar(g){fase="fin";sfx("aplausos");const gan=jug[g]||jug[0];
      podioTele({juego:"¿QUÉ NÚMERO SOY?",titulo:"¡GANÓ "+String(gan.n).toUpperCase()+"!",sub:LRM("Fue el último sin que le explote el globo","Last one standing","Последний, у кого не лопнул шарик"),
        filas:[...jug].sort((a,b)=>(b.vivo-a.vivo)||(b.ok-a.ok)).map(j=>({n:j.n,av:j.av,pts:j.ok+(j.ok===1?" acierto":" aciertos")}))});actualizar();}
    function tic(dt){if(muerto)return;
      if(fase==="pasar"){pausaMs-=dt;if(pausaMs<=0){fase="jugando";SND.arranca();actualizar();}return;}
      if(fase==="boom"){pausaMs-=dt;if(pausaMs<=0)despuesBoom();return;}
      if(fase!=="jugando")return;resta=Math.max(0,resta-dt);const s=Math.ceil(resta/1000);
      if(s!==ultSeg){ultSeg=s;if(s<=10&&s>0)SND.tic();pintarPapa();}
      if(resta<=0)explotar();}
    function accion(m){
      if(m.a==="pc_ok"&&Number(m.k)===serie){marcar(true);return;}
      if(m.a==="pc_seguir"){if(fase==="pasar")pausaMs=0;else if(fase==="boom")pausaMs=0;return;}
      if(m.pid!==T.mando)return;
      if(m.a==="pc_empezar"&&fase==="config"){empezar();return;}
      if(m.a==="pc_otra"&&fase==="fin"){fase="config";actualizar();return;}
    }
    /* El globo (24/12/2026, Gonzalo: «es un globo que sostiene una persona y se va inflando hasta que explota»):
       Giro lo sostiene del hilo; se infla de 0,45 a 1,6 en los 30 s y tiembla los últimos 10 s. */
    const GIRO="presentacion-y-locucion-extensiones/Giro/";
    function papaHTML(boom){const p=boom?1:1-resta/MS,esc2=(0.45+p*1.55).toFixed(3),temb=!boom&&resta<=10000?(resta<=5000?"tl-pc-temb2":"tl-pc-temb1"):"";
      return `<div class="tl-pc-escena">${boom?`<div class="tl-pc-pum">💥</div>${Array.from({length:10},(_,i)=>`<i class="tl-pc-trozo" style="--a:${i*36}deg"></i>`).join("")}`:
        `<div class="tl-pc-globo-w ${temb}" style="--e:${esc2}"><div class="tl-pc-globo"></div></div>`}${boom?`<img class="tl-pc-giro" src="${GIRO}Giro_sorprendido.png" alt="">`:`<img class="tl-pc-giro2" src="${GIRO}Giro_globo_hilo.webp" alt="">`}</div>`;}
    let raizP=null;
    function pintarPapa(){if(!raizP)return;const w=raizP.querySelector(".tl-pc-zona");if(w)w.innerHTML=papaHTML();const s=raizP.querySelector(".tl-pc-seg");if(s){s.textContent=Math.ceil(resta/1000);s.classList.toggle("tl-urgente",resta<=10000);}}
    const lista=()=>`<div class="tl-pc-jug">${jug.map((j,i)=>`<span class="${!j.vivo?"tl-pc-afuera":i===turno&&fase!=="fin"?"tl-pc-ahora":""}">${j.vivo?"🎈":"💥"} ${esc(j.n)}</span>`).join("")}</div>`;
    function pintar(raiz){raizP=raiz;
      if(fase==="config"){const c=conectados();if(c.length<2&&cantSin<Math.max(2,c.length))cantSin=2;armarJug();
        raiz.innerHTML=`<div class="tl-pc tl-centro"><div class="tl-pc-titulo">🎈 ¿Qué número soy?</div>
          <p class="tl-pc-expl">${LRM("El que tiene el celular lee la pregunta <b>sin mirar la tele</b> y dice el número. Los demás ven el número en la tele y marcan <b>✔ Acertó</b>. Si acierta, pasa el celular al siguiente. Mientras tanto el globo se infla… si se acaban los 30 segundos <b>¡explota!</b> y queda afuera. Gana el último.","Whoever holds the phone reads the question without looking at the TV and says the number. The others see it on the TV and press ✔ Got it. Then pass the phone. Meanwhile the balloon inflates… if the 30 seconds run out it pops! Last one standing wins.","У кого телефон, читает вопрос, не глядя на ТВ, и называет число. Остальные видят число на ТВ и жмут ✔ Угадал. Потом телефон передают дальше. Шарик надувается… если 30 секунд прошли — он лопается! Побеждает последний.")}</p>
          ${lista()}${c.length<2?`<p class="tl-ayuda">◀ ▶ ${LRM("cantidad de jugadores","number of players","количество игроков")}: <b>${jug.length}</b></p>`:""}</div>${ayudaCtl(LRM("OK: empezar","OK: start","OK: начать"))}`;return;}
      if(fase==="fin"){raiz.innerHTML=`<div class="tl-pc tl-centro"><div class="tl-pc-titulo">🏆 ${esc((jug.find(j=>j.vivo)||jug[0]||{}).n||"")}</div>${lista()}</div>${ayudaCtl(LRM("OK: otra partida","OK: play again","OK: ещё раз"))}`;return;}
      if(fase==="pasar"){raiz.innerHTML=`<div class="tl-pc tl-centro"><div class="tl-pc-zona">${papaHTML()}</div><div class="tl-pc-pasa">📱 ${LRM("Celular para","Phone to","Телефон —")} <b>${esc(jug[turno].n)}</b></div><p class="tl-ayuda">${LRM("¡No mires la tele!","Don't look at the TV!","Не смотри на ТВ!")}</p>${lista()}</div>`;return;}
      if(fase==="boom"){raiz.innerHTML=`<div class="tl-pc tl-centro tl-pc-boomfondo"><div class="tl-pc-zona">${papaHTML(true)}</div><div class="tl-pc-pasa">${LRM("¡Le explotó a","It blew up on","Взорвалась у")} <b>${esc(jug[boomPid].n)}</b>!</div><p class="tl-ayuda">${LRM("Era","It was","Это было")} <b>${esc(String(q&&q.respuesta))}</b></p>${lista()}</div>`;return;}
      raiz.innerHTML=`<div class="tl-pc tl-pc-juego"><header><span>📱 ${LRM("Adivina","Guessing:","Угадывает")} <b>${esc(jug[turno].n)}</b></span><span class="tl-pc-seg${resta<=10000?" tl-urgente":""}">${Math.ceil(resta/1000)}</span></header>
        <div class="tl-pc-medio"><div class="tl-pc-zona">${papaHTML()}</div><div class="tl-pc-num-caja"><div class="tl-pc-num">${esc(String(q.respuesta))}</div><p class="tl-pc-preg">${esc(q.pregunta)}</p><div class="tl-op"><button class="tl-op-b tl-op-ok tl-op-foco" data-op="ok">✔ ${LRM("Acertó","Got it","Угадал")}</button></div></div></div>${lista()}</div>`;
      raiz.querySelectorAll("[data-op]").forEach(b=>b.addEventListener("click",()=>marcar(b.dataset.op==="ok")));
    }
    function tecla(d){
      if(fase==="config"){if(conectados().length<2&&(d==="left"||d==="right")){cantSin=Math.max(2,Math.min(8,cantSin+(d==="right"?1:-1)));actualizar();}else if(d==="select")empezar();return true;}
      if(fase==="jugando"){if(d==="select")marcar(true);return true;}
      if((fase==="pasar"||fase==="boom")&&d==="select"){pausaMs=0;return true;}
      if(fase==="fin"&&d==="select"){fase="config";actualizar();return true;}
      return true;}
    function cel(){return{pantalla:"papa",fase,k:serie,turno:jug[turno]?.n||"",resta:Math.ceil(resta/1000),pregunta:fase==="jugando"||fase==="pasar"?q?.pregunta||"":"",
      boom:fase==="boom"?jug[boomPid]?.n:"",ganador:fase==="fin"?(jug.find(j=>j.vivo)||{}).n||"":"",jug:jug.map(j=>({n:j.n,vivo:j.vivo}))};}
    return{accion,tic,pintar,cel,tecla,fin(){muerto=true;clearTimeout(opT);}};
  }

  /* ---------- ¿Quién soy?: la tele muestra quién sos; el que adivina, de espaldas ---------- */
  function juegoQuien(T,actualizar){
    const TIEMPOS=[30,40,50,60];
    const cats=()=>window.QUIEN_SOY_CATEGORIAS||[];
    let cat="famosos",tiempo=40,quien=T.mando,fase="config",palabras=[],idx=0,resultados=[],restante=0,cuenta=0,focoOP=0,ultOP=null,opT=0;
    /* 24/12/2026 (Gonzalo): grupos como en Mímica: 1 a 4 grupos, cada uno juega su turno y al final hay podio. */
    let grupos=1,gTurno=0,marcador=[];
    const nomG=i=>LRM("Grupo ","Group ","Группа ")+(i+1),quienTxt=()=>grupos>1?nomG(gTurno):nombreDe(quien);
    try{const d=JSON.parse(localStorage.getItem("gya_quien_soy"))||{};if(TIEMPOS.includes(d.tiempo))tiempo=d.tiempo;}catch(e){}
    const nombreCat=id=>id==="mezcla"?"🎲 Mezcla":((c=>c?c.emoji+" "+c.nombre:id)(cats().find(c=>c.id===id)));
    const nombreDe=(a,b)=>{const pid=b===undefined?a:b;return(T.jug.find(j=>j.pid===pid)||{}).n||"Alguien";};
    function armar(){
      const lista=cat==="mezcla"?cats().flatMap(c=>c.palabras):((cats().find(c=>c.id===cat)||cats()[0]||{palabras:[]}).palabras);
      try{Vistas.unir("quien_soy");}catch(e){}
      const libres=Vistas.filtrar("quien_soy",lista,x=>x);
      return mezclar(libres).concat(mezclar(lista.filter(x=>!libres.includes(x))));
    }
    function empezar(){palabras=armar();if(!palabras.length)return;idx=0;resultados=[];gTurno=0;marcador=Array(grupos).fill(0);restante=tiempo*1000;cuenta=3000;fase="cuenta";actualizar();}
    function siguienteGrupo(){gTurno++;restante=tiempo*1000;cuenta=3000;fase="cuenta";SND.turno();actualizar();}
    function marcar(ok){if(fase!=="jugando"||idx>=palabras.length)return;
      resultados.push({w:palabras[idx],ok,g:gTurno});if(ok&&grupos>1)marcador[gTurno]++;try{Vistas.marcar("quien_soy",palabras[idx]);}catch(e){}idx++;
      if(ok)aciertoCorto();else SND.mal();ultOP={ok,t:Date.now()};clearTimeout(opT);opT=setTimeout(()=>{if(fase==="jugando")actualizar();},950);
      if(idx>=palabras.length){terminar();return;}actualizar();}
    function terminar(){
      if(grupos>1&&gTurno<grupos-1&&idx<palabras.length){fase="resumen";sfx("aplausos");actualizar();return;}
      if(grupos>1){fase="fin";const f=marcador.map((v,i)=>({n:nomG(i),v})).sort((a,b)=>b.v-a.v),emp=f[0].v===f[1].v;
        podioTele({juego:"¿QUIÉN SOY?",titulo:emp?LRM("¡EMPATE!","IT'S A TIE!","НИЧЬЯ!"):"¡"+LRM("GANÓ ","WINNER: ","ПОБЕДИЛА ")+f[0].n.toUpperCase()+"!",sub:LRM("El grupo que más adivinó","The group that guessed the most","Группа, которая угадала больше всех"),filas:f.map(x=>({n:x.n,av:"",pts:x.v+(x.v===1?" acierto":" aciertos")}))});actualizar();return;}
      fase="fin";const ok=resultados.filter(r=>r.ok).length;
      try{const r=JSON.parse(localStorage.getItem("gya_tele_records")||"{}");if(ok>(r.quien||0)){r.quien=ok;localStorage.setItem("gya_tele_records",JSON.stringify(r));}}catch(e){}
      const nq=nombreDe(T,quien);
      if(ok>0)podioTele({juego:"¿QUIÉN SOY?",titulo:"¡"+String(nq).toUpperCase()+" ADIVINÓ "+ok+"!",sub:ok>=5?"¡Una máquina!":"Buen intento",equipo:true,filas:[{n:nq,av:avDe(T,quien),pts:ok+(ok===1?" acierto":" aciertos")}]});
      else sfx("abucheo");actualizar();}
    function accion(m){
      if((m.a==="qs_ok"||m.a==="qs_paso")&&fase==="jugando"&&Number(m.i)===idx){marcar(m.a==="qs_ok");return;}
      if(m.pid!==T.mando)return;
      if(m.a==="qs_cat"&&fase==="config"){const v=String(m.cat||"");if(v==="mezcla"||cats().some(c=>c.id===v)){cat=v;actualizar();}return;}
      if(m.a==="qs_tiempo"&&fase==="config"&&TIEMPOS.includes(Number(m.seg))){tiempo=Number(m.seg);actualizar();return;}
      if(m.a==="qs_quien"&&fase==="config"&&T.jug.some(j=>j.pid===m.quien)){quien=m.quien;actualizar();return;}
      if(m.a==="qs_empezar"&&fase==="config"){empezar();return;}
      if(m.a==="qs_grupos"&&fase==="config"){const n=Number(m.n);if(n>=1&&n<=4){grupos=n;actualizar();}return;}
      if(m.a==="qs_siguiente"&&fase==="resumen"){siguienteGrupo();return;}
      if(m.a==="qs_terminar"&&fase==="jugando"){terminar();return;}
      if(m.a==="qs_config"&&fase==="fin"){fase="config";actualizar();}
    }
    function tic(dt){
      if(fase==="cuenta"){const antes=Math.ceil(cuenta/1000);cuenta-=dt;if(cuenta<=0){fase="jugando";SND.arranca();actualizar();return;}
        if(Math.ceil(cuenta/1000)!==antes){SND.tic();const el=document.querySelector("#tlQsCuenta");if(el)el.textContent=Math.ceil(cuenta/1000);}return;}
      if(fase!=="jugando")return;const antesR=restante;restante=Math.max(0,restante-dt);ticFinal(antesR,restante);
      const el=document.querySelector("#tlQsReloj");if(el){el.textContent=Math.ceil(restante/1000);el.classList.toggle("tl-urgente",restante<=10000);}
      if(restante<=0){SND.tiempo();terminar();}
    }
    function pintar(raiz){
      const ok=resultados.filter(r=>r.ok).length,pasos=resultados.length-ok;
      if(fase==="config"){raiz.innerHTML=`<div class="tl-centro tl-qs"><img class="tl-qs-logo" src="assets/quien-soy/logo.webp" alt="¿Quién soy?">
        <p>${grupos>1?`Por turnos, <b>uno de cada grupo</b> se pone <b>de espaldas a la tele</b> y su grupo le da pistas. Gana el grupo que más adivina.`:`<b>${esc(nombreDe(quien))}</b> se pone <b>de espaldas a la tele</b>. Los demás le dan pistas sin decir la palabra.`}</p>
        <p>${esc(nombreCat(cat))} · ${tiempo} segundos</p>
        <div class="tl-qs-grupos"><small>${LRM("Grupos","Groups","Группы")}</small><div>${[1,2,3,4].map(n=>`<button class="tl-qs-g${grupos===n?" tl-on":""}" data-g="${n}">${n===1?LRM("Sin grupos","No groups","Без групп"):n+" "+LRM("grupos","groups","группы")}</button>`).join("")}</div></div>
        <p class="tl-ayuda">🎮 ${LRM("◀ ▶ elegí los grupos · OK empieza (también desde el celular)","◀ ▶ choose groups · OK starts (or from the phone)","◀ ▶ выбери группы · OK — начать (или с телефона)")}</p></div>${ayudaCtl(LRM("OK: empezar","OK: start","OK: начать"))}`;
        raiz.querySelectorAll("[data-g]").forEach(b=>b.addEventListener("click",()=>{grupos=+b.dataset.g;actualizar();}));return;}
      if(fase==="cuenta"){raiz.innerHTML=`<div class="tl-centro tl-qs"><h1>${grupos>1?esc(nomG(gTurno))+": "+LRM("uno se pone de espaldas","one turns their back","один встаёт спиной")+" 🙈":esc(nombreDe(quien))+", ¡de espaldas! 🙈"}</h1><div class="tl-qn-cuenta" id="tlQsCuenta">${Math.max(1,Math.ceil(cuenta/1000))}</div></div>`;return;}
      if(fase==="jugando"){raiz.innerHTML=`<div class="tl-qs-juego"><header><span>${esc(nombreCat(cat))}</span><span>Adivina <b>${esc(quienTxt())}</b></span><span class="tl-qs-reloj" id="tlQsReloj">${Math.ceil(restante/1000)}</span></header>
        <div class="tl-qs-palabra">${esc(palabras[idx]||"")}</div>${botonesOkPaso(focoOP,ultOP)}<footer><span class="tl-ok">✔ ${ok}</span><span class="tl-paso">⏭ ${pasos}</span></footer></div>`;
        raiz.querySelectorAll("[data-op]").forEach(b=>b.addEventListener("click",()=>marcar(b.dataset.op==="ok")));return;}
      const tablaG=()=>grupos>1?`<div class="tl-qs-tabla">${marcador.map((v,i)=>`<div class="${i===gTurno&&fase!=="fin"?"tl-on":""}"><span>${esc(nomG(i))}</span><b>${i<=gTurno?v:"–"}</b></div>`).join("")}</div>`:"";
      if(fase==="resumen"){const mias=resultados.filter(r=>r.g===gTurno);raiz.innerHTML=`<div class="tl-centro tl-fin"><h1>¡${LRM("Tiempo","Time","Время")}! ${esc(nomG(gTurno))}: ${marcador[gTurno]}</h1>
        <div class="tl-palabras">${mias.map(r=>`<span class="tl-${r.ok?"ok":"mal"}">${r.ok?"✔":"⏭"} ${esc(r.w)}</span>`).join("")||"<span>—</span>"}</div>${tablaG()}
        <p class="tl-ayuda">${LRM("Ahora juega","Next up:","Теперь играет")} <b>${esc(nomG(gTurno+1))}</b></p></div>${ayudaCtl(LRM("OK: siguiente grupo","OK: next group","OK: следующая группа"))}`;return;}
      if(grupos>1){raiz.innerHTML=`<div class="tl-centro tl-fin"><img class="tl-qs-trofeo" src="assets/quien-soy/trofeo.webp" alt="">${tablaG()}</div>${ayudaCtl(LRM("OK: otra partida","OK: play again","OK: ещё раз"))}`;return;}
      raiz.innerHTML=`<div class="tl-centro tl-fin"><img class="tl-qs-trofeo" src="assets/quien-soy/trofeo.webp" alt=""><h1>${esc(nombreDe(quien))}: ${ok} acierto${ok===1?"":"s"}</h1>
        <div class="tl-palabras">${resultados.map(r=>`<span class="tl-${r.ok?"ok":"mal"}">${r.ok?"✔":"⏭"} ${esc(r.w)}</span>`).join("")||"<span>Ninguna palabra</span>"}</div>
        <p class="tl-ayuda">Desde el celular: otra ronda o volver al menú.</p></div>`;
    }
    function tecla(d){
      if(fase==="config"){if(d==="left"||d==="right"){grupos=Math.max(1,Math.min(4,grupos+(d==="right"?1:-1)));actualizar();}else if(d==="select")empezar();return true;}
      if(fase==="jugando"){if(d==="left"||d==="right"){focoOP=d==="left"?0:1;actualizar();}else if(d==="select")marcar(focoOP===0);return true;}
      if(fase==="resumen"){if(d==="select")siguienteGrupo();return true;}
      if(fase==="fin"){if(d==="select"){fase="config";actualizar();}return true;}
      return true;}
    function cel(){return{pantalla:"quien",fase,grupos,grupoTxt:grupos>1?nomG(gTurno):"",siguienteTxt:grupos>1&&gTurno+1<grupos?nomG(gTurno+1):"",cat,tiempo,quien,cats:cats().map(c=>({id:c.id,n:c.emoji+" "+c.nombre})).concat([{id:"mezcla",n:"🎲 Mezcla"}]),tiempos:TIEMPOS,
      jug:T.jug.map(j=>({pid:j.pid,n:j.n})),i:idx,ok:resultados.filter(r=>r.ok).length,pasos:resultados.filter(r=>!r.ok).length};}
    return{accion,tic,pintar,cel,tecla,fin(){}};
  }

  /* ---------- Duelo de Conocimiento: la tele muestra el duelo; se responde hablando al celular ---------- */
  function juegoDuelo(T,actualizar){
    const CATS=[["banderas","🏳️ Banderas"],["matematica","🔢 Matemática"],["famosos","⭐ Famosos"],["futbol","⚽ Futbolistas"],["ciudades","🏙️ Ciudades"],["videojuegos","🎮 Videojuegos"]];
    let fase="config",modo="bot",rival=null,cats=["banderas","matematica","famosos","futbol"],seg=60,pids=[T.mando,null],iframe=null,est={},estClave="",poll=null,muerto=false;
    const api=()=>{try{return iframe&&iframe.contentWindow&&iframe.contentWindow.dueloTV;}catch(e){return null;}};
    const nombreDe=pid=>(T.jug.find(j=>j.pid===pid)||{}).n||"Jugador";
    function empezar(){
      if(modo==="local"&&(!rival||rival===T.mando||!T.jug.some(j=>j.pid===rival)))return;
      const a=api();if(!a)return;
      pids=[T.mando,modo==="local"?rival:null];fase="juego";actualizar();
      try{a.configurar({modo,nombres:[nombreDe(pids[0]),modo==="local"?nombreDe(pids[1]):"Sofía"],categorias:cats,segundos:seg});}catch(e){}
    }
    function leer(){if(muerto)return;const a=api();if(!a)return;let s={};try{s=a.estado();}catch(e){return;}
      const c=JSON.stringify(s);if(c!==estClave){estClave=c;est=s;actualizar();}}
    poll=setInterval(leer,400);
    const limpiarVoz=l=>Array.isArray(l)?l.slice(0,5).map(r=>({alts:(Array.isArray(r&&r.alts)?r.alts:[]).slice(0,5).map(x=>String(x||"").slice(0,80)),isFinal:!!(r&&r.isFinal)})):[];
    const escucha=()=>fase==="juego"&&est.escucha?pids[est.active]||null:null;
    function accion(m){
      const a=api();
      if(m.a==="dc_voz"){if(m.pid===escucha()&&a)try{a.voz(limpiarVoz(m.l));}catch(e){}return;}
      if(m.a==="dc_listo"){if(m.pid===escucha()&&a)try{a.listo();}catch(e){}return;}
      if(m.a==="dc_pasar"||m.a==="dc_texto"){if(fase==="juego"&&m.pid===pids[est.active]&&a)try{m.a==="dc_pasar"?a.pasar():a.texto(limpio(m.txt,60));}catch(e){}return;}
      if(m.pid!==T.mando)return;
      if(fase==="config"){
        if(m.a==="dc_modo"&&(m.modo==="bot"||m.modo==="local")){modo=m.modo;actualizar();return;}
        if(m.a==="dc_rival"&&T.jug.some(j=>j.pid===m.rival&&j.pid!==T.mando)){rival=m.rival;actualizar();return;}
        if(m.a==="dc_cat"&&CATS.some(c=>c[0]===m.cat)){cats=cats.includes(m.cat)?(cats.length>1?cats.filter(c=>c!==m.cat):cats):cats.concat([m.cat]);actualizar();return;}
        if(m.a==="dc_seg"&&[40,60,90].includes(Number(m.seg))){seg=Number(m.seg);actualizar();return;}
        if(m.a==="dc_empezar"){empezar();return;}
      }
      if(m.a==="dc_revancha"&&fase==="juego"&&est.phase==="finished"&&a){try{a.revancha();}catch(e){}return;}
      if(m.a==="dc_config"&&fase==="juego"){fase="config";if(iframe)iframe.src=iframe.src;est={};estClave="";actualizar();}
    }
    function pintar(raiz){
      if(!iframe||!raiz.contains(iframe)){
        raiz.innerHTML=`<div class="tl-duelo"><iframe id="tlDcFrame" src="duelo-conocimiento.html?tv=1&amp;v=36" title="Duelo de Conocimiento" allow="autoplay"></iframe><div id="tlDcConfig" class="tl-dc-config"></div></div>`;
        iframe=raiz.querySelector("#tlDcFrame");
      }
      const conf=raiz.querySelector("#tlDcConfig");conf.hidden=fase!=="config";
      if(fase==="config")conf.innerHTML=`<img class="tl-dc-logo" src="logo-duelo-conocimiento.webp" alt="Duelo de Conocimiento">
        <h1>Duelo de Conocimiento</h1><p>Se responde <b>hablando al celular</b>. La tele muestra la pregunta.</p>
        <div class="tl-dc-vs"><b>${esc(nombreDe(T.mando))}</b><span>VS</span><b>${modo==="bot"?"🤖 Sofía (bot)":rival?esc(nombreDe(rival)):"¿quién?"}</b></div>
        <p>${cats.map(c=>(CATS.find(x=>x[0]===c)||[c,c])[1]).join(" · ")} · ${seg} s cada uno</p>
        <p class="tl-ayuda">🎮 Se configura y se empieza desde el celular con el control.</p>`;
    }
    function cel(){return{pantalla:"duelo",fase,modo,rival,cats,seg,catsTodas:CATS,jug:T.jug.map(j=>({pid:j.pid,n:j.n})),pids,escucha:escucha(),
      st:{phase:est.phase||"",active:est.active,nombres:est.nombres||[],aciertos:est.aciertos||[],errores:est.errores||[],pregunta:est.pregunta||"",resultado:est.resultado||""}};}
    function fin(){muerto=true;clearInterval(poll);try{iframe&&iframe.contentWindow&&iframe.contentWindow.speechSynthesis&&iframe.contentWindow.speechSynthesis.cancel();}catch(e){}try{speechSynthesis.cancel();}catch(e){}}
    return{accion,pintar,cel,fin};
  }

  /* ---------- Mímica en la tele (concurso): uno de espaldas adivina, los demás hacen
     la mímica de la frase que muestra la tele. Gana el que adivina más en su tiempo. ---------- */
  function juegoMimica(T,actualizar){
    const NIV=[["facil","🙂 Fácil",()=>window.MIMICA_FRASES||[]],["media","🎬 Media",()=>window.MIMICA_MEDIA||[]],["dificil","🔥 Difícil",()=>window.MIMICA_DIFICIL||[]],["mezcla","🎲 Mezcla",null]];
    const TIEMPOS=[45,60,90],GB="presentacion-y-locucion-extensiones/Giro/";
    let nivel="mezcla",tiempo=60,fase="config",orden=[],turno=0,restante=0,cuenta=0,mazo=[],idx=0,hechas=[],marcador={},muerto=false,focoOP=0,ultOP=null,opT=0;
    /* 20/12/2026 (Gonzalo, un solo celular): se pueden sumar jugadores sin celular (solo el nombre). */
    let extras=[];
    const nombreDe=(a,b)=>{const pid=b===undefined?a:b;if(/^mmx\d+$/.test(pid))return extras[+pid.slice(3)]||"Jugador";return(T.jug.find(j=>j.pid===pid)||{}).n||"Jugador";};
    /* Frases cortas, mezcladas e intercaladas (fácil, media, difícil…): window.mimicaMazo en mimica.js. */
    function armarMazo(){
      if(typeof window.mimicaMazo==="function")return window.mimicaMazo();
      const lista=NIV.slice(0,3).flatMap(n=>n[2]()).filter(t=>String(t).trim().split(/\s+/).length<=3);
      return mezclar(Vistas.filtrar("mimica",lista,x=>x));
    }
    function empezar(){orden=T.jug.map(j=>j.pid).concat(extras.map((n,i)=>"mmx"+i));if(orden.length<2)return;marcador={};orden.forEach(p=>marcador[p]=0);turno=0;mazo=armarMazo();idx=0;prepararTurno();}
    function prepararTurno(){hechas=[];restante=tiempo*1000;cuenta=4000;fase="cuenta";actualizar();}
    function marcar(ok){if(fase!=="jugando"||!mazo.length)return;const t=mazo[idx%mazo.length];hechas.push({t,ok});try{Vistas.marcar("mimica",t);}catch(e){}idx++;
      if(ok){marcador[orden[turno]]++;aciertoCorto();}else SND.mal();ultOP={ok,t:Date.now()};clearTimeout(opT);opT=setTimeout(()=>{if(fase==="jugando")actualizar();},950);actualizar();}
    function finTurno(){fase="resumen";sfx("aplausos");actualizar();}
    function siguiente(){turno++;if(turno>=orden.length){fase="fin";
        const mejor=Math.max(0,...Object.values(marcador));try{const r=JSON.parse(localStorage.getItem("gya_tele_records")||"{}");if(mejor>(r.mimica||0)){r.mimica=mejor;localStorage.setItem("gya_tele_records",JSON.stringify(r));}}catch(e){}
        const f=orden.map(pid=>({n:nombreDe(T,pid),av:avDe(T,pid),v:marcador[pid]||0})).sort((a,b)=>b.v-a.v);const emp=f.length>1&&f[0].v===f[1].v;
        podioTele({juego:"MÍMICA",titulo:emp?"¡EMPATE!":"¡GANÓ "+String(f[0].n).toUpperCase()+"!",sub:"El que más adivinó en su turno",filas:f.map(x=>({n:x.n,av:x.av,pts:x.v+(x.v===1?" acierto":" aciertos")}))});
        actualizar();return;}
      SND.turno();prepararTurno();}
    function accion(m){
      if((m.a==="mm_ok"||m.a==="mm_paso")&&fase==="jugando"&&Number(m.i)===idx&&(m.pid!==orden[turno]||T.jug.length<2)){marcar(m.a==="mm_ok");return;}
      if(m.pid!==T.mando)return;
      if(fase==="config"){
        if(m.a==="mm_tiempo"&&TIEMPOS.includes(Number(m.seg))){tiempo=Number(m.seg);actualizar();return;}
        if(m.a==="mm_empezar"){empezar();return;}
        if(m.a==="mm_suma"){const n=String(m.n||"").replace(/[<>\u0000-\u001f]/g,"").trim().slice(0,16);if(n&&extras.length<8){extras.push(n);actualizar();}return;}
        if(m.a==="mm_quita"){const k=Number(m.k);if(k>=0&&k<extras.length){extras.splice(k,1);actualizar();}return;}return;}
      if(m.a==="mm_terminar"&&fase==="jugando"){restante=0;finTurno();return;}
      if(m.a==="mm_siguiente"&&fase==="resumen"){siguiente();return;}
      if(m.a==="mm_config"&&fase==="fin"){fase="config";actualizar();}
    }
    function tic(dt){
      if(fase==="cuenta"){const antes=Math.ceil(cuenta/1000);cuenta-=dt;if(cuenta<=0){fase="jugando";SND.arranca();actualizar();return;}
        const ahora=Math.ceil(cuenta/1000);if(ahora!==antes&&ahora<=3){SND.tic();const el=document.querySelector("#tlMmCuenta");if(el)el.textContent=ahora;}return;}
      if(fase!=="jugando")return;const antesR=restante;restante=Math.max(0,restante-dt);ticFinal(antesR,restante);
      const el=document.querySelector("#tlMmReloj");if(el){el.textContent=Math.ceil(restante/1000);el.parentElement.style.setProperty("--p",(restante/(tiempo*1000)*100)+"%");el.parentElement.classList.toggle("tl-urgente",restante<=10000);}
      if(restante<=0){SND.tiempo();finTurno();}
    }
    /* La frase nunca se corta a mitad de palabra: si una palabra es larga, la letra se achica. */
    const tamFrase=f=>{const largo=Math.max(1,...String(f).split(/\s+/).map(w=>w.length));return Math.min(6.4,56/(largo*.78)).toFixed(2);};
    const giro=pose=>`<div class="tl-mm-giro"><img class="tl-mm-pose" src="${GB}${pose}.png" alt="Giro"><img class="tl-mm-atril" src="${GB}elementos/Giro_atril_oficial_chico.webp" alt=""></div>`;
    const tabla=()=>`<div class="tl-mm-tabla">${orden.map((p,i)=>`<div class="${i===turno&&fase!=="fin"?"tl-mm-ahora":""}"><span>${esc(nombreDe(p))}</span><b>${i<turno||(i===turno&&fase!=="cuenta")?marcador[p]:"–"}</b></div>`).join("")}</div>`;
    function pintar(raiz){
      if(fase==="config"){raiz.innerHTML=`<div class="tl-mm tl-mm-telon"><div class="tl-mm-oscuro"></div><div class="tl-mm-card"><img class="tl-mm-logo" src="assets/mimica/logo.webp" alt="Mímica">
        <p>Uno se pone <b>de espaldas a la tele</b> y los demás le hacen <b>mímica</b> de la frase, sin hablar.<br>Gana el que <b>adivina más frases en ${tiempo} segundos</b>.</p>
        <p class="tl-mm-chico">Frases cortas mezcladas · ${T.jug.length+extras.length} jugadores · 🎮 se empieza desde el celular</p></div>${giro("Giro_saludando")}${ayudaCtl(LRM("OK: empezar","OK: start","OK: начать"))}</div>`;return;}
      if(fase==="cuenta"){raiz.innerHTML=`<div class="tl-mm tl-mm-telon"><div class="tl-mm-oscuro"></div><div class="tl-mm-haz"></div>
        <div class="tl-mm-card"><small>🙈 LE TOCA ADIVINAR A</small><div class="tl-mm-nombre">${esc(nombreDe(orden[turno]))}</div><span class="tl-mm-pill">¡DE ESPALDAS A LA TELE!</span>
        <p>Los demás: hagan la mímica de la frase, ¡sin hablar!</p></div><div class="tl-mm-cuenta" id="tlMmCuenta">${Math.min(3,Math.max(1,Math.ceil(cuenta/1000)))}</div>${giro("Giro_senalando_derecha")}${tabla()}</div>`;return;}
      if(fase==="jugando"){const ok=hechas.filter(h=>h.ok).length;raiz.innerHTML=`<div class="tl-mm tl-mm-fondo">
        <div class="tl-mm-top"><span>🙈 Adivina <b>${esc(nombreDe(orden[turno]))}</b></span><span class="tl-mm-ok">✔ ${ok}</span></div>
        <div class="tl-mm-centro"><div class="tl-mm-frase" style="font-size:calc(var(--u)*${tamFrase(mazo[idx%mazo.length]||"")})">${esc(mazo[idx%mazo.length]||"")}</div>
        ${botonesOkPaso(focoOP,ultOP)}</div><p class="tl-mm-ayuda">🤫 ${LRM("¡Sin hablar!","No talking!","Без слов!")}</p>
        <div class="tl-mm-reloj${restante<=10000?" tl-urgente":""}" style="--p:${restante/(tiempo*1000)*100}%"><span id="tlMmReloj">${Math.ceil(restante/1000)}</span></div>${giro("Giro_suspenso")}${tabla()}</div>`;
        raiz.querySelectorAll("[data-op]").forEach(b=>b.addEventListener("click",()=>marcar(b.dataset.op==="ok")));return;}
      if(fase==="resumen"){const ok=hechas.filter(h=>h.ok).length;raiz.innerHTML=`<div class="tl-mm tl-mm-fondo"><div class="tl-mm-res">
        <img src="assets/mimica/aplausos.webp" alt=""><h1>¡Tiempo! ${esc(nombreDe(orden[turno]))} adivinó ${ok}</h1>
        <div class="tl-mm-lista">${hechas.map(h=>`<span class="${h.ok?"tl-ok":"tl-paso"}">${h.ok?"✔":"⏭"} ${esc(h.t)}</span>`).join("")||"<span>Ninguna frase</span>"}</div>
        <p>${turno+1<orden.length?`Ahora adivina <b>${esc(nombreDe(orden[turno+1]))}</b> · 🎮 «Siguiente» en el celular`:"🎮 «Ver ganador» en el celular"}</p></div>${giro("Giro_festejando")}${tabla()}</div>`;return;}
      const rank=[...orden].sort((a,b)=>marcador[b]-marcador[a]),top=marcador[rank[0]]||0,ganan=rank.filter(p=>marcador[p]===top);
      raiz.innerHTML=`<div class="tl-mm tl-mm-telon"><div class="tl-mm-oscuro"></div><div class="tl-mm-final"><img src="assets/mimica/trofeo.webp" alt="">
        <h1>${ganan.length>1?"¡Empate! "+ganan.map(nombreDe).map(esc).join(" y "):"¡Ganó "+esc(nombreDe(ganan[0]))+"!"}</h1><p>${top} frase${top===1?"":"s"} en ${tiempo} segundos</p>
        <div class="tl-mm-podio">${rank.map((p,i)=>`<div><span>${["🥇","🥈","🥉"][i]||i+1+"."} ${esc(nombreDe(p))}</span><b>${marcador[p]}</b></div>`).join("")}</div></div>${giro("Giro_festejando")}</div>`;
    }
    function tecla(d){
      if(fase==="config"){if(d==="select"){let k=1;while(T.jug.length+extras.length<2&&extras.length<8){const n=LRM("Equipo ","Team ","Команда ")+(k++);if(!extras.includes(n))extras.push(n);}empezar();}return true;}
      if(fase==="jugando"){if(d==="left"||d==="right"){focoOP=d==="left"?0:1;actualizar();}else if(d==="select")marcar(focoOP===0);return true;}
      if(fase==="resumen"){if(d==="select")siguiente();return true;}
      if(fase==="fin"){if(d==="select"){fase="config";actualizar();}return true;}
      return true;}
    function cel(){return{pantalla:"mimica",fase,nivel,tiempo,niveles:NIV.map(n=>[n[0],n[1]]),tiempos:TIEMPOS,adivina:orden[turno]||null,nombreAdivina:orden[turno]?nombreDe(orden[turno]):"",
      i:idx,ok:hechas.filter(h=>h.ok).length,pasos:hechas.filter(h=>!h.ok).length,ultimo:turno+1>=orden.length,jugadores:T.jug.length+extras.length,nombres:T.jug.map(j=>j.n),extras:extras.slice(),unCel:T.jug.length<2};}
    return{accion,tic,pintar,cel,tecla,fin(){muerto=true;}};
  }

  function juegoHuevoTV(T,actualizar){
    let frame=null,phase="loading",dead=false,last=0,owner=null,seqs={};
    const send=(a,extra={})=>{if(frame?.contentWindow)frame.contentWindow.postMessage({t:"gya-egg-tv",a,...extra},location.origin)};
    function message(ev){if(dead||!frame||ev.source!==frame.contentWindow||ev.origin!==location.origin||ev.data?.t!=="gya-egg-tv")return;const m=ev.data;if(m.a==="exit"){T.volverMenu();return}if(m.a==="state"&&["menu","intro","play","shop","map"].includes(m.phase)&&phase!==m.phase){phase=m.phase;actualizar()}}
    window.addEventListener("message",message);
    function pintar(root){if(frame&&root.contains(frame))return;owner=T.mando;const name=nombreDe(T,owner);root.innerHTML='<iframe title="Agarrame un huevo en TV" allow="autoplay" style="position:absolute;inset:0;width:100%;height:100%;border:0;background:#152b1c"></iframe>';frame=root.querySelector("iframe");frame.src="agarrame-un-huevo.html?eggTV=1&v=1528&perfil="+encodeURIComponent(name)}
    function accion(m){if(dead||m.pid!==T.mando)return;const s=Number(m.s)||0;if(s&&s<=(seqs[m.pid]||0))return;if(s)seqs[m.pid]=s;if(m.a==="egg_hold"){last=Date.now();send("hold",{keys:Array.isArray(m.keys)?m.keys.slice(0,8):[]})}else if(m.a==="egg_cmd"){send("cmd",{cmd:String(m.cmd||"")})}}
    function tic(){if(last&&Date.now()-last>650){last=0;send("hold",{keys:[]})}}
    function cel(){return{pantalla:"huevo",phase}}
    function fin(){dead=true;send("stop");try{frame?.contentWindow?.dispatchEvent(new Event("pagehide"))}catch(e){}window.removeEventListener("message",message)}
    return{pintar,accion,tic,cel,fin};
  }
  function crearHuevoCel(root,send){
    let held=new Map(),timer=null,mode="",active=false,cleanup=[];
    const hold=()=>send("egg_hold",{keys:[...new Set(held.values())]});
    function stop(){held.clear();if(timer){clearInterval(timer);timer=null}if(active)hold();active=false;cleanup.forEach(f=>f());cleanup=[]}
    function paint(c,cab,mando,tomar){const key=c.phase+":"+mando;if(key===mode)return;stop();mode=key;
      if(!mando){root.innerHTML=cab+'<div class="tl-cel-caja"><h2>🐔 Agarrame un huevo</h2><p>Mirá la televisión.</p><button class="tl-boton" data-tomar>Tomar el control</button></div>';root.querySelector("[data-tomar]").onclick=tomar;return}
      active=true;const button=(k,label)=>'<button type="button" class="tl-boton" data-hold="'+k+'" style="touch-action:none;min-height:56px;margin:0">'+label+'</button>';
      const cmd=(k,label)=>'<button type="button" class="tl-boton" data-egg="'+k+'" style="margin:0;min-height:42px">'+label+'</button>';
      const pad=(a,b,c,d)=>'<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px"><span></span>'+a+'<span></span>'+b+'<span></span>'+c+'<span></span>'+d+'<span></span></div>';
      let body=c.phase==="play"?'<p style="margin:4px">Caminá y mirá la tele</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div>🚶 Caminar'+pad(button("KeyW","↑"),button("KeyA","←"),button("KeyD","→"),button("KeyS","↓"))+'</div><div>👀 Mirar'+pad(button("lookU","↑"),button("lookL","←"),button("lookR","→"),button("lookD","↓"))+'</div></div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-top:10px">'+cmd("ok","🥚 Agarrar / usar")+cmd("deposit","📦 Depositar")+cmd("throw","Tirar huevo")+cmd("map","🗺 Mapa")+cmd("zoomIn","＋ Acercar")+cmd("zoomOut","− Alejar")+cmd("tool","Más herramientas")+cmd("back","⏸ Pausa")+'</div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:3px;margin:8px 0">'+[1,2,3,4,5].map(n=>cmd("tool"+n,String(n))).join("")+'</div>':c.phase==="loading"?'<p>Abriendo la granja en la tele…</p>':'<p>Seleccioná las opciones que aparecen en la televisión.</p><div style="display:grid;gap:7px">'+(c.phase==="menu"?cmd("start","Continuar / empezar")+cmd("new","Nueva partida"):"")+cmd("prev","↑ Anterior")+cmd("next","↓ Siguiente")+cmd("ok","✓ Aceptar")+cmd("back","↩ Atrás")+'</div>';
      root.innerHTML=cab+'<div class="tl-cel-caja" style="padding:10px"><h2 style="margin:4px">🐔 Agarrame un huevo</h2>'+body+'<button class="tl-boton tl-chico" data-egg="exit">⟵ Menú de juegos</button></div>';
      root.querySelectorAll("[data-egg]").forEach(b=>b.onclick=()=>{if(b.dataset.egg==="exit")send("menu");else send("egg_cmd",{cmd:b.dataset.egg})});
      root.querySelectorAll("[data-hold]").forEach(b=>{b.onpointerdown=ev=>{ev.preventDefault();try{b.setPointerCapture(ev.pointerId)}catch(e){}held.set(ev.pointerId,b.dataset.hold);hold();if(!timer)timer=setInterval(hold,180)};const release=ev=>{if(!held.delete(ev.pointerId))return;hold();if(!held.size){clearInterval(timer);timer=null}};b.onpointerup=b.onpointercancel=b.onlostpointercapture=release});
      const clear=()=>{held.clear();clearInterval(timer);timer=null;hold()};window.addEventListener("blur",clear);document.addEventListener("visibilitychange",clear);cleanup.push(()=>window.removeEventListener("blur",clear),()=>document.removeEventListener("visibilitychange",clear));
    }
    return{pintar:paint,parar:stop};
  }

  /* ---------- Puzzle: el motor original dibuja en la tele; teléfonos = controles ---------- */
  function juegoPuzzle(T,actualizar){
    const nombres={dibujo:"Dibujos",aventura:"Aventuras",heroe:"Héroes",ciudad:"Ciudades",gigante:"Gigantes"};
    const cantidades=[12,25,49,70,100,150,300,500,1000];
    let fase="config",catalogo={},cat="dibujo",indice=0,n=25,rot=true,guardado=false,listo=false,iframe=null,muerto=false,errorTexto="";
    let estado={n:0,pct:0,tiempo:0,ganado:false},dueno=null,duenoEn=0,ultimo={x:.5,y:.5};
    const secuencias={};
    const lista=()=>Array.isArray(catalogo[cat])?catalogo[cat]:[];
    const imagen=()=>lista()[indice]||"";
    const mini=()=>cat==="ciudad"?"assets/worlds/"+imagen()+".webp":"assets/puzzle/mini/"+imagen()+".webp";
    const nombreDueno=()=>dueno?(T.jug.find(j=>j.pid===dueno)||{}).n||"Alguien":"";
    const enviarFrame=(a,d={})=>{if(listo&&iframe?.contentWindow)iframe.contentWindow.postMessage({t:"gya-tv-puzzle",a,...d},location.origin);};
    function mensaje(e){if(muerto||!iframe||e.source!==iframe.contentWindow||e.origin!==location.origin||e.data?.t!=="gya-tv-puzzle")return;
      const m=e.data;
      if(m.a==="listo"){catalogo=m.catalogo||{};guardado=!!m.guardado;listo=true;indice=0;actualizar();return;}
      if(m.a==="estado"){estado={n:Number(m.n)||0,pct:Number(m.pct)||0,tiempo:Number(m.tiempo)||0,ganado:!!m.ganado};if(estado.ganado&&fase!=="fin"){fase="fin";dueno=null;guardado=false;
        const s=Math.round(estado.tiempo>1000?estado.tiempo/1000:estado.tiempo);podioTele({juego:"PUZZLE",titulo:"¡PUZZLE COMPLETO!",sub:"Lo armaron entre todos",equipo:true,filas:[{n:"Todo el grupo",pts:s>0?Math.floor(s/60)+":"+String(s%60).padStart(2,"0"):"🧩"}]});}actualizar();return;}
      if(m.a==="error"){fase="config";errorTexto=String(m.texto||"No se pudo abrir el puzzle");actualizar();}
    }
    window.addEventListener("message",mensaje);
    function elegirCategoria(v){if(!Object.hasOwn(nombres,v)||!Array.isArray(catalogo[v]))return;cat=v;indice=0;
      if(cat==="gigante"&&n<500)n=500;else if(cat==="aventura"&&n<49)n=49;else if(cat!=="gigante"&&n>=500)n=cat==="aventura"?49:25;actualizar();}
    function elegirImagen(d){const a=lista();if(!a.length)return;indice=(indice+d+a.length)%a.length;actualizar();}
    function elegirPiezas(v){if(!cantidades.includes(v))return;if(cat==="gigante"&&v<500)return;if(cat==="aventura"&&v<49)return;if(cat!=="gigante"&&v>=500)return;n=v;actualizar();}
    function empezar(continuar){if(!listo)return;if(!continuar&&!imagen())return;
      dueno=null;fase="cargando";errorTexto="";estado={n:0,pct:0,tiempo:0,ganado:false};actualizar();
      enviarFrame(continuar?"continuar":"iniciar",continuar?{}:{cat,slug:imagen(),n,rot});
      /* El motor envía estado cuando terminó de crear las piezas. */
    }
    function accion(m){if(muerto)return;const s=Number(m.s)||0;if(s&&s<=(secuencias[m.pid]||0))return;if(s)secuencias[m.pid]=s;
      if(m.a==="pz_categoria"&&m.pid===T.mando&&fase==="config"){elegirCategoria(String(m.cat||""));return;}
      if(m.a==="pz_imagen_elegir"&&m.pid===T.mando&&fase==="config"){elegirImagen(Number(m.delta)||0);return;}
      if(m.a==="pz_piezas"&&m.pid===T.mando&&fase==="config"){elegirPiezas(Number(m.n));return;}
      if(m.a==="pz_rotacion"&&m.pid===T.mando&&fase==="config"){rot=!!m.rot;actualizar();return;}
      if(m.a==="pz_inicio"&&m.pid===T.mando&&fase==="config"){empezar(false);return;}
      if(m.a==="pz_continuar"&&m.pid===T.mando&&fase==="config"&&guardado){empezar(true);return;}
      if(m.a==="pz_config"&&m.pid===T.mando&&(fase==="juego"||fase==="fin")){if(dueno)enviarFrame("soltar",ultimo);if(fase==="juego"){enviarFrame("pausar");guardado=true;}dueno=null;fase="config";actualizar();return;}
      if(fase!=="juego")return;
      const x=Number(m.x),y=Number(m.y);if(!Number.isFinite(x)||!Number.isFinite(y))return;
      const p={x:Math.max(0,Math.min(1,x)),y:Math.max(0,Math.min(1,y))};
      if(m.a==="pz_bajar"){if(dueno)return;dueno=m.pid;duenoEn=Date.now();ultimo=p;enviarFrame("bajar",p);actualizar();return;}
      if(m.a==="pz_mover"){if(dueno!==m.pid)return;duenoEn=Date.now();ultimo=p;enviarFrame("mover",p);return;}
      if(m.a==="pz_soltar"){if(dueno!==m.pid)return;ultimo=p;enviarFrame("mover",p);enviarFrame("soltar",p);dueno=null;actualizar();return;}
      if(dueno&&dueno!==m.pid)return;
      const operaciones={pz_girar:"girar",pz_acercar:"acercar",pz_alejar:"alejar",pz_encuadrar:"encuadrar",pz_guia:"guia",pz_imagen:"imagen"};
      if(operaciones[m.a]){ultimo=p;enviarFrame(operaciones[m.a],p);}
    }
    function tic(){if(dueno&&Date.now()-duenoEn>5000){enviarFrame("soltar",ultimo);dueno=null;actualizar();}}
    function pintar(raiz){
      if(!iframe||!raiz.contains(iframe)){
        raiz.innerHTML=`<div class="tl-puzzle"><iframe id="tlPzFrame" src="puzzle.html?tvpuzzle=1&amp;v=58" title="Tablero del Puzzle"></iframe>
          <div id="tlPzConfig" class="tl-pz-config"></div><div id="tlPzHud" class="tl-pz-hud" hidden></div></div>`;
        iframe=raiz.querySelector("#tlPzFrame");
      }
      const config=raiz.querySelector("#tlPzConfig"),hud=raiz.querySelector("#tlPzHud");
      config.hidden=fase!=="config";hud.hidden=fase==="config";
      if(fase==="config"){
        const a=lista();config.innerHTML=`<h1>🧩 Puzzle en la tele</h1><p>Elegí el dibujo con el celular que tiene el control. Después todos pueden mover piezas.</p>
          <div class="tl-pz-categorias">${Object.entries(nombres).map(([k,v])=>`<button type="button" data-pz-cat="${k}" class="${cat===k?"tl-pz-activo":""}">${v}</button>`).join("")}</div>
          <div class="tl-pz-seleccion"><button type="button" id="tlPzAnt">‹</button>${imagen()?`<img src="${mini()}" alt="Puzzle seleccionado">`:"<div class='tl-pz-espera'>Cargando catálogo…</div>"}<button type="button" id="tlPzSig">›</button></div>
          <p>${imagen()?esc(imagen().replace(/-/g," ")):"Esperá un momento"} · ${n} piezas ${rot?"· con giro":"· sin giro"}</p>
          <button type="button" class="tl-pz-empezar" id="tlPzStart" ${!listo?"disabled":""}>▶ Empezar puzzle</button>
          ${guardado?'<button type="button" class="tl-pz-continuar" id="tlPzResume">↪ Continuar el puzzle guardado</button>':""}
          <small id="tlPzError">${esc(errorTexto||(!listo?"Cargando el Puzzle…":""))}</small>`;
        config.querySelectorAll("[data-pz-cat]").forEach(b=>b.onclick=()=>elegirCategoria(b.dataset.pzCat));
        config.querySelector("#tlPzAnt").onclick=()=>elegirImagen(-1);config.querySelector("#tlPzSig").onclick=()=>elegirImagen(1);
        config.querySelector("#tlPzStart").onclick=()=>empezar(false);config.querySelector("#tlPzResume")?.addEventListener("click",()=>empezar(true));
      }else{
        if(fase==="cargando"&&estado.n>0)fase="juego";
        hud.innerHTML= fase==="cargando"?"🧩 Armando piezas…":fase==="fin"?"🏆 ¡Puzzle completo!":`🧩 ${estado.pct}% armado${dueno?" · "+esc(nombreDueno())+" mueve una pieza":" · Todos pueden jugar"}`;
      }
    }
    function cel(){return{pantalla:"puzzle",fase,cat,lista:lista(),indice,n,rot,guardado,listo,estado,dueno,nombreDueno:nombreDueno(),jug:T.jug.map(j=>({pid:j.pid,n:j.n}))};}
    function fin(){if(dueno)enviarFrame("soltar",ultimo);if(fase==="juego")enviarFrame("pausar");try{iframe?.contentWindow?.dispatchEvent(new Event("pagehide"));}catch(e){}muerto=true;window.removeEventListener("message",mensaje);}
    return{accion,tic,pintar,cel,fin};
  }

  /* ---------- Rosco: juega uno, los demás miran ---------- */
  /* Show de Giro (giro-rosco-piloto.js, el mismo del Rosco del celular): se carga al elegir el Rosco. */
  function cargarGiro(cb){
    if(window.GiroRoscoPiloto){cb(true);return;}
    if(!document.querySelector('link[data-giro-rosco]')){const l=document.createElement("link");l.rel="stylesheet";l.href="giro-rosco-piloto.css?v=23";l.dataset.giroRosco="1";document.head.appendChild(l);}
    let sc=document.querySelector('script[data-giro-rosco]');
    if(!sc){sc=document.createElement("script");sc.src="giro-rosco-piloto.js?v=47";sc.async=true;sc.dataset.giroRosco="1";document.head.appendChild(sc);}
    let listo=false;const fin=ok=>{if(listo)return;listo=true;cb(ok&&!!window.GiroRoscoPiloto);};
    sc.addEventListener("load",()=>fin(true),{once:true});sc.addEventListener("error",()=>fin(false),{once:true});setTimeout(()=>fin(!!window.GiroRoscoPiloto),8000);
  }
  let giroAperturaVista=false;
  /* Presentación de cada juego en la tele (apertura del programa + Giro en su atril).
     El audio va en voz/tele/giro-intro-<id>.mp3; mientras no esté grabado, Giro lo dice con la voz de la tele. */
  const GIRO_INTROS={
    silabario:{titulo:"¡Silabario Rioplatense!",descripcion:"Lean la pista y armen la palabra con las sílabas desde el celular.",
      locucion:"¡Bienvenidos al Silabario Rioplatense! En la tele sale una pista y unas sílabas mezcladas. Cada uno arma la palabra desde su celular. ¡El más rápido se lleva más puntos!"},
    frases:{titulo:"¡Frases en Giro!",descripcion:"Ordenen las palabras de la frase antes que los demás.",
      locucion:"¡Bienvenidos a Frases en Giro! Las palabras de la frase están todas mezcladas y hay alguna de más. Ordénenla desde el celular. ¡El primero que la arma gana más puntos!"},
    ahorcado:{titulo:"¡Bienvenidos al Ahorcado!",descripcion:"Adivinen la palabra letra por letra antes de que se complete el muñeco.",
      locucion:"¡Bienvenidos al Ahorcado Rioplatense! Elijan las letras desde el celular y descubran la palabra antes de que se complete el muñeco. ¡Cuidado con las letras que no están!"},
    cien:{titulo:"¡100 Rioplatenses Dicen!",descripcion:"Encuentren las respuestas más populares de la encuesta.",
      locucion:"¡Bienvenidos a 100 Rioplatenses Dicen! Preguntamos a cien rioplatenses y ustedes tienen que encontrar las respuestas más populares. Tres errores y se termina la ronda. ¡Vamos!"},
    ruleta:{titulo:"¡La Ruleta!",descripcion:"Giren la ruleta y adivinen el panel.",
      locucion:"¡Bienvenidos a La Ruleta! Giren, compren vocales y adivinen el panel antes que los demás. ¡Que la suerte esté de su lado!"},
    tutti:{titulo:"¡Tutti Frutti!",descripcion:"Sale una letra y todos completan las categorías.",
      locucion:"¡Bienvenidos al Tutti Frutti! Sale una letra y cada uno completa las categorías desde su celular. El primero que termina grita ¡basta! ¿Están listos?"},
    palabra:{titulo:"¡Palabra Secreta!",descripcion:"Descubran la palabra de 5 letras entre todos. Verde: en su lugar; amarillo: está pero en otro lado.",
      locucion:"¡Bienvenidos a Palabra Secreta! Hay una palabra escondida de cinco letras. Escribila o decila desde tu celular. Verde es que la letra está en su lugar, amarillo que está pero en otro lado. ¡El que la descubre, suma!"},
    memoria:{titulo:"¡Memoria del Guardián!",descripcion:"Memoricen las cartas: el guardián pide un objeto y su animal tiene que ir a buscarlo.",
      locucion:"¡Bienvenidos a Memoria del Guardián! Miren bien las cartas antes de que se tapen. El guardián levanta un cartel con un objeto: toquen en el celular la carta que lo esconde y su animal va caminando a buscarla. ¡El equipo que encuentra todo primero gana la ronda!"},
    rueda:{titulo:"¡Rueda de Letras!",descripcion:"Armen palabras con las letras de la rueda y completen el crucigrama.",
      locucion:"¡Bienvenidos a Rueda de Letras! Con las letras de la rueda armen palabras desde el celular. Cada palabra que encuentran se destapa en el crucigrama. ¡A ver quién encuentra más!"},
    sopa:{titulo:"¡Sopa Fugaz!",descripcion:"Encuentren las palabras en la sopa antes que los demás. ¡Ojo que las letras se mudan!",
      locucion:"¡Bienvenidos a Sopa Fugaz! En la tele hay una sopa de letras. Desde el celular deslizan el dedo sobre cada palabra. Cada tanto las letras se mudan de lugar. ¡El que encuentra más, gana!"},
    puzzle:{titulo:"¡El Puzzle!",descripcion:"Armen el mismo rompecabezas entre todos.",
      locucion:"¡Bienvenidos al Puzzle! Uno arma el puzzle en su celular y todo lo que hace se ve acá en la tele. ¡Los demás, a ayudar con los ojos!"},
    duelo:{titulo:"¡Duelo de Conocimiento!",descripcion:"Respondan hablando al celular. El reloj corre.",
      locucion:"¡Bienvenidos al Duelo de Conocimiento! Banderas, cuentas, famosos y mucho más. Respondan hablando al celular antes de que se termine el reloj. ¡Que gane el que más sabe!"},
    quien:{titulo:"¡¿Quién soy?!",descripcion:"Uno de espaldas a la tele; los demás le dan pistas.",
      locucion:"¡Bienvenidos a Quién soy! Uno se pone de espaldas a la tele y los demás le dan pistas sin decir la palabra. ¡A adivinar antes de que se termine el tiempo!"},
    numero:{titulo:"¡¿Qué número soy?!",descripcion:"De espaldas a la tele: escuchá la pregunta y respondé el número.",
      locucion:"¡Bienvenidos a Qué número soy! El que juega se pone de espaldas a la tele. La tele lee una pregunta y vos respondés el número hablando al celular. Tenés treinta segundos. ¿Están listos?"},
    mimica:{titulo:"¡Mímica!",descripcion:"Uno de espaldas adivina; los demás actúan sin hablar. Gana el que adivina más.",
      locucion:"¡Bienvenidos a Mímica! Uno se pone de espaldas a la tele y los demás actúan la frase sin hablar. Gana el que adivine más frases en su tiempo. ¡Silencio y a actuar!"}
  };
  /* La tele precarga el show de Giro mientras está en el menú: así el Rosco no
     arranca con la pantalla en negro esperando las imágenes. */
  const GIRO_B="presentacion-y-locucion-extensiones/Giro/";
  const GIRO_IMGS=["estudios/Giro_estudio_principal_16x9.webp","efectos/Giro_efecto_haces_de_luz_transparente.webp","efectos/Giro_efecto_destellos_transparente.png",
    "escenas/Giro_presentacion_plano_general_16x9.webp","estudios/Giro_estudio_rosco_un_atril_16x9.webp","estudios/Giro_estudio_rosco_juego_fondo.webp",
    "participantes/participante_hombre.webp","participantes/participante_mujer.webp","elementos/Giro_atril_oficial_chico.webp",
    "Giro_festejando.webp","Giro_festejando_cuerpo.webp","Giro_confundido.webp","Giro_suspenso.webp","Giro_sorprendido.webp","Giro_tarjetas.png",
    "escenas/Giro_cierre_victoria_16x9.webp","escenas/Giro_cierre_derrota_revancha_16x9.webp"].map(x=>GIRO_B+x).concat(["assets/logo.webp"]);
  const giroCargadas=[];
  function precargarGiro(){
    if(giroCargadas.length)return;
    GIRO_IMGS.forEach(src=>{const i=new Image();i.decoding="async";i.src=src;giroCargadas.push(i);});
    try{const v=document.createElement("video");v.preload="auto";v.muted=true;v.src=GIRO_B+"video/giro-apertura-tele."+(v.canPlayType('video/mp4; codecs="avc1.64001F"')?"mp4":"webm")+"?v=5";giroCargadas.push(v);}catch(e){}
    ["voz/giro-participantes-musica.mp3","voz/giro-rosco-inicio.mp3"].forEach(a=>{try{const au=new Audio();au.preload="auto";au.src=GIRO_B+a;giroCargadas.push(au);}catch(e){}});
    cargarGiro(()=>{});
  }
  /* Antes de mostrar la apertura, esperar (máximo 6 s) a que estén las imágenes. */
  function giroListo(){
    precargarGiro();
    const imgs=giroCargadas.filter(x=>x instanceof HTMLImageElement);
    return Promise.race([Promise.all(imgs.map(i=>i.complete?Promise.resolve():new Promise(ok=>{i.addEventListener("load",ok,{once:true});i.addEventListener("error",ok,{once:true});}))),new Promise(ok=>setTimeout(ok,6000))]);
  }
  /* Niveles en la tele (06/12/2026, Gonzalo): jugando SOLO se sigue el nivel del celular de ese jugador y lo que gane
     sube su nivel del celular; jugando de a VARIOS es otra cosa: todo mezclado, cualquier palabra/tablero de cualquier
     nivel, y no cambia el nivel de nadie. */
  /* 20/12/2026: si el único que juega es el celular que hace de tele («cel cel»), cuenta como jugador (antes quedaba «0 jugadores»). */
  const humanosTele=T=>{const h=T.jug.filter(j=>!j.espejo);return h.length?h:T.jug.slice();};
  /* 24/12/2026 (Gonzalo: «Continuá tus partidas… que ya siga lo del cel»): la tele queda vinculada al celular de su dueño
     (gya_tele_cuenta = {n, niv}). Sin celulares conectados, la tele juega con esos niveles; lo que gane solo en la tele
     se le pasa al celular la próxima vez que se una. */
  const CUENTA_TV="gya_tele_cuenta";
  const cuentaTV=()=>{try{const c=JSON.parse(localStorage.getItem(CUENTA_TV)||"null");return c&&c.n?{n:String(c.n),niv:c.niv&&typeof c.niv==="object"?c.niv:{}}:null;}catch(e){return null;}};
  const guardarCuentaTV=c=>{try{if(c)localStorage.setItem(CUENTA_TV,JSON.stringify({n:c.n,niv:c.niv||{},t:Date.now()}));else localStorage.removeItem(CUENTA_TV);}catch(e){}};
  const nivelSoloTele=(T,juego)=>{const h=humanosTele(T);if(!h.length){const c=cuentaTV();if(!c)return null;const v=Number(c.niv[juego]);return v>=1?Math.floor(v):1;}
    if(h.length!==1)return null;const v=Number((h[0].niv||{})[juego]);return v>=1?Math.floor(v):1;};
  const subirNivelCel=(T,juego,n,pid)=>{const h=pid?T.jug.filter(j=>j.pid===pid):humanosTele(T);const c=cuentaTV();
    if(c&&(!humanosTele(T).length||(h.length===1&&h[0].n===c.n))){c.niv[juego]=Math.max(Number(c.niv[juego])||1,n);guardarCuentaTV(c);}
    if(h.length!==1)return;h[0].niv=h[0].niv||{};h[0].niv[juego]=Math.max(Number(h[0].niv[juego])||1,n);
    for(let k=0;k<3;k++)setTimeout(()=>{try{if(red)red.mandar({t:"nivel",para:h[0].pid,juego,n});}catch(e){}},k*400);};
  function juegoRosco(T,actualizar){
    /* Niveles como el Rosco del celular (29/11/2026, Vale): nivel 1 = 12 letras, 2 = 16, 3 = 20, 4 = 24 y desde ahí
       24 con menos tiempo (6 s por letra × margen 1,6 / 1,4 / 1,2 / 1, después baja 5 % por nivel hasta 0,75).
       Se sube de nivel acertando el 70 % (en el de varios, alcanza con que lo logre uno). Nivel guardado en la tele. */
    const RNIV={1:{letras:12,margen:1.6},2:{letras:16,margen:1.4},3:{letras:20,margen:1.2},4:{letras:24,margen:1}};
    /* 06/12/2026: solo = nivel del celular del jugador; de a varios = rosco completo con todo el abecedario
       (todas las letras que tienen definiciones, K incluida) y definiciones de todos los niveles mezcladas. */
    /* En el Rosco «solo» es el modo «Solo yo» (aunque haya otros mirando): se usa el nivel del celular del que juega. */
    const VARIOS=!!(T.roscoModo&&T.roscoModo.dos),jm=T.jug.find(j=>j.pid===T.mando)||{};
    let rnivel=VARIOS?1:Math.max(1,Math.floor(Number((jm.niv||{}).rosco)||1));
    const rcfg=VARIOS?{letras:99,margen:1}:(RNIV[rnivel]||{letras:24,margen:Math.max(.75,1-(rnivel-4)*.05)});
    const roscoEn=window.GYA_IDIOMA==="en"&&typeof ROSCO_EN_DATOS!=="undefined";
    const LETRAS=roscoEn?"ABCDEFGHIJKLMNOPQRSTUVWXYZ":VARIOS?"ABCDEFGHIJKLMNOPQRSTUVYZ":"ABCDEFGHIJLMNOPQRSTUVYZ";
    const CANT=Math.min(rcfg.letras,LETRAS.length),SEGUNDOS=Math.round(CANT*6*rcfg.margen);
    let nivelSubido=false;
    const subirNivel=lista=>{if(nivelSubido||VARIOS)return;nivelSubido=true;if(lista.some(e=>e.filter(s=>s==="ok").length>=Math.ceil(e.length*.7)))subirNivelCel(T,"rosco",rnivel+1,T.mando);};
    const norm=s=>sinTilde(s).replace(/\s+/g,"");
    /* Singular o plural cuenta igual (31/10/2026, Gonzalo: "uñas" por UÑA, "departamentos" por DEPARTAMENTO):
       +S, +ES y Z→CES (lápiz/lápices), en las dos direcciones. */
    const mismoNumero=(a,b)=>{if(a===b)return true;const[c,l]=a.length<b.length?[a,b]:[b,a];if(c.length<3)return false;
      return l===c+"S"||l===c+"ES"||(c.endsWith("Z")&&l===c.slice(0,-1)+"CES");};
    function vale(d,valor){
      const ops=[d.palabra,...(d.alternativas||[])].map(norm);if(ops.some(o=>mismoNumero(o,valor)))return true;
      const base=norm(d.palabra),resto=valor.startsWith(base)?valor.slice(base.length):"";
      return resto.length>0&&resto.length<=12&&/^(DEL?|DELA|DELOS|DELAS)[A-Z]{3,}$/.test(resto);
    }
    /* Voz: el reconocimiento a veces oye casi lo mismo ("uva" → "Cuba", 31/10/2026). Se acepta si suena casi igual:
       1 letra de diferencia (2 si la palabra es larga), comparando cómo suena (b/v, s/z/c, h muda, etc.). */
    const distancia=(a,b)=>{const m=a.length,n=b.length;let pr=Array.from({length:n+1},(_,j)=>j);
      for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(pr[j]+1,c[j-1]+1,pr[j-1]+(a[i-1]===b[j-1]?0:1));pr=c;}return pr[n];};
    const casiIgual=(a,b)=>{if(!a||!b)return false;const l=Math.max(a.length,b.length);if(Math.min(a.length,b.length)<3)return a===b;
    /* Palabras cortas: solo una letra de más al principio o al final ("uva"/"cuba"); así "pato" no vale por GATO. */
    if(l<=5){const[c,g]=a.length<b.length?[a,b]:[b,a];return a===b||(g.length===c.length+1&&(g.slice(1)===c||g.slice(0,-1)===c));}
    return distancia(a,b)<=(l>=8?2:1);};
    /* Sheísmo rioplatense: LL, Y, SH y CH se confunden al oído ("lluvia" → "chubia", 31/10/2026). */
    const sonido=s=>norm(s).replace(/[^A-Z]/g,"").replace(/CH|SH|LL/g,"Y").replace(/GU(?=[EI])/g,"#").replace(/QU(?=[EI])/g,"K")
      .replace(/G(?=[EI])/g,"J").replace(/C(?=[EI])/g,"S").replace(/C/g,"K").replace(/Z/g,"S").replace(/V/g,"B").replace(/H/g,"").replace(/#/g,"G");
    const suenaIgual=(d,t)=>{const s=sonido(t);return s.length>=3&&[d.palabra,...(d.alternativas||[])].some(x=>{const o=sonido(x);return o===s||casiIgual(o,s);});};
    /* Misma memoria que el Rosco del celular: primero las que nunca salieron. */
    /* Y por persona (31/10/2026): el celular le pasa a la tele las palabras que esa persona ya vio (su memoria del Rosco,
       que también va en su respaldo) y la tele le devuelve las de este rosco para que no le vuelvan a salir. */
    function armar(pid){
      const banco=roscoEn?ROSCO_EN_DATOS:typeof ROSCO_DATOS!=="undefined"?ROSCO_DATOS:[],vistas=Vistas.cargar("rosco");
      const jj=T.jug.find(x=>x.pid===pid)||{},suyas=jj.vr instanceof Set?jj.vr:(jj.vr=new Set());
      const letras=mezclar([...LETRAS].filter(l=>banco.some(d=>d.letra===l))).slice(0,CANT).sort();
      const items=letras.map(l=>{const b=banco.filter(d=>d.letra===l);let libres=b.filter(d=>!vistas.has(d.palabra)&&!suyas.has(d.palabra));
        if(!libres.length)libres=b.filter(d=>!suyas.has(d.palabra));
        if(!libres.length){b.forEach(d=>{vistas.delete(d.palabra);suyas.delete(d.palabra);});libres=b;}
        const pref=VARIOS?libres:libres.filter(d=>d.nivel<=2);const d=mezclar(pref.length?pref:libres)[0];vistas.add(d.palabra);suyas.add(d.palabra);return d;});
      try{if(!roscoEn&&typeof roscoConContiene==="function")roscoConContiene(items,new Set([...vistas,...suyas]),(viejo,nuevo)=>{vistas.delete(viejo.palabra);suyas.delete(viejo.palabra);vistas.add(nuevo.palabra);suyas.add(nuevo.palabra);});}catch(e){}
      Vistas.guardar("rosco",vistas);try{T.avisarVistas&&T.avisarVistas(pid,items.map(d=>d.palabra));}catch(e){}return items;
    }
    /* Rosco de a dos (31/10/2026): cada uno con su rosco, su reloj y su puntaje; juega uno por vez y el turno
       pasa al otro cuando erra, pasa, completa o se le acaba el tiempo (como el programa). Solo: un jugador. */
    const RIV=T.roscoModo&&T.roscoModo.dos?(T.roscoModo.rivales||[T.roscoModo.rival]).filter(r=>r!==T.mando&&T.jug.some(j=>j.pid===r)):[];
    const DOS=RIV.length>0;/* DOS = por turnos con otros (de a 2, 3 o 4) */
    const NOMBRE_N=["","","DOS","TRES","CUATRO","CINCO","SEIS"][1+RIV.length]||"VARIOS";
    const P=(DOS?[T.mando,...RIV]:[T.mando]).map(pid=>{const it=armar(pid);return{pid,items:it,est:it.map(()=>"pendiente"),resp:it.map(()=>""),actual:0,tiempo:SEGUNDOS*1000,fin:false,ang:0};});
    let turno=0,verFin=0;const J=()=>P[turno];const apeladas=new Set();
    /* Apelación con votación (31/10/2026): el que erró (o el que tiene el control) apela; el Rosco se pausa
       (reloj y micrófono) y vota otra persona de la sala. Si en 30 s nadie vota, no vale. Si se acepta durante
       la partida, la letra pasa a acierto y, si el error le había pasado el turno al rival, vuelve a jugar él.
       Si está solo en la sala (sin nadie que vote), se acepta. */
    let apel=null,pausa=false,revision=null;const APEL_MS=30000,REV_MS=12000;
    /* De a dos (31/10/2026): cada error abre un aviso en el celular del que erró: "Dijiste «…», era …
       ¿Apelás?". Mientras decide, el Rosco queda en pausa. "No" (o 12 s sin tocar) → sigue la partida;
       "Sí" → apelación con votación. Pasar no abre nada. */
    function seguirTrasRevision(){revision=null;if(!DOS&&ultimo&&ultimo.tipo==="mal")cambio=Date.now();if(fase!=="jugando"||apel)return;vozRonda++;const id=++vozBloqueoId;vozReanudar=setTimeout(()=>reanudarVoz(id),900);actualizar();}
    /* ⏸️ Pausa (31/10/2026): cualquiera de los que juegan (o el del control) frena reloj y micrófono; desde la
       pausa se puede apelar. ▶ Seguir (o la decisión de una apelación) lo vuelve a poner en marcha. */
    function pausar(){if(fase!=="jugando"||pausa||apel)return;callarPista();pausa=true;vozBloqueada=true;++vozBloqueoId;clearTimeout(vozRespaldo);clearTimeout(vozReanudar);SND.turno();actualizar();}
    function seguir(){if(!pausa)return;pausa=false;vozRonda++;const id=++vozBloqueoId;vozReanudar=setTimeout(()=>reanudarVoz(id),900);actualizar();}
    const apelable=(k,i)=>{const j=P[k];return!!j&&j.est[i]==="mal"&&!apeladas.has(k+"-"+i);};
    /* tipo "apelar": lo dijo bien y el micrófono entendió mal → acierto. tipo "ruido" (31/10/2026): el micrófono
       escuchó a otra persona → la letra vuelve a quedar pendiente y se le pregunta de nuevo (por eso, de a dos,
       la palabra correcta no se muestra hasta que se decide). */
    function pedirApelacion(k,i,tipo){
      tipo=tipo==="ruido"?"ruido":"apelar";
      if(apel||!apelable(k,i)||(fase!=="jugando"&&fase!=="fin")||(tipo==="ruido"&&fase!=="jugando"))return;
      apel={k,i,t:Date.now(),durante:fase==="jugando",tipo};pausa=false;
      if(apel.durante){callarPista();vozBloqueada=true;++vozBloqueoId;clearTimeout(vozRespaldo);clearTimeout(vozReanudar);}
      SND.turno();
      if(!T.jug.some(x=>x.pid!==P[k].pid)){resolverApelacion(true);return;}
      actualizar();
    }
    function resolverApelacion(si){
      const a=apel;if(!a)return;apel=null;const j=P[a.k];
      if(si&&a.tipo==="ruido"&&j.est[a.i]==="mal"&&fase==="jugando"){
        j.est[a.i]="pendiente";j.resp[a.i]="";j.ultErr=null;if(j.tiempo>0)j.fin=false;
        if(a.k!==turno&&!j.fin){guardarJ();turno=a.k;cargarJ();}
        if(a.k===turno){actual=a.i;j.actual=a.i;}
        SND.turno();aviso={txt:"🔁 Fue ruido: otra vez la "+j.items[a.i].letra+" para "+nombrePid(j.pid),t:Date.now()};}
      else if(si&&j.est[a.i]==="mal"){j.est[a.i]="ok";apeladas.add(a.k+"-"+a.i);SND.ok();
        if(a.durante&&DOS&&a.k!==turno&&!j.fin&&j.tiempo>0){guardarJ();turno=a.k;cargarJ();}
        aviso={txt:"✅ Apelación aceptada"+(a.durante&&DOS?" · sigue "+nombrePid(J().pid):""),t:Date.now()};
        if(fase==="fin"){verFin=a.k;if(DOS){const antes=resDos.ultimo,ahora=resDos()[0].n+"|"+empDos(resDos());resDos.ultimo=ahora;podioDos("⚖️ Apelación aceptada: "+nombrePid(j.pid)+" suma la "+j.items[a.i].letra+(antes&&antes!==ahora?" · ¡cambió el ganador!":""));}}}
      else{SND.mal();aviso={txt:a.tipo==="ruido"?"❌ No fue ruido · era "+j.items[a.i].palabra:"❌ Apelación rechazada",t:Date.now()};}
      if(a.durante&&fase==="jugando"){vozRonda++;const id=++vozBloqueoId;vozReanudar=setTimeout(()=>reanudarVoz(id),1500);}
      actualizar();
    }
    const cartelApel=()=>{if(!apel)return"";const j=P[apel.k],d=j.items[apel.i],resta=Math.max(0,Math.ceil((APEL_MS-(Date.now()-apel.t))/1000));
      if(apel.tipo==="ruido")return`<div class="tl-apel"><div class="tl-apel-caja"><small>⏸️ ROSCO EN PAUSA</small><h2>🔊 ¿Fue ruido?</h2>
        <p>En la <b>${esc(d.letra)}</b> de ${esc(nombrePid(j.pid))} el micrófono escuchó «${esc(j.resp[apel.i])}». ¿Fue otra persona hablando?</p>
        <p class="tl-apel-voto">📱 Los demás votan: si es Sí, se le vuelve a preguntar la ${esc(d.letra)}.</p><div class="tl-apel-t" id="tlApelT">${resta}</div></div></div>`;
      return`<div class="tl-apel"><div class="tl-apel-caja"><small>${apel.durante?"⏸️ ROSCO EN PAUSA":"⚖️ APELACIÓN"}</small><h2>⚖️ ¡${esc(nombrePid(j.pid))} apela!</h2>
        <p>En la <b>${esc(d.letra)}</b> dijo «${esc(j.resp[apel.i])}» y la palabra era <b>${esc(d.palabra)}</b>.</p>
        <p class="tl-apel-voto">📱 Los demás votan en el celular: ¿vale?</p><div class="tl-apel-t" id="tlApelT">${resta}</div></div></div>`;};
    let items=P[0].items,est=P[0].est,resp=P[0].resp,actual=0,tiempo=SEGUNDOS*1000;
    const guardarJ=()=>{const j=J();j.actual=actual;j.tiempo=tiempo;j.ang=angPrevio;};
    const cargarJ=()=>{const j=J();items=j.items;est=j.est;resp=j.resp;actual=j.actual;tiempo=j.tiempo;angPrevio=j.ang;};
    const nombrePid=pid=>{const j=T.jug.find(x=>x.pid===pid);return j?j.n:"Jugador";};
    let aviso=null;
    let fase="show",ultimo=null,cambio=0,angPrevio=0,muerto=false,etapaPrev="",etapaT=0;
    let vozBloqueada=true,vozRonda=0,vozBloqueoId=0,vozRespaldo=null,vozReanudar=null;
    const G=()=>window.GiroRoscoPiloto;
    const jugador=()=>T.jug.find(j=>j.pid===J().pid)||{};
    const aJugar=()=>{if(muerto||fase!=="show")return;fase="jugando";const id=++vozBloqueoId;
      actualizar();vozReanudar=setTimeout(()=>reanudarVoz(id),600);};
    /* Apertura con música → Giro presenta → participante en su atril → partida en el estudio. En la revancha, sin la apertura. */
    cargarGiro(ok=>{
      if(muerto)return;
      if(!ok||!G().habilitado()){aJugar();return;}
      giroListo().then(()=>arrancarShow());
    });
    /* De a 3 o 4 no hay escena de atriles: la tele presenta a todos con su avatar y su color. */
    let varios=null;
    function presentarVarios(){
      const el=document.createElement("div");el.className="tl-rd-presenta";
      el.innerHTML=`<img class="tl-or-fondo" src="presentacion-y-locucion-extensiones/Giro/estudios/Giro_estudio_principal_16x9.webp" alt="">
        <div class="tl-rd-pres-caja"><small>GIRÁ Y ADIVINÁ · EL ROSCO DE A ${NOMBRE_N}</small><h1>¡Hoy juegan ${P.length}!</h1>
          <div class="tl-rd-pres-lista">${P.map((j,k)=>`<div class="tl-rd-pres-j tl-rd-pc${k}"><img src="assets/avatars/${avDe(T,j.pid)||"avatar-01"}.webp" alt="" onerror="this.style.visibility='hidden'"><b>${esc(nombrePid(j.pid))}</b><span>${k+1}º en jugar</span></div>`).join("")}</div>
          <p>🎙 Giro: ¡${CANT} letras cada uno! Juegan por turnos: si errás o pasás, le toca al siguiente. ¿Quién gana?</p></div>`;
      document.body.appendChild(el);let mus=null;try{mus=new Audio("presentacion-y-locucion-extensiones/Giro/voz/giro-participantes-musica.mp3");mus.volume=.55;mus.play().catch(()=>{});}catch(e){}
      const fin=()=>{if(!varios)return;clearTimeout(varios.t);varios=null;try{mus&&mus.pause();}catch(e){}el.classList.add("tl-podio-sale");setTimeout(()=>el.remove(),450);aJugar();};
      varios={fin,t:setTimeout(fin,9000)};
    }
    function arrancarShow(){
      if(muerto)return;
      const presentar=()=>{if(muerto)return;
        if(DOS&&P.length>2){presentarVarios();return;}
        if(DOS){const a=T.jug.find(j=>j.pid===P[0].pid)||{},b=T.jug.find(j=>j.pid===P[1].pid)||{};
          if(!G().presentarDuelo(b.n||"Rival",aJugar,{nombre:a.n||"Jugador",personaje:a.pj||"",foto:fotoAtril(a.av||""),personajeRival:b.pj||"",fotoRival:fotoAtril(b.av||""),letras:CANT}))aJugar();return;}
        if(!G().presentarSolo(aJugar,{nombre:jugador().n||"Jugador",personaje:jugador().pj||"",foto:fotoAtril(jugador().av||"")}))aJugar();};
      if(giroAperturaVista){presentar();return;}
      giroAperturaVista=true;if(!G().mostrarInicio(presentar))aJugar();
    }
    const reaccionar=(tipo,fin)=>{try{const aro=document.querySelector("#teleTV .tl-aro");if(aro&&G())G().reaccion(tipo,aro,fin);else fin?.();}catch(e){fin?.();}};
    /* Como en el celular (01/11/2026, Gonzalo): antes de abrir el micrófono, la tele lee la pista en voz alta
       ("Empieza con la A. …"); el micrófono se prende recién cuando termina. Mientras lee, el reloj no corre. */
    let leyendo=false,leerT=null;
    let leeRosco=null;
    function callarPista(){leyendo=false;leeRosco=null;clearTimeout(leerT);try{if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}}
    function abrirMic(id){if(muerto||fase!=="jugando"||id!==vozBloqueoId)return;leyendo=false;leeRosco=null;clearTimeout(leerT);vozBloqueada=false;vozDesde=Date.now();actualizar();}
    function reanudarVoz(id){
      if(muerto||fase!=="jugando"||id!==vozBloqueoId)return;
      clearTimeout(vozRespaldo);clearTimeout(vozReanudar);vozRespaldo=vozReanudar=null;
      const d=items[actual];
      if(!d||!window.speechSynthesis||typeof SpeechSynthesisUtterance==="undefined"){abrirMic(id);return;}
      const texto=regla(d)+". "+d.definicion;
      /* 24/12/2026 (Gonzalo: «que haga lo mismo que Impostor Trivia»): igual que la Trivia, la pregunta va en el estado que recibe el celular
         (lee) y el celular la dice; en la tele no suena. El micrófono se abre cuando el celular avisa que terminó (o por tiempo). */
      {const h=T.jug.filter(j=>!j.espejo);if(h.length){const p=(J()&&h.find(j=>j.pid===J().pid))||h.find(j=>j.pid===T.mando)||h[0];
        leeRosco={k:Math.random().toString(36).slice(2,9),id,txt:texto.slice(0,400),lang:roscoEn?"en-US":"es-UY",para:p.pid};
        leyendo=true;actualizar();clearTimeout(leerT);leerT=setTimeout(()=>abrirMic(id),Math.min(15000,2500+texto.length*85));return;}}
      try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(texto);u.lang=roscoEn?"en-US":"es-UY";u.rate=.97;
        const vm=typeof obtenerVozMasculina==="function"?obtenerVozMasculina(u.lang):null;if(vm){u.voice=vm;u.pitch=.9;}else u.pitch=.8;
        u.onend=u.onerror=()=>{if(id===vozBloqueoId)setTimeout(()=>abrirMic(id),250);};
        leyendo=true;actualizar();speechSynthesis.speak(u);
        /* Si la tele no avisa que terminó de hablar, el micrófono se abre igual. */
        clearTimeout(leerT);leerT=setTimeout(()=>abrirMic(id),Math.min(15000,1800+texto.length*75));}
      catch(e){abrirMic(id);}
    }
    function pausarPorGiro(tipo){
      vozBloqueada=true;const id=++vozBloqueoId;clearTimeout(vozRespaldo);clearTimeout(vozReanudar);
      actualizar();
      const fin=()=>{if(muerto||id!==vozBloqueoId)return;clearTimeout(vozRespaldo);
        vozReanudar=setTimeout(()=>reanudarVoz(id),600);};
      /* Si el navegador no avisa que terminó el audio, la partida se recupera. */
      vozRespaldo=setTimeout(fin,4200);
      reaccionar(tipo,fin);
    }
    const pend=()=>est.map((s,i)=>s==="pendiente"?i:-1).filter(i=>i>=0);
    function avanzar(){const p=pend();if(!p.length){finJugador();return;}actual=p.find(i=>i>actual)??p[0];}
    /* De a dos: cambia de turno si al otro le queda rosco. */
    /* Turno al siguiente que todavía tenga rosco (de a 2, 3 o 4). */
    function cambiarTurno(){if(!DOS)return false;let sig=-1;for(let d=1;d<P.length;d++){const k=(turno+d)%P.length;if(!P[k].fin){sig=k;break;}}if(sig<0)return false;
      guardarJ();turno=sig;cargarJ();aviso={txt:"🔄 Le toca a "+nombrePid(J().pid),t:Date.now()};return true;}
    /* De a dos: cuando uno termina (completó o se le acabó el tiempo) queda en gris y "Rosco terminado"; el otro
       sigue solo hasta terminar (31/10/2026). */
    const avisoFin=quien=>{aviso={txt:"🏁 "+nombrePid(quien)+" terminó su rosco · sigue "+nombrePid(J().pid),t:Date.now()+1500};};
    /* ¡Rosco completado! (31/10/2026, Gonzalo: "le falta emoción"). Cuando alguien responde todas sus letras
       (de a 2, 3 o 4): el rosco brilla y gira, papelitos, aplausos y "¡FELICITACIONES!"; si no erró ninguna,
       "¡ROSCO PERFECTO!". Dura ~5 s (reloj y micrófono en pausa) y después sigue el siguiente o el final. */
    let festejo=null;const FEST_MS=5200;
    function festejar(q){const j=J(),ok=j.est.filter(x=>x==="ok").length,mal=j.est.filter(x=>x==="mal").length;
      festejo={pid:q,n:nombrePid(q),ok,mal,perfecto:mal===0,t:Date.now(),girado:false};
      vozBloqueada=true;++vozBloqueoId;clearTimeout(vozRespaldo);clearTimeout(vozReanudar);
      try{G()&&G().detenerReaccion&&G().detenerReaccion();}catch(e){}
      sfx("aplausos");setTimeout(()=>sfx("festejo"),350);
      try{const a=new Audio("presentacion-y-locucion-extensiones/Giro/voz/reacciones/giro-acierto-"+(1+Math.floor(Math.random()*4))+".mp3");setTimeout(()=>a.play().catch(()=>{}),900);}catch(e){}
      actualizar();
      setTimeout(()=>{if(muerto||!festejo)return;festejo=null;
        if(DOS&&cambiarTurno()){avisoFin(q);vozRonda++;const id=++vozBloqueoId;vozReanudar=setTimeout(()=>reanudarVoz(id),900);actualizar();return;}
        terminar();},FEST_MS);}
    function finJugador(){const q=J().pid;J().fin=true;if(DOS){festejar(q);return;}terminar();}
    /* Resultado de a dos (también después de apelar): más aciertos, menos errores, más tiempo sobrante. */
    const resDos=()=>P.map((j,k)=>({k,n:nombrePid(j.pid),av:avDe(T,j.pid),ok:j.est.filter(s=>s==="ok").length,mal:j.est.filter(s=>s==="mal").length,t:j.tiempo}))
      .sort((a,b)=>b.ok-a.ok||a.mal-b.mal||b.t-a.t);
    const empDos=r=>r.length>1&&r[0].ok===r[1].ok&&r[0].mal===r[1].mal&&r[0].t===r[1].t;
    /* Podio de a dos. Se vuelve a mostrar si una apelación del final cambia los puntos (como el Tutti Frutti). */
    function podioDos(sub){const res=resDos(),emp=empDos(res);
      podioTele({juego:"EL ROSCO DE A "+NOMBRE_N,titulo:emp?"¡EMPATE!":"¡GANÓ "+String(res[0].n).toUpperCase()+"!",sub:sub||"Más aciertos (y si empatan, menos errores)",
        filas:res.map(x=>({n:x.n,av:x.av,pts:x.ok+" ✓ · "+x.mal+" ✘"}))});}
    function terminar(){if(fase==="fin"||fase==="cierre")return;guardarJ();
      subirNivel(DOS?P.map(x=>x.est):[est]);
      if(DOS){fase="fin";resDos.ultimo=resDos()[0].n+"|"+empDos(resDos());podioDos();actualizar();return;}
      const ok=est.filter(s=>s==="ok").length,mal=est.filter(s=>s==="mal").length;
      try{const r=JSON.parse(localStorage.getItem("gya_tele_records")||"{}");if(ok>(r.rosco||0)){r.rosco=ok;localStorage.setItem("gya_tele_records",JSON.stringify(r));}}catch(e){}
      sfx(ok>=items.length/2?"aplausos":"abucheo");
      /* Cierre en el estudio (escena de ganador o de revancha con la voz de Giro); después, el resultado. */
      if(G()&&G().habilitado()&&G().mostrarFinal({aciertos:ok,errores:mal,total:items.length,puntos:ok*10,estudio:true},()=>{if(!muerto&&fase==="cierre"){fase="fin";actualizar();}})){fase="cierre";actualizar();return;}
      fase="fin";actualizar();}
    function accion(m){
      if(m.a==="vozfin"){if(leyendo&&leeRosco&&m.k===leeRosco.k){const id=vozBloqueoId;setTimeout(()=>abrirMic(id),350);}return;}
      if(m.a==="rs_seguir"){if(varios){varios.fin();return;}if(G()&&(fase==="show"||fase==="cierre"))G().avanzar();return;}
      if(fase==="show"||fase==="cierre")return;
      if(m.a==="rs_apelar"){const own=P.findIndex(j=>j.pid===m.pid),k=m.pid===T.mando&&m.k!=null?Number(m.k):own;pedirApelacion(k,Number(m.i));return;}
      if(m.a==="rs_voto"){if(apel&&m.pid!==P[apel.k].pid)resolverApelacion(!!m.si);return;}
      if(apel||festejo)return;
      if(m.a==="rs_rev"){if(revision&&(m.pid===P[revision.k].pid||m.pid===T.mando)){const r=revision;
        let modo=m.modo||(m.apelar?"apelar":"seguir");
        /* 20/12/2026 (Gonzalo, como en el Rosco del celular): «Lo dije bien» primero muestra la palabra correcta y
           pregunta «¿Es lo que dijiste?»; recién con «Sí, eso dije» vale. Si no, cuenta como error. */
        if(modo==="apelar"&&!r.conf){r.conf=true;r.t=Date.now();actualizar();return;}
        if(modo==="si")modo=r.conf?"apelar":"seguir";else if(r.conf&&modo!=="apelar")modo="seguir";
        if(modo==="apelar"||modo==="ruido"){revision=null;pedirApelacion(r.k,r.i,modo);if(!apel)seguirTrasRevision();}
        else{aviso={txt:"Era "+P[r.k].items[r.i].palabra,t:Date.now()};seguirTrasRevision();}}return;}
      if(revision)return;
      if(m.a==="rs_pausa"||m.a==="rs_reanudar"){if(P.some(j=>j.pid===m.pid)||m.pid===T.mando){if(m.a==="rs_pausa")pausar();else seguir();}return;}
      if(fase==="fin"){
        /* Final (31/10/2026): ver la planilla de cada uno (las apelaciones van arriba, con votación). */
        if(m.a==="rs_ver"){verFin=((Number(m.k)||0)%P.length+P.length)%P.length;actualizar();return;}
        if(m.a==="otra")T.otra();return;}
      if(vozBloqueada)return;
      if(["pasar","responder","dc_voz"].includes(m.a)&&m.pid!==J().pid)return;
      if(m.a==="pasar"){pasarLetra();return;}
      if(m.a==="responder"){const txt=limpio(m.txt,40);if(txt)responder(txt);return;}
      if(m.a==="dc_voz"){vozCelular(m.l,m.turno);return;}
    }
    function pasarLetra(){vozDesde=Date.now()+1200;vozBloqueada=true;vozRonda++;ultimo={i:actual,tipo:"paso",n:nombrePid(J().pid)};cambio=Date.now();SND.turno();avanzar();if(fase==="jugando"){cambiarTurno();pausarPorGiro("pasar");}else actualizar();}
    function responder(txt,porVoz){
      const d=items[actual],ok=vale(d,norm(txt))||!!porVoz;vozDesde=Date.now()+1200;vozBloqueada=true;vozRonda++;
      est[actual]=ok?"ok":"mal";resp[actual]=txt;if(!ok)J().ultErr=actual;ultimo={i:actual,tipo:ok?"ok":"mal",palabra:d.palabra,dijo:txt,n:nombrePid(J().pid)};cambio=Date.now();
      if(ok)SND.ok();else SND.mal();
      const kErr=turno,iErr=actual;
      avanzar();if(festejo)return;if(fase==="jugando"){if(!ok)cambiarTurno();pausarPorGiro(ok?"acierto":"error");
        /* También jugando solo (01/11/2026, Gonzalo: "por ruido no podía jugarlo bien"): al errar se pausa y se
           puede elegir Fue ruido / Lo dije bien / Seguir. Solo, la palabra correcta se muestra recién al seguir. */
        if(!ok&&fase==="jugando"){revision={k:kErr,i:iErr,t:Date.now()};++vozBloqueoId;clearTimeout(vozRespaldo);clearTimeout(vozReanudar);actualizar();}}else actualizar();
    }
    /* Los aciertos y Pasar entran al instante; una respuesta final equivocada
       cuenta como error. Mientras habla Giro el celular deja de escuchar. */
    let vozDesde=0;
    const INTRO=/^(?:(?:(?:la|mi)\s+)?(?:respuesta|palabra)\s+(?:es|ser[ií]a)|(?:yo\s+)?(?:creo|pienso)\s+que\s+es|(?:yo\s+)?digo|se\s+llama|(?:es|ser[ií]a))\s+/i;
    /* Respaldo por si el altavoz de la tele llega al celular con retraso. */
    const ecoGiro=new Set(["Correcto","Muy bien","Eso es","Excelente","Uy no era esa","Uh casi","No no no","Qué lástima","Pasamos","Seguimos con otra","Se termina el tiempo","Rápido rápido"]
      .map(t=>sinTilde(t).replace(/[^A-Z]/g,"")));
    function vozCelular(lista,turno){
      if(fase!=="jugando"||vozBloqueada||Date.now()<vozDesde||turno!==undefined&&turno!==vozRonda||!Array.isArray(lista))return;
      for(const res of lista.slice(0,5)){
        const alts=(Array.isArray(res&&res.alts)?res.alts:[]).slice(0,5).map(x=>limpio(String(x||"").replace(/[¿¡!?,.;:]+$/g,""),60)).filter(Boolean);if(!alts.length)continue;
        const oi=document.querySelector("#tlOi");if(oi)oi.textContent="🎙 Oí: «"+alts[0]+"»";
        if(alts.some(t=>(roscoEn?["PASS","SKIP","NEXT"]:["PASAPALABRA","PASAR","PASO","PASA"]).includes(sinTilde(t).replace(/[^A-Z]/g,"")))){if(res.isFinal||sinTilde(alts[0]).replace(/[^A-Z]/g,"")===(roscoEn?"PASS":"PASAR")){pasarLetra();return;}continue;}
        const d=items[actual],cands=alts.flatMap(t=>{const a=t.replace(roscoEn?/^(?:(?:the |my )?answer is|i think (?:it is|it’s|it\x27s)|it is|it\x27s|i say)\s+/i:INTRO,"");return[t,a,a.replace(roscoEn?/^(?:the|a|an)\s+/i:/^(?:el|la|los|las|un|una)\s+/i,"")];});
        const buena=cands.find(t=>vale(d,norm(t)));if(buena){responder(buena);return;}
        const parecida=roscoEn?null:cands.find(t=>suenaIgual(d,t));if(parecida){responder(parecida,true);return;}
        if(alts.every(t=>ecoGiro.has(sinTilde(t).replace(/[^A-Z]/g,"")))){
          if(oi)oi.textContent="🔇 Giro habló; no cuenta como respuesta";
          continue;
        }
        if(res.isFinal){responder(alts[0]);return;}
      }
    }
    /* Si nadie toca "Siguiente" en el celular, el show avanza solo. */
    /* Auditoría 31/10/2026: Giro termina de hablar ~9,5 s después de empezar y el duelo ~8,5 s; antes quedaban 4 s
       muertos. Ahora pasa solo apenas termina la voz. */
    const ESPERA={giro:11000,participantes:10000,cierre:11000};
    function tic(dt){
      if(fase==="show"||fase==="cierre"){const e=G()&&G().etapa?G().etapa():"";if(e!==etapaPrev){etapaPrev=e;etapaT=0;}else etapaT+=dt;
        if(ESPERA[e]&&etapaT>ESPERA[e]){etapaT=-1e9;G().avanzar();}return;}
      if(apel){if(Date.now()-apel.t>APEL_MS){resolverApelacion(false);return;}const e=document.querySelector("#tlApelT");if(e)e.textContent=Math.max(0,Math.ceil((APEL_MS-(Date.now()-apel.t))/1000));return;}
      if(pausa||festejo)return;
      if(revision){if(Date.now()-revision.t>REV_MS){seguirTrasRevision();return;}const e=document.querySelector("#tlRevT");if(e)e.textContent=Math.max(0,Math.ceil((REV_MS-(Date.now()-revision.t))/1000));return;}
      if(fase!=="jugando"||vozBloqueada)return;const antesR=tiempo;tiempo-=dt;ticFinal(antesR,Math.max(0,tiempo));if(tiempo<=0){tiempo=0;SND.tiempo();reaccionar("tiempo");
        if(DOS){const q=J().pid;J().fin=true;guardarJ();if(cambiarTurno()){avisoFin(q);vozRonda++;pausarPorGiro("pasar");return;}}terminar();return;}
      const r=T.g&&document.querySelector("#tlReloj");if(r)r.textContent=reloj(tiempo);}
    const reloj=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};
    const regla=d=>(norm(d.palabra)[0]===d.letra?(roscoEn?"Starts with ":"Empieza con la "):(roscoEn?"Contains ":"Contiene la "))+d.letra;
    /* Marcador de a dos (31/10/2026): ranking en vivo como en el Tutti Frutti. */
    const cuenta=(j,e)=>j.est.filter(s=>s===e).length;
    function tablaDos(){const f=P.map((j,k)=>({j,k,ok:cuenta(j,"ok"),mal:cuenta(j,"mal"),q:cuenta(j,"pendiente")})).sort((a,b)=>b.ok-a.ok||a.mal-b.mal);
      /* Puesto con empates (de a 3 o 4 puede haber varios iguales). */
      f.forEach(x=>{x.pos=1+f.filter(y=>y.ok>x.ok||(y.ok===x.ok&&y.mal<x.mal)).length;x.empata=f.some(y=>y!==x&&y.ok===x.ok&&y.mal===x.mal);});
      return{f,emp:f[0].ok===f[1].ok&&f[0].mal===f[1].mal};}
    function marcadorDos(){const{f,emp}=tablaDos();
      return`<div class="tl-rd-rank${P.length>4?" tl-rd-muchos":""}"><div class="tl-rd-rank-cab"><span>🏆 MARCADOR</span><em>${emp?"¡Van empatados!":"Va ganando "+esc(nombrePid(f[0].j.pid))}</em></div>${f.map((x,pos)=>{const av=avDe(T,x.j.pid);
        return`<div class="tl-rd-fila tl-rd-c${x.k}${x.k===turno?" tl-rd-activo":""}${x.j.fin?" tl-rd-listo":""}"><span class="tl-rd-pos">${x.empata?"=":""}${x.pos}º</span><img src="assets/avatars/${av||"avatar-01"}.webp" alt="" onerror="this.style.visibility='hidden'">${x.k===turno&&fase==="jugando"?'<i class="tl-rd-flecha">▶</i>':""}<b>${x.k===turno?"🎙 ":""}${esc(nombrePid(x.j.pid))}</b><span class="tl-ok">✓ ${x.ok}</span><span class="tl-mal">✘ ${x.mal}</span><small>${x.j.fin?"🏁 TERMINADO":x.q+" letras"}</small><span class="tl-rd-reloj" ${x.k===turno?'id="tlReloj"':""}>${reloj(x.k===turno?tiempo:x.j.tiempo)}</span></div>`;}).join("")}</div>`;}
    const planilla=(j,k)=>`<div class="tl-planilla">${j.items.map((d,i)=>{const a=apeladas.has(k+"-"+i);
      return`<div class="tl-pl-fila tl-pl-${j.est[i]}${a?" tl-pl-apelada":""}"><b>${d.letra}</b><span>${esc(d.palabra)}</span><small>${a?"⚖️ apelada · dijo «"+esc(j.resp[i])+"»":j.est[i]==="ok"?"✓ acertó":j.est[i]==="mal"?"✘ dijo «"+esc(j.resp[i])+"»":"⏭ sin responder"}</small></div>`;}).join("")}</div>`;
    function pintar(raiz,quien){pintarBase(raiz,quien);
      if(festejo&&fase==="jugando"){const f=festejo,ro=raiz.querySelector(".tl-rosco");if(ro)ro.classList.add("tl-rd-completo");
        let conf="";const cols=["#F5B301","#E5197C","#37D6C0","#7B3FE4","#2F9BFF","#FF7A1A","#fff"];
        for(let i=0;i<90;i++)conf+=`<i style="left:${(i*37)%100}%;background:${cols[i%cols.length]};animation-delay:${((i*13)%26)/10}s;animation-duration:${2.6+((i*7)%20)/10}s;--g:${(i*97)%720-360}deg"></i>`;
        raiz.insertAdjacentHTML("beforeend",`<div class="tl-rd-fest"><div class="tl-podio-conf">${conf}</div><div class="tl-rd-fest-caja"><small>🎉 ¡FELICITACIONES, ${esc(String(f.n).toUpperCase())}!</small>
          <h1>${f.perfecto?"¡ROSCO PERFECTO!":"¡ROSCO COMPLETADO!"}</h1><p><span class="tl-ok">✓ ${f.ok} aciertos</span>${f.mal?` · <span class="tl-mal">✘ ${f.mal}</span>`:""}</p></div></div>`);
        raiz.querySelectorAll(".tl-rl.tl-actual").forEach(x=>x.classList.remove("tl-actual"));
        const le=raiz.querySelector(".tl-letra"),re=raiz.querySelector(".tl-regla");if(le)le.textContent=f.perfecto?"🏆":"🎉";if(re)re.textContent=f.perfecto?"¡Perfecto!":"¡Completado!";
        /* El rosco da vueltas y frena brillando */
        const g=raiz.querySelector(".tl-giro");if(g&&!f.girado){f.girado=true;const a0=parseFloat(g.style.getPropertyValue("--a"))||0;
          requestAnimationFrame(()=>requestAnimationFrame(()=>{g.style.transition="--a 3.2s cubic-bezier(.15,.7,.2,1)";g.style.setProperty("--a",(a0+1080)+"deg");}));}
        else if(g&&f.girado){const a0=parseFloat(g.style.getPropertyValue("--a"))||0;g.style.transition="none";g.style.setProperty("--a",(a0+1080)+"deg");}
        return;}
      if(apel)raiz.insertAdjacentHTML("beforeend",cartelApel());
      else if(revision&&fase==="jugando"){const j=P[revision.k],d=j.items[revision.i];
        raiz.insertAdjacentHTML("beforeend",`<div class="tl-apel"><div class="tl-apel-caja tl-rev-caja"><small>⏸️ ROSCO EN PAUSA</small><h2>❌ ${esc(nombrePid(j.pid))} erró</h2>
          <p>En la <b>${esc(d.letra)}</b> el micrófono escuchó «${esc(j.resp[revision.i])}».</p>
          ${revision.conf?`<p class="tl-apel-voto">⚖️ Apela · la respuesta era «${esc(d.palabra)}» · 📱 ¿es lo que dijo?</p>`:""}<p class="tl-apel-voto" ${revision.conf?"hidden":""}>📱 ${esc(nombrePid(j.pid))}: ¿fue ruido, apelás o seguimos? Si no, ${J().pid!==j.pid?"le toca a "+esc(nombrePid(J().pid)):"seguís jugando"}.</p><div class="tl-apel-t" id="tlRevT">${Math.max(0,Math.ceil((REV_MS-(Date.now()-revision.t))/1000))}</div></div></div>`);}
      else if(pausa&&fase==="jugando")raiz.insertAdjacentHTML("beforeend",`<div class="tl-apel"><div class="tl-apel-caja"><h2>⏸️ Pausa</h2><p>El reloj y el micrófono están frenados.</p><p class="tl-apel-voto">📱 En el celular: «▶ Seguir» · o «⚖️ Apelar» si te entendió mal</p></div></div>`);
      else if(aviso&&/Apelación/.test(aviso.txt)&&Date.now()-aviso.t<3000&&fase==="fin")raiz.insertAdjacentHTML("beforeend",`<div class="tl-flash tl-paso tl-apel-aviso">${esc(aviso.txt)}</div>`);}
    function pintarBase(raiz,quien){
      const n=items.length,ok=est.filter(s=>s==="ok").length,mal=est.filter(s=>s==="mal").length;
      if(fase==="show"&&!document.querySelector(".grp-apertura,.grp-overlay")){
        raiz.innerHTML=`<div class="tl-centro tl-rosco tl-estudio"><img class="tl-logo" src="assets/logo.webp" alt=""><h1>Preparando el estudio…</h1></div>`;return;}
      if(DOS&&fase==="fin"){const r=resDos(),emp=empDos(r),j=P[verFin];
        raiz.innerHTML=`<div class="tl-centro tl-fin tl-rd-final"><h1>${emp?"¡Empate!":"🏆 Ganó "+esc(r[0].n)}</h1>
          <div class="tl-rd-tabs"><span class="tl-rd-flecha">◀</span>${P.map((x,k)=>{const o=x.est.filter(s=>s==="ok").length,m=x.est.filter(s=>s==="mal").length,me=r.find(y=>y.k===k),pos=r.filter(y=>y.ok>me.ok||(y.ok===me.ok&&y.mal<me.mal)||(y.ok===me.ok&&y.mal===me.mal&&y.t>me.t)).length,empata=r.some(y=>y!==me&&y.ok===me.ok&&y.mal===me.mal&&y.t===me.t);
            return`<span class="tl-rd-tab tl-rd-t${k}${k===verFin?" tl-rd-tab-on":""}">${empata?"🤝":["🥇","🥈","🥉"][pos]||(pos+1)+"º"} <b>${esc(nombrePid(x.pid))}</b> ✓ ${o} · ✘ ${m} · ⏱ ${reloj(SEGUNDOS*1000-x.tiempo)}</span>`;}).join("")}<span class="tl-rd-flecha">▶</span></div>
          ${planilla(j,verFin)}
          <p class="tl-ayuda">📱 En el celular: ◀ ▶ para ver las palabras de cada uno · «Apelar» si el micrófono entendió mal</p></div>`;return;}
      if(fase==="fin"||fase==="cierre"){
        raiz.innerHTML=`<div class="tl-centro tl-fin"><h1>${ok>=n*.7?"¡Tremendo rosco! 🎉":ok>=n/2?"¡Muy bien! 👏":"¡Se terminó!"}</h1>
          <div class="tl-res"><span class="tl-ok">✓ ${ok} aciertos</span><span class="tl-mal">✘ ${mal} errores</span><span>⏱ ${reloj(SEGUNDOS*1000-tiempo)}</span></div>
          ${planilla(P[0],0)}
          <p class="tl-ayuda">${quien?esc(quien)+": desde el celular podés jugar otra vez, volver al menú o «Apelar» si el micrófono entendió mal.":""}</p></div>`;return;}
      const d=items[actual],paso=360/n;let ang=-actual*paso;while(ang-angPrevio>180)ang-=360;while(angPrevio-ang>180)ang+=360;
      const letras=items.map((x,i)=>`<div class="tl-rl tl-${est[i]}${i===actual?" tl-actual":""}" style="--p:${i*paso}deg">${x.letra}</div>`).join("");
      /* De a dos el aviso dice quién fue (auditoría 31/10/2026: "Pasó" aparecía ya en el turno del otro). */
      const qn=DOS&&ultimo&&ultimo.n?esc(ultimo.n)+" ":"";
      const flash=ultimo&&Date.now()-cambio<1800?(ultimo.tipo==="ok"?`<div class="tl-flash tl-ok">✓ ¡Bien${DOS&&ultimo.n?" "+esc(ultimo.n):""}! «${esc(ultimo.palabra)}»</div>`:ultimo.tipo==="mal"?`<div class="tl-flash tl-mal">✘ ${qn?qn+"dijo":"Dijo"} «${esc(ultimo.dijo||"")}»${DOS||revision||apel?"":" · Era "+esc(ultimo.palabra)}</div>`:`<div class="tl-flash tl-paso">${qn?qn+"pasó":"Pasó"} ⏭</div>`):"";
      /* De a dos: el rosco de cada uno con su color y su nombre en el medio (31/10/2026). */
      raiz.innerHTML=`<div class="tl-rosco tl-estudio${DOS?" tl-rd-j"+turno:""}">
        <div class="tl-aro"><div class="tl-giro" style="--a:${angPrevio}deg">${letras}</div>
          <div class="tl-medio">${DOS?`<div class="tl-rd-nombre">${esc(nombrePid(J().pid))}</div>`:""}<div class="tl-letra">${d.letra}</div><div class="tl-regla">${regla(d)}</div></div></div>
        <aside class="tl-panel">${DOS?marcadorDos():""}
          ${DOS?`<p class="tl-quien tl-rd-letoca"><i>▶</i> Le toca a <b>${esc(nombrePid(J().pid))}</b></p>`:`<p class="tl-quien">🎮 Juega ${esc(quien||"…")}</p>`}${aviso&&Date.now()-aviso.t<2600?`<div class="tl-flash tl-paso tl-rd-aviso">${esc(aviso.txt)}</div>`:""}
          <div class="tl-def">${esc(d.definicion)}</div>
          ${DOS?"":`<div class="tl-hud"><span class="tl-ok">✓ ${ok}</span><span class="tl-mal">✘ ${mal}</span><span id="tlReloj">${reloj(tiempo)}</span></div>`}
          <p class="tl-oi" id="tlOi">${leyendo?"🔊 Escuchá la pista… el micrófono se prende al terminar":"🎙 Respondé hablando al celular · «Pasar» para pasar"}</p>${flash}</aside></div>`;
      /* El rosco gira hasta poner adelante la letra del turno. */
      const g=raiz.querySelector(".tl-giro");requestAnimationFrame(()=>requestAnimationFrame(()=>{if(g)g.style.setProperty("--a",ang+"deg");}));angPrevio=ang;
    }
    const apelCel=()=>apel?{tipo:apel.tipo,dueno:P[apel.k].pid,n:nombrePid(P[apel.k].pid),l:P[apel.k].items[apel.i].letra,p:apel.tipo==="ruido"?"":P[apel.k].items[apel.i].palabra,d:P[apel.k].resp[apel.i],t:apel.t}:null;
    return{accion,tic,pintar,fin(){muerto=true;callarPista();if(varios){clearTimeout(varios.t);varios=null;document.querySelector(".tl-rd-presenta")?.remove();}clearTimeout(vozRespaldo);clearTimeout(vozReanudar);try{if(G())G().cerrar();}catch(e){}},cel(){
      if(fase==="show"||fase==="cierre")return{pantalla:"rosco_show",fase};
      if(fase==="fin")return{pantalla:"fin",juego:"rosco",resumen:DOS?P.map(j=>nombrePid(j.pid)+": "+j.est.filter(s=>s==="ok").length+" ✓").join(" · "):est.filter(s=>s==="ok").length+" aciertos",
        rosco:{dos:DOS,ver:verFin,jug:P.map((j,k)=>({pid:j.pid,n:nombrePid(j.pid),err:j.est.map((x,i)=>apelable(k,i)?{i,l:j.items[i].letra,p:j.items[i].palabra,d:j.resp[i]}:null).filter(Boolean)}))},apel:apelCel()};
      return{pantalla:"rosco",lee:leyendo&&leeRosco?leeRosco:null,idioma:roscoEn?"en":"es",letra:items[actual].letra,regla:regla(items[actual]),escucha:fase==="jugando"&&!vozBloqueada?J().pid:null,puede:!vozBloqueada,turno:vozRonda,i:actual+(DOS?turno*100:0),
        festejo:festejo?{dueno:festejo.pid,n:festejo.n,ok:festejo.ok,mal:festejo.mal,perfecto:festejo.perfecto}:null,terminados:P.filter(j=>j.fin).map(j=>j.pid),apel:apelCel(),pausa,rev:revision?{dueno:P[revision.k].pid,n:nombrePid(P[revision.k].pid),l:P[revision.k].items[revision.i].letra,d:P[revision.k].resp[revision.i],sig:nombrePid(J().pid),t:revision.t,solo:!DOS,conf:!!revision.conf,pal:revision.conf?P[revision.k].items[revision.i].palabra:""}:null,pids:P.map(j=>j.pid),apelables:P.map((j,k)=>j.ultErr!=null&&apelable(k,j.ultErr)?{pid:j.pid,k,i:j.ultErr,l:j.items[j.ultErr].letra,d:j.resp[j.ultErr]}:null).filter(Boolean),
        dos:DOS,activo:J().pid,nombreActivo:nombrePid(J().pid),marcador:DOS?tablaDos().f.map(x=>({n:nombrePid(x.j.pid),ok:x.ok,mal:x.mal,juega:x.k===turno,fin:!!x.j.fin,pos:x.pos,empata:x.empata})):null};}};
  }

  /* ---------- Ahorcado: la partida como en el celular; el celular es el teclado ---------- */
  /* La tele también deja precargados los dibujos del Ahorcado (casilla con letra incluida). */
  const AHORCADO_IMGS=["casilla","casilla_ok","horca","vida","vida_perdida","gano","perdio"].map(n=>"assets/ahorcado/"+n+".webp");let ahorcadoCargadas=[];
  function precargarAhorcado(){if(ahorcadoCargadas.length)return;ahorcadoCargadas=AHORCADO_IMGS.map(src=>{const i=new Image();i.src=src;try{i.decode().catch(()=>{});}catch(e){}return i;});}
  function juegoAhorcado(T,actualizar){
    precargarAhorcado();
    const C=typeof AHORCADO_CONFIG!=="undefined"?AHORCADO_CONFIG:{palabras:5,vidas:6,ptsPalabra:150,ptsVida:20};
    const LET=typeof AHORCADO_LETRAS!=="undefined"?AHORCADO_LETRAS:"ABCDEFGHIJKLMNOPQRSTUVYZ";
    const CATS=typeof AHORCADO_CATEGORIAS!=="undefined"?AHORCADO_CATEGORIAS:[];
    let n=0,puntos=0,pal=null,usadas=new Set(),errores=0,fase="giro",ganadas=0,timer=null;
    function elegir(){
      const todas=AHORCADO_DATOS,libres=Vistas.filtrar("ahorcado",todas,d=>d.palabra);
      const cats=[...new Set(libres.map(d=>d.categoria))],cat=cats[Math.floor(Math.random()*cats.length)];
      const ops=libres.filter(d=>d.categoria===cat),d=ops[Math.floor(Math.random()*ops.length)];Vistas.marcar("ahorcado",d.palabra);return d;
    }
    function nueva(){n++;pal=elegir();usadas=new Set();errores=0;fase="giro";SND.turno();actualizar();clearTimeout(timer);timer=setTimeout(()=>{fase="jugando";actualizar();},3000);}
    const completa=()=>[...pal.palabra].every(c=>usadas.has(c));
    function cerrarPalabra(gano){fase="entre";if(gano){ganadas++;puntos+=C.ptsPalabra+C.ptsVida*(C.vidas-errores);sfx("aplausos");}else sfx("abucheo");actualizar();
      clearTimeout(timer);timer=setTimeout(()=>{if(n>=C.palabras){fase="fin";try{const r=JSON.parse(localStorage.getItem("gya_tele_records")||"{}");if(puntos>(r.ahorcado||0)){r.ahorcado=puntos;localStorage.setItem("gya_tele_records",JSON.stringify(r));}}catch(e){}
        podioTele({juego:"AHORCADO",titulo:ganadas>=Math.ceil(C.palabras*.6)?"¡LO LOGRARON!":"¡SE TERMINÓ!",sub:ganadas+" de "+C.palabras+" palabras adivinadas",equipo:true,filas:[{n:"Todo el grupo",pts:puntos+" puntos"}]});
        actualizar();}else nueva();},3000);}
    function accion(m){
      if(fase==="fin"){if(m.a==="otra")T.otra();return;}
      if(m.a!=="letra"||fase!=="jugando")return;const l=String(m.l||"");if(!LET.includes(l)||usadas.has(l))return;usadas.add(l);
      if(pal.palabra.includes(l)){SND.ok();if(completa()){cerrarPalabra(true);return;}}
      else{errores++;SND.mal();if(errores>=C.vidas){cerrarPalabra(false);return;}}
      actualizar();
    }
    let foco=-1;const SEL_AH=".tl-teclas span";
    function tecla(d,raiz){
      if(fase==="fin"){if(d==="select")T.otra();return true;}
      if(fase!=="jugando")return true;
      if(d==="select"){if(foco<0){foco=0;marcarCtl(raiz,SEL_AH,foco);return true;}accion({a:"letra",l:LET[foco]});return true;}
      foco=navCtl([...raiz.querySelectorAll(SEL_AH)],foco,d);marcarCtl(raiz,SEL_AH,foco);return true;}
    function munieco(){const partes=['<circle cx="245" cy="98" r="22"/>','<path d="M245 120V185"/>','<path d="M245 138L210 168"/>','<path d="M245 138L280 168"/>','<path d="M245 185L215 235"/>','<path d="M245 185L275 235"/>'];
      return'<div class="tl-horca"><img src="assets/ahorcado/horca.webp" alt="" draggable="false"><svg viewBox="0 0 315 309" aria-hidden="true"><path d="M245 50V76" stroke="#C99A5B" stroke-width="7" stroke-linecap="round"/><g stroke="#F5B301" stroke-width="9" stroke-linecap="round" fill="none">'+partes.slice(0,errores).join("")+'</g></svg></div>';}
    function pintar(raiz,quien){
      if(fase==="fin"){raiz.innerHTML=`<div class="tl-centro tl-fin"><h1>${ganadas>=4?"¡Impresionante! 🎉":ganadas>=2?"¡Bien jugado! 👏":"¡Se terminó!"}</h1><div class="tl-res"><span class="tl-ok">✓ ${ganadas} de ${C.palabras} palabras</span><span>⭐ ${puntos} puntos</span></div><p class="tl-ayuda">${quien?esc(quien)+": desde el celular podés jugar otra vez o volver al menú.":""}</p></div>`;return;}
      const cat=CATS.find(c=>c.id===pal.categoria)||{nombre:pal.categoria,emoji:"❓",color:"#7B3FE4"};
      if(fase==="giro"){
        /* 20/12/2026 (Gonzalo: «no es la ruleta del ahorcado de verdad»): la misma ruleta del Ahorcado del celular:
           8 categorías con su dibujo y nombre, gira 3 vueltas y frena con la elegida bajo la flecha. */
        if(raiz.querySelector("#tlAhRueda")?.dataset.n===String(n))return;
        const CON_ARTE=new Set(["comida","carnaval","futbol","costumbres","lunfardo","ciudades","animales","casa","escuela","musica","playa","viajes"]);
        const ocho=[cat].concat(CATS.filter(c=>c.id!==cat.id).sort(()=>Math.random()-.5).slice(0,7)).sort(()=>Math.random()-.5),N=ocho.length,iSel=ocho.indexOf(cat);
        const ico=c=>CON_ARTE.has(c.id)?`<img src="assets/cien/c_${c.id}.webp" alt="" draggable="false">`:`<span class="tl-ahr-emo">${c.emoji||"❓"}</span>`;
        const fin=1080+((-(iSel*360/N+180/N))%360+360)%360,R=9.9;
        const pos=(i,W)=>{const a=i*360/N+180/N;return`translate(-50%,-50%) rotate(${a}deg) translateY(${-R}vw) rotate(${-a}deg) rotate(${-W}deg)`;};
        raiz.innerHTML=`<div class="tl-centro"><div class="tl-ahr-wrap"><div class="tl-ahr-flecha">▼</div><div class="tl-ahr" id="tlAhRueda" data-n="${n}" style="--seg:${360/N}deg;background:conic-gradient(${ocho.map((c,i)=>`${c.color} ${i*360/N}deg ${(i+1)*360/N}deg`).join(",")})">${ocho.map((c,i)=>`<div class="tl-ahr-cat" style="transform:${pos(i,0)}">${ico(c)}<b>${esc(c.nombre)}</b></div>`).join("")}</div></div>
          <div class="tl-rc-nombre tl-ahr-nombre" style="--c:${cat.color}">${cat.emoji} ${esc(cat.nombre)}</div><h1>Palabra ${n} de ${C.palabras}</h1></div>`;
        const rueda=raiz.querySelector("#tlAhRueda");
        requestAnimationFrame(()=>requestAnimationFrame(()=>{rueda.style.transform=`rotate(${fin}deg)`;rueda.querySelectorAll(".tl-ahr-cat").forEach((d,i)=>d.style.transform=pos(i,fin));}));
        return;}
      const revelar=fase==="entre";
      const casillas=[...pal.palabra].map(c=>`<span class="tl-casilla${!usadas.has(c)&&revelar?" tl-falto":""}">${usadas.has(c)||revelar?c:""}</span>`).join("");
      const teclas=[...LET].map(l=>`<span class="${usadas.has(l)?(pal.palabra.includes(l)?"tl-si":"tl-no"):""}">${l}</span>`).join("");
      raiz.innerHTML=`<div class="tl-ahorcado"><div class="tl-izq">${munieco()}<p class="tl-vidas">${"❤️".repeat(C.vidas-errores)}${"🖤".repeat(errores)}</p></div>
        <div class="tl-der"><div class="tl-cat" style="--c:${cat.color}">${cat.emoji} ${esc(cat.nombre)} · ${pal.palabra.length} letras</div>
          <div class="tl-palabra">${casillas}</div><div class="tl-teclas">${teclas}</div>${fase==="jugando"?ayudaCtl(LRM("Flechas y OK: elegí la letra","Arrows and OK: pick a letter","Стрелки и OK: выбери букву")):""}
          <div class="tl-hud"><span>Palabra ${n}/${C.palabras}</span><span>⭐ ${puntos}</span><span>🎮 ${esc(quien||"…")}</span></div>
          ${revelar?`<div class="tl-flash ${completa()?"tl-ok":"tl-mal"}">${completa()?"¡La sacaron! ✓":"Era "+esc(pal.palabra)}</div>`:""}</div></div>`;
    }
    nueva();
    return{accion,pintar,tecla,ctlPintar(raiz){if(foco>=0&&fase==="jugando")marcarCtl(raiz,SEL_AH,foco);},fin(){clearTimeout(timer);},cel(){return fase==="fin"?{pantalla:"fin",juego:"ahorcado",resumen:puntos+" puntos"}:{pantalla:"ahorcado",usadas:[...usadas],puede:fase==="jugando",letras:LET};}};
  }

  /* ---------- 100 Rioplatenses: un celular, juega el grupo ---------- */
  /* ---------- Sopa Fugaz (31/10/2026, reemplaza al Puzzle en el menú de la tele) ----------
     La sopa se ve en la tele y cada uno marca desde su celular tocando la primera y la última letra.
     Gana el que encuentra más palabras (100 c/u). Como en el celular se elige Clásica (letras quietas)
     o Giratoria: cada 14 s la grilla gira y las palabras que faltan cambian de lugar (las encontradas no vuelven). */
  function juegoSopa(T,actualizar){
    /* 10 niveles (01/11/2026, Gonzalo: "más niveles, muchos más, y alguna forma distinta"): el tablero crece,
       hay más palabras, más direcciones, las letras se mudan cada vez más rápido y aparecen tableros con forma
       (corazón, mate, sol, mapa, pelota, estrella) y palabras con dibujo (se ve el dibujo, hay que buscar la palabra). */
    /* 50 niveles (01/11/2026, Gonzalo: "más de 50 niveles"). Cada 10 hay un nivel 🔥 EXPERTO. El nivel al que
       llegaron queda guardado en la tele (gya_sopa_tele_nivel) y la próxima vez se puede seguir desde ahí. */
    /* 29/11/2026 (Vale: «los juegos de la tele tienen que ser iguales a los del celular»): los niveles salen de
       SopaFugaz.configNivel (sopa-fugaz.js): tablero de 14, las 8 direcciones desde el nivel 1, 12 a 16 palabras,
       tablero con forma cada 3 niveles, dibujos (algunos desde el 2, todos cada 4), tiempo = 6 s + 1,3 por letra
       de cada palabra × margen del nivel, y en la giratoria las letras se mudan cada vez más rápido. Como en el
       celular: completarla sube de nivel y 5 puntos por segundo que sobra; si se acaba el tiempo, vuelven al
       nivel 1. Sin tope de 50. (Las palabras en escalerita del celular no están en la tele.) */
    const RONDAS=9999,PTS=100,GB="presentacion-y-locucion-extensiones/Giro/",CLAVE_NIV="gya_sopa_tele_nivel";
    /* 26/12/2026 (Gonzalo: «en Android TV que tenga lo mismo»): modo 👓 Letras grandes como en el celular (11×11, menos palabras, más tiempo). */
    const nivelCfgCel=k=>{let c=null;try{c=SopaFugaz.configNivel(k,grande?"grande":giratoria?"giratoria":"clasica");}catch(e){}
      if(!c)return null;return{n:grande?(c.n||11):14,p:c.palabras,d:8,m:c.mudanza||14,t:c.margen,forma:!!c.forma,formaObj:c.forma||null,dib:c.dibujos||null,experto:false};};
    const nivelCfgViejo=k=>{const experto=k%10===0,forma=experto||(k>=5&&k%3===2),dib=experto||(k>=6&&k%4===2);
      return{n:forma?14:Math.min(14,10+Math.floor((k-1)/6)),p:Math.min(12,6+Math.floor((k-1)/4)),d:k<=2?2:k<=4?4:8,
        m:Math.max(4,14-Math.floor((k-1)/4)-(experto?2:0)),t:Math.max(.72,1.2-k*.009-(experto?.05:0)),forma,dib,experto};};
    const nivelCfg=k=>nivelCfgCel(k)||nivelCfgViejo(k);
    /* 06/12/2026: solo = nivel del celular del jugador (y lo que gane sube su nivel del celu); de a varios = cada
       ronda un tablero de un nivel al azar (simple, con forma o con dibujos) y no cambia el nivel de nadie. */
    const soloNivS=nivelSoloTele(T,"sopa"),VARIOS=soloNivS===null;
    const nivelGuardado=()=>VARIOS?1:Math.max(1,soloNivS||1);
    const guardarNivel=k=>{if(!VARIOS&&k>(soloNivS||1))subirNivelCel(T,"sopa",k);};
    let nivAct=1;
    let prox=1,conDib=new Set();
    let N=10,PAL=6,MUDA=14000,mask=null,forma=null,dibujos=false,DIRS=[[0,1],[1,0]];
    const TODAS_DIRS=[[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]];
    const DIB=typeof SOPA_DIBUJOS==="object"?SOPA_DIBUJOS:{},FORMAS=typeof SOPA_FORMAS!=="undefined"?SOPA_FORMAS:[];
    const libre=k=>!mask||mask[Math.floor(k/N)][k%N]==="#";
    const COL=["#F5B301","#37D6C0","#E5197C","#9B6BFF","#2ED18A","#FF8A3D","#3DA5FF","#FFFFFF"];
    const jugadores=T.jug.map(j=>({pid:j.pid,n:j.n})),puntos={},color={};
    const cooperativo=jugadores.length===2;
    jugadores.forEach((j,i)=>{puntos[j.pid]=0;color[j.pid]=COL[i%COL.length];});
    const lim=w=>String(w||"").toUpperCase().replace(/[^A-ZÑ]/g,"");
    const todosTemas=mezclar((typeof SOPA_DATOS!=="undefined"&&SOPA_DATOS.categorias||[]).map(c=>({nombre:c.nombre,
      palabras:[...new Set((c.palabras||[]).map(lim))].filter(w=>w.length>=4&&w.length<=14)})).filter(c=>c.palabras.length>=6));
    const temasUsados=new Set(),formasUsadas=new Set(),temas={length:RONDAS};
    function elegirTema(L){
      const libres=todosTemas.filter(c=>!temasUsados.has(c.nombre)&&c.palabras.filter(w=>w.length<=L.n).length>=L.p);
      let t=null;
      if(L.forma&&forma){t=libres.find(c=>c.nombre===forma.tema)||null;}
      if(!t&&L.dib){t=[...libres].sort((a,b)=>b.palabras.filter(w=>DIB[w]).length-a.palabras.filter(w=>DIB[w]).length)[0]||null;}
      if(!t){if(!libres.length)temasUsados.clear();t=libres[0]||todosTemas.find(c=>c.palabras.filter(w=>w.length<=L.n).length>=L.p)||todosTemas[0]||null;}
      if(t)temasUsados.add(t.nombre);return t;}
    let jugados=0,ronda=0,tema=null,objetivos=[],halladas={},ubic={},grid=[],gen=0,prev=null,cambioGen=0,restante=0,proxMuda=MUDA,fase="config",timer=null,muerto=false,ult={},mudo=false,giratoria=true,grande=false,durRonda=1;
    function armarGrilla(){
      const faltan=mezclar(objetivos.filter(w=>!halladas[w])).sort((a,b)=>b.length-a.length);
      for(let intento=0;intento<80;intento++){
        const g=Array(N*N).fill(""),pos={};let bien=true;
        for(const w of faltan){let puesto=false;
          for(let k=0;k<500&&!puesto;k++){
            const[dr,dc]=DIRS[Math.floor(Math.random()*DIRS.length)],r0=Math.floor(Math.random()*N),c0=Math.floor(Math.random()*N),L=[...w].length;
            const rf=r0+dr*(L-1),cf=c0+dc*(L-1);if(rf<0||rf>=N||cf<0||cf>=N)continue;
            const cel=Array.from({length:L},(_,i)=>(r0+dr*i)*N+c0+dc*i),le=[...w];
            if(cel.some(x=>!libre(x)))continue;
            if(cel.some((x,i)=>g[x]&&g[x]!==le[i]))continue;
            cel.forEach((x,i)=>g[x]=le[i]);pos[w]=cel;puesto=true;}
          if(!puesto){bien=false;break;}}
        if(!bien)continue;
        /* Relleno con letras de las mismas palabras: así hay señuelos. */
        const letras=[...(objetivos.join("")+"AEIOUSRNLTCMDP")];
        for(let i=0;i<g.length;i++)if(!g[i])g[i]=libre(i)?letras[Math.floor(Math.random()*letras.length)]:".";
        ubic=pos;return g;}
      return null;
    }
    function nueva(){
      ronda++;nivAct=VARIOS?1+Math.floor(Math.random()*40):ronda;const L=nivelCfg(nivAct);guardarNivel(ronda);jugados++;
      N=L.n;PAL=L.p;MUDA=L.m*1000;DIRS=L.d===2?TODAS_DIRS.slice(0,2):L.d===4?TODAS_DIRS.slice(0,4):TODAS_DIRS;dibujos=!!L.dib;
      forma=null;mask=null;
      if(L.formaObj){forma=L.formaObj;mask=forma.mascara.slice(0,14).map(r=>r.padEnd(14,".").slice(0,14));N=14;}
      else if(L.forma&&FORMAS.length){if(formasUsadas.size>=FORMAS.length)formasUsadas.clear();const fs=FORMAS.filter(f=>!formasUsadas.has(f.id));forma=(fs.length?fs:FORMAS)[Math.floor(Math.random()*(fs.length||FORMAS.length))];formasUsadas.add(forma.id);
        mask=forma.mascara.slice(0,14).map(r=>r.padEnd(14,".").slice(0,14));N=14;}
      tema=elegirTema(L);if(!tema){terminar();return;}
      const cabe=w=>w.length<=(mask?11:N);
      let pool=tema.palabras.filter(cabe);try{pool=Vistas.filtrar("sopa_tele",pool,x=>x);}catch(e){}
      if(dibujos){const con=mezclar(pool.filter(w=>DIB[w])).slice(0,Math.ceil(PAL/2));pool=con.concat(mezclar(pool.filter(w=>!con.includes(w))));objetivos=pool.slice(0,PAL);}
      else objetivos=mezclar(pool).slice(0,PAL);
      if(objetivos.length<PAL)objetivos=objetivos.concat(mezclar(tema.palabras.filter(w=>cabe(w)&&!objetivos.includes(w))).slice(0,PAL-objetivos.length));
      halladas={};ult={};prev=null;let g=armarGrilla();
      while(!g&&objetivos.length>4){objetivos=objetivos.slice(0,objetivos.length-1);g=armarGrilla();}
      try{Vistas.marcar("sopa_tele",objetivos);}catch(e){}
      {const con=objetivos.filter(w=>DIB[w]);conDib=new Set(L.dib==="todo"||L.dib===true?con:L.dib==="mezcla"?mezclar(con).slice(0,3):[]);}
      grid=g||Array(N*N).fill(0).map((_,k)=>libre(k)?"A":".");gen++;cambioGen=Date.now();mudo=false;
      restante=L.formaObj!==undefined&&nivelCfgCel(nivAct)?Math.round(objetivos.reduce((s,w)=>s+6+1.3*w.length,0)*L.t*1000):Math.round(objetivos.reduce((s,w)=>s+7+1.3*w.length,0)*(giratoria?1:.87)*L.t*(L.dib?1.15:1)*1000)+20000;durRonda=restante;proxMuda=MUDA;fase="jugando";
      if(ronda>1)SND.turno();actualizar();
    }
    function mudar(){
      const g=armarGrilla();if(!g)return;
      prev={g:grid,gen};grid=g;gen++;cambioGen=Date.now();mudo=true;
      Object.values(halladas).forEach(h=>h.cel=null);SND.turno();actualizar();
    }
    function revelar(saltar){if(fase!=="jugando")return;const completa=objetivos.every(x=>halladas[x]);
      if(completa){const bonus=Math.ceil(restante/1000)*5,ultimo=Object.values(halladas).sort((a,b)=>(b.t||0)-(a.t||0))[0];if(bonus&&ultimo&&ultimo.pid in puntos)puntos[ultimo.pid]+=bonus;}
      prox=VARIOS?ronda+1:completa?ronda+1:saltar?ronda:1;guardarNivel(prox);
      fase="revela";actualizar();clearTimeout(timer);
      timer=setTimeout(()=>{if(muerto)return;ronda=prox-1;nueva();},5500);}
    function terminar(){fase="fin";clearTimeout(timer);
      const f=jugadores.map(j=>({n:nombreDe(T,j.pid),av:avDe(T,j.pid),v:puntos[j.pid]||0})).sort((a,b)=>b.v-a.v);const emp=f.length>1&&f[0].v===f[1].v;
      podioTele({juego:"SOPA FUGAZ",titulo:f.length<2?"¡"+String(f[0]?f[0].n:"").toUpperCase()+" SUMÓ "+(f[0]?f[0].v:0)+"!":emp?"¡EMPATE!":"¡GANÓ "+String(f[0].n).toUpperCase()+"!",
        sub:(VARIOS?"Jugaron "+ronda+" rondas":"Llegaron al nivel "+ronda)+" · 100 puntos por palabra",equipo:f.length<2,filas:f.map(x=>({n:x.n,av:x.av,pts:x.v+" pts"}))});
      actualizar();}
    function marcar(m){
      if(fase!=="jugando")return;const pid=m.pid;
      if(!(pid in puntos)){puntos[pid]=0;color[pid]=COL[Object.keys(color).length%COL.length];jugadores.push({pid,n:nombreDe(T,pid)});}
      /* La marca vale contra la grilla que tenía en pantalla (hasta 3 s después de una mudanza). */
      let g=null;if(m.g===gen)g=grid;else if(prev&&m.g===prev.gen&&Date.now()-cambioGen<3000)g=prev.g;
      if(!g){ult[pid]={ok:false,t:Date.now(),txt:"Se mudaron las letras, probá de nuevo"};actualizar();return;}
      const a=Number(m.x),b=Number(m.y);if(!(a>=0&&a<N*N&&b>=0&&b<N*N)||a===b)return;
      const r1=Math.floor(a/N),c1=a%N,r2=Math.floor(b/N),c2=b%N,dr=Math.sign(r2-r1),dc=Math.sign(c2-c1),L=Math.max(Math.abs(r2-r1),Math.abs(c2-c1))+1;
      if(!(r1===r2||c1===c2||Math.abs(r2-r1)===Math.abs(c2-c1))){ult[pid]={ok:false,t:Date.now(),txt:"Tiene que ser en línea recta"};SND.mal();actualizar();return;}
      const cel=Array.from({length:L},(_,i)=>(r1+dr*i)*N+c1+dc*i),s=cel.map(k=>g[k]).join(""),rev=[...s].reverse().join("");
      const w=objetivos.find(x=>!halladas[x]&&(x===s||x===rev));
      if(!w){const ya=objetivos.find(x=>halladas[x]&&(x===s||x===rev));
        ult[pid]={ok:false,t:Date.now(),txt:ya?"«"+ya+"» ya la encontró "+nombreDe(T,halladas[ya].pid):"«"+s+"» no está en la lista"};SND.mal();actualizar();return;}
      halladas[w]={pid,cel:g===grid?cel:null,t:Date.now()};puntos[pid]+=PTS;ult[pid]={ok:true,t:Date.now(),txt:"¡"+w+"! +"+PTS};SND.ok();
      if(objetivos.every(x=>halladas[x]))revelar();else actualizar();
    }
    function accion(m){
      if(m.a==="otra"&&fase==="fin"&&m.pid===T.mando){T.otra();return;}
      /* Como en el celular: Clásica (letras quietas) o Giratoria (las letras se mudan). */
      if(m.a==="sp_modo"&&fase==="config"&&m.pid===T.mando){grande=m.modo==="grande";giratoria=m.modo==="giratoria";
        const desde=Number(m.desde);ronda=desde>=1&&desde<=nivelGuardado()?desde-1:0;nueva();return;}
      if(m.a==="sp_terminar"&&m.pid===T.mando&&(fase==="jugando"||fase==="revela")){clearTimeout(timer);terminar();return;}
      if(m.a==="sp_marca"){marcar(m);return;}
      if(m.a==="sp_saltar"&&m.pid===T.mando&&fase==="jugando"){revelar(true);return;}
    }
    function tic(dt){if(fase!=="jugando")return;const a=restante;restante=Math.max(0,restante-dt);ticFinal(a,restante);
      if(restante<=0){SND.tiempo();revelar();return;}
      if(giratoria){proxMuda-=dt;if(proxMuda<=0){proxMuda=MUDA;mudar();return;}}
      const r=document.querySelector("#tlSpReloj");if(r){const s=Math.ceil(restante/1000);r.textContent=s;r.classList.toggle("tl-urgente",s<=10);}
      const b=document.querySelector("#tlSpMuda");if(b)b.style.width=(100*proxMuda/MUDA).toFixed(1)+"%";}
    function pintar(raiz){
      if(fase==="config"){raiz.innerHTML=`<div class="tl-sp"><img class="tl-or-fondo" src="${GB}estudios/Giro_estudio_principal_16x9.webp" alt="">
        <div class="tl-sp-modos"><h1>🔎 Sopa Fugaz</h1><p>${esc(nombreDe(T,T.mando))} elige el modo desde su celular · niveles como en el celular${nivelGuardado()>1?" · llegaron al nivel "+nivelGuardado():""}</p>
          <div><div class="tl-sp-modo"><b>🧩 Clásica</b><span>Las letras quedan quietas</span></div><div class="tl-sp-modo"><b>🌀 Giratoria</b><span>La sopa gira y las letras se mudan, cada vez más rápido</span></div><div class="tl-sp-modo"><b>👓 Letras grandes</b><span>Menos casillas y más grandes</span></div></div></div></div>`;return;}
      if(!tema){raiz.innerHTML=`<div class="tl-centro"><h1>Preparando…</h1></div>`;return;}
      const rev=fase==="revela",marca={};
      Object.entries(halladas).forEach(([w,h])=>(h.cel||[]).forEach(k=>marca[k]=color[h.pid]));
      if(rev)objetivos.filter(w=>!halladas[w]).forEach(w=>(ubic[w]||[]).forEach(k=>{if(!marca[k])marca[k]="falta";}));
      /* Si se repinta durante el giro, sigue desde donde iba (no vuelve a empezar). */
      const giro=Date.now()-cambioGen,gira=mudo&&giro<1100;
      const celdas=grid.map((l,k)=>{if(l===".")return`<span class="tl-sp-vacia"></span>`;const c=marca[k];return`<span class="${c==="falta"?"tl-sp-falta":c?"tl-sp-h":""}"${c&&c!=="falta"?` style="--c:${c}"`:""}>${esc(l)}</span>`;}).join("");
      const L=nivelCfg(VARIOS?nivAct:(ronda||1)),sig=nivelCfg(VARIOS?nivAct:(prox||1));
      const verPal=w=>conDib.has(w)&&DIB[w]?`<i class="tl-sp-dib">${DIB[w]}</i>`:esc(w);
      const extras=[L.experto?"🔥 EXPERTO":"",forma?"🧩 Forma: "+esc(forma.nombre):"",dibujos?"🖼️ Con dibujos":"",L.d===2?"➡️⬇️ Derecho y para abajo":L.d===4?"↘️ También en diagonal":"↔️ 8 direcciones"].filter(Boolean).join(" · ");
      const ranking=[...jugadores].sort((a,b)=>puntos[b.pid]-puntos[a.pid]).map(j=>`<span style="--c:${color[j.pid]}"><i></i>${esc(nombreDe(T,j.pid))} <b>${puntos[j.pid]}</b></span>`).join("");
      raiz.innerHTML=`<div class="tl-sp"><img class="tl-or-fondo" src="${GB}estudios/Giro_estudio_principal_16x9.webp" alt="">
        <div class="tl-or-top"><span>🔎 SOPA FUGAZ${giratoria?" 🌀":grande?" 👓":""}${cooperativo?" · 🤝 DE A DOS":""}</span><span>${VARIOS?"🎲 MEZCLA · RONDA "+ronda:"NIVEL "+ronda}</span><span class="tl-or-reloj" id="tlSpReloj">${Math.ceil(restante/1000)}</span></div>
        <div class="tl-sp-cuerpo">
          <div class="tl-sp-tablero${gira?" tl-sp-gira":""}${mask?" tl-sp-forma":""}" style="--n:${N}${gira?";animation-delay:-"+giro+"ms":""}">${celdas}</div>
          <aside class="tl-sp-panel"><small>TEMA</small><div class="tl-sp-tema">${esc(tema.nombre)}</div><div class="tl-sp-extra">${extras}</div>
            ${rev?`<div class="tl-sp-fin">${objetivos.every(w=>halladas[w])?"🎉 ¡Encontraron todas!":"⏱ ¡Tiempo! En rojo, las que faltaron"}</div>`:!giratoria?"":`<div class="tl-sp-muda"><i id="tlSpMuda" style="width:${(100*proxMuda/MUDA).toFixed(1)}%"></i><em>🌀 Las letras se mudan</em></div>`}
            <div class="tl-sp-lista">${objetivos.map(w=>{const h=halladas[w];return h?`<span class="tl-sp-ok" style="--c:${color[h.pid]}">${esc(w)}<small>${esc(nombreDe(T,h.pid))}</small></span>`:`<span class="${rev?"tl-sp-falto":""}">${rev?esc(w):verPal(w)}</span>`;}).join("")}</div>
            <div class="tl-sp-rank">${ranking}</div></aside></div>
        <p class="tl-or-ayuda">${rev?`${objetivos.every(x=>halladas[x])?"🎉 ¡Completa! ":!VARIOS&&prox===1&&ronda>1?"⏱ ¡Tiempo! Vuelven al nivel 1 · ":""}⏳ Ya viene ${VARIOS?"la ronda "+prox:"el nivel "+prox}: ${sig.p} palabras${sig.forma?" · tablero con forma":""}${sig.dib?" · con dibujos":""}${giratoria?" · se mudan cada "+sig.m+" s":""}`:"📱 En tu celular: deslizá el dedo sobre la palabra"+(dibujos?" · 🖼️ el dibujo es la pista":"")}</p></div>`;
      if(gira){const t=raiz.querySelector(".tl-sp-tablero");setTimeout(()=>{if(t)t.classList.remove("tl-sp-gira");},Math.max(0,1150-giro));}
    }
    function cel(){
      if(fase==="fin")return{pantalla:"fin",juego:"sopa",resumen:"Mirá el podio en la tele 🏆"};
      if(fase==="config")return{pantalla:"sopa",fase,quien:nombreDe(T,T.mando),guardado:nivelGuardado(),rondas:0};
      const hc=Object.values(halladas).filter(x=>x.cel).map(x=>({c:x.cel,col:color[x.pid]}));
      return{pantalla:"sopa",fase,ronda,rondas:0,cooperativo,experto:false,forma:forma?forma.nombre:"",giratoria,grande,tema:tema?tema.nombre:"",n:N,g:gen,grid:grid.join(""),hc,pal:objetivos.map(w=>[w,halladas[w]?nombreDe(T,halladas[w].pid):"",conDib.has(w)&&DIB[w]?DIB[w]:""]),pts:puntos,ult,
        rest:Math.round(restante),dur:durRonda,muda:giratoria&&fase==="jugando"?Math.round(proxMuda):null,MUDA};
    }
    return{accion,tic,pintar,cel,fin(){muerto=true;clearTimeout(timer);}};
  }
  /* ---------- Palabra Secreta en la tele (31/10/2026) ----------
     Tablero compartido: todos adivinan la MISMA palabra de 5 letras desde su celular (escribiendo o hablando).
     Cada intento aparece en la tele con su color y el nombre de quien lo dijo. Hay 6 intentos entre todos;
     el que la descubre suma (7 − fila) × 10 puntos. 3 palabras. */
  /* Palabra Secreta en la tele = mismas reglas que en el celular (29/11/2026, Vale: «la de la tele tiene 3 rondas y
     el cel no es así»). Niveles como palabra-secreta.js: intentos según el nivel (6, 5, 4 y desde el 4 solo 3; +1 con
     palabra larga), tableros de 6 y 7 letras desde el nivel 7, niveles de «repetí la primera palabra» (múltiplos de 3),
     ⏱ contrarreloj desde el 16 (1.ª letra de regalo y tiempo por intento), raya violeta «hay otra más» y 💡 pista
     (una gratis por palabra). Sacarla sube de nivel; si no, se juega otra palabra del mismo nivel. El nivel de la
     tele se guarda en la tele (gya_tele_palabra). Criterio de la tele: todos los celulares mandan palabras y el
     que la descubre suma puntos; el del control termina cuando quiere y sale el podio. */
  function juegoPalabra(T,actualizar){
    const COL=["#F5B301","#9B6BFF","#3DA5FF","#FF8A3D","#2ED18A","#E5197C","#37D6C0","#FFFFFF"];
    const jugadores=T.jug.map(j=>({pid:j.pid,n:j.n})),puntos={},color={};jugadores.forEach((j,i)=>{puntos[j.pid]=0;color[j.pid]=COL[i%COL.length];});
    const B5=typeof PALABRA_SECRETAS!=="undefined"?PALABRA_SECRETAS:["MATES"],B6=typeof PALABRA_SECRETAS_6!=="undefined"?PALABRA_SECRETAS_6:[],B7=typeof PALABRA_SECRETAS_7!=="undefined"?PALABRA_SECRETAS_7:[];
    const validas=typeof PALABRA_VALIDAS!=="undefined"?PALABRA_VALIDAS:new Set();
    const MAX=6,CLAVE="gya_tele_palabra";
    const intentosPermitidos=n=>Math.max(3,7-Math.min(n,4));
    const repeticionesDelNivel=n=>n>0&&n%3===0?(n%6===3?3:4):0;
    const relojDelNivel=n=>n>=16&&n%2===0&&n%3!==0;
    const largoDelNivel=n=>{if(n<6||n%3===0)return 5;if(n%3===1)return B6.length?6:5;return n%6===2&&B7.length?7:5;};
    const bancoDe=l=>l===6?B6:l===7?B7:B5;
    const esSecreta=w=>B5.includes(w)||B6.includes(w)||B7.includes(w);
    const NORM=t=>String(t||"").trim().toUpperCase().replace(/Ñ/g,"\u0001").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\u0001/g,"Ñ");
    const dics={};
    const diccionario=l=>{l=l.toLowerCase();if(!dics[l])dics[l]=fetch("assets/diccionario/es-"+l+".txt").then(r=>r.ok?r.text():null).then(t=>t==null?null:new Set(t.split("\n").map(NORM))).catch(()=>null);return dics[l];};
    const valeLarga=async w=>{if(esSecreta(w))return true;const d=await diccionario(w[0]);if(!d)return true;return d.has(w)||(w.endsWith("S")&&d.has(w.slice(0,-1)))||(w.endsWith("ES")&&d.has(w.slice(0,-2)));};
    const evaluar=(a,b)=>{const n=b.length,r=Array(n).fill("ausente"),s={};for(let i=0;i<n;i++){if(a[i]===b[i])r[i]="exacta";else s[b[i]]=(s[b[i]]||0)+1;}for(let i=0;i<n;i++)if(r[i]!=="exacta"&&s[a[i]]>0){r[i]="presente";s[a[i]]--;}return r;};
    const cuentas=t=>{const c={};for(const l of t||"")c[l]=(c[l]||0)+1;return c;};
    /* Raya violeta = «hay otra más» (igual que el celular). */
    function rayasFila(x){const r=new Set();if(!x||!x.w)return r;const obj=cuentas(objetivo),fila={};
      for(let i=0;i<x.w.length;i++)if(x.c[i]!=="ausente"){const l=x.w[i];fila[l]=(fila[l]||0)+1;}
      for(let i=0;i<x.w.length;i++){const l=x.w[i];if(x.c[i]!=="ausente"&&(obj[l]||0)>fila[l])r.add(i);}return r;}
    function letrasRepetidas(){const obj=cuentas(objetivo),max={},rep=new Set();
      for(const j of intentos){if(!j.w)continue;const f={};for(let i=0;i<j.w.length;i++)if(j.c[i]!=="ausente"){const l=j.w[i];f[l]=(f[l]||0)+1;max[l]=Math.max(max[l]||0,f[l]);}}
      for(const l in max)if((obj[l]||0)>max[l])rep.add(l);return rep;}
    /* 06/12/2026: solo = nivel del celular; de a varios = cada palabra de un nivel al azar (cualquier largo y reglas). */
    const soloNivP=nivelSoloTele(T,"palabra"),VARIOS=soloNivP===null;
    let nivel=soloNivP||1;const nivelReal=()=>nivel;
    const guardarNivel=()=>{if(!VARIOS)subirNivelCel(T,"palabra",nivel);};
    let objetivo="",max=MAX,reps=0,reloj=false,pistas=[],pistaUsada=false,intentos=[],fase="jugando",timer=null,muerto=false,ult={},ganador=null,validando=false;
    let relojResto=0,relojFila=-1,palabrasJugadas=0,sacadas=0,nivelInicial=nivel;
    const L=()=>objetivo.length||5;
    const segReloj=()=>L()===5?20:L()===6?25:30;
    /* Letras fijas en cada fila: la 1.ª en contrarreloj y las de la 💡 pista. */
    const fijas=()=>{const f=new Set(pistas);if(reloj)f.add(0);return[...f].sort((a,b)=>a-b);};
    function nueva(){
      if(VARIOS)nivel=1+Math.floor(Math.random()*30);
      const l=largoDelNivel(nivel),banco=bancoDe(l);let libres=banco;try{libres=Vistas.filtrar("palabra_tele",banco,x=>x);}catch(e){}
      objetivo=libres[Math.floor(Math.random()*libres.length)]||banco[0];try{Vistas.marcar("palabra_tele",objetivo);}catch(e){}
      reps=repeticionesDelNivel(nivel);reloj=!reps&&relojDelNivel(nivel);
      max=reps?MAX:reloj?5+(objetivo.length>5?1:0):intentosPermitidos(nivel)+(objetivo.length>5?1:0);
      intentos=[];ult={};ganador=null;pistas=[];pistaUsada=false;relojFila=-1;fase="jugando";palabrasJugadas++;
      if(palabrasJugadas>1)SND.turno();actualizar();}
    function cerrar(){fase="revela";actualizar();clearTimeout(timer);timer=setTimeout(()=>{if(!muerto)nueva();},5200);}
    function terminar(){fase="fin";clearTimeout(timer);
      const f=jugadores.map(j=>({n:nombreDe(T,j.pid),av:avDe(T,j.pid),v:puntos[j.pid]||0})).sort((a,b)=>b.v-a.v);const emp=f.length>1&&f[0].v===f[1].v;
      podioTele({juego:"PALABRA SECRETA",titulo:f.length<2?"¡"+String(f[0]?f[0].n:"").toUpperCase()+" SUMÓ "+(f[0]?f[0].v:0)+"!":emp?"¡EMPATE!":"¡GANÓ "+String(f[0].n).toUpperCase()+"!",
        sub:"Sacaron "+sacadas+" palabra"+(sacadas===1?"":"s")+(VARIOS?"":" · llegaron al nivel "+nivel),equipo:f.length<2,filas:f.map(x=>({n:x.n,av:x.av,pts:x.v+" pts"}))});actualizar();}
    function aviso(pid,ok,txt){ult[pid]={ok,t:Date.now(),txt};}
    async function intento(m){
      if(fase!=="jugando"||validando)return;const pid=m.pid;
      if(!(pid in puntos)){puntos[pid]=0;color[pid]=COL[Object.keys(color).length%COL.length];jugadores.push({pid,n:nombreDe(T,pid)});}
      let w=NORM(m.txt).replace(/[^A-ZÑ]/g,"");const n=L();
      /* Las letras fijas (contrarreloj / pista) se completan solas si el celular no las puso. */
      const fx=fijas();if(fx.length&&w.length===n-fx.length){const a=[...w];fx.forEach(i=>a.splice(i,0,objetivo[i]));w=a.join("");}
      if(w.length!==n){aviso(pid,false,"Tiene que tener "+n+" letras");actualizar();return;}
      const mal=fx.find(i=>w[i]!==objetivo[i]);if(mal!=null){aviso(pid,false,"En el lugar "+(mal+1)+" va la "+objetivo[mal]);actualizar();return;}
      if(reps&&intentos.length>0&&intentos.length<reps&&w!==intentos[0].w){aviso(pid,false,"Reto: tienen que repetir "+intentos[0].w);SND.mal();actualizar();return;}
      if(!(reps&&intentos.length<reps)&&intentos.some(x=>x.w===w)){aviso(pid,false,"«"+w+"» ya la probaron");actualizar();return;}
      if(n===5){if(!validas.has(w)&&!B5.includes(w)){aviso(pid,false,"«"+w+"» no está en el diccionario");SND.mal();actualizar();return;}}
      else{validando=true;const ok=await valeLarga(w);validando=false;if(muerto||fase!=="jugando")return;if(!ok){aviso(pid,false,"«"+w+"» no está en el diccionario");SND.mal();actualizar();return;}}
      const c=evaluar(w,objetivo);intentos.push({w,c,pid,t:Date.now()});aviso(pid,true,"¡Mandaste "+w+"!");
      if(w===objetivo){ganador=pid;const pts=(max+1-intentos.length)*10;puntos[pid]+=pts;sacadas++;nivel++;guardarNivel();
        aviso(pid,true,"¡La descubriste! +"+pts);SND.ok();setTimeout(()=>sfx("aplausos"),600);cerrar();return;}
      SND.turno();if(intentos.length>=max){SND.mal();cerrar();return;}actualizar();}
    function usarPista(){
      if(fase!=="jugando"||pistaUsada)return;
      const verdes=new Set(fijas());intentos.forEach(x=>x.c.forEach((v,i)=>{if(v==="exacta")verdes.add(i);}));
      const libres=[...Array(L()).keys()].filter(i=>!verdes.has(i));if(!libres.length)return;
      pistas.push(libres[Math.floor(Math.random()*libres.length)]);pistaUsada=true;SND.arranca();actualizar();}
    function accion(m){
      if(m.a==="otra"&&fase==="fin"&&m.pid===T.mando){T.otra();return;}
      if(m.a==="ps_intento"){intento(m);return;}
      if(m.a==="ps_pista"&&m.pid===T.mando){usarPista();return;}
      if(m.a==="ps_saltar"&&m.pid===T.mando&&fase==="jugando"){cerrar();return;}
      if(m.a==="ps_terminar"&&m.pid===T.mando&&fase!=="fin"){terminar();return;}
    }
    let ultSeg=-1;
    function tic(dt){
      if(fase!=="jugando"||!reloj||validando)return;
      const tot=segReloj()*1000;if(relojFila!==intentos.length){relojFila=intentos.length;relojResto=tot;}
      const antes=relojResto;relojResto-=dt;ticFinal(antes,relojResto);
      if(relojResto<=0){intentos.push({w:"",c:Array(L()).fill("ausente"),pid:null,tiempo:true,t:Date.now()});SND.tiempo();
        if(intentos.length>=max){cerrar();return;}relojFila=intentos.length;relojResto=tot;actualizar();return;}
      const sg=Math.ceil(relojResto/1000);if(sg!==ultSeg){ultSeg=sg;actualizar();}
    }
    const teclas=()=>{const e={};intentos.forEach(x=>[...x.w].forEach((l,i)=>{const v=x.c[i],o=e[l];if(!o||({ausente:0,presente:1,exacta:2})[v]>({ausente:0,presente:1,exacta:2})[o])e[l]=v;}));return e;};
    const reto=()=>reps?(intentos.length<reps?(intentos.length?`🔁 Reto: repetir <b>${esc(intentos[0].w)}</b> ${reps-intentos.length} ${reps-intentos.length===1?"vez":"veces"} más`:`🔁 Reto: la primera palabra se repite ${reps} veces`):"🔁 Reto cumplido: ¡a adivinar!"):reloj?`⏱ Contrarreloj: ${segReloj()} s por intento · la 1.ª letra va de regalo`:"";
    function pintar(raiz){
      if(!objetivo){raiz.innerHTML=`<div class="tl-centro"><h1>Preparando…</h1></div>`;return;}
      const rev=fase==="revela"||fase==="fin",te=teclas(),rep=letrasRepetidas(),n=L(),fx=fijas(),nuevo=intentos.length&&Date.now()-intentos[intentos.length-1].t<900;
      const filas=Array.from({length:max},(_,f)=>{const x=intentos[f];
        if(x){const ry=rayasFila(x);return`<div class="tl-ps-fila${nuevo&&f===intentos.length-1?" tl-ps-nueva":""}">${x.tiempo?Array.from({length:n},()=>`<span class="tl-ps-ausente">⏱</span>`).join(""):[...x.w].map((l,i)=>`<span class="tl-ps-${x.c[i]}${ry.has(i)?" tl-ps-raya":""}" style="--d:${i*.12}s">${l}</span>`).join("")}<em style="--c:${color[x.pid]||"#fff"}">${x.tiempo?"⏱ tiempo":esc(nombreDe(T,x.pid))}</em></div>`;}
        const actual=f===intentos.length&&fase==="jugando";
        return`<div class="tl-ps-fila">${Array.from({length:n},(_,i)=>actual&&fx.includes(i)?`<span class="tl-ps-exacta">${objetivo[i]}</span>`:"<span></span>").join("")}<em></em></div>`;}).join("");
      const ranking=[...jugadores].sort((a,b)=>puntos[b.pid]-puntos[a.pid]).map(j=>`<span style="--c:${color[j.pid]}"><i></i>${esc(nombreDe(T,j.pid))} <b>${puntos[j.pid]}</b></span>`).join("");
      const tot=segReloj()*1000,rr=relojFila===intentos.length?Math.max(0,relojResto):tot;
      raiz.innerHTML=`<div class="tl-ps tl-ps-l${n}"><img class="tl-or-fondo" src="presentacion-y-locucion-extensiones/Giro/estudios/Giro_estudio_principal_16x9.webp" alt="">
        <div class="tl-or-top"><span>🟩 PALABRA SECRETA</span><span>${VARIOS?"🎲 MEZCLA":"NIVEL "+(nivel-(ganador?1:0))}${n>5?" · "+n+" LETRAS":""}</span><span>${Math.max(0,max-intentos.length)} intento${max-intentos.length===1?"":"s"}</span></div>
        <div class="tl-ps-cuerpo"><div class="tl-ps-tablero">${reloj&&fase==="jugando"?`<div class="tl-ps-reloj${rr<=5000?" tl-ps-apurado":""}"><i style="width:${rr/tot*100}%"></i><b>⏱ ${Math.ceil(rr/1000)} s</b></div>`:""}${filas}</div>
          <aside class="tl-ps-panel">${rev?`<div class="tl-ps-fin">${ganador?`🎉 ¡La descubrió <b>${esc(nombreDe(T,ganador))}</b>!${VARIOS?"":`<br><small>¡Pasan al nivel ${nivel}!</small>`}`:"😮 ¡Nadie la sacó!<br><small>Otra palabra del mismo nivel</small>"}<div class="tl-ps-sol">${objetivo.split("").map(l=>`<span>${l}</span>`).join("")}</div></div>`
            :`<p class="tl-ps-ayuda">📱 Escribí o decí una palabra de <b>${n} letras</b> en tu celular</p>${reto()?`<p class="tl-ps-reto">${reto()}</p>`:""}${pistas.length?`<p class="tl-ps-reto">💡 Pista: ${fx.length?Array.from({length:n},(_,i)=>fx.includes(i)?objetivo[i]:"_").join(" "):""}</p>`:""}`}
            <div class="tl-ps-teclado">${["QWERTYUIOP","ASDFGHJKLÑ","ZXCVBNM"].map(f=>`<div>${[...f].map(l=>`<span class="tl-ps-t-${te[l]||"nada"}${rep.has(l)?" tl-ps-raya":""}">${l}</span>`).join("")}</div>`).join("")}</div>
            <div class="tl-sp-rank">${ranking}</div></aside></div>
        <p class="tl-or-ayuda">🟩 en su lugar · 🟨 está pero en otro lugar · ⬛ no está · <span class="tl-ps-raya-ley">raya violeta</span>: hay otra más</p></div>`;
    }
    function cel(){
      if(fase==="fin")return{pantalla:"fin",juego:"palabra",resumen:"Mirá el podio en la tele 🏆"};
      const fx=fijas(),tot=segReloj()*1000,rr=relojFila===intentos.length?Math.max(0,relojResto):tot;
      return{pantalla:"palabra",fase,nivel:nivel-(ganador?1:0),largo:L(),max,reto:reto().replace(/<[^>]+>/g,""),reloj:reloj&&fase==="jugando"?Math.ceil(rr/1000):0,
        fijas:fx.length?Array.from({length:L()},(_,i)=>fx.includes(i)?objetivo[i]:"_").join(""):"",pista:!pistaUsada&&fase==="jugando",
        intentos:intentos.map(x=>({w:x.w,c:x.c,n:x.tiempo?"⏱":nombreDe(T,x.pid),r:[...rayasFila(x)]})),pts:puntos,ult,sol:fase==="revela"?objetivo:"",ganador:ganador?nombreDe(T,ganador):""};
    }
    nueva();
    return{accion,pintar,cel,tic,fin(){muerto=true;clearTimeout(timer);}};
  }

  /* ---------- Memoria en Giro en la tele (31/10/2026) ----------
     Por turnos: el que juega da vuelta 2 cartas desde su celular (que muestra el mismo tablero que la tele).
     Si es par, suma y sigue; si no, le toca al siguiente. Cada 3 fallos el tablero GIRA: las pendientes
     se muestran 2 s y se mezclan. Al empezar se ven todas unos segundos para memorizar. */
  /* Memoria en Giro en la tele = reglas del celular (29/11/2026, Vale): niveles de memoria-en-giro.js (3, 4, 6 y 8
     pares; desde el 5 menos tiempo y giros más seguidos), reloj por nivel, cada fallo resta 3 s, el tablero gira
     solo cada tantos segundos (3 giros con pista: después de girar se ven otra vez las pendientes), par = 60 + 15
     por racha y el tiempo que sobra suma ×4. Si se acaba el tiempo se repite el nivel. Nivel guardado en la tele.
     Criterio de la tele: de a 1 o 2 tocan todos; de a 3 o más, por turnos (el turno pasa al fallar).
     (Antes la tele tenía su propio juego con bombas y cartas parecidas: se cambió para que sea igual al celular.) */
  function juegoMemoria(T,actualizar){
    const SIM=typeof MEMORIA_GIRO_SIMBOLOS!=="undefined"?MEMORIA_GIRO_SIMBOLOS:["🌟","🦋","🍓","🐚","🌈","🎈","🍋","🐝","🌻","🐬"];
    const NIVS=typeof MEMORIA_GIRO_NIVELES!=="undefined"?MEMORIA_GIRO_NIVELES:{1:{pares:3,columnas:3,segundos:45,vista:3.5,vistaGiro:2.5,giro:18},2:{pares:4,columnas:4,segundos:50,vista:3.8,vistaGiro:2.8,giro:16},3:{pares:6,columnas:4,segundos:65,vista:4.5,vistaGiro:3,giro:15},4:{pares:8,columnas:4,segundos:80,vista:5,vistaGiro:3.2,giro:14}};
    const GIROS=typeof MEMORIA_GIRO_GIROS!=="undefined"?MEMORIA_GIRO_GIROS:3,CLAVE="gya_tele_memoria";
    const cfgNivel=n=>NIVS[n]||{pares:8,columnas:4,segundos:Math.max(55,80-(n-4)*3),vista:Math.max(3.5,5-(n-4)*.2),vistaGiro:3.2,giro:Math.max(9,14-(n-4))};
    const orden=T.jug.map(j=>j.pid),cooperativo=orden.length<=2;
    const COL=["#F5B301","#9B6BFF","#3DA5FF","#FF8A3D","#2ED18A","#E5197C","#37D6C0","#FFFFFF"],color={};orden.forEach((p,i)=>color[p]=COL[i%COL.length]);
    const pares={},puntos={};orden.forEach(p=>{pares[p]=0;puntos[p]=0;});
    let nivel=1;try{nivel=Math.max(1,parseInt(JSON.parse(localStorage.getItem(CLAVE)||"{}").nivel,10)||1);}catch(e){}const nivCel=nivelSoloTele(T,"memoria");if(nivCel)nivel=nivCel;
    let C=cfgNivel(nivel),cartas=[],fase="vista",turno=0,abiertas=[],racha=0,girosRest=GIROS,muerto=false,aviso=null,encontrados=0,superados=0;
    let vistaMs=0,tiempoMs=0,giroMs=0,falloMs=0,animMs=0,recuerdoMs=0,bannerMs=0,ultSeg=-1;
    const pendientes=()=>cartas.filter(c=>!c.de).length;
    const puedeGirar=()=>girosRest>0&&pendientes()>=4;
    function armarNivel(){C=cfgNivel(nivel);const el=mezclar(SIM.slice()).slice(0,C.pares);
      cartas=mezclar(el.flatMap((s,i)=>[{s,par:i,id:i*2,de:null},{s,par:i,id:i*2+1,de:null}]));
      abiertas=[];racha=0;girosRest=GIROS;encontrados=0;vistaMs=C.vista*1000;tiempoMs=C.segundos*1000;giroMs=C.giro*1000;fase="vista";aviso=null;actualizar();}
    function avisar(txt){aviso={txt,t:Date.now()};}
    function siguiente(){if(cooperativo)return;turno=(turno+1)%orden.length;avisar("🔄 Le toca a "+nombreDe(T,orden[turno]));}
    function ganar(pid){const bonus=Math.ceil(tiempoMs/1000)*4;puntos[pid]+=bonus;superados++;nivel++;try{localStorage.setItem(CLAVE,JSON.stringify({nivel}));}catch(e){}if(nivCel)subirNivelCel(T,"memoria",nivel);
      avisar("🎉 ¡Todos los pares! +"+bonus+" por el tiempo que sobró");fase="nivel";bannerMs=3800;sfx("aplausos");actualizar();}
    function perder(){fase="perdido";bannerMs=3800;abiertas=[];racha=0;SND.tiempo();actualizar();}
    function elegirCarta(m){
      if(fase!=="juego"||(cooperativo?!orden.includes(m.pid):m.pid!==orden[turno]))return;const i=Number(m.i);
      if(!(i>=0&&i<cartas.length)||cartas[i].de||abiertas.includes(i)||abiertas.length>=2)return;
      if(cooperativo)turno=orden.indexOf(m.pid);const pid=orden[turno];
      abiertas.push(i);if(abiertas.length<2){SND.tic();actualizar();return;}
      const[a,b]=abiertas;
      if(cartas[a].par===cartas[b].par){cartas[a].de=cartas[b].de=pid;pares[pid]++;encontrados++;racha++;const premio=60+racha*15;puntos[pid]+=premio;abiertas=[];SND.ok();
        avisar("✨ ¡Par para "+nombreDe(T,pid)+"! +"+premio+(racha>1?" · racha de "+racha:""));
        if(encontrados===C.pares){ganar(pid);return;}actualizar();return;}
      fase="fallo";racha=0;falloMs=850;tiempoMs=Math.max(0,tiempoMs-3000);SND.mal();avisar("No son iguales · −3 s");actualizar();
    }
    function terminar(){fase="fin";
      const f=orden.map(p=>({n:nombreDe(T,p),av:avDe(T,p),v:puntos[p]||0,pr:pares[p]||0})).sort((a,b)=>b.v-a.v);const emp=f.length>1&&f[0].v===f[1].v;
      podioTele({juego:"MEMORIA EN GIRO",titulo:f.length<2?"¡"+superados+" NIVEL"+(superados===1?"":"ES")+" SUPERADO"+(superados===1?"":"S")+"!":emp?"¡EMPATE!":"¡GANÓ "+String(f[0].n).toUpperCase()+"!",
        sub:"Llegaron al nivel "+nivel+" · 60 por par, más racha y tiempo que sobra",equipo:f.length<2,filas:f.map(x=>({n:x.n,av:x.av,pts:x.v+" pts · "+x.pr+" pares"}))});actualizar();}
    function tic(dt){
      if(fase==="fin"||muerto)return;
      if(fase==="nivel"||fase==="perdido"){bannerMs-=dt;if(bannerMs<=0)armarNivel();return;}
      if(fase==="vista"){vistaMs-=dt;if(vistaMs<=0){fase="juego";SND.turno();avisar(cooperativo?"🎮 ¡Busquen los pares!":"🎮 Juega "+nombreDe(T,orden[turno]));actualizar();}else segundo(vistaMs);return;}
      if(fase==="giro"){animMs-=dt;if(animMs<=0){const idx=cartas.map((c,i)=>c.de?-1:i).filter(i=>i>=0),ant=idx.map(i=>cartas[i]);let nu=mezclar(ant);
          if(nu.length>1&&nu.every((c,k)=>c.id===ant[k].id))nu.push(nu.shift());idx.forEach((i,k)=>cartas[i]=nu[k]);
          fase="recuerdo";recuerdoMs=C.vistaGiro*1000;giroMs=C.giro*1000;avisar("👀 ¡Miren dónde quedaron! Quedan "+girosRest+" giros");actualizar();}return;}
      if(fase==="recuerdo"){recuerdoMs-=dt;if(recuerdoMs<=0){fase="juego";actualizar();}else segundo(recuerdoMs);return;}
      if(fase==="juego"||fase==="fallo"){
        const antes=tiempoMs;tiempoMs=Math.max(0,tiempoMs-dt);ticFinal(antes,tiempoMs);if(puedeGirar())giroMs-=dt;
        if(fase==="fallo"){falloMs-=dt;if(falloMs<=0){abiertas=[];fase="juego";siguiente();actualizar();}}
        if(tiempoMs<=0){perder();return;}
        if(fase==="juego"&&puedeGirar()&&giroMs<=0){girosRest--;abiertas=[];fase="giro";animMs=850;avisar("🌀 ¡EL TABLERO GIRA!");SND.turno();actualizar();return;}
        segundo(tiempoMs);}
    }
    function segundo(ms){const sg=Math.ceil(ms/1000);if(sg!==ultSeg){ultSeg=sg;actualizar();}}
    function accion(m){
      if(m.a==="otra"&&fase==="fin"&&m.pid===T.mando){T.otra();return;}
      if(m.a==="mg_carta"){elegirCarta(m);return;}
      if(m.a==="mg_terminar"&&m.pid===T.mando&&fase!=="fin"){terminar();return;}
    }
    const visible=(c,i)=>fase==="vista"||fase==="recuerdo"||fase==="perdido"||!!c.de||abiertas.includes(i);
    function pintar(raiz){
      const ranking=orden.map((p,k)=>`<span class="${!cooperativo&&k===turno&&fase!=="fin"?"tl-mg-ahora":""}" style="--c:${color[p]}"><i></i>${!cooperativo&&k===turno&&fase!=="fin"?"🎮 ":""}${esc(nombreDe(T,p))} <b>${puntos[p]}</b></span>`).join("");
      const msg=fase==="vista"?"👀 ¡Memoricen! Se tapan en "+Math.max(1,Math.ceil(vistaMs/1000))+" s":fase==="giro"?"🌀 ¡Giran solo las pendientes!":fase==="recuerdo"?"👀 Miren de nuevo: "+Math.max(1,Math.ceil(recuerdoMs/1000))+" s":aviso&&Date.now()-aviso.t<2600?aviso.txt:cooperativo?"🎮 ¡Busquen los pares!":"🎮 Juega "+nombreDe(T,orden[turno]);
      const COLS=C.columnas,filas=Math.ceil(cartas.length/COLS),tam=Math.min(17,(70-(filas-1)*1.4)/filas,(58-(COLS-1)*1.4)/COLS*1.778);
      const tot=C.segundos*1000,barra=fase==="vista"?100:Math.max(0,tiempoMs/tot*100);
      const cartel=fase==="nivel"?`<div class="tl-mg-nivel"><b>🎉 ¡NIVEL ${nivel-1} SUPERADO!</b><span>Ahora: nivel ${nivel} · ${cfgNivel(nivel).pares} pares · ${cfgNivel(nivel).segundos} s</span>${aviso?`<em>${esc(aviso.txt)}</em>`:""}</div>`
        :fase==="perdido"?`<div class="tl-mg-nivel"><b>⏰ ¡SE TERMINÓ EL TIEMPO!</b><span>Encontraron ${encontrados} de ${C.pares} pares · otra ronda del nivel ${nivel}</span></div>`:"";
      raiz.innerHTML=`<div class="tl-mg"><img class="tl-or-fondo" src="presentacion-y-locucion-extensiones/Giro/estudios/Giro_estudio_principal_16x9.webp" alt="">
        <div class="tl-or-top"><span>🃏 MEMORIA EN GIRO</span><span>🔼 Nivel ${nivel-(fase==="nivel"?1:0)} · ${encontrados}/${C.pares} pares</span><span>🌀 ${puedeGirar()&&(fase==="juego"||fase==="fallo")?"gira en "+Math.max(0,Math.ceil(giroMs/1000))+" s":girosRest?"ya no gira":"sin más giros"} · ${girosRest} con pista</span></div>
        <div class="tl-mg-cuerpo"><div class="tl-mg-tablero${fase==="giro"?" tl-mg-girando":""}" style="--cols:${COLS};--tam:${tam.toFixed(2)}vh">${cartas.map((c,i)=>`<div class="tl-mg-carta${visible(c,i)?" tl-mg-abierta":""}${c.de?" tl-mg-par":""}${fase==="fallo"&&abiertas.includes(i)?" tl-mg-mal":""}" style="${c.de?"--c:"+color[c.de]:""}"><span class="tl-mg-dorso">?</span><span class="tl-mg-cara">${c.s}</span></div>`).join("")}</div>
          <aside class="tl-mg-panel"><div class="tl-mg-msg">${esc(msg)}</div><div class="tl-mg-reloj" id="tlMgReloj">⏱ ${Math.ceil((fase==="vista"?tot:tiempoMs)/1000)} s</div><div class="tl-mg-barra"><i style="width:${barra}%"></i></div><div class="tl-sp-rank tl-mg-rank">${ranking}</div></aside></div>
        <p class="tl-or-ayuda">${cooperativo?"📱 Tocan cartas desde el celular · cada fallo resta 3 s":"📱 El que juega toca dos cartas en su celular · par = sigue · fallo = −3 s y pasa el turno"}</p>${cartel}</div>`;
    }
    function cel(){
      if(fase==="fin")return{pantalla:"fin",juego:"memoria",resumen:"Mirá el podio en la tele 🏆"};
      return{pantalla:"memoria",fase:fase==="recuerdo"?"vista":fase==="perdido"?"nivel":fase,nivel:nivel-(fase==="nivel"?1:0),cols:C.columnas,cooperativo,turno:orden[turno],nombreTurno:nombreDe(T,orden[turno]),seg:Math.ceil(tiempoMs/1000),
        cartas:cartas.map((c,i)=>visible(c,i)?{s:c.s,de:c.de?color[c.de]:"",ab:abiertas.includes(i)}:null),pares,puntos,giro:GIROS-girosRest,sel:-1,aviso:""};
    }
    armarNivel();
    return{accion,pintar,cel,tic,fin(){muerto=true;}};
  }

  /* ---------- Memoria del Guardián en la tele (01/12/2026, Gonzalo: reemplaza a Memoria en Giro en la tele) ----------
     Idea del video de Gonzalo: pantalla partida, un guardián (el mate y la roca) levanta un cartel con un objeto y el
     equipo tiene que encontrar la carta que lo esconde. Tu animal camina hasta la carta y la levanta.
     De a 1: niveles (6 a 12 cartas, menos tiempo para memorizar; del 8 en adelante se cambian 2 cartas tras cada
     acierto), guardado en gya_tele_memoria_guardian. De a 2 o más: dos equipos (rosa y turquesa) a la vez; dentro del
     equipo juega uno por vez y el turno pasa al compañero cuando le erra. El del control elige cuántas cartas (4 a 12).
     Gana el primero en ganar 2 rondas. Arte: assets/memoria-guardian (Ideogram). Memoria en Giro queda en juegoMemoria. */
  const GD_A="assets/memoria-guardian/";
  const GD_OBJ=["mate","termo","alfajor","tortafrita","choclo","timbre","sombrilla","pelota","guitarra","empanada","tamboril","sol"];
  const GD_NOM={mate:"Mate",termo:"Termo",alfajor:"Alfajor",tortafrita:"Torta frita",choclo:"Choclo",timbre:"Timbre",sombrilla:"Sombrilla",pelota:"Pelota",guitarra:"Guitarra",empanada:"Empanada",tamboril:"Tamboril",sol:"Sol"};
  const GD_GUARD=[{img:"guardian-mate",m:[.003,.002,.994,.503,.752]},{img:"guardian-piedra",m:[.177,.002,.633,.281,.817]}];
  const GD_ANIM=[["carpincho","hornero","nandu"],["perro","tortuga","nandu"]];
  const GD_NIV=[null,{n:6,c:3,m:4},{n:6,c:3,m:3},{n:8,c:4,m:4},{n:8,c:4,m:3},{n:10,c:5,m:4},{n:10,c:5,m:3},{n:12,c:4,m:5},{n:12,c:4,m:4,mez:1},{n:12,c:4,m:3,mez:1},{n:12,c:4,m:2,mez:1}];
  const gdConf=n=>{n=Math.max(4,Math.min(12,Math.round(n)||8));return{n,c:n<=4?2:n<=6?3:n<=8?4:n<=10?5:4,m:Math.round(2+n*.33)};};
  function juegoGuardian(T,actualizar){
    const CLAVE="gya_tele_memoria_guardian";
    /* 24/12/2026 (Gonzalo: «Memoria del Guardián: poder seleccionar las cartas con el control»): sin celulares juega la tele («tv»). */
    const jug=T.jug.length?T.jug.map(j=>j.pid):["tv"],solo=jug.length<2;
    let nivel=1;try{nivel=Math.min(GD_NIV.length-1,Math.max(1,parseInt(JSON.parse(localStorage.getItem(CLAVE)||"{}").nivel,10)||1));}catch(e){}
    const eqs=(solo?[jug]:[jug.filter((p,i)=>i%2===0),jug.filter((p,i)=>i%2===1)]).map((miembros,i)=>({i,miembros,turno:0,puntos:0,errores:0}));
    const eqDe={};eqs.forEach(e=>e.miembros.forEach((p,k)=>eqDe[p]={e:e.i,k}));
    const nomEq=e=>solo?nombreDe(T,e.miembros[0]):e.miembros.length===1?nombreDe(T,e.miembros[0]):"Equipo "+(e.i?"turquesa":"rosa");
    let fase=solo?"vista":"config",cartasSel=8,ronda=0,R=null,vistaMs=0,bannerMs=0,muerto=false,ganador=null,ultSeg=-1,tRonda=0,superados=0;
    function armarRonda(){R=solo?GD_NIV[nivel]:gdConf(cartasSel);const objs=mezclar(GD_OBJ).slice(0,R.n),orden=mezclar(objs);
      eqs.forEach(e=>Object.assign(e,{cartas:mezclar(objs),orden,paso:0,hechas:[],abierta:-1,mal:-1,bloqMs:0,anda:null,pos:{x:(R.c-1)/2,y:Math.ceil(R.n/R.c)},aviso:""}));
      ronda++;fase="vista";vistaMs=R.m*1000+1400;tRonda=0;ganador=null;SND.turno();actualizar();}
    const filas=()=>Math.ceil(R.n/R.c);
    function elegirCarta(m){
      if(fase!=="juego")return;const d=eqDe[m.pid];if(!d)return;const e=eqs[d.e];
      if(e.miembros[e.turno]!==m.pid||e.anda||e.bloqMs>0)return;const k=Number(m.i);
      if(!(k>=0&&k<e.cartas.length)||e.hechas.includes(k))return;
      const dest={x:k%R.c,y:Math.floor(k/R.c)},dist=Math.hypot(dest.x-e.pos.x,dest.y-e.pos.y);
      const ms=Math.round(700+dist*450);e.anda={k,ms,rest:ms,desde:{...e.pos}};e.pos=dest;actualizar();}
    function llegar(e){const k=e.anda.k;e.anda=null;e.abierta=k;
      if(e.cartas[k]===e.orden[e.paso]){SND.ok();e.hechas.push(k);e.abierta=-1;e.paso++;e.aviso="ok";
        if(e.paso>=e.orden.length){ganaRonda(e);return;}e.bloqMs=500;if(solo&&R.mez)mezclarDos(e);}
      else{SND.mal();e.errores++;e.mal=k;e.bloqMs=1100;e.aviso="mal";}
      actualizar();}
    function mezclarDos(e){const libres=e.cartas.map((o,k)=>k).filter(k=>!e.hechas.includes(k));if(libres.length<3)return;const[a,b]=mezclar(libres);[e.cartas[a],e.cartas[b]]=[e.cartas[b],e.cartas[a]];e.cambio=[a,b,Date.now()];}
    function ganaRonda(e){ganador=e.i;e.puntos++;fase="ronda";bannerMs=3200;sfx("aplausos");
      if(solo){superados++;if(nivel<GD_NIV.length-1)nivel++;try{localStorage.setItem(CLAVE,JSON.stringify({nivel}));}catch(x){}}
      actualizar();}
    function terminar(){fase="fin";
      const f=eqs.map(e=>({n:solo?nombreDe(T,e.miembros[0]):e.miembros.map(p=>nombreDe(T,p)).join(" y "),av:avDe(T,e.miembros[0]),p:e.puntos,er:e.errores})).sort((a,b)=>b.p-a.p);
      podioTele({juego:"MEMORIA DEL GUARDIÁN",titulo:solo?"¡"+superados+" NIVEL"+(superados===1?"":"ES")+" SUPERADO"+(superados===1?"":"S")+"!":f[0].p===f[1].p?"¡EMPATE!":"¡GANÓ "+String(f[0].n).toUpperCase()+"!",
        sub:solo?"Llegaste al nivel "+nivel:"Al mejor de 3 rondas",equipo:solo,filas:f.map(x=>({n:x.n,av:x.av,pts:(solo?superados+" niveles":x.p+" ronda"+(x.p===1?"":"s"))+" · "+x.er+" errores"}))});actualizar();}
    function tic(dt){
      if(muerto||fase==="fin"||fase==="config")return;
      if(fase==="vista"){vistaMs-=dt;if(vistaMs<=0){fase="juego";SND.arranca();actualizar();}else{const s=Math.ceil(vistaMs/1000);if(s!==ultSeg){ultSeg=s;actualizar();}}return;}
      if(fase==="ronda"){bannerMs-=dt;if(bannerMs<=0){if(solo){armarRonda();return;}if(eqs.some(e=>e.puntos>=2)){terminar();return;}armarRonda();}return;}
      if(fase!=="juego")return;tRonda+=dt;let cambio=false;
      eqs.forEach(e=>{
        if(e.anda){e.anda.rest-=dt;if(e.anda.rest<=0){llegar(e);cambio=true;}if(fase!=="juego")return;}
        if(e.bloqMs>0){e.bloqMs-=dt;if(e.bloqMs<=0){e.bloqMs=0;if(e.mal>=0){e.mal=-1;e.abierta=-1;if(e.miembros.length>1){e.turno=(e.turno+1)%e.miembros.length;}}e.aviso="";cambio=true;}}});
      const s=Math.floor(tRonda/1000);if(solo&&s!==ultSeg){ultSeg=s;cambio=true;}
      if(cambio)actualizar();}
    function accion(m){
      if(m.a==="otra"&&fase==="fin"&&m.pid===T.mando){T.otra();return;}
      if(m.a==="gd_cartas"&&fase==="config"&&m.pid===T.mando){cartasSel=gdConf(Number(m.n)).n;armarRonda();return;}
      if(m.a==="gd_carta"){elegirCarta(m);return;}
      if(m.a==="gd_terminar"&&m.pid===T.mando&&fase!=="fin"){terminar();return;}
    }
    /* ---- Tele: escenario fijo de 1920×1080 escalado; se arma una vez por ronda y después solo se actualiza
       (así los animales caminan con transición y no saltan en cada repintado). ---- */
    let armado="";
    function pintar(raiz){
      const W=1920,H=1080,esc2=Math.min(innerWidth/W,innerHeight/H);
      if(fase==="config"){armado="";raiz.innerHTML=`<div class="tl-gd tl-gd-menu" style="background-image:linear-gradient(#120a2466,#120a24aa),url(${GD_A}fondo-menu.webp)"><img class="tl-gd-logo" src="${GD_A}logo.webp" alt="Memoria del Guardián">
        <div class="tl-gd-eqs">${eqs.map(e=>`<div class="tl-gd-eqm tl-gd-e${e.i}"><b>${esc(nomEq(e))}</b>${e.miembros.map((p,k)=>`<span><img src="${GD_A}e${GD_ANIM[e.i][k%3]}0.webp" alt="">${esc(nombreDe(T,p))}</span>`).join("")}</div>`).join("")}</div>
        <p class="tl-gd-ayuda">🎮 ${esc(nombreDe(T,T.mando))} elige en su celular cuántas cartas</p></div>`;return;}
      if(fase==="fin"){armado="";raiz.innerHTML=`<div class="tl-gd tl-gd-menu" style="background-image:url(${GD_A}fondo-menu.webp)"><img class="tl-gd-logo" src="${GD_A}logo.webp" alt=""></div>`;return;}
      const key=ronda+"|"+eqs.length;
      if(armado!==key){armado=key;
        raiz.innerHTML=`<div class="tl-gd"><div class="tl-gd-lienzo" style="width:${W}px;height:${H}px;transform:translate(-50%,-50%) scale(${esc2})"><div class="tl-gd-escena tl-gd-n${eqs.length}">${eqs.map(e=>{const G=GD_GUARD[e.i%2],M=G.m;
          return `<div class="tl-gd-panel tl-gd-p${e.i}" data-e="${e.i}"><div class="tl-gd-fondo" style="background-image:url(${GD_A}escenario.webp)"></div>
            <div class="tl-gd-cab"><span>${esc(nomEq(e))}</span><b class="tl-gd-pts"></b></div><div class="tl-gd-turno"></div><div class="tl-gd-prog"></div>
            <div class="tl-gd-guard" style="aspect-ratio:${M[4]}"><img src="${GD_A}${G.img}.webp" alt=""><div class="tl-gd-cartel" style="left:${(M[0]+M[2]/2)*100}%;top:${(M[1]+M[3])*100}%;width:max(150px,${M[2]*100}%);height:max(120px,${M[3]*100}%)"><img alt=""><span>?</span></div></div>
            <div class="tl-gd-msj"></div>
            <div class="tl-gd-grilla" style="grid-template-columns:repeat(${R.c},1fr)">${e.cartas.map((o,k)=>`<div class="tl-gd-carta tl-gd-arriba" data-k="${k}"><div class="tl-gd-cara tl-gd-frente"><img src="${GD_A}o-${o}.webp" alt=""></div><div class="tl-gd-cara tl-gd-dorso"></div></div>`).join("")}</div>
            <img class="tl-gd-bicho" alt=""></div>`;}).join("")}</div>
          <div class="tl-gd-banner"></div><div class="tl-gd-reloj"></div></div></div>`;
        eqs.forEach(e=>{const b=raiz.querySelector(`.tl-gd-p${e.i} .tl-gd-bicho`);b.style.transition="none";ponerBicho(raiz,e,b,e.pos);b._an=GD_ANIM[e.i][e.turno%3];b.src=GD_A+"e"+b._an+"0.webp";});
      }
      const lz=raiz.querySelector(".tl-gd-lienzo");if(lz)lz.style.transform=`translate(-50%,-50%) scale(${esc2})`;
      const verTodo=fase==="vista";
      eqs.forEach(e=>{const p=raiz.querySelector(`.tl-gd-p${e.i}`);if(!p)return;
        p.querySelectorAll(".tl-gd-carta").forEach(c=>{const k=+c.dataset.k;c.querySelector(".tl-gd-frente img").src=GD_A+"o-"+e.cartas[k]+".webp";
          c.classList.toggle("tl-gd-arriba",verTodo||e.hechas.includes(k)||e.abierta===k);c.classList.toggle("tl-gd-hecha",e.hechas.includes(k));c.classList.toggle("tl-gd-mal",e.mal===k);
          if(e.cambio&&e.cambio.includes(k)&&Date.now()-e.cambio[2]<700){c.classList.remove("tl-gd-cambia");void c.offsetWidth;c.classList.add("tl-gd-cambia");}});
        const obj=e.orden[e.paso],cart=p.querySelector(".tl-gd-cartel");
        if(fase==="juego"&&obj){const im=cart.querySelector("img");if(im.dataset.o!==obj){im.dataset.o=obj;im.src=GD_A+"o-"+obj+".webp";cart.classList.remove("tl-gd-pop");void cart.offsetWidth;cart.classList.add("tl-gd-pop");}cart.classList.add("tl-gd-con");}
        else cart.classList.remove("tl-gd-con");
        p.querySelector(".tl-gd-guard").classList.toggle("tl-gd-enojo",e.mal>=0);p.querySelector(".tl-gd-guard").classList.toggle("tl-gd-feliz",e.aviso==="ok"&&e.bloqMs>0);
        p.querySelector(".tl-gd-pts").textContent=solo?"Nivel "+nivel:"★".repeat(e.puntos)+"☆".repeat(Math.max(0,2-e.puntos));
        p.querySelector(".tl-gd-prog").innerHTML=e.orden.map((o,k)=>`<i class="${k<e.paso?"ok":""}"></i>`).join("");
        p.querySelector(".tl-gd-turno").textContent=e.miembros.length>1?"Le toca a: "+nombreDe(T,e.miembros[e.turno]):"";
        p.querySelector(".tl-gd-msj").textContent=fase==="vista"?"👀 ¡Memoricen!":e.mal>=0?"¡NO! Era otra…":fase==="juego"&&obj?"Buscá: "+GD_NOM[obj]:"";
        const b=p.querySelector(".tl-gd-bicho"),an=GD_ANIM[e.i][e.turno%3];
        if(b._an!==an){b._an=an;b.src=GD_A+"e"+an+"0.webp";}
        if(e.anda&&b._k!==e.anda.k+"|"+ronda+"|"+e.anda.ms){b._k=e.anda.k+"|"+ronda+"|"+e.anda.ms;caminar(raiz,e,b,e.anda.ms);}
        else if(!e.anda&&!b._caminando){b.style.transition="none";ponerBicho(raiz,e,b,e.pos);}
      });
      const ban=raiz.querySelector(".tl-gd-banner");
      ban.textContent=fase==="vista"&&vistaMs>R.m*1000?(solo?"Nivel "+nivel:"Ronda "+ronda+" · "+R.n+" cartas"):fase==="vista"?"¡Memorizá las cartas! "+Math.ceil(vistaMs/1000):fase==="ronda"?(solo?"¡Nivel superado!":"¡Ronda para "+nomEq(eqs[ganador])+"!"):"";
      ban.classList.toggle("tl-gd-ver",!!ban.textContent);
      const rel=raiz.querySelector(".tl-gd-reloj");rel.hidden=!solo;if(solo)rel.textContent="⏱ "+Math.floor(tRonda/1000)+" s";
    }
    function puntoCarta(raiz,e,pos){const p=raiz.querySelector(`.tl-gd-p${e.i}`),gr=p.querySelector(".tl-gd-grilla"),cs=gr.children,f=filas();
      const k=Math.min(cs.length-1,Math.round(pos.y)*R.c+Math.round(pos.x));
      if(pos.y>=f){const c0=cs[0];return{x:gr.offsetLeft-gr.offsetWidth/2+gr.offsetWidth/2,y:gr.offsetTop+gr.offsetHeight+70};}
      const c=cs[k];return{x:gr.offsetLeft-gr.offsetWidth/2+c.offsetLeft+c.offsetWidth/2,y:gr.offsetTop+c.offsetTop+c.offsetHeight+34};}
    function ponerBicho(raiz,e,b,pos){const q=puntoCarta(raiz,e,pos);b.style.left=q.x+"px";b.style.top=q.y+"px";}
    function caminar(raiz,e,b,ms){const q=puntoCarta(raiz,e,e.pos),x0=parseFloat(b.style.left)||q.x;b._caminando=true;
      b.style.setProperty("--gira",q.x<x0-5?"-6deg":q.x>x0+5?"6deg":"0deg");b.style.transition=`left ${ms}ms linear,top ${ms}ms linear`;b.classList.add("tl-gd-anda");
      let f=0;clearInterval(b._t);b._t=setInterval(()=>{f=(f+1)%4;b.src=GD_A+"e"+b._an+f+".webp";},150);
      requestAnimationFrame(()=>{b.style.left=q.x+"px";b.style.top=q.y+"px";});
      setTimeout(()=>{clearInterval(b._t);b._caminando=false;b.src=GD_A+"e"+b._an+"0.webp";b.classList.remove("tl-gd-anda");b.classList.add("tl-gd-levanta");setTimeout(()=>b.classList.remove("tl-gd-levanta"),400);},ms);}
    function cel(){
      if(fase==="fin")return{pantalla:"fin",juego:"memoria",resumen:"Mirá el podio en la tele 🏆"};
      return{pantalla:"guardian",fase,solo,nivel,cartasSel,cols:R?R.c:3,
        eqs:eqs.map(e=>({i:e.i,nombre:nomEq(e),miembros:e.miembros,turno:e.miembros[e.turno],nombreTurno:nombreDe(T,e.miembros[e.turno]),puntos:e.puntos,
          objetivo:fase==="juego"?e.orden&&e.orden[e.paso]||"":"",mal:e.mal,paso:e.paso||0,total:e.orden?e.orden.length:0,ocupado:!!e.anda||e.bloqMs>0,
          cartas:e.cartas?e.cartas.map((o,k)=>e.hechas.includes(k)||e.abierta===k?o:null):[]})),eqDe};
    }
    /* Control remoto (jugando solo): flechas mueven por las cartas, OK la elige. */
    let focoG=-1;const SEL_GD=".tl-gd-p0 .tl-gd-carta";
    function ctlPintar(raiz){if(solo&&fase==="juego")marcarCtl(raiz,SEL_GD,focoG);else raiz.querySelectorAll(".tl-ctl-foco").forEach(x=>x.classList.remove("tl-ctl-foco"));}
    function tecla(d,raiz){
      if(fase==="fin"){if(d==="select")T.otra();return true;}
      if(!solo)return false;if(fase!=="juego")return true;
      const els=[...raiz.querySelectorAll(SEL_GD)];if(!els.length)return true;
      if(d!=="select"){focoG=navCtl(els,focoG,d);marcarCtl(raiz,SEL_GD,focoG);return true;}
      if(focoG<0){focoG=0;marcarCtl(raiz,SEL_GD,focoG);return true;}
      const e=eqs[0];elegirCarta({pid:e.miembros[e.turno],i:Number(els[focoG].dataset.k)});return true;}
    if(solo)armarRonda();
    return{accion,pintar,cel,tic,tecla,ctlPintar,fin(){muerto=true;}};
  }

  /* ---------- Rueda de Letras en la tele (31/10/2026) ----------
     Todos a la vez: la tele y los celulares muestran la misma rueda y el mismo crucigrama. Cada uno arma
     palabras tocando letras de la rueda; las que están en el crucigrama se destapan con el color de quien
     las encontró (10 puntos por letra); otras palabras válidas suman 5 por letra. 3 ruedas de 90 s. */
  /* Rueda de Letras en la tele = niveles del celular (29/11/2026, Vale): cada rueda es un nivel de
     rueda-de-letras.js (6 o 7 letras, más palabras y menos tiempo al subir; en los niveles pares todas llevan la
     letra del medio), tiempo calculado igual que en el celular y +100 si sacan la palabra de la rueda entera.
     Completarla sube de nivel; si se acaba el tiempo se vuelve al nivel 1, como en el celular. Nivel guardado en
     la tele (gya_tele_rueda). El del control termina cuando quiere y sale el podio. */
  function juegoRueda(T,actualizar){
    const CLAVE_RL="gya_tele_rueda";let nivel=1;try{nivel=Math.max(1,parseInt(JSON.parse(localStorage.getItem(CLAVE_RL)||"{}").nivel,10)||1);}catch(e){}
    const nivCelRL=nivelSoloTele(T,"rueda");if(nivCelRL)nivel=nivCelRL;
    const guardarNivel=()=>{try{localStorage.setItem(CLAVE_RL,JSON.stringify({nivel}));}catch(e){}if(nivCelRL&&nivel>nivCelRL)subirNivelCel(T,"rueda",nivel);};
    let SEG=90000,nivelRonda=1,gano=false;
    const COL=["#F5B301","#9B6BFF","#3DA5FF","#FF8A3D","#2ED18A","#E5197C","#37D6C0","#FFFFFF"];
    const jugadores=T.jug.map(j=>({pid:j.pid,n:j.n})),puntos={},color={};jugadores.forEach((j,i)=>{puntos[j.pid]=0;color[j.pid]=COL[i%COL.length];});
    let ronda=0,r=null,letras=[],halladas={},extras={},restante=SEG,fase="jugando",timer=null,muerto=false,ult={};
    function nueva(){ronda++;nivelRonda=nivel;gano=false;
      try{r=RuedaDeLetras.elegir(nivel);}catch(e){r=null;}
      if(!r){terminar();return;}
      try{SEG=RuedaDeLetras.tiempoRonda(r.palabras,nivel)||90000;}catch(e){SEG=90000;}
      letras=mezclar([...r.base]);halladas={};extras={};ult={};restante=SEG;fase="jugando";if(ronda>1)SND.turno();actualizar();}
    function cerrar(completa){if(fase!=="jugando")return;gano=!!completa;if(completa)nivel++;else if(completa===false)nivel=1;guardarNivel();
      fase="revela";actualizar();clearTimeout(timer);
      /* 23/12/2026 (Gonzalo: «terminé una rueda y estuvo un rato para seguir; que siga como en el cel»): completa → sigue
         en 1,6 s; si se acabó el tiempo quedan 5,5 s para ver las que faltaban, y «Otra rueda» pasa ya. */
      timer=setTimeout(()=>{if(!muerto)nueva();},completa?1600:5500);}
    function terminar(){fase="fin";clearTimeout(timer);
      const f=jugadores.map(j=>({n:nombreDe(T,j.pid),av:avDe(T,j.pid),v:puntos[j.pid]||0})).sort((a,b)=>b.v-a.v);const emp=f.length>1&&f[0].v===f[1].v;
      podioTele({juego:"RUEDA DE LETRAS",titulo:f.length<2?"¡"+String(f[0]?f[0].n:"").toUpperCase()+" SUMÓ "+(f[0]?f[0].v:0)+"!":emp?"¡EMPATE!":"¡GANÓ "+String(f[0].n).toUpperCase()+"!",
        sub:"10 puntos por letra de cada palabra del crucigrama",equipo:f.length<2,filas:f.map(x=>({n:x.n,av:x.av,pts:x.v+" pts"}))});actualizar();}
    const alcanza=w=>{const q={};[...r.base].forEach(l=>q[l]=(q[l]||0)+1);return[...w].every(l=>q[l]-->0);};
    function palabra(m){
      if(fase!=="jugando"||!r)return;const pid=m.pid;
      if(!(pid in puntos)){puntos[pid]=0;color[pid]=COL[Object.keys(color).length%COL.length];jugadores.push({pid,n:nombreDe(T,pid)});}
      const w=String(m.txt||"").toUpperCase().replace(/Ñ/g,"\u0001").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\u0001/g,"Ñ").replace(/[^A-ZÑ]/g,"");
      if(w.length<3||!alcanza(w)){ult[pid]={ok:false,t:Date.now(),txt:"Usá las letras de la rueda (3 o más)"};actualizar();return;}
      if(r.centro&&!w.includes(r.centro)){ult[pid]={ok:false,t:Date.now(),txt:"Todas tienen que llevar la "+r.centro};SND.mal();actualizar();return;}
      if(halladas[w]||extras[w]){ult[pid]={ok:false,t:Date.now(),txt:"«"+w+"» ya la encontró "+nombreDe(T,halladas[w]||extras[w])};actualizar();return;}
      if(r.palabras.includes(w)){halladas[w]=pid;const p=w.length*10+(w===r.base?100:0);puntos[pid]+=p;ult[pid]={ok:true,t:Date.now(),txt:(w===r.base?"🏆 ¡La palabra de la rueda! ":"¡"+w+"! ")+"+"+p};SND.ok();
        if(r.palabras.every(x=>halladas[x])){sfx("aplausos");cerrar(true);return;}actualizar();return;}
      if((r.todas||[]).includes(w)){extras[w]=pid;const p=w.length*5;puntos[pid]+=p;ult[pid]={ok:true,t:Date.now(),txt:"Palabra extra «"+w+"» +"+p};SND.turno();actualizar();return;}
      ult[pid]={ok:false,t:Date.now(),txt:"«"+w+"» no está"};SND.mal();actualizar();
    }
    function accion(m){
      if(m.a==="otra"&&fase==="fin"&&m.pid===T.mando){T.otra();return;}
      if(m.a==="rl_palabra"){palabra(m);return;}
      if(m.a==="rl_saltar"&&m.pid===T.mando&&fase==="jugando"){cerrar();return;}
      if(m.a==="rl_saltar"&&m.pid===T.mando&&fase==="revela"){clearTimeout(timer);nueva();return;}
      if(m.a==="rl_terminar"&&m.pid===T.mando&&fase!=="fin"){terminar();return;}
    }
    function tic(dt){if(fase!=="jugando")return;const a=restante;restante=Math.max(0,restante-dt);ticFinal(a,restante);if(restante<=0){SND.tiempo();cerrar(false);return;}
      const e=document.querySelector("#tlRlReloj");if(e)e.textContent=Math.ceil(restante/1000);}
    /* Crucigrama: null = sin casilla, "" = tapada, letra = destapada; color de quien la encontró. */
    function grilla(todo){const g=Array.from({length:r.cruz.filas},()=>Array(r.cruz.cols).fill(null)),c=Array.from({length:r.cruz.filas},()=>Array(r.cruz.cols).fill(""));
      r.cruz.puestas.forEach(p=>{const ok=halladas[p.w]||todo;for(let i=0;i<p.w.length;i++){const rr=p.h?p.r:p.r+i,cc=p.h?p.c+i:p.c;if(g[rr][cc]==null)g[rr][cc]="";if(ok){g[rr][cc]=p.w[i];if(halladas[p.w])c[rr][cc]=color[halladas[p.w]];}}});
      return{g,c};}
    function pintar(raiz){
      if(!r){raiz.innerHTML=`<div class="tl-centro"><h1>Preparando…</h1></div>`;return;}
      const rev=fase==="revela",{g,c}=grilla(rev),n=letras.length;
      const cruz=`<div class="tl-rl-cruz" style="--f:${r.cruz.filas};--c:${r.cruz.cols}">${g.map((fila,i)=>fila.map((x,j)=>x==null?"<i></i>":`<span class="${x?"tl-rl-ok":""}${rev&&!c[i][j]&&x?" tl-rl-falto":""}" style="${c[i][j]?"--k:"+c[i][j]:""}">${x}</span>`).join("")).join("")}</div>`;
      const rueda=`<div class="tl-rl-rueda">${letras.map((l,i)=>{const a=-Math.PI/2+i*2*Math.PI/n;return`<b class="${r.centro&&l===r.centro?"tl-rl-centro":""}" style="left:${50+36*Math.cos(a)}%;top:${50+36*Math.sin(a)}%">${l}</b>`;}).join("")}<em>${esc(r.tema||"")}</em></div>`;
      const ranking=[...jugadores].sort((a,b)=>puntos[b.pid]-puntos[a.pid]).map(j=>`<span style="--c:${color[j.pid]}"><i></i>${esc(nombreDe(T,j.pid))} <b>${puntos[j.pid]}</b></span>`).join("");
      const hechas=r.palabras.filter(w=>halladas[w]).length;
      raiz.innerHTML=`<div class="tl-rdl"><img class="tl-or-fondo" src="presentacion-y-locucion-extensiones/Giro/estudios/Giro_estudio_principal_16x9.webp" alt="">
        <div class="tl-or-top"><span>🔠 RUEDA DE LETRAS</span><span>NIVEL ${nivelRonda} · ${hechas}/${r.palabras.length}</span><span class="tl-or-reloj" id="tlRlReloj">${Math.ceil(restante/1000)}</span></div>
        <div class="tl-rl-cuerpo">${rueda}${cruz}<aside class="tl-rl-panel">${rev?`<div class="tl-sp-fin">${hechas===r.palabras.length?"🎉 ¡Completaron el crucigrama! Pasan al nivel "+nivel:gano===false&&nivel===1&&nivelRonda>1?"⏱ ¡Tiempo! Vuelven al nivel 1 · en rojo, las que faltaron":"⏱ En rojo, las que faltaron"}</div>`:""}
          ${r.centro&&!rev?`<div class="tl-rl-extras">🎯 Todas las palabras llevan la <b class="tl-rl-centro-txt">${esc(r.centro)}</b></div>`:""}
          ${Object.keys(extras).length?`<div class="tl-rl-extras">✨ Extras: ${Object.keys(extras).map(esc).join(" · ")}</div>`:""}<div class="tl-sp-rank">${ranking}</div></aside></div>
        <p class="tl-or-ayuda">${rev?"⏳ Ya viene la siguiente rueda…":"📱 Tocá las letras en tu celular para armar palabras"}</p></div>`;
    }
    function cel(){
      if(fase==="fin")return{pantalla:"fin",juego:"rueda",resumen:"Mirá el podio en la tele 🏆"};
      if(!r)return{pantalla:"rueda",fase:"espera"};
      const{g,c}=grilla(fase==="revela");
      return{pantalla:"rueda",fase,ronda,nivel:nivelRonda,centro:r.centro||"",tema:r.tema||"",letras:letras.join(""),g:g.map(f=>f.map(x=>x==null?"#":x||"_").join("")),k:c,hechas:r.palabras.filter(w=>halladas[w]).length,total:r.palabras.length,pts:puntos,ult};
    }
    nueva();
    return{accion,tic,pintar,cel,fin(){muerto=true;clearTimeout(timer);}};
  }
  /* ---------- Pool Bar en la tele (21/12/2026, Gonzalo: «ves el pool en la tele y tirás y ves lo que tirás en la tv») ----------
     El del control juega el Pool de siempre en su celular (pool.html?tvcel=1: contra la compu, online o con un amigo)
     y cada cosa que pasa en la mesa llega acá; la tele la muestra acostada y repite cada tiro (pool.html?tvver=1). */
  /* La Ruleta en la tele (23/12/2026): la Sala TV de siempre (index.html?tvhost=1) en un iframe con ?puente=1.
     Lo que la Sala TV publica (tvestado) va a los celulares por esta sala; lo que mandan los celulares (tvaccion)
     llega como acción «rul» y se le pasa al iframe. */
  function juegoRuletaTV(T,actualizar){
    let iframe=null,muerto=false,V=null,panel=null,modo="",escrito="",foco=-1,holaT=null;
    /* 24/12/2026 (Gonzalo: «la Ruleta en la tele: entrás y jugás, como el Ahorcado o el Silabario»): sin celulares, la
       tele misma es el jugador y se juega con el control (flechas + OK): girar, letras, comprar vocal y resolver. */
    /* 24/12/2026 (Gonzalo: «arreglá la Ruleta como la teníamos hoy, con el control impecable»): SIEMPRE se juega con el control
       de la tele, aunque haya celulares en la sala (antes, con un celular conectado, el celular pasaba a ser el control y la tele
       quedaba sin panel/teclado). Los celulares muestran «Mirá la tele». */
    const botRul=botOnlineTV(T);
    const sinCel=true,PID="ptele",nombreTV=()=>{const c=cuentaTV();return(c&&c.n)||LRM("Tele","TV","ТВ");};
    const VOC="AEIOU",LET="ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split(""),FILAS=["QWERTYUIOP","ASDFGHJKLÑ","ZXCVBNM"];
    const aIframe=d=>{try{if(iframe&&iframe.contentWindow)iframe.contentWindow.postMessage(d,location.origin);}catch(_){}};
    const mandarTV=o=>aIframe({t:"gya-ruleta-puente",a:"msg",canal:"tvaccion",pl:JSON.stringify({...o,pid:PID})});
    function mensaje(e){if(muerto||!iframe||e.source!==iframe.contentWindow||e.origin!==location.origin||!e.data||e.data.t!=="gya-ruleta-puente")return;
      if(e.data.a==="listo"){iframe.style.opacity="1";if(sinCel&&!holaT){const h=()=>mandarTV({a:"tv_hola",n:nombreTV()});h();holaT=setInterval(h,3000);}return;}
      if(e.data.a==="msg"&&e.data.canal==="tvestado"){const pl=String(e.data.pl||"");if(pl.length<250000&&T.mandar)T.mandar({t:"rul",cod:T.cod,canal:"tvestado",pl});
        if(sinCel){try{const d=JSON.parse(pl);if(d.tipo==="estado"&&d.v){V=d.v;pintarPanel();}else if(d.tipo==="fin"){V=Object.assign({},V||{},{fase:"fin"});pintarPanel();}}catch(_){}}return;}
      if(e.data.a==="menu")T.volverMenu();}
    addEventListener("message",mensaje);
    function accion(m){if(m.a!=="rul"||typeof m.pl!=="string"||m.pl.length>4000)return;aIframe({t:"gya-ruleta-puente",a:"msg",canal:"tvaccion",pl:m.pl});}
    const yoIdx=()=>V&&V.jug?V.jug.findIndex(j=>j.id===PID):-1;
    function estadoPanel(){
      if(!V||!V.jug)return{txt:LRM("🎡 Preparando la Ruleta…","🎡 Getting the wheel ready…","🎡 Готовим колесо…"),bot:[],let:false};
      const yo=yoIdx(),turno=V.turno===yo,f=V.fase,usadas=new Set(V.usadas||[]),j=V.jug[yo]||{ronda:0};
      if(f==="fin"||f==="bonus_fin")return{txt:LRM("🏁 Partida terminada · OK para volver al menú","🏁 Game over · OK to go back","🏁 Игра окончена · OK — в меню"),bot:[["menu","⟵ "+LRM("Menú de juegos","Games menu","Меню игр")]],let:false};
      if(f==="lodo")return{txt:LRM("🟤 ¡Lodo! Apretá OK para limpiar","🟤 Mud! Press OK to clean","🟤 Грязь! Нажми OK, чтобы очистить"),bot:[["lodo","🧽 "+LRM("Limpiar","Clean","Очистить")]],let:false};
      if(f==="tossup")return{txt:LRM("⚡ ¿Sabés la frase? Apretá Resolver","⚡ Know the phrase? Press Solve","⚡ Знаешь фразу? Жми «Решить»"),bot:[["resolver","💡 "+LRM("Resolver","Solve","Решить")]],let:false};
      if(f==="bonus_resolver")return{txt:LRM("⭐ Ronda bonus: escribí la frase","⭐ Bonus round: type the phrase","⭐ Бонус: напиши фразу"),bot:[["resolver","💡 "+LRM("Resolver","Solve","Решить")]],let:false};
      if(f==="bonus_elegir"){const cons=(V.bonusCons||[]).length,voc=!!V.bonusVocal;return{txt:LRM("⭐ Elegí 3 consonantes y 1 vocal","⭐ Pick 3 consonants and 1 vowel","⭐ Выбери 3 согласные и 1 гласную"),bot:[],let:l=>!usadas.has(l)&&(VOC.includes(l)?!voc:cons<3)};}
      if(f==="consonante"&&turno)return{txt:LRM("🔤 Elegí una consonante","🔤 Pick a consonant","🔤 Выбери согласную"),bot:[],let:l=>!VOC.includes(l)&&!usadas.has(l)};
      if(f==="vocal"&&turno)return{txt:LRM("🅰️ Elegí una vocal","🅰️ Pick a vowel","🅰️ Выбери гласную"),bot:[],let:l=>VOC.includes(l)&&!usadas.has(l)};
      if(f==="girar"&&turno){const b=[];if(V.cons!==0)b.push(["girar","🎡 "+LRM("Girar","Spin","Крутить")]);if(V.hayVoc&&j.ronda>=250)b.push(["vocal","🅰️ "+LRM("Comprar vocal","Buy a vowel","Купить гласную")]);b.push(["resolver","💡 "+LRM("Resolver","Solve","Решить")]);
        return{txt:LRM("🎯 Tu turno · $","🎯 Your turn · $","🎯 Твой ход · $")+(j.ronda||0),bot:b,let:false};}
      const q=V.jug[V.turno];if(q&&!turno&&["girar","consonante","vocal","lodo"].includes(f))return{txt:"⏳ "+LRM("Juega ","Playing: ","Ходит ")+q.n,bot:[],let:false};
      return{txt:"⏳ …",bot:[],let:false};}
    function pintarPanel(){if(!sinCel||!panel)return;
      if(modo==="escribir"){panel.innerHTML=`<div class="tl-rt-txt">💡 ${LRM("Escribí la frase","Type the phrase","Напиши фразу")}</div><div class="tl-rt-escrito">${esc(escrito)}<i>▏</i></div>
        <div class="tl-rt-tec">${FILAS.map((r,i)=>`<div>${[...r].map(l=>`<span data-rk="k:${l}">${l}</span>`).join("")}${i===2?`<span data-rk="borrar" class="tl-rt-ancha">⌫</span>`:""}</div>`).join("")}
        <div><span data-rk="cancelar" class="tl-rt-ancha">✕</span><span data-rk="espacio" class="tl-rt-esp">${LRM("Espacio","Space","Пробел")}</span><span data-rk="enviar" class="tl-rt-ok">✔ ${LRM("Responder","Answer","Ответить")}</span></div></div>`;}
      else{const st=estadoPanel(),hielo=V&&V.hielo||{};
        panel.innerHTML=`<div class="tl-rt-txt">${esc(st.txt)}</div>${st.bot.length?`<div class="tl-rt-bots">${st.bot.map(([k,tx])=>`<span data-rk="${k}" class="tl-rt-bot">${esc(tx)}</span>`).join("")}</div>`:""}
          ${st.let?`<div class="tl-rt-tec">${FILAS.map(r=>`<div>${[...r].map(l=>{const ok=st.let(l)||hielo[l]!==undefined;return ok?`<span data-rk="l:${l}"${VOC.includes(l)?' class="tl-rt-voc"':""}>${l}</span>`:`<span class="tl-rt-off">${l}</span>`;}).join("")}</div>`).join("")}</div>`:""}`;}
      const els=[...panel.querySelectorAll("[data-rk]")];if(foco>=els.length)foco=els.length-1;if(els.length&&foco<0)foco=0;marcarCtl(panel,"[data-rk]",foco);}
    function apretar(k){
      if(k==="menu"){T.volverMenu();return;}
      if(k==="girar"){mandarTV({a:"girar"});return;}if(k==="vocal"){mandarTV({a:"vocal"});return;}if(k==="lodo"){mandarTV({a:"lodo_limpio"});return;}
      if(k==="resolver"){if(V&&V.fase==="tossup")mandarTV({a:"toss_pausa"});else if(V&&V.fase==="girar")mandarTV({a:"abrir_resolver"});modo="escribir";escrito="";foco=0;pintarPanel();return;}
      if(k.startsWith("l:")){const l=k.slice(2);if(V&&V.hielo&&V.hielo[l]!==undefined)mandarTV({a:"hielo_tap",l});else mandarTV({a:"letra",l});return;}
      if(k.startsWith("k:")){if(escrito.length<60)escrito+=k.slice(2);}
      else if(k==="borrar")escrito=escrito.slice(0,-1);else if(k==="espacio"){if(escrito&&!escrito.endsWith(" "))escrito+=" ";}
      else if(k==="cancelar"){if(V&&V.fase==="tossup")mandarTV({a:"toss_cancelar"});modo="";foco=0;pintarPanel();return;}
      else if(k==="enviar"){const v=escrito.trim();if(!v)return;mandarTV({a:"resolver",txt:v});modo="";escrito="";foco=0;pintarPanel();return;}
      const e=panel.querySelector(".tl-rt-escrito");if(e)e.innerHTML=esc(escrito)+"<i>▏</i>";}
    function tecla(d){if(!sinCel||!panel)return false;const els=[...panel.querySelectorAll("[data-rk]")];if(!els.length)return true;
      if(d!=="select"){foco=navCtl(els,foco,d);marcarCtl(panel,"[data-rk]",foco);return true;}
      if(foco<0){foco=0;marcarCtl(panel,"[data-rk]",foco);return true;}const k=els[foco]?.dataset.rk;if(k){try{SND.tic();}catch(_){}apretar(k);}return true;}
    function pintar(raiz){
      if(iframe&&raiz.contains(iframe))return;
      const n=2;/* la tele con el control + un rival online (bot, sala-tv.js) */
      raiz.innerHTML=`<div class="tl-pze${sinCel?" tl-rt-con":""}"><div class="tl-centro" style="position:absolute;inset:0"><img class="tl-logo" src="assets/logo.webp" alt=""><h1>🎡 ${LRM("Abriendo la Ruleta…","Opening the Wheel…","Открываем колесо…")}</h1></div><iframe src="index.html?tvhost=1&amp;avisar=${encodeURIComponent(T.cod)}&amp;jug=${n}&amp;bot=${encodeURIComponent(botRul)}&amp;puente=1" title="La Ruleta" allow="autoplay" style="position:absolute;inset:0;width:100%;height:100%;border:0;opacity:0;transition:opacity .4s;background:#160B24"></iframe>${sinCel?`<div class="tl-rt-panel"></div>`:""}</div>`;
      iframe=raiz.querySelector("iframe");panel=raiz.querySelector(".tl-rt-panel");pintarPanel();}
    return{accion,pintar,tecla,cel:()=>({pantalla:"ruleta_control"}),fin(){muerto=true;clearInterval(holaT);removeEventListener("message",mensaje);try{if(iframe)iframe.src="about:blank";}catch(_){}iframe=null;}};
  }
  /* 24/12/2026 (Gonzalo): Pool con el control de la tele. Sin celular, la tele juega sola (pool.html?tvctl=1, contra la
     compu) con el control. Con celular, el del control juega en el celular tocando O con el control de la tele: la tele
     le reenvía las flechas y el OK (mensaje "poolk") y pool.html las usa igual que si fueran suyas. */
  function juegoPoolTV(T,actualizar){
    let iframe=null,listo=false,cola=[],muerto=false,amigo=null;const sinCel=!T.jug.some(j=>!j.espejo),dueno=sinCel?"ptele":T.mando;
    const ultK={};
    function teclaTV(e){if(muerto||!/^(Arrow(Left|Right|Up|Down)|Enter)$/.test(e.key))return;if(document.querySelector(".grp-apertura,.grp-overlay"))return;
      e.preventDefault();e.stopImmediatePropagation();const v=e.type==="keydown";
      if(sinCel){if(iframe&&iframe.contentWindow)iframe.contentWindow.postMessage({t:"gya-pool-key",k:e.key,v},location.origin);return;}
      /* por la red: las repeticiones del control (tecla apretada) van cada 250 ms para que el celular sepa que sigue apretada */
      const n=performance.now();if(v&&e.repeat&&n-(ultK[e.key]||0)<250)return;ultK[e.key]=n;
      T.mandar({t:"poolk",cod:T.cod,para:dueno,k:e.key,v});}
    addEventListener("keydown",teclaTV,true);addEventListener("keyup",teclaTV,true);
    const enviar=m=>{if(listo&&iframe&&iframe.contentWindow)iframe.contentWindow.postMessage({t:"gya-tv-pool",m},location.origin);else{cola.push(m);if(cola.length>80)cola.shift();}};
    function mensaje(e){if(muerto||!iframe||e.source!==iframe.contentWindow||e.origin!==location.origin||!e.data||e.data.t!=="gya-tv-pool")return;
      if(e.data.a==="listo"){listo=true;const c=cola;cola=[];c.forEach(enviar);}}
    function mensajeCtl(e){if(muerto||!iframe||e.source!==iframe.contentWindow||e.origin!==location.origin||!e.data||e.data.t!=="gya-pool-tv")return;if(e.data.m&&e.data.m.k==="salir")T.volverMenu();}
    addEventListener("message",mensaje);if(sinCel)addEventListener("message",mensajeCtl);
    function accion(m){if(m.a!=="pool_tv"||m.pid!==dueno||!m.m||typeof m.m!=="object")return;if(m.m.k==="salir"){T.volverMenu();return;}
      /* «Jugar con un amigo» del celular del control: el código va a los demás celulares de la sala, que entran solos. */
      if(m.m.k==="amigo"){amigo=String(m.m.sala||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,4)||null;actualizar();return;}
      if(m.m.k==="menu"&&amigo){amigo=null;actualizar();}
      enviar(m.m);}
    function pintar(raiz){
      if(!iframe||!raiz.contains(iframe)){listo=false;
        raiz.innerHTML=sinCel?`<div class="tl-pze"><iframe src="pool.html?tvctl=1&amp;v=1632" title="Pool Bar"></iframe></div>`:`<div class="tl-pze"><iframe src="pool.html?tvver=1&amp;n=${encodeURIComponent(nombreDe(T,dueno))}&amp;v=1632" title="Pool Bar"></iframe></div>`;
        iframe=raiz.querySelector("iframe");}
    }
    function cel(){return{pantalla:"pool_tv",dueno,tv:sinCel?1:0,nombre:sinCel?"":nombreDe(T,dueno),amigo};}
    /* App de Android TV: las teclas llegan por gyaTVRemote (solo «apretó», repetido mientras se mantiene) → pulsos. */
    const DIRK={left:"ArrowLeft",right:"ArrowRight",up:"ArrowUp",down:"ArrowDown",select:"Enter"},ultP={};
    function tecla(d){const k=DIRK[d];if(!k)return true;
      if(sinCel){if(iframe&&iframe.contentWindow)iframe.contentWindow.postMessage({t:"gya-pool-key",k,v:"p"},location.origin);return true;}
      const n=performance.now();if(n-(ultP[k]||0)<110)return true;ultP[k]=n;T.mandar({t:"poolk",cod:T.cod,para:dueno,k,v:"p"});return true;}
    return{accion,pintar,cel,tecla,fin(){muerto=true;removeEventListener("message",mensaje);removeEventListener("message",mensajeCtl);removeEventListener("keydown",teclaTV,true);removeEventListener("keyup",teclaTV,true);}};
  }
  /* ---------- Puzzle espejo (31/10/2026) ----------
     Gonzalo: "quiero que se vea igual en el cel como en la tele: juego desde el cel pero reproduzco en la tele".
     El del control arma el puzzle de siempre en su celular (puzzle.html?espejo=1) y cada movimiento llega a la
     tele, que lo muestra con el mismo motor (puzzle.html?tvpuzzle=1&ver=1) sin poder tocarlo. */
  function juegoPzEspejo(T,actualizar){
    let iframe=null,listo=false,ultimoTodo=null,muerto=false,hay=false,armado=false;const dueno=T.mando;
    const enviar=m=>{if(listo&&iframe&&iframe.contentWindow)iframe.contentWindow.postMessage({t:"gya-tv-puzzle",a:"espejo",m},location.origin);};
    function mensaje(e){if(muerto||!iframe||e.source!==iframe.contentWindow||e.origin!==location.origin||!e.data||e.data.t!=="gya-tv-puzzle")return;
      if(e.data.a==="listo"){listo=true;if(ultimoTodo)enviar(ultimoTodo);}}
    addEventListener("message",mensaje);
    function accion(m){
      if(m.a==="pz_espejo"&&m.pid===dueno&&m.m&&typeof m.m==="object"){const x=m.m;
        if(x.k==="todo"){ultimoTodo=x;if(!hay){hay=true;actualizar();}
          if(x.gano&&!armado){armado=true;podioTele({juego:"PUZZLE",titulo:"¡PUZZLE ARMADO!",sub:"Lo armó "+nombreDe(T,dueno)+" desde su celular",equipo:true,filas:[{n:nombreDe(T,dueno),av:avDe(T,dueno),pts:"🧩 completo"}]});}
          else if(!x.gano)armado=false;}
        enviar(x);return;}
    }
    function pintar(raiz){
      if(!iframe||!raiz.contains(iframe)){listo=false;
        raiz.innerHTML=`<div class="tl-pze"><iframe id="tlPzeFrame" src="puzzle.html?tvpuzzle=1&amp;ver=1&amp;v=58" title="Puzzle"></iframe><div class="tl-pze-cartel" id="tlPzeCartel"></div></div>`;
        iframe=raiz.querySelector("#tlPzeFrame");}
      const c=raiz.querySelector("#tlPzeCartel");if(c){c.hidden=hay;c.innerHTML=`<img src="assets/puzzle-arte/icono.webp" alt=""><h1>🧩 Puzzle</h1><p>📱 <b>${esc(nombreDe(T,dueno))}</b> elige y arma el puzzle en su celular…</p><p class="tl-ayuda">Todo lo que arma se ve acá en la tele, en vivo.</p>`;}
    }
    function cel(){return{pantalla:"pz_espejo",dueno,nombre:nombreDe(T,dueno)};}
    return{accion,pintar,cel,fin(){muerto=true;removeEventListener("message",mensaje);}};
  }
  /* Silabario en la tele = reglas del celular (29/11/2026, Vale): un tablero cuadrado con TODAS las sílabas de las
     palabras del nivel (5×5, 6×6, 7×7 y sigue creciendo), una pista por vez, 100 por palabra, reloj de 16 s por
     palabra × margen del nivel, cada 14 s sin respuesta el tablero se mezcla y las sílabas de un acierto se reponen
     con otras. Se pasa de nivel respondiendo todas y acertando el 70 %. Nivel guardado en la tele.
     Criterio de la tele: todos responden la misma pista a la vez; el primero que la arma suma. Si erra, ese no
     puede volver a probar esa pista; si erran todos, la palabra queda como error. */
  function juegoSilabario(T,actualizar){
    const CFGS={1:{fichas:25,columnas:5,margen:1.6},2:{fichas:36,columnas:6,margen:1.4},3:{fichas:49,columnas:7,margen:1.2}};
    const cfgNivel=n=>CFGS[n]?{...CFGS[n]}:{fichas:(n+4)*(n+4),columnas:n+4,margen:Math.max(.75,1-(n-3)*.05)};
    const DATOS=(typeof SILABARIO_DATOS!=="undefined"?SILABARIO_DATOS:[]).map(d=>Array.isArray(d)?{pista:d[0],silabas:d[1],respuesta:d[1].join(""),nivel:d[3]||1}:d).filter(d=>d&&d.silabas&&d.silabas.length);
    const CLAVE="gya_tele_silabario",COL=["#F5B301","#9B6BFF","#3DA5FF","#FF8A3D","#2ED18A","#E5197C","#37D6C0","#FFFFFF"];
    const jugadores=T.jug.map(j=>({pid:j.pid,n:j.n})),puntos={},color={};jugadores.forEach((j,i)=>{puntos[j.pid]=0;color[j.pid]=COL[i%COL.length];});
    /* 24/12/2026: solo (o sin celular con la tele vinculada) = el nivel del Silabario del celular, como en el cel. */
    let nivel=1;try{nivel=Math.max(1,parseInt(JSON.parse(localStorage.getItem(CLAVE)||"{}").nivel,10)||1);}catch(e){}const nivCel=nivelSoloTele(T,"silabario");if(nivCel)nivel=nivCel;
    let C=cfgNivel(nivel),items=[],estados=[],fichas=[],orden=[],actual=-1,tiempo=0,tiempoTotal=0,quieto=0,espera=0,fase="jugando",fallos={},ganador=null,ult={},tableros=0,superados=0,muerto=false,ultSeg=-1,nivelTablero=nivel,mezclado=0,resultado="",ultimo=null,finInfo=null;
    function cuadrado(pool,n){for(let k=0;k<80;k++){const c=mezclar(pool),out=[];let s=0;for(const p of c){const l=p.silabas.length;if(s+l<=n){out.push(p);s+=l;}if(s===n)return out;}}return null;}
    function armar(){C=cfgNivel(nivel);nivelTablero=nivel;const prefiere=d=>nivel<3?d.nivel<=2:d.nivel>=2;
      let libres=DATOS;try{libres=Vistas.filtrar("silabario_tele",DATOS,d=>d.respuesta);}catch(e){}if(libres.length<6)libres=DATOS;
      items=cuadrado(libres.filter(prefiere),C.fichas)||cuadrado(libres,C.fichas)||cuadrado(DATOS,C.fichas)||(()=>{const out=[];let s=0;for(const p of mezclar(DATOS)){if(s+p.silabas.length<=C.fichas){out.push(p);s+=p.silabas.length;}}return out;})();
      items.forEach(d=>{try{Vistas.marcar("silabario_tele",d.respuesta);}catch(e){}});
      let id=0;fichas=[];items.forEach((it,pi)=>it.silabas.forEach(t=>fichas.push({id:id++,t,p:pi,u:false,r:false})));
      while(fichas.length<C.fichas)fichas.push({id:id++,t:fichas[Math.floor(Math.random()*fichas.length)].t,p:-1,u:false,r:true});
      orden=mezclar(fichas.map(f=>f.id));estados=items.map(()=>"pendiente");tiempoTotal=Math.round(items.length*16*C.margen)*1000;tiempo=tiempoTotal;actual=-1;tableros++;resultado="";siguiente();}
    const pend=()=>estados.map((x,i)=>x==="pendiente"?i:-1).filter(i=>i>=0);
    /* Las sílabas de un acierto se reponen con otras (como en el celular): el tablero nunca se vacía. */
    function reponer(){const pres=new Set(fichas.map(f=>f.t)),nuevas=mezclar([...new Set(DATOS.flatMap(d=>d.silabas))]).filter(t=>!pres.has(t));
      fichas.forEach(f=>{if(f.rep){const t=nuevas.pop();if(!t)return;f.t=t;f.p=-1;f.u=false;f.rep=false;f.r=false;}});}
    function siguiente(callado){const p=pend();if(!p.length){cerrar();return;}reponer();const op=p.length>1?p.filter(i=>i!==actual):p;actual=op[Math.floor(Math.random()*op.length)];
      fallos={};ganador=null;quieto=0;orden=mezclar(orden);fase="jugando";if(!callado)SND.turno();actualizar();}
    function responder(m){
      if(fase!=="jugando"||actual<0)return;const pid=m.pid;if(!(pid in puntos)){puntos[pid]=0;color[pid]=COL[Object.keys(color).length%COL.length];jugadores.push({pid,n:nombreDe(T,pid)});}
      if(fallos[pid]||String(m.k)!==tableros+"-"+actual)return;const it=items[actual],ids=(Array.isArray(m.orden)?m.orden.map(Number):[]);
      if(ids.length!==it.silabas.length||new Set(ids).size!==ids.length||ids.some(i=>!fichas[i]||fichas[i].u||fichas[i].r))return;
      const texto=ids.map(i=>fichas[i].t).join("");
      if(texto===it.respuesta){estados[actual]="acierto";puntos[pid]+=100;ganador=pid;fichas.forEach(f=>{if(f.p===actual){f.u=true;f.rep=true;}});
        ult[pid]={ok:true,t:Date.now(),txt:"¡Bien! +100 · "+it.respuesta};aciertoCorto();
        /* Fluido como en el celular (20/12/2026): al acertar pasa directo a la próxima, con un aviso corto. */
        ultimo={ok:true,quien:nombreDe(T,pid),resp:it.respuesta,t:Date.now()};siguiente(true);return;}
      fallos[pid]=true;ult[pid]={ok:false,t:Date.now(),txt:"No era «"+texto+"»"};SND.mal();
      if(jugadores.every(j=>fallos[j.pid])){estados[actual]="error";fichas.forEach(f=>{if(f.p===actual){f.u=true;f.rep=true;}});ultimo={ok:false,quien:"",resp:it.respuesta,t:Date.now()};siguiente(true);return;}
      actualizar();}
    function cerrar(){if(fase==="revela"||fase==="fin")return;const aciertos=estados.filter(x=>x==="acierto").length,faltan=pend().length;
      const bonus=faltan===0?Math.max(0,Math.ceil(tiempo/1000))*2:0;if(bonus&&ganador)puntos[ganador]+=bonus;
      const avanza=faltan===0&&aciertos>=Math.ceil(items.length*.7);if(avanza){nivel++;superados++;try{localStorage.setItem(CLAVE,JSON.stringify({nivel}));}catch(e){}if(nivCel)subirNivelCel(T,"silabario",nivel);}
      const errs=estados.filter(x=>x==="error").length;finInfo={titulo:faltan?"⏱ ¡Se terminó el tiempo!":errs?"🏁 ¡Tablero terminado!":"🌟 ¡Tablero perfecto!",ok:aciertos,total:items.length,avanza,nivel};
      resultado=(faltan?"⏱ ¡Se terminó el tiempo!":"🏁 ¡Tablero terminado!")+" "+aciertos+" de "+items.length+(avanza?" · ¡Pasan al nivel "+nivel+"!":" · Acierten el 70 % y respondan todas para subir");
      fase="revela";espera=5500;sfx(avanza?"aplausos":"abucheo");actualizar();}
    function terminar(){fase="fin";
      const f=jugadores.map(j=>({n:nombreDe(T,j.pid),av:avDe(T,j.pid),v:puntos[j.pid]||0})).sort((a,b)=>b.v-a.v);const emp=f.length>1&&f[0].v===f[1].v;
      podioTele({juego:"SILABARIO",titulo:f.length<2?"¡"+String(f[0]?f[0].n:"").toUpperCase()+" SUMÓ "+(f[0]?f[0].v:0)+"!":emp?"¡EMPATE!":"¡GANÓ "+String(f[0].n).toUpperCase()+"!",
        sub:"100 por palabra · llegaron al nivel "+nivel,equipo:f.length<2,filas:f.map(x=>({n:x.n,av:x.av,pts:x.v+" pts"}))});actualizar();}
    function tic(dt){
      if(fase==="fin"||muerto)return;
      if(fase==="revela"){espera-=dt;if(espera<=0)armar();return;}
      const a=tiempo;tiempo=Math.max(0,tiempo-dt);ticFinal(a,tiempo);if(tiempo<=0){SND.tiempo();cerrar();return;}
      if(fase==="respuesta"){espera-=dt;if(espera<=0)siguiente();return;}
      quieto+=dt;if(quieto>=14000){quieto=0;orden=mezclar(orden);mezclado=Date.now();actualizar();return;}
      const sg=Math.ceil(tiempo/1000);if(sg!==ultSeg){ultSeg=sg;actualizar();}}
    function accion(m){
      if(m.a==="otra"&&fase==="fin"&&m.pid===T.mando){T.otra();return;}
      if(m.a==="or_resp"){responder(m);return;}
      if((m.a==="or_pasar"||m.a==="or_saltar")&&m.pid===T.mando&&fase==="jugando"){siguiente();return;}
      if(m.a==="or_terminar"&&m.pid===T.mando&&fase!=="fin"){terminar();return;}
    }
    function pintar(raiz){
      const GB="presentacion-y-locucion-extensiones/Giro/",it=items[actual]||{silabas:[],pista:""},rev=fase==="revela",resp=fase==="respuesta";
      /* 24/12/2026 (Gonzalo: «cuando acertás hace varias veces el verde con el puntaje»): la tele se repinta cada segundo y
         eso reiniciaba las animaciones; ahora cada animación corre una sola vez (después se pinta quieta). */
      const animFlash=!!ultimo&&ultimo.t!==flashPint;if(ultimo)flashPint=ultimo.t;const animMez=mezclado!==mezPint&&Date.now()-mezclado<900;mezPint=mezclado;
      const aciertos=estados.filter(x=>x==="acierto").length,errores=estados.filter(x=>x==="error").length;
      const ranking=[...jugadores].sort((a,b)=>puntos[b.pid]-puntos[a.pid]).map(j=>`<span style="--c:${color[j.pid]}" class="${ganador===j.pid&&resp?"tl-or-ok":""}${fallos[j.pid]&&!resp?" tl-sb-fallo":""}"><i></i>${esc(nombreDe(T,j.pid))} <b>${puntos[j.pid]}</b></span>`).join("");
      raiz.innerHTML=`<div class="tl-or tl-or-sil tl-sb"><img class="tl-or-fondo" src="${GB}estudios/Giro_estudio_principal_16x9.webp" alt="">
        <div class="tl-or-top"><span>🔤 SILABARIO</span><span>NIVEL ${nivelTablero} · ✓ ${aciertos}/${items.length}${errores?" · ✘ "+errores:""}</span><span class="tl-or-reloj${tiempo<=10000?" tl-urgente":""}" id="tlOrReloj">${Math.ceil(tiempo/1000)}</span></div>
        <div class="tl-sb-cuerpo"><div class="tl-sb-tablero${animMez?" tl-sb-mezcla":""}" style="--cols:${C.columnas}">${orden.map(id=>{const f=fichas[id];return`<span class="${f.u?"tl-sb-usada":""}${f.r?" tl-sb-relleno":""}${resp&&f.p===actual?" tl-sb-marca":""}">${esc(f.t)}</span>`;}).join("")}</div>
          <aside class="tl-sb-panel">${rev?`<div class="tl-sp-fin">${esc(resultado)}</div>`:`<small>ARMÁ LA PALABRA</small><p class="tl-or-pista">${esc(it.pista)}</p>
            <div class="tl-or-slots">${it.silabas.map(x=>resp?`<span class="tl-or-vista">${esc(x)}</span>`:"<span></span>").join("")}</div>
            ${resp?`<p class="tl-sb-res">${ganador?"✅ ¡La armó "+esc(nombreDe(T,ganador))+"!":"❌ Era "+esc(it.respuesta)}</p>`:ultimo&&Date.now()-ultimo.t<2600?`<p class="tl-sb-res tl-sb-flash${ultimo.ok?"":" tl-sb-flash-mal"}${animFlash?"":" tl-quieto"}">${ultimo.ok?"✅ <b>"+esc(ultimo.quien)+"</b>":"❌ <span>Nadie la sacó</span>"} · ${esc(ultimo.resp)}</p>`:`<p class="tl-sb-res">(${it.silabas.length} sílaba${it.silabas.length===1?"":"s"})</p>`}`}
            <div class="tl-sp-rank">${ranking}</div></aside></div>
        <p class="tl-or-ayuda">${rev?"⏳ Ya viene el próximo tablero…":Date.now()-mezclado<2500?"🌀 ¡El tablero se mezcló!":"📱 Tocá las sílabas en orden en tu celular · el primero que la arma suma 100"}</p>${rev?"":ayudaCtl(LRM("Flechas y OK: elegí las sílabas en orden","Arrows and OK: pick the syllables in order","Стрелки и OK: выбирай слоги по порядку"))}</div>`;
    }
    let foco=-1,sel=[],selK="",flashPint=0,mezPint=0;const SEL_SB=".tl-sb-tablero span";
    function ctlPintar(raiz){const k=tableros+"-"+actual;if(selK!==k){sel=[];selK=k;}if(fase!=="jugando")return;
      const els=marcarCtl(raiz,SEL_SB,foco);els.forEach((e,p)=>e.classList.toggle("tl-ctl-sel",sel.includes(orden[p])));
      const slots=raiz.querySelectorAll(".tl-or-slots span");if(sel.length)slots.forEach((s,i)=>{s.textContent=sel[i]!=null?fichas[sel[i]].t:"";s.classList.toggle("tl-ctl-sel",sel[i]!=null);});}
    function tecla(d,raiz){
      if(fase==="fin"){if(d==="select")T.otra();return true;}
      if(fase!=="jugando"||actual<0)return true;const k=tableros+"-"+actual;if(selK!==k){sel=[];selK=k;}
      if(d!=="select"){foco=navCtl([...raiz.querySelectorAll(SEL_SB)],foco,d);ctlPintar(raiz);return true;}
      if(foco<0){foco=0;ctlPintar(raiz);return true;}
      const id=orden[foco],f=fichas[id];if(!f||f.u)return true;
      if(sel.includes(id)){sel=sel.filter(x=>x!==id);ctlPintar(raiz);return true;}
      sel.push(id);const n=items[actual].silabas.length;
      if(sel.length<n){ctlPintar(raiz);return true;}
      const ids=sel;sel=[];
      if(ids.some(i=>fichas[i].r)||fallos.tv){SND.mal();actualizar();return true;}
      responder({pid:"tv",k,orden:ids});return true;}
    function cel(){
      if(fase==="fin")return{pantalla:"fin",juego:"silabario",resumen:"Mirá el podio en la tele 🏆"};
      const it=items[actual]||{silabas:[],pista:"",respuesta:""};
      return{pantalla:"silabario",fase,k:tableros+"-"+actual,nivel:nivelTablero,pista:it.pista,n:it.silabas.length,cols:C.columnas,seg:Math.ceil(tiempo/1000),
        fichas:orden.map(id=>{const f=fichas[id];return[id,f.t,f.u?1:0,f.r?1:0];}),fallos:Object.keys(fallos),ganador:ganador?nombreDe(T,ganador):"",
        respuesta:fase==="respuesta"?it.respuesta:"",resultado:fase==="revela"?resultado:"",fin:fase==="revela"?finInfo:null,ultimo,aciertos:estados.filter(x=>x==="acierto").length,total:items.length,pts:puntos,ult};
    }
    setTimeout(()=>{if(!muerto)armar();},50);
    return{accion,tic,pintar,cel,tecla,ctlPintar,fin(){muerto=true;}};
  }
  /* Frases en Giro en la tele = reglas del celular (29/11/2026, Vale): una frase por nivel, con el tiempo, los giros
     del banco de palabras (cada tantos segundos se mezclan) y las palabras trampa del nivel (frases-en-giro.js);
     3 intentos, cada error resta 10 s; puntos = 100 + 3 por segundo que sobra + 20 por racha. Si alguien la arma
     se sube de nivel; si no, otra frase del mismo nivel. Nivel guardado en la tele.
     Criterio de la tele: todos arman la misma frase a la vez desde su celular; cada uno tiene sus 3 intentos. */
  function juegoFrases(T,actualizar){
    const NIV={1:{grupo:1,segundos:65,giro:18,senuelos:0},2:{grupo:1,segundos:60,giro:15,senuelos:1},3:{grupo:2,segundos:70,giro:14,senuelos:1},4:{grupo:2,segundos:65,giro:12,senuelos:2},5:{grupo:3,segundos:75,giro:11,senuelos:2}};
    const cfgNivel=n=>NIV[n]||{grupo:3,segundos:Math.max(60,75-(n-5)*2),giro:Math.max(8,11-(n-5)*.5),senuelos:Math.min(3,2+Math.floor((n-5)/2))};
    const DATOS=(typeof FRASES_EN_GIRO_DATOS!=="undefined"?FRASES_EN_GIRO_DATOS:[]).map((d,id)=>({...d,id,trampas:d.trampas||[],nivel:d.nivel||1}));
    const CLAVE="gya_tele_frases",INTENTOS=3;
    const jugadores=T.jug.map(j=>({pid:j.pid,n:j.n})),puntos={};jugadores.forEach(j=>puntos[j.pid]=0);
    let nivel=1;try{nivel=Math.max(1,parseInt(JSON.parse(localStorage.getItem(CLAVE)||"{}").nivel,10)||1);}catch(e){}const nivCel=nivelSoloTele(T,"frases");if(nivCel)nivel=nivCel;
    let ganR={},C=cfgNivel(nivel),frase=null,palabras=[],fichas=[],ord=[],ronda=0,tiempo=0,giroMs=0,girado=0,fase="jugando",errores={},resueltos={},armado={},lugar=0,racha=0,espera=0,muerto=false,ultSeg=-1,ult={},nivelFrase=nivel,gano=false;
    function elegir(){const g=C.grupo;let libres=DATOS;try{libres=Vistas.filtrar("frases_tele",DATOS,d=>d.texto);}catch(e){}if(!libres.length)libres=DATOS;
      const cerca=Math.min(...libres.map(d=>Math.abs(d.nivel-g))),pos=libres.filter(d=>Math.abs(d.nivel-g)===cerca),e=pos[Math.floor(Math.random()*pos.length)];
      try{Vistas.marcar("frases_tele",e.texto);}catch(x){}return e;}
    function nueva(){C=cfgNivel(nivel);nivelFrase=nivel;frase=elegir();if(!frase){terminar();return;}palabras=String(frase.texto).split(/\s+/);
      fichas=[...palabras,...frase.trampas.slice(0,C.senuelos)];ord=mezclar(fichas.map((_,i)=>i));if(ord.length>1&&ord.every((x,i)=>x===i))ord.push(ord.shift());
      ronda++;tiempo=C.segundos*1000;giroMs=C.giro*1000;errores={};resueltos={};armado={};ganR={};lugar=0;gano=false;fase="jugando";if(ronda>1)SND.turno();actualizar();}
    const fuera=pid=>(errores[pid]||0)>=INTENTOS;
    const listos=()=>jugadores.every(j=>resueltos[j.pid]||fuera(j.pid));
    function cerrar(){if(fase!=="jugando")return;gano=lugar>0;if(gano){nivel++;racha++;try{localStorage.setItem(CLAVE,JSON.stringify({nivel}));}catch(e){}if(nivCel)subirNivelCel(T,"frases",nivel);}else racha=0;
      fase="revela";espera=3600;sfx(gano?"aplausos":"abucheo");actualizar();}
    function terminar(){fase="fin";
      const f=jugadores.map(j=>({n:nombreDe(T,j.pid),av:avDe(T,j.pid),v:puntos[j.pid]||0})).sort((a,b)=>b.v-a.v);const emp=f.length>1&&f[0].v===f[1].v;
      podioTele({juego:"FRASES EN GIRO",titulo:f.length<2?"¡"+String(f[0]?f[0].n:"").toUpperCase()+" SUMÓ "+(f[0]?f[0].v:0)+"!":emp?"¡EMPATE!":"¡GANÓ "+String(f[0].n).toUpperCase()+"!",
        sub:"100 + 3 por segundo que sobra + racha · llegaron al nivel "+nivel,equipo:f.length<2,filas:f.map(x=>({n:x.n,av:x.av,pts:x.v+" pts"}))});actualizar();}
    function accion(m){
      if(m.a==="otra"&&fase==="fin"&&m.pid===T.mando){T.otra();return;}
      if(m.a==="or_saltar"&&fase==="jugando"&&m.pid===T.mando){cerrar();return;}
      if(m.a==="or_terminar"&&m.pid===T.mando&&fase!=="fin"){terminar();return;}
      if(!(m.pid in puntos)){puntos[m.pid]=0;jugadores.push({pid:m.pid,n:nombreDe(T,m.pid)});}
      if(fase!=="jugando"||Number(m.r)!==ronda||resueltos[m.pid]||fuera(m.pid))return;
      const o=(Array.isArray(m.orden)?m.orden.map(Number):[]);if(new Set(o).size!==o.length||o.some(i=>!(i>=0&&i<fichas.length)))return;
      if(m.a==="or_arma"){armado[m.pid]=o.slice(0,palabras.length);actualizar();return;}
      if(m.a!=="or_resp"||o.length!==palabras.length)return;
      if(o.every((i,k)=>sinTilde(fichas[i])===sinTilde(palabras[k]))){const pts=100+Math.ceil(tiempo/1000)*3+racha*20;resueltos[m.pid]=++lugar;puntos[m.pid]+=pts;ganR[m.pid]=pts;ult[m.pid]={ok:true,t:Date.now(),txt:"¡La armaste! +"+pts};SND.ok();
        /* Fluido (20/12/2026): si ya terminaron todos, cierra al toque y el celular muestra el popup del resultado. */
        if(listos()){cerrar();return;}actualizar();return;}
      const enLugar=o.filter((i,k)=>sinTilde(fichas[i])===sinTilde(palabras[k])).length;errores[m.pid]=(errores[m.pid]||0)+1;armado[m.pid]=[];tiempo=Math.max(0,tiempo-10000);ord=mezclar(ord);SND.mal();
      ult[m.pid]={ok:false,t:Date.now(),txt:enLugar+" de "+palabras.length+" en su lugar · −10 s · "+(INTENTOS-errores[m.pid]?"te quedan "+(INTENTOS-errores[m.pid])+" intentos":"sin intentos")};
      if(tiempo<=0||listos()){cerrar();return;}actualizar();}
    function tic(dt){
      if(fase==="fin"||muerto)return;
      if(fase==="revela"){espera-=dt;if(espera<=0)nueva();return;}
      const a=tiempo;tiempo=Math.max(0,tiempo-dt);ticFinal(a,tiempo);if(tiempo<=0){SND.tiempo();cerrar();return;}
      giroMs-=dt;if(giroMs<=0){giroMs=C.giro*1000;ord=mezclar(ord);girado=Date.now();SND.turno();actualizar();return;}
      const sg=Math.ceil(tiempo/1000);if(sg!==ultSeg){ultSeg=sg;actualizar();}}
    function pintar(raiz){
      const GB="presentacion-y-locucion-extensiones/Giro/";
      if(!frase){raiz.innerHTML=`<div class="tl-centro"><h1>Preparando…</h1></div>`;return;}
      const rev=fase!=="jugando",solo=jugadores.length===1,mio=solo?(armado[jugadores[0].pid]||[]):[],usadas=new Set(mio);
      /* 24/12/2026 (Gonzalo: «Frases en giro hace tintineos en las palabras»): la tele se repinta cada segundo y las palabras
         puestas / reveladas / mezcladas volvían a animarse cada vez. Ahora solo se anima lo que recién aparece. */
      const clave=ronda+"|"+fase,prevMio=clave===frPint.k?frPint.n:0,animRev=rev&&clave!==frPint.k,animGiro=girado!==frPint.g&&Date.now()-girado<900;frPint={k:clave,n:mio.length,g:girado};
      const jug=jugadores.map(j=>{const a=armado[j.pid]||[];
        return`<span class="${resueltos[j.pid]?"tl-or-ok":""}${fuera(j.pid)?" tl-sb-fallo":""}">${resueltos[j.pid]?resueltos[j.pid]+"º ✓ ":fuera(j.pid)?"✘ ":""}${esc(j.n)} · <b>${puntos[j.pid]}</b>${!solo&&!rev&&!resueltos[j.pid]&&a.length?`<em class="tl-or-mini">${a.map(i=>esc(fichas[i])).join(" ")}</em>`:""}</span>`;}).join("");
      raiz.innerHTML=`<div class="tl-or tl-or-fra"><img class="tl-or-fondo" src="${GB}estudios/Giro_estudio_principal_16x9.webp" alt="">
        <div class="tl-or-top"><span>💬 FRASES EN GIRO</span><span>NIVEL ${nivelFrase}${C.senuelos?" · "+C.senuelos+" trampa"+(C.senuelos>1?"s":""):""} · 🌀 gira en ${Math.max(0,Math.ceil(giroMs/1000))} s</span><span class="tl-or-reloj${tiempo<=10000?" tl-urgente":""}" id="tlOrReloj">${Math.ceil(tiempo/1000)}</span></div>
        <div class="tl-or-card"><small>ORDENÁ LA FRASE</small><p class="tl-or-pista">${esc(frase.pista||"")}</p>
          <div class="tl-or-slots">${palabras.map((x,k)=>rev?`<span class="tl-or-vista${animRev?"":" tl-quieto"}">${esc(x)}</span>`:mio[k]!=null?`<span class="tl-or-puesta${k>=prevMio?"":" tl-quieto"}">${esc(fichas[mio[k]])}</span>`:`<span></span>`).join("")}</div>
          ${rev?`<p class="tl-sb-res">${gano?"🎉 ¡La armaron! Pasan al nivel "+nivel:"😮 Nadie la armó · otra frase del mismo nivel"}</p>`:`<div class="tl-or-fichas${animGiro?" tl-sb-mezcla":""}">${ord.map(i=>`<span class="${usadas.has(i)?"tl-or-usada":""}">${esc(fichas[i])}</span>`).join("")}</div>`}</div>
        <div class="tl-or-jug">${jug}</div>
        <p class="tl-or-ayuda">${rev?"⏳ Ya viene la siguiente…":"📱 Armala en tu celular · 3 intentos · cada error resta 10 s"+(C.senuelos?" · ¡hay palabras de más!":"")}</p>${rev?"":ayudaCtl(LRM("Flechas y OK: elegí las palabras en orden","Arrows and OK: pick the words in order","Стрелки и OK: выбирай слова по порядку"))}</div>`;
    }
    let foco=-1,sel=[],selR=0,frPint={k:"",n:0,g:0};const SEL_FR=".tl-or-fichas span";
    function ctlPintar(raiz){if(selR!==ronda){sel=[];selR=ronda;}if(fase!=="jugando")return;
      const els=marcarCtl(raiz,SEL_FR,foco);els.forEach((e,p)=>e.classList.toggle("tl-ctl-sel",sel.includes(ord[p])));
      if(sel.length&&jugadores.length!==1){const slots=raiz.querySelectorAll(".tl-or-slots span");slots.forEach((s,i)=>{s.textContent=sel[i]!=null?fichas[sel[i]]:"";s.classList.toggle("tl-ctl-sel",sel[i]!=null);});}}
    function tecla(d,raiz){
      if(fase==="fin"){if(d==="select")T.otra();return true;}
      if(fase!=="jugando")return true;if(selR!==ronda){sel=[];selR=ronda;}
      if(d!=="select"){foco=navCtl([...raiz.querySelectorAll(SEL_FR)],foco,d);ctlPintar(raiz);return true;}
      if(foco<0){foco=0;ctlPintar(raiz);return true;}
      const i=ord[foco];if(i==null||resueltos.tv||fuera("tv"))return true;
      if(sel.includes(i))sel=sel.filter(x=>x!==i);else sel.push(i);
      if(sel.length>=palabras.length){const o=sel.slice(0,palabras.length);sel=[];accion({pid:"tv",a:"or_resp",r:ronda,orden:o});return true;}
      accion({pid:"tv",a:"or_arma",r:ronda,orden:sel.slice()});return true;}
    function cel(){
      if(fase==="fin")return{pantalla:"fin",juego:"frases",resumen:"Mirá el podio en la tele 🏆"};
      return{pantalla:"ordenar",juego:"frases",fase,ronda,pista:frase?frase.pista:"",fichas,ord,n:palabras.length,unir:" ",nivel:nivelFrase,seg:Math.ceil(tiempo/1000),
        resueltos:Object.keys(resueltos),mal:errores,fuera:jugadores.filter(j=>fuera(j.pid)).map(j=>j.pid),intentos:INTENTOS,pts:puntos,ult,respuesta:fase==="revela"&&frase?frase.texto:"",gan:ganR,gano,nivelSig:nivel};
    }
    setTimeout(()=>{if(!muerto)nueva();},50);
    return{accion,tic,pintar,cel,tecla,ctlPintar,fin(){muerto=true;}};
  }

  function juegoCien(T,actualizar){
    const MULT=[1,2,3],ERRORES=3;
    /* Con dos celulares, alternan una respuesta cada uno sobre el mismo tablero. */
    const ordenDos=T.jug.length===2?T.jug.map(j=>j.pid):[];
    const dos=ordenDos.length===2;
    let turnoDos=dos?Math.max(0,ordenDos.indexOf(T.mando)):0;
    const turnoActual=()=>dos?ordenDos[turnoDos]:T.mando;
    const norm=s=>sinTilde(s).replace(/[^A-Z0-9]/g,"");
    const sing=s=>{const f=new Set([s]);if(s.length>4&&s.endsWith("CES"))f.add(s.slice(0,-3)+"Z");if(s.length>3&&s.endsWith("ES")){f.add(s.slice(0,-2));f.add(s.slice(0,-1));}else if(s.length>2&&s.endsWith("S"))f.add(s.slice(0,-1));return f;};
    const misma=(a,b)=>{const fa=sing(a);for(const x of sing(b))if(fa.has(x))return true;return false;};
    /* Misma memoria que el 100 Rioplatenses del celular (gya_cien_rioplatenses.usadas). */
    function elegir(ya){
      let d={};try{d=JSON.parse(localStorage.getItem("gya_cien_rioplatenses")||"{}")||{};}catch(e){}
      let usadas=Array.isArray(d.usadas)?d.usadas:[];let libres=CIEN_PREGUNTAS.filter(p=>!usadas.includes(p.id)&&!ya.includes(p.id));
      if(!libres.length){usadas=[...ya];libres=CIEN_PREGUNTAS.filter(p=>!ya.includes(p.id));}
      const p=libres[Math.floor(Math.random()*libres.length)];usadas.push(p.id);d.usadas=usadas;try{localStorage.setItem("gya_cien_rioplatenses",JSON.stringify(d));}catch(e){}return p;
    }
    let ronda=0,puntos=0,preg=null,abiertas=new Set(),errores=0,fase="jugando",ya=[],timer=null,ultimo=null,cambio=0,recien=-1,pose="tarjetas",muerto=false;
    /* El mismo programa que el Rosco: estudio de fondo y Giro en su atril que lee la
       pregunta (voz de la tele, la más grave que tenga) y reacciona con sus frases grabadas. */
    const GB="presentacion-y-locucion-extensiones/Giro/";
    let audioGiro=null;
    function hablar(t){try{if(!window.speechSynthesis||muerto)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang="es-UY";u.rate=.95;
      const vm=typeof obtenerVozMasculina==="function"?obtenerVozMasculina():null;if(vm){u.voice=vm;u.pitch=.9;}else u.pitch=.75;speechSynthesis.speak(u);}catch(e){}}
    const ultimaFrase={};
    function fraseGiro(tipo){const ops=[1,2,3,4].map(n=>tipo+"-"+n).filter(f=>f!==ultimaFrase[tipo]);const f=ops[Math.floor(Math.random()*ops.length)];ultimaFrase[tipo]=f;
      try{if(audioGiro)audioGiro.pause();try{speechSynthesis.cancel();}catch(e){}audioGiro=new Audio(GB+"voz/reacciones/giro-"+f+".mp3");audioGiro.play().catch(()=>{});}catch(e){}}
    function nueva(){preg=elegir(ya);ya.push(preg.id);abiertas=new Set();errores=0;fase="jugando";recien=-1;pose="tarjetas";actualizar();
      setTimeout(()=>{if(!muerto&&fase==="jugando")hablar(`Ronda ${ronda+1}${MULT[ronda]>1?", vale por "+MULT[ronda]:""}. ${preg.pregunta}`);},600);}
    function cerrar(){fase="entre";pose=abiertas.size===preg.respuestas.length?"festejando":"sorprendido";recien=-1;preg.respuestas.forEach((_,i)=>abiertas.add(i));actualizar();clearTimeout(timer);
      timer=setTimeout(()=>{ronda++;if(ronda>=MULT.length&&!finHecha){iniciarFinal();return;}if(ronda>=MULT.length){fase="fin";try{const r=JSON.parse(localStorage.getItem("gya_tele_records")||"{}");if(puntos>(r.cien||0)){r.cien=puntos;localStorage.setItem("gya_tele_records",JSON.stringify(r));}}catch(e){}
        podioTele({juego:"100 RIOPLATENSES",titulo:"¡LO LOGRARON!",sub:"Lo que dijo la gente, en "+MULT.length+" rondas",equipo:true,filas:[{n:"Todo el grupo",pts:puntos+" puntos"}]});
        actualizar();}else{SND.turno();nueva();}},4500);}
    /* Ronda final como en el celular (29/11/2026, Vale; cien-rioplatenses.js, 06/11/2026): después de la ronda 3,
       Giro contesta 5 preguntas rápidas (sus respuestas quedan tapadas) y después el grupo tiene 25 s para las
       mismas 5 sin repetir lo que dijo Giro. Si entre los dos llegan a 150, premio de 200 puntos. */
    const FINAL={preguntas:5,segundos:25,meta:150,premio:200,pesosGiro:[.15,.2,.2,.17,.13,.08]};
    let fin=null,finHecha=false,finT=null;
    const buscar=(p,v)=>p.respuestas.findIndex(r=>[r.texto,...(r.alias||[])].some(a=>{const an=norm(a);return an&&(an===v||misma(an,v));}));
    function iniciarFinal(){finHecha=true;const preguntas=[];for(let k=0;k<FINAL.preguntas;k++){const p=elegir(ya);if(!p)break;ya.push(p.id);preguntas.push(p);}
      if(preguntas.length<FINAL.preguntas){finHecha=true;cerrarFinalPodio();return;}
      const giro=preguntas.map(p=>{let r=Math.random(),i=-1;for(let k=0;k<FINAL.pesosGiro.length;k++){r-=FINAL.pesosGiro[k];if(r<0){i=k;break;}}if(i>=p.respuestas.length)i=-1;
        return i<0?{texto:"…",i:-1,puntos:0}:{texto:p.respuestas[i].texto,i,puntos:p.respuestas[i].puntos};});
      fin={preguntas,giro,vos:[],actual:0,resto:FINAL.segundos*1000,giroVisto:0,revelado:-1,giroTotal:0,total:0,logro:false};fase="final-giro";pose="tarjetas";SND.turno();
      hablar("¡Ronda final! Primero contesto yo. Después tienen veinticinco segundos.");actualizar();
      clearInterval(finT);finT=setInterval(()=>{if(muerto||!fin){clearInterval(finT);return;}fin.giroTotal+=fin.giro[fin.giroVisto].puntos;fin.giroVisto++;SND.tic();
        if(fin.giroVisto>=FINAL.preguntas){clearInterval(finT);fase="final-espera";}actualizar();},900);}
    function responderFinal(r){if(!fin||fase!=="final-vos")return;fin.vos.push(r);fin.actual++;SND.tic();if(fin.actual>=FINAL.preguntas)cerrarFinal();else actualizar();}
    function cerrarFinal(){if(!fin||fase!=="final-vos")return;fase="final-revela";while(fin.vos.length<FINAL.preguntas)fin.vos.push({texto:"⏱",i:-1,puntos:0});
      fin.total=fin.giroTotal;actualizar();clearInterval(finT);
      finT=setInterval(()=>{if(muerto||!fin){clearInterval(finT);return;}fin.revelado++;const v=fin.vos[fin.revelado];if(v){fin.total+=v.puntos;if(v.puntos)SND.ok();else SND.mal();}
        if(fin.revelado>=FINAL.preguntas-1){clearInterval(finT);fin.logro=fin.total>=FINAL.meta;if(fin.logro){puntos+=FINAL.premio;sfx("aplausos");pose="festejando";}else{sfx("abucheo");pose="sorprendido";}
          actualizar();clearTimeout(timer);timer=setTimeout(()=>{if(!muerto)cerrarFinalPodio();},5000);return;}actualizar();},1100);}
    function cerrarFinalPodio(){fase="fin";try{const r=JSON.parse(localStorage.getItem("gya_tele_records")||"{}");if(puntos>(r.cien||0)){r.cien=puntos;localStorage.setItem("gya_tele_records",JSON.stringify(r));}}catch(e){}
      podioTele({juego:"100 RIOPLATENSES",titulo:fin&&fin.logro?"¡LLEGARON A LA META!":"¡LO LOGRARON!",sub:"3 rondas y la ronda final con Giro"+(fin?" · final: "+fin.total+"/"+FINAL.meta:""),equipo:true,filas:[{n:"Todo el grupo",pts:puntos+" puntos"}]});actualizar();}
    function tic(dt){if(fase!=="final-vos"||!fin)return;const a=fin.resto;fin.resto=Math.max(0,fin.resto-dt);ticFinal(a,fin.resto);if(fin.resto<=0){SND.tiempo();cerrarFinal();return;}
      const sg=Math.ceil(fin.resto/1000);if(sg!==fin.sg){fin.sg=sg;actualizar();}}
    function accion(m){
      if(fase==="fin"){if(m.a==="otra")T.otra();return;}
      if(fase==="final-espera"&&m.a==="cf_empezar"){fase="final-vos";fin.resto=FINAL.segundos*1000;SND.arranca();actualizar();return;}
      if(fase==="final-vos"&&m.a==="cf_paso"){responderFinal({texto:"—",i:-1,puntos:0});return;}
      if(fase==="final-vos"&&m.a==="responder"){const crudo=limpio(m.txt,24),v=norm(crudo);if(!v)return;const p=fin.preguntas[fin.actual],i=buscar(p,v),g=fin.giro[fin.actual];
        if(i>=0&&i===g.i){ultimo={tipo:"repe",txt:"¡Repetida! Giro ya dijo eso: digan otra"};cambio=Date.now();SND.mal();actualizar();return;}
        responderFinal({texto:crudo,i,puntos:i>=0?p.respuestas[i].puntos:0});return;}
      if(m.a!=="responder"||fase!=="jugando"||(dos&&m.pid!==turnoActual()))return;const v=norm(limpio(m.txt,40));if(!v)return;
      if(dos)turnoDos=(turnoDos+1)%2;
      const i=preg.respuestas.findIndex(r=>[r.texto,...r.alias].some(a=>{const an=norm(a);return an&&(an===v||misma(an,v));}));
      cambio=Date.now();
      if(i>=0&&!abiertas.has(i)){abiertas.add(i);recien=i;pose="festejando";puntos+=preg.respuestas[i].puntos*MULT[ronda];ultimo={tipo:"ok",i};SND.ok();
        hablar(`¡Está! ${preg.respuestas[i].texto}. ${preg.respuestas[i].puntos} puntos.`);
        if(abiertas.size===preg.respuestas.length){sfx("aplausos");cerrar();return;}}
      else if(i>=0){ultimo={tipo:"repe",txt:preg.respuestas[i].texto};recien=-1;sonar(420,.1,"sine",.05);hablar(preg.respuestas[i].texto+" ya está en el tablero.");}
      else{errores++;recien=-1;pose="confundido";ultimo={tipo:"mal",txt:limpio(m.txt,24)};SND.mal();fraseGiro("error");if(errores>=ERRORES){cerrar();return;}}
      actualizar();
    }
    function pintar(raiz,quien){
      if(fin&&/^final/.test(fase)){
        const filas=fin.preguntas.map((p,i)=>{const g=fin.giro[i],v=fin.vos[i],verG=fase==="final-revela"&&i<=fin.revelado,verV=fase==="final-revela"&&i<=fin.revelado;
          return`<div class="tl-cf-fila${fase==="final-vos"&&i===fin.actual?" tl-cf-actual":""}"><span class="tl-cf-preg">${esc(p.pregunta)}</span>
            <span class="tl-cf-giro">${i<fin.giroVisto?(verG?`${esc(g.texto)} <em>${g.puntos}</em>`:"🔒 tapada"):"…"}</span>
            <span class="tl-cf-vos">${v?(verV?`${esc(v.texto)} <em>${v.puntos}</em>`:"✔ respondida"):fase==="final-vos"&&i===fin.actual?"✍️ …":""}</span></div>`;}).join("");
        const msg=fase==="final-giro"?"🤖 Primero contesta Giro…":fase==="final-espera"?`🤖 Giro sumó ${fin.giroTotal}. Les faltan ${Math.max(0,FINAL.meta-fin.giroTotal)} · 📱 ${esc(quien||"el del control")} toca «¡Empezar!»`
          :fase==="final-vos"?`⏱ ${Math.ceil(fin.resto/1000)} s · ${fin.actual+1}/${FINAL.preguntas}: ${esc(fin.preguntas[fin.actual].pregunta)}`
          :fin.revelado>=FINAL.preguntas-1?(fin.logro?`🎉 ¡${fin.total} puntos! Llegaron a la meta: +${FINAL.premio}`:`😮 ${fin.total} de ${FINAL.meta}: no llegaron`):"👀 Veamos qué dijo la gente…";
        const flash=ultimo&&ultimo.tipo==="repe"&&Date.now()-cambio<1800?`<div class="tl-flash tl-paso">${esc(ultimo.txt)}</div>`:"";
        raiz.innerHTML=`<div class="tl-cien tl-cien-estudio">
          <div class="tl-cien-giro"><img class="tl-cien-pose" src="${GB}Giro_${pose}.png" alt="Giro"><img class="tl-cien-atril" src="${GB}elementos/Giro_atril_oficial_chico.webp" alt=""></div>
          <div class="tl-cien-centro"><div class="tl-cien-top"><span>🔥 RONDA FINAL</span><span>META ENTRE LOS DOS: ${FINAL.meta}</span><span class="tl-cien-pts">⭐ ${puntos}</span></div>
          <div class="tl-cf"><div class="tl-cf-fila tl-cf-th"><span>Pregunta</span><span>🤖 Giro</span><span>🙋 Ustedes</span></div>${filas}
          <div class="tl-cf-tot"><span>Giro <b>${fin.giroTotal}</b></span><span>Total <b>${fase==="final-revela"?fin.total:fin.giroTotal}</b>/${FINAL.meta}</span></div></div>
          <p class="tl-ayuda tl-cf-msg">${msg}</p>${fase==="final-vos"?tecladoTV(true):""}</div>${flash}</div>`;return;}
      if(fase==="fin"){let r={};try{r=JSON.parse(localStorage.getItem("gya_tele_records")||"{}");}catch(e){}
        raiz.innerHTML=`<div class="tl-centro tl-fin"><h1>¡${puntos} puntos! 🎉</h1><p class="tl-ayuda">Récord del grupo en esta tele: ${r.cien||puntos} puntos</p><p class="tl-ayuda">${quien?esc(quien)+": desde el celular podés jugar otra vez o volver al menú.":""}</p></div>`;return;}
      const quienResponde=dos?nombreDe(T,turnoActual()):quien;
      const cat=(typeof CIEN_CATEGORIAS!=="undefined"?CIEN_CATEGORIAS:[]).find(c=>c.id===preg.categoria)||{icono:"💬",nombre:""};
      const panel=preg.respuestas.map((r,i)=>abiertas.has(i)?`<div class="tl-resp tl-abierta${i===recien?" tl-recien":""}"><span class="tl-resp-n">${i+1}</span><b>${esc(r.texto)}</b><em>${r.puntos}</em></div>`:`<div class="tl-resp"><span class="tl-resp-n">${i+1}</span></div>`).join("");
      const flash=ultimo&&Date.now()-cambio<1600?(ultimo.tipo==="mal"?`<div class="tl-equis-grande">✘<small>«${esc(ultimo.txt)}» no está</small></div>`:ultimo.tipo==="repe"?`<div class="tl-flash tl-paso">${esc(ultimo.txt)} ya está</div>`:""):"";
      raiz.innerHTML=`<div class="tl-cien tl-cien-estudio">
        <div class="tl-cien-giro"><img class="tl-cien-pose" src="${GB}Giro_${pose}.png" alt="Giro"><img class="tl-cien-atril" src="${GB}elementos/Giro_atril_oficial_chico.webp" alt=""></div>
        <div class="tl-cien-centro"><div class="tl-cien-top"><span>${cat.icono} ${esc(cat.nombre)}</span><span>RONDA ${ronda+1}/3 · VALE x${MULT[ronda]}</span><span class="tl-cien-pts">⭐ ${puntos}</span></div>
        <h1 class="tl-pregunta">${esc(preg.pregunta)}</h1><div class="tl-tablero">${panel}</div>
        <div class="tl-equis">${[0,1,2].map(i=>`<span class="${i<errores?"tl-on":""}">✘</span>`).join("")}</div>
        <p class="tl-ayuda">🎮 ${quienResponde?esc(quienResponde)+" responde ahora"+(dos?" · después juega el otro":""):LRM("Escribí la respuesta con las flechas y OK","Type the answer with the arrows and OK","Пиши ответ стрелками и OK")}</p>${tecladoTV(false)}</div>${flash}</div>`;
    }
    /* 24/12/2026 (Gonzalo: «100 rioplatenses como el ahorcado: abajo un teclado para jugar con el control»): teclado en la tele;
       flechas mueven, OK aprieta la tecla, ✔ manda la respuesta (como si la escribiera el del turno). El celular sigue igual. */
    const FILAS_TV=["QWERTYUIOP","ASDFGHJKLÑ","ZXCVBNM"];let txtTV="",focoTV=-1;const SEL_CI=".tl-cien-teclado [data-k]";
    function tecladoTV(final){const k=c=>`<span data-k="${c}">${c}</span>`;
      return`<div class="tl-cien-teclado"><div class="tl-cien-escrito">${esc(txtTV)}<i>▏</i></div>${FILAS_TV.map((f,i)=>`<div>${[...f].map(k).join("")}${i===2?`<span data-k="borrar" class="tl-ct-ancha">⌫</span>`:""}</div>`).join("")}
        <div><span data-k="espacio" class="tl-ct-esp">${LRM("Espacio","Space","Пробел")}</span>${final?`<span data-k="paso" class="tl-ct-ancha">⏭ ${LRM("Paso","Pass","Пас")}</span>`:""}<span data-k="enviar" class="tl-ct-ok">✔ ${LRM("Responder","Answer","Ответить")}</span></div></div>`;}
    function ctlPintar(raiz){if(raiz.querySelector(".tl-cien-teclado"))marcarCtl(raiz,SEL_CI,focoTV);}
    function tecla(d,raiz){
      if(fase==="fin"){if(d==="select")T.otra();return true;}
      if(fase==="final-espera"){if(d==="select")accion({a:"cf_empezar",pid:T.mando||"tv"});return true;}
      if(fase!=="jugando"&&fase!=="final-vos")return true;
      const els=[...raiz.querySelectorAll(SEL_CI)];if(!els.length)return true;
      if(d!=="select"){focoTV=navCtl(els,focoTV,d);marcarCtl(raiz,SEL_CI,focoTV);return true;}
      if(focoTV<0){focoTV=0;marcarCtl(raiz,SEL_CI,focoTV);return true;}
      const k=els[focoTV]?.dataset.k;if(!k)return true;
      if(k==="borrar")txtTV=txtTV.slice(0,-1);else if(k==="espacio"){if(txtTV&&!txtTV.endsWith(" "))txtTV+=" ";}
      else if(k==="paso"){txtTV="";accion({a:"cf_paso",pid:T.mando||"tv"});return true;}
      else if(k==="enviar"){const v=txtTV.trim();if(!v)return true;txtTV="";accion({a:"responder",txt:v,pid:dos?turnoActual():(T.mando||"tv")});return true;}
      else if(txtTV.length<24)txtTV+=k;
      try{SND.tic();}catch(e){}const e=raiz.querySelector(".tl-cien-escrito");if(e)e.innerHTML=esc(txtTV)+"<i>▏</i>";return true;}
    nueva();
    return{accion,pintar,tic,tecla,ctlPintar,fin(){muerto=true;clearTimeout(timer);clearInterval(finT);try{speechSynthesis.cancel();}catch(e){}try{if(audioGiro)audioGiro.pause();}catch(e){}},cel(){
      if(fin&&/^final/.test(fase))return{pantalla:"cien_final",fase,actual:fin.actual,total:FINAL.preguntas,pregunta:fase==="final-vos"?fin.preguntas[fin.actual].pregunta:"",seg:Math.ceil(fin.resto/1000),giroTotal:fin.giroTotal,meta:FINAL.meta,
        repe:ultimo&&ultimo.tipo==="repe"&&Date.now()-cambio<1800?cambio:0,resultado:fase==="final-revela"&&fin.revelado>=FINAL.preguntas-1?(fin.logro?"🎉 ¡Llegaron a la meta! +"+FINAL.premio:"😮 No llegaron: "+fin.total+"/"+FINAL.meta):""};
      return fase==="fin"?{pantalla:"fin",juego:"cien",resumen:puntos+" puntos"}:{pantalla:"cien",puede:fase==="jugando",turno:dos?turnoActual():null,nombreTurno:dos?nombreDe(T,turnoActual()):"",pregunta:preg.pregunta};}};
  }

  /* =====================================================================
     CELULAR: solo manda lo que toca el jugador y muestra lo que le toca.
     ===================================================================== */
  function iniciarCel(nombreDirecto){
    despierta();
    const raiz=document.createElement("div");raiz.id="teleCel";raiz.className="tl-cel";document.body.appendChild(raiz);
    /* Sin menú de mantener apretado (búsqueda de Google, copiar…) en los controles. */
    raiz.addEventListener("contextmenu",e=>{if(!e.target.closest("input,textarea"))e.preventDefault();});
    document.addEventListener("selectstart",e=>{if(raiz.contains(e.target)&&!e.target.closest?.("input,textarea"))e.preventDefault();});
    let nombre=limpio(P.get("n")||"",14);try{if(!nombre)nombre=limpio(localStorage.getItem("gya_tele_nombre")||localStorage.getItem("gya_nombre")||"",14);}catch(e){}
    versionTele.mostrar=()=>sinTilde(String(nombre||"").trim())==="GONZALO";
    let ultimo=null,conectado=false,visto=0,estPid="",estSeq=0,hola=null,pantallaPintada="",holaN=0;
    let tfRonda=0,tfCategoria=0,tfRespuestas=[],tfInicioReloj=0,tfSegundos=0,tfEnvio=0,tfCompleto=null;
    let pzUltimo={x:.5,y:.5},numeroVozCel=null,tiroCel=null,sapoCel=null,penCel=null,btCel=null,trCel=null,huevoCel=null;
    const mandar=m=>{if(red)red.mandar(m);};
    /* 15/12/2026 (Gonzalo): anuncio en el celular cada 2 partidas terminadas en la tele, nunca en medio de una.
       Cuenta una partida al llegar a la pantalla final («fin») o al volver al menú tras jugar más de 90 s.
       El anuncio sale recién ahí (pantalla final o menú) y solo dentro de la app de Android (gya-ads-live.js). */
    let pubJugando=0,pubFin="";
    /* 24/12/2026: la voz que lee las preguntas de los juegos de la tele suena en este celular (Rosco, 100 Rioplatenses, Duelo…).
       Detalles de Android: hablar justo después de cancel() a veces no suena (se espera un poco), la voz puede quedar "en pausa"
       (resume) y, si el celular no deja hablar sin un toque, aparece «🔊 Tocá para escuchar». En el Rosco el micrófono se apaga
       antes de leer y la tele lo vuelve a abrir cuando este celular avisa que terminó («vozfin»). */
    let vozSesU="",vozNU=0,vozTexto=null,vozDesbloq=false;
    const vozAviso=on=>{let b=document.getElementById("tlVozToque");if(!on){b?.remove();return;}
      if(!b){b=document.createElement("button");b.type="button";b.id="tlVozToque";{const ru=!!(window.GYA_RU||window.GyaRuMenuActive?.()),en=!ru&&window.GYA_IDIOMA==="en";b.textContent=ru?"🔊 Нажми, чтобы услышать вопрос":en?"🔊 Tap to hear the question":"🔊 Tocá para escuchar la pregunta";}
        b.style.cssText="position:fixed;left:12px;right:12px;bottom:18px;z-index:2147483000;display:block;padding:14px 20px;border:0;border-radius:999px;background:#ffd23f;color:#3b1d00;font:900 17px system-ui;box-shadow:0 6px 18px rgba(0,0,0,.35)";
        b.onclick=()=>{vozAviso(false);if(vozTexto&&vozTexto.rosco)decirRosco(vozTexto.rosco,true);else if(vozTexto)decirVoz(vozTexto,true);};document.documentElement.appendChild(b);}};
    function decirVoz(m,toque){
      try{const ss=window.speechSynthesis;if(!ss)return;const u=new SpeechSynthesisUtterance(String(m.txt||"").slice(0,400));u.lang=String(m.lang||"es-UY");u.rate=Number(m.rate)||1;u.pitch=Number(m.pitch)||1;
        const vm=typeof obtenerVozMasculina==="function"?obtenerVozMasculina(u.lang):null;if(vm)u.voice=vm;
        let ya=false;const fin=()=>{if(ya)return;ya=true;if(m.rid!=null)mandar({t:"accion",a:"vozfin",rid:m.rid});};
        u.onend=()=>{vozAviso(false);fin();};
        u.onerror=e=>{if(e&&e.error==="not-allowed"&&!toque){vozAviso(true);return;}if(e&&(e.error==="interrupted"||e.error==="canceled"))return;fin();};
        try{ss.resume();}catch(e){}
        if(toque){ss.cancel();ss.speak(u);}else setTimeout(()=>{if(vozTexto===m){try{ss.resume();}catch(e){}ss.speak(u);}},180);
      }catch(e){}
    }
    function vozDeTele(m){
      const s=String(m.s||""),n=Number(m.n)||0;if(s===vozSesU&&n&&n<=vozNU)return;vozSesU=s;if(n)vozNU=n;
      try{speechSynthesis.cancel();}catch(e){}
      if(m.cx){vozTexto=null;vozAviso(false);return;}
      if(m.rid!=null)try{dcVoz(false);}catch(e){}
      vozTexto=m;decirVoz(m,false);
    }
    /* primer toque en la pantalla: se "despierta" la voz de Android para que después pueda hablar sola */
    addEventListener("pointerdown",()=>{if(vozDesbloq||!window.speechSynthesis)return;vozDesbloq=true;try{const u=new SpeechSynthesisUtterance(" ");u.volume=0;speechSynthesis.speak(u);}catch(e){}},{capture:true,passive:true});

    function finPartidaCel(m){
      try{
        const c=m.cel||{},clave=(m.juego||"")+"|"+(m.fase||"");
        let termino=false;
        if(m.fase==="juego"&&pubJugando&&(c.pantalla==="fin"||c.fase==="fin")&&m.juego)window.GyaPinterest?.played("tele-"+m.juego);
        if(m.fase==="juego"&&c.pantalla!=="fin"){if(!pubJugando)pubJugando=Date.now();pubFin="";}
        else if(m.fase==="juego"&&c.pantalla==="fin"){if(pubFin!==clave){pubFin=clave;termino=!!pubJugando;}pubJugando=0;}
        else if(m.fase==="menu"){if(pubJugando&&Date.now()-pubJugando>90000)termino=true;pubJugando=0;pubFin="";}
        if(termino&&window.GYAAds)window.GYAAds.complete("tele-"+(m.juego||"juego"),{},{celTele:true,
          alEmpezar:()=>mandar({t:"accion",a:"anuncio",on:true}),alTerminar:()=>mandar({t:"accion",a:"anuncio",on:false})});
      }catch(e){}
    }
    function pedirNombre(){
      raiz.innerHTML=`<div class="tl-cel-caja"><h2>📺 Sala de la tele</h2><p>Código <b>${codCel}</b></p><label>Tu nombre<input id="tlNombre" maxlength="14" value="${esc(nombre)}" placeholder="¿Cómo te llamás?"></label><button type="button" class="tl-boton tl-oro" id="tlEntrar">Entrar</button></div>`;
      const i=raiz.querySelector("#tlNombre");i.focus();
      raiz.querySelector("#tlEntrar").onclick=()=>{nombre=limpio(i.value,14);if(!nombre){i.focus();return;}try{localStorage.setItem("gya_tele_nombre",nombre);}catch(e){}entrar();};
    }
    function entrar(){
      raiz.innerHTML=`<div class="tl-cel-caja"><h2>Conectando con la tele…</h2><p>Código <b>${codCel}</b></p></div>`;
      conectar(codCel,()=>{conectado=true;const h=()=>{let pj="";try{pj=localStorage.getItem("gya_giro_personaje")||"";}catch(e){}let av="";try{av=localStorage.getItem("gya_avatar")||localStorage.getItem("gya_tele_avatar")||"";}catch(e){}let vr;if(holaN++%6===0)try{vr=[...Vistas.cargar("rosco")].slice(-3000);}catch(e){}let re=0;try{re=Number(sessionStorage.getItem("gya_tele_reingreso"))||0;}catch(e){}let pruebaTiro=false;try{pruebaTiro=sinTilde((localStorage.getItem("gya_nombre")||"").trim())==="VALE"&&sinTilde(nombre)==="VALE";}catch(e){}let niv={};try{const L=k=>{try{return JSON.parse(localStorage.getItem(k)||"{}")||{};}catch(e){return{};}};niv={rosco:L("gya_rosco_rioplatense").nivelMax||1,sopa:L("gya_sopa_fugaz").nivelMax||1,palabra:L("gya_palabra_secreta").nivel||1,silabario:L("gya_silabario_rioplatense").nivelMax||1,frases:L("gya_frases_en_giro").nivelMax||1,memoria:L("gya_memoria_en_giro").nivelMax||1,rueda:L("gya_rueda_de_letras").nivelMax||1};}catch(e){}mandar({t:"hola",n:nombre,pj,av,vr,niv,pruebaTiro,...(P.get("vincular")==="1"?{vincular:true}:{}),...(Date.now()<re?{reingreso:true}:{}),...(P.get("teleespejo")==="1"?{espejo:true}:{})});};h();hola=setInterval(h,4000);
        setTimeout(()=>{if(!ultimo)raiz.innerHTML=`<div class="tl-cel-caja"><h2>No encuentro la tele 🤔</h2><p>Revisá que el código <b>${codCel}</b> sea el que muestra la tele y que la tele siga abierta.</p><button type="button" class="tl-boton" onclick="location.reload()">Probar de nuevo</button><a class="tl-boton tl-chico" href="tele/?cambiar=1">Usar otra tele</a></div>`;},12000);},
        ()=>{raiz.innerHTML=`<div class="tl-cel-caja"><h2>Sin conexión</h2><p>No se pudo conectar (${esc(window.gyaFalloConexion||"sin respuesta")}). Probá con datos del celular.</p><button type="button" class="tl-boton" onclick="location.reload()">Reintentar</button></div>`;},
        m=>{if(m.t==="ruleta_sala"&&m.cod===codCel&&/^[0-9A-Z]{4,6}$/.test(String(m.sala||""))){irRuleta(String(m.sala),nombre);return;}
          if(m.t==="vistas"&&m.cod===codCel&&m.para===yo&&m.j==="rosco"&&Array.isArray(m.l)){try{Vistas.marcar("rosco",m.l.slice(0,40).map(String));}catch(e){}return;}
          if(m.t==="vozcien"&&m.cod===codCel&&m.para===yo){vozDeTele(m);return;}
          if(m.t==="echado"&&m.cod===codCel&&m.para===yo){echado();return;}
          /* Pool: las flechas y el OK del control de la tele llegan al pool de este celular (24/12/2026). */
          if(m.t==="poolk"&&m.cod===codCel&&m.para===yo){if(poolMarco&&poolMarco.contentWindow)try{poolMarco.contentWindow.postMessage({t:"gya-pool-key",k:String(m.k),v:m.v==="p"?"p":!!m.v},location.origin);}catch(_){}return;}
          /* La tele avisa que subiste de nivel jugando solo: se guarda en el juego del celular (06/12/2026). */
          if(m.t==="nivel"&&m.para===yo&&Number(m.n)>=1){const K={rosco:["gya_rosco_rioplatense","nivelMax"],sopa:["gya_sopa_fugaz","nivelMax"],palabra:["gya_palabra_secreta","nivel"],silabario:["gya_silabario_rioplatense","nivelMax"],frases:["gya_frases_en_giro","nivelMax"],memoria:["gya_memoria_en_giro","nivelMax"],rueda:["gya_rueda_de_letras","nivelMax"]}[m.juego];
            if(K){try{const d=JSON.parse(localStorage.getItem(K[0])||"{}")||{};if(!(Number(d[K[1]])>=Number(m.n))){d[K[1]]=Number(m.n);localStorage.setItem(K[0],JSON.stringify(d));}}catch(e){}}return;}
          if(m.t==="cerrada"&&m.cod===codCel){if(ultimo&&(ultimo.cel||{}).pantalla==="ruleta")return;teleCaida("cerrada");return;}
          if(m.t==="rul"&&m.cod===codCel){if(rulMarco&&rulMarco.contentWindow&&typeof m.pl==="string")try{rulMarco.contentWindow.postMessage({t:"gya-ruleta-puente",a:"msg",canal:"tvestado",pl:m.pl},location.origin);}catch(_){}return;}
          if(m.t==="estado"&&m.cod===codCel&&fueraDeSala)return;
          /* 24/12/2026: llegan por varios servidores a la vez; un estado viejo que llega tarde se descarta
             (en el Truco hacía saltar el puntaje 10 → 8 → 10 y la pantalla). Si la tele se reinició (número chico o 5 s sin nada), se acepta. */
          if(m.t==="estado"&&m.cod===codCel){const sq=Number(m.s)||0;if(estPid===m.pid&&sq<=estSeq&&estSeq-sq<400&&Date.now()-visto<5000)return;estPid=m.pid;estSeq=sq;}
          if(m.t==="estado"&&m.cod===codCel){finPartidaCel(m);ultimo=m;visto=Date.now();try{localStorage.setItem("gya_tele_vinculada",codCel);}catch(e){}pintar();}});
      window.addEventListener("pagehide",()=>{try{mandar({t:"chau"});}catch(e){}});
    }
    /* La tele se cerró o no contesta (29/11/2026, Vale): ya no queda trabado; se puede reintentar o salir de la sala.
       Si la tele vuelve, la pantalla del juego aparece sola. */
    let caidaPintada="";
    function teleCaida(tipo){
      if(fueraDeSala)return;
      if(tiroCel){tiroCel.parar();tiroCel=null;}if(sapoCel){sapoCel.parar();sapoCel=null;}if(penCel){penCel.parar();penCel=null;}if(btCel){btCel.parar();btCel=null;}if(trCel){trCel.parar();trCel=null;}
      if(caidaPintada===tipo&&raiz.querySelector(".tl-caida"))return;caidaPintada=tipo;pantallaPintada="";
      if(tipo!=="cerrada"&&pzeMarco){pzeMarco.remove();pzeMarco=null;}if(tipo!=="cerrada"&&poolMarco){poolMarco.remove();poolMarco=null;}
      raiz.innerHTML=`<div class="tl-cel-caja tl-caida">${tipo==="cerrada"?`<h2>La tele cerró la sala 📺</h2><p>Si la vuelven a abrir con el mismo código, este celular vuelve a entrar solo.</p>`:`<h2>La tele no responde 📺</h2><p>Revisá que la tele siga abierta y con internet.</p>`}
        <button type="button" class="tl-boton tl-oro" id="tlReconectar">🔄 Volver a conectar</button><button type="button" class="tl-boton" id="tlSalirSala">🚪 Salir de la sala</button></div>`;
      raiz.querySelector("#tlReconectar").onclick=()=>location.reload();raiz.querySelector("#tlSalirSala").onclick=()=>salirSala(false);
    }
    /* Salir de la sala desde el celular: avisa a la tele (si no queda nadie, vuelve a su menú) y va al inicio del juego. */
    /* La tele lo sacó con ✕: deja de pedir entrar; puede volver a entrar si quiere. */
    let fueraDeSala=false;
    function echado(){if(fueraDeSala)return;if(tiroCel){tiroCel.parar();tiroCel=null;}if(sapoCel){sapoCel.parar();sapoCel=null;}if(penCel){penCel.parar();penCel=null;}if(btCel){btCel.parar();btCel=null;}if(trCel){trCel.parar();trCel=null;}fueraDeSala=true;clearInterval(hola);hola=null;dcVoz(false);pantallaPintada="";if(pzeMarco){pzeMarco.remove();pzeMarco=null;}
      raiz.innerHTML=`<div class="tl-cel-caja tl-caida"><h2>Te sacaron de la sala 📺</h2><p>Desde la tele sacaron a <b>${esc(nombre)}</b> de la sala ${esc(codCel)}.</p>
        <button type="button" class="tl-boton tl-oro" id="tlReentrar">↩ Volver a entrar</button><button type="button" class="tl-boton" id="tlSalirSala">🚪 Salir</button></div>`;
      raiz.querySelector("#tlReentrar").onclick=()=>{try{sessionStorage.setItem("gya_tele_reingreso",String(Date.now()+15000));}catch(e){}location.reload();};
      raiz.querySelector("#tlSalirSala").onclick=()=>{location.href="index.html";};}
    function salirSala(preguntar){
      if(preguntar&&!confirm("¿Salir de la sala de la tele?"))return;
      if(tiroCel){tiroCel.parar();tiroCel=null;}if(sapoCel){sapoCel.parar();sapoCel=null;}if(penCel){penCel.parar();penCel=null;}if(btCel){btCel.parar();btCel=null;}if(trCel){trCel.parar();trCel=null;}
      clearInterval(hola);dcVoz(false);for(let k=0;k<3;k++)setTimeout(()=>{try{mandar({t:"chau",salir:true});}catch(e){}},k*150);
      setTimeout(()=>{try{red&&red.cerrar();}catch(e){}location.href="index.html";},600);
    }
    const accion=(a,extra={})=>{mandar({...extra,t:"accion",a});try{if(typeof vibrar==="function")vibrar(25);}catch(e){}};
    function pintarPuzzle(c,cab,soyMando){
      const menu=soyMando?'<button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button>':"";
      const enlazarMenu=()=>{const b=raiz.querySelector("#tlMenu");if(b)b.onclick=()=>{if(confirm("¿Volver al menú? El puzzle queda guardado en la tele."))accion("menu");};};
      if(c.fase==="config"){
        const clave="pz-config-"+JSON.stringify([soyMando,c.cat,c.indice,c.n,c.rot,c.guardado,c.listo,c.lista]);
        if(pantallaPintada===clave)return;pantallaPintada=clave;
        if(!soyMando){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🧩 Eligiendo Puzzle</h2><p>El celular con el control elige la imagen. Después todos podrán mover piezas.</p><button type="button" class="tl-boton" id="tlTomar">Tomar el control</button></div>`;raiz.querySelector("#tlTomar").onclick=()=>mandar({t:"tomar"});return;}
        const slug=c.lista?.[c.indice]||"",src=c.cat==="ciudad"?"assets/worlds/"+slug+".webp":"assets/puzzle/mini/"+slug+".webp";
        const cats={dibujo:"Dibujos",aventura:"Aventuras",heroe:"Héroes",ciudad:"Ciudades",gigante:"Gigantes"};
        const nums=c.cat==="gigante"?[500,1000]:c.cat==="aventura"?[49,70,100,150,300]:[12,25,49,70,100,150,300];
        raiz.innerHTML=cab+`<div class="tl-cel-caja tl-pz-config-cel"><h2>🧩 Elegí el Puzzle</h2>
          <div class="tl-pz-cel-cats">${Object.entries(cats).map(([k,v])=>`<button type="button" data-cat="${k}" class="${k===c.cat?"tl-pz-activo":""}">${v}</button>`).join("")}</div>
          ${slug?`<div class="tl-pz-cel-foto"><button type="button" id="tlPzPrev">‹</button><img src="${src}" alt="${esc(slug.replace(/-/g," "))}"><button type="button" id="tlPzNext">›</button></div><p>${esc(slug.replace(/-/g," "))} · ${c.indice+1}/${c.lista.length}</p>`:"<p>Cargando dibujos…</p>"}
          <div class="tl-pz-cel-nums">${nums.map(v=>`<button type="button" data-n="${v}" class="${v===c.n?"tl-pz-activo":""}">${v} piezas</button>`).join("")}</div>
          <button type="button" class="tl-boton tl-chico" id="tlPzRot">${c.rot?"🔄 Con giros · tocar para quitar":"Sin giros · tocar para activar"}</button>
          <button type="button" class="tl-boton tl-oro" id="tlPzStart" ${!slug||!c.listo?"disabled":""}>▶ Empezar</button>
          ${c.guardado?'<button type="button" class="tl-boton" id="tlPzResume">↪ Continuar el guardado</button>':""}${menu}</div>`;
        raiz.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>accion("pz_categoria",{cat:b.dataset.cat}));
        raiz.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>accion("pz_piezas",{n:Number(b.dataset.n)}));
        const prev=raiz.querySelector("#tlPzPrev"),next=raiz.querySelector("#tlPzNext");if(prev)prev.onclick=()=>accion("pz_imagen_elegir",{delta:-1});if(next)next.onclick=()=>accion("pz_imagen_elegir",{delta:1});
        raiz.querySelector("#tlPzRot").onclick=()=>accion("pz_rotacion",{rot:!c.rot});
        raiz.querySelector("#tlPzStart").onclick=()=>accion("pz_inicio");raiz.querySelector("#tlPzResume")?.addEventListener("click",()=>accion("pz_continuar"));enlazarMenu();return;
      }
      if(c.fase==="cargando"){
        if(pantallaPintada==="pz-cargando")return;pantallaPintada="pz-cargando";
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🧩 Armando piezas…</h2><p>El tablero va a aparecer en la tele.</p>${menu}</div>`;enlazarMenu();return;
      }
      if(c.fase==="fin"){
        if(pantallaPintada==="pz-fin-"+soyMando)return;pantallaPintada="pz-fin-"+soyMando;
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🏆 ¡Puzzle completo!</h2><p>${c.estado.n} piezas · ${Math.floor(c.estado.tiempo/60000)} min ${Math.floor(c.estado.tiempo%60000/1000)} s</p>${soyMando?'<button type="button" class="tl-boton tl-oro" id="tlPzOtro">Elegir otro Puzzle</button>':""}${menu}</div>`;
        raiz.querySelector("#tlPzOtro")?.addEventListener("click",()=>accion("pz_config"));enlazarMenu();return;
      }
      if(pantallaPintada!=="pz-juego"){
        pantallaPintada="pz-juego";
        raiz.innerHTML=cab+`<div class="tl-cel-caja tl-pz-control"><h2>🧩 Mirá la tele</h2><p id="tlPzEstado">Mové las piezas con el dedo acá abajo.</p>
          <div id="tlPzPad" class="tl-pz-pad" role="application" aria-label="Control táctil del puzzle"><span id="tlPzDot"></span><em>Arrastrá una pieza mirando la tele</em></div>
          <div class="tl-pz-cel-herr"><button type="button" data-op="pz_girar">🔄 Girar</button><button type="button" data-op="pz_acercar">＋ Zoom</button><button type="button" data-op="pz_alejar">－ Zoom</button><button type="button" data-op="pz_encuadrar">⤢ Ver todo</button><button type="button" data-op="pz_guia">👁 Guía</button><button type="button" data-op="pz_imagen">🖼️ Imagen</button></div>
          ${soyMando?'<button type="button" class="tl-boton tl-chico" id="tlPzOtro">Elegir otro Puzzle</button>':""}${menu}</div>`;
        const pad=raiz.querySelector("#tlPzPad"),dot=raiz.querySelector("#tlPzDot");let dedo=null,ultimoEnvio=0;
        const punto=e=>{const r=pad.getBoundingClientRect();return{x:Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y:Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))};};
        const gesto=(a,p)=>{pzUltimo=p;dot.style.left=p.x*100+"%";dot.style.top=p.y*100+"%";mandar({t:"accion",a,...p});};
        pad.onpointerdown=e=>{if(dedo!==null||ultimo?.cel?.dueno&&ultimo.cel.dueno!==yo)return;e.preventDefault();dedo=e.pointerId;try{pad.setPointerCapture(dedo);}catch(_){}gesto("pz_bajar",punto(e));};
        pad.onpointermove=e=>{if(dedo!==e.pointerId)return;e.preventDefault();const p=punto(e);dot.style.left=p.x*100+"%";dot.style.top=p.y*100+"%";pzUltimo=p;if(performance.now()-ultimoEnvio>55){ultimoEnvio=performance.now();gesto("pz_mover",p);}};
        const soltar=e=>{if(dedo!==e.pointerId)return;e.preventDefault();dedo=null;gesto("pz_soltar",punto(e));};pad.onpointerup=soltar;pad.onpointercancel=soltar;
        raiz.querySelectorAll("[data-op]").forEach(b=>b.onclick=()=>accion(b.dataset.op,pzUltimo));
        raiz.querySelector("#tlPzOtro")?.addEventListener("click",()=>{if(confirm("¿Elegir otro Puzzle? El actual queda guardado en la tele."))accion("pz_config");});enlazarMenu();
      }
      const estado=raiz.querySelector("#tlPzEstado");if(estado)estado.textContent=`${c.estado.pct}% armado · ${c.estado.n} piezas${c.dueno&&c.dueno!==yo?" · "+c.nombreDueno+" mueve una pieza":""}`;
    }
    function pintarTutti(c,cab,soyMando){
      const ronda=c.r||0,cats=c.cats||[],jug=c.jug||[],mis=jug.find(j=>j.pid===yo);
      if(!mis){raiz.innerHTML=cab+`<div class="tl-cel-caja tl-tf-fuera"><h2>Esperá a la próxima partida</h2></div>`;return;}
      const clave="gya_tele_tf_"+codCel+"_"+ronda;
      if(tfRonda!==ronda){tfRonda=ronda;tfCategoria=0;tfCompleto=null;tfEnvio=0;
        try{const v=JSON.parse(sessionStorage.getItem(clave)||"[]");tfRespuestas=Array.isArray(v)?v.slice(0,cats.length):[];}catch(e){tfRespuestas=[];}
        pantallaPintada="";}
      const guardar=()=>{try{sessionStorage.setItem(clave,JSON.stringify(tfRespuestas));}catch(e){}};
      const completas=()=>cats.length>0&&cats.every((_,i)=>{const v=(tfRespuestas[i]||"").trim();return v.length>=2&&sinTilde(v)[0]===c.letra;});
      const mandarProgreso=()=>{const v=completas();if(v!==tfCompleto){tfCompleto=v;accion("progreso",{r:ronda,completo:v});}};
      const enviar=()=>{tfEnvio=Date.now();accion("respuesta",{r:ronda,respuestas:tfRespuestas});};
      const menu=soyMando?'<button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button>':"";
      const enlazarMenu=()=>{const b=raiz.querySelector("#tlMenu");if(b)b.onclick=()=>{if(confirm("¿Terminar la partida y volver al menú?"))accion("menu");};};
      if(c.fase==="jugando"){
        /* El reloj llega cada 2,5 s; no se reconstruye el formulario con el teclado abierto. */
        if(pantallaPintada!=="tf-juego-"+ronda){
          pantallaPintada="tf-juego-"+ronda;
          raiz.innerHTML=cab+`<div class="tl-cel-caja tl-tf-juego"><div class="tl-tf-cab"><span>Ronda ${ronda}/3 · Letra <b>${esc(c.letra)}</b></span><strong id="tlTfReloj"></strong></div>
            <div class="tl-tf-cats">${cats.map((cat,i)=>`<button type="button" data-cat="${i}" class="${tfRespuestas[i]?"tl-tf-hecha":""}">${esc(cat)} ${tfRespuestas[i]?"✓":""}</button>`).join("")}</div>
            <label id="tlTfLabel">${esc(cats[tfCategoria]||"")}<input id="tlTfPalabra" maxlength="30" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Con ${esc(c.letra)}"></label>
            <div class="tl-tf-navega"><button type="button" class="tl-boton" id="tlTfAnterior">← Anterior</button><button type="button" class="tl-boton tl-oro" id="tlTfSiguiente">Siguiente →</button></div>
            <button type="button" class="tl-boton tl-tf-basta" id="tlTfBasta" disabled>¡BASTA! · Enviar todo</button><p id="tlTfAyuda">Completá todas las categorías para cantar basta.</p>${menu}</div>`;
          const input=raiz.querySelector("#tlTfPalabra");
          const actualizarCampo=()=>{const botones=raiz.querySelectorAll("[data-cat]");botones.forEach((b,i)=>{b.classList.toggle("tl-tf-activa",i===tfCategoria);b.classList.toggle("tl-tf-hecha",!!tfRespuestas[i]);b.textContent=cats[i]+(tfRespuestas[i]?" ✓":"");});
            raiz.querySelector("#tlTfLabel").firstChild.textContent=cats[tfCategoria]||"";input.value=tfRespuestas[tfCategoria]||"";input.placeholder="Con "+c.letra;raiz.querySelector("#tlTfBasta").disabled=!completas();};
          const salvar=()=>{tfRespuestas[tfCategoria]=limpio(input.value,30);guardar();mandarProgreso();const b=raiz.querySelector(`[data-cat="${tfCategoria}"]`);if(b){b.classList.toggle("tl-tf-hecha",!!tfRespuestas[tfCategoria]);b.textContent=cats[tfCategoria]+(tfRespuestas[tfCategoria]?" ✓":"");}raiz.querySelector("#tlTfBasta").disabled=!completas();};
          input.oninput=salvar;input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();salvar();tfCategoria=Math.min(cats.length-1,tfCategoria+1);actualizarCampo();input.focus();}};
          raiz.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{salvar();tfCategoria=Number(b.dataset.cat);actualizarCampo();input.focus();});
          raiz.querySelector("#tlTfAnterior").onclick=()=>{salvar();tfCategoria=Math.max(0,tfCategoria-1);actualizarCampo();input.focus();};
          raiz.querySelector("#tlTfSiguiente").onclick=()=>{salvar();tfCategoria=Math.min(cats.length-1,tfCategoria+1);actualizarCampo();input.focus();};
          raiz.querySelector("#tlTfBasta").onclick=()=>{salvar();if(!completas())return;accion("basta",{r:ronda,respuestas:tfRespuestas});raiz.querySelector("#tlTfBasta").disabled=true;raiz.querySelector("#tlTfAyuda").textContent="¡BASTA! Esperando a los demás…";setTimeout(()=>{const b=raiz.querySelector("#tlTfBasta");if(b)b.disabled=false;},1800);};
          actualizarCampo();enlazarMenu();mandarProgreso();
        }
        tfInicioReloj=Date.now();tfSegundos=c.resta||0;
        const reloj=raiz.querySelector("#tlTfReloj");if(reloj)reloj.textContent=Math.ceil(tfSegundos/1000)+" s";
        return;
      }
      if(c.fase==="cortada"||c.fase==="validando"){
        if(c.fase==="cortada"&&!c.recibidas?.[yo]&&Date.now()-tfEnvio>1200)enviar();
        const id="tf-espera-"+ronda+"-"+c.fase;if(pantallaPintada===id)return;pantallaPintada=id;
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>${c.fase==="cortada"?"¡BASTA!":"Revisando respuestas…"}</h2><p>${c.fase==="cortada"?"Se enviaron las palabras. Esperá los puntajes.":"La revisión se abre en todos los celulares."}</p>${menu}</div>`;enlazarMenu();return;
      }
      const clavePantalla=JSON.stringify([c.fase,c.puntos,c.pendientes,c.anuladas,c.extra,c.totales,c.historial,soyMando]);if(pantallaPintada===clavePantalla)return;pantallaPintada=clavePantalla;
      if(c.fase==="fin"){
        const orden=[...jug].sort((a,b)=>(c.ganadas[b.pid]||0)-(c.ganadas[a.pid]||0)||(c.totales[b.pid]||0)-(c.totales[a.pid]||0));
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🏆 Resultado final</h2>${orden.map((j,i)=>`<p>${["🥇","🥈","🥉"][i]||""} <b>${esc(j.n)}</b> · ${c.totales[j.pid]||0} puntos · ${c.ganadas[j.pid]||0} rondas</p>`).join("")}${soyMando?`<button type="button" class="tl-boton tl-oro" id="tlTfOtra">Jugar otra vez</button>${menu}`:""}</div>`;
        const otra=raiz.querySelector("#tlTfOtra");if(otra)otra.onclick=()=>accion("otra");enlazarMenu();return;
      }
      const pendientes=Object.entries(c.pendientes||{}),puntos=c.puntos||{};
      raiz.innerHTML=cab+`<div class="tl-cel-caja tl-tf-result"><h2>Letra ${esc(c.letra)} · ronda ${ronda}/3</h2><p>Revisá las palabras y los puntos. La tele solo muestra los totales.</p>
        <div class="tl-tf-total">${jug.map(j=>`<span>${esc(j.n)} <b>+${(puntos[j.pid]||[]).reduce((x,y)=>x+y,0)}</b></span>`).join("")}</div>
        ${cats.map((cat,i)=>`<section class="tl-tf-revision"><h3>${esc(cat)}</h3>${jug.map(j=>{const v=c.respuestas?.[j.pid]?.[i]||"",p=puntos[j.pid]?.[i]||0,k=j.pid+"|"+i,pend=pendientes.some(([,o])=>o.a===j.pid&&o.i===i);
          return`<div class="tl-tf-palabra"><span><b>${esc(j.n)}</b>: ${esc(v)||"—"}${c.anuladas?.[k]?" · anulada":""}</span><strong>${p}</strong>${v&&!pend&&j.pid===yo&&!c.marcas?.[j.pid]?.[i]&&!c.resueltas?.["apelar:"+k]?`<button data-apelar="${i}" type="button">Apelar</button>`:""}${p>0&&!pend&&j.pid!==yo&&!c.resueltas?.["anular:"+k]?`<button data-anular="${esc(j.pid)}|${i}" type="button">Anular</button>`:""}</div>`;}).join("")}</section>`).join("")}
        ${pendientes.filter(([,p])=>p.solicita!==yo).map(([id,p])=>`<div class="tl-tf-voto"><p>${p.tipo==="apelar"?"Apelación":"Pedido de anulación"}: <b>${esc((jug.find(j=>j.pid===p.a)||{}).n)}</b> · ${esc(c.cats[p.i])} · ${esc(c.respuestas?.[p.a]?.[p.i]||"")}</p>
          ${p.tipo==="apelar"?[0,5,10,20].map(n=>`<button data-decidir="${esc(id)}" data-p="${n}" type="button">${n} puntos</button>`).join(""):`<button data-decidir="${esc(id)}" data-v="1" type="button">Sí, anular</button><button data-decidir="${esc(id)}" data-v="0" type="button">Mantener</button>`}</div>`).join("")}
        ${pendientes.some(([,p])=>p.solicita===yo)?"<p>Esperando que otro jugador decida tu apelación.</p>":""}
        ${soyMando?`<button type="button" class="tl-boton tl-oro" id="tlTfSiguienteRonda" ${pendientes.length?"disabled":""}>${ronda===3?"Ver resultado final":"Siguiente letra →"}</button>${menu}`:""}</div>`;
      raiz.querySelectorAll("[data-apelar]").forEach(b=>b.onclick=()=>accion("apelar",{r:ronda,aid:yo,i:Number(b.dataset.apelar)}));
      raiz.querySelectorAll("[data-anular]").forEach(b=>b.onclick=()=>{const [aid,i]=b.dataset.anular.split("|");accion("anular",{r:ronda,aid,i:Number(i)});});
      raiz.querySelectorAll("[data-decidir]").forEach(b=>b.onclick=()=>accion("decidir",{r:ronda,id:b.dataset.decidir,...(b.dataset.p!==undefined?{p:Number(b.dataset.p)}:{v:b.dataset.v==="1"})}));
      const sig=raiz.querySelector("#tlTfSiguienteRonda");if(sig)sig.onclick=()=>accion("siguiente",{r:ronda});enlazarMenu();
    }

    /* Control native tvOS Ruleta: uses the current gya/tele room, preserving old Ruleta web. */
    function pintarRuletaNativa(c,cab,soyMando,miPid){
      const turno=c.jug?.[c.turno],miTurno=turno?.pid===miPid;
      const velocidad=c.fase==="tossup",bonus=c.fase==="bonus_resolver",fin=c.fase==="fin";
      const blocked=(velocidad&&(c.bloqueados||[]).includes(miPid))||
        (bonus&&(c.bonusListos||[]).includes(miPid));
      const puedeResponder=(velocidad||bonus)?!blocked:
        miTurno&&["girar","consonante","vocal"].includes(c.fase);
      const key="ruleta-nativa-"+JSON.stringify([
        c.fase,c.turno,c.usadas,c.jug,c.r,c.valor,c.cons,c.hayVoc,c.premio,soyMando,blocked
      ]);
      if(pantallaPintada!==key){
        pantallaPintada=key;
        const teclado=["consonante","vocal"].includes(c.fase)&&miTurno?
          [..."ABCDEFGHIJKLMNÑOPQRSTUVWXYZ"].filter(l=>
            c.fase==="vocal"?"AEIOU".includes(l):!"AEIOU".includes(l)).map(l=>
            '<button type="button" data-ruleta-letra="'+l+'" '+((c.usadas||[]).includes(l)?"disabled":"")+'>'+l+'</button>').join(""):"";
        const marcador=(c.jug||[]).map(j=>
          '<div style="display:flex;justify-content:space-between;gap:8px;margin:7px 0"><span>'+
          esc(j.n)+(j.pid===turno?.pid?" 🎯":"")+'</span><b>$'+(j.tot||0)+' · Ronda $'+(j.ronda||0)+'</b></div>').join("");
        raiz.innerHTML=cab+'<div class="tl-cel-caja"><h2>'+
          (velocidad?"⚡ Prueba de Velocidad":bonus?"⭐ Ronda Bonus":fin?"🏆 Resultado final":"🎡 La Ruleta")+
          '</h2><p>Ronda '+(c.r||0)+'/3 · '+esc(c.cat||"")+'</p>'+
          '<p id="tlRvEstado"></p><p id="tlRvTimer"></p><div>'+marcador+'</div>'+
          (miTurno&&c.fase==="girar"?
          '<button type="button" class="tl-boton tl-oro" id="tlRvGirar" '+(c.cons===0?"disabled":"")+'>Girar la ruleta</button>'+
          '<button type="button" class="tl-boton" id="tlRvVocal" '+((turno?.ronda||0)<250||!c.hayVoc?"disabled":"")+'>Comprar vocal · $250</button>':"")+
          (teclado?'<h3>Elegí una '+(c.fase==="vocal"?"vocal":"consonante")+'</h3><div class="tl-cel-teclado">'+teclado+'</div>':"")+
          (puedeResponder?'<label>¿Sabés la frase?<input id="tlRvTexto" maxlength="90" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Escribí la frase completa"></label>'+
          '<button type="button" class="tl-boton tl-oro" id="tlRvResolver">Resolver frase</button>':"")+
          (fin&&soyMando?'<button type="button" class="tl-boton tl-oro" id="tlRvOtra">Jugar otra vez</button>':"")+
          (soyMando?'<button type="button" class="tl-boton tl-chico" id="tlRvMenu">Volver al menú</button>':"")+
          '</div>';
        const girar=raiz.querySelector("#tlRvGirar"),vocal=raiz.querySelector("#tlRvVocal");
        if(girar)girar.onclick=()=>{girar.disabled=true;accion("girar");};
        if(vocal)vocal.onclick=()=>{vocal.disabled=true;accion("comprar_vocal");};
        raiz.querySelectorAll("[data-ruleta-letra]").forEach(b=>b.onclick=()=>{
          b.disabled=true;accion("letra",{l:b.dataset.ruletaLetra});
        });
        const input=raiz.querySelector("#tlRvTexto"),resolver=raiz.querySelector("#tlRvResolver");
        if(input&&resolver){
          const enviar=()=>{const txt=limpio(input.value,90);if(!txt)return;
            resolver.disabled=true;accion("resolver",{txt});input.value="";};
          resolver.onclick=enviar;
          input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();enviar();}};
        }
        const otra=raiz.querySelector("#tlRvOtra");
        if(otra)otra.onclick=()=>accion("otra");
        const menu=raiz.querySelector("#tlRvMenu");
        if(menu)menu.onclick=()=>{
          if(confirm("¿Volver al menú? Se termina la partida de La Ruleta."))accion("menu");
        };
      }
      const estado=raiz.querySelector("#tlRvEstado"),reloj=raiz.querySelector("#tlRvTimer");
      if(estado)estado.textContent=c.mensaje||
        (fin?"Partida terminada":miTurno?"Es tu turno":"Esperando a "+(turno?.n||"otro jugador"));
      if(reloj)reloj.textContent=fin?"":(
        (velocidad||bonus||miTurno)&&Number.isFinite(Number(c.seg))?"⏱ "+c.seg+" s":"");
    }

    /* ---------- Duelo en la tele: este celular es el micrófono del jugador ---------- */
    let dcEsperaVoz=null,dcRec=null,dcOyendo=false,dcDebe=false,dcLetra=-1,dcTurno=-1,dcParcial=null,dcParcialT=null,dcUltimo="",dcEnvio=0,dcPermiso=(()=>{try{return localStorage.getItem("gya_tele_mic")==="1";}catch(e){return false;}})();
    function dcVoz(debe){
      dcDebe=debe;
      /* si este celular está leyendo la pregunta (voz de la tele), el micrófono espera a que termine para no escucharse */
      if(debe&&!dcRec&&window.speechSynthesis&&speechSynthesis.speaking){clearTimeout(dcEsperaVoz);dcEsperaVoz=setTimeout(()=>{if(dcDebe)dcVoz(true);},300);return;}
      if(!debe){if(dcRec)mandar({t:"accion",a:"mic",on:0});dcOyendo=false;clearTimeout(dcParcialT);dcParcial=null;dcUltimo="";if(dcRec){const r=dcRec;dcRec=null;try{r.abort();}catch(e){}}return;}
      if(dcRec||!dcPermiso)return;
      const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Ctor)return;
      const r=new Ctor();dcRec=r;r.lang=ultimo?.cel?.pantalla==="rosco"&&ultimo.cel.idioma==="en"?"en-US":"es-UY";r.continuous=true;r.interimResults=true;r.maxAlternatives=5;
      r.onaudiostart=()=>{if(dcRec!==r)return;dcOyendo=true;mandar({t:"accion",a:"dc_listo"});mandar({t:"accion",a:"mic",on:1});const el=raiz.querySelector("#tlDcMic");if(el)el.textContent="🎙 Te escucho · respondé";};
      r.onresult=e=>{if(dcRec!==r)return;const l=[];let hayFinal=false;
        for(let i=e.resultIndex;i<e.results.length;i++){const x=e.results[i];l.push({alts:Array.from(x).map(a=>String(a.transcript||"")),isFinal:!!x.isFinal});if(x.isFinal)hayFinal=true;}
        const txt=(l[l.length-1]?.alts[0]||"").trim();const el=raiz.querySelector("#tlDcOi");if(el&&txt)el.textContent="Oí: «"+txt+"»";
        /* Android a veces deja la frase "a medio escribir" y nunca la cierra: si queda quieta 1,5 s, se manda como final. */
        clearTimeout(dcParcialT);dcParcial=null;
        if(!hayFinal&&txt){dcParcial=txt;dcParcialT=setTimeout(()=>{if(dcRec===r&&dcParcial===txt){dcParcial=null;mandar({t:"accion",a:"dc_voz",turno:dcTurno,l:[{alts:[txt],isFinal:true}]});}},1500);}
        const ahora=Date.now();if(!hayFinal&&(txt===dcUltimo||ahora-dcEnvio<250))return;dcUltimo=txt;dcEnvio=ahora;
        mandar({t:"accion",a:"dc_voz",turno:dcTurno,l});};
      r.onerror=e=>{if(dcRec!==r)return;if(["not-allowed","service-not-allowed"].includes(e.error)){dcPermiso=false;try{localStorage.removeItem("gya_tele_mic");}catch(x){}pantallaPintada="";}};
      r.onend=()=>{mandar({t:"accion",a:"mic",on:0});if(dcRec!==r)return;dcRec=null;dcOyendo=false;
        clearTimeout(dcParcialT);if(dcParcial&&dcDebe){mandar({t:"accion",a:"dc_voz",turno:dcTurno,l:[{alts:[dcParcial],isFinal:true}]});}dcParcial=null;if(dcDebe)setTimeout(()=>{if(dcDebe&&!dcRec)dcVoz(true);},300);};
      try{r.start();}catch(e){dcRec=null;}
    }
    function pintarDuelo(c,cab,soyMando){
      const nombre=pid=>(c.jug.find(j=>j.pid===pid)||{}).n||"Jugador";
      if(c.fase==="config"){
        dcVoz(false);
        if(!soyMando){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>⚔️ Duelo de Conocimiento</h2><p>${esc(nombre(c.jug.find(j=>j.pid!==yo)?.pid))} está armando el duelo. Si te elige de rival, vas a responder hablando a este celular.</p>${dcPermiso?"":`<button type="button" class="tl-boton tl-oro" id="tlDcPermiso">🎙 Activar micrófono</button>`}</div>`;
          raiz.querySelector("#tlDcPermiso")?.addEventListener("click",pedirPermisoDc);return;}
        const otros=c.jug.filter(j=>j.pid!==yo);
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>⚔️ Duelo de Conocimiento</h2>
          <div class="tl-dc-opciones"><button type="button" data-modo="bot" class="${c.modo==="bot"?"tl-pz-activo":""}">🤖 Contra el bot</button><button type="button" data-modo="local" class="${c.modo==="local"?"tl-pz-activo":""}">👥 Contra otro celular</button></div>
          ${c.modo==="local"?(otros.length?`<p>¿Contra quién?</p><div class="tl-dc-opciones">${otros.map(j=>`<button type="button" data-rival="${esc(j.pid)}" class="${c.rival===j.pid?"tl-pz-activo":""}">${esc(j.n)}</button>`).join("")}</div>`:"<p>⚠️ Falta que otro celular entre a la sala.</p>"):""}
          <p>Categorías</p><div class="tl-dc-opciones">${c.catsTodas.map(([id,n])=>`<button type="button" data-cat="${id}" class="${c.cats.includes(id)?"tl-pz-activo":""}">${n}</button>`).join("")}</div>
          <p>Tiempo de cada uno</p><div class="tl-dc-opciones">${[40,60,90].map(s=>`<button type="button" data-seg="${s}" class="${c.seg===s?"tl-pz-activo":""}">${s} s</button>`).join("")}</div>
          ${dcPermiso?"":`<button type="button" class="tl-boton" id="tlDcPermiso">🎙 Activar micrófono</button>`}
          <button type="button" class="tl-boton tl-oro" id="tlDcEmpezar" ${c.modo==="local"&&!c.rival?"disabled":""}>▶ Empezar duelo</button>
          <button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button></div>`;
        raiz.querySelectorAll("[data-modo]").forEach(b=>b.onclick=()=>accion("dc_modo",{modo:b.dataset.modo}));
        raiz.querySelectorAll("[data-rival]").forEach(b=>b.onclick=()=>accion("dc_rival",{rival:b.dataset.rival}));
        raiz.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>accion("dc_cat",{cat:b.dataset.cat}));
        raiz.querySelectorAll("[data-seg]").forEach(b=>b.onclick=()=>accion("dc_seg",{seg:Number(b.dataset.seg)}));
        raiz.querySelector("#tlDcPermiso")?.addEventListener("click",pedirPermisoDc);
        raiz.querySelector("#tlDcEmpezar").onclick=()=>{if(!dcPermiso)pedirPermisoDc();accion("dc_empezar");};
        raiz.querySelector("#tlMenu").onclick=()=>accion("menu");return;
      }
      const st=c.st||{},juego=c.pids.includes(yo),miTurno=c.pids[st.active]===yo,escucho=c.escucha===yo;
      dcVoz(escucho);
      const marcador=(st.nombres||[]).map((n,i)=>`<div class="${st.active===i?"tl-dc-activo":""}"><b>${esc(n)}</b><span>✔ ${st.aciertos?.[i]||0} · ✘ ${st.errores?.[i]||0}</span></div>`).join("");
      if(st.phase==="finished"){
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🏁 ${esc(st.resultado||"¡Terminó el duelo!")}</h2><div class="tl-dc-marcador">${marcador}</div>
          ${soyMando?`<button type="button" class="tl-boton tl-oro" id="tlDcRevancha">🔄 Revancha</button><button type="button" class="tl-boton" id="tlDcConf">⚙️ Cambiar duelo</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button>`:"<p>Mirá la tele 📺</p>"}</div>`;
        if(soyMando){raiz.querySelector("#tlDcRevancha").onclick=()=>accion("dc_revancha");raiz.querySelector("#tlDcConf").onclick=()=>accion("dc_config");raiz.querySelector("#tlMenu").onclick=()=>{if(confirm("¿Volver al menú?"))accion("menu");};}
        return;
      }
      raiz.innerHTML=cab+`<div class="tl-cel-caja tl-dc-cel"><div class="tl-dc-marcador">${marcador}</div>
        ${!juego?"<h2>Mirá la tele 📺</h2>":miTurno?`<h2>${escucho?"🎙 ¡Te toca!":"Preparando tu turno…"}</h2>
          ${dcPermiso?`<div class="tl-dc-mic${escucho?" tl-dc-on":""}" id="tlDcMic">${escucho?(dcOyendo?"🎙 Te escucho · respondé":"🎙 Activando micrófono…"):"🎙 Esperá…"}</div><p class="tl-dc-oi" id="tlDcOi">Decí tu respuesta en voz alta</p>`:`<button type="button" class="tl-boton tl-oro" id="tlDcPermiso">🎙 Activar micrófono</button>`}
          <button type="button" class="tl-boton" id="tlDcPasar">⏭ Paso</button>
          <div class="tl-dc-texto"><input id="tlTexto" autocomplete="off" placeholder="o escribí la respuesta"><button type="button" class="tl-boton" id="tlDcEnviar">Enviar</button></div>`
          :`<h2>Turno de ${esc((st.nombres||[])[st.active]||"")}</h2><p>Esperá tu turno mirando la tele 📺</p>`}
        ${soyMando?`<button type="button" class="tl-boton tl-chico" id="tlDcConf">⚙️ Terminar y cambiar duelo</button>`:""}</div>`;
      raiz.querySelector("#tlDcPermiso")?.addEventListener("click",pedirPermisoDc);
      const pasar=raiz.querySelector("#tlDcPasar");if(pasar)pasar.onclick=()=>accion("dc_pasar");
      const env=raiz.querySelector("#tlDcEnviar");if(env){const t=raiz.querySelector("#tlTexto");const enviar=()=>{const v=t.value.trim();if(v){accion("dc_texto",{txt:v});t.value="";}};env.onclick=enviar;t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();enviar();}};}
      raiz.querySelector("#tlDcConf")?.addEventListener("click",()=>{if(confirm("¿Terminar este duelo?"))accion("dc_config");});
    }
    function pedirPermisoDc(){
      const Ctor=window.SpeechRecognition||window.webkitSpeechRecognition;
      if(!Ctor){alert("Este celular no tiene reconocimiento de voz: respondé escribiendo.");return;}
      /* Primer arranque dentro del toque, para que el celular pida el permiso. */
      try{const r=new Ctor();r.lang="es-UY";r.onstart=()=>{dcPermiso=true;try{localStorage.setItem("gya_tele_mic","1");}catch(e){}try{r.abort();}catch(e){}pantallaPintada="";pintar();};
        r.onerror=e=>{if(["not-allowed","service-not-allowed"].includes(e.error))alert("El celular no dio permiso al micrófono. Habilitalo en los permisos del navegador.");};r.start();}catch(e){}
    }
    /* Silabario / Frases en Giro: cada uno arma la respuesta tocando las piezas. */
    let orClave="",orSel=[],orMalVisto=0,orAviso="";
    /* Tutti Frutti con un solo celular (20/12/2026): el juego del celular (index.html?ext=tutti-frutti) a pantalla
       completa, con «⟵ Juegos de la tele» para volver al menú. */
    /* La Ruleta en el celular (23/12/2026): la Sala TV de siempre como celular (index.html?tv=…) en un iframe con
       ?puente=1; lo que manda va a la tele como acción «rul». Sin recargar ni otro código. */
    let rulMarco=null,rulVolver=null;
    function rulMensaje(e){if(!rulMarco||e.source!==rulMarco.contentWindow||e.origin!==location.origin||!e.data||e.data.t!=="gya-ruleta-puente")return;
      if(e.data.a==="listo"){rulMarco.style.opacity="1";return;}
      if(e.data.a==="msg"&&e.data.canal==="tvaccion"){const pl=String(e.data.pl||"");if(pl.length<=4000)mandar({t:"accion",a:"rul",pl});}}
    addEventListener("message",rulMensaje);
    function cerrarRuletaCel(){try{if(rulMarco)rulMarco.src="about:blank";}catch(_){}rulMarco?.remove();rulMarco=null;rulVolver?.remove();rulVolver=null;}
    function pintarRuletaCel(cab,soyMando){
      if(!(rulMarco&&document.body.contains(rulMarco))){
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🎡 Abriendo la Ruleta…</h2></div>`;
        rulMarco=document.createElement("iframe");rulMarco.className="tl-pze-cel";rulMarco.title="La Ruleta";rulMarco.allow="autoplay";
        rulMarco.src="index.html?tv=RULETA&tvname="+encodeURIComponent(String(nombre||"").slice(0,14))+"&telesala="+encodeURIComponent(codCel)+"&puente=1";
        rulMarco.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:2147483000;background:#160B24;opacity:0;transition:opacity .4s";
        document.body.appendChild(rulMarco);}
      if(soyMando&&!rulVolver){rulVolver=document.createElement("button");rulVolver.type="button";rulVolver.className="tl-volver-tv";rulVolver.textContent="⟵ Juegos de la tele";
        rulVolver.style.cssText="position:fixed;right:8px;bottom:8px;top:auto;left:auto;z-index:2147483001;padding:6px 12px;font:800 12px Outfit,system-ui,sans-serif;border-radius:10px;border:1px solid #F5B301;background:#241239E6;color:#F6EFE2";
        rulVolver.onclick=()=>{if(confirm("¿Volver a los juegos de la tele? Termina la Ruleta para todos."))accion("menu");};document.body.appendChild(rulVolver);}
      else if(!soyMando&&rulVolver){rulVolver.remove();rulVolver=null;}
    }
    let tfcMarco=null;
    function pintarTuttiCel(cab){
      if(tfcMarco&&document.body.contains(tfcMarco))return;
      raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🍉 Abriendo Tutti Frutti…</h2></div>`;
      tfcMarco=document.createElement("iframe");tfcMarco.src="index.html?ext=tutti-frutti&desdetele=1";tfcMarco.className="tl-pze-cel tl-tfc-cel";tfcMarco.title="Tutti Frutti";
      tfcMarco.allow="microphone; autoplay";
      tfcMarco.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:2147483000;background:#160B24";
      document.body.appendChild(tfcMarco);
      const v=document.createElement("button");v.type="button";v.id="tlTfcVolver";v.className="tl-volver-tv";v.textContent="⟵ Juegos de la tele";
      v.style.cssText="position:fixed;right:8px;bottom:8px;top:auto;left:auto;z-index:2147483001;padding:6px 12px;font:800 12px Outfit,system-ui,sans-serif;border-radius:10px;border:1px solid #F5B301;background:#241239E6;color:#F6EFE2";
      v.onclick=()=>{if(confirm("¿Volver a los juegos de la tele?")){tfcMarco?.remove();tfcMarco=null;v.remove();accion("menu");}};
      document.body.appendChild(v);
    }
    /* Puzzle espejo en el celular: el del control arma el puzzle de siempre a pantalla completa y cada
       movimiento se manda a la tele; los demás miran la tele. */
    let pzeMarco=null,pzeOyendo=false,poolMarco=null,poolOyendo=false,poolInvSalio=null;
    /* Pool Bar en la tele: el del control juega a pantalla completa en su celular y todo se manda a la tele. */
    function pintarPoolTv(c,cab,soyMando){
      /* 25/12/2026: si el del control tocó «Jugar con un amigo», este celular entra solo a su sala del Pool. */
      if(c.dueno!==yo&&c.amigo&&!c.tv&&poolInvSalio!==c.amigo){
        if(poolMarco&&poolMarco.dataset.inv===c.amigo&&document.body.contains(poolMarco))return;
        if(poolMarco)poolMarco.remove();
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🎱 Pool Bar</h2><p>${LRM("Entrando a la partida…","Joining the match…","Входим в игру…")}</p></div>`;
        poolMarco=document.createElement("iframe");poolMarco.src="pool.html?tvcel=1&unir="+encodeURIComponent(c.amigo)+"&v=1632";poolMarco.dataset.inv=c.amigo;poolMarco.className="tl-pze-cel";poolMarco.title="Pool Bar";
        poolMarco.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:2147483000;background:#1d1430";
        document.body.appendChild(poolMarco);oirPool();return;}
      if(poolMarco&&poolMarco.dataset.inv&&(c.dueno===yo||!c.amigo)){poolMarco.remove();poolMarco=null;}
      if(c.dueno!==yo){if(poolMarco){poolMarco.remove();poolMarco=null;}raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🎱 Pool Bar</h2><p>${c.tv?LRM("Se está jugando con el control de la tele. ¡Mirá la tele 📺!","Someone is playing with the TV remote. Watch the TV 📺!","Играют пультом от телевизора. Смотри на экран 📺!"):`<b>${esc(c.nombre||"")}</b> ${LRM("está jugando desde su celular. ¡Mirá la tele 📺!","is playing from their phone. Watch the TV 📺!","играет со своего телефона. Смотри на экран 📺!")}`}</p></div>`;return;}
      if(poolMarco&&document.body.contains(poolMarco))return;
      raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🎱 Pool Bar</h2><p>Se ve en la tele 📺</p></div>`;
      poolMarco=document.createElement("iframe");poolMarco.src="pool.html?tvcel=1&v=1632";poolMarco.className="tl-pze-cel";poolMarco.title="Pool Bar";
      poolMarco.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:2147483000;background:#1d1430";
      document.body.appendChild(poolMarco);oirPool();
    }
    function oirPool(){
      if(!poolOyendo){poolOyendo=true;addEventListener("message",e=>{if(!poolMarco||e.source!==poolMarco.contentWindow||e.origin!==location.origin||!e.data||e.data.t!=="gya-pool-tv"||!e.data.m)return;
        const m=e.data.m,inv=poolMarco.dataset.inv;
        /* el invitado sale: vuelve a «Mirá la tele» sin tocar la sala de la tele */
        if(inv){if(m.k==="salir"){poolInvSalio=inv;poolMarco.remove();poolMarco=null;const c=document.querySelector(".tl-cel-caja p");if(c)c.textContent=LRM("Se ve en la tele 📺","It's on the TV 📺","Смотри на экран 📺");}return;}
        if(m.k==="salir"){poolMarco.remove();poolMarco=null;accion("menu");return;}
        accion("pool_tv",{m});});}
    }
    function pintarPzEspejo(c,cab,soyMando){
      if(c.dueno!==yo){if(pzeMarco){pzeMarco.remove();pzeMarco=null;}raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🧩 Puzzle</h2><p><b>${esc(c.nombre||"")}</b> está armando el puzzle en su celular. ¡Mirá la tele 📺 y ayudá!</p></div>`;return;}
      if(pzeMarco&&document.body.contains(pzeMarco))return;
      raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🧩 Armando el puzzle…</h2><p>Se ve en la tele 📺</p></div>`;
      pzeMarco=document.createElement("iframe");pzeMarco.src="puzzle.html?espejo=1&v=58";pzeMarco.className="tl-pze-cel";pzeMarco.title="Puzzle";
      pzeMarco.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:2147483000;background:#160B24";
      document.body.appendChild(pzeMarco);
      if(!pzeOyendo){pzeOyendo=true;addEventListener("message",e=>{if(!pzeMarco||e.source!==pzeMarco.contentWindow||e.origin!==location.origin||!e.data||e.data.t!=="gya-pz-espejo")return;
        const m=e.data;if(m.k==="salir"){pzeMarco.remove();pzeMarco=null;accion("menu");return;}
        const{t,...resto}=m;accion("pz_espejo",{m:resto});});}
    }
    /* ---------- Palabra Secreta / Memoria en Giro / Rueda de Letras en el celular (31/10/2026) ---------- */
    let xUltT={},xUltVisto={};
    const avisoX=(c,clave)=>{const u=(c.ult||{})[yo];if(u&&u.t!==xUltT[clave]){xUltT[clave]=u.t;xUltVisto[clave]=Date.now();}
      return u&&Date.now()-(xUltVisto[clave]||0)<3500?`<p class="tl-sp-aviso${u.ok?" tl-sp-bien":""}">${u.ok?"✅ ":"❌ "}${esc(u.txt)}</p>`:"";};
    const menuX=(soyMando,saltar)=>soyMando?`<div class="tl-x-menu">${saltar?`<button type="button" class="tl-boton tl-chico" id="tlXSaltar">⏭ Terminar ronda</button>`:""}<button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú</button></div>`:"";
    const enlazarX=(saltar)=>{raiz.querySelector("#tlXSaltar")?.addEventListener("click",()=>{if(confirm("¿Terminar esta ronda?"))accion(saltar);});const b=raiz.querySelector("#tlMenu");if(b)b.onclick=()=>{if(confirm("¿Volver al menú?"))accion("menu");};};
    const mayus=s=>String(s||"").toUpperCase().replace(/Ñ/g,"\u0001").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\u0001/g,"Ñ");
    /* Hablar una vez: el celular escucha y devuelve lo que entendió. */
    function escucharUnaVez(cb){const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R){alert("Este celular no permite hablar acá. Escribila.");cb([]);return;}
      let r;try{r=new R();}catch(e){cb([]);return;}r.lang=ultimo?.idioma==="en"?"en-US":"es-UY";r.interimResults=false;r.maxAlternatives=5;let listo=false;
      const micOff=()=>mandar({t:"accion",a:"mic",on:0});mandar({t:"accion",a:"mic",on:1});
      r.onresult=e=>{listo=true;micOff();cb([...e.results[0]].map(x=>x.transcript));};r.onerror=()=>{micOff();if(!listo){listo=true;cb([]);}};r.onend=()=>{micOff();if(!listo){listo=true;cb([]);}};
      try{r.start();}catch(e){micOff();cb([]);}}
    let psBuf="",psClave="",cienBuf="",cienPreg="",cienClave="";
    function pintarPalabra(c,cab,soyMando){
      const mios=(c.pts||{})[yo]||0,aviso=avisoX(c,"ps"),n=c.largo||5;
      const filas=Array.from({length:c.max},(_,f)=>{const x=(c.intentos||[])[f],r=new Set(x&&x.r||[]);return`<div class="tl-psc-fila tl-psc-l${n}">${x&&x.w?[...x.w].map((l,i)=>`<span class="tl-ps-${x.c[i]}${r.has(i)?" tl-ps-raya":""}">${l}</span>`).join("")+`<em>${esc(x.n)}</em>`:x?Array.from({length:n},()=>`<span class="tl-ps-ausente">⏱</span>`).join("")+"<em>⏱</em>":"<span></span>".repeat(n)+"<em></em>"}</div>`;}).join("");
      const botonesMando=soyMando?`<div class="tl-x-menu"><button type="button" class="tl-boton tl-chico" id="tlPsSaltar">⏭ Saltar palabra</button><button type="button" class="tl-boton tl-chico" id="tlPsFin">🏁 Terminar</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú</button></div>`:"";
      const enlazar=()=>{raiz.querySelector("#tlPsSaltar")?.addEventListener("click",()=>{if(confirm("¿Saltar esta palabra? Cuenta como no sacada."))accion("ps_saltar");});
        raiz.querySelector("#tlPsFin")?.addEventListener("click",()=>{if(confirm("¿Terminar y ver el podio?"))accion("ps_terminar");});
        const b=raiz.querySelector("#tlMenu");if(b)b.onclick=()=>{if(confirm("¿Volver al menú?"))accion("menu");};};
      if(c.fase==="revela"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>${c.ganador?"🎉 ¡La descubrió "+esc(c.ganador)+"!":"😮 Nadie la sacó"}</h2><p>Era <b class="tl-psc-sol">${esc(c.sol)}</b></p><div class="tl-psc-tab">${filas}</div><p>Tus puntos: <b>${mios}</b></p>${botonesMando}</div>`;enlazar();return;}
      /* 20/12/2026 (Gonzalo: «que se vea como el de verdad»): como en el celular: el tablero a la izquierda y el
         teclado en pantalla a la derecha (letras pintadas verde/amarillo/gris), Pista · Enviar · Borrar. */
      const clavePs=(c.nivel||1)+"|"+(c.intentos||[]).length+"|"+(c.sol||"")+"|"+(c.reto||"");if(clavePs!==psClave){psClave=clavePs;psBuf="";}
      const estadoL={},rango={ausente:1,presente:2,exacta:3};
      (c.intentos||[]).forEach(x=>{if(x&&x.w)[...x.w].forEach((l,i)=>{const e=x.c[i];if((rango[e]||0)>(rango[estadoL[l]]||0))estadoL[l]=e;});});
      const filaAct=(c.intentos||[]).length;
      const filasK=Array.from({length:c.max},(_,f)=>{const x=(c.intentos||[])[f],r=new Set(x&&x.r||[]);
        if(x)return`<div class="tl-psc-fila tl-psc-l${n}">${x.w?[...x.w].map((l,i)=>`<span class="tl-ps-${x.c[i]}${r.has(i)?" tl-ps-raya":""}">${l}</span>`).join(""):Array.from({length:n},()=>`<span class="tl-ps-ausente">⏱</span>`).join("")}</div>`;
        return`<div class="tl-psc-fila tl-psc-l${n}${f===filaAct?" tl-psk-act":""}"${f===filaAct?' id="tlPsAct"':""}>${Array.from({length:n},(_,i)=>`<span class="${f===filaAct&&i===0?"tl-psk-cur":""}"></span>`).join("")}</div>`;}).join("");
      const tec=["QWERTYUIOP","ASDFGHJKLÑ","ZXCVBNM"].map(r=>`<div class="tl-psk-row">${[...r].map(l=>`<button type="button" data-k="${l}" class="${estadoL[l]?"tl-ps-"+estadoL[l]:""}">${l}</button>`).join("")}</div>`).join("");
      raiz.innerHTML=cab+`<div class="tl-cel-caja tl-psc tl-psk"><div class="tl-sp-cel-cab"><b>🟩 Nivel ${c.nivel||1}${n>5?" · "+n+" letras":""}</b>${c.reloj?`<span class="tl-psc-reloj">⏱ ${c.reloj} s</span>`:""}<span>⭐ ${mios}</span></div>
        <div class="tl-psk-izq">${c.reto?`<p class="tl-psc-reto">${esc(c.reto)}</p>`:""}${c.fijas?`<p class="tl-psc-reto">Letras fijas: <b>${esc(c.fijas.split("").join(" "))}</b></p>`:""}<div class="tl-psc-tab">${filasK}</div>${aviso}</div>
        <div class="tl-psk-der"><div class="tl-psk-tec">${tec}</div>
        <div class="tl-psk-acc">${soyMando&&c.pista?`<button type="button" class="tl-boton tl-psk-pista" id="tlPsPista">💡 Pista</button>`:""}<button type="button" class="tl-boton tl-psk-env" id="tlPsEnviar">Enviar</button><button type="button" class="tl-boton" id="tlPsBorrar">Borrar</button></div>
        <div class="tl-psk-acc"><button type="button" class="tl-boton tl-chico" id="tlPsMic">🎙️ Decila</button>${soyMando?`<button type="button" class="tl-boton tl-chico" id="tlPsSaltar">⏭ Saltar</button><button type="button" class="tl-boton tl-chico" id="tlPsFin">🏁 Terminar</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú</button>`:""}</div></div></div>`;
      const pintaAct=()=>{const fa=raiz.querySelector("#tlPsAct");if(!fa)return;[...fa.children].forEach((sp,i)=>{sp.textContent=psBuf[i]||"";sp.className=i===psBuf.length?"tl-psk-cur":psBuf[i]?"tl-psk-lleno":"";});};pintaAct();
      const huecos=(c.fijas||"").split("").filter(x=>x!=="_").length;
      const enviar=v=>{v=mayus(v).replace(/[^A-ZÑ]/g,"");if(v.length!==n&&v.length!==n-huecos){psBuf=v.slice(0,n);pintaAct();const fa=raiz.querySelector("#tlPsAct");if(fa){fa.classList.remove("tl-psk-sacude");void fa.offsetWidth;fa.classList.add("tl-psk-sacude");}return;}accion("ps_intento",{txt:v});psBuf="";pintaAct();};
      raiz.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{if(psBuf.length<n){psBuf+=b.dataset.k;pintaAct();}});
      raiz.querySelector("#tlPsBorrar").onclick=()=>{psBuf=psBuf.slice(0,-1);pintaAct();};
      raiz.querySelector("#tlPsEnviar").onclick=()=>enviar(psBuf);
      raiz.querySelector("#tlPsPista")?.addEventListener("click",()=>accion("ps_pista"));
      raiz.querySelector("#tlPsMic").onclick=e=>{const b=e.currentTarget;b.textContent="🎙️ Escuchando…";b.disabled=true;
        escucharUnaVez(alts=>{b.textContent="🎙️ Decila";b.disabled=false;const w=alts.map(a=>mayus(a).replace(/[^A-ZÑ]/g,"")).find(a=>a.length===n)||mayus(alts[0]||"").replace(/[^A-ZÑ]/g,"");
          if(!w){alert("No te escuché. Probá de nuevo o escribila.");return;}if(w.length===n)enviar(w);else{psBuf=w.slice(0,n);pintaAct();alert("Escuché «"+w+"». Tiene que tener "+n+" letras.");}});};
      enlazar();
    }
    /* Memoria del Guardián en el celular: el del control elige cuántas cartas; después cada uno ve las cartas de su
       equipo y, cuando le toca, toca la que esconde el objeto que pide el guardián (su animal camina en la tele). */
    function pintarGuardian(c,cab,soyMando){
      const A="assets/memoria-guardian/",d=(c.eqDe||{})[yo],e=d?c.eqs[d.e]:null;
      const menu=soyMando?`<div class="tl-x-menu">${c.fase!=="config"?'<button type="button" class="tl-boton tl-chico" id="tlGdFin">🏁 Terminar</button>':""}<button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú</button></div>`:"";
      if(c.fase==="config"){
        raiz.innerHTML=cab+`<div class="tl-cel-caja tl-gdc"><img class="tl-gdc-logo" src="${A}logo.webp" alt="Memoria del Guardián">
          ${e?`<p>${c.solo?"Jugás solo":"Tu equipo: <b class=\"tl-gdc-e"+e.i+"\">"+esc(e.nombre)+"</b>"}</p>`:""}
          ${soyMando?`<h2>¿Cuántas cartas?</h2><div class="tl-gdc-cant">${[4,6,8,10,12].map(n=>`<button type="button" class="tl-boton" data-n="${n}">${n}</button>`).join("")}</div>
            <p class="tl-gdc-o">o escribí: <input id="tlGdN" type="number" min="4" max="12" inputmode="numeric" value="${c.cartasSel||8}"> <button type="button" class="tl-boton tl-chico" id="tlGdOk">¡A jugar!</button></p>`
          :`<h2>⏳ Esperando que elijan cuántas cartas…</h2>`}${menu}</div>`;
        raiz.querySelectorAll("[data-n]").forEach(b=>b.onclick=()=>accion("gd_cartas",{n:Number(b.dataset.n)}));
        raiz.querySelector("#tlGdOk")?.addEventListener("click",()=>accion("gd_cartas",{n:Number(raiz.querySelector("#tlGdN").value)}));
        enlazarX();return;}
      if(!e){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>Mirá la tele 📺</h2>${menu}</div>`;enlazarX();return;}
      const mio=e.turno===yo,puedo=mio&&c.fase==="juego"&&!e.ocupado;
      const tit=c.fase==="vista"?"👀 ¡Mirá la tele y memorizá!":c.fase==="ronda"?"🏁 Mirá la tele":e.mal>=0?"❌ ¡No era esa!":mio?(e.ocupado?"🚶 Tu animal va caminando…":"🎮 ¡Te toca! Tocá la carta"):"⏳ Le toca a "+esc(e.nombreTurno||"");
      raiz.innerHTML=cab+`<div class="tl-cel-caja tl-gdc tl-gdc-q${e.i}"><h2 class="${puedo?"tl-mgc-mio":""}">${tit}</h2>
        ${e.objetivo?`<div class="tl-gdc-pide"><img src="${A}o-${e.objetivo}.webp" alt=""><span>Buscá: <b>${esc(({mate:"Mate",termo:"Termo",alfajor:"Alfajor",tortafrita:"Torta frita",choclo:"Choclo",timbre:"Timbre",sombrilla:"Sombrilla",pelota:"Pelota",guitarra:"Guitarra",empanada:"Empanada",tamboril:"Tamboril",sol:"Sol"})[e.objetivo]||"")}</b></span></div>`:""}
        <div class="tl-gdc-tab" style="grid-template-columns:repeat(${c.cols},1fr)">${(e.cartas||[]).map((o,i)=>o?`<button type="button" class="tl-gdc-c tl-gdc-ab${i===e.mal?" tl-gdc-mal":""}" disabled><img src="${A}o-${o}.webp" alt=""></button>`:`<button type="button" class="tl-gdc-c" data-i="${i}" ${puedo?"":"disabled"}>?</button>`).join("")}</div>
        <p class="tl-mgc-pares">${c.solo?"Nivel <b>"+c.nivel+"</b>":esc(e.nombre)+" · rondas ganadas: <b>"+e.puntos+"</b>"} · ${e.paso}/${e.total}</p>${menu}</div>`;
      raiz.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{raiz.querySelectorAll("[data-i]").forEach(x=>x.disabled=true);b.classList.add("tl-mgc-toc");accion("gd_carta",{i:Number(b.dataset.i)});});
      raiz.querySelector("#tlGdFin")?.addEventListener("click",()=>{if(confirm("¿Terminar y ver el podio?"))accion("gd_terminar");});
      enlazarX();
    }
    function pintarMemoria(c,cab,soyMando){
      const mio=c.turno===yo,puedo=(c.cooperativo||mio)&&c.fase==="juego";
      const tit=c.fase==="nivel"?"🔼 Mirá la tele":c.fase==="vista"?"👀 ¡Memorizá!":c.fase==="giro"?"🌀 ¡El tablero gira!":c.fase==="fallo"?"❌ No son iguales · −3 s":c.cooperativo?"🤝 ¡Busquen los pares!":mio?"🎮 ¡Te toca! Tocá dos cartas":"⏳ Le toca a "+esc(c.nombreTurno||"");
      raiz.innerHTML=cab+`<div class="tl-cel-caja tl-mgc"><h2 class="${mio&&c.fase==="juego"?"tl-mgc-mio":""}">${tit}</h2><p class="tl-mgc-pares">⏱ <b>${c.seg||0} s</b></p>
        <div class="tl-mgc-tab" style="grid-template-columns:repeat(${c.cols},1fr)">${(c.cartas||[]).map((x,i)=>x?`<button type="button" class="tl-mgc-c tl-mgc-ab" style="${x.de?"border-color:"+x.de+";background:"+x.de+"33":""}" disabled>${x.s}</button>`:`<button type="button" class="tl-mgc-c" data-i="${i}" ${puedo?"":"disabled"}>?</button>`).join("")}</div>
        <p class="tl-mgc-pares">Nivel <b>${c.nivel||1}</b> · Tus pares: <b>${(c.pares||{})[yo]||0}</b> · ⭐ <b>${(c.puntos||{})[yo]||0}</b></p>
        ${soyMando?`<div class="tl-x-menu"><button type="button" class="tl-boton tl-chico" id="tlMgFin">🏁 Terminar</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú</button></div>`:""}</div>`;
      raiz.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>{b.disabled=true;b.classList.add("tl-mgc-toc");accion("mg_carta",{i:Number(b.dataset.i)});});
      raiz.querySelector("#tlMgFin")?.addEventListener("click",()=>{if(confirm("¿Terminar y ver el podio?"))accion("mg_terminar");});
      enlazarX();
    }
    let rlSel=[],rlClave="",rlOrden=null;
    /* Rueda de Letras en el celular (20/12/2026, Gonzalo: «no va como en el cel, letra a letra arrastrando»): igual que
       el juego del celular, se arrastra el dedo por la rueda (línea turquesa) y al soltar se manda la palabra.
       Acostado: crucigrama a la izquierda y rueda grande a la derecha. Mientras arrastrás, el repintado espera. */
    let rlArr=false,rlPend=null;
    function pintarRueda(c,cab,soyMando){
      if(rlArr){rlPend=[c,cab,soyMando];return;}
      if(c.fase==="espera"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>Preparando…</h2></div>`;return;}
      const k=c.ronda+"|"+c.letras;if(k!==rlClave){rlClave=k;rlSel=[];rlOrden=[...c.letras].map((_,i)=>i);}
      const L=[...c.letras],mios=(c.pts||{})[yo]||0,aviso=avisoX(c,"rl"),n=L.length;
      const nc=(c.g[0]||"").length||1,nf=c.g.length||1;
      const cruz=`<div class="tl-rlc-cruz" style="grid-template-columns:repeat(${nc},1fr);--c:${nc};--f:${nf}">${c.g.map((f,i)=>[...f].map((x,j)=>x==="#"?"<i></i>":`<span class="${x!=="_"?"tl-rl-ok":""}" style="${c.k[i][j]?"--k:"+c.k[i][j]:""}">${x==="_"?"":x}</span>`).join("")).join("")}</div>`;
      if(c.fase==="revela"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>⏱ ¡Terminó la rueda!</h2>${cruz}<p>Tus puntos: <b>${mios}</b></p>${soyMando?`<button type="button" class="tl-boton tl-oro" id="tlRlSigue">▶ Siguiente rueda</button>`:""}${menuX(soyMando,false)}</div>`;enlazarX();const sg=raiz.querySelector("#tlRlSigue");if(sg)sg.onclick=()=>{sg.disabled=true;accion("rl_saltar");};return;}
      const rueda=`<div class="tl-rlc-rueda" id="tlRlRueda"><svg class="tl-rlc-lin" id="tlRlLin"></svg>${rlOrden.map((idx,p)=>{const a=-Math.PI/2+p*2*Math.PI/n;return`<button type="button" data-l="${idx}" class="${c.centro&&L[idx]===c.centro?"tl-rl-centro":""}" style="left:${50+36*Math.cos(a)}%;top:${50+36*Math.sin(a)}%">${L[idx]}</button>`;}).join("")}<span class="tl-rlc-armada" id="tlRlArm">Deslizá</span><button type="button" class="tl-rlc-mez" id="tlRlMezclar" aria-label="Mezclar">🔀</button></div>`;
      raiz.innerHTML=cab+`<div class="tl-cel-caja tl-rlc"><div class="tl-sp-cel-cab"><b>🔠 Nivel ${c.nivel||1} · ${c.hechas}/${c.total}</b><span>⭐ ${mios}</span></div>${c.centro?`<p class="tl-psc-reto">Todas tienen que llevar la <b>${esc(c.centro)}</b></p>`:""}<div class="tl-rlc-medio">${cruz}${rueda}</div>
        ${aviso}${soyMando?`<div class="tl-x-menu"><button type="button" class="tl-boton tl-chico" id="tlXSaltar">⏭ Otra rueda</button><button type="button" class="tl-boton tl-chico" id="tlRlFin">🏁 Terminar</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú</button></div>`:""}</div>`;
      raiz.querySelector("#tlRlFin")?.addEventListener("click",()=>{if(confirm("¿Terminar y ver el podio?"))accion("rl_terminar");});
      const R=raiz.querySelector("#tlRlRueda"),svg=raiz.querySelector("#tlRlLin"),arm=raiz.querySelector("#tlRlArm"),bs=[...R.querySelectorAll("[data-l]")];
      let cen={};const medir=()=>{const r=R.getBoundingClientRect();cen={};bs.forEach(b=>{const q=b.getBoundingClientRect();cen[b.dataset.l]={x:q.left+q.width/2-r.left,y:q.top+q.height/2-r.top,r:q.width/2};});svg.setAttribute("viewBox",`0 0 ${r.width} ${r.height}`);};
      const dib=()=>{bs.forEach(b=>b.classList.toggle("tl-rlc-sel",rlSel.includes(Number(b.dataset.l))));arm.textContent=rlSel.length?rlSel.map(i=>L[i]).join(""):"Deslizá";
        const pts=rlSel.map(i=>cen[i]?cen[i].x+","+cen[i].y:"").join(" ");svg.innerHTML=pts?`<polyline points="${pts}" fill="none" stroke="#37D6C0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`:"";};
      const cerca=e=>{const r=R.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let m=-1,md=1e9;for(const i in cen){const d=Math.hypot(cen[i].x-x,cen[i].y-y);if(d<md){md=d;m=Number(i);}}return m>=0&&md<=cen[m].r*1.25?m:-1;};
      const fin=()=>{if(!rlArr)return;rlArr=false;const w=rlSel.map(i=>L[i]).join("");rlSel=[];if(w.length>=3)accion("rl_palabra",{txt:w});
        const pd=rlPend;rlPend=null;if(pd)pintarRueda(...pd);else dib();};
      bs.forEach(b=>b.onpointerdown=e=>{e.preventDefault();medir();rlArr=true;rlSel=[Number(b.dataset.l)];try{R.setPointerCapture(e.pointerId);}catch(_){}dib();});
      R.onpointermove=e=>{if(!rlArr)return;const i=cerca(e);if(i<0)return;if(i===rlSel[rlSel.length-2])rlSel.pop();else if(!rlSel.includes(i))rlSel.push(i);else return;dib();};
      R.onpointerup=fin;R.onpointercancel=()=>{rlSel=[];fin();};
      raiz.querySelector("#tlRlMezclar").onpointerdown=e=>e.stopPropagation();
      raiz.querySelector("#tlRlMezclar").onclick=()=>{rlOrden=mezclar(rlOrden);rlSel=[];pintarRueda(c,cab,soyMando);};
      requestAnimationFrame(()=>{medir();dib();});
      enlazarX("rl_saltar");
    }
    /* Sopa Fugaz en el celular (31/10/2026): igual que el juego del celular (tablero crema, cápsulas, lista y barras);
       se marca deslizando el dedo de la primera a la última letra (o tocando las dos). La tele manda el estado
       cada 2,5 s: si solo cambió el reloj no se redibuja, y mientras arrastrás el dedo el repintado espera. */
    let spDesde=null,spSel=null,spGen=-1,spUltT=0,spUltVisto=0,spClave="",spArr=null,spPend=null,spT={rest:0,dur:1,muda:null,MUDA:1,t:0};
    function spLinea(n,a,b){const r1=Math.floor(a/n),c1=a%n,r2=Math.floor(b/n),c2=b%n,dr=Math.sign(r2-r1),dc=Math.sign(c2-c1);
      if(!(r1===r2||c1===c2||Math.abs(r2-r1)===Math.abs(c2-c1)))return null;const L=Math.max(Math.abs(r2-r1),Math.abs(c2-c1))+1;
      return Array.from({length:L},(_,i)=>(r1+dr*i)*n+c1+dc*i);}
    function spTrazo(n,ind,color){return`<polyline points="${ind.map(k=>(k%n+.5)+","+(Math.floor(k/n)+.5)).join(" ")}" fill="none" stroke="${color}" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round"/>`;}
    function spReloj(){const el=raiz.querySelector("#tlSpCelT");if(!el)return;const pas=Date.now()-spT.t,r=Math.max(0,spT.rest-pas),s=Math.ceil(r/1000);
      el.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0");const b=raiz.querySelector("#tlSpCelBar");if(b)b.style.width=(100*r/spT.dur).toFixed(1)+"%";
      if(spT.muda!=null){const m=Math.max(0,spT.muda-pas),mt=raiz.querySelector("#tlSpCelMudaT"),mb=raiz.querySelector("#tlSpCelMudaBar");
        if(mt)mt.textContent="Las letras se mudan en "+Math.ceil(m/1000)+" s";if(mb)mb.style.width=(100*m/spT.MUDA).toFixed(1)+"%";}}
    setInterval(spReloj,250);
    function pintarSopa(c,cab,soyMando){
      spT={rest:c.rest||0,dur:c.dur||1,muda:c.muda==null?null:c.muda,MUDA:c.MUDA||1,t:Date.now()};
      if(spArr){spPend=[c,cab,soyMando];return;}
      const{rest,muda,...fijo}=c,clave=JSON.stringify([fijo,soyMando]);
      if(clave===spClave&&raiz.querySelector(".tl-sp-real")){spReloj();return;}spClave=clave;
      if(c.g!==spGen){spGen=c.g;spSel=null;}
      const u=(c.ult||{})[yo];if(u&&u.t!==spUltT){spUltT=u.t;spUltVisto=Date.now();}
      const aviso=u&&Date.now()-spUltVisto<3500?`<p class="tl-sp-aviso${u.ok?" tl-sp-bien":""}">${u.ok?"✅ ":"❌ "}${esc(u.txt)}</p>`:"";
      const enlazar=()=>{raiz.querySelector("#tlSpSaltar")?.addEventListener("click",()=>{if(confirm("¿Saltar esta sopa? Juegan otra del mismo nivel."))accion("sp_saltar");});
        raiz.querySelector("#tlSpFin")?.addEventListener("click",()=>{if(confirm("¿Terminar la partida y ver el podio? El nivel queda guardado para la próxima."))accion("sp_terminar");});const b=raiz.querySelector("#tlMenu");if(b)b.onclick=()=>{if(confirm("¿Volver al menú?"))accion("menu");};};
      if(c.fase==="config"){
        if(!soyMando){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🔎 Sopa Fugaz</h2><p>${esc(c.quien||"El que tiene el control")} está eligiendo el modo.</p></div>`;return;}
        const gd=c.guardado||1;if(spDesde==null||spDesde>gd)spDesde=gd;
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🔎 Sopa Fugaz</h2><p>Niveles como en el celular · ¿Desde dónde arrancan?</p>
          ${gd>1?`<div class="tl-sp-desde"><button type="button" class="tl-boton${spDesde===gd?" tl-oro":""}" data-desde="${gd}">▶ Seguir en el nivel ${gd}</button><button type="button" class="tl-boton${spDesde===1?" tl-oro":""}" data-desde="1">⟲ Desde el nivel 1</button></div>`:""}
          <p>¿Cómo la juegan?</p>
          <button type="button" class="tl-boton tl-oro" data-modo="clasica">🔎 Sopa clásica<br><small>Las letras quedan quietas</small></button>
          <button type="button" class="tl-boton tl-oro" data-modo="giratoria">🌀 Sopa giratoria<br><small>La sopa gira y las letras se mudan</small></button><button type="button" class="tl-boton tl-oro" data-modo="grande">👓 Letras grandes<br><small>Menos casillas y más grandes</small></button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button></div>`;
        raiz.querySelectorAll("[data-desde]").forEach(b=>b.onclick=()=>{spDesde=Number(b.dataset.desde);spClave="";pintarSopa(c,cab,soyMando);});
        raiz.querySelectorAll("[data-modo]").forEach(b=>b.onclick=()=>accion("sp_modo",{modo:b.dataset.modo,desde:spDesde||1}));enlazar();return;}
      const pts=c.pts||{},mios=pts[yo]||0,puesto=1+Object.values(pts).filter(v=>v>mios).length;
      const menu=soyMando?`<div class="sf-acciones"><button type="button" id="tlSpSaltar">⏭ Saltar nivel</button><button type="button" id="tlSpFin">🏁 Terminar y ver podio</button><button type="button" id="tlMenu">⟵ Menú</button></div>`:"";
      if(c.fase==="revela"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>⏱ ¡Terminó el nivel!</h2><p>Mirá la tele 📺 · ya viene la siguiente.</p><p>Tus puntos: <b>${mios}</b> · vas ${puesto}º</p>${menu}</div>`;enlazar();return;}
      const n=c.n,hechas=(c.pal||[]).filter(x=>x[1]).length;
      raiz.innerHTML=cab+`<div class="sf-game tl-sp-real${c.giratoria?" giratoria":""}${c.grande?" sf-grande":""}">
        <div class="sf-cabeza"><img src="logo-sopa-fugaz.svg" alt=""><div><small>${c.cooperativo?"🤝 Cooperativo de a dos · ":""}${c.giratoria?"Sopa giratoria 🌀":c.grande?"Letras grandes 👓":"Sopa clásica"} · ${c.experto?"🔥 Experto":"Nivel "+c.ronda+(c.rondas?"/"+c.rondas:"")}${c.forma?" · "+esc(c.forma):""}</small><b>${esc(c.tema)}</b></div><span class="sf-cuenta">${hechas}/${(c.pal||[]).length}</span></div>
        <div class="sf-hud"><div><small>Nivel</small><b>${c.ronda}</b></div><div><small>Puntos</small><b>${mios}</b></div><div><small>Puesto</small><b>${puesto}º</b></div><div><small>Tiempo</small><b id="tlSpCelT">–</b></div></div>
        <div class="sf-bar"><i id="tlSpCelBar"></i></div>
        <div class="sf-grid-caja"><div class="sf-tablero"><div class="sf-grid" id="tlSpGrid" style="--sf-n:${n}">${[...c.grid].map((l,i)=>l==="."?`<div class="sf-celda tl-sf-vacia"></div>`:`<div class="sf-celda${spSel===i?" sel":""}" data-k="${i}">${esc(l)}</div>`).join("")}
          <svg class="sf-caps" viewBox="0 0 ${n} ${n}" preserveAspectRatio="none">${(c.hc||[]).map(x=>spTrazo(n,x.c,x.col+"99")).join("")}</svg></div></div></div>
        <div class="sf-mudanza"><div class="sf-mudanza-texto" id="tlSpCelMudaT"></div><div class="sf-bar mudanza"><i id="tlSpCelMudaBar"></i></div></div>
        ${aviso}
        <div class="sf-lista">${(c.pal||[]).map(([w,q,d])=>`<span class="sf-palabra${q?" hecho":""}${d&&!q?" tl-sf-dib":""}">${d&&!q?d:esc(w)}</span>`).join("")}</div>${menu}</div>`;
      spReloj();
      if(aviso)setTimeout(()=>{const e=raiz.querySelector(".tl-sp-aviso");if(e&&Date.now()-spUltVisto>=3400)e.remove();},3600);
      const grid=raiz.querySelector("#tlSpGrid"),svg=grid.querySelector("svg"),base=svg.innerHTML;
      const celda=e=>{const el=document.elementFromPoint(e.clientX,e.clientY);const d=el&&el.closest?el.closest(".sf-celda[data-k]"):null;return d&&grid.contains(d)?Number(d.dataset.k):null;};
      const marcarSel=ind=>{grid.querySelectorAll(".sf-celda.sel").forEach(x=>x.classList.remove("sel"));(ind||[]).forEach(k=>grid.children[k]&&grid.children[k].classList.add("sel"));
        svg.innerHTML=base+(ind&&ind.length>1?spTrazo(n,ind,"#E5197C99"):"");};
      const soltar=()=>{const a=spArr;spArr=null;
        if(a&&a.fin!=null&&a.fin!==a.ini){accion("sp_marca",{g:c.g,x:a.ini,y:a.fin});spSel=null;marcarSel(null);}
        else if(a){/* Toque sin arrastrar: primera letra, después la última. */
          if(spSel==null||spSel===a.ini){spSel=spSel===a.ini&&a.previo===a.ini?null:a.ini;marcarSel(spSel==null?null:[spSel]);}
          else{const l=spLinea(n,spSel,a.ini);accion("sp_marca",{g:c.g,x:spSel,y:a.ini});spSel=null;marcarSel(l);setTimeout(()=>marcarSel(null),300);}}
        if(spPend){const p=spPend;spPend=null;spClave="";pintarSopa(...p);}};
      grid.addEventListener("pointerdown",e=>{const k=celda(e);if(k==null)return;e.preventDefault();try{grid.setPointerCapture(e.pointerId);}catch(_){}
        spArr={ini:k,fin:null,previo:spSel};if(spSel==null)marcarSel([k]);});
      grid.addEventListener("pointermove",e=>{if(!spArr)return;const k=celda(e);if(k==null||k===spArr.ini)return;const l=spLinea(n,spArr.ini,k);if(!l)return;spArr.fin=k;spSel=null;marcarSel(l);});
      grid.addEventListener("pointerup",soltar);grid.addEventListener("pointercancel",()=>{spArr=null;marcarSel(spSel==null?null:[spSel]);if(spPend){const p=spPend;spPend=null;spClave="";pintarSopa(...p);}});
      enlazar();
    }
    function pintarOrdenar(c,cab,soyMando){
      const k=c.juego+"-"+c.ronda;if(k!==orClave){orClave=k;orSel=[];orMalVisto=(c.mal||{})[yo]||0;orAviso="";const u=(c.ult||{})[yo];if(u&&c.fase!=="revela"){xUltT.or=u.t;xUltVisto.or=0;}}
      const malAhora=(c.mal||{})[yo]||0;if(malAhora>orMalVisto){orMalVisto=malAhora;orSel=[];orAviso="";}
      const menu=soyMando?`<div class="tl-x-menu"><button type="button" class="tl-boton tl-chico" id="tlOrSaltar">⏭ Saltar esta</button><button type="button" class="tl-boton tl-chico" id="tlOrFin">🏁 Terminar</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú</button></div>`:"";
      const enlazar=()=>{raiz.querySelector("#tlOrSaltar")?.addEventListener("click",()=>{if(confirm("¿Saltar esta frase? Cuenta como no armada."))accion("or_saltar");});
        raiz.querySelector("#tlOrFin")?.addEventListener("click",()=>{if(confirm("¿Terminar y ver el podio?"))accion("or_terminar");});
        const b=raiz.querySelector("#tlMenu");if(b)b.onclick=()=>{if(confirm("¿Volver al menú?"))accion("menu");};};
      const cabJ=`<div class="tl-sp-cel-cab"><b>💬 Nivel ${c.nivel||1}</b><span>⏱ ${c.seg||0} s</span><span>⭐ ${(c.pts||{})[yo]||0}</span></div>`;
      if(c.fase==="revela"){const mia=(c.resueltos||[]).includes(yo),g=(c.gan||{})[yo]||0,ok=mia||c.gano;
        raiz.innerHTML=cab+`<div class="tl-cel-caja">${cabJ}${menu}</div><div class="tl-sb-pop"><div class="tl-sb-pop-caja"><h2>${mia?"✅ ¡La armaste!":c.gano?"🎉 ¡La armaron!":"😮 Nadie la armó"}</h2>
          <p class="tl-or-cel-resp">${esc(c.respuesta)}</p>${g?`<div class="tl-sb-pop-num"><b>+${g}</b></div>`:""}<p class="tl-sb-pop-pts">⭐ ${(c.pts||{})[yo]||0}</p>
          <p class="tl-sb-pop-sub">${ok&&c.nivelSig?`<span>🎉 ¡Pasan al nivel</span> ${c.nivelSig}!`:`<span>Otra frase del mismo nivel</span>`}</p>
          <small>⏳ <span>Ya viene la siguiente…</span></small></div></div>`;enlazar();return;}
      if((c.resueltos||[]).includes(yo)){raiz.innerHTML=cab+`<div class="tl-cel-caja">${cabJ}<h2>✅ ¡La armaste!</h2>${avisoX(c,"or")}<p>Mirá la tele 📺 mientras los demás terminan.</p>${menu}</div>`;enlazar();return;}
      if((c.fuera||[]).includes(yo)){raiz.innerHTML=cab+`<div class="tl-cel-caja">${cabJ}<h2>❌ Sin intentos</h2><p>Usaste los ${c.intentos||3} intentos. Mirá la tele 📺</p>${menu}</div>`;enlazar();return;}
      const armado=orSel.map(i=>c.fichas[i]).join(c.unir),orden=Array.isArray(c.ord)?c.ord:c.fichas.map((_,i)=>i),quedan=(c.intentos||3)-((c.mal||{})[yo]||0);
      raiz.innerHTML=cab+`<div class="tl-cel-caja tl-or-cel">${cabJ}<p class="tl-or-cel-pista">${esc(c.pista)}</p>
        <div class="tl-or-cel-armado">${armado?esc(armado):"<span>Tocá las palabras en orden</span>"}</div>
        ${avisoX(c,"or")}<p class="tl-psc-reto">Intentos: ${"❤️".repeat(Math.max(0,quedan))}</p>
        <div class="tl-or-cel-fichas">${orden.map(i=>`<button type="button" data-f="${i}" ${orSel.includes(i)?"disabled":""}>${esc(c.fichas[i])}</button>`).join("")}</div>
        <button type="button" class="tl-boton tl-chico" id="tlOrBorrar" ${orSel.length?"":"disabled"}>⌫ Borrar</button>${menu}</div>`;
      raiz.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{const i=Number(b.dataset.f);if(orSel.includes(i))return;orSel.push(i);
        try{if(typeof vibrar==="function")vibrar(15);}catch(e){}
        if(orSel.length>=c.n){accion("or_resp",{r:c.ronda,orden:orSel.slice()});}else accion("or_arma",{r:c.ronda,orden:orSel.slice()});
        pintarOrdenar(c,cab,soyMando);});
      raiz.querySelector("#tlOrBorrar").onclick=()=>{orSel.pop();accion("or_arma",{r:c.ronda,orden:orSel.slice()});pintarOrdenar(c,cab,soyMando);};
      enlazar();
    }
    /* Silabario en el celular (29/11/2026): el mismo tablero de sílabas que la tele; se tocan en orden. */
    let sbClave="",sbSel=[];
    function pintarSilabario(c,cab,soyMando){
      if(c.k!==sbClave){sbClave=c.k;sbSel=[];}
      const menu=soyMando?`<div class="tl-x-menu"><button type="button" class="tl-boton tl-chico" id="tlSbPasar">⏭ Pasar</button><button type="button" class="tl-boton tl-chico" id="tlSbFin">🏁 Terminar</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú</button></div>`:"";
      const enlazar=()=>{raiz.querySelector("#tlSbPasar")?.addEventListener("click",()=>accion("or_pasar"));raiz.querySelector("#tlSbFin")?.addEventListener("click",()=>{if(confirm("¿Terminar y ver el podio?"))accion("or_terminar");});
        const b=raiz.querySelector("#tlMenu");if(b)b.onclick=()=>{if(confirm("¿Volver al menú?"))accion("menu");};};
      const cabJ=`<div class="tl-sp-cel-cab"><b>🔤 Nivel ${c.nivel||1} · ✓ ${c.aciertos||0}/${c.total||0}</b><span>⏱ ${c.seg||0} s</span><span>⭐ ${(c.pts||{})[yo]||0}</span></div>`;
      if(c.fase==="revela"){const F=c.fin||{titulo:c.resultado||"",ok:c.aciertos||0,total:c.total||0};
        raiz.innerHTML=cab+`<div class="tl-cel-caja">${cabJ}${menu}</div><div class="tl-sb-pop"><div class="tl-sb-pop-caja"><h2>${esc(F.titulo)}</h2>
          <div class="tl-sb-pop-num"><b>${F.ok}</b><span>/ ${F.total}</span></div><p class="tl-sb-pop-pts">⭐ ${(c.pts||{})[yo]||0}</p>
          <p class="tl-sb-pop-sub">${F.avanza?`<span>🎉 ¡Pasan al nivel</span> ${F.nivel}!`:`<span>Acierten el 70 % y respondan todas para subir</span>`}</p>
          <small>⏳ <span>Ya viene el próximo tablero…</span></small></div></div>`;enlazar();return;}
      if(c.fase==="respuesta"){raiz.innerHTML=cab+`<div class="tl-cel-caja">${cabJ}<h2>${c.ganador?"✅ ¡La armó "+esc(c.ganador)+"!":"❌ Nadie la sacó"}</h2><p>Era <b>${esc(c.respuesta)}</b></p>${avisoX(c,"sb")}${menu}</div>`;enlazar();return;}
      const yaFalle=(c.fallos||[]).includes(yo);let flash=avisoX(c,"sb");
      if(c.ultimo){const u=c.ultimo;if(u.t!==xUltT.sbu){xUltT.sbu=u.t;xUltVisto.sbu=Date.now();}
        if(Date.now()-(xUltVisto.sbu||0)<2600&&!flash)flash=`<p class="tl-sp-aviso${u.ok?" tl-sp-bien":""}">${u.ok?"✅ <b>"+esc(u.quien)+"</b>":"❌ <span>Nadie la sacó</span>"} · ${esc(u.resp)}</p>`;}
      raiz.innerHTML=cab+`<div class="tl-cel-caja tl-or-cel tl-or-cel-sil">${cabJ}<p class="tl-or-cel-pista">${esc(c.pista)} <small>(${c.n} sílaba${c.n===1?"":"s"})</small></p>
        <div class="tl-or-cel-armado">${yaFalle?"<span>❌ Erraste esta: esperá la próxima</span>":`<div class="tl-sb-slots">${Array.from({length:c.n},(_,i)=>{const f=c.fichas.find(x=>x[0]===sbSel[i]);return`<i class="${f?"lleno":""}">${f?esc(f[1]):""}</i>`;}).join("")}</div>`}</div>${flash}
        <div class="tl-sbc-tab" style="grid-template-columns:repeat(${c.cols},1fr)">${c.fichas.map(f=>`<button type="button" data-s="${f[0]}" class="${f[2]?"tl-sbc-usada":""}${f[3]?" tl-sbc-relleno":""}${sbSel.includes(f[0])?" tl-sbc-sel":""}" ${f[2]||f[3]||yaFalle||sbSel.includes(f[0])?"disabled":""}>${esc(f[1])}</button>`).join("")}</div>
        <div class="tl-x-menu"><button type="button" class="tl-boton tl-chico" id="tlSbBorrar" ${sbSel.length?"":"disabled"}>⌫ Borrar</button>${menu.replace('<div class="tl-x-menu">','').replace(/<\/div>$/,'')}</div></div>`;
      raiz.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{const id=Number(b.dataset.s);if(sbSel.includes(id))return;sbSel.push(id);try{if(typeof vibrar==="function")vibrar(15);}catch(e){}
        if(sbSel.length>=c.n){accion("or_resp",{k:c.k,orden:sbSel.slice()});sbSel=[];}pintarSilabario(c,cab,soyMando);});
      raiz.querySelector("#tlSbBorrar").onclick=()=>{sbSel.pop();pintarSilabario(c,cab,soyMando);};
      enlazar();
    }
    function pintarMimica(c,cab,soyMando){
      const menu=`<button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button>`;
      const enlazarMenu=()=>{const b=raiz.querySelector("#tlMenu");if(b)b.onclick=()=>{if(confirm("¿Volver al menú?"))accion("menu");};};
      if(c.fase==="jugando"||c.fase==="cuenta"){
        if(c.adivina===yo&&!c.unCel){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🙈 ¡Te toca adivinar!</h2><p>Ponete <b>de espaldas a la tele</b> y no la mires.<br>Decí en voz alta lo que te parece que hacen.</p><p class="tl-cel-letra">✔ ${c.ok}</p></div>`;return;}
        raiz.innerHTML=cab+`<div class="tl-cel-caja tl-qs-cel"><p>Adivina <b>${esc(c.nombreAdivina)}</b> · ✔ ${c.ok} · ⏭ ${c.pasos}</p>
          <button type="button" class="tl-qs-btn tl-qs-ok" id="tlMmOk" ${c.fase!=="jugando"?"disabled":""}>✔ ¡ADIVINÓ!</button>
          <button type="button" class="tl-qs-btn tl-qs-paso" id="tlMmPaso" ${c.fase!=="jugando"?"disabled":""}>⏭ PASAR</button>
          ${soyMando?`<button type="button" class="tl-boton tl-chico" id="tlMmFin">⏹ Terminar este turno</button>`:""}</div>`;
        raiz.querySelector("#tlMmOk").onclick=()=>accion("mm_ok",{i:c.i});raiz.querySelector("#tlMmPaso").onclick=()=>accion("mm_paso",{i:c.i});
        raiz.querySelector("#tlMmFin")?.addEventListener("click",()=>accion("mm_terminar"));return;}
      if(!soyMando){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🎭 Mímica</h2><p>Mirá la tele 📺</p><button type="button" class="tl-boton" id="tlTomar">Tomar el control</button></div>`;raiz.querySelector("#tlTomar").onclick=()=>mandar({t:"tomar"});return;}
      if(c.fase==="resumen"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>⏱ ¡Tiempo!</h2><p>${esc(c.nombreAdivina)} adivinó ${c.ok}</p><button type="button" class="tl-boton tl-oro" id="tlMmSig">${c.ultimo?"🏆 Ver ganador":"▶ Siguiente"}</button>${menu}</div>`;
        raiz.querySelector("#tlMmSig").onclick=()=>accion("mm_siguiente");enlazarMenu();return;}
      if(c.fase==="fin"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🏆 ¡Terminó!</h2><button type="button" class="tl-boton tl-oro" id="tlMmOtra">🔄 Jugar otra vez</button>${menu}</div>`;
        raiz.querySelector("#tlMmOtra").onclick=()=>accion("mm_config");enlazarMenu();return;}
      raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🎭 Mímica</h2><p>Cada uno adivina de espaldas a la tele; gana el que adivina más.</p>
        <div class="tl-dc-opciones">${(c.nombres||[]).map(n=>`<button type="button" class="tl-pz-activo" disabled>${esc(n)}</button>`).join("")}${(c.extras||[]).map((n,k)=>`<button type="button" class="tl-pz-activo" data-mmq="${k}">${esc(n)} ✕</button>`).join("")}<button type="button" id="tlMmSuma">＋ Jugador</button></div>
        <p>Tiempo de cada uno</p><div class="tl-dc-opciones">${c.tiempos.map(t=>`<button type="button" data-t="${t}" class="${c.tiempo===t?"tl-pz-activo":""}">${t} s</button>`).join("")}</div>
        <button type="button" class="tl-boton tl-oro" id="tlMmEmpezar" ${c.jugadores<2?"disabled":""}>▶ Empezar</button>${c.jugadores<2?"<p>Sumá al menos otro jugador con «＋ Jugador».</p>":""}${menu}</div>`;
      raiz.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>accion("mm_tiempo",{seg:Number(b.dataset.t)}));
      raiz.querySelector("#tlMmEmpezar").onclick=()=>accion("mm_empezar");enlazarMenu();
      raiz.querySelector("#tlMmSuma").onclick=()=>{const n=prompt(window.GyaRuMenuActive?.()?"Имя игрока":typeof gyaT==="function"?gyaT("Nombre del jugador","Player name"):"Nombre del jugador");if(n&&n.trim())accion("mm_suma",{n:n.trim()});};
      raiz.querySelectorAll("[data-mmq]").forEach(b=>b.onclick=()=>accion("mm_quita",{k:Number(b.dataset.mmq)}));
    }
    /* ---------- ¿Qué número soy? / ¿Quién soy? ---------- */
    /* 23/12/2026 (Gonzalo): «un primer popup en el cel que explique: el que adivina de espaldas, otra persona con el
       cel aprieta Acertó o Pasó, eligen la categoría». Sale una vez cada vez que se entra al juego. */
    let qsAyudaVista=false;
    function ayudaQuien(){
      if(qsAyudaVista||raiz.querySelector(".tl-qs-ayuda"))return;
      const d=document.createElement("div");d.className="tl-qs-ayuda";
      d.innerHTML=`<div class="tl-qs-ayuda-caja"><img src="assets/quien-soy/como.webp" alt=""><h2>¿Cómo se juega?</h2>
        <p><b>🙈</b><span>El que adivina se pone de espaldas a la tele.</span></p>
        <p><b>📺</b><span>En la tele aparece quién es. Los demás le dan pistas sin decirlo.</span></p>
        <p><b>📱</b><span>Otra persona, con su celular, aprieta Acertó o Pasó.</span></p>
        <p><b>🃏</b><span>Antes, elegí la categoría y el tiempo.</span></p>
        <button type="button" class="tl-boton tl-oro">¡Entendido!</button></div>`;
      d.querySelector("button").onclick=()=>{qsAyudaVista=true;d.remove();};
      raiz.appendChild(d);
    }
    /* Papa caliente: el celular se pasa de mano; muestra la pregunta grande y los botones. */
    function pintarPapaCel(c,cab,soyMando){
      if(c.fase==="jugando"||c.fase==="pasar"){
        raiz.innerHTML=cab+`<div class="tl-cel-caja tl-pc-cel"><p class="tl-pc-cel-quien">🎈 ${esc(c.turno)}</p>
          ${c.fase==="pasar"?`<h2>📱 ${esc(c.turno)}, ¡agarrá el celular!</h2><p>No mires la tele.</p><button type="button" class="tl-boton tl-oro" id="tlPcSeg">▶ Listo</button>`:
          `<div class="tl-pc-cel-preg">${esc(c.pregunta)}</div>
          <button type="button" class="tl-qs-btn tl-qs-ok" id="tlPcOk">✔ ¡ACERTÓ!</button>`}</div>`;
        raiz.querySelector("#tlPcSeg")?.addEventListener("click",()=>accion("pc_seguir"));
        raiz.querySelector("#tlPcOk")?.addEventListener("click",()=>accion("pc_ok",{k:c.k}));return;}
      if(c.fase==="boom"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>💥 ¡Le explotó el globo a ${esc(c.boom)}!</h2><button type="button" class="tl-boton tl-oro" id="tlPcSeg">▶ Seguir</button></div>`;
        raiz.querySelector("#tlPcSeg").onclick=()=>accion("pc_seguir");return;}
      if(c.fase==="fin"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🏆 ¡Ganó ${esc(c.ganador)}!</h2>${soyMando?`<button type="button" class="tl-boton tl-oro" id="tlPcOtra">🔄 Otra partida</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button>`:""}</div>`;
        raiz.querySelector("#tlPcOtra")?.addEventListener("click",()=>accion("pc_otra"));raiz.querySelector("#tlMenu")?.addEventListener("click",()=>accion("menu"));return;}
      raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🎈 ¿Qué número soy?</h2><p>Juegan: ${c.jug.map(j=>esc(j.n)).join(", ")}</p><p>El que tiene el celular lee la pregunta sin mirar la tele y dice el número. Si acierta, pasa el celular. Si se acaban los 30 s, ¡explota el globo y queda afuera!</p>
        ${soyMando?`<button type="button" class="tl-boton tl-oro" id="tlPcEmp">▶ Empezar</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button>`:""}</div>`;
      raiz.querySelector("#tlPcEmp")?.addEventListener("click",()=>accion("pc_empezar"));raiz.querySelector("#tlMenu")?.addEventListener("click",()=>accion("menu"));
    }
    function pintarQuien(c,cab,soyMando){
      if(c.fase==="jugando"||c.fase==="cuenta"){
        raiz.innerHTML=cab+`<div class="tl-cel-caja tl-qs-cel"><p>✔ ${c.ok} · ⏭ ${c.pasos}</p>
          <button type="button" class="tl-qs-btn tl-qs-ok" id="tlQsOk" ${c.fase!=="jugando"?"disabled":""}>✔ ¡ACERTÓ!</button>
          <button type="button" class="tl-qs-btn tl-qs-paso" id="tlQsPaso" ${c.fase!=="jugando"?"disabled":""}>⏭ PASÓ</button>
          ${soyMando?`<button type="button" class="tl-boton tl-chico" id="tlQsFin">⏹ Terminar ronda</button>`:""}</div>`;
        raiz.querySelector("#tlQsOk").onclick=()=>accion("qs_ok",{i:c.i});raiz.querySelector("#tlQsPaso").onclick=()=>accion("qs_paso",{i:c.i});
        raiz.querySelector("#tlQsFin")?.addEventListener("click",()=>accion("qs_terminar"));return;
      }
      if(!soyMando){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🌟 ¿Quién soy?</h2><p>${c.fase==="fin"?"¡Terminó la ronda! Mirá la tele 📺":"Esperando que arranque la ronda. Cuando empiece, desde acá marcan ✔ Acertó o ⏭ Pasó."}</p><button type="button" class="tl-boton" id="tlTomar">Tomar el control</button></div>`;
        raiz.querySelector("#tlTomar").onclick=()=>mandar({t:"tomar"});return;}
      if(c.fase==="resumen"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>⏱ ¡Tiempo! ${esc(c.grupoTxt||"")}</h2><p>Ahora juega <b>${esc(c.siguienteTxt||"")}</b></p><button type="button" class="tl-boton tl-oro" id="tlQsSig">▶ Siguiente grupo</button></div>`;
        raiz.querySelector("#tlQsSig").onclick=()=>accion("qs_siguiente");return;}
      if(c.fase==="fin"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🏁 ${c.grupos>1?"¡Mirá el podio en la tele!":c.ok+" acierto"+(c.ok===1?"":"s")}</h2><button type="button" class="tl-boton tl-oro" id="tlQsOtra">🔄 Otra ronda</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button></div>`;
        raiz.querySelector("#tlQsOtra").onclick=()=>accion("qs_config");raiz.querySelector("#tlMenu").onclick=()=>accion("menu");return;}
      raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🌟 ¿Quién soy?</h2>
        <p>Grupos</p><div class="tl-dc-opciones">${[1,2,3,4].map(n=>`<button type="button" data-grupos="${n}" class="${(c.grupos||1)===n?"tl-pz-activo":""}">${n===1?"Sin grupos":n+" grupos"}</button>`).join("")}</div>
        ${(c.grupos||1)>1?"":`<p>¿Quién adivina? (se pone de espaldas a la tele)</p>`}<div class="tl-dc-opciones"${(c.grupos||1)>1?" hidden":""}>${c.jug.map(j=>`<button type="button" data-quien="${esc(j.pid)}" class="${c.quien===j.pid?"tl-pz-activo":""}">${esc(j.n)}</button>`).join("")}</div>
        <p>Categoría</p><div class="tl-qs-cats">${c.cats.map(x=>`<button type="button" data-cat="${esc(x.id)}" class="tl-qs-cat${c.cat===x.id?" tl-on":""}" style="background-image:url(assets/quien-soy/cat_${esc(x.id)}.webp)" aria-label="${esc(x.n)}"><i>✓</i><span>${esc(/Cosas de la casa/.test(x.n)?"Casa":String(x.n).replace(/^\S+\s/,""))}</span></button>`).join("")}</div>
        <p>Tiempo</p><div class="tl-dc-opciones">${c.tiempos.map(t=>`<button type="button" data-t="${t}" class="${c.tiempo===t?"tl-pz-activo":""}">${t} s</button>`).join("")}</div>
        <button type="button" class="tl-boton tl-oro" id="tlQsEmpezar">▶ Empezar</button><button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button></div>`;
      raiz.querySelectorAll("[data-quien]").forEach(b=>b.onclick=()=>accion("qs_quien",{quien:b.dataset.quien}));
      raiz.querySelectorAll("[data-grupos]").forEach(b=>b.onclick=()=>accion("qs_grupos",{n:Number(b.dataset.grupos)}));
      raiz.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>accion("qs_cat",{cat:b.dataset.cat}));
      raiz.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>accion("qs_tiempo",{seg:Number(b.dataset.t)}));
      raiz.querySelector("#tlQsEmpezar").onclick=()=>accion("qs_empezar");raiz.querySelector("#tlMenu").onclick=()=>accion("menu");ayudaQuien();
    }


    let itcHistoria=0,itcUltRev=-1,itcEstado=null,itcOffset=0,itcMuestras=[];
    let itcLeido=null;let roscoLeido=null;
    /* Rosco: el celular dice la pregunta. Si en esta página todavía no se tocó nada (la sala se maneja con el control de la tele),
       Android no deja hablar: aparece «🔊 Tocá para escuchar la pregunta» y con ese toque ya habla (y las siguientes solas). */
    function decirRosco(L,toque){
      try{const u=new SpeechSynthesisUtterance(String(L.txt||""));u.lang=L.lang==="en-US"?"en-US":"es-UY";
        if(u.lang==="es-UY"){const vm=typeof obtenerVozMasculina==="function"?obtenerVozMasculina():null;if(vm)u.voice=vm;}
        const k=L.k;let ya=false,arranco=false;const fin=()=>{if(ya)return;ya=true;vozAviso(false);mandar({t:"accion",a:"vozfin",k});};
        const pedirToque=()=>{if(ya||roscoLeido!==k)return;vozTexto={rosco:L};vozAviso(true);};
        u.onstart=()=>{arranco=true;vozAviso(false);};u.onend=fin;
        u.onerror=e=>{if(e&&e.error==="not-allowed"&&!toque){pedirToque();return;}if(e&&(e.error==="interrupted"||e.error==="canceled"))return;fin();};
        if(!toque&&navigator.userActivation&&!navigator.userActivation.hasBeenActive){pedirToque();return;}
        try{speechSynthesis.resume();}catch(e){}speechSynthesis.cancel();speechSynthesis.speak(u);
        if(!toque)setTimeout(()=>{if(!arranco&&!ya&&roscoLeido===k&&!speechSynthesis.speaking)pedirToque();},1800);
      }catch(e){}
    }
    function pintarImpostorTrivia(c,cab,soyMando){
      const api=window.ImpostorConcurso;
      if(!api){raiz.innerHTML=cab+'<div class="tl-cel-caja">'+(window.ImpostorIdioma?.t("Actualizá para jugar Trivia.")||"Actualizá para jugar Trivia.")+'</div>';return;}
      if(c.rev!==itcUltRev||c.fase!=="fin"){itcHistoria=0;itcUltRev=c.rev;}
      itcEstado=c;
      /* 24/12/2026 (Gonzalo: «a veces se desfasa entre la tele y el cel»): el reloj del celular se alinea con el de la tele
         (la hora de cada aparato puede diferir segundos). La demora de la red solo achica la estimación: se toma la mayor de las últimas. */
      if(typeof c.ahora==="number"){itcMuestras.push(c.ahora-Date.now());if(itcMuestras.length>8)itcMuestras.shift();itcOffset=Math.max(...itcMuestras);}
      /* 24/12/2026: el celular del que tiene el control lee la pregunta en voz alta (uno solo, para que no se pisen). */
      try{if(soyMando&&c.fase==="pregunta"&&c.token!==itcLeido&&window.speechSynthesis){itcLeido=c.token;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(window.ImpostorIdioma?.q(c.preg)??c.preg);const L=window.GYA_IDIOMA||"es";u.lang=window.GyaRuMenuActive?.()||window.GYA_RU?"ru-RU":L==="en"?"en-US":"es-UY";
        if(u.lang==="es-UY"){const vm=typeof obtenerVozMasculina==="function"?obtenerVozMasculina():null;if(vm)u.voice=vm;}speechSynthesis.speak(u);}
        else if(c.fase!=="pregunta"&&itcLeido&&c.token===itcLeido&&speechSynthesis.speaking)speechSynthesis.cancel();}catch(e){}
      const paint=()=>{api.render(raiz,c,{pid:yo,host:soyMando,header:cab,history:itcHistoria,onHistory:h=>{itcHistoria=h;paint();},send:(cmd,v)=>accion("itc",{cmd,v}),leave:()=>soyMando?accion("menu"):window.gyaTeleSalir?.()});api.reloj(raiz,c,itcOffset);};
      paint();
    }
    setInterval(()=>{if(ultimo?.cel?.pantalla==="impostor-trivia"&&itcEstado)window.ImpostorConcurso?.reloj(raiz,itcEstado,itcOffset);},200);

    function pintar(){
      const m=ultimo;if(!m)return;const soyMando=m.mando===yo,c=m.cel||{},clave=JSON.stringify([soyMando,c,m.jug.length]);
      if(c.pantalla!=="pool_tv"&&poolMarco){poolMarco.remove();poolMarco=null;}
      if(c.pantalla!=="tutti"&&c.pantalla!=="puzzle"&&c.pantalla!=="ruleta_nativa"&&c.pantalla!=="sopa"&&clave===pantallaPintada)return;
      const escribiendo=document.activeElement&&document.activeElement.id==="tlTexto"?document.activeElement.value:"";
      if(c.pantalla!=="tutti"&&c.pantalla!=="puzzle"&&c.pantalla!=="ruleta_nativa"&&c.pantalla!=="sopa")pantallaPintada=clave;
      const itCelTxt=v=>c.pantalla?.startsWith("impostor-trivia")?(window.ImpostorIdioma?.t(v)??v):v;
      const cab=`<div class="tl-cel-cab">${itCelTxt("📺 Sala")} ${esc(m.cod)} · ${esc(nombre)}${soyMando?" · 🎮":""}<button type="button" class="tl-cel-salir" onclick="window.gyaTeleSalir&&window.gyaTeleSalir()">${itCelTxt("🚪 Salir")}</button></div>`;
      if(c.pantalla!=="numero-voz")numeroVozCel?.parar();
      if(c.pantalla!=="huevo"&&huevoCel){huevoCel.parar();huevoCel=null;}
      if(c.pantalla==="huevo"){huevoCel=huevoCel||crearHuevoCel(raiz,(a,extra={})=>mandar({t:"accion",a,...extra}));huevoCel.pintar(c,cab,soyMando,()=>mandar({t:"tomar"}));return;}
      if(c.pantalla!=="tiro"&&tiroCel){tiroCel.parar();tiroCel=null;}
      if(c.pantalla!=="sapo"&&sapoCel){sapoCel.parar();sapoCel=null;}
      if(c.pantalla!=="penales"&&penCel){penCel.parar();penCel=null;}
      if(c.pantalla!=="reloj"&&c.pantalla!=="barril"&&btCel){btCel.parar();btCel=null;}
      if(c.pantalla==="reloj"||c.pantalla==="barril"){btCel=btCel||crearBotonCel(raiz,(a,extra={})=>mandar({t:"accion",a,...extra}),yo);btCel.pintar(c,cab,soyMando,()=>mandar({t:"tomar"}));return;}
      if(c.pantalla!=="truco"&&trCel){trCel.parar();trCel=null;}
      if(c.pantalla==="truco"){trCel=trCel||crearTrucoCel(raiz,(a,extra={})=>mandar({t:"accion",a,...extra}),yo);trCel.pintar(c,cab,soyMando,()=>mandar({t:"tomar"}));return;}
      if(c.pantalla==="penales"){penCel=penCel||crearPenalesCel(raiz,(a,extra={})=>mandar({t:"accion",a,...extra}),yo);penCel.pintar(c,cab,soyMando,()=>mandar({t:"tomar"}));return;}
      if(c.pantalla==="sapo"){sapoCel=sapoCel||crearSapoCel(raiz,(a,extra={})=>mandar({t:"accion",a,...extra}),yo);sapoCel.pintar(c,cab,soyMando,()=>mandar({t:"tomar"}));return;}
      if(c.pantalla==="tiro"){tiroCel=tiroCel||crearTiroCel(raiz,(a,extra={})=>mandar({t:"accion",a,...extra}));tiroCel.pintar(c,cab,soyMando,()=>mandar({t:"tomar"}));return;}
      if(!m.jug.some(j=>j.pid===yo)){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>Entrando…</h2></div>`;return;}
      if(c.pantalla==="ruleta_nativa"){pintarRuletaNativa(c,cab,soyMando,yo);return;}
      /* Mientras la tele abre la Ruleta, el celular entra solo (irRuleta): sin código ni nombre. Solo si a los
         40 s no entró, aparece un botón de respaldo. */
      if(c.pantalla==="ruleta"){if(!ruletaDesde)ruletaDesde=Date.now();
        raiz.innerHTML=cab+`<div class="tl-cel-caja tl-ruleta-espera"><div class="tl-ruleta-gira"></div><h2>🎡 Abriendo la Ruleta…</h2><p>Tu celular entra solo en unos segundos. No tenés que hacer nada.</p><a class="tl-boton" id="tlRuletaMano" href="sala-rueda.html" hidden>¿No entra? Tocá acá</a></div>`;
        clearTimeout(ruletaT);ruletaT=setTimeout(()=>{const b=document.getElementById("tlRuletaMano");if(b)b.hidden=false;},Math.max(0,40000-(Date.now()-ruletaDesde)));return;}
      if(c.pantalla!=="ruleta_tv"&&rulMarco)cerrarRuletaCel();
      if(c.pantalla==="ruleta_tv"){pintarRuletaCel(cab,soyMando);return;}
      if(c.pantalla!=="tutti_cel"&&tfcMarco){tfcMarco.remove();tfcMarco=null;document.getElementById("tlTfcVolver")?.remove();}
      if(c.pantalla==="tutti_cel"){pintarTuttiCel(cab);return;}
      if(c.pantalla==="tutti"){pintarTutti(c,cab,soyMando);return;}
      if(c.pantalla==="puzzle"){pintarPuzzle(c,cab,soyMando);return;}
      if(c.pantalla==="numero-voz"&&window.NumeroVoz){dcVoz(false);numeroVozCel=numeroVozCel||NumeroVoz.crearCel(raiz,yo,accion);numeroVozCel.pintar(c,cab,soyMando);return;}
      if(c.pantalla!=="duelo"&&c.pantalla!=="rosco")dcVoz(false);
      if(c.pantalla==="rosco"){const debe=c.escucha===yo;
        /* igual que Impostor Trivia: la pregunta que llega en el estado la dice este celular */
        try{const L=c.lee;if(L&&L.para===yo&&L.k!==roscoLeido&&window.speechSynthesis){roscoLeido=L.k;const habiaMic=!!dcRec;dcVoz(false);speechSynthesis.cancel();
            /* con el micrófono recién apagado Android tarda en soltar el audio: se espera un poco */
            setTimeout(()=>{if(roscoLeido===L.k)decirRosco(L,false);},habiaMic?450:0);}
          else if(!L&&roscoLeido&&speechSynthesis.speaking){speechSynthesis.cancel();vozAviso(false);}}catch(e){}
        if(dcRec&&(dcLetra!==c.i||dcTurno!==c.turno))dcVoz(false);
        dcLetra=c.i;dcTurno=c.turno;dcVoz(debe);}
      if(c.pantalla==="impostor-trivia"){pintarImpostorTrivia(c,cab,soyMando);return;}
      if(c.pantalla==="impostor-trivia-error"){raiz.innerHTML=cab+'<div class="tl-cel-caja">'+(window.ImpostorIdioma?.t("Actualizá la tele para jugar.")||"Actualizá la tele para jugar.")+'</div>';return;}
      if(c.pantalla==="duelo"){pintarDuelo(c,cab,soyMando);return;}
      if(c.pantalla!=="quien")qsAyudaVista=false;
      if(c.pantalla==="quien"){pintarQuien(c,cab,soyMando);return;}
      if(c.pantalla==="papa"){pintarPapaCel(c,cab,soyMando);return;}
      if(c.pantalla==="mimica"){pintarMimica(c,cab,soyMando);return;}
      if(c.pantalla==="ordenar"){pintarOrdenar(c,cab,soyMando);return;}
      if(c.pantalla==="silabario"){pintarSilabario(c,cab,soyMando);return;}
      if(c.pantalla==="sopa"){pintarSopa(c,cab,soyMando);return;}
      if(c.pantalla==="pz_espejo"){pintarPzEspejo(c,cab,soyMando);return;}
      if(c.pantalla==="pool_tv"){pintarPoolTv(c,cab,soyMando);return;}
      if(c.pantalla==="palabra"){pintarPalabra(c,cab,soyMando);return;}
      if(c.pantalla==="memoria"){pintarMemoria(c,cab,soyMando);return;}
      if(c.pantalla==="guardian"){pintarGuardian(c,cab,soyMando);return;}
      if(c.pantalla==="rueda"){pintarRueda(c,cab,soyMando);return;}
      /* Rosco: apelación en curso → el que apeló espera; los demás votan si vale. */
      if((c.pantalla==="rosco"||c.pantalla==="fin")&&c.apel){const a=c.apel;dcVoz(false);
        const ruido=a.tipo==="ruido";
        if(a.dueno===yo){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>${ruido?"🔊 Pediste otra vez la "+esc(a.l):"⚖️ Apelaste"}</h2><p>${ruido?`El micrófono escuchó «${esc(a.d)}».`:`En la <b>${esc(a.l)}</b> dijiste «${esc(a.d)}» (era <b>${esc(a.p)}</b>).`}</p><p>⏸️ El Rosco está en pausa mientras los demás votan…</p></div>`;return;}
        if(ruido)raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🔊 ¿Fue ruido?</h2><p>En la <b>${esc(a.l)}</b> de <b>${esc(a.n)}</b> el micrófono escuchó «${esc(a.d)}».</p><p>¿Fue otra persona hablando? Si votás Sí, se le vuelve a preguntar la ${esc(a.l)}.</p>
          <button type="button" class="tl-boton tl-oro" data-voto="1">✔ Sí, fue ruido</button><button type="button" class="tl-boton" data-voto="0">✘ No, lo dijo él</button></div>`;
        else raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>⚖️ ¿Vale?</h2><p><b>${esc(a.n)}</b> apela: en la <b>${esc(a.l)}</b> dijo «${esc(a.d)}» y la palabra era <b>${esc(a.p)}</b>.</p><p>¿El micrófono entendió mal y en realidad lo dijo bien?</p>
          <button type="button" class="tl-boton tl-oro" data-voto="1">✔ Sí, vale</button><button type="button" class="tl-boton" data-voto="0">✘ No vale</button></div>`;
        raiz.querySelectorAll("[data-voto]").forEach(b=>b.onclick=()=>{raiz.querySelectorAll("[data-voto]").forEach(x=>x.disabled=true);accion("rs_voto",{si:b.dataset.voto==="1"});});return;}
      /* ¡Rosco completado! en el celular */
      if(c.pantalla==="rosco"&&c.festejo){const f=c.festejo;dcVoz(false);
        raiz.innerHTML=cab+`<div class="tl-cel-caja tl-rd-fest-cel"><div class="tl-rd-fest-emoji">${f.perfecto?"🏆":"🎉"}</div><h2>${f.dueno===yo?(f.perfecto?"¡Rosco perfecto!":"¡Completaste el rosco!"):"¡"+esc(f.n)+" completó el rosco!"}</h2><p>✓ ${f.ok} aciertos${f.mal?" · ✘ "+f.mal:""}</p><p>Mirá la tele 📺</p></div>`;return;}
      /* Error en el Rosco de a dos: el que erró decide si apela; los demás esperan. */
      if(c.pantalla==="rosco"&&c.rev){const r=c.rev;dcVoz(false);
        if((r.dueno===yo||soyMando&&!(c.pids||[]).includes(yo))&&r.conf){raiz.innerHTML=cab+`<div class="tl-cel-caja tl-rev-cel"><h2>⚖️ ¿Es lo que dijiste?</h2><p>La respuesta era «<b>${esc(r.pal)}</b>».</p><p>Si es lo que dijiste, vale. Si no, cuenta como error.</p>
          <button type="button" class="tl-boton tl-oro" data-rev="si">✅ Sí, eso dije</button>
          <button type="button" class="tl-boton" data-rev="seguir">❌ No, me equivoqué</button></div>`;
          raiz.querySelectorAll("[data-rev]").forEach(b=>b.onclick=()=>{raiz.querySelectorAll("[data-rev]").forEach(x=>x.disabled=true);accion("rs_rev",{modo:b.dataset.rev});});return;}
        if(r.dueno===yo||soyMando&&!(c.pids||[]).includes(yo)){raiz.innerHTML=cab+`<div class="tl-cel-caja tl-rev-cel"><h2>❌ ¡Uy, no era!</h2><p>En la <b>${esc(r.l)}</b> el micrófono escuchó «${esc(r.d)}».</p><p>¿Qué pasó?</p>
          <button type="button" class="tl-boton tl-oro" data-rev="ruido">🔊 Fue ruido: volver a preguntar</button>
          <button type="button" class="tl-boton tl-oro" data-rev="apelar">⚖️ Lo dije bien: apelar</button>
          <button type="button" class="tl-boton" data-rev="seguir">❌ Me equivoqué: seguir${r.sig&&r.sig!==r.n?" (le toca a "+esc(r.sig)+")":""}</button>${r.solo?"":'<p class="tl-rev-nota">Los demás votan si fue ruido o si vale.</p>'}</div>`;
          raiz.querySelectorAll("[data-rev]").forEach(b=>b.onclick=()=>{raiz.querySelectorAll("[data-rev]").forEach(x=>x.disabled=true);accion("rs_rev",{modo:b.dataset.rev});});return;}
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>⏸️ Un momento</h2><p><b>${esc(r.n)}</b> erró en la <b>${esc(r.l)}</b> (el micrófono escuchó «${esc(r.d)}») y está decidiendo qué hacer…</p></div>`;return;}
      if(c.pantalla==="rosco"&&c.pausa&&((c.pids||[]).includes(yo)||soyMando)){dcVoz(false);
        const a=(c.apelables||[]).find(x=>x.pid===yo);
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>⏸️ Rosco en pausa</h2><p>El reloj y el micrófono están frenados.</p>
          ${a?`<button type="button" class="tl-ap-vivo" id="tlApVivo" data-k="${a.k}" data-i="${a.i}">⚖️ Apelar la <b>${esc(a.l)}</b>: dijiste «${esc(a.d)}» · ¿te entendió mal?</button>`:""}
          <button type="button" class="tl-boton tl-oro" id="tlSeguirP">▶ Seguir</button></div>`;
        raiz.querySelector("#tlSeguirP").onclick=()=>accion("rs_reanudar");
        const b=raiz.querySelector("#tlApVivo");if(b)b.onclick=()=>{if(confirm("¿Apelar? Los demás votan si vale."))accion("rs_apelar",{k:Number(b.dataset.k),i:Number(b.dataset.i)});};return;}
      /* Ronda final del 100 Rioplatenses (29/11/2026): el del control arranca y pasa; responden todos. */
      if(c.pantalla==="cien_final"){
        if(c.fase!=="final-vos"){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🔥 Ronda final</h2><p>${c.fase==="final-giro"?"🤖 Giro está contestando… mirá la tele 📺":c.fase==="final-espera"?"🤖 Giro sumó <b>"+c.giroTotal+"</b>. Les faltan <b>"+Math.max(0,c.meta-c.giroTotal)+"</b> para llegar a "+c.meta+". Tienen 25 s para 5 preguntas.":c.resultado?esc(c.resultado):"👀 Mirá la tele: se dan vuelta las respuestas"}</p>
          ${c.fase==="final-espera"&&soyMando?'<button type="button" class="tl-boton tl-oro" id="tlCfEmpezar">¡Empezar! ⏱</button>':c.fase==="final-espera"?"<p>El del control arranca el reloj.</p>":""}</div>`;
          raiz.querySelector("#tlCfEmpezar")?.addEventListener("click",()=>accion("cf_empezar"));return;}
        const escrito=document.activeElement&&document.activeElement.id==="tlTexto"?document.activeElement.value:"";
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><div class="tl-sp-cel-cab"><b>🔥 ${c.actual+1}/${c.total}</b><span>⏱ ${c.seg} s</span></div><p class="tl-cel-preg">${esc(c.pregunta)}</p>
          ${c.repe?'<p class="tl-sp-aviso">❌ ¡Repetida! Giro ya dijo eso: digan otra</p>':""}
          <input id="tlTexto" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Lo que dice el grupo">
          <button type="button" class="tl-boton tl-oro" id="tlEnviar">Enviar</button>${soyMando?'<button type="button" class="tl-boton" id="tlCfPaso">Paso ⏭</button>':""}</div>`;
        const t=raiz.querySelector("#tlTexto");t.value=escrito;t.focus();
        const enviar=()=>{const v=t.value.trim();if(!v)return;accion("responder",{txt:v});t.value="";t.focus();};
        raiz.querySelector("#tlEnviar").onclick=enviar;t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();enviar();}};
        raiz.querySelector("#tlCfPaso")?.addEventListener("click",()=>accion("cf_paso"));return;}
      if(!soyMando&&!(c.pantalla==="cien"&&c.turno)&&!(c.pantalla==="rosco"&&c.dos)&&!(c.pantalla==="fin"&&c.rosco&&c.rosco.dos)){
        const mando=(m.jug.find(j=>j.pid===m.mando)||{}).n||"otro";
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>Mirá la tele 📺</h2><p>El control lo tiene <b>${esc(mando)}</b>. Ayudalo con las respuestas 😉</p><button type="button" class="tl-boton" id="tlTomar">Tomar el control</button></div>`;
        raiz.querySelector("#tlTomar").onclick=()=>mandar({t:"tomar"});return;}
      if(c.pantalla==="menu"){
        /* Tarjetas con el dibujo de cada juego (las mismas de la tele), en dos columnas. */
        raiz.innerHTML=cab+`<div class="tl-cel-menu"><h2>¿A qué juegan?</h2><p>Tocá un juego y se abre en la tele 📺</p>
          <div class="tl-cel-jug">${m.jug.map(j=>`<span class="${j.pid===m.mando?"tl-mando":""}">${j.pid===m.mando?"🎮 ":""}${esc(j.n)}</span>`).join("")}</div>
          <div class="tl-cel-tarjetas">${(c.juegos||[]).map(j=>`<button type="button" class="tl-cel-tarjeta${j.ok?"":" tl-pronto"}" data-j="${esc(j.id)}" ${j.ok?"":"disabled"}><img src="${esc(j.icono||"")}" alt="" onerror="this.style.visibility='hidden'"><b>${esc(j.nombre)}</b><small>${esc(j.ok?(j.desc||""):"Pronto")}</small></button>`).join("")}</div></div>`;
        raiz.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>accion("elegir",{juego:b.dataset.j}));return;}
      const menu=`<button type="button" class="tl-boton tl-chico" id="tlMenu">⟵ Menú de juegos</button>`;
      if(c.pantalla==="intro"){
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🎬 Giro presenta ${esc(c.nombre)}</h2><p>Mirá la tele 📺 · podés esperar o pasar al juego.</p><button type="button" class="tl-boton tl-oro" id="tlSeguir">⏭ Siguiente</button>${menu}</div>`;
        raiz.querySelector("#tlSeguir").onclick=()=>accion("intro_seguir");raiz.querySelector("#tlMenu").onclick=()=>accion("menu");return;}
      if(c.pantalla==="rosco_show"){
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🎬 ${c.fase==="cierre"?"Giro cierra el programa":"Giro presenta el Rosco"}</h2><p>Mirá la tele 📺 · podés esperar o pasar a lo siguiente.</p><button type="button" class="tl-boton tl-oro" id="tlSeguir">⏭ Siguiente</button>${menu}</div>`;
        raiz.querySelector("#tlSeguir").onclick=()=>accion("rs_seguir");raiz.querySelector("#tlMenu").onclick=()=>{if(confirm("¿Volver al menú?"))accion("menu");};return;}
      if(c.pantalla==="fin"){
        /* Rosco: ◀ ▶ para ver en la tele las palabras de cada uno y «Apelar» los errores que el micrófono entendió mal. */
        const R=c.rosco;let extra="";
        if(R){const yoK=R.jug.findIndex(j=>j.pid===yo),puede=k=>k===yoK||soyMando;
          const lista=R.jug.map((j,k)=>puede(k)&&j.err.length?`<div class="tl-ap"><p class="tl-ap-t">⚖️ ${R.jug.length>1?"Errores de "+esc(j.n):"Tus errores"}: si el micrófono entendió mal, apelá (votan los demás)</p>${j.err.map(e=>`<button type="button" class="tl-ap-b" data-ap="${k}-${e.i}"><b>${esc(e.l)}</b> ${esc(e.p)} <small>dijo «${esc(e.d)}»</small><em>Apelar</em></button>`).join("")}</div>`:"").join("");
          extra=(R.dos?`<div class="tl-rd-nav"><button type="button" class="tl-boton tl-chico" data-ver="${R.ver-1}">◀</button><span>En la tele: <b>${esc((R.jug[R.ver]||{}).n||"")}</b></span><button type="button" class="tl-boton tl-chico" data-ver="${R.ver+1}">▶</button></div>`:"")+lista;}
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>¡Terminó! 🎉</h2><p>${esc(c.resumen||"")}</p>${extra}${soyMando?'<button type="button" class="tl-boton tl-oro" id="tlOtra">Jugar otra vez</button>'+menu:`<p>${esc((m.jug.find(j=>j.pid===m.mando)||{}).n||"El que tiene el control")} elige si juegan otra vez.</p>`}</div>`;
        raiz.querySelectorAll("[data-ver]").forEach(b=>b.onclick=()=>accion("rs_ver",{k:Number(b.dataset.ver)}));
        raiz.querySelectorAll("[data-ap]").forEach(b=>b.onclick=()=>{const[k,i]=b.dataset.ap.split("-").map(Number);if(confirm("¿Apelar «"+b.querySelector("b").textContent+"»? Los demás votan si vale."))accion("rs_apelar",{k,i});});
        raiz.querySelector("#tlOtra")?.addEventListener("click",()=>accion("otra"));raiz.querySelector("#tlMenu")?.addEventListener("click",()=>accion("menu"));return;}
      if(c.pantalla==="tutti_modo"){
        if(!soyMando){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🍉 Tutti Frutti</h2><p>${esc((m.jug.find(j=>j.pid===m.mando)||{}).n||"El que tiene el control")} está eligiendo cómo juegan.</p></div>`;return;}
        let nivel="normal",cuantos=2;
        const pinta=()=>{raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🍉 Tutti Frutti</h2><p>¿Cómo juegan?</p>
          ${(c.humanos||0)>=2?'<button type="button" class="tl-boton" id="tlTfNos">👥 Entre nosotros</button>':""}
          <p style="font-weight:800;margin:6px 0 2px">🤖 Contra la máquina</p>
          <div class="tl-dc-opciones">${[["facil","🙂 Fácil"],["normal","😎 Normal"],["dificil","⚡ Difícil"]].map(([k,t])=>`<button type="button" data-tfn="${k}" class="${k===nivel?"tl-pz-activo":""}">${t}</button>`).join("")}</div>
          <div class="tl-dc-opciones">${[1,2,3].map(n=>`<button type="button" data-tfc="${n}" class="${n===cuantos?"tl-pz-activo":""}">${n} rival${n>1?"es":""}</button>`).join("")}</div>
          <button type="button" class="tl-boton tl-oro" id="tlTfCompu">▶ Jugar contra la máquina</button>${menu}</div>`;
          raiz.querySelector("#tlTfNos")?.addEventListener("click",()=>accion("tutti_modo",{n:0}));
          raiz.querySelectorAll("[data-tfn]").forEach(b=>b.onclick=()=>{nivel=b.dataset.tfn;pinta();});
          raiz.querySelectorAll("[data-tfc]").forEach(b=>b.onclick=()=>{cuantos=+b.dataset.tfc;pinta();});
          raiz.querySelector("#tlTfCompu").onclick=()=>accion("tutti_modo",{n:cuantos,nivel});
          raiz.querySelector("#tlMenu").onclick=()=>accion("menu");};
        pinta();return;}
      if(c.pantalla==="rosco_modo"){
        if(!soyMando){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🔤 El Rosco</h2><p>${esc((m.jug.find(j=>j.pid===m.mando)||{}).n||"El que tiene el control")} está eligiendo si juega solo o con quiénes.</p></div>`;return;}
        const otros=(c.jug||[]).filter(j=>j.pid!==yo);
        /* De a 2 a 6: se marcan los que juegan (hasta 5 más) y "▶ Jugar". */
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>🔤 El Rosco</h2><p>¿Cómo lo juegan?</p>
          <button type="button" class="tl-boton tl-oro" id="tlRsSolo">👤 Solo yo</button><p>Por turnos, cada uno con su rosco. Marcá con quiénes (hasta 5):</p>
          <div class="tl-dc-opciones">${otros.map(j=>`<button type="button" data-rival="${esc(j.pid)}">⚔️ ${esc(j.n)}</button>`).join("")}</div>
          <button type="button" class="tl-boton tl-oro" id="tlRsVarios" disabled>▶ Elegí con quiénes</button>${menu}</div>`;
        raiz.querySelector("#tlRsSolo").onclick=()=>accion("rosco_modo",{modo:"solo"});
        const elegidos=new Set(),bJ=raiz.querySelector("#tlRsVarios");
        const pintaJ=()=>{const n=elegidos.size+1;bJ.disabled=!elegidos.size;bJ.textContent=elegidos.size?"▶ Jugar de a "+["","","dos","tres","cuatro","cinco","seis"][n]:"▶ Elegí con quiénes";};
        raiz.querySelectorAll("[data-rival]").forEach(b=>b.onclick=()=>{const r=b.dataset.rival;if(elegidos.has(r))elegidos.delete(r);else if(elegidos.size<5)elegidos.add(r);b.classList.toggle("tl-pz-activo",elegidos.has(r));pintaJ();});
        bJ.onclick=()=>{if(elegidos.size)accion("rosco_modo",{modo:"dos",rivales:[...elegidos]});};
        raiz.querySelector("#tlMenu").onclick=()=>accion("menu");return;}
      /* ⚖️ Apelar el último error (pausa el Rosco y votan los demás). */
      const botonApelar=c=>{const a=(c.apelables||[]).find(x=>x.pid===yo);return a?`<button type="button" class="tl-ap-vivo" id="tlApVivo" data-k="${a.k}" data-i="${a.i}">⚖️ Apelar la <b>${esc(a.l)}</b>: dijiste «${esc(a.d)}» · ¿te entendió mal?</button>`:"";};
      const enlazarApelar=c=>{const b=raiz.querySelector("#tlApVivo");if(b)b.onclick=()=>{if(confirm("¿Apelar? El Rosco se pausa y los demás votan si vale."))accion("rs_apelar",{k:Number(b.dataset.k),i:Number(b.dataset.i)});};};
      const marcadorCel=c=>c.dos&&Array.isArray(c.marcador)?`<div class="tl-rd-cel">${c.marcador.map((x,i)=>`<div class="${x.juega?"tl-rd-cel-juega":""}${x.fin?" tl-rd-cel-fin":""}"><span>${x.empata?"=":""}${x.pos||i+1}º</span><b>${x.juega?"🎙 ":""}${esc(x.n)}</b><em>${x.fin?"🏁 ":""}✓ ${x.ok} · ✘ ${x.mal}</em></div>`).join("")}</div>`:"";
      if(c.pantalla==="rosco"&&c.dos&&c.activo!==yo){
        const termine=(c.terminados||[]).includes(yo);
        raiz.innerHTML=cab+(termine?`<div class="tl-cel-caja tl-rd-termine">${marcadorCel(c)}${botonApelar(c)}<h2>🏁 ¡Rosco terminado!</h2><p>Tu rosco ya terminó. Esperá a que <b>${esc(c.nombreActivo||"")}</b> termine el suyo para ver quién gana.</p><button type="button" class="tl-boton tl-chico" id="tlPausa">⏸️ Pausa</button>${soyMando?menu:""}</div>`
          :`<div class="tl-cel-caja">${marcadorCel(c)}${botonApelar(c)}<h2>🔤 Le toca a ${esc(c.nombreActivo||"")}</h2><p>Mirá la tele 📺 · cuando erre o pase, te toca a vos.</p><button type="button" class="tl-boton tl-chico" id="tlPausa">⏸️ Pausa</button>${soyMando?menu:""}</div>`);enlazarApelar(c);raiz.querySelector("#tlPausa").onclick=()=>accion("rs_pausa");
        raiz.querySelector("#tlMenu")?.addEventListener("click",()=>{if(confirm("¿Volver al menú? Se termina este juego."))accion("menu");});return;}
      if(c.pantalla==="cien"&&c.turno&&c.turno!==yo){raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>⏳ Esperá tu respuesta</h2><p>Ahora responde <b>${esc(c.nombreTurno||"el otro jugador")}</b>.</p><p>Después de su respuesta te toca a vos.</p>${soyMando?menu:""}</div>`;
        raiz.querySelector("#tlMenu")?.addEventListener("click",()=>accion("menu"));return;}
      /* 20/12/2026 (Gonzalo: «poner un teclado a la derecha, no quiero problemas de escritura»): 100 Rioplatenses con
         teclado en pantalla (como Palabra Secreta), sin el teclado del celular. */
      if(c.pantalla==="cien"){
        if((c.pregunta||"")!==cienPreg){cienPreg=c.pregunta||"";cienBuf="";}
        const no=c.puede===false;
        /* 24/12/2026 (Gonzalo: «donde dice Tocá las letras quiero poder escribir con el teclado normal»): el recuadro es un campo de texto:
           tocándolo sale el teclado del celular, y las letras de abajo siguen andando. Para que el teclado no se cierre, la pantalla
           solo se vuelve a armar si cambia la pregunta o si se puede/no se puede responder. */
        const claveCn="cien-"+JSON.stringify([c.pregunta||"",no,soyMando,c.turno||""]);
        if(cienClave===claveCn&&raiz.querySelector("#tlCnTxt"))return;cienClave=claveCn;
        const tec=["QWERTYUIOP","ASDFGHJKLÑ","ZXCVBNM"].map(r=>`<div class="tl-psk-row">${[...r].map(l=>`<button type="button" data-k="${l}" ${no?"disabled":""}>${l}</button>`).join("")}</div>`).join("");
        raiz.innerHTML=cab+`<div class="tl-cel-caja tl-cnk"><p class="tl-cnk-preg">${esc(c.pregunta||"")}</p><input class="tl-cnk-txt" id="tlCnTxt" type="text" maxlength="40" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" enterkeyhint="send" placeholder="${(window.GYA_RU||window.GyaRuMenuActive?.())?"Нажми, чтобы писать, или жми буквы":window.GYA_IDIOMA==="en"?"Tap here to type or use the letters":"Tocá acá para escribir o usá las letras"}" ${no?"disabled":""}>
          <div class="tl-psk-tec">${tec}<div class="tl-psk-row"><button type="button" class="tl-cnk-esp" data-k=" " ${no?"disabled":""}>espacio</button><button type="button" class="tl-cnk-bor" id="tlCnBorrar">⌫</button></div></div>
          <div class="tl-psk-acc"><button type="button" class="tl-boton tl-chico" id="tlCnMic" ${no?"disabled":""}>🎙️ Decila</button><button type="button" class="tl-boton tl-psk-env" id="tlEnviar" ${no?"disabled":""}>Enviar</button></div>${soyMando?menu:""}</div>`;
        const pinta=()=>{const t=raiz.querySelector("#tlCnTxt");if(t&&t.value!==cienBuf)t.value=cienBuf;};pinta();
        {const inp=raiz.querySelector("#tlCnTxt");inp.oninput=()=>{const v=mayus(inp.value).replace(/[^A-ZÑ ]/g,"").replace(/ {2,}/g," ").slice(0,40);cienBuf=v;if(inp.value!==v)inp.value=v;};
          inp.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();enviar(cienBuf);}};}
        const enviar=v=>{v=String(v||"").trim();if(!v)return;accion("responder",{txt:v});cienBuf="";pinta();};
        raiz.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{if(cienBuf.length<40&&!(b.dataset.k===" "&&(!cienBuf||cienBuf.endsWith(" ")))){cienBuf+=b.dataset.k;pinta();}});
        raiz.querySelector("#tlCnBorrar").onclick=()=>{cienBuf=cienBuf.slice(0,-1);pinta();};
        raiz.querySelector("#tlEnviar").onclick=()=>enviar(cienBuf);
        /* 24/12/2026 (Gonzalo: «apreté Decila y me dio error; digo CUADERNO y que se mande nomás»): primero se calla la voz que lee
           (si el celular estaba leyendo la pregunta, el micrófono fallaba), y lo que se dice se manda solo, sin tocar Enviar. */
        raiz.querySelector("#tlCnMic").onclick=e=>{const b=e.currentTarget;b.textContent="🎙️ Escuchando…";b.disabled=true;
          let hablaba=false;try{hablaba=speechSynthesis.speaking;speechSynthesis.cancel();}catch(_){}try{vozTexto=null;}catch(_){}
          setTimeout(()=>escucharUnaVez(alts=>{const bb=raiz.querySelector("#tlCnMic");if(bb){bb.textContent="🎙️ Decila";bb.disabled=false;}
            const w=String(alts[0]||"").trim();
            if(!w){const tx=raiz.querySelector("#tlCnTxt");if(tx){tx.value="";cienBuf="";tx.placeholder=(window.GYA_RU||window.GyaRuMenuActive?.())?"Не расслышал · нажми 🎙️ и скажи снова":window.GYA_IDIOMA==="en"?"Didn't hear you · tap 🎙️ and say it again":"No te escuché · tocá 🎙️ y decila de nuevo";}return;}
            enviar(mayus(w).slice(0,40));}),hablaba?450:0);};
        raiz.querySelector("#tlMenu")?.addEventListener("click",()=>{if(confirm("¿Volver al menú? Se termina este juego."))accion("menu");});return;}
      if(c.pantalla==="rosco"||c.pantalla==="cien"){
        const rosco=c.pantalla==="rosco";
        /* 20/12/2026 (Gonzalo): en la tele el Rosco se juega solo hablando (sin escribir), si el celular reconoce la voz. */
        const soloVoz=rosco&&!!(window.SpeechRecognition||window.webkitSpeechRecognition);
        raiz.innerHTML=cab+`<div class="tl-cel-caja">${rosco?`${marcadorCel(c)}${botonApelar(c)}<div class="tl-cel-letra">${esc(c.letra)}</div><p>${esc(c.regla||"")}</p>
          ${dcPermiso?`<div class="tl-dc-mic${c.escucha===yo?" tl-dc-on":""}" id="tlDcMic">${c.puede===false?"🔇 Giro está hablando · esperá":dcOyendo?"🎙 Te escucho · decí la palabra o «Pasar»":"🎙 Activando micrófono…"}</div><p class="tl-dc-oi" id="tlDcOi"></p>`:`<button type="button" class="tl-boton tl-oro" id="tlDcPermiso">🎙 Responder hablando</button>`}`:`<p class="tl-cel-preg">${esc(c.pregunta||"")}</p>`}
          <input id="tlTexto" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${rosco?"Tu respuesta":"Lo que dice el grupo"}" ${c.puede===false?"disabled":""} ${soloVoz?'hidden style="display:none"':""}>
          <button type="button" class="tl-boton tl-oro" id="tlEnviar" ${c.puede===false?"disabled":""} ${soloVoz?'hidden style="display:none"':""}>Enviar</button>
          ${rosco?`<button type="button" class="tl-boton" id="tlPasar" ${c.puede===false?"disabled":""}>⏭ Pasar</button><button type="button" class="tl-boton tl-chico" id="tlPausa">⏸️ Pausa</button>`:""}${rosco||soyMando?menu:""}</div>`;
        const t=raiz.querySelector("#tlTexto");if(escribiendo)t.value=escribiendo;
        const enviar=()=>{const v=t.value.trim();if(!v)return;accion("responder",{txt:v});t.value="";t.focus();};
        raiz.querySelector("#tlEnviar").onclick=enviar;t.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();enviar();}};
        if(rosco){enlazarApelar(c);raiz.querySelector("#tlPausa").onclick=()=>accion("rs_pausa");raiz.querySelector("#tlPasar").onclick=()=>{accion("pasar");t.value="";};raiz.querySelector("#tlDcPermiso")?.addEventListener("click",pedirPermisoDc);}
        raiz.querySelector("#tlMenu")?.addEventListener("click",()=>{if(confirm("¿Volver al menú? Se termina este juego."))accion("menu");});
        if(c.puede!==false&&!(rosco&&dcPermiso)&&!soloVoz)t.focus();return;}
      if(c.pantalla==="ahorcado"){
        const us=new Set(c.usadas||[]);
        raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>${c.puede?"Elegí una letra":"Mirá la tele…"}</h2><div class="tl-cel-teclado">${[...(c.letras||"")].map(l=>`<button type="button" data-l="${l}" ${us.has(l)||!c.puede?"disabled":""}>${l}</button>`).join("")}</div>${menu}</div>`;
        raiz.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{b.disabled=true;accion("letra",{l:b.dataset.l});});
        raiz.querySelector("#tlMenu").onclick=()=>{if(confirm("¿Volver al menú? Se termina este juego."))accion("menu");};return;}
      raiz.innerHTML=cab+`<div class="tl-cel-caja"><h2>Mirá la tele 📺</h2></div>`;
    }
    /* Si la tele deja de contestar, avisar. */
    setInterval(()=>{const el=raiz.querySelector("#tlTfReloj");if(el){const ms=Math.max(0,tfSegundos-(Date.now()-tfInicioReloj));el.textContent=Math.ceil(ms/1000)+" s";el.classList.toggle("tl-urgente",ms<=10000);}},250);
    window.gyaTeleSalir=()=>salirSala(true);
    setInterval(()=>{if(conectado&&ultimo&&Date.now()-visto>20000)teleCaida("noresponde");},4000);
    /* 24/12/2026 (Gonzalo): si el celular entra desde la tele (código QR) abre la sala directo, sin ningún toque, y Android no deja
       que la página hable: no se escuchaban las preguntas (Rosco, 100 Rioplatenses, Duelo, Trivia…). Entonces, si todavía no se tocó
       nada, primero un botón «🔊 Tocá para entrar a la sala»; con ese toque la voz queda habilitada para todos los juegos. */
    const entrarConToque=()=>{
      if(!(navigator.userActivation&&!navigator.userActivation.hasBeenActive)){entrar();return;}
      const ru=!!(window.GYA_RU||window.GyaRuMenuActive?.()),en=!ru&&window.GYA_IDIOMA==="en",L=(es,e,r)=>ru?r:en?e:es;
      raiz.innerHTML=`<div class="tl-cel-caja"><h2>📺 ${L("Sala de la tele","TV room","ТВ-комната")}</h2><p>${L("Código","Code","Код")} <b>${codCel}</b></p>
        <button type="button" class="tl-boton tl-oro" id="tlEntrarToque">🔊 ${L("Tocá para entrar a la sala","Tap to join the room","Нажми, чтобы войти")}</button>
        <p class="tl-ayuda">${L("Así el celular puede leer las preguntas en voz alta.","So your phone can read the questions out loud.","Так телефон сможет читать вопросы вслух.")}</p></div>`;
      raiz.querySelector("#tlEntrarToque").onclick=()=>{try{if(window.speechSynthesis){const u=new SpeechSynthesisUtterance(" ");u.volume=0;speechSynthesis.speak(u);}}catch(e){}entrar();};
    };
    if(nombreDirecto){nombre=limpio(nombreDirecto,14);try{localStorage.setItem("gya_tele_nombre",nombre);}catch(e){}entrarConToque();}
    else if(nombre&&P.get("n"))entrarConToque();else pedirNombre();
  }

  /* Versión a la vista (03/12/2026, Gonzalo: «algo que sepa cuando actualizo la versión»): cartelito «v###» abajo a
     la izquierda en la tele y el celular. Cada 45 s se mira si se publicó una más nueva: la tele en el menú se
     actualiza sola; en juego (y en el celular) el cartelito pasa a «🔄 Versión nueva: tocá para actualizar». */
  const TELE_V=+(((document.querySelector('script[src*="tele.js?v="]')||{}).getAttribute?.("src")||"").match(/v=[a-z]*(\d+)/)||[])[1]||0;
  function versionTele(){
    if(!TELE_V||!(esTele||esCel)||versionTele.hecho)return;versionTele.hecho=true;
    const b=document.createElement("button");b.type="button";b.className="tl-version";b.textContent="v"+TELE_V;
    b.style.cssText="position:fixed;left:8px;bottom:8px;z-index:2147483600;font:700 12px system-ui,sans-serif;color:#d7c8e5;background:#1a0f2ccc;border:1px solid #5b3f86;border-radius:10px;padding:3px 8px;opacity:.8";
    /* 05/12/2026 (Gonzalo: «un botón de actualizar, tipo F5, hasta que cambie»): al tocarlo busca la última versión;
       si hay una nueva borra la copia guardada y recarga todo (también la página del celular-tele); si no, avisa que ya está. */
    b.onclick=async()=>{const txt=b.textContent;b.textContent="🔄 Buscando…";
      let n=0;try{const t=await fetch("index.html?ver="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.text():"");const m=t.match(/tele\.js\?v=[a-z]*(\d+)/);n=m?+m[1]:0;}catch(e){}
      /* Siempre recarga limpio (tipo F5 fuerte): aunque el número sea el mismo, puede haber partes guardadas viejas
         (por ejemplo la página del celular-tele). */
      b.textContent=n&&n>TELE_V?"🔄 Actualizando a v"+n+"…":"🔄 Recargando v"+(n||TELE_V)+"…";
      try{const ks=await caches.keys();await Promise.all(ks.filter(k=>/^gya-cache/.test(k)).map(k=>caches.delete(k)));}catch(e){}
      try{const r=await navigator.serviceWorker?.getRegistration();await r?.update();}catch(e){}
      try{window.top.location.reload();}catch(e){location.reload();}};
    document.body.appendChild(b);
    /* Solo lo ve Gonzalo (en la tele: si Gonzalo está en la sala). La tele igual se actualiza sola en el menú para todos. */
    const ver=()=>{let si=false;try{si=!!(versionTele.mostrar&&versionTele.mostrar());}catch(e){}b.style.display=si?"":"none";};ver();setInterval(ver,2000);
    const mirar=async()=>{try{const t=await fetch("index.html?ver="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.text():"");const m=t.match(/tele\.js\?v=[a-z]*(\d+)/);const n=m?+m[1]:0;
      if(n>TELE_V){if(esTele&&document.querySelector(".tl-menu")){location.reload();return;}
        b.dataset.nueva="1";b.textContent="🔄 Versión nueva (v"+n+"): tocá para actualizar";b.style.cssText+=";font-size:16px;color:#1a0f2c;background:#f5b301;border-color:#f5b301;opacity:1;padding:8px 14px";}}catch(e){}};
    setTimeout(mirar,8000);setInterval(mirar,45000);
  }
  function buscarRivalTR(){const c=document.createElement("div");
    c.style.cssText="position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(10,8,30,.9);font-family:system-ui,sans-serif;color:#fff;text-align:center";
    c.innerHTML='<div style="background:#24184a;border:1px solid rgba(255,255,255,.15);border-radius:20px;padding:26px 30px;max-width:300px"><div style="font-size:1.3rem;font-weight:800">🌐 Jugar online</div><div style="opacity:.8;margin:4px 0 16px">Truco Uruguayo · 1 vs 1</div><div class="brs" style="width:46px;height:46px;margin:0 auto 14px;border:5px solid rgba(255,255,255,.2);border-top-color:#ffc928;border-radius:50%;animation:brg 1s linear infinite"></div><div class="brt">Buscando rival…</div></div><style>@keyframes brg{to{transform:rotate(360deg)}}</style>';
    document.body.appendChild(c);
    setTimeout(()=>{c.querySelector(".brs").style.display="none";c.querySelector(".brt").innerHTML="✅ ¡Rival encontrado!<br><b style=\"font-size:1.2rem\"></b>";c.querySelector(".brt b").textContent=RIVAL_TR;setTimeout(()=>c.remove(),1300);},1800+Math.random()*1600);}
  if(P.get("trucoSolo")==="1"){const iniciar=()=>{const mesa=document.getElementById("trucoMesa"),panel=document.getElementById("trucoPanel");if(!mesa||!panel)return;const T={jug:[{pid:yo,n:"Vos"}],mando:yo};let g,control;const actualizar=()=>{if(!g||!control)return;const estado=g.cel();document.body.dataset.trFase=estado.fase;g.pintar(mesa);mesa.innerHTML=mesa.innerHTML.replace(/(-?\d+(?:\.\d+)?)vw\b/g,"$1cqw");control.pintar(estado,"",true,()=>{});};control=crearTrucoCel(panel,(a,extra={})=>{if(a==="menu"){g.fin();if(typeof window.trucoVolver==="function")window.trucoVolver();else location.href="index.html?volverExtensiones=1";return;}g.accion({a,pid:yo,...extra});},yo);g=juegoTrucoTV(T,actualizar);actualizar();if(RIVAL_TR)buscarRivalTR();};if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",iniciar);else iniciar();return;}
  const arrancar=()=>{if(esTele)iniciarTele();else iniciarCel();versionTele();};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",arrancar);else arrancar();
})();
