/* Presentación de Giro para El Rosco — disponible para todos los jugadores.
   Overlay aislado: no altera el motor del Rosco ni las salas. Sin música. */
(function(){
  "use strict";
  const BASE="presentacion-y-locucion-extensiones/Giro/";
  const ESCENA=BASE+"estudios/Giro_estudio_rosco_16x9.webp";
  // Un único fotograma oficial: Giro y su atril ya forman parte de la misma
  // imagen. Nunca mezclar otras poses, tamaños o atriles en la apertura.
  const PLANO_ESTABLE=BASE+"escenas/Giro_presentacion_plano_general_16x9.webp";
  const IMAGENES={
    neutral:BASE+"opcionales/espera/Giro_espera_neutral.webp",
    respira:BASE+"opcionales/espera/Giro_espera_respirando.webp",
    escucha:BASE+"opcionales/espera/Giro_espera_escuchando.webp",
    saludo:BASE+"opcionales/transiciones/Giro_transicion_saludando.webp",
    señala:BASE+"opcionales/transiciones/Giro_transicion_senalando.webp",
    presenta:BASE+"opcionales/gestos/Giro_gesto_presenta_extension.webp",
    festeja:BASE+"Giro_festejando.webp",
    revancha:BASE+"Giro_confundido.webp"
  };
  let capa=null, intervalo=null, frase=null, activa=false, salirDeCapa=null, anteriorFoco=null;
  let reiniciarCine=null, salidaTimer=null;
  const habilitado=()=>window.GIRO_ROSCO_PILOTO!==false;
  /* Frases grabadas con voz de hombre (ElevenLabs): suenan igual en cualquier
     celular. Las que todavía no están grabadas usan la voz del celular. */
  let grabacion=null;
  function cancelarVoz(){
    if(grabacion){try{grabacion.pause();}catch(e){}grabacion=null;}
    if(frase&&"speechSynthesis" in window){
      try{window.speechSynthesis.cancel();}catch(e){}
    }
    frase=null;
  }
  /* Apertura del programa (antes de que aparezca Giro): negro, se prenden las
     luces del estudio, entra el logo con destellos y la música del show
     (voz/giro-apertura-musica.mp3, hecha por Gonzalo en Gemini). Se puede saltar. */
  let apertura=null;
  function cortarApertura(){
    if(!apertura)return;const a=apertura;apertura=null;
    clearTimeout(a.timer);try{a.musica.pause();}catch(e){}a.capa.remove();
    document.removeEventListener("keydown",a.tecla);
  }
  function mostrarApertura(siguiente){
    cortarApertura();
    /* 20/12/2026 (Gonzalo: «carga todo antes que el juego»): en la tele el video de apertura (11 s) sale solo la primera
       vez que se abre la tele; en los juegos siguientes Giro presenta directo. */
    if(document.documentElement.classList.contains("tele-modo")){if(window.__gyaAperturaTele){siguiente();return;}window.__gyaAperturaTele=true;}
    const capa=document.createElement("div");capa.className="grp-apertura";
    capa.setAttribute("role","dialog");capa.setAttribute("aria-modal","true");capa.setAttribute("aria-label","Girá y Adiviná, el programa");
    const cuadro=document.createElement("div");cuadro.className="grp-ap-cuadro";
    const img=(c,src)=>{const i=document.createElement("img");i.className=c;i.src=src;i.alt="";i.setAttribute("aria-hidden","true");i.draggable=false;return i;};
    /* En la tele (Juegos en la tele) la apertura es un video de 11 s (30/10/2026): estudio que se prende con el logo,
       cortes rápidos de los juegos (ruleta, Rosco, Ahorcado, 100 Rioplatenses, Mímica, ¿Quién soy?) y el logo con golpe,
       papelitos y aplausos. Lleva su propia música. En el celular sigue la apertura de imágenes. */
    const enTele=document.documentElement.classList.contains("tele-modo");
    let video=null;
    if(enTele){video=document.createElement("video");video.className="grp-ap-video";
      video.src=BASE+"video/giro-apertura-tele."+(video.canPlayType('video/mp4; codecs="avc1.64001F"')?"mp4":"webm")+"?v=5";
      video.playsInline=true;video.preload="auto";video.setAttribute("aria-hidden","true");cuadro.append(video);
      /* Si la tele no puede pasar el video, se sigue directo con Giro (sin quedar en negro). */
      video.addEventListener("error",()=>setTimeout(()=>{if(apertura&&apertura.capa===capa)terminar();},400));}
    else cuadro.append(img("grp-ap-estudio",BASE+"estudios/Giro_estudio_principal_16x9.webp"),img("grp-ap-luces",BASE+"efectos/Giro_efecto_haces_de_luz_transparente.webp"),
      img("grp-ap-destellos",BASE+"efectos/Giro_efecto_destellos_transparente.png"),img("grp-ap-logo","assets/logo.webp"));
    const saltar=document.createElement("button");saltar.type="button";saltar.className="grp-ap-saltar";saltar.textContent="Saltar ⏭";
    capa.append(cuadro,saltar);document.body.appendChild(capa);
    const musica=video||new Audio(BASE+"voz/giro-apertura-musica.mp3");
    /* Al terminar, Giro se arma ATRÁS de la apertura y recién después la apertura
       se desvanece: así nunca se ve la pantalla del Rosco en el medio. */
    const terminar=()=>{if(!apertura||apertura.capa!==capa)return;
      const a=apertura;apertura=null;clearTimeout(a.timer);document.removeEventListener("keydown",tecla);
      siguiente();
      capa.classList.add("grp-ap-fin");
      const v0=musica.volume;let paso=0;const baja=setInterval(()=>{paso++;try{musica.volume=Math.max(0,v0*(1-paso/8));}catch(e){}if(paso>=8){clearInterval(baja);try{musica.pause();}catch(e){}}},80);
      setTimeout(()=>capa.remove(),700);};
    const tecla=e=>{if(e.key==="Escape"||e.key==="Enter"){e.preventDefault();terminar();}};
    apertura={capa,musica,tecla,timer:setTimeout(terminar,video?11600:15400)};
    saltar.addEventListener("click",terminar);document.addEventListener("keydown",tecla);
    musica.addEventListener("ended",terminar);
    /* Si la tele no deja arrancar con sonido, el video sale igual sin sonido. */
    musica.play().catch(()=>{if(video){video.muted=true;video.play().catch(()=>{});}});
    saltar.focus({preventScroll:true});
  }
  /* Presentación de participantes, justo antes de arrancar la partida:
     - SOLO: estudio con un atril en el centro (Giro_estudio_rosco_un_atril_16x9.webp)
       y el jugador atrás.
     - DUELO (para cuando se conecte): estudio con dos atriles
       (Giro_estudio_rosco_atriles_16x9.webp), el jugador y su rival.
     Los círculos del rosco vienen vacíos en la imagen y el juego escribe las 24
     letras encima (centros medidos sobre el relleno azul de cada círculo). Los personajes van ATRÁS de los atriles: encima se repite la
     imagen del estudio recortada solo con el frente de cada atril. */
  const PERSONAJES={hombre:BASE+"participantes/participante_hombre.webp",mujer:BASE+"participantes/participante_mujer.webp"};
  const ESTUDIOS={
    solo:{img:BASE+"estudios/Giro_estudio_rosco_un_atril_16x9.webp",
      circulos:[[48.55,9.38],[51.99,10.53],[55.21,13.45],[58.02,18.11],[60.07,24.46],[61.59,31.94],[62.13,40.18],[61.71,48.50],[60.30,56.09],[58.20,62.50],[55.44,66.61],[52.15,69.50],[48.68,70.14],[45.10,69.71],[41.75,66.97],[38.84,63.70],[36.59,57.15],[35.13,49.19],[34.65,40.49],[35.24,32.04],[36.76,24.61],[38.88,18.06],[41.77,13.33],[45.04,10.38]]},
    duelo:{img:BASE+"estudios/Giro_estudio_rosco_atriles_16x9.webp",
      circulos:[[48.83,8.55],[52.34,9.59],[55.51,12.65],[58.30,16.93],[60.41,22.81],[61.91,29.60],[62.43,37.17],[61.95,44.55],[60.49,51.52],[58.40,57.49],[55.63,62.04],[52.24,65.07],[48.44,66.05],[44.58,65.07],[41.27,62.03],[38.44,57.56],[36.30,51.68],[34.84,44.71],[34.41,37.32],[35.00,29.66],[36.55,22.81],[38.77,16.89],[41.79,12.47],[45.18,9.41]]}
  };
  const LETRAS_ROSCO="ABCDEFGHIJKLMNOPQRSTUVYZ";
  let participantes=null;
  function cortarParticipantes(){
    if(!participantes)return;const p=participantes;participantes=null;
    clearTimeout(p.timer);p.capa.remove();document.removeEventListener("keydown",p.tecla);
    try{p.voz.pause();}catch(e){}apagarMusica(p.musica);
  }
  /* La música baja de a poco en vez de cortarse de golpe. */
  function apagarMusica(m){if(!m)return;const v0=m.volume;let k=0;const t=setInterval(()=>{k++;try{m.volume=Math.max(0,v0*(1-k/8));}catch(e){}if(k>=8){clearInterval(t);try{m.pause();}catch(e){}}},70);}
  function miNombre(){
    try{if(typeof perfil!=="undefined"&&perfil)return String(perfil.nombre||"Vos").trim().slice(0,14)||"Vos";}catch(e){}
    return "Vos";
  }
  /* Personaje de cada jugador en el show (hombre o mujer): lo elige la primera vez
     y queda guardado en gya_giro_personaje (se puede cambiar desde la presentación).
     El perfil no dice si es hombre o mujer, por eso se pregunta. */
  function miPersonaje(){try{const v=localStorage.getItem("gya_giro_personaje");return v==="mujer"||v==="hombre"?v:"";}catch(e){return "";}}
  let eleccion=null;
  function cortarEleccion(){if(!eleccion)return;const e=eleccion;eleccion=null;e.capa.remove();}
  function elegirPersonaje(despues){
    cortarEleccion();
    const capa=document.createElement("div");capa.className="grp-apertura grp-elegir";
    capa.setAttribute("role","dialog");capa.setAttribute("aria-modal","true");capa.setAttribute("aria-label","Elegí tu personaje");
    const caja=document.createElement("div");caja.className="grp-elegir-caja";
    const h=document.createElement("h2");h.textContent="¿Cómo querés aparecer en el show?";
    const p=document.createElement("p");p.textContent="Elegí tu personaje para el atril. Lo podés cambiar después.";
    const fila=document.createElement("div");fila.className="grp-elegir-fila";
    [["hombre","Hombre"],["mujer","Mujer"]].forEach(([id,txt])=>{
      const b=document.createElement("button");b.type="button";b.className="grp-elegir-op";
      const im=document.createElement("img");im.src=PERSONAJES[id];im.alt="";
      const s=document.createElement("span");s.textContent=txt;b.append(im,s);
      b.addEventListener("click",()=>{try{localStorage.setItem("gya_giro_personaje",id);}catch(e){}
        despues();cortarEleccion();});
      fila.appendChild(b);});
    caja.append(h,p,fila);capa.appendChild(caja);document.body.appendChild(capa);
    eleccion={capa};fila.querySelector("button").focus({preventScroll:true});
  }
  function mostrarParticipantes(modo,rival,siguiente,opc){
    cortarParticipantes();
    /* opc (Juegos en la tele): nombre y personaje del jugador del celular. */
    const nombre=String(opc&&opc.nombre||"").trim().slice(0,14)||miNombre(),est=ESTUDIOS[modo]||ESTUDIOS.solo,yo=(opc&&(opc.personaje==="mujer"||opc.personaje==="hombre")?opc.personaje:"")||miPersonaje()||"hombre",otro=yo==="mujer"?"hombre":"mujer";
    rival=String(rival||"").trim().slice(0,14);
    const capa=document.createElement("div");capa.className="grp-apertura grp-part grp-part-"+(modo==="duelo"?"duelo":"solo");
    capa.setAttribute("role","dialog");capa.setAttribute("aria-modal","true");capa.setAttribute("aria-label","Presentación de los participantes");
    const cuadro=document.createElement("div");cuadro.className="grp-ap-cuadro";
    const fondo=document.createElement("img");fondo.className="grp-ap-estudio grp-part-fondo";fondo.src=est.img;fondo.alt="";
    cuadro.appendChild(fondo);
    est.circulos.forEach(([x,y],i)=>{const l=document.createElement("b");l.className="grp-part-letra";l.textContent=LETRAS_ROSCO[i];
      l.style.left=x+"%";l.style.top=y+"%";l.style.animationDelay=(.3+i*.06)+"s";cuadro.appendChild(l);});
    const jugador=(lado,foto,texto,demora)=>{
      const f=document.createElement("img");f.className="grp-part-persona grp-part-"+lado;f.src=foto;f.alt="";f.style.animationDelay=demora+"s";
      f.addEventListener("error",()=>{if(f.dataset.resp){f.src=f.dataset.resp;delete f.dataset.resp;}else f.remove();});
      const frente=document.createElement("img");frente.className="grp-part-frente grp-part-"+lado;frente.src=fondo.src;frente.alt="";frente.setAttribute("aria-hidden","true");
      const n=document.createElement("div");n.className="grp-part-nombre grp-part-"+lado;n.style.animationDelay=(demora+.25)+"s";
      const t=document.createElement("span");t.textContent=texto;t.style.setProperty("--k",Math.min(2.2,13/Math.max(1,texto.length)));n.appendChild(t);cuadro.append(f,frente,n);
    };
    const dice=document.createElement("p");
    if(modo==="duelo"){
      /* Tele (Rosco de a dos): cada uno con su avatar si tiene pose de atril (si no carga, el personaje). */
      const pr=opc&&(opc.personajeRival==="mujer"||opc.personajeRival==="hombre")?opc.personajeRival:otro;
      jugador("izq",opc&&opc.foto||PERSONAJES[yo],nombre,1.9);
      jugador("der",opc&&opc.fotoRival||PERSONAJES[pr],rival||"Rival",2.7);
      if(opc&&opc.foto){const f=cuadro.querySelector(".grp-part-persona.grp-part-izq");if(f){f.dataset.resp=PERSONAJES[yo];f.classList.add("grp-part-avatar");}}
      if(opc&&opc.fotoRival){const f=cuadro.querySelector(".grp-part-persona.grp-part-der");if(f){f.dataset.resp=PERSONAJES[pr];f.classList.add("grp-part-avatar");}}
      dice.textContent="🎙 Giro: ¡Hoy se enfrentan "+nombre+" y "+(rival||"su rival")+"! "+(opc&&opc.letras||24)+" letras cada uno. ¿Quién gana?";
    }else{
      /* En la tele, si el jugador tiene avatar con pose de atril, aparece él (si no carga, el personaje de siempre). */
      /* En el celular también: si tu avatar tiene pose de atril (assets/atril), salís vos. */
      let fotoPropia="";try{const av=localStorage.getItem("gya_avatar")||"";const n=+(av.match(/^avatar-(\d{2})$/)||[])[1];if(n&&(n<=22||n===33||(n>=42&&n<=54)))fotoPropia="assets/atril/"+av+".webp";}catch(e){}
      if(!opc&&fotoPropia)opc={foto:fotoPropia,_propio:true};
      jugador("centro",opc&&opc.foto||PERSONAJES[yo],nombre,1.9);
      if(opc&&opc.foto){const f=cuadro.querySelector(".grp-part-persona.grp-part-centro");if(f){f.dataset.resp=PERSONAJES[yo];f.classList.add("grp-part-avatar");}}
      dice.textContent="🎙 Giro: ¡Hoy juega "+nombre+"! 24 letras, una vuelta. ¿Podrá completar el Rosco?";
    }
    const cartel=document.createElement("div");cartel.className="grp-part-cartel";
    const ir=document.createElement("button");ir.type="button";ir.className="grp-boton grp-accion";ir.textContent="¡A jugar!";
    cartel.append(dice,ir);cuadro.appendChild(cartel);
    if(modo!=="duelo"&&!opc){
      const cambiar=document.createElement("button");cambiar.type="button";cambiar.className="grp-part-cambiar";cambiar.textContent="👤 Cambiar personaje";
      cambiar.addEventListener("click",()=>elegirPersonaje(()=>mostrarParticipantes(modo,rival,siguiente)));
      cuadro.appendChild(cambiar);
    }
    capa.appendChild(cuadro);document.body.appendChild(capa);
    /* La partida se arma ATRÁS y recién después se desvanece la presentación:
       así no se ve la pantalla del Rosco vacía en el medio. */
    const terminar=()=>{if(!participantes||participantes.capa!==capa)return;
      const p=participantes;participantes=null;clearTimeout(p.timer);document.removeEventListener("keydown",tecla);
      try{p.voz.pause();}catch(e){}apagarMusica(p.musica);
      if(typeof siguiente==="function")siguiente();
      capa.classList.add("grp-ap-fin");setTimeout(()=>capa.remove(),700);};
    const tecla=e=>{if(e.key==="Escape"||e.key==="Enter"){e.preventDefault();terminar();}};
    /* Música de la presentación (otra parte del tema de Gonzalo) y la voz de Giro
       presentando al participante (voz/giro-rosco-participante.mp3); mientras
       Giro habla, la música baja. */
    const musica=new Audio(BASE+"voz/giro-participantes-musica.mp3");musica.loop=true;musica.volume=.6;
    /* Solo: "nuestro participante" o "nuestra participante" según el personaje. */
    const voz=new Audio(BASE+"voz/giro-rosco-"+(modo==="duelo"?"duelo":yo==="mujer"?"participante-mujer":"participante")+".mp3");
    voz.addEventListener("play",()=>{musica.volume=.22;});
    const subir=()=>{musica.volume=.6;};voz.addEventListener("ended",subir);voz.addEventListener("error",subir);
    musica.play().catch(()=>{});
    participantes={capa,tecla,timer:null,musica,voz};
    setTimeout(()=>{if(participantes&&participantes.capa===capa)voz.play().catch(()=>{});},1500);
    ir.addEventListener("click",terminar);document.addEventListener("keydown",tecla);
    ir.focus({preventScroll:true});
    return true;
  }
  /* Modo estudio durante la partida: la rueda del Rosco es el rosco del estudio
     (Giro_rosco_juego_rueda.webp, recorte de Giro_estudio_rosco_juego_16x9.webp)
     y cada letra va en su círculo. Posiciones en % del recorte. */
  const RUEDA_JUEGO=[[50.12,11.16],[59.01,12.49],[67.22,16.12],[74.48,21.74],[79.89,29.39],[83.71,38.44],[85.17,48.45],[83.89,58.47],[80.35,67.68],[74.79,75.47],[67.43,81.61],[59.01,85.45],[50.14,87.32],[41.09,85.96],[32.68,82.32],[25.27,76.76],[19.42,68.86],[15.65,59.24],[14.39,48.82],[15.91,38.48],[19.86,29.42],[25.34,21.64],[32.73,15.99],[41.11,12.45]];
  function posLetra(letra){const i=LETRAS_ROSCO.indexOf(String(letra||"").toUpperCase());return i>=0?RUEDA_JUEGO[i]:null;}
  /* Reacciones de Giro durante la partida en el estudio: aparece desde abajo del
     rosco con una pose y dice una frase grabada (voz/reacciones/, 12 frases
     cortadas de una grabación de Gonzalo en ElevenLabs). No repite la misma
     frase dos veces seguidas. */
  const REACCIONES={
    acierto:{poses:["Giro_festejando.webp"],frases:["acierto-1","acierto-2","acierto-3","acierto-4"]},
    error:{poses:["Giro_confundido.webp"],frases:["error-1","error-2","error-3","error-4"]},
    pasar:{poses:["Giro_suspenso.webp"],frases:["pasar-1","pasar-2"]},
    tiempo:{poses:["Giro_sorprendido.webp"],frases:["tiempo-1","tiempo-2"]}
  };
  const ATRIL_REACCION=BASE+"elementos/Giro_atril_oficial_chico.webp";
  const imagenesReaccion=new Map();
  function cargarImagenReaccion(src){
    if(imagenesReaccion.has(src))return imagenesReaccion.get(src);
    const carga=new Promise(resolve=>{
      const img=document.createElement("img");
      img.onload=()=>resolve(img);
      img.onerror=()=>{imagenesReaccion.delete(src);resolve(null);};
      img.src=src;
    });
    imagenesReaccion.set(src,carga);
    return carga;
  }
  function precargarReacciones(){
    cargarImagenReaccion(ATRIL_REACCION);
    Object.values(REACCIONES).forEach(r=>r.poses.forEach(p=>cargarImagenReaccion(BASE+p)));
  }
  const ultimaFrase={};let reacAudio=null,reacTimer=null,reacSolicitud=0;
  function detenerReaccion(){
    ++reacSolicitud;clearTimeout(reacTimer);reacTimer=null;
    if(reacAudio){try{reacAudio.pause();reacAudio.currentTime=0;}catch(e){}reacAudio=null;}
    document.querySelector(".rr-game.rr-estudio .grp-reac,#teleTV .grp-reac")?.remove();
  }
  function reaccion(tipo,contenedor,alTerminar){
    const r=REACCIONES[tipo];if(!r||!habilitado()){alTerminar?.();return;}
    const rueda=contenedor||document.querySelector(".rr-game.rr-estudio .rr-rueda");if(!rueda){alTerminar?.();return;}
    let opciones=r.frases.filter(f=>f!==ultimaFrase[tipo]);if(!opciones.length)opciones=r.frases;
    const frase=opciones[Math.floor(Math.random()*opciones.length)];ultimaFrase[tipo]=frase;
    rueda.querySelector(".grp-reac")?.remove();clearTimeout(reacTimer);
    const solicitud=++reacSolicitud;
    const pose=BASE+r.poses[Math.floor(Math.random()*r.poses.length)];
    /* Mostrar Giro y atril juntos. Si una imagen falla, no aparece un atril vacío. */
    Promise.all([cargarImagenReaccion(pose),cargarImagenReaccion(ATRIL_REACCION)]).then(([giro,atril])=>{
      if(solicitud!==reacSolicitud||!giro||!atril||!rueda.isConnected)return;
      const caja=document.createElement("div");caja.className="grp-reac grp-reac-"+tipo;caja.setAttribute("aria-hidden","true");
      giro.className="grp-reac-giro";giro.alt="";giro.draggable=false;
      atril.className="grp-reac-atril";atril.alt="";atril.draggable=false;
      caja.append(giro,atril);rueda.appendChild(caja);
      reacTimer=setTimeout(()=>caja.remove(),1700);
    });
    try{
      if(reacAudio)reacAudio.pause();
      const audio=new Audio(BASE+"voz/reacciones/giro-"+frase+".mp3");reacAudio=audio;
      const terminar=()=>{if(reacAudio!==audio)return;reacAudio=null;alTerminar?.();};
      audio.onended=terminar;audio.onerror=terminar;
      audio.play().catch(terminar);
    }catch(e){alTerminar?.();}
  }
  /* Las llama el Rosco al tocar Jugar (solo) — siguiente() arranca la partida. */
  function presentarSolo(siguiente,opc){
    if(!habilitado())return false;
    precargarReacciones();
    if(opc)return mostrarParticipantes("solo","",siguiente,opc);
    if(!miPersonaje()){elegirPersonaje(()=>mostrarParticipantes("solo","",siguiente));return true;}
    return mostrarParticipantes("solo","",siguiente);
  }
  function presentarDuelo(rival,siguiente,opc){if(!habilitado())return false;precargarReacciones();return mostrarParticipantes("duelo",rival,siguiente,opc);}
  function limpiar(){
    detenerReaccion();
    cortarApertura();cortarCierre();cortarEleccion();
    cortarParticipantes();
    clearInterval(intervalo);intervalo=null;
    if(salidaTimer!==null){clearTimeout(salidaTimer);salidaTimer=null;}
    reiniciarCine=null;
    cancelarVoz();
    if(capa){capa.remove();capa=null;}
    document.removeEventListener("keydown",teclado);
    activa=false;
    const destino=anteriorFoco;anteriorFoco=null;
    if(destino&&destino.isConnected&&typeof destino.focus==="function")destino.focus({preventScroll:true});
  }
  function teclado(e){
    if(!activa)return;
    if(e.key==="Escape"){e.preventDefault();cerrar();}
    if(e.key==="Tab"&&capa){
      const botones=[...capa.querySelectorAll("button:not([disabled])")];
      if(!botones.length)return;
      const primero=botones[0],ultimo=botones[botones.length-1];
      if(e.shiftKey&&document.activeElement===primero){e.preventDefault();ultimo.focus();}
      else if(!e.shiftKey&&document.activeElement===ultimo){e.preventDefault();primero.focus();}
    }
  }
  function cerrar(){
    const siguiente=salirDeCapa;salirDeCapa=null;
    limpiar();
    if(typeof siguiente==="function")siguiente();
  }
  function hablar(texto,audio,sinRespaldo){
    if(!activa)return;
    if(audio){
      cancelarVoz();
      const a=new Audio(audio);grabacion=a;
      const fallo=()=>{if(grabacion!==a)return;grabacion=null;if(!sinRespaldo)hablar(texto);};
      a.onended=()=>{if(grabacion===a)grabacion=null;};a.onerror=fallo;
      a.play().catch(fallo);return;
    }
    if(!("speechSynthesis" in window)||typeof SpeechSynthesisUtterance!=="function")return;
    cancelarVoz();
    try{
      const u=new SpeechSynthesisUtterance(texto);
      u.lang=window.GYA_IDIOMA==="en"?"en-US":"es-UY";u.rate=.92;u.pitch=1.04;u.volume=1;
      const voces=window.speechSynthesis.getVoices();
      /* Giro es hombre: primero una voz de hombre; si el celular no tiene, la común más grave. */
      const vm=typeof obtenerVozMasculina==="function"?obtenerVozMasculina():null;
      if(vm){u.voice=vm;u.pitch=.9;}else{u.pitch=.75;u.voice=voces.find(v=>v.lang.toLowerCase()===u.lang.toLowerCase())||
        voces.find(v=>v.lang.toLowerCase().startsWith(u.lang.slice(0,2).toLowerCase()))||null;}
      if(typeof avisarVozGonzalo==="function")avisarVozGonzalo(vm);
      u.onend=()=>{if(frase===u)frase=null;};
      u.onerror=()=>{if(frase===u)frase=null;};
      frase=u;window.speechSynthesis.speak(u);
    }catch(e){frase=null;}
  }
  function presentar({tipo,titulo,descripcion,locucion,audio,imagen,continuar,rotulo:textoRotulo,boton,respaldo}){
    if(!habilitado())return false;
    limpiar();activa=true;anteriorFoco=document.activeElement;
    salirDeCapa=continuar||null;
    const overlay=document.createElement("div");overlay.className="grp-overlay";overlay.dataset.tipo=tipo;
    overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");overlay.setAttribute("aria-label",titulo);
    // Construir con DOM, sin HTML dinámico ni texto de usuarios.
    const cont=document.createElement("section");cont.className="grp-contenido";
    const stage=document.createElement("div");stage.className="grp-escenario";
    const rotulo=document.createElement("div");rotulo.className="grp-rotulo";rotulo.textContent=textoRotulo||"GIRÁ Y ADIVINÁ · EL ROSCO";
    const efecto=document.createElement("img");efecto.className="grp-efecto";
    efecto.src=BASE+"efectos/"+(tipo==="final"?"Giro_efecto_confeti_transparente.png":"Giro_efecto_destellos_transparente.png");
    efecto.alt="";efecto.setAttribute("aria-hidden","true");
    if(tipo==="inicio"){
      // El atril y Giro comparten siempre la misma escala y el mismo encuadre.
      // Los planos son un leve movimiento de cámara sobre la imagen completa.
      stage.classList.add("grp-escenario-estable");
      stage.dataset.plano="general";
      const escenaCompleta=document.createElement("img");
      escenaCompleta.className="grp-plano-estable";escenaCompleta.src=PLANO_ESTABLE;
      escenaCompleta.alt="Giro detrás del atril en el estudio del programa";
      stage.append(escenaCompleta,efecto,rotulo);
    }else{
      // El cierre conserva exactamente la escena y el personaje preexistentes.
      const fondo=document.createElement("img");fondo.className="grp-fondo";fondo.src=ESCENA;fondo.alt="";
      const halo=document.createElement("div");halo.className="grp-halo";halo.setAttribute("aria-hidden","true");
      const host=document.createElement("img");host.className="grp-giro";host.src=IMAGENES[imagen]||IMAGENES.neutral;
      host.alt="Giro, conductor de Girá y Adiviná";
      host.classList.add("grp-visible");
      const actor=document.createElement("div");actor.className="grp-actor";
      const hostSiguiente=document.createElement("img");hostSiguiente.className="grp-giro";hostSiguiente.alt="";
      hostSiguiente.setAttribute("aria-hidden","true");
      actor.append(host,hostSiguiente);
      stage.append(fondo,halo,actor,efecto,rotulo);
    }
    const panel=document.createElement("div");panel.className="grp-panel";
    const etiqueta=document.createElement("p");etiqueta.className="grp-etiqueta";etiqueta.textContent="PRESENTACIÓN · "+miNombre().toUpperCase();
    const h=document.createElement("h2");h.textContent=titulo;
    const p=document.createElement("p");p.className="grp-descripcion";p.textContent=descripcion;
    const acciones=document.createElement("div");acciones.className="grp-acciones";
    const voz=document.createElement("button");voz.type="button";voz.className="grp-boton grp-voz";voz.textContent="🔊 Repetir";
    voz.addEventListener("click",()=>{
      // Una acción directa del usuario permite iniciar la voz en Android.
      // Reiniciamos los planos para que acompañen la presentación hablada.
      if(tipo==="inicio"&&reiniciarCine)reiniciarCine();
      hablar(locucion,audio);
    });
    const avanzar=document.createElement("button");avanzar.type="button";avanzar.className="grp-boton grp-accion";
    avanzar.textContent=boton||(tipo==="final"?"Ver resultados":"Ir al Rosco");
    avanzar.addEventListener("click",()=>{
      if(!activa||capa!==overlay||salidaTimer!==null)return;
      // Fundido hacia el panel original del Rosco; no inicia ni cambia la partida.
      avanzar.disabled=true;
      overlay.classList.add("grp-saliendo");
      salidaTimer=setTimeout(cerrar,460);
    });
    acciones.append(voz,avanzar);
    const aviso=document.createElement("small");aviso.className="grp-aviso";aviso.textContent="Giro presenta El Rosco";
    panel.append(etiqueta,h,p,acciones,aviso);
    cont.append(stage,panel);overlay.appendChild(cont);document.body.appendChild(overlay);
    capa=overlay;document.addEventListener("keydown",teclado);
    avanzar.focus({preventScroll:true});
    /* Giro habla solo apenas aparece (la grabación); el botón es para repetir. */
    /* respaldo: si todavía no está grabado el audio, Giro lo dice con la voz del equipo. */
    if(audio)setTimeout(()=>{if(capa===overlay&&activa)hablar(locucion,audio,!respaldo);},350);
    else if(respaldo&&locucion)setTimeout(()=>{if(capa===overlay&&activa)hablar(locucion);},350);
    if(tipo==="inicio"){
      const reducido=matchMedia("(prefers-reduced-motion: reduce)").matches;
      const pasos=["general","medio","cercano","general"];
      let paso=0;
      reiniciarCine=()=>{
        if(capa!==overlay||!activa)return;
        clearInterval(intervalo);intervalo=null;
        paso=0;stage.dataset.plano="general";
        if(reducido)return;
        // Cuatro posiciones, una sola pasada. No repetir indefinidamente.
        intervalo=setInterval(()=>{
          if(capa!==overlay||!activa||document.hidden)return;
          paso++;
          stage.dataset.plano=pasos[paso];
          if(paso===pasos.length-1){
            clearInterval(intervalo);intervalo=null;
          }
        },3000);
      };
      reiniciarCine();
    }
    return true;
  }
  /* iPhone (01/11/2026, Gonzalo: "el rosco no carga la imagen enseguida, queda negra y carga"): antes de la
     apertura se esperan sus imágenes (máx. 3 s) con un cartel "Cargando el estudio…" en vez de negro, y mientras
     corre la apertura se bajan las de la presentación y el estudio. Las poses pasaron de PNG (hasta 1,8 MB) a WebP. */
  const precargadas=new Map();
  function precargar(src){if(precargadas.has(src))return precargadas.get(src);
    const im=new Image();im.decoding="async";im.src=src;
    const p=new Promise(ok=>{im.onload=()=>{if(im.decode)im.decode().then(ok,ok);else ok();};im.onerror=ok;if(im.complete&&im.naturalWidth)ok();});
    precargadas.set(src,p);return p;}
  function esperarImagenes(lista,ms){return Promise.race([Promise.all(lista.map(precargar)),new Promise(r=>setTimeout(r,ms))]);}
  function mostrarInicio(despues){
    if(!habilitado())return false;
    const enTele=document.documentElement.classList.contains("tele-modo");
    const apertura=enTele?[]:[BASE+"estudios/Giro_estudio_principal_16x9.webp",BASE+"efectos/Giro_efecto_haces_de_luz_transparente.webp",BASE+"efectos/Giro_efecto_destellos_transparente.png","assets/logo.webp"];
    const siguientes=[PLANO_ESTABLE,IMAGENES.saludo,IMAGENES.neutral,ESCENA,ESTUDIOS.solo.img,PERSONAJES.hombre,PERSONAJES.mujer,BASE+"estudios/Giro_estudio_rosco_juego_16x9.webp",BASE+"estudios/Giro_rosco_juego_rueda.webp"];
    const cargando=document.createElement("div");cargando.className="grp-cargando";cargando.setAttribute("aria-live","polite");
    cargando.innerHTML='<img src="assets/logo.webp" alt=""><span></span><p>Cargando el estudio…</p>';
    document.body.appendChild(cargando);
    let listo=false;
    esperarImagenes(apertura,3000).then(()=>{if(listo)return;listo=true;
      mostrarApertura(()=>presentarGiro(despues));
      setTimeout(()=>cargando.remove(),250);
      siguientes.forEach(precargar);});
    return true;
  }
  function presentarGiro(despues){
    return presentar({continuar:typeof despues==="function"?despues:null,
      tipo:"inicio",
      titulo:"¡Bienvenidos al Rosco!",
      descripcion:"Giro presenta el desafío. Una letra, muchas categorías. Respondé las pistas, usá Pasar cuando lo necesites y completá la vuelta.",
      locucion:window.GYA_IDIOMA==="en"?"Welcome to Girá y Adiviná! I’m Giro. Today we’re playing the Rosco. One letter, many categories. Are you ready? Let’s get started!":"¡Bienvenidos a Girá y Adiviná Rioplatense! Soy Giro. Hoy jugamos al Rosco. Una letra, muchas categorías. ¿Estás preparado? ¡Arrancamos!",
      audio:BASE+(window.GYA_IDIOMA==="en"?"voz/en/":"voz/")+"giro-rosco-inicio.mp3",
      imagen:"saludo"
    });
  }
  /* Cierre en el estudio: escena a pantalla completa de victoria (la mitad o
     más de aciertos) o de revancha, con el resultado escrito en la pantalla de
     la escena y la frase grabada de Giro. "Ver resultados" muestra el panel
     original del Rosco, que queda debajo. */
  let cierre=null;
  function cortarCierre(){if(!cierre)return;const c=cierre;cierre=null;c.capa.remove();document.removeEventListener("keydown",c.tecla);try{c.voz.pause();}catch(e){}}
  function mostrarCierre(ok,errores,total,puntos,despues){
    cortarCierre();
    const perfecto=total>0&&ok===total,gano=total>0&&ok>=total/2;
    const capa=document.createElement("div");capa.className="grp-apertura grp-cierre grp-cierre-"+(gano?"victoria":"revancha");
    capa.setAttribute("role","dialog");capa.setAttribute("aria-modal","true");capa.setAttribute("aria-label",gano?"¡Ganador!":"¡Revancha!");
    const cuadro=document.createElement("div");cuadro.className="grp-ap-cuadro";
    const fondo=document.createElement("img");fondo.className="grp-ap-estudio grp-cierre-fondo";fondo.alt="";
    fondo.src=BASE+"escenas/"+(gano?"Giro_cierre_victoria_16x9.webp":"Giro_cierre_derrota_revancha_16x9.webp");
    const caja=document.createElement("div");caja.className="grp-cierre-caja";caja.textContent=ok+" / "+total;
    const detalle=document.createElement("div");detalle.className="grp-cierre-detalle";
    detalle.textContent=(perfecto?"¡Rosco perfecto! · ":"")+"aciertos · "+errores+" errores · "+puntos+" puntos";
    const cartel=document.createElement("div");cartel.className="grp-part-cartel grp-cierre-cartel";
    const dice=document.createElement("p");
    dice.textContent="🎙 Giro: "+(perfecto?"¡Espectacular! ¡Completaste el Rosco sin errores!":gano?"¡Muy buena partida! ¡Vamos por más!":"¡No pasa nada! Una nueva vuelta nos espera. ¡Vamos por la revancha!");
    const ir=document.createElement("button");ir.type="button";ir.className="grp-boton grp-accion";ir.textContent="Ver resultados";
    cartel.append(dice,ir);cuadro.append(fondo,caja,detalle,cartel);capa.appendChild(cuadro);document.body.appendChild(capa);
    const voz=new Audio(BASE+(window.GYA_IDIOMA==="en"?"voz/en/":"voz/")+(perfecto?"giro-rosco-perfecto.mp3":gano?"giro-rosco-buena.mp3":"giro-rosco-revancha.mp3"));
    setTimeout(()=>{if(cierre&&cierre.capa===capa)voz.play().catch(()=>{});},500);
    const terminar=()=>{if(!cierre||cierre.capa!==capa)return;capa.classList.add("grp-ap-fin");setTimeout(cortarCierre,650);if(typeof despues==="function")despues();};
    const tecla=e=>{if(e.key==="Escape"||e.key==="Enter"){e.preventDefault();terminar();}};
    cierre={capa,tecla,voz};ir.addEventListener("click",terminar);document.addEventListener("keydown",tecla);
    ir.focus({preventScroll:true});return true;
  }
  function mostrarFinal(resultado,despues){
    if(resultado&&resultado.estudio&&habilitado())return mostrarCierre(Number(resultado.aciertos)||0,Number(resultado.errores)||0,Number(resultado.total)||0,Number(resultado.puntos)||0,despues);
    const ok=Number(resultado&&resultado.aciertos)||0;
    const total=Number(resultado&&resultado.total)||0;
    const puntos=Number(resultado&&resultado.puntos)||0;
    const perfecto=total>0&&ok===total;
    const titulo=perfecto?"¡Rosco perfecto!":ok?"¡Terminaste el Rosco!":"¡Vamos por la revancha!";
    return presentar({
      tipo:"final",titulo,
      descripcion:ok+" de "+total+" aciertos · "+puntos+" puntos. El detalle y las opciones para continuar están en el resultado original del Rosco.",
      locucion:perfecto?"¡Espectacular! ¡Completaste el Rosco sin errores!":ok?"¡Muy buena partida! Lograste "+ok+" aciertos. ¡Vamos por más!":"¡No pasa nada! Una nueva vuelta nos espera. ¡Vamos por la revancha!",
      audio:perfecto?BASE+(window.GYA_IDIOMA==="en"?"voz/en/":"voz/")+"giro-rosco-perfecto.mp3":ok?BASE+(window.GYA_IDIOMA==="en"?"voz/en/":"voz/")+"giro-rosco-buena.mp3":BASE+(window.GYA_IDIOMA==="en"?"voz/en/":"voz/")+"giro-rosco-revancha.mp3",
      imagen:perfecto?"festeja":ok?"presenta":"revancha"
    });
  }
  /* Juegos en la tele: el celular con el control toca "Siguiente" y la tele avanza
     la parte del show que esté a la vista (apertura, Giro, participantes o cierre). */
  function avanzar(){
    const b=document.querySelector(".grp-ap-saltar,.grp-part .grp-accion,.grp-cierre .grp-accion,.grp-overlay:not(.grp-saliendo) .grp-accion");
    if(b&&!b.disabled){b.click();return true;}return false;
  }
  /* Juegos en la tele: la misma apertura del programa y Giro en su atril presentando
     cualquier juego (titulo, descripción, locución y su audio grabado si existe). */
  function presentarJuego(o){
    if(!habilitado())return false;
    const p=()=>presentar({tipo:"inicio",titulo:o.titulo,descripcion:o.descripcion||"",locucion:o.locucion||"",audio:o.audio||"",imagen:"saludo",
      rotulo:o.rotulo,boton:o.boton||"¡A jugar!",respaldo:true,continuar:typeof o.despues==="function"?o.despues:null});
    if(o.apertura===false)return p();
    mostrarApertura(p);return true;
  }
  function etapa(){return apertura?"apertura":capa?"giro":participantes?"participantes":cierre?"cierre":eleccion?"eleccion":"";}
  window.GiroRoscoPiloto={mostrarInicio,mostrarFinal,presentarSolo,presentarDuelo,posLetra,reaccion,detenerReaccion,cerrar,habilitado,avanzar,etapa,presentarJuego};
})();
