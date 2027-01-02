const PalabraSecreta=(()=>{
  const CLAVE="gya_palabra_secreta",MAX=6,COLORES={ausente:"⬛",presente:"🟨",exacta:"🟩"};
  let datos=cargar(),raiz=null,partida=null,borrador="",cursor=null,animando=false,token=0,duelo=false;
  let audioMusica=null;
  let colaborativo=null,colaborativoLobby=false;
  let fotoGuardadaPartida=null,fotoGuardadaPromesa=null;
  const horizontal=()=>matchMedia("(orientation: landscape) and (min-width:600px) and (max-width:1024px) and (max-height:600px)").matches
    &&(matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0);
  let avisoVisto=false,micActivo=false,micPidiendo=false,micEscuchando=false,micRecon=null,micStream=null,micTimer=null,micToken=0;

  /* Dibujos en assets/palabra-secreta/ (hoja de ChatGPT recortada). */
  const ARTE=n=>"assets/palabra-secreta/"+n+".webp",ico=n=>'<img class="ps-ico" src="'+ARTE(n)+'" alt="" draggable="false">';
  function iniciarMusicaJuego(){
    try{
      if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;
      if(!audioMusica){audioMusica=new Audio("assets/audio/palabra-secreta-musica.mp3");audioMusica.loop=true;audioMusica.volume=.28;}
      if(audioMusica.paused)audioMusica.play().catch(()=>{});
    }catch(e){}
  }
  function detenerMusicaJuego(){try{if(audioMusica&&!audioMusica.paused)audioMusica.pause();}catch(e){}}
  function alVisibilidad(){if(document.hidden)detenerMusicaJuego();else if(micActivo){if(!micRecon)escucharMicrofono();}else iniciarMusicaJuego();}
  function cargar(){try{const d=JSON.parse(localStorage.getItem(CLAVE)||"null");if(d&&typeof d==="object")return{diaria:d.diaria||null,nivel:Number.isInteger(d.nivel)&&d.nivel>0?d.nivel:1,partidaNivel:d.partidaNivel||null,racha:Number(d.racha)||0,mejorRacha:Number(d.mejorRacha)||0,ganadas:Number(d.ganadas)||0,jugadas:Number(d.jugadas)||0,distribucion:Array.isArray(d.distribucion)?d.distribucion.slice(0,6):[0,0,0,0,0,0],ultimoGanado:Number(d.ultimoGanado)||0,ayudaVista:!!d.ayudaVista,salvavidasSemana:Number.isFinite(d.salvavidasSemana)?d.salvavidasSemana:-1,salvavidasOfrecido:Number(d.salvavidasOfrecido)||0,avisoSalida:Number(d.avisoSalida)||0,dia:d.dia&&typeof d.dia==="object"&&d.dia.partida?d.dia:null};}catch(e){}return{diaria:null,nivel:1,partidaNivel:null,racha:0,mejorRacha:0,ganadas:0,jugadas:0,distribucion:[0,0,0,0,0,0],ultimoGanado:0,ayudaVista:false,salvavidasSemana:-1,salvavidasOfrecido:0,avisoSalida:0,dia:null};}
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(datos));}catch(e){}}
  function indiceDia(fecha=new Date()){const p=Object.fromEntries(new Intl.DateTimeFormat("en-US",{timeZone:"America/Montevideo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(fecha).map(x=>[x.type,x.value]));return Math.floor(Date.UTC(Number(p.year),Number(p.month)-1,Number(p.day))/86400000);}
  function palabraDia(dia=indiceDia()){const b=S5();return b[dia%b.length];}
  function rachaActual(){return datos.ultimoGanado>=indiceDia()-1?datos.racha:0;}
  function evaluar(intento,solucion){const n=solucion.length,r=Array(n).fill("ausente"),sobrantes={};for(let i=0;i<n;i++){if(intento[i]===solucion[i])r[i]="exacta";else sobrantes[solucion[i]]=(sobrantes[solucion[i]]||0)+1;}for(let i=0;i<n;i++)if(r[i]!=="exacta"&&sobrantes[intento[i]]>0){r[i]="presente";sobrantes[intento[i]]--;}return r;}
  /* Raya violeta = "hay otra más": en cada fila, una letra verde o amarilla lleva raya si la palabra
     tiene más copias de esa letra que las que marcaste en esa fila (te falta ubicar otra). Gonzalo, 05/11/2026. */
  function cuentas(t){const c={};for(const l of t||"")c[l]=(c[l]||0)+1;return c;}
  function rayasFila(jugada,objetivo){
    const r=new Set();if(!jugada||!objetivo)return r;
    const obj=cuentas(objetivo),fila={};
    for(let i=0;i<jugada.palabra.length;i++)if(jugada.colores[i]!=="ausente"){const l=jugada.palabra[i];fila[l]=(fila[l]||0)+1;}
    for(let i=0;i<jugada.palabra.length;i++){const l=jugada.palabra[i];if(jugada.colores[i]!=="ausente"&&(obj[l]||0)>fila[l])r.add(i);}
    return r;
  }
  /* Letras del teclado con raya: la palabra la tiene repetida y ya la descubriste (verde o amarilla) pero no todas sus copias. */
  function letrasRepetidas(intentos,objetivo){
    const obj=cuentas(objetivo),max={},repetidas=new Set();
    for(const j of intentos){const f={};for(let i=0;i<j.palabra.length;i++)if(j.colores[i]!=="ausente"){const l=j.palabra[i];f[l]=(f[l]||0)+1;max[l]=Math.max(max[l]||0,f[l]);}}
    for(const l in max)if((obj[l]||0)>max[l])repetidas.add(l);
    return repetidas;
  }
  function intentosPermitidos(nivel){return Math.max(3,7-Math.min(nivel,4));}
  function repeticionesDelNivel(nivel){return nivel>0&&nivel%3===0?(nivel%6===3?3:4):0;}
  /* Contrarreloj (06/11/2026, Gonzalo): desde el nivel 16, algunos niveles (16, 20, 22, 26, 28…: pares que no son
     de repetir) traen la primera letra de regalo en cada fila y una barra de tiempo por intento. Si se acaba el
     tiempo, ese intento se pierde. 5 intentos (6 con palabra larga). Solo jugando solo (no en duelo ni en equipo). */
  function relojDelNivel(nivel){return nivel>=16&&nivel%2===0&&nivel%3!==0;}
  const segReloj=()=>L()===5?20:L()===6?25:30;
  /* Desde el nivel 7 algunos tableros son de 6 o 7 letras (7: 6 letras, 8: 7, 10: 6, 13: 6, 14: 7…); los niveles
     de repetir palabra (múltiplos de 3) siguen siendo de 5. Con palabra larga hay 1 intento más. */
  /* Inglés (07/12/2026, Gonzalo): con el idioma en English se usan las palabras de palabra-secreta-datos-en.js
     (se baja recién al abrir el juego en inglés). Los bancos se leen en cada uso, así que siguen el idioma activo. */
  const enIdioma=()=>window.GYA_IDIOMA==="en"||!!window.GYA_RU; /* 🇷🇺: modo inglés por dentro con datos rusos (i18n-ru-juegos.js) */
  const RU=()=>!!window.GYA_RU;
  let idiomaDuelo=null;
  const idiomaJuego=()=>idiomaDuelo||(RU()?"ru":enIdioma()?"en":"es");
  const modoEn=()=>idiomaJuego()!=="es"&&typeof PALABRA_SECRETAS_EN!=="undefined";
  let datosEnPromesa=null;
  function cargarEn(){if(typeof PALABRA_SECRETAS_EN!=="undefined")return Promise.resolve(true);
    if(!datosEnPromesa)datosEnPromesa=new Promise(r=>{const sc=document.createElement("script");sc.src=RU()?"palabra-secreta-datos-ru.js?v=st1208":"palabra-secreta-datos-en.js?v=usa1489";sc.onload=()=>r(typeof PALABRA_SECRETAS_EN!=="undefined");sc.onerror=()=>{datosEnPromesa=null;r(false);};document.head.appendChild(sc);});
    return datosEnPromesa;}
  const S5=()=>modoEn()?PALABRA_SECRETAS_EN:PALABRA_SECRETAS;
  const S6=()=>modoEn()?PALABRA_SECRETAS_6_EN:(typeof PALABRA_SECRETAS_6!=="undefined"?PALABRA_SECRETAS_6:[]);
  const S7=()=>modoEn()?PALABRA_SECRETAS_7_EN:(typeof PALABRA_SECRETAS_7!=="undefined"?PALABRA_SECRETAS_7:[]);
  const VALIDAS=()=>modoEn()?PALABRA_VALIDAS_EN:PALABRA_VALIDAS;
  function largoDelNivel(n){if(n<6||n%3===0)return 5;if(n%3===1)return S6().length?6:5;return n%6===2&&S7().length?7:5;}
  const bancoDe=l=>l===6?S6():l===7?S7():S5();
  const esSecreta=w=>S5().includes(w)||S6().includes(w)||S7().includes(w);
  const L=()=>partida&&partida.objetivo?partida.objetivo.length:5;
  const NUM={5:"cinco",6:"seis",7:"siete"};
  /* Diccionario por letra para los intentos de 6 o 7 letras (se baja una vez por letra). */
  const dics={};
  const NORM=t=>RU()?String(t||"").trim().toUpperCase().replace(/Ё/g,"Е"):String(t||"").trim().toUpperCase().replace(/Ñ/g,"\u0001").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\u0001/g,"Ñ");
  function diccionario(l){l=l.toLowerCase();const pre=RU()?"ru":modoEn()?"en":"es",k=pre+l;if(!dics[k])dics[k]=fetch("assets/diccionario/"+pre+"-"+(pre==="ru"?l.codePointAt(0):l)+".txt").then(r=>r.ok?r.text():null).then(t=>t==null?null:new Set(t.split("\n").map(NORM))).catch(()=>null);return dics[k];}
  async function valeLarga(w){if(esSecreta(w)||(RU()&&window.GyaRuDictionary?.has(w)))return true;const d=await diccionario(w[0]);if(!d)return true;
    return d.has(w)||(w.endsWith("S")&&d.has(w.slice(0,-1)))||(w.endsWith("ES")&&d.has(w.slice(0,-2)));}
  function nueva(objetivo,nivel=0){const repeticiones=repeticionesDelNivel(nivel),reloj=!repeticiones&&relojDelNivel(nivel);return{objetivo,nivel,max:repeticiones?MAX:reloj?5+(objetivo.length>5?1:0):nivel?intentosPermitidos(nivel)+(objetivo.length>5?1:0):MAX,repeticiones,...(reloj?{reloj:true}:{}),dia:indiceDia(),intentos:[],terminada:false,gano:false};}
  const conReloj=()=>!!partida?.reloj&&!duelo&&!colaborativo;
  let relojResto=0,relojFila=-1,relojUlt=0,relojInt=null;
  /* Barra de tiempo: se frena con la app en segundo plano, con la ayuda abierta y mientras se da vuelta la jugada. */
  function relojTic(){
    const z=raiz?.querySelector("#psReloj");if(!z||!partida)return;
    const activo=conReloj()&&!partida.terminada;z.hidden=!activo;
    const ahora=Date.now(),dt=relojUlt?ahora-relojUlt:0;relojUlt=ahora;
    if(!activo){relojFila=-1;return;}
    const tot=segReloj()*1000;
    if(relojFila!==partida.intentos.length){relojFila=partida.intentos.length;relojResto=tot;}
    const ayudaAbierta=raiz.querySelector("#psAyudaPanel")&&!raiz.querySelector("#psAyudaPanel").hidden;
    if(!(document.hidden||animando||validando||ayudaAbierta))relojResto-=Math.min(dt,1000);
    const r=Math.max(0,relojResto);
    z.querySelector("i").style.width=(r/tot*100)+"%";z.querySelector("b").textContent="⏱ "+Math.ceil(r/1000)+" s";z.classList.toggle("ps-reloj-apurado",r<=5000);
    if(relojResto<=0)tiempoAgotado();
  }
  function tiempoAgotado(){
    if(!conReloj()||partida.terminada||animando)return;
    partida.intentos.push({palabra:"",colores:Array(L()).fill("ausente"),tiempo:true});borrador="";cursor=null;
    partida.gano=false;partida.terminada=partida.intentos.length>=partida.max;if(partida.terminada&&!duelo)anuncioFinPalabra();
    if(partida.terminada){datos.jugadas++;datos.racha=0;}
    guardar();if(typeof bip==="function")bip(300,.12);try{if(typeof vibrar==="function")vibrar([60,40,60]);}catch(e){}
    tablero();mensaje(partida.terminada?"⏱ ¡Se acabó el tiempo!":"⏱ ¡Se acabó el tiempo! Perdiste ese intento.");
  }
  function elegirPalabra(largo=5){const anterior=datos.partidaNivel?.objetivo||datos.diaria?.objetivo;const banco=bancoDe(largo).filter(w=>w!==anterior);const libres=Vistas.filtrar("palabra",banco,w=>w);const palabra=libres[Math.floor(Math.random()*libres.length)];Vistas.marcar("palabra",palabra);return palabra;}
  function iniciarNivel(){if(!datos.partidaNivel||datos.partidaNivel.terminada||!esSecreta(datos.partidaNivel.objetivo)){if(datos.diaria?.objetivo)Vistas.marcar("palabra",datos.diaria.objetivo);datos.partidaNivel=nueva(elegirPalabra(largoDelNivel(datos.nivel)),datos.nivel);guardar();}else if(datos.partidaNivel.repeticiones===undefined){/* Una ronda empezada antes de esta regla conserva sus intentos. */datos.partidaNivel.repeticiones=datos.partidaNivel.intentos.length<=1?repeticionesDelNivel(datos.partidaNivel.nivel):0;if(datos.partidaNivel.repeticiones)datos.partidaNivel.max=MAX;guardar();}partida=datos.partidaNivel;borrador="";cursor=null;}
  function siguienteNivel(){iniciarNivel();tablero();mensaje("");}
  function pantalla(){
    raiz.innerHTML='<div class="ps-game"><button type="button" class="ext-volver" id="psVolver">⟵ Extensiones</button><div class="ps-top"><div><h2 class="ps-logo-h"><img class="ps-logo" src="'+ARTE("logo")+'" alt="Palabra Secreta" draggable="false"></h2><p class="ps-aviso">💡 Tocá "?" para ver cómo se juega</p></div><button type="button" id="psDia">🗓️ Del día</button><button type="button" id="psEstadisticas" class="ps-btn-img" aria-label="Estadísticas">'+ico("stats")+'</button><button type="button" id="psAyuda" aria-label="Cómo se juega">?</button></div><div class="ps-reto" id="psReto"></div><div class="ps-stats" id="psStats"></div><div class="ps-play"><div class="ps-tablero-zona"><div class="ps-leyenda" role="group" aria-label="Significado de los colores"><span><i class="ps-color-ausente" aria-hidden="true"></i><span>Gris: no está o sobra</span></span><span><i class="ps-color-presente" aria-hidden="true"></i><span>Amarillo: otro lugar</span></span><span><i class="ps-color-exacta" aria-hidden="true"></i><span>Verde: lugar correcto</span></span><span><i class="ps-color-repetida" aria-hidden="true"></i><span>Raya violeta: hay otra más</span></span></div><div class="ps-tablero" id="psTablero"></div><div class="ps-reloj" id="psReloj" hidden><span class="ps-reloj-barra"><i></i></span><b></b></div></div><div class="ps-entrada"><div class="ps-mensaje" id="psMensaje" aria-live="polite"></div><button type="button" class="ps-mic-btn" id="psMic" aria-pressed="false">🎙️ Activar micrófono</button><div class="ps-teclado" id="psTeclado"></div><div class="ps-acciones"><button type="button" id="psPista" style="background:linear-gradient(#ffd75e,#F5B301);color:#3A2400;border-color:#F5B301;white-space:nowrap">💡 Pista</button><button type="button" id="psProponer" hidden>💡 Proponer</button><button type="button" id="psEnviar">Enviar</button><button type="button" id="psBorrar">Borrar</button></div><div class="ps-online"><button type="button" class="ps-duelo ps-defensa" id="psDefensa" style="display:none">🌎 '+T3("Defendé tu país","Defend your country","Защити свою страну")+'</button><button type="button" class="ps-duelo" id="psDuelo" style="display:none">⚔️ Jugá contra un amigo</button><button type="button" class="ps-duelo ps-colaborativo" id="psColaborativo">🤝 Jugá colaborativo con tu amigo</button></div><section id="psEquipo" class="ps-equipo" aria-label="Equipo colaborativo" hidden><p id="psEquipoEstado" role="status" aria-live="polite"></p><button type="button" id="psTomarTeclado">Tomar el teclado</button><button type="button" id="psSalirEquipo">Salir del colaborativo</button></section></div></div><div class="ps-final" id="psFinal" hidden></div><div class="sf-panel-capa" id="psAyudaPanel" hidden></div><div class="ps-mic-aviso" id="psMicAviso" role="dialog" aria-modal="true" aria-labelledby="psMicTitulo" hidden><div class="ps-mic-aviso-caja"><button type="button" class="ps-mic-aviso-cerrar" id="psVozCerrar" aria-label="Cerrar y jugar sin micrófono">✕</button><h3 id="psMicTitulo">🎙️ Micrófono para jugar</h3><p>En horizontal podés decir una palabra de cinco letras. Si está en el diccionario, se envía sola.</p><p>El micrófono seguirá activo durante la partida. Podés apagarlo o prenderlo con el botón del juego.</p><div class="ps-mic-aviso-botones"><button type="button" id="psVozNo">No, usar teclado</button><button type="button" id="psVozSi">Sí, usar micrófono</button></div><small id="psVozPermiso" role="status"></small></div></div></div>';
    raiz.querySelector("#psVolver").onclick=()=>Extensiones.abrirLobby();
    raiz.querySelector("#psAyuda").onclick=ayuda;
    raiz.querySelector("#psEstadisticas").onclick=mostrarEstadisticas;
    raiz.querySelector("#psEnviar").onclick=enviar;
    raiz.querySelector("#psPista").onclick=usarPista;
    raiz.querySelector("#psProponer").onclick=proponerPalabra;
    raiz.querySelector("#psBorrar").onclick=()=>tecla("Backspace");
    raiz.querySelector("#psDuelo").onclick=()=>{defOn=false;window.gyaDueloDef=null;iniciarDuelo();};raiz.querySelector("#psDefensa").onclick=()=>{pdCss();defAbrir();};pdCss();
    raiz.querySelector("#psDia").onclick=()=>{if(especial&&especial.tipo==="dia"&&!partida.terminada)return;empezarEspecial("dia",palabraDia());};
    raiz.querySelector("#psColaborativo").onclick=iniciarColaborativo;
    raiz.querySelector("#psTomarTeclado").onclick=()=>accionColaborativa("tomar");
    raiz.querySelector("#psSalirEquipo").onclick=salirColaborativo;
    raiz.querySelector("#psMic").onclick=()=>micActivo?pararMicrofono():activarMicrofono();
    const rechazarMicrofono=()=>{pararMicrofono();const aviso=raiz?.querySelector("#psMicAviso");if(aviso)aviso.hidden=true;};
    raiz.querySelector("#psVozNo").onclick=rechazarMicrofono;
    raiz.querySelector("#psVozCerrar").onclick=rechazarMicrofono;
    raiz.querySelector("#psVozSi").onclick=async()=>{
      const aviso=raiz.querySelector("#psMicAviso"),si=raiz.querySelector("#psVozSi"),no=raiz.querySelector("#psVozNo");
      si.disabled=true;no.disabled=true;raiz.querySelector("#psVozPermiso").textContent=gyaT("Solicitando permiso para el micrófono…","Requesting microphone permission…");
      const ok=await activarMicrofono();
      if(!raiz||!aviso.isConnected||aviso.hidden)return;
      aviso.hidden=true;
      si.disabled=false;no.disabled=false;
      if(!ok)mensaje(gyaT("No se pudo activar el micrófono. Usá el teclado o tocá Activar micrófono para reintentar.","Couldn't turn on the microphone. Use the keyboard or tap Turn on microphone to retry."));
    };
    colocarMarcadores();
  }
  function colocarMarcadores(){
    if(!raiz)return;
    const game=raiz.querySelector(".ps-game"),play=raiz.querySelector(".ps-play"),entrada=raiz.querySelector(".ps-entrada");
    const reto=raiz.querySelector("#psReto"),stats=raiz.querySelector("#psStats"),mensaje=raiz.querySelector("#psMensaje");
    if(!game||!play||!entrada||!reto||!stats||!mensaje)return;
    if(horizontal()){entrada.insertBefore(reto,mensaje);entrada.insertBefore(stats,mensaje);}
    else{game.insertBefore(reto,play);game.insertBefore(stats,play);}
  }
  function revisarHorizontal(){
    if(!raiz)return;
    colocarMarcadores();
    if(!horizontal()){if(micActivo||micPidiendo)pararMicrofono();return;}
    if(avisoVisto||!raiz.querySelector("#psAyudaPanel")?.hidden||partida?.terminada)return;
    avisoVisto=true;raiz.querySelector("#psMicAviso").hidden=false;
  }
  function pintarMicrofono(){
    const b=raiz?.querySelector("#psMic");if(!b)return;
    b.classList.toggle("ps-mic-activo",micActivo);b.disabled=micPidiendo;
    b.setAttribute("aria-pressed",String(micActivo));
    b.textContent=micPidiendo?gyaT("🎙️ Permiso…","🎙️ Permission…"):!micActivo?gyaT("🎙️ Micrófono apagado · Activar","🎙️ Microphone off · Turn on"):micEscuchando?gyaT("🎙️ Escuchando…","🎙️ Listening…"):gyaT("🎙️ Conectando…","🎙️ Connecting…");
  }
  function pararMicrofono(){
    micActivo=false;micPidiendo=false;micEscuchando=false;micToken++;
    clearTimeout(micTimer);micTimer=null;
    const r=micRecon;micRecon=null;
    if(r){r.onend=null;r.onerror=null;r.onresult=null;try{r.abort();}catch(e){}}
    if(micStream){for(const t of micStream.getTracks())t.stop();micStream=null;}
    pintarMicrofono();
    if(raiz&&!partida?.terminada)iniciarMusicaJuego();
  }
  function escucharMicrofono(){
    if(!micActivo||!raiz||partida?.terminada||document.hidden||!horizontal())return;
    const Recon=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Recon){pararMicrofono();mensaje(gyaT("Este navegador no admite respuestas por voz.","This browser doesn't support voice answers."));return;}
    let r;try{r=new Recon();}catch(e){pararMicrofono();mensaje(gyaT("No pude abrir el reconocimiento de voz.","Couldn't open voice recognition."));return;}
    const sesion=micToken,inicio=performance.now();micRecon=r;
    r.lang=idiomaJuego()==="ru"?"ru-RU":idiomaJuego()==="en"?"en-US":"es-UY";r.continuous=true;r.interimResults=false;r.maxAlternatives=4;
    r.onstart=()=>{if(micRecon!==r)return;micEscuchando=true;pintarMicrofono();mensaje(gyaEn()?"Listening. Say a "+L()+"-letter word.":"Escuchando. Decí una palabra de "+NUM[L()]+" letras.");};
    r.onresult=e=>{
      if(micRecon!==r||!micActivo||partida?.terminada||animando)return;
      for(let i=e.resultIndex||0;i<e.results.length;i++){
        const resultado=e.results[i];if(!resultado?.isFinal)continue;
        const palabras=Array.from(resultado).map(x=>(RU()?String(x.transcript||"").toUpperCase().replace(/Ё/g,"Е").replace(/[^А-Я]/g,""):String(x.transcript||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z]/g,""))).filter(Boolean);
        const palabra=palabras.find(v=>v.length===L()&&(L()>5||VALIDAS().has(v)||S5().includes(v)))||palabras.find(v=>v.length===L())||palabras[0];
        if(!palabra)continue;
        if(palabra.length!==L()){mensaje(gyaEn()?"I heard “"+palabra+"”. Say a "+L()+"-letter word.":"Escuché «"+palabra+"». Decí una palabra de "+NUM[L()]+" letras.");continue;}
        if(L()===5&&!VALIDAS().has(palabra)&&!S5().includes(palabra)){mensaje("«"+palabra+"» no está en el diccionario. Probá otra palabra.");continue;}
        if(!puedoEscribir())continue;
        borrador=palabra;tablero();if(colaborativo)accionColaborativa("enviar");else enviar();
        if(partida?.terminada)pararMicrofono();
        break;
      }
    };
    r.onerror=e=>{if(micRecon!==r)return;
      if(["not-allowed","service-not-allowed","audio-capture","network"].includes(e.error)){
        pararMicrofono();mensaje(gyaEn()?"Couldn't use the microphone ("+e.error+"). Check the permission or your connection.":"No pude usar el micrófono ("+e.error+"). Revisá el permiso o la conexión.");
      }else if(e.error==="no-speech")mensaje(gyaT("No te escuché. Repetí la palabra.","I didn't hear you. Say the word again."));
    };
    r.onend=()=>{if(micRecon!==r)return;micRecon=null;micEscuchando=false;pintarMicrofono();
      if(micActivo&&sesion===micToken&&!partida?.terminada){
        clearTimeout(micTimer);micTimer=setTimeout(escucharMicrofono,performance.now()-inicio<1200?900:350);
      }
    };
    try{r.start();}catch(e){micRecon=null;pararMicrofono();mensaje(gyaT("No pude iniciar el micrófono. Tocá Activar micrófono para reintentar.","Couldn't start the microphone. Tap Turn on microphone to retry."));}
  }
  async function activarMicrofono(){
    if(micActivo||micPidiendo)return micActivo;
    if(!(window.SpeechRecognition||window.webkitSpeechRecognition)){mensaje("Este navegador no admite respuestas por voz. Usá el teclado.");return false;}
    micPidiendo=true;pintarMicrofono();const sesion=++micToken;
    try{
      let stream=null;
      if(navigator.mediaDevices?.getUserMedia){
        stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
      }
      if(sesion!==micToken||!raiz||partida?.terminada||!horizontal()){if(stream)for(const t of stream.getTracks())t.stop();return false;}
      micStream=stream;micPidiendo=false;micActivo=true;detenerMusicaJuego();pintarMicrofono();escucharMicrofono();return true;
    }catch(e){if(sesion!==micToken)return false;micPidiendo=false;pintarMicrofono();mensaje(gyaT("Permití el micrófono en Chrome o en la app para jugar hablando.","Allow the microphone in Chrome or the app to play by speaking."));return false;}
  }
  function ayuda(){const p=raiz.querySelector("#psAyudaPanel");const f=(l,c,t,raya)=>'<div class="ps-ejemplo"><span class="'+c+(raya?' ps-repetida':'')+'">'+l+'</span></div><span>'+t+'</span>';p.innerHTML='<div class="sf-panel ps-ayuda-corta"><img class="ps-panel-dibujo" src="'+ARTE("personaje")+'" alt="" draggable="false"><h3>¿Cómo se juega?</h3><p>Adiviná la palabra secreta escribiendo palabras completas. Cada nivel tiene menos intentos.</p><div class="ps-ayuda-ley">'+f("T","exacta","<b>Verde:</b> va en ese lugar")+f("A","presente","<b>Amarillo:</b> está, pero en otro lugar")+f("S","ausente","<b>Gris:</b> no está")+f("O","exacta","<b>Raya violeta:</b> hay otra O más",1)+'</div><p class="ps-ayuda-retos">⭐ Algunos niveles traen retos: repetir una palabra o ⏱ contrarreloj.</p><div class="sf-acciones" style="flex-direction:column;align-items:stretch;gap:8px"><button type="button" class="sf-principal">Entendido</button><button type="button" class="ps-duelo" data-ir="psDefensa" style="background:linear-gradient(135deg,#1E7BD8,#12A150);border-color:#ffffff55;min-height:44px;font-size:1rem;max-width:none;width:100%;margin:0">🌎 '+T3("Defendé tu país","Defend your country","Защити свою страну")+'</button><button type="button" class="ps-duelo" data-ir="psDuelo" style="min-height:44px;font-size:1rem;max-width:none;width:100%;margin:0">⚔️ '+T3("Jugá contra un amigo","Play against a friend","Играй с другом")+'</button></div></div>';p.hidden=false;p.querySelector("button").onclick=()=>{p.hidden=true;datos.ayudaVista=true;guardar();revisarHorizontal();revisarRacha();};
    /* 25/12/2026 (Gonzalo: «que Defendé tu país y Jugá contra un amigo salgan en el popup; adentro solo el colaborativo, así entra sin scroll»). */
    p.querySelectorAll("[data-ir]").forEach(b=>b.onclick=()=>{p.hidden=true;datos.ayudaVista=true;guardar();const d=raiz.querySelector("#"+b.dataset.ir);if(d)d.click();});}
  /* Salvavidas de racha (Gonzalo, 11/11/2026): la racha cuenta los días seguidos sacando al menos una
     palabra. Si ayer no jugó (se cortó por un solo día), al abrir se ofrece salvarla por 500 monedas,
     uno por semana. Si la racha sigue viva pero hoy todavía no sacó ninguna, se avisa que se corta hoy. */
  const SALVAVIDAS_PRECIO=500,semanaDe=d=>Math.floor((d+3)/7);
  function revisarRacha(){
    if(!raiz||!partida||duelo||colaborativo||colaborativoLobby)return;
    const hoy=indiceDia(),p=raiz.querySelector("#psAyudaPanel");
    if(datos.racha>0&&datos.ultimoGanado===hoy-2&&datos.salvavidasOfrecido!==hoy&&p){
      datos.salvavidasOfrecido=hoy;guardar();
      const usado=datos.salvavidasSemana===semanaDe(hoy);
      p.innerHTML=gyaEn()?'<div class="sf-panel"><h3>🛟 Your streak was broken!</h3><p>You didn\'t solve any word yesterday and your <b>'+datos.racha+'-day</b> streak was broken.</p><p class="ps-salva-txt">'+(usado?'You already used this week\'s lifesaver: the streak starts over.':'Save it with a lifesaver for <b>'+SALVAVIDAS_PRECIO+' 🪙</b>? There\'s one per week.')+'</p><div class="sf-acciones">'+(usado?'<button type="button" class="sf-principal" data-r="no">Got it</button>':'<button type="button" class="sf-principal" data-r="si">🛟 Save it · '+SALVAVIDAS_PRECIO+' 🪙</button><button type="button" data-r="no" style="background:#3A2650;border:1px solid #FFFFFF22">No, start over</button>')+'</div></div>':'<div class="sf-panel"><h3>🛟 ¡Se cortó tu racha!</h3><p>Ayer no sacaste ninguna palabra y se cortó tu racha de <b>'+datos.racha+' día'+(datos.racha===1?'':'s')+'</b>.</p><p class="ps-salva-txt">'+(usado?'Ya usaste el salvavidas de esta semana: la racha vuelve a empezar.':'¿La salvás con un salvavidas por <b>'+SALVAVIDAS_PRECIO+' 🪙</b>? Hay uno por semana.')+'</p><div class="sf-acciones">'+(usado?'<button type="button" class="sf-principal" data-r="no">Entendido</button>':'<button type="button" class="sf-principal" data-r="si">🛟 Salvarla · '+SALVAVIDAS_PRECIO+' 🪙</button><button type="button" data-r="no" style="background:#3A2650;border:1px solid #FFFFFF22">No, empezar de nuevo</button>')+'</div></div>';
      p.hidden=false;
      p.querySelector(".sf-acciones").onclick=e=>{const b=e.target.closest("button[data-r]");if(!b)return;
        if(b.dataset.r==="si"){
          let monedas=0,infinitas=false;try{monedas=meta.monedas;infinitas=recursosInfinitosGonzalo();}catch(x){}
          if(!infinitas&&monedas<SALVAVIDAS_PRECIO){p.querySelector(".ps-salva-txt").textContent=gyaT("No te alcanzan las monedas: el salvavidas cuesta "+SALVAVIDAS_PRECIO+" 🪙.","Not enough coins: the lifesaver costs "+SALVAVIDAS_PRECIO+" 🪙.");return;}
          try{gastarMonedas(SALVAVIDAS_PRECIO);}catch(x){}
          datos.ultimoGanado=hoy-1;datos.salvavidasSemana=semanaDe(hoy);guardar();p.hidden=true;estadisticas();
          mensaje(gyaEn()?"🛟 Streak saved! Solve a word today to keep it going: "+datos.racha+" day"+(datos.racha===1?"":"s")+".":"🛟 ¡Racha salvada! Sacá una palabra hoy para que siga: "+datos.racha+" día"+(datos.racha===1?"":"s")+".");return;}
        p.hidden=true;estadisticas();};
      return;
    }
    if(datos.racha>0&&datos.ultimoGanado===hoy-1)mensaje(gyaEn()?"🔥 Your "+datos.racha+"-day streak ends today: solve a word to keep it going.":"🔥 Tu racha de "+datos.racha+" día"+(datos.racha===1?"":"s")+" se corta hoy: sacá una palabra para que siga.");
  }
  function mostrarEstadisticas(){const p=raiz.querySelector("#psAyudaPanel");p.innerHTML='<div class="sf-panel"><img class="ps-panel-dibujo ps-chico" src="'+ARTE("stats")+'" alt="" draggable="false"><h3>'+gyaT("Estadísticas","Stats")+'</h3><p id="psResumen"></p><div id="psDistribucion" class="ps-distribucion"></div><div class="sf-acciones"><button type="button" class="sf-principal">Cerrar</button></div></div>';p.querySelector("#psResumen").textContent=gyaEn()?`Played: ${datos.jugadas} · Won: ${datos.ganadas} · Streak: ${rachaActual()} · Best: ${datos.mejorRacha}`:`Jugadas: ${datos.jugadas} · Ganadas: ${datos.ganadas} · Racha: ${rachaActual()} · Mejor: ${datos.mejorRacha}`;const d=p.querySelector("#psDistribucion");for(let i=0;i<6;i++){const fila=document.createElement("div");fila.textContent=gyaEn()?`${i+1} ${i?"tries":"try"}: ${datos.distribucion[i]||0}`:`${i+1} intento${i?"s":""}: ${datos.distribucion[i]||0}`;d.appendChild(fila);}p.hidden=false;p.querySelector("button").onclick=()=>p.hidden=true;}
  function mensaje(txt){if(raiz)raiz.querySelector("#psMensaje").textContent=txt;}
  function estadisticas(){const s=raiz.querySelector("#psStats");const bd=raiz.querySelector("#psDia");if(bd){const hecho=datos.dia&&datos.dia.dia===indiceDia()&&datos.dia.partida.terminada;bd.textContent=hecho?"🗓️ "+(datos.dia.partida.gano?"✅ "+datos.dia.partida.intentos.length+"/6":gyaT("❌ hoy","❌ today")):gyaT("🗓️ Del día","🗓️ Daily");bd.classList.toggle("ps-dia-hecho",!!hecho);}s.innerHTML=gyaEn()?`${ico("racha")}Streak: ${rachaActual()}${datos.racha>0&&datos.ultimoGanado===indiceDia()-1?" · ⚠️ ends today!":""} · Best: ${datos.mejorRacha} · Won: ${datos.ganadas}`:`${ico("racha")}Racha: ${rachaActual()}${datos.racha>0&&datos.ultimoGanado===indiceDia()-1?" · ⚠️ ¡se corta hoy!":""} · Mejor: ${datos.mejorRacha} · Ganadas: ${datos.ganadas}`;const r=raiz.querySelector("#psReto"),n=partida.intentos.length,reps=partida.repeticiones||0;r.textContent=gyaEn()?(especial?(especial.tipo==="dia"?"🗓️ Word of the day · same for everyone · 6 tries":"🤝 Challenge from "+especial.de+" · 6 tries"):duelo?"👥 Duel · 6 tries":reps?`Level ${partida.nivel} · Challenge: ${n<reps?`${n?`Repeat ${partida.intentos[0].palabra}`:"Type the first word you think of"} ${reps-n} ${reps-n===1?"time":"times"} · then ${partida.max-reps} tries left`:`Now guess · you have ${partida.max-n} tries left`}`:conReloj()?`Level ${partida.nivel} · ⏱ Beat the clock: free first letter · ${segReloj()} s per try · ${partida.max} tries`:`Level ${partida.nivel} · ${L()>5?"✨ "+L()+" letters · ":""}${partida.max} tries`):especial?(especial.tipo==="dia"?"🗓️ Palabra del día · igual para todos · 6 intentos":"🤝 Desafío de "+especial.de+" · 6 intentos"):duelo?"👥 Duelo · 6 intentos":reps?`Nivel ${partida.nivel} · Reto: ${n<reps?`${n?`Repetí ${partida.intentos[0].palabra}`:"Escribí la primera palabra que pensás"} ${reps-n} ${reps-n===1?"vez":"veces"} · después quedan ${partida.max-reps} intentos`:`Ahora adiviná · te quedan ${partida.max-n} intentos`}`:conReloj()?`Nivel ${partida.nivel} · ⏱ Contrarreloj: primera letra de regalo · ${segReloj()} s por intento · ${partida.max} intentos`:`Nivel ${partida.nivel} · ${L()>5?"✨ "+L()+" letras · ":""}${partida.max} intentos`;raiz.querySelector("#psTablero").setAttribute("aria-label",gyaEn()?`Board of ${partida.max} tries`:`Tablero de ${partida.max} intentos`);}
  function teclado(repetidas){const t=raiz.querySelector("#psTeclado");t.replaceChildren();const estado={};for(const x of partida.intentos)for(let i=0;i<x.palabra.length;i++){const k=x.palabra[i],e=x.colores[i];if(!estado[k]||({ausente:0,presente:1,exacta:2})[e]>({ausente:0,presente:1,exacta:2})[estado[k]])estado[k]=e;}for(const fila of (RU()?["ЙЦУКЕНГШЩЗХЪ","ФЫВАПРОЛДЖЭ","ЯЧСМИТЬБЮ"]:["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"])){const d=document.createElement("div");d.className="ps-teclado-fila";for(const l of fila){const b=document.createElement("button");b.type="button";b.textContent=l;b.className=(estado[l]||"")+(repetidas.has(l)?" ps-repetida":"");b.setAttribute("aria-label","Letra "+l);if(repetidas.has(l)){b.title="Hay otra "+l+" más en la palabra";b.setAttribute("aria-description",b.title);}b.onclick=()=>tecla(l);d.appendChild(b);}t.appendChild(d);}}
  function tablero(){if(conReloj()&&!partida.terminada){const a=filaArr();if(a[0]!==partida.objetivo[0]){a[0]=partida.objetivo[0];fijar(a);}if(cursor===0)cursor=null;}fijarPistas();pintarPista();const repetidas=letrasRepetidas(partida.intentos,partida.objetivo),t=raiz.querySelector("#psTablero");t.replaceChildren();t.style.maxWidth=L()>5?(L()===6?"318px":"360px"):"";t.classList.toggle("ps-largo",L()>5);for(let fila=0;fila<partida.max;fila++){const d=document.createElement("div");d.className="ps-fila";if(L()!==5)d.style.gridTemplateColumns="repeat("+L()+",1fr)";const jugada=partida.intentos[fila],texto=jugada?.palabra||(fila===partida.intentos.length&&!partida.terminada?borrador:"");const actual=!jugada&&fila===partida.intentos.length&&!partida.terminada,arr=actual?filaArr():null,marca=actual?(cursor!=null?cursor:arr.indexOf(" ")):-1;
          for(let i=0;i<L();i++){const celda=document.createElement("span");celda.className="ps-celda"+(jugada?" "+jugada.colores[i]:"")+(actual&&i===marca?" ps-cursor":"");celda.textContent=jugada?.tiempo?(i===0?"⏱":""):(texto[i]||"").trim();if(actual&&((i===0&&conReloj())||esPista(i)))celda.classList.add("ps-regalada");
            if(jugada?.tiempo)celda.setAttribute("aria-label","se acabó el tiempo");
            else if(jugada){
              const repetida=rayasFila(jugada,partida.objetivo).has(i);
              if(repetida)celda.classList.add("ps-repetida");
              celda.setAttribute("aria-label",texto[i]+": "+(jugada.colores[i]==="exacta"?"lugar correcto":jugada.colores[i]==="presente"?"va en otro lugar":"no está o sobra")+(repetida?", raya violeta: hay otra "+texto[i]+" más":""));
              if(repetida)celda.title="Raya violeta: hay otra "+texto[i]+" en la palabra";
            }
            if(actual){celda.classList.add("ps-tocable");celda.onclick=()=>{if(partida.terminada||animando||!puedoEscribir())return;cursor=i;tablero();};}d.appendChild(celda);}t.appendChild(d);}teclado(repetidas);estadisticas();pintarEquipo();final();}
  /* Palabra del día y desafío a un amigo (11/11/2026, lo que coincidieron Claude y ChatGPT para que vuelvan:
     «un desafío del día fácil de compartir» y «el final invita a jugar otra»). Las dos son una partida aparte,
     con 6 intentos, sin pista ni ficha y sin tocar el nivel; la del día es la misma para todos y suma a la racha.
     El desafío viaja en el link (?reto=…, la palabra va codificada para que no se lea a simple vista). */
  let especial=null;
  /* El link se lee al cargar: Extensiones borra la dirección antes de abrir el juego. */
  const LINK0=(()=>{try{const q=new URLSearchParams(location.search);return{reto:q.get("reto"),dia:q.get("dia")};}catch(e){return{};}})();
  const EMOJI={exacta:"🟩",presente:"🟨",ausente:"⬛"};
  const filasEmoji=p=>p.intentos.map(j=>(j.colores||[]).map(c=>EMOJI[c]||"⬛").join("")).join("\n");
  const miNombre=()=>{try{return String((typeof perfil!=="undefined"&&perfil&&perfil.nombre)||"Un amigo").slice(0,14);}catch(e){return "Un amigo";}};
  const b64=t=>btoa(unescape(encodeURIComponent(t))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
  function codigoReto(w,n){try{return b64(JSON.stringify({w:[...w].reverse().join(""),d:miNombre(),n}));}catch(e){return "";}}
  function leerReto(c){try{const j=JSON.parse(decodeURIComponent(escape(atob(String(c).replace(/-/g,"+").replace(/_/g,"/")))));const w=String(j.w||"").split("").reverse().join("").toUpperCase();
    if(!/^[A-ZÑА-Я]{5,7}$/.test(w)||!esSecreta(w))return null;return{w,de:String(j.d||"Un amigo").replace(/[<>&"]/g,"").slice(0,14)||"Un amigo",n:Math.max(0,Math.min(7,Number(j.n)||0))};}catch(e){return null;}}
  const linkCon=extra=>linkJuego()+"&"+extra;
  function compartirTexto(txt){try{if(navigator.share){navigator.share({text:txt}).catch(()=>{});return;}}catch(e){}try{window.open("https://wa.me/?text="+encodeURIComponent(txt),"_blank");}catch(e){}}
  function textoReto(){const n=partida.gano?partida.intentos.length:0;
    return gyaT("🤝 Te desafío en Palabra Secreta: "+(n?"la saqué en "+n+" intento"+(n===1?"":"s"):"no la pude sacar")+". ¿Me ganás con la misma palabra?\n","🤝 I challenge you at Secret Word: "+(n?"I got it in "+n+" "+(n===1?"try":"tries"):"I couldn't get it")+". Can you beat me with the same word?\n")+filasEmoji(partida)+"\n👉 "+linkCon("reto="+codigoReto(partida.objetivo,n));}
  function textoDia(){const d=new Date();return "🗓️ Palabra del día "+d.getDate()+"/"+(d.getMonth()+1)+" · "+(partida.gano?partida.intentos.length+"/6":"X/6")+"\n"+filasEmoji(partida)+gyaT("\n¿Me ganás? 👉 ","\nCan you beat me? 👉 ")+linkCon("dia=1");}
  function empezarEspecial(tipo,w,extra){
    if(!raiz||duelo||colaborativo||colaborativoLobby)return;
    especial={tipo,...(extra||{})};
    if(tipo==="dia"){const hoy=indiceDia();if(!(datos.dia&&datos.dia.dia===hoy&&datos.dia.partida&&datos.dia.partida.objetivo===w))datos.dia={dia:hoy,partida:nueva(w)};partida=datos.dia.partida;guardar();}
    else partida=nueva(w);
    borrador="";cursor=null;const ay=raiz.querySelector("#psAyudaPanel");if(ay)ay.hidden=true;tablero();
    if(!partida.terminada)mensaje(gyaEn()?(tipo==="dia"?"🗓️ Word of the day: it's the same for everyone today. Good luck!":"🤝 "+especial.de+" challenged you: "+(especial.n?"got it in "+especial.n+" "+(especial.n===1?"try":"tries")+". Can you beat them?":"couldn't get it. Can you?")):(tipo==="dia"?"🗓️ Palabra del día: hoy es la misma para todos. ¡Suerte!":"🤝 "+especial.de+" te desafió: "+(especial.n?"la sacó en "+especial.n+" intento"+(especial.n===1?"":"s")+". ¿Le ganás?":"no la pudo sacar. ¿Vos sí?")));
  }
  function salirEspecial(){especial=null;iniciarNivel();tablero();mensaje("");}
  function finalEspecial(c,p,ocultar){
    const n=partida.intentos.length,mio=partida.gano?n:0;
    if(especial.tipo==="dia")p.textContent=gyaEn()?(partida.gano?"🗓️ You solved the word of the day in "+n+" "+(n===1?"try":"tries")+"!":"🗓️ Not today. The word of the day was "+partida.objetivo+"."):(partida.gano?"🗓️ ¡Sacaste la palabra del día en "+n+" intento"+(n===1?"":"s")+"!":"🗓️ Hoy no salió. La palabra del día era "+partida.objetivo+".");
    else{const suyo=especial.n,res=gyaEn()?(mio&&(!suyo||mio<suyo)?"You beat "+especial.de+"! 🏆":mio&&mio===suyo?"You tied with "+especial.de+"!":suyo?especial.de+" beat you this time.":"Neither of you got it."):(mio&&(!suyo||mio<suyo)?"¡Le ganaste a "+especial.de+"! 🏆":mio&&mio===suyo?"¡Empataron con "+especial.de+"!":suyo?especial.de+" te ganó esta vez.":"Ninguno de los dos la sacó.");
      p.textContent=gyaEn()?(partida.gano?"You got it in "+n+" "+(n===1?"try":"tries"):"You missed it: it was "+partida.objetivo)+" · "+especial.de+": "+(suyo?suyo+" "+(suyo===1?"try":"tries"):"didn't get it")+". "+res:(partida.gano?"La sacaste en "+n+" intento"+(n===1?"":"s"):"No la sacaste: era "+partida.objetivo)+" · "+especial.de+": "+(suyo?suyo+" intento"+(suyo===1?"":"s"):"no la sacó")+". "+res;}
    const cerrar=document.createElement("button");cerrar.type="button";cerrar.className="ps-final-x";cerrar.setAttribute("aria-label","Ver el tablero");cerrar.textContent="✕";cerrar.onclick=ocultar;c.appendChild(cerrar);
    const comp=document.createElement("button");comp.type="button";comp.className="ps-foto-compartir";
    comp.textContent=especial.tipo==="dia"?gyaT("📲 Compartir la del día","📲 Share today's word"):gyaT("🤝 Desafiá a otro amigo","🤝 Challenge another friend");comp.onclick=()=>compartirTexto(especial.tipo==="dia"?textoDia():textoReto());c.appendChild(comp);
    const volver=document.createElement("button");volver.type="button";volver.innerHTML=ico("extra")+gyaT("Volver a mi nivel ","Back to my level ")+datos.nivel;volver.onclick=salirEspecial;c.appendChild(volver);
  }
  /* Prueba privada de un anuncio recompensado: rayitos ficticios, no toca Fichas ni meta. */
  const pruebaRayoClave="gya_prueba_rayo_gonzalo_20261205_v1",pruebaRayoPartidas=new WeakMap();
  function pruebaRayoPermitida(){
    try{return typeof esGonzalo==="function"&&esGonzalo()&&!!window.GYAAdsNativeProvider&&!!window.GYAAds&&
      window.top===window&&!window.GyaTV?.activo("ext")&&!window.GyaTV?.activo("ruleta")&&!document.documentElement.classList.contains("tele-modo")&&
      !/Android TV|GoogleTV|Smart-TV|HbbTV|Tizen|webOS/i.test(navigator.userAgent)&&!duelo&&!especial&&!colaborativo;}catch(_){return false;}
  }
  function anuncioFinPalabra(){
    if(pruebaRayoPermitida()&&!partida.gano){
      try{if(localStorage.getItem(pruebaRayoClave)!=="ok"){
        if(!pruebaRayoPartidas.has(partida))pruebaRayoPartidas.set(partida,{n:2,busy:false,msg:"Perdiste un rayo ficticio. Mirá un anuncio de prueba para recuperarlo."});
        return; // No intersticial simultáneo con esta prueba voluntaria.
      }}catch(_){}
    }
    window.GYAAds?.complete("palabra-secreta",partida);
  }
  function pintarPruebaRayo(c){
    if(!pruebaRayoPermitida()||partida.gano)return;
    const actual=partida,t=pruebaRayoPartidas.get(actual);if(!t)return;
    const panel=document.createElement("div");panel.style.cssText="background:#392d19;border:1px solid #e5ba42;border-radius:12px;padding:9px;margin:8px 0;color:#ffe36b;text-align:center";
    const titulo=document.createElement("strong");titulo.textContent="Prueba Gonzalo · rayos ficticios";
    const saldo=document.createElement("div");saldo.style.cssText="font-size:22px;font-weight:800;margin:5px";
    const mensaje=document.createElement("div");mensaje.style.cssText="font-size:12px;margin:5px 0";
    mensaje.setAttribute("aria-live","polite");
    const b=document.createElement("button");b.type="button";b.style.cssText="width:100%;background:#ffdc53;color:#302200;border-radius:9px;padding:10px;font-weight:800";
    function pintar(){saldo.textContent="⚡".repeat(t.n)+" · "+t.n+"/3";mensaje.textContent=t.msg;b.hidden=t.n===3;b.disabled=t.busy;b.textContent=t.busy?"Solicitando anuncio…":"▶ Ver anuncio de prueba y recuperar 1 rayo";}
    b.onclick=async()=>{
      if(t.busy||t.n!==2||partida!==actual||!pruebaRayoPermitida())return;
      if(!window.GYAAds.ready()){t.msg="Android no conectó el puente. Rayos: 2/3.";pintar();return;}
      t.busy=true;t.msg="Esperando confirmación de AdMob…";pintar();
      try{
        const ok=await window.GYAAds.reward();
        if(ok===true&&pruebaRayoPermitida()&&partida===actual){
          t.n=3;t.msg="✅ AdMob confirmó la recompensa. Recuperaste 1 rayo: 2 → 3.";
          try{localStorage.setItem(pruebaRayoClave,"ok");}catch(_){}
        }else{t.msg="No hubo recompensa confirmada. Conservás 2/3 rayos ficticios.";}
      }catch(_){t.msg="No se confirmó la recompensa. Conservás 2/3 rayos ficticios.";}
      finally{t.busy=false;pintar();if(raiz&&partida===actual&&!panel.isConnected)final();}
    };
    panel.append(titulo,saldo,mensaje,b);pintar();c.appendChild(panel);
  }
  function final(){
    const f=raiz.querySelector("#psFinal");
    f.replaceChildren();f.hidden=!partida.terminada;
    if(!partida.terminada)return;
    if(partida.gano&&!duelo&&!colaborativo){try{window.DonaRosa&&DonaRosa.ganoPalabra&&DonaRosa.ganoPalabra();}catch(e){}}
    /* Al cerrar el popup se puede revisar el tablero y continuar desde ahí. */
    const c=document.createElement("div");c.className="ps-final-caja";f.appendChild(c);
    const ocultar=()=>{
      f.hidden=true;const m=raiz.querySelector("#psMensaje");
      m.innerHTML='<button type="button" class="ps-reabrir">🏁 Ver resultado</button>';
      m.querySelector("button").onclick=()=>{f.hidden=false;m.textContent="";};
      const continuar=f.querySelector(".ps-continuar");
      if(continuar){const seguir=document.createElement("button");seguir.type="button";seguir.className="ps-reabrir ps-siguiente";
        seguir.textContent=colaborativo?continuar.textContent:partida.gano?`Siguiente nivel ${datos.nivel}`:`Otra palabra del nivel ${datos.nivel}`;
        seguir.onclick=continuar.onclick;m.append(" ",seguir);}
    };
    f.onclick=e=>{if(e.target===f&&!duelo)ocultar();};
    const dib=document.createElement("img");dib.className="ps-final-dibujo";dib.src=ARTE(partida.gano?"gano":"perdio");dib.alt="";dib.draggable=false;dib.style.maxHeight="min(15vh,120px)";c.appendChild(dib);
    const p=document.createElement("p");
    if(enIdioma()){const n=partida.intentos.length,t=n===1?"try":"tries";
      p.textContent=colaborativo?(partida.gano?`You found it together in ${n} ${t}! The word was ${partida.objetivo}.`:`Not this time. The word was ${partida.objetivo}.`):partida.gano?`You found it in ${n} ${t}! The word was ${partida.objetivo}.${duelo?"":` You moved up to level ${datos.nivel}.`}`:`The word was ${partida.objetivo}. You stay on level ${partida.nivel}.`;}
    else p.textContent=colaborativo?(partida.gano?`¡La encontraron entre los dos en ${partida.intentos.length} intento${partida.intentos.length===1?"":"s"}! La palabra era ${partida.objetivo}.`:`Esta vez no salió. La palabra era ${partida.objetivo}.`):partida.gano?`¡La encontraste en ${partida.intentos.length} intento${partida.intentos.length===1?"":"s"}! La palabra era ${partida.objetivo}.${duelo?"":` Pasaste al nivel ${datos.nivel}.`}`:`La palabra era ${partida.objetivo}. Seguís en el nivel ${partida.nivel}.`;
    c.appendChild(p);
    if(duelo)return;
    if(colaborativo){
      const cerrar=document.createElement("button");cerrar.type="button";cerrar.textContent="Ver el tablero";cerrar.onclick=ocultar;c.appendChild(cerrar);
      if(colaborativo.host){const otra=document.createElement("button");otra.type="button";otra.className="ps-continuar";otra.textContent=gyaT("Otra palabra juntos","Another word together");otra.onclick=()=>{colaborativo.ronda++;colaborativo.editor="host";colaborativo.control++;colaborativo.revision++;colaborativo.pendiente=null;iniciarNivel();mensaje("");tablero();publicarEquipo("");};c.appendChild(otra);}
      else{const aviso=document.createElement("p");aviso.textContent=gyaT("Tu compañero puede iniciar otra palabra juntos.","Your partner can start another word together.");c.appendChild(aviso);}
      const salir=document.createElement("button");salir.type="button";salir.textContent="Salir del colaborativo";salir.onclick=salirColaborativo;c.appendChild(salir);return;
    }
    /* Vista del tablero final tal cual quedó, con sus casillas y colores originales. */
    const vista=raiz.querySelector("#psTablero").cloneNode(true);
    vista.removeAttribute("id");vista.classList.add("ps-final-tablero");
    vista.style.cssText="width:min(100%,210px);max-width:210px;margin:3px auto 9px;gap:3px";
    vista.querySelectorAll(".ps-fila").forEach(fila=>{fila.style.gap="3px";fila.querySelectorAll(".ps-celda").forEach(celda=>{celda.classList.remove("ps-tocable","ps-cursor");celda.onclick=null;celda.style.fontSize="clamp(.7rem,2.7vw,1.05rem)";});});
    c.appendChild(vista);
    if(especial){finalEspecial(c,p,ocultar);return;}
    pintarPruebaRayo(c);
    fotoParaCompartir();
    const cerrar=document.createElement("button");cerrar.type="button";cerrar.className="ps-final-x";cerrar.setAttribute("aria-label","Ver el tablero");cerrar.textContent="✕";cerrar.onclick=ocultar;c.appendChild(cerrar);
    const compartir=document.createElement("button");compartir.type="button";compartir.className="ps-foto-compartir";compartir.textContent="📲 Compartir foto";compartir.onclick=compartirWhatsApp;c.appendChild(compartir);
    const reto=document.createElement("button");reto.type="button";reto.className="ps-reto-btn";reto.textContent="🤝 Desafiá a un amigo con esta palabra";reto.onclick=()=>compartirTexto(textoReto());c.appendChild(reto);
    window.GyaReferral?.attach(reto,"palabra-secreta");
    const copiar=document.createElement("button");copiar.type="button";copiar.textContent="Copiar resultado";copiar.onclick=compartirResultado;c.appendChild(copiar);
    const jugar=document.createElement("button");jugar.type="button";jugar.className="ps-continuar";jugar.innerHTML=ico("extra")+(partida.gano?`Jugar nivel ${datos.nivel}`:`Otra palabra del nivel ${datos.nivel}`);jugar.onclick=siguienteNivel;c.appendChild(jugar);
  }
  /* Elegir casillero (03/11/2026, Gonzalo: "dejame seleccionar el casillero para poner la letra"): tocando un
     casillero de la fila que estás escribiendo, la próxima letra va ahí. Los vacíos quedan como espacio. */
  /* 💡 Pista (Gonzalo, 11/11): en todos los niveles; la primera de cada palabra es gratis y las siguientes cuestan
     300 monedas. Pone en su lugar una letra que todavía no tenías en verde y queda fija en cada fila (como la letra
     regalada del contrarreloj). No hay pistas en duelo ni en colaborativo. */
  const PISTA_PRECIO=300;
  const esPista=i=>!!(partida&&!duelo&&!especial&&!colaborativo&&partida.pistas&&partida.pistas.includes(i));
  function fijarPistas(){if(!partida||partida.terminada||duelo||colaborativo||!partida.pistas||!partida.pistas.length)return;
    const a=filaArr();let cambio=false;partida.pistas.forEach(i=>{if(a[i]!==partida.objetivo[i]){a[i]=partida.objetivo[i];cambio=true;}});if(cambio)fijar(a);if(cursor!=null&&esPista(cursor))cursor=null;}
  function pintarPista(){const b=raiz&&raiz.querySelector("#psPista");if(!b||!partida)return;const n=(partida.pistas||[]).length;
    b.hidden=!!(duelo||especial||colaborativo);b.disabled=!!partida.terminada;b.textContent=n?"💡 "+PISTA_PRECIO+"🪙":"💡 Pista";b.title=n?"Otra pista: "+PISTA_PRECIO+" monedas":"Pista gratis";}
  function usarPista(){
    if(!raiz||!partida||partida.terminada||duelo||especial||colaborativo||animando)return;
    const conocidas=new Set(partida.pistas||[]);if(conReloj())conocidas.add(0);
    partida.intentos.forEach(j=>(j.colores||[]).forEach((c,i)=>{if(c==="exacta")conocidas.add(i);}));
    const libres=[...Array(L()).keys()].filter(i=>!conocidas.has(i));
    if(!libres.length){mensaje(gyaT("💡 Ya tenés todas las letras en su lugar.","💡 You already have all the letters in place."));return;}
    if((partida.pistas||[]).length){
      let monedas=0,infinitas=false;try{monedas=meta.monedas;infinitas=recursosInfinitosGonzalo();}catch(e){}
      if(!infinitas&&monedas<PISTA_PRECIO){mensaje("💡 Otra pista cuesta "+PISTA_PRECIO+" monedas y no te alcanzan.");return;}
      if(!confirm(gyaT("¿Usar otra pista por "+PISTA_PRECIO+" monedas?","Use another hint for "+PISTA_PRECIO+" coins?")))return;
      try{gastarMonedas(PISTA_PRECIO);}catch(e){}
    }
    const i=libres[Math.floor(Math.random()*libres.length)];
    partida.pistas=(partida.pistas||[]).concat(i);guardar();
    tablero();mensaje(gyaEn()?"💡 Letter "+(i+1)+" is "+partida.objetivo[i]+".":"💡 La letra "+(i+1)+" es "+partida.objetivo[i]+".");
  }
  const filaArr=()=>[...borrador.padEnd(L()," ")].slice(0,L());
  const fijar=arr=>{borrador=arr.join("").replace(/\s+$/,"");};
  function ponerLetra(l){const arr=filaArr();let i=cursor!=null&&cursor<L()?cursor:arr.indexOf(" ");if(i<0)return false;arr[i]=l;fijar(arr);
    let sig=-1;for(let k=1;k<=L();k++){const j=(i+k)%L();if(arr[j]===" "){sig=j;break;}}cursor=sig>=0?sig:null;return true;}
  function borrarLetra(){const arr=filaArr();if(cursor!=null&&arr[cursor]!==" "&&!esPista(cursor)){arr[cursor]=" ";fijar(arr);return;}
    const desde=cursor!=null?cursor-1:L()-1;for(let k=desde;k>=0;k--)if(arr[k]!==" "&&!esPista(k)){arr[k]=" ";cursor=k;fijar(arr);return;}}
  function tecla(valor){if(!raiz||partida.terminada||animando||!puedoEscribir())return;if(valor==="Backspace"){borrarLetra();tablero();if(colaborativo)accionColaborativa("borrador");return;}if(valor==="Enter"){enviar();return;}const l=valor.toUpperCase().replace(/Ё/g,"Е");if((RU()?/^[А-Я]$/:/^[A-Z]$/).test(l)&&ponerLetra(l)){tablero();if(colaborativo)accionColaborativa("borrador");if(typeof tac==="function")tac();}}
  let validando=false;
  function enviar(ya){if(colaborativo&&ya!=="equipo"&&ya!=="equipo-validado"){if(puedoEscribir())accionColaborativa("enviar");return;}if(!raiz||partida.terminada||animando||validando)return;if(borrador.length!==L()||/\s/.test(borrador)){mensaje("Escribí "+NUM[L()]+" letras.");return;}try{window.DonaRosa&&DonaRosa.jugoPalabra&&DonaRosa.jugoPalabra();}catch(e){}
    if(L()>5&&ya!==true&&ya!=="equipo-validado"){const w=borrador,sesion=colaborativo,validada=partida;validando=true;mensaje("Buscando en el diccionario…");valeLarga(w).then(ok=>{if(!raiz||partida!==validada||colaborativo!==sesion)return;validando=false;if(borrador!==w)return;if(!ok){mensaje("Esa palabra no está en el diccionario.");if(colaborativo)publicarEquipo("Esa palabra no está en el diccionario.");return;}mensaje("");enviar(colaborativo?"equipo-validado":true);if(colaborativo)publicarEquipo(raiz.querySelector("#psMensaje").textContent);});return;}
    if(L()===5&&borrador!==partida.objetivo&&!VALIDAS().has(borrador)&&!S5().includes(borrador)){mensaje("Esa palabra no está en el diccionario.");return;}if(!duelo&&partida.repeticiones&&partida.intentos.length>0&&partida.intentos.length<partida.repeticiones&&borrador!==partida.intentos[0].palabra){mensaje(`Tenés que repetir ${partida.intentos[0].palabra} ${partida.repeticiones-partida.intentos.length} ${partida.repeticiones-partida.intentos.length===1?"vez":"veces"} más.`);return;}/* Cada palabra gasta 1 ficha al primer intento; los duelos, la del día y los desafíos no gastan. */if(!duelo&&!especial&&!partida.cobrada){const actual=partida,equipo=colaborativo,palabra=borrador;if(window.Fichas&&!Fichas.usar("palabra-secreta",()=>{if(raiz&&partida===actual&&colaborativo===equipo&&borrador===palabra)enviar(equipo?"equipo":undefined);})){if(equipo)mensaje("Se necesita una ficha de quien creó la sala para enviar la palabra.");return;}partida.cobrada=true;guardar();}const colores=evaluar(borrador,partida.objetivo);const jugada={palabra:borrador,colores};partida.intentos.push(jugada);borrador="";cursor=null;partida.gano=jugada.palabra===partida.objetivo;partida.terminada=partida.gano||partida.intentos.length>=partida.max;if(partida.terminada&&!duelo)anuncioFinPalabra();if(partida.terminada&&especial&&especial.tipo==="dia"&&partida.gano){/* La del día cuenta para la racha (no para el nivel). */const hoy=indiceDia();datos.racha=datos.ultimoGanado===hoy?datos.racha:datos.ultimoGanado===hoy-1?datos.racha+1:1;datos.mejorRacha=Math.max(datos.mejorRacha,datos.racha);datos.ultimoGanado=hoy;}if(partida.terminada&&!duelo&&!especial){datos.jugadas++;if(partida.gano){datos.ganadas++;datos.distribucion[partida.intentos.length-1]=(datos.distribucion[partida.intentos.length-1]||0)+1;const hoy=indiceDia();datos.racha=datos.ultimoGanado===hoy?datos.racha:datos.ultimoGanado===hoy-1?datos.racha+1:1;datos.mejorRacha=Math.max(datos.mejorRacha,datos.racha);datos.ultimoGanado=hoy;datos.nivel=partida.nivel+1;if(typeof objSumar==="function")objSumar("palabraDiaria",1);if(typeof logroDesbloquear==="function"){logroDesbloquear("palabraPrimera");if(partida.intentos.length<=2)logroDesbloquear("palabraRapida");if(datos.racha>=7)logroDesbloquear("palabraRacha");}}else datos.racha=0;}if(!duelo)guardar();if(typeof bip==="function")bip(partida.gano?900:500,.09);mensaje("");tablero();if(colaborativo){colaborativo.revision++;publicarEquipo("");}if(partida.terminada&&micActivo)pararMicrofono();if(duelo)progresoDuelo();const ultima=raiz.querySelectorAll(".ps-fila")[partida.intentos.length-1];if(!matchMedia("(prefers-reduced-motion: reduce)").matches){animando=true;ultima.querySelectorAll(".ps-celda").forEach((c,i)=>{c.style.animationDelay=i*.12+"s";c.classList.add("voltear");});const t=++token;setTimeout(()=>{if(t===token)animando=false;},850);}try{if(typeof vibrar==="function")vibrar(20);}catch(e){}}
  function textoCompartir(){/* Sin revelar la palabra: WhatsApp muestra la tarjeta del juego. */return`🟩 Palabra Secreta ${duelo?"duelo":"nivel "+partida.nivel}: ${partida.gano?"la saqué en "+partida.intentos.length+"/"+partida.max+" ✅":"no la saqué ❌"}`;}
  async function compartirResultado(){const txt=textoCompartir()+gyaT("\n¿Me ganás? 👉 ","\nCan you beat me? 👉 ")+linkJuego();try{await navigator.clipboard.writeText(txt);mensaje(gyaT("Resultado copiado. ¡Compartilo!","Result copied. Share it!"));}catch(e){const a=document.createElement("textarea");a.value=txt;document.body.appendChild(a);a.select();const ok=document.execCommand("copy");a.remove();mensaje(ok?gyaT("Resultado copiado. ¡Compartilo!","Result copied. Share it!"):gyaT("No se pudo copiar el resultado.","Couldn't copy the result."));}}
  /* Link corto (ps.html): WhatsApp muestra una tarjeta chica de Palabra Secreta y abre el juego directo. */
  function linkJuego(){try{return location.origin+location.pathname.replace(/[^/]*$/,"")+"ps.html?v=2";}catch(e){return"https://girayadivina.com/ps.html?v=2";}}
  /* Foto final: reproduce todas las filas, letras y colores (5, 6 o 7 letras) usando las mismas casillas del juego. */
  async function armarFotoResultado(juego){
    const repetidas=letrasRepetidas(juego.intentos,juego.objetivo),columnas=juego.objetivo.length,separacion=14,lado=Math.min(150,Math.floor((960-(columnas-1)*separacion)/columnas));
    const altoTablero=juego.max*lado+(juego.max-1)*separacion,inicioY=272;
    const lienzo=document.createElement("canvas");lienzo.width=1080;lienzo.height=inicioY+altoTablero+195;
    const g=lienzo.getContext("2d");
    const fondo=g.createLinearGradient(0,0,0,lienzo.height);fondo.addColorStop(0,"#432060");fondo.addColorStop(1,"#160B24");
    g.fillStyle=fondo;g.fillRect(0,0,lienzo.width,lienzo.height);
    g.textAlign="center";g.textBaseline="middle";
    g.fillStyle="#F5B301";g.font='800 72px "Archivo Black",sans-serif';g.fillText("PALABRA SECRETA",540,76);
    g.fillStyle="#F6EFE2";g.font="700 39px system-ui,sans-serif";
    g.fillText("Nivel "+juego.nivel+" · "+juego.intentos.length+" de "+juego.max+" intentos",540,150);
    g.fillStyle=juego.gano?"#37D6C0":"#F5B301";g.font='800 48px "Archivo Black",sans-serif';
    g.fillText(juego.gano?"¡PALABRA ENCONTRADA!":"¡INTENTOS AGOTADOS!",540,219);
    const nombres=["casilla","verde","amarilla","gris"];
    const imagenes=await Promise.all(nombres.map(nombre=>new Promise(resolve=>{const imagen=new Image();imagen.onload=()=>resolve(imagen);imagen.onerror=()=>resolve(null);imagen.src=ARTE(nombre);})));
    const sprites=Object.fromEntries(nombres.map((nombre,i)=>[nombre,imagenes[i]]));
    const x0=(lienzo.width-(columnas*lado+(columnas-1)*separacion))/2;
    for(let fila=0;fila<juego.max;fila++){
      const jugada=juego.intentos[fila];
      for(let i=0;i<columnas;i++){
        const color=jugada?.colores[i],nombre=color==="exacta"?"verde":color==="presente"?"amarilla":color==="ausente"?"gris":"casilla";
        const x=x0+i*(lado+separacion),y=inicioY+fila*(lado+separacion),sprite=sprites[nombre];
        if(sprite)g.drawImage(sprite,x,y,lado,lado);
        else{g.fillStyle=nombre==="verde"?"#248467":nombre==="amarilla"?"#BB8A1D":nombre==="gris"?"#4A3A66":"#271839";g.fillRect(x,y,lado,lado);}
        if(jugada){
          if(rayasFila(jugada,juego.objetivo).has(i)){
            g.fillStyle="#C24FFF";g.fillRect(x+lado*.24,y+lado*.12,lado*.52,Math.max(4,lado*.055));
            g.strokeStyle="#4F0A78";g.lineWidth=1.5;g.strokeRect(x+lado*.24,y+lado*.12,lado*.52,Math.max(4,lado*.055));
          }
          g.fillStyle=color==="presente"?"#3A2400":"#FFFFFF";
          g.font='800 '+Math.floor(lado*.52)+'px "Archivo Black",sans-serif';
          g.fillText(jugada.palabra[i]||"",x+lado/2,y+lado/2+3);
        }
      }
    }
    g.fillStyle="#F5B301";g.font='800 51px "Archivo Black",sans-serif';g.fillText(gyaT("La palabra era: ","The word was: ")+juego.objetivo,540,inicioY+altoTablero+71);
    g.fillStyle="#F6EFE2";g.font="600 32px system-ui,sans-serif";g.fillText(gyaT("Girá y Adiviná · Palabra Secreta","Girá y Adiviná · Secret Word"),540,inicioY+altoTablero+137);
    if(juego.intentos.some(j=>rayasFila(j,juego.objetivo).size)){g.fillStyle="#E3BDFF";g.font="600 24px system-ui,sans-serif";g.fillText(gyaT("Raya violeta: hay otra más de esa letra","Purple line: there's one more of that letter"),540,inicioY+altoTablero+175);}
    return new Promise(resolve=>lienzo.toBlob(resolve,"image/png"));
  }
  function fotoParaCompartir(){
    if(!partida||!partida.terminada)return Promise.resolve(null);
    if(fotoGuardadaPartida!==partida){fotoGuardadaPartida=partida;fotoGuardadaPromesa=armarFotoResultado(partida).catch(()=>null);}
    return fotoGuardadaPromesa;
  }
  async function compartirWhatsApp(){
    const boton=raiz?.querySelector("#psFinal .ps-final-caja button.ps-foto-compartir");
    try{
      const foto=await fotoParaCompartir();if(!foto)throw new Error("No se pudo generar la imagen");
      const texto=textoCompartir()+gyaT("\n¿Me ganás? 👉 ","\nCan you beat me? 👉 ")+linkJuego();
      if(typeof File==="function"&&typeof navigator.share==="function"){
        const archivo=new File([foto],"palabra-secreta.png",{type:"image/png"});
        try{
          if(!navigator.canShare||navigator.canShare({files:[archivo]})){await navigator.share({files:[archivo],text:texto});return;}
        }catch(e){if(e?.name==="AbortError")return;}
      }
      /* Sin Web Share con archivos (por ejemplo, PC): guardar la foto para adjuntarla en WhatsApp. */
      const url=URL.createObjectURL(foto),a=document.createElement("a");
      a.href=url;a.download="palabra-secreta.png";document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
      if(boton)boton.textContent="Foto guardada · adjuntala en WhatsApp";
    }catch(e){if(boton)boton.textContent=gyaT("No se pudo crear la foto","Couldn't create the photo");}
  }
  /* Una sala cooperativa continúa la partida del anfitrión. El anfitrión valida
     las jugadas y guarda su progreso; el invitado conserva su partida individual.
     Un solo teclado compartido evita mezclar dos respuestas al mismo tiempo. */
  const ladoEquipo=()=>colaborativo?.host?"host":"guest";
  function puedoEscribir(){
    const c=colaborativo;
    if(!c)return !colaborativoLobby;
    return c.listo&&!c.salio&&Date.now()-c.recibido<12000&&c.editor===ladoEquipo()&&!c.esperando&&!validando;
  }
  function pintarEquipo(){
    if(!raiz)return;
    const c=colaborativo,z=raiz.querySelector("#psEquipo");if(!z)return;
    z.hidden=!c;
    raiz.querySelector(".ps-online").hidden=!!c||duelo;
    if(!c)return;
    const conectado=!c.salio&&Date.now()-c.recibido<12000;
    const nombre=String(Duelo.rivalActual()?.nombre||"Tu compañero").slice(0,30);
    raiz.querySelector("#psEquipoEstado").textContent=gyaEn()?(c.salio?nombre+" left. You can leave co-op and continue your own game.":!c.listo?"Receiving your partner's board…":!conectado?"Waiting for connection with "+nombre+"…":partida.terminada?"🤝 Game shared with "+nombre:c.editor===ladoEquipo()?"🤝 With "+nombre+" · You have the keyboard. You both see what you type.":"🤝 "+nombre+" has the keyboard. You can take it to help."):(c.salio?nombre+" salió. Podés salir del colaborativo y seguir tu partida.":!c.listo?"Recibiendo el tablero de tu compañero…":!conectado?"Esperando conexión con "+nombre+"…":partida.terminada?"🤝 Partida compartida con "+nombre:c.editor===ladoEquipo()?"🤝 Con "+nombre+" · Vos tenés el teclado. Ambos ven lo que escribís.":"🤝 "+nombre+" tiene el teclado. Podés tomarlo para ayudar.");
    const tomar=raiz.querySelector("#psTomarTeclado");
    tomar.hidden=c.editor===ladoEquipo()||partida.terminada;
    tomar.disabled=!c.listo||!conectado||c.esperando||validando;
    raiz.querySelector("#psEnviar").disabled=!puedoEscribir()||partida.terminada;
    raiz.querySelector("#psBorrar").disabled=!puedoEscribir()||partida.terminada;
    pintarProponer();
    raiz.querySelectorAll("#psTeclado button").forEach(b=>b.disabled=!puedoEscribir()||partida.terminada);
    if(c.editor!==ladoEquipo())raiz.querySelectorAll(".ps-cursor").forEach(el=>el.classList.remove("ps-cursor"));
  }
  /* Proponer: el que tiene el teclado le pregunta al otro antes de mandar; si dice que sí, se manda sola. */
  function pintarProponer(){
    const b=raiz?.querySelector("#psProponer");if(!b)return;
    const c=colaborativo;b.hidden=!c||!puedoEscribir()||partida.terminada;
    b.disabled=!c||borrador.length!==L()||borrador.includes(" ")||!!(c&&c.propuesta===borrador);
    b.textContent=c&&c.propuesta&&c.propuesta===borrador?"⏳ Esperando…":"💡 Proponer";
  }
  function proponerPalabra(){
    const c=colaborativo;if(!c||!puedoEscribir()||borrador.length!==L()||borrador.includes(" "))return;
    c.propuesta=borrador;Duelo.proponer(borrador);pintarProponer();
    mensaje("💡 Le preguntaste a "+String(Duelo.rivalActual()?.nombre||"tu compañero")+" si manda "+borrador+".");
  }
  function votoRecibido(palabra,si,quien){
    const c=colaborativo;if(!c||!raiz)return;
    if(c.propuesta===palabra)c.propuesta=null;
    if(si&&puedoEscribir()&&borrador===palabra&&!partida.terminada){mensaje("✅ "+quien+" dijo que sí: ¡va "+palabra+"!");enviar();}
    else mensaje(si?"✅ "+quien+" dijo que sí a "+palabra+".":"❌ "+quien+" prefiere otra palabra que "+palabra+". Hablenlo en el chat 💬");
    pintarEquipo();
  }
  function publicarEquipo(aviso=null){
    const c=colaborativo;if(!c?.host||!raiz)return;
    if(aviso!==null)c.aviso=aviso;
    const estado={objetivo:partida.objetivo,nivel:partida.nivel,max:partida.max,repeticiones:partida.repeticiones||0,
      intentos:partida.intentos.map(x=>x.tiempo?{palabra:"",colores:[...x.colores],tiempo:true}:{palabra:x.palabra,colores:[...x.colores]}),terminada:partida.terminada,gano:partida.gano};
    const contenido={partida:estado,borrador,editor:c.editor,control:c.control,ronda:c.ronda,ack:c.ack,validando,aviso:c.aviso||""};
    const firma=JSON.stringify(contenido);if(firma!==c.firma){c.firma=firma;c.revision++;}
    Duelo.enviarRonda({tipo:"ps-equipo",sesion:c.sesion,revision:c.revision,...contenido});
    pintarEquipo();
  }
  function accionColaborativa(accion){
    const c=colaborativo;if(!c||!c.listo||c.salio)return;
    if(accion!=="tomar"&&!puedoEscribir())return;
    const m={tipo:"ps-equipo",accion,sesion:c.sesion,ronda:c.ronda,control:c.control,n:partida.intentos.length,seq:++c.seq,texto:borrador};
    if(c.host)aplicarAccionEquipo(m,"host");
    else{c.pendiente=m;c.esperando=accion!=="borrador";Duelo.enviarProgreso(m);pintarEquipo();}
  }
  function aplicarAccionEquipo(m,lado){
    const c=colaborativo;if(!c?.host||!m||m.sesion!==c.sesion)return;
    if(lado==="guest"){
      if(!Number.isSafeInteger(m.seq)||m.seq<1||m.seq<=c.ack){publicarEquipo();return;}
      c.ack=m.seq;
    }
    if(m.ronda!==c.ronda||m.control!==c.control||m.n!==partida.intentos.length||partida.terminada||validando){publicarEquipo();return;}
    if(m.accion==="tomar"){
      c.editor=lado;c.control++;cursor=null;pararMicrofono();mensaje("");tablero();publicarEquipo("");return;
    }
    if(c.editor!==lado){publicarEquipo();return;}
    if(!["borrador","enviar"].includes(m.accion)||typeof m.texto!=="string"||m.texto.length>L()||!/^[A-Z ]*$/.test(m.texto)){publicarEquipo();return;}
    borrador=m.texto;
    if(m.accion==="borrador"){mensaje("");tablero();publicarEquipo("");return;}
    if(animando){publicarEquipo(gyaT("Esperá a que termine de mostrarse la jugada.","Wait for the move to finish showing."));return;}
    enviar("equipo");
    publicarEquipo(raiz.querySelector("#psMensaje").textContent);
  }
  function estadoEquipoValido(m){
    const p=m?.partida;
    return m?.tipo==="ps-equipo"&&typeof m.sesion==="string"&&m.sesion.length<100&&Number.isSafeInteger(m.revision)&&m.revision>0&&
      Number.isSafeInteger(m.control)&&Number.isSafeInteger(m.ronda)&&Number.isSafeInteger(m.ack)&&["host","guest"].includes(m.editor)&&
      p&&typeof p.objetivo==="string"&&esSecreta(p.objetivo)&&Number.isInteger(p.nivel)&&p.nivel>0&&Number.isInteger(p.max)&&p.max>=3&&p.max<=6&&
      [0,3,4].includes(p.repeticiones)&&Array.isArray(p.intentos)&&p.intentos.length<=p.max&&p.intentos.every(x=>typeof x.palabra==="string"&&((x.tiempo&&x.palabra==="")||(x.palabra.length===p.objetivo.length&&/^[A-Z]+$/.test(x.palabra))))&&
      typeof m.borrador==="string"&&m.borrador.length<=p.objetivo.length&&/^[A-Z ]*$/.test(m.borrador);
  }
  function recibirEstadoEquipo(m){
    const c=colaborativo;if(!c||c.host||!estadoEquipoValido(m)||(c.sesion&&m.sesion!==c.sesion)||m.revision<c.revision)return;
    c.recibido=Date.now();c.salio=false;
    if(c.pendiente&&m.ack>=c.pendiente.seq){c.pendiente=null;c.esperando=false;}
    if(c.listo&&m.revision===c.revision){pintarEquipo();return;}
    const mismaFila=c.ronda===m.ronda&&partida.intentos.length===m.partida.intentos.length;
    const conservar=c.pendiente?.accion==="borrador"&&c.control===m.control&&m.editor==="guest"&&mismaFila;
    c.sesion=m.sesion;c.control=m.control;c.ronda=m.ronda;c.editor=m.editor;c.revision=m.revision;c.listo=true;
    validando=!!m.validando;
    const p=m.partida,intentos=p.intentos.map(x=>x.tiempo?{palabra:"",colores:Array(p.objetivo.length).fill("ausente"),tiempo:true}:{palabra:x.palabra,colores:evaluar(x.palabra,p.objetivo)});
    const gano=intentos.some(x=>x.palabra===p.objetivo);
    partida={...p,intentos,gano,terminada:gano||intentos.length>=p.max};
    if(!conservar){borrador=m.borrador;cursor=null;}
    if(!mismaFila||c.editor!=="guest"){c.pendiente=null;c.esperando=false;}
    tablero();if(m.aviso)mensaje(String(m.aviso).slice(0,200));else mensaje("");
    if(partida.terminada)pararMicrofono();
  }
  function pulsoEquipo(){
    const c=colaborativo;if(!c||!raiz)return;
    if(c.host)publicarEquipo();
    else{
      Duelo.enviarProgreso({tipo:"ps-equipo",accion:"sincronizar",sesion:c.sesion});
      if(c.pendiente)Duelo.enviarProgreso(c.pendiente);
    }
    pintarEquipo();
  }
  function detenerEquipo(){
    const c=colaborativo;if(!c)return;
    clearInterval(c.timer);colaborativo=null;validando=false;
    if(typeof Duelo!=="undefined")Duelo.salir();
  }
  function salirColaborativo(){
    const c=colaborativo;if(!c)return;
    const eraHost=c.host,previo=c.borradorSolo;
    pararMicrofono();detenerEquipo();token++;animando=false;
    if(!eraHost){iniciarNivel();borrador=previo;}
    cursor=null;
    raiz.querySelector("#psEnviar").disabled=false;raiz.querySelector("#psBorrar").disabled=false;
    tablero();mensaje(gyaT("Saliste del colaborativo. Podés seguir tu partida individual.","You left co-op. You can continue your own game."));
  }
  function iniciarColaborativo(){
    if(duelo||colaborativo||colaborativoLobby||typeof Duelo==="undefined")return;if(especial){especial=null;iniciarNivel();}
    pararMicrofono();const borradorSolo=borrador;colaborativoLobby=true;
    Duelo.mostrarLobby("Palabra Secreta","palabra-colaborativa",{
      titulo:gyaT("Jugar colaborativo","Play co-op"),sub:gyaT("Una palabra · Un tablero · Entre los dos","One word · One board · Between you two"),
      frase:gyaT("te invita a ayudarle en","invites you to help them in"),detalle:gyaT("Creá una sala para pedir ayuda con <b>tu partida actual</b>, o unite a la de otra persona. Comparten las letras, los colores y los intentos. Pueden pasarse el teclado para completar y enviar la palabra.","Create a room to ask for help with <b>your current game</b>, or join someone else's. You share the letters, colors and tries. You can pass the keyboard to complete and send the word."),
      onCancelar:()=>{colaborativoLobby=false;Duelo.salir();},
      onListo:host=>{
        if(!raiz)return;
        colaborativoLobby=false;token++;animando=false;
        if(host&&partida.terminada)iniciarNivel();
        colaborativo={host,borradorSolo,sesion:host?crypto.randomUUID():null,ronda:1,control:1,editor:"host",seq:0,ack:0,revision:0,recibido:Date.now(),listo:host,pendiente:null,esperando:false,salio:false};
        raiz.querySelector("#psAyudaPanel").hidden=true;
        Duelo.onRondaRecibida(recibirEstadoEquipo);
        Duelo.onProgresoRival(m=>{
          if(!colaborativo||m?.tipo!=="ps-equipo")return;
          if(colaborativo.host){
            if(m.accion==="sincronizar"){colaborativo.recibido=Date.now();colaborativo.salio=false;publicarEquipo();}
            else if(m.sesion===colaborativo.sesion){colaborativo.recibido=Date.now();aplicarAccionEquipo(m,"guest");}
          }
        });
        Duelo.onRivalSeFue(()=>{if(colaborativo){colaborativo.salio=true;pararMicrofono();pintarEquipo();mensaje(gyaT("Tu compañero salió de la sala.","Your partner left the room."));}});
        colaborativo.timer=setInterval(pulsoEquipo,2000);
        Duelo.activarChat();Duelo.actualizarBadge("🤝 en equipo");Duelo.onVoto(votoRecibido);
        tablero();pulsoEquipo();
      }
    });
  }

  /* Duelo 1 vs 1: los dos adivinan la MISMA palabra (no la del día).
     Puntos = 7 − intentos si la encontrás (0 si no): gana quien la saca en menos intentos. */
  const ptsDuelo=()=>partida.gano?7-partida.intentos.length:0;
  /* Los colores de cada fila viajan sin letras ("epaae": exacta/presente/ausente), así el rival
     ve cómo venís sin que le sirva de pista. Gonzalo, 11/11/2026 (después del duelo Claude–ChatGPT). */
  const filasColores=()=>partida.intentos.map(x=>x.colores.map(c=>c[0]).join(""));
  const filaOk=f=>typeof f==="string"&&/^[epa]{4,7}$/.test(f);
  const miniFila=f=>'<i class="ps-mini">'+[...f].map(c=>'<i class="ps-m-'+c+'"></i>').join("")+'</i>';
  /* Liga 1 vs 1: duplicar sólo la geometría y los colores, nunca las letras,
     las palabras escritas ni el teclado del rival. Los mensajes ya existentes
     llevan únicamente los estados e/p/a de cada casilla confirmada. */
  let ligaPsRival=null;
  function limpiarVistaLigaPS(){
    const wrap=raiz?.querySelector(".lg-ps-compartida"),propio=raiz?.querySelector("#psTablero");
    if(wrap&&propio){wrap.before(propio);wrap.remove();}
    ligaPsRival=null;
  }
  function vistaLigaPS(){
    if(!raiz||!duelo||!Duelo.esLigaReal?.())return;
    const propio=raiz.querySelector("#psTablero");if(!propio)return;
    let wrap=raiz.querySelector(".lg-ps-compartida");
    if(!wrap){
      wrap=document.createElement("div");wrap.className="lg-ps-compartida";
      wrap.innerHTML='<section class="lg-ps-propio"><b class="lg-oculto-titulo"></b></section><section class="lg-ps-rival"><b class="lg-oculto-titulo"></b><div class="lg-ps-cuadricula" aria-hidden="true"></div><small class="lg-oculto-estado" role="status"></small></section>';
      propio.before(wrap);wrap.firstElementChild.appendChild(propio);
      wrap.firstElementChild.querySelector("b").textContent=gyaT("Vos","You");
      const rival=wrap.querySelector(".lg-ps-rival");
      rival.querySelector("b").textContent=String(Duelo.rivalActual()?.nombre||gyaT("Rival","Opponent")).slice(0,40);
      rival.setAttribute("aria-label",gyaT("Tablero del rival, letras ocultas","Opponent board, hidden letters"));
    }
    const rival=wrap.querySelector(".lg-ps-rival"),grid=rival.querySelector(".lg-ps-cuadricula");
    const filas=ligaPsRival?.filas||[],n=ligaPsRival?.n||0;
    const frag=document.createDocumentFragment(),color={e:"exacta",p:"presente",a:"ausente"};
    for(let j=0;j<6;j++){const row=document.createElement("div");row.className="lg-ps-fila";for(let i=0;i<5;i++){
      const celda=document.createElement("span");celda.className="ps-celda"+(filas[j]?.[i]?" "+color[filas[j][i]]:"");row.appendChild(celda);
    }frag.appendChild(row);}
    grid.replaceChildren(frag);
    const estado=ligaPsRival?.gano?gyaT("¡Encontró la palabra!","Word found!"):n===6?gyaT("Sin intentos","Out of tries"):gyaT(n+"/6 intentos",n+"/6 tries");
    rival.querySelector("small").textContent=estado;
  }
  function estadoLigaPS(p){
    const n=Number(p?.n);if(!Number.isInteger(n)||n<0||n>6)return null;
    const fs=Array.isArray(p.filas)?p.filas.slice(0,6):[];
    if(fs.length!==n||fs.some(f=>typeof f!=="string"||!/^[epa]{5}$/.test(f)))return null;
    return {n,gano:p.gano===true&&n>0&&fs[n-1]==="eeeee",filas:fs};
  }
  function badgeRival(p){
    if(Duelo.esLigaReal?.()){
      const estado=estadoLigaPS(p);if(!estado||estado.n<(ligaPsRival?.n||0))return;
      ligaPsRival=estado;Duelo.actualizarBadge((estado.gano?"✓ ":"")+estado.n+"/6");vistaLigaPS();return;
    }
    Duelo.actualizarBadge((p.gano?"✓ ":"")+(Number(p.n)||0)+"/6");
    const b=document.getElementById("dlBadgeValor"),fs=Array.isArray(p.filas)?p.filas.filter(filaOk):[];
    if(b&&fs.length)b.insertAdjacentHTML("beforeend",miniFila(fs[fs.length-1]));
  }
  /* Tarjeta final: los dos tableros de colores lado a lado y en cuántos intentos la sacó cada uno. */
  function tablerosDuelo(fr){
    const col=(quien,gano,n,filas)=>'<div class="ps-dl-col"><b>'+quien+'</b><small>'+(gano?gyaEn()?"in "+n+" "+(n===1?"try":"tries"):"en "+n+" intento"+(n===1?"":"s"):gyaT("no la encontró","didn't find it"))+'</small>'+filas.map(miniFila).join("")+'</div>';
    const r=Duelo.rivalActual&&Duelo.rivalActual(),nom=String((r&&r.nombre)||"Rival").replace(/[&<>"]/g,"");
    const suyo=fr?col(nom,fr.valor>0,Number(fr.n)||(fr.valor>0?7-fr.valor:6),Array.isArray(fr.filas)?fr.filas.filter(filaOk):[]):'<div class="ps-dl-col"><b>'+nom+'</b><small>jugando…</small></div>';
    return '<div class="ps-dl-tabs">'+col("Vos",partida.gano,partida.intentos.length,filasColores())+suyo+'</div>';
  }
  function progresoDuelo(){
    Duelo.enviarProgreso({n:partida.intentos.length,gano:partida.gano,filas:filasColores()});
    if(partida.terminada){
      Duelo.enviarFinal({valor:ptsDuelo(),n:partida.intentos.length,filas:filasColores()});
      setTimeout(()=>Duelo.mostrarResultado({valor:ptsDuelo()},{etiqueta:gyaT("puntos: 7 − intentos (0 si no la encontrás)","points: 7 − tries (0 if you don't find it)"),extra:extraDuelo,onVolver:()=>{const volverDef=defEnDuelo&&defOn;duelo=false;idiomaDuelo=null;defEnDuelo=false;defOn=false;window.gyaDueloDef=null;if(raiz){limpiarVistaLigaPS();iniciarNivel();tablero();mensaje("");if(volverDef)defRanking();}}}),900);
    }
  }
  function iniciarDuelo(){
    if(colaborativo||colaborativoLobby)return;especial=null;
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby(gyaT("Palabra Secreta","Secret Word"),"palabra",{frase:defOn?T3("te desafía a defender su país en","challenges you to defend your country in","вызывает тебя защитить свою страну в"):undefined,detalle:gyaT("Los dos adivinan la <b>misma palabra</b>, cada uno en su tablero. Gana el que la descubre en <b>menos intentos</b>.","You both guess the <b>same word</b>, each on your own board. Whoever finds it in <b>fewer tries</b> wins."),onListo:soyHost=>{
      const arrancar=(w,lang,bilingue=false)=>{if(!raiz)return;limpiarVistaLigaPS();idiomaDuelo=lang;duelo=true;partida=nueva(w);borrador="";cursor=null;Duelo.mostrarBadge();Duelo.actualizarBadge("0/6");raiz.querySelector("#psAyudaPanel").hidden=true;tablero();vistaLigaPS();mensaje(bilingue?gyaT("👥 Duelo bilingüe: mismo significado, cada uno en su idioma.","👥 Bilingual duel: same meaning, each in their own language."):gyaT("👥 Duelo: misma palabra para los dos.","👥 Duel: same word for both players."));};
      Duelo.onProgresoRival(p=>{if(p&&typeof p==="object")badgeRival(p);});
      const local=RU()?"ru":enIdioma()?"en":"es",rival=Duelo.rivalActual?.(),bilingue=!!(local!=="ru"&&rival?.bilingue&&rival.idioma!==local&&typeof PS_PARES_BILINGUES!=="undefined"&&PS_PARES_BILINGUES.length);
      const empezar=async(w,lang,bi)=>{const rz=raiz;if(lang!=="es"&&!await cargarEn()){if(raiz===rz)mensaje(gyaT("No se pudo cargar el diccionario inglés. Volvé a intentar.","Could not load the English dictionary. Try again."));return;}if(raiz===rz&&raiz)arrancar(w,lang,bi);};
      defEnDuelo=false;defFinTxt="";const ronda=x=>{if(!defOn){Duelo.enviarRonda(x);return;}let ya=false;const env=id=>{if(ya)return;ya=true;Duelo.enviarRonda(id?{...x,dm:id}:x);};defStart(null,env);setTimeout(()=>env(null),3500);};if(soyHost){if(bilingue){const idx=Math.floor(Math.random()*PS_PARES_BILINGUES.length),par=PS_PARES_BILINGUES[idx],w=par[local==="en"?1:0];ronda({palabra:w,idioma:local,par:idx,bilingue:1});empezar(w,local,true);}else{const w=elegirPalabra();ronda({palabra:w,idioma:local});empezar(w,local,false);}}
      else Duelo.onRondaRecibida(d=>{if(defOn&&d&&typeof d.dm==="string"&&/^[0-9a-f-]{36}$/.test(d.dm))defStart(d.dm);if(d?.bilingue===1&&Number.isInteger(d.par)&&typeof PS_PARES_BILINGUES!=="undefined"&&PS_PARES_BILINGUES[d.par]){empezar(PS_PARES_BILINGUES[d.par][local==="en"?1:0],local,true);return;}if(typeof d?.palabra==="string"&&/^[A-ZÑА-Я]{5}$/.test(d.palabra))empezar(d.palabra,d.idioma==="en"?"en":d.idioma==="es"?"es":d.idioma==="ru"?"ru":local,false);});
    }});
  }
  function abrir(contenedor){if(enIdioma()&&typeof PALABRA_SECRETAS_EN==="undefined"){cargarEn().then(()=>{if(contenedor.isConnected)abrirJuego(contenedor);});return;}abrirJuego(contenedor);}
  function abrirJuego(contenedor){salir();raiz=contenedor;avisoVisto=false;iniciarNivel();pantalla();tablero();relojUlt=0;relojFila=-1;relojInt=setInterval(relojTic,200);document.addEventListener("visibilitychange",alVisibilidad);window.addEventListener("resize",revisarHorizontal);iniciarMusicaJuego();ayuda();
    try{const rc=LINK0.reto,dq=LINK0.dia;LINK0.reto=LINK0.dia=null;
      if(rc||dq){
        const r=rc&&leerReto(rc);if(r)setTimeout(()=>empezarEspecial("reto",r.w,{de:r.de,n:r.n}),300);else if(dq)setTimeout(()=>empezarEspecial("dia",palabraDia()),300);}}catch(e){}}
  /* Al salir (Gonzalo, 11/11/2026): un cartel con botones, una vez por día y solo con racha, para que vuelva.
     Aparece en el inicio o en el menú de Extensiones, nunca encima de otro juego que se haya abierto. */
  function avisoSalida(){
    try{const hoy=indiceDia(),n=datos.racha;if(n<=0||datos.avisoSalida===hoy)return;
      const gano=datos.ultimoGanado===hoy,riesgo=datos.ultimoGanado===hoy-1;if(!gano&&!riesgo)return;
      setTimeout(()=>{
        if(raiz||document.querySelector(".ps-salida"))return;
        const sh=document.getElementById("extShell");
        if(sh&&!sh.hidden&&sh.dataset.juego)return; // abrió otro juego, sin depender del idioma
        datos.avisoSalida=hoy;guardar();
        const dias=k=>gyaEn()?k+" day"+(k===1?"":"s"):k+" día"+(k===1?"":"s");
        const c=document.createElement("div");c.className="ps-salida";c.setAttribute("role","dialog");c.setAttribute("aria-modal","true");
        c.innerHTML='<div class="ps-salida-caja"><img src="'+ARTE("racha")+'" alt="" draggable="false"><h3>'+(gano?gyaT("🔥 ¡Nos vemos mañana!","🔥 See you tomorrow!"):gyaT("⚠️ ¡No pierdas la racha!","⚠️ Don\'t lose your streak!"))+'</h3><p>'+(gyaEn()?(gano?"You have a <b>"+dias(n)+"</b> streak. Come back tomorrow to reach day <b>"+(n+1)+"</b>.":"Your <b>"+dias(n)+"</b> streak ends today if you don\'t solve a word."):(gano?"Llevás <b>"+dias(n)+"</b> de racha. Volvé mañana para llegar al día <b>"+(n+1)+"</b>.":"Tu racha de <b>"+dias(n)+"</b> se corta hoy si no sacás una palabra."))+'</p>'+
          '<button type="button" class="ps-salida-si" data-r="'+(gano?"ok":"jugar")+'">'+(gano?gyaT("Aceptar","OK"):gyaT("🎮 Volver a jugar","🎮 Play again"))+'</button><button type="button" class="ps-salida-no" data-r="'+(gano?"jugar":"ok")+'">'+(gano?gyaT("🎮 Jugar otra palabra","🎮 Play another word"):gyaT("Salir igual","Leave anyway"))+'</button></div>';
        c.addEventListener("click",e=>{const b=e.target.closest("button[data-r]");if(!b)return;c.remove();
          if(b.dataset.r==="jugar"&&window.Extensiones)Extensiones.abrirJuego("palabra-secreta");});
        document.body.appendChild(c);c.querySelector(".ps-salida-si").focus({preventScroll:true});
      },350);
    }catch(e){}
  }
  function salir(){pdCerrar();defOn=false;defEnDuelo=false;defMatch=null;window.gyaDueloDef=null;limpiarVistaLigaPS();const avisar=!!(raiz&&partida&&!duelo&&!colaborativo&&!especial);especial=null;clearInterval(relojInt);relojInt=null;detenerEquipo();pararMicrofono();token++;animando=false;if((duelo||colaborativoLobby)&&typeof Duelo!=="undefined")Duelo.salir();duelo=false;idiomaDuelo=null;colaborativoLobby=false;document.removeEventListener("visibilitychange",alVisibilidad);window.removeEventListener("resize",revisarHorizontal);detenerMusicaJuego();raiz=null;partida=null;borrador="";cursor=null;if(avisar)avisoSalida();}
  /* ===== 🌎 Defendé tu país (21/12/2026, Gonzalo): misma lógica que en Pool Bar y Tutti Frutti.
     Ranking mundial de Palabra Secreta. Solo suma el DUELO GANADO (+100), jugado desde «Defendé tu país»
     (contra rivales online o con un amigo por link ?duelo=palabra&sala=…&def=1).
     Servidor: public.gya_ps_pais (top/join/start/finish), blindado como el de Pool: dueño del perfil,
     una partida por vez, mínimo 15 s, 40 por día y un solo ganador por partida. */
  const T3=(es,en,ru)=>{const l=typeof pilotoIdioma==="function"?pilotoIdioma():window.GYA_IDIOMA==="en"?"en":"es";return l==="ru"?ru:l==="en"?en:(window.gyaPtS?gyaPtS(es):es);};
  const PD_LS="gya_ps_pais",PD_DIA0=20808;
  const PD_AV_M=["avatar-01","avatar-03","avatar-05","avatar-07","avatar-09","avatar-11","avatar-13","avatar-15","avatar-18","avatar-21","avatar-33"],PD_AV_F=["avatar-02","avatar-04","avatar-06","avatar-08","avatar-10","avatar-12","avatar-14","avatar-16","avatar-17","avatar-19","avatar-20"];
  const PD_BOTS=[["Mica_Salto","UY","f",30,3],["Nacho.Mendoza","AR","m",28,3],["Sofi_Lima","PE","f",26,3],["Juanpi.Cali","CO","m",24,3],["Agus_Maldonado","UY","f",22,2],
    ["Martu.LaPlata","AR","f",20,2],["Diego_Guayaquil","EC","m",18,2],["Cata.Santiago","CL","f",16,2],["Emi_Monterrey","MX","m",14,2],["Vero.Maracaibo","VE","f",12,2],
    ["Pablo_Valencia","ES","m",10,2],["Bia.Río","BR","f",8,1],["Gabo_Asunción","PY","m",7,1],["Lau.Cochabamba","BO","f",5,1],["Isa_Panamá","PA","f",4,1]];
  let defOn=false,defMatch=null,defFinTxt="",defEnDuelo=false,defCapa=null;
  const pdEsc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pdNorm=x=>String(x||"").trim().replace(/\s+/g," ").toLowerCase();
  function pdDatos(){try{const d=JSON.parse(localStorage.getItem(PD_LS)||"null");if(d&&typeof d==="object")return d;}catch(_){}return {si:false,pts:0,partidas:0,ganadas:0};}
  function pdGuardar(d){try{localStorage.setItem(PD_LS,JSON.stringify(d));}catch(_){}}
  function pdApodo(){try{return String((typeof perfil!=="undefined"&&perfil&&perfil.nombre)||localStorage.getItem("gya_nombre")||"").trim().slice(0,40);}catch(_){return ""}}
  function pdAvatar(){try{return (typeof perfil!=="undefined"&&perfil&&perfil.avatar)||null;}catch(_){return null}}
  function pdPais(){try{return typeof paisOrigenActual==="function"?paisOrigenActual():"UY";}catch(_){return "UY"}}
  function pdBand(c){try{return /^[A-Z]{2}$/.test(String(c||""))&&typeof pilotoBandera==="function"?pilotoBandera(c):"🏳️";}catch(_){return "🏳️"}}
  const pdFmt=n=>Math.round(n).toLocaleString(T3("es-UY","en-US","ru-RU"));
  async function pdRpc(op,p){const supa=typeof obtenerSupa==="function"&&obtenerSupa();if(!supa)throw new Error("sin conexión");
    const r=await supa.rpc("gya_ps_pais",{p_op:op,p:Object.assign({token:typeof claveDispositivoSegura==="function"?claveDispositivoSegura():null,alias:pdApodo()},p||{})});
    if(r.error)throw r.error;return r.data;}
  /* Virtuales: sus victorias suben un poco cada día (nunca bajan) → el orden va cambiando. */
  function pdBots(){const d=Math.max(1,Math.floor(Date.now()/86400000)-PD_DIA0+1);
    return PD_BOTS.map(([nombre,pais,g,base,prom],i)=>{const h=((d*2654435761+i*40503)>>>0)%(prom+1),L=g==="m"?PD_AV_M:PD_AV_F;
      const F=window.gyaTemporada?gyaTemporada.frac():null;
      return {nombre,pais,avatar:L[(i*7+2)%L.length],pts:(F==null?base+d*prom+h:Math.round((base+6*prom)*F)+h)*100};});}
  async function pdSubir(d){const r=await pdRpc("join",{pais:pdPais(),avatar:pdAvatar(),oculto:!d.si});
    if(r&&r.ok){const k=pdDatos();k.pts=r.pts;k.partidas=r.partidas;k.ganadas=r.ganadas;pdGuardar(k);}return r;}
  /* 25/12/2026 (Gonzalo): temporada mensual — el ranking muestra los puntos del mes (gya_temporada); los virtuales arrancan de cero cada mes y Gonzalo ya no queda fijo. */
  async function pdLista(){let rem=[];try{const r=window.gyaTemporada?await gyaTemporada.top("ps"):await pdRpc("top",{});if(Array.isArray(r))rem=r;}catch(_){}
    const d=pdDatos(),ap=pdApodo(),apn=pdNorm(ap);
    const todos=pdBots().filter(b=>pdNorm(b.nombre)!==apn).concat(rem.filter(x=>pdNorm(x.apodo)!==apn).map(x=>({nombre:String(x.apodo),pais:x.pais,avatar:x.avatar,pts:Number(x.pts)||0,real:true})));
    const yoR=rem.find(x=>pdNorm(x.apodo)===apn);
    if(d.si&&ap)todos.push({nombre:ap,pais:pdPais(),avatar:pdAvatar(),pts:yoR?Number(yoR.pts)||0:d.pts||0,yo:true});
    /* 25/12/2026 (Gonzalo: «no me sumes más puntos por ahora así me pueden pasar y poneme como rival», y «todo lo que diga Defendé que haga lo mismo»): Gonzalo fijo en 4900 (lo que mostraba ese día), lo ven todos y se lo puede invitar. */
    let gz=todos.find(x=>pdNorm(x.nombre)==="gonzalo");if(!gz){gz={nombre:"Gonzalo",pais:"UY",avatar:"avatar-22"};todos.push(gz);}
    if(!window.gyaTemporada)gz.pts=4900;else gz.pts=gz.pts||0;if(!gz.yo)gz.real=true;
    return todos.sort((a,b)=>b.pts-a.pts||(a.yo?-1:b.yo?1:0));}
  function pdToast(t){let d=document.getElementById("psdToast");if(!d){d=document.createElement("div");d.id="psdToast";document.body.appendChild(d);}d.textContent=t;clearTimeout(pdToast.t);pdToast.t=setTimeout(()=>d.remove(),3500);}
  function pdError(e){const m=String(e&&e.message||"");return /otro jugador|reservado/i.test(m)?T3("Ese nombre ya es de otro jugador. Cambiá tu nombre en el perfil para entrar al ranking.","That name belongs to another player. Change your profile name to join the ranking.","Это имя уже занято. Смени имя в профиле."):T3("No se pudo conectar con el ranking. Probá de nuevo.","Couldn't connect to the ranking. Try again.","Не удалось подключиться к рейтингу. Попробуй ещё раз.");}
  function pdCss(){if(document.getElementById("psd-css"))return;const s=document.createElement("style");s.id="psd-css";
    s.textContent=`.ps-online .ps-defensa{background:linear-gradient(135deg,#1E7BD8,#12A150);color:#fff;border-color:#ffffff55}
.psd-capa{position:fixed;inset:0;z-index:9990;background:#0d0820e6;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box}
.psd-caja{max-width:420px;width:100%;max-height:100%;overflow-y:auto;background:#2a1d44;border:2px solid #FFD23F;border-radius:18px;padding:16px;text-align:center;color:#fff;font-family:Outfit,system-ui,sans-serif;box-sizing:border-box}
.psd-caja h3{margin:0 0 4px;font-size:1.45rem;color:#FFD23F}.psd-caja p{margin:6px 0;font-size:14px;opacity:.92}
.psd-btn{display:block;width:100%;margin:8px 0 0;padding:12px;border:0;border-radius:14px;font:900 16px Outfit,system-ui,sans-serif;background:#4a3a6a;color:#fff;cursor:pointer}
.psd-btn.def{background:linear-gradient(135deg,#1E7BD8,#12A150)}.psd-btn.wpp{background:#25d366;color:#05300f}.psd-btn.ok{background:#FFD23F;color:#2a1700}
.psd-lista{list-style:none;margin:8px 0;padding:0;display:flex;flex-direction:column;gap:5px;max-height:42vh;overflow-y:auto;text-align:left}
.psd-lista li{display:flex;align-items:center;gap:8px;background:#ffffff12;border:1px solid #ffffff22;border-radius:12px;padding:5px 9px;min-width:0}
.psd-lista li.yo{background:#FFD23F33;border-color:#FFD23F}.psd-lista .ps{width:26px;text-align:center;font-weight:900;flex:none}.psd-lista .pb{font-size:1.25rem;flex:none}
.psd-lista img,.psd-lista .pa{width:28px;height:28px;border-radius:50%;object-fit:cover;flex:none;display:inline-flex;align-items:center;justify-content:center;background:#ffffff1a}
.psd-lista b{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.psd-lista em{font-style:normal;font-weight:900;color:#FFD23F;flex:none}
.psd-arenga{margin:8px 0 0!important;font-weight:700;color:#ffd23f;line-height:1.35}.psd-chico{background:none;border:0;color:#ffffffaa;text-decoration:underline;font:600 13px Outfit,system-ui,sans-serif;margin-top:8px;cursor:pointer}
.psd-yo{display:flex;align-items:center;justify-content:center;gap:10px;font-size:1.1rem;font-weight:900;margin:8px 0}.psd-yo span{font-size:2rem}
#psdToast{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:9999;background:#2a1d44;border:2px solid #FFD23F;border-radius:14px;padding:10px 14px;color:#fff;font-weight:700;text-align:center;width:min(320px,calc(100% - 32px));font-family:Outfit,system-ui,sans-serif}
.psd-fin{margin:8px 0 0;padding:8px 10px;border-radius:12px;background:#12A15033;border:1px solid #12A150;font-weight:800;text-align:center}.psd-fin:empty{display:none}`;
    document.head.appendChild(s);}
  function pdCerrar(){if(defCapa){defCapa.remove();defCapa=null;}}
  function pdCapa(html){pdCss();pdCerrar();defCapa=document.createElement("div");defCapa.className="psd-capa";defCapa.innerHTML=`<div class="psd-caja">${html}</div>`;document.body.appendChild(defCapa);return defCapa;}
  const pq=id=>defCapa&&defCapa.querySelector("#"+id);
  function pdComoCambiar(){pdToast(T3("Tu bandera se cambia en el inicio: tocá la bandera de arriba, al lado de la campanita.","Change your flag on the home screen: tap the flag at the top, next to the bell.","Флаг меняется на главном экране: нажми на флаг вверху, рядом с колокольчиком."));}
  /* Primera vez (o desafío de un amigo): aceptar aparecer con bandera y nombre. */
  function defAbrir(desafio){
    if(!desafio||typeof desafio.ir!=="function")desafio=null;
    const d=pdDatos(),ir=on=>{pdCerrar();desafio.ir();defOn=on;};
    if(!pdApodo()){if(desafio)ir(false);else pdToast(T3("Creá tu jugador para defender tu país.","Create your player to defend your country.","Создай игрока, чтобы защищать свою страну."));return;}
    if(d.si){if(desafio)ir(true);else defRanking();return;}
    pdCapa(`<h3>${desafio?"⚔️ "+(desafio.de?pdEsc(desafio.de)+" "+T3("te desafió","challenged you","бросает тебе вызов"):T3("¡Te desafiaron!","You've been challenged!","Тебе бросили вызов!")):"🌎 "+T3("Defendé tu país","Defend your country","Защити свою страну")}</h3>
    ${desafio?`<p><b>🌎 ${T3("Defendé tu país","Defend your country","Защити свою страну")} · Palabra Secreta</b></p>`:""}
    <p>${T3("Ganá duelos online y sumá <b>+100 por cada victoria</b> en el <b>Ranking mundial de Palabra Secreta</b>.","Win online duels and get <b>+100 for every win</b> in the <b>Secret Word World Ranking</b>.","Побеждай в онлайн-дуэлях и получай <b>+100 за каждую победу</b> в <b>мировом рейтинге «Тайного слова»</b>.")}</p>
    <p>${T3("¿Querés aparecer con tu bandera y tu nombre?","Do you want to appear with your flag and name?","Хочешь появиться со своим флагом и именем?")}</p>
    <div class="psd-yo"><span>${pdBand(pdPais())}</span><b>${pdEsc(pdApodo())}</b></div>
    <button type="button" class="psd-chico" id="psdBand">${T3("Cambiar bandera","Change flag","Сменить флаг")}</button>
    <button type="button" class="psd-btn ok" id="psdSi">✅ ${T3("Sí, quiero estar","Yes, count me in","Да, хочу участвовать")}</button><button type="button" class="psd-btn" id="psdNo">${T3("Ahora no","Not now","Не сейчас")}</button>`);
    pq("psdBand").onclick=pdComoCambiar;
    pq("psdNo").onclick=()=>{if(desafio)ir(false);else pdCerrar();};
    pq("psdSi").onclick=()=>{const b=pq("psdSi");b.disabled=true;const n=pdDatos();n.si=true;
      pdSubir(n).then(r=>{if(r&&r.ok){const k=pdDatos();k.si=true;pdGuardar(k);if(desafio)ir(true);else defRanking();}else throw 0;})
        .catch(e=>{pdToast(pdError(e));if(desafio)ir(false);else b.disabled=false;});};
  }
  async function defRanking(){
    defOn=false;window.gyaDueloDef=null;
    pdCapa(`<h3>🌎 ${T3("Defendé tu país","Defend your country","Защити свою страну")}</h3><p>🏆 ${T3("Ranking mundial de Palabra Secreta","Secret Word World Ranking","Мировой рейтинг «Тайного слова»")} · <b>+100</b> ${T3("por victoria","per win","за победу")}</p><div id="psdTemp"></div>
    <ol class="psd-lista" id="psdLista"><li>⏳</li></ol>
    <button type="button" class="psd-btn def" id="psdJugar">⚔️ ${T3("Jugar y sumar puntos","Play and score points","Играть и набирать очки")}</button>
    <button type="button" class="psd-btn wpp" id="psdComp">📲 ${T3("Compartir y jugar con un amigo","Share and play with a friend","Поделиться и сыграть с другом")}</button>
    <p class="psd-arenga">📣 ${T3("¡Compartilo con tus amigos y ganá más partidas para sumar más puntos! Defiendan su país 🌎","Share it with your friends and win more games to score more points! Defend your country 🌎","Поделись с друзьями и побеждай чаще, чтобы набрать больше очков! Защитите свою страну 🌎")}</p>
    <button type="button" class="psd-btn" id="psdBand2">${pdBand(pdPais())} ${T3("Cambiar bandera","Change flag","Сменить флаг")}</button>
    <button type="button" class="psd-chico" id="psdSalir">${T3("No quiero aparecer en el ranking","I don't want to be in the ranking","Не хочу быть в рейтинге")}</button>
    <button type="button" class="psd-btn" id="psdVolver">${T3("Volver","Back","Назад")}</button>`);
    pq("psdJugar").onclick=()=>{pdCerrar();if(typeof Duelo==="undefined")return;defOn=true;Duelo.prepararBot(null,"palabra");iniciarDuelo();};
    pq("psdComp").onclick=()=>{pdCerrar();if(typeof Duelo==="undefined")return;defOn=true;window.gyaDueloDef="palabra";iniciarDuelo();
      let k=0;const t=setInterval(()=>{const b=document.querySelector("#dlCrear");if(b&&b.offsetParent){clearInterval(t);b.click();}else if(++k>20)clearInterval(t);},100);};
    pq("psdBand2").onclick=pdComoCambiar;
    pq("psdSalir").onclick=()=>{const n=pdDatos();n.si=false;pdGuardar(n);pdSubir(n).catch(()=>{});pdCerrar();};
    pq("psdVolver").onclick=pdCerrar;
    try{pdSubir(pdDatos()).catch(()=>{});}catch(_){}
    try{if(window.gyaTemporada){gyaTemporada.caja(pq("psdTemp"),"ps");gyaTemporada.cobrar();}}catch(_){}
    const L=await pdLista(),ul=pq("psdLista");if(!ul)return;
    const fila=(f,k)=>`<li class="${f.yo?"yo":""}"${f.real&&!f.yo?` data-inv="${pdEsc(f.nombre)}" style="cursor:pointer"`:""}><span class="ps">${["🥇","🥈","🥉"][k]||k+1}</span><span class="pb">${pdBand(f.pais)}</span>${f.avatar?`<img src="assets/avatars/${pdEsc(f.avatar)}.webp" alt="">`:'<span class="pa">🙂</span>'}<b>${pdEsc(f.nombre)}${f.yo?" ("+T3("vos","you","ты")+")":""}</b><em>${pdFmt(f.pts)}</em></li>`;
    /* «Ver más» de a 30 hasta ver a todos (25/12/2026, igual que el Tutti). */
    const yoI=L.findIndex(f=>f.yo);let TOP=30;
    const pintar=()=>{let h=L.slice(0,TOP).map(fila).join("");if(yoI>=TOP)h+=`<li>⋯</li>`+fila(L[yoI],yoI);
      if(TOP<L.length)h+=`<li class="gya-vermas" style="display:block;padding:0;border:0;background:none"><button type="button" style="width:100%;padding:10px;border-radius:12px;border:1px solid #ffffff33;background:#ffffff14;color:#fff;font:800 15px Outfit,system-ui,sans-serif;cursor:pointer">⬇️ ${T3("Ver más","See more","Показать ещё")} (${L.length-TOP})</button></li>`;
      const y=ul.scrollTop;ul.innerHTML=h;ul.scrollTop=y;
      const m=ul.querySelector(".gya-vermas button");if(m)m.onclick=e=>{e.stopPropagation();TOP+=30;pintar();};
      ul.querySelectorAll("li[data-inv]").forEach(li=>li.onclick=()=>{if(typeof window.gyaInvitarRival==="function")window.gyaInvitarRival(li.dataset.inv,"palabra");});
    };
    pintar();
  }
  function defStart(match,cb){defMatch=null;defFinTxt="";defEnDuelo=true;
    pdRpc("start",match?{match}:{}).then(r=>{if(r&&r.ok){defMatch=r.id;if(cb)cb(r.id);return;}if(cb)cb(null);
      pdToast(r&&r.motivo==="limite"?T3("Llegaste a 40 partidas del ranking hoy: esta no suma. ¡Mañana seguís!","You reached 40 ranking matches today: this one won't count.","Сегодня уже 40 рейтинговых партий: эта не засчитается."):T3("Esta partida no suma para el ranking.","This match won't count for the ranking.","Эта партия не засчитается в рейтинг."));})
     .catch(()=>{if(cb)cb(null);pdToast(T3("Sin conexión con el ranking: esta partida no suma.","No connection to the ranking: this match won't count.","Нет связи с рейтингом: партия не засчитается."));});}
  function defFinish(gane){const id=defMatch;defMatch=null;if(!id)return;
    const pon=t=>{defFinTxt=t;const f=document.getElementById("psDefFin");if(f)f.innerHTML=t;};
    pon("🌎 …");
    const intento=n=>pdRpc("finish",{id,gane:!!gane}).then(r=>{
      if(r&&r.ok){const k=pdDatos();k.pts=r.pts;k.partidas=r.partidas;k.ganadas=r.ganadas;pdGuardar(k);try{window.gyaTemporada?.jugada();}catch(_){}
        pon(r.sumados>0?`🌎 +${pdFmt(r.sumados)} ${T3("para","for","для")} ${pdBand(pdPais())} · ${T3("Total","Total","Всего")} ${pdFmt(r.pts)}`:`🌎 ${T3("Ganá la próxima para sumar +100","Win the next one to get +100","Выиграй следующую, чтобы получить +100")} · ${T3("Total","Total","Всего")} ${pdFmt(r.pts)}`);}
      else pon(r&&r.motivo==="invalida"?"🌎 "+T3("Partida muy corta: no suma.","Match too short: it doesn't count.","Слишком короткая партия: не засчитана."):"🌎 "+T3("Esta partida no suma.","This match doesn't count.","Эта партия не засчитана."));})
     .catch(()=>{if(n<3)setTimeout(()=>intento(n+1),3000);else pon("🌎 "+T3("No se pudo guardar en el ranking.","Couldn't save to the ranking.","Не удалось сохранить в рейтинг."));});
    intento(0);}
  /* Tarjeta final del duelo: cuando llega el resultado del rival, se cierra la partida del ranking. */
  function extraDuelo(fr){
    if(fr&&defMatch&&partida)defFinish(ptsDuelo()>(Number(fr.valor)||0));
    return tablerosDuelo(fr)+(defEnDuelo?'<p class="psd-fin" id="psDefFin">'+defFinTxt+'</p>':'');
  }
  /* Doña Rosa (rosa.js): el que viene del anuncio y la sacó arranca en el nivel 2 si todavía no jugó acá. */
  function empezarEnNivel(n){if(datos.nivel>=n||datos.jugadas)return false;datos.nivel=n;datos.partidaNivel=null;datos.ganadas=Math.max(1,datos.ganadas);datos.jugadas=Math.max(1,datos.jugadas);datos.racha=Math.max(1,datos.racha);datos.mejorRacha=Math.max(1,datos.mejorRacha);guardar();return true;}
  return{defDesafio:d=>{pdCss();defAbrir(d);},listoLiga:()=>!!raiz&&(!enIdioma()||typeof PALABRA_SECRETAS_EN!=="undefined"),duelo:iniciarDuelo,abrir,salir,tecla,indiceDia,palabraDia,evaluar,rachaActual,empezarEnNivel,nivelActual:()=>datos.nivel,estadisticasGuardadas:()=>({...datos}),textoCompartir};
})();
window.PalabraSecreta=PalabraSecreta;
