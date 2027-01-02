/* Tutti Frutti (Basta):
   - Sala (cada uno con su celular, MQTT "gyatutti/<SALA>", el anfitrión
     manda): a todos les sale la misma letra; completan las categorías una
     por una (tiene que empezar con la letra) y el primero que completa todo
     canta BASTA y gana la ronda. Después se ven las respuestas de todos.
     Invitación: ?tutti=<SALA>&de=<nombre>.
   - Música (assets/audio/tutti-frutti-musica.mp3, Denis Pavlov Music en
     Pixabay) mientras se completan las categorías; se corta con el BASTA.
   Pantalla fija (PantallaFija). Datos en gya_tutti. */
const TuttiFrutti=(()=>{
  const CLAVE="gya_tutti",TIEMPOS=[60,90,120];
  /* Nombre que se MUESTRA de cada categoría (por dentro sigue siendo
     "Animal" y "Famoso", así no se rompen partidas con celulares viejos). */
  const ETIQ={"Animal":"Animal / especie","Famoso":"Famoso / banda"};
  const ETIQ_EN={"Nombre":"First name","Apellido":"Last name","País o ciudad":"Country or city","Comida":"Food","Animal":"Animal / species","Color":"Color","Marca":"Brand","Fruta o verdura":"Fruit or vegetable","Cosa":"Object","Profesión":"Occupation","Famoso":"Celebrity / band","Película o serie":"Movie or series"};
  const RU=()=>!!window.GYA_RU&&typeof window.TUTTI_RU!=="undefined";
  const enUI=()=>window.GYA_IDIOMA==="en"||RU();
  const miIdioma=()=>RU()?"ru":enUI()?"en":"es";
  const idiomaDe=x=>x==="en"||x==="ru"?x:"es";
  const idiomaJugador=pid=>{const j=on?.jug?.find(x=>x.pid===pid);return j?.idioma==="en"||j?.idioma==="ru"||j?.idioma==="es"?j.idioma:on?.idioma||miIdioma();};
  const langPartida=()=>idiomaJugador(on?.pid);
  const enPartida=()=>idiomaJugador(on?.pid)!=="es";
  const etiq=c=>enUI()?(ETIQ_EN[c]||c):(ETIQ[c]||c);
  /* Dibujos en assets/tutti/ (hoja de ChatGPT recortada): logo, ficha de la letra, ¡BASTA!, trofeo y un ícono por categoría. */
  const ARTE=n=>"assets/tutti/"+n+".webp";
  const ICONO={"Nombre":"c_nombre","Apellido":"c_apellido","País o ciudad":"c_pais","Comida":"c_comida","Animal":"c_animal","Color":"c_color","Marca":"c_marca","Fruta o verdura":"c_fruta","Cosa":"c_cosa","Profesión":"c_profesion","Famoso":"c_famoso","Película o serie":"c_pelicula"};
  /* Tarjetas ilustradas para elegir categorías (assets/tutti/k_<id>.webp). */
  const tarjeta=c=>ICONO[c]?ARTE("k_"+ICONO[c].slice(2)):"";
  const CATEGORIAS=["Nombre","Apellido","País o ciudad","Comida","Animal","Color","Marca","Fruta o verdura","Cosa","Profesión","Famoso","Película o serie"];
  const LETRAS=(window.GYA_RU&&typeof window.TUTTI_RU!=="undefined"?"АБВГДЕЗИКЛМНОПРСТУЧШ":"ABCDEFGHIJLMNOPRSTUV").split("");
  let bienvPendiente=false;
  let raiz=null,est={cant:3,nombres:[]},tiempo=90,cats=["Nombre","Apellido","País o ciudad","Comida","Animal","Cosa"],partidas=0;
  let total=[],ronda=[],usadas=[],letra="",fin=0,timer=0,jugando=false,basta=false;
  function cargar(){try{const d=JSON.parse(localStorage.getItem(CLAVE));if(d&&typeof d==="object"){est.cant=Math.min(12,Math.max(1,Number(d.cant)||3));est.nombres=Array.isArray(d.nombres)?d.nombres.map(String):[];if(TIEMPOS.includes(d.tiempo))tiempo=d.tiempo;if(Array.isArray(d.cats)&&d.cats.length)cats=d.cats.filter(c=>CATEGORIAS.includes(c));partidas=Number(d.partidas)||0;}}catch(e){}}
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify({cant:est.cant,nombres:est.nombres,tiempo,cats,partidas}));}catch(e){}}
  cargar();
  const q=id=>raiz.querySelector("#"+id);
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
  const nom=i=>PantallaFija.nombreJugador(est,i);
  function abrir(contenedor){salir();cargar();cargarAprobadas();["ficha","basta","trofeo","como"].forEach(n=>{const i=new Image();i.src=ARTE(n);});raiz=document.createElement("section");raiz.className="tf";contenedor.appendChild(raiz);bienvPendiente=true;configurar();}
  /* Nombre corto en la tarjeta (entra en una línea aunque la tarjeta sea chica). */
  const CORTO={"País o ciudad":"País / ciudad","Animal":"Animal","Fruta o verdura":"Fruta/verdura","Famoso":"Famoso","Película o serie":"Peli / serie"};
  const ajustesHtml=(extra="")=>`<div class="tf-cab"><div class="qs-sub">🗂️ Categorías · <b id="tfCuenta"></b></div>${extra}</div>
      <div class="tf-tarjetas" id="tfCats">${CATEGORIAS.map(c=>`<button type="button" class="tf-tarjeta" data-c="${esc(c)}" style="background-image:url(${tarjeta(c)})" aria-label="${esc(etiq(c))}"><i>✓</i><span>${esc(enUI()?etiq(c):CORTO[c]||etiq(c))}</span></button>`).join("")}</div>
      <div class="tf-tiempo"><div class="qs-sub">⏱️ Tiempo</div><div class="qns-rangos" id="tfT">${TIEMPOS.map(t=>`<button type="button" data-v="${t}">${t} s</button>`).join("")}</div></div>`;
  function ajustesEventos(){
    const pintar=()=>{raiz.querySelectorAll("#tfT button").forEach(b=>b.classList.toggle("activo",Number(b.dataset.v)===tiempo));raiz.querySelectorAll("#tfCats button").forEach(b=>b.classList.toggle("tf-on",cats.includes(b.dataset.c)));const n=q("tfCuenta");if(n)n.textContent=cats.length+" de "+CATEGORIAS.length;};pintar();
    const avisar=()=>{if(on&&on.host){on.cats=cats.slice();on.tiempo=tiempo;difundirSala();}};
    q("tfT").onclick=e=>{const b=e.target.closest("button[data-v]");if(b){tiempo=Number(b.dataset.v);guardar();pintar();avisar();}};
    q("tfCats").onclick=e=>{const b=e.target.closest("button[data-c]");if(!b)return;const c=b.dataset.c;if(cats.includes(c)){if(cats.length>3)cats=cats.filter(x=>x!==c);}else cats=CATEGORIAS.filter(x=>x===c||cats.includes(x));guardar();pintar();avisar();};
  }
  /* Música mientras se escribe (respeta el botón de música del juego). */
  let audioMusica=null;
  function iniciarMusica(){
    try{if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;
      if(!audioMusica){audioMusica=new Audio("assets/audio/tutti-frutti-musica.mp3");audioMusica.loop=true;audioMusica.volume=.28;}
      if(audioMusica.paused)audioMusica.play().catch(()=>{});}catch(e){}
  }
  function detenerMusica(){try{if(audioMusica)audioMusica.pause();}catch(e){}}
  document.addEventListener("visibilitychange",()=>{
    if(document.hidden){detenerMusica();if(micActivo){pararMicrofono();micAviso="Micrófono pausado. Tocá Activar micrófono para reanudar.";}}
    else if(raiz&&on&&on.fase==="jugando"&&on.fin){
      iniciarMusica();const msg=q("tfMsg");if(msg&&micAviso){msg.textContent=micAviso;micAviso="";}
    }
    salidaJuego();
  });
  /* Salir de la app en plena ronda (por ej. a buscar en internet): se avisa a
     todos con un aviso chico. A la 3ª salida en la misma ronda, ese jugador
     pierde los puntos de la ronda. Contra bots no cuenta. El aviso se manda al
     salir y se repite al volver (por si el celu cortó la conexión al salir). */
  const SALIDAS_MAX=3;
  const salidasDe=pid=>(on&&on.salidas&&on.salidas[pid])||0;
  const penalizado=pid=>salidasDe(pid)>=SALIDAS_MAX;
  function salidaJuego(){
    if(!raiz||!on||on.bots)return;
    on.salidas=on.salidas||{};
    if(document.hidden){
      if(on.fase!=="jugando"||on.basta)return;
      on.salidas[on.pid]=salidasDe(on.pid)+1;on.salidaPend=on.n;
      mandar({t:"salio",n:on.n,c:salidasDe(on.pid)});
      return;
    }
    /* Al volver: al salir de la app el celu suele cortar la conexión y ese
       aviso se pierde, así que se manda de nuevo varias veces (aunque la
       ronda ya haya terminado); los demás no lo cuentan dos veces. */
    if(on.salidaPend!==on.n)return;
    on.salidaPend=null;const mio=on,n=on.n,c=salidasDe(on.pid);
    [0,1500,4000,8000,15000].forEach(ms=>on.timers.push(setTimeout(()=>{if(on===mio&&on.n===n)mandar({t:"salio",n,c});},ms)));
  }
  function configurar(){
    detenerMusica();parar();cerrarSala();PantallaFija.desactivar();
    raiz.innerHTML=`<div class="mg-panel imp-panel tf-config">
      ${ajustesHtml(`<button type="button" class="tf-ayuda-btn" id="tfAyudaBtn">❓ Cómo se juega</button>`)}
      <div id="tfZona"><button type="button" class="mg-principal" id="tfBots">🌐 Jugar online</button>
      <button type="button" class="mg-principal tf-defensa" id="tfDefensa">🌎 ${t3("Defendé tu país","Defend your country","Защити свою страну")}</button>
      <div class="tf-unirse"><button type="button" class="mg-principal tf-sec" id="tfCrear">📱 Crear sala</button><input id="tfCodigo" maxlength="4" placeholder="CÓDIGO" autocomplete="off" autocapitalize="characters"><button type="button" id="tfUnirse">🔑 Unirme</button></div>
      <p class="imp-ayuda" id="tfEstado" role="status"></p></div></div>
      <div class="tf-bienv" id="tfBienvenida" hidden><div class="tf-bienv-caja mg-panel"><button type="button" class="tf-bienv-x" id="tfBienvX" aria-label="Cerrar">✕</button>
        <img class="tf-bienv-logo" src="${ARTE("logo")}" alt="Tutti Frutti" draggable="false">
        <div class="tf-bienv-dibujo"><img src="${ARTE("como")}" alt="" draggable="false"><b>${LETRAS[Math.floor(Math.random()*LETRAS.length)]}</b></div>
        <ul><li><span>🔤</span><em>Sale una <b>letra</b> y todos completan las categorías con palabras que empiecen con esa letra.</em></li>
        <li><span>📣</span><em>El primero que completa todo canta <b>¡BASTA!</b> y se corta la ronda para todos.</em></li>
        <li><span>⭐</span><em>Puntos: <b>10</b> si tu palabra es única, <b>5</b> si alguien puso la misma y <b>20</b> si sos el único que completó esa categoría.</em></li>
        <li><span>🏆</span><em>Se juegan <b>3 rondas</b>: gana el que gana más rondas.</em></li></ul>
        <button type="button" class="mg-principal" id="tfBienvOk">¡A jugar!</button></div></div>`;
    ajustesEventos();
    { const bienv=q("tfBienvenida"),cerrar=()=>{bienv.hidden=true;PantallaFija.entrar({completa:false});};
      q("tfBienvOk").onclick=cerrar;q("tfBienvX").onclick=()=>{try{window.Extensiones?.abrirLobby();}catch(_){}};bienv.onclick=e=>{if(e.target===bienv)cerrar();};
      q("tfAyudaBtn").onclick=()=>{bienv.hidden=false;};
      /* Sale siempre al entrar al juego (no al volver de una partida). La
         pantalla completa se pide al cerrarlo: así el aviso de Chrome
         ("Para salir de la pantalla completa…") no tapa el botón ¡A jugar!. */
      if(bienvPendiente){bienvPendiente=false;bienv.hidden=false;}else PantallaFija.entrar({completa:false}); }
    q("tfCrear").onclick=()=>crearSala();
    q("tfBots").onclick=elegirModoOnline;
    q("tfDefensa").onclick=defensaAbrir;defCss();
    q("tfUnirse").onclick=()=>{const c=(q("tfCodigo").value||"").toUpperCase().trim();if(/^[A-HJ-NP-Z2-9]{4}$/.test(c))unirse(c);else estado("Escribí el código de 4 letras que te pasaron.");};
    try{if(window.frameElement&&window.frameElement.classList.contains("tl-tfc-cel")){const u=raiz.querySelector(".tf-unirse");if(u)u.style.display="none";}}catch(e){}
  }
  function estado(t){const e=raiz&&raiz.querySelector("#tfEstado");if(e)e.textContent=t;}
  function pantalla(html){raiz.innerHTML=`<div class="qns-pantalla imp-juego"><button type="button" class="pf-salir" id="tfSalir">✕ Salir</button>${html}</div>`;PantallaFija.confirmar(q("tfSalir"),configurar);actualizarChat();ajustarVV();}
  /* En horizontal táctil usamos teclado integrado solo durante la ronda.
     En vertical (y con teclado físico en escritorio) el input es normal. */
  const tecladoHorizontal=()=>window.matchMedia("(orientation: landscape) and (min-width:600px) and (max-width:1024px) and (max-height:600px)").matches
    &&(window.matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>0);
  let micActivo=false,micPidiendo=false,micEscuchando=false,micStream=null,micRecon=null,micReinicio=null,micToken=0,micInicioPendiente=false,micAviso="",micReiniciosCortos=0;
  function pintarMicrofono(){
    const boton=raiz&&q("tfMic");if(!boton)return;
    boton.classList.toggle("tf-mic-activo",micActivo);
    boton.setAttribute("aria-pressed",String(micActivo));
    boton.disabled=micPidiendo;
    boton.textContent=micPidiendo?"🎙️ Permiso…":!micActivo?"🎙️ Activar micrófono":q("tfRev")&&!q("tfRev").hidden?"🎙️ Decí ¡BASTA!":micEscuchando?"🎙️ Escuchando…":"🎙️ Conectando…";
  }
  function pararMicrofono(reanudarMusica=false){
    micActivo=false;micPidiendo=false;micEscuchando=false;micInicioPendiente=false;micToken++;
    clearTimeout(micReinicio);micReinicio=null;
    const r=micRecon;micRecon=null;
    if(r){r.onend=null;r.onerror=null;r.onresult=null;try{r.abort();}catch(e){}}
    if(micStream){micStream.getTracks().forEach(t=>t.stop());micStream=null;}
    pintarMicrofono();
    if(reanudarMusica&&on&&on.fase==="jugando"&&!on.basta)iniciarMusica();
  }
  function escucharMicrofono(){
    if(!micActivo||!on||on.fase!=="jugando"||on.basta||!q("tfInput")||document.hidden)return;
    const Recon=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Recon){pararMicrofono(true);micAviso="Este navegador no admite respuestas por voz.";const msg=q("tfMsg");if(msg)msg.textContent=micAviso;return;}
    let r;try{r=new Recon();}catch(e){pararMicrofono(true);micAviso="No pude abrir el reconocimiento de voz. Usá el teclado o tocá Activar micrófono para reintentar.";const msg=q("tfMsg");if(msg)msg.textContent=micAviso;return;}
    const token=micToken,inicio=performance.now();micRecon=r;
    r.lang=langPartida()==="ru"?"ru-RU":enPartida()?"en-US":"es-UY";r.continuous=true;r.interimResults=true;r.maxAlternatives=4;
    r.onstart=()=>{if(micRecon!==r||!micActivo)return;micEscuchando=true;pintarMicrofono();const msg=q("tfMsg");if(msg&&!msg.textContent)msg.textContent="Escuchando. Decí una palabra con "+on.letra+".";};
    r.onresult=e=>{
      if(!micActivo||micRecon!==r||token!==micToken||!q("tfInput"))return;
      micEscuchando=true;pintarMicrofono();
      micReiniciosCortos=0;
      for(let i=e.resultIndex||0;i<e.results.length;i++){
        const resultado=e.results[i],opciones=Array.from(resultado||[]).map(x=>String(x.transcript||"").trim().replace(/[¿¡!?,.;:]+$/g,"")).filter(Boolean);
        if(!opciones.length)continue;
        if(!resultado.isFinal){if(!q("tfEdit")?.hidden){q("tfInput").value=opciones[0].slice(0,30);q("tfMsg").textContent="Escuchando: «"+opciones[0]+"»";}continue;}
        const frase=opciones.find(v=>valida(v))||opciones[0],orden=N(frase);
        if(orden==="SIGUIENTE"||enUI()&&(orden==="NEXT"||orden==="ДАЛЬШЕ"||orden==="СЛЕДУЮЩЕЕ")){confirmarCampo();continue;}
        if(orden==="ANTERIOR"||enUI()&&(orden==="PREVIOUS"||orden==="НАЗАД")){q("tfAnt")?.click();continue;}
        if(orden==="BASTA"||enUI()&&(orden==="STOP"||orden==="СТОП")){q("tfBasta")?.click();continue;}
        if(q("tfEdit")?.hidden)continue;
        q("tfInput").value=frase.slice(0,30);
        if(!valida(frase)){q("tfMsg").textContent="Escuché «"+frase+"». Tiene que empezar con "+on.letra+". Probá de nuevo.";continue;}
        const categoria=on.pend?.[0];confirmarCampo();
        if(on.fase==="jugando"&&on.pend?.[0]!==categoria){
          const msg=q("tfMsg");if(msg)msg.textContent="✅ «"+frase.slice(0,30)+"» guardado. Decí la próxima palabra.";
          pintarMicrofono();
        }
      }
    };
    r.onerror=e=>{if(micRecon!==r||!micActivo)return;
      if(["not-allowed","service-not-allowed","audio-capture","language-not-supported","network"].includes(e.error)){
        pararMicrofono(true);micAviso=gyaT("No pude usar el micrófono (","I couldn't use the microphone (")+e.error+gyaT("). Revisá el permiso o la conexión y tocá Activar micrófono.","). Check the permission or the connection and tap Turn on microphone.");
        const msg=q("tfMsg");if(msg)msg.textContent=micAviso;
      }else if(e.error==="no-speech"){const msg=q("tfMsg");if(msg)msg.textContent="No te escuché. Acercate al micrófono y repetí la palabra.";}
    };
    r.onend=()=>{if(micRecon!==r)return;micRecon=null;micEscuchando=false;pintarMicrofono();
      if(micActivo&&token===micToken&&on&&on.fase==="jugando"&&!on.basta){
        micReiniciosCortos=performance.now()-inicio<1200?Math.min(micReiniciosCortos+1,3):0;
        clearTimeout(micReinicio);micReinicio=setTimeout(escucharMicrofono,400+micReiniciosCortos*350);
      }
    };
    try{r.start();}catch(e){micRecon=null;pararMicrofono(true);micAviso="No pude iniciar el micrófono. Tocá Activar micrófono para reintentar.";const msg=q("tfMsg");if(msg)msg.textContent=micAviso;}
  }
  async function activarMicrofono(antesDelSorteo=false){
    if(micActivo||micPidiendo)return micActivo;
    if(!(window.SpeechRecognition||window.webkitSpeechRecognition)){
      micAviso="Este navegador no permite usar el micrófono. Podés escribir con el teclado.";
      const msg=q("tfMsg");if(msg)msg.textContent=micAviso;return false;
    }
    micPidiendo=true;micAviso="";micEscuchando=false;micReiniciosCortos=0;pintarMicrofono();const token=++micToken;
    try{
      let stream=null;
      if(navigator.mediaDevices?.getUserMedia){
        stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});
      }
      if(token!==micToken||!on||on.fase!=="jugando"||on.basta||!tecladoHorizontal()){
        if(stream)stream.getTracks().forEach(t=>t.stop());return false;
      }
      micStream=stream;micActivo=true;micPidiendo=false;micInicioPendiente=antesDelSorteo;
      detenerMusica();pintarMicrofono();
      if(!antesDelSorteo)escucharMicrofono();
      return true;
    }catch(e){
      if(token!==micToken)return false;
      micPidiendo=false;micAviso="No se pudo activar el micrófono. Permitilo en Chrome o en la app y tocá Activar micrófono.";
      pintarMicrofono();const msg=q("tfMsg");if(msg)msg.textContent=micAviso;return false;
    }
  }
  function sincronizarTeclado(){
    const pantalla=raiz?.querySelector(".qns-pantalla"),inp=raiz?.querySelector("#tfInput"),teclado=raiz?.querySelector("#tfTeclado");
    if(!pantalla||!inp||!teclado)return;
    const horizontal=tecladoHorizontal();
    pantalla.classList.toggle("tf-teclado-propio",horizontal);
    inp.readOnly=horizontal;inp.inputMode=horizontal?"none":"text";
    if(horizontal&&document.activeElement===inp)inp.blur();
    if(!horizontal&&micActivo)pararMicrofono(true);
  }
  function crearTeclado(){
    const panel=q("tfTeclado");if(!panel)return;
    panel.replaceChildren();
    for(const letras of RU()?["ЙЦУКЕНГШЩЗХ","ФЫВАПРОЛДЖЭ","ЯЧСМИТЬБЮ"]:["QWERTYUIOP",enUI()?"ASDFGHJKL":"ASDFGHJKLÑ","ZXCVBNM"]){
      const fila=document.createElement("div");fila.className="tf-teclas-fila";
      for(const letra of letras){
        const boton=document.createElement("button");boton.type="button";boton.className="tf-tecla";boton.textContent=letra;
        boton.setAttribute("aria-label","Escribir "+letra);boton.onclick=()=>editarConTeclado(letra);
        fila.appendChild(boton);
      }
      panel.appendChild(fila);
    }
    const ultima=document.createElement("div");ultima.className="tf-teclas-fila tf-teclas-acciones";
    for(const [texto,accion,clase] of [["Espacio"," ","tf-espacio"],["⌫ Borrar","borrar","tf-borrar"]]){
      const boton=document.createElement("button");boton.type="button";boton.className="tf-tecla "+clase;
      boton.textContent=texto;boton.onclick=()=>editarConTeclado(accion);ultima.appendChild(boton);
    }
    panel.appendChild(ultima);
  }
  function editarConTeclado(tecla){
    const inp=q("tfInput");if(!inp||!on||on.fase!=="jugando"||!q("tfEdit")||q("tfEdit").hidden)return;
    let val=inp.value||"";
    if(tecla==="borrar")val=val.slice(0,-1);
    else if(val.length<30)val+=tecla;
    inp.value=val;inp.dispatchEvent(new Event("input",{bubbles:true}));
    const msg=q("tfMsg");if(msg)msg.textContent="";
  }
  /* El alto visible excluye el teclado nativo, por si se usa uno en vertical.
     No se mueve el campo hacia fuera de la pantalla al girar. */
  function ajustarVV(){
    const el=raiz&&raiz.querySelector(".qns-pantalla"),vv=window.visualViewport;
    if(el&&vv){el.style.top=Math.max(0,Math.round(vv.offsetTop))+"px";el.style.height=Math.round(vv.height)+"px";el.style.bottom="auto";}
    sincronizarTeclado();
  }
  if(window.visualViewport){visualViewport.addEventListener("resize",ajustarVV);visualViewport.addEventListener("scroll",ajustarVV);}
  window.addEventListener("resize",ajustarVV);window.addEventListener("orientationchange",ajustarVV);
  function parar(){jugando=false;clearTimeout(timer);pararMicrofono();}
  function salir(){document.querySelectorAll(".tf-modos").forEach(x=>x.remove());if(typeof cerrarApelaciones==="function")cerrarApelaciones();detenerMusica();parar();cerrarSala();if(raiz)PantallaFija.salir();if(raiz)raiz.remove();raiz=null;}
  /* ===== Control de respuestas =====
     Listas propias (tutti-frutti-datos.js) para Nombre, Apellido, Lugar, Animal,
     Color, Fruta, Comida y Profesión; Wikipedia para Famoso, Marca y Película;
     diccionario por letra (assets/diccionario/es-<l>.txt) para Cosa y como
     respaldo. Nunca rechaza: marca ✓ o ⚠️ y al final se vota. */
  /* Sin tildes ni diéresis y con la ñ como n: "Rodríguez" = "Rodriguez",
     "Niño" = "Nino". Así los acentos nunca hacen perder una respuesta.
     El apóstrofo se ignora: "Greys Anatomy" = "Grey's Anatomy". */
  const NORM=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/['’´`]/g,"").replace(/[^a-z0-9а-я ]+/g," ").replace(/\s+/g," ").trim();
  /* Palabras aprobadas por Gonzalo desde el juego: cuando él les sube
     puntos con el sumador, quedan válidas para todos en las próximas
     partidas (gya_ranking grupo "tutti_aprobadas", apodo "Categoría|palabra").
     Se guardan también en el celular por si no hay internet. */
  const APROB="tutti_aprobadas";
  let aprobadas=new Set();try{aprobadas=new Set(JSON.parse(localStorage.getItem("gya_tf_aprobadas")||"[]"));}catch(e){}
  const claveAprob=(cat,v,lang=langPartida())=>(lang==="en"||lang==="ru"?lang+":":"")+cat+"|"+NORM(v);
  const aprobada=(cat,v,lang)=>aprobadas.has(claveAprob(cat,v,lang));
  async function cargarAprobadas(){
    try{const supa=typeof obtenerSupa==="function"?obtenerSupa():null;if(!supa)return;
      const r=await supa.from("gya_ranking").select("apodo").eq("grupo",APROB).limit(5000);
      if(r&&r.data){r.data.forEach(x=>aprobadas.add(String(x.apodo)));try{localStorage.setItem("gya_tf_aprobadas",JSON.stringify([...aprobadas]));}catch(e){}}
    }catch(e){}
  }
  async function aprobarPalabra(cat,palabra,lang){
    const k=claveAprob(cat,palabra,lang);if(!NORM(palabra)||aprobadas.has(k))return;
    aprobadas.add(k);try{localStorage.setItem("gya_tf_aprobadas",JSON.stringify([...aprobadas]));}catch(e){}
    try{const supa=typeof obtenerSupa==="function"?obtenerSupa():null;if(!supa)return;
      await supa.from("gya_ranking").upsert({grupo:APROB,apodo:k.slice(0,90),monedas_totales:0,ciudades_ganadas:0,mejor_racha:0,logros:0,
        estado_juego:{cat,palabra:String(palabra).trim().slice(0,40),t:new Date().toISOString()},actualizado_en:new Date().toISOString()},{onConflict:"grupo,apodo"});}catch(e){}
  }
  const CLAVE_CAT={"Nombre":"nombre","Apellido":"apellido","País o ciudad":"lugar","Animal":"animal","Color":"color","Fruta o verdura":"fruta","Comida":"comida","Profesión":"profesion","Famoso":"wiki","Película o serie":"wiki","Marca":"wiki","Cosa":"dic"};
  const sets={},dics={},cacheWiki=new Map();
  function setDe(k){if(!sets[k]){const t=(window.TUTTI_LISTAS||{})[k]||"";sets[k]=new Set(t.split(",").map(NORM).filter(Boolean));}return sets[k];}
  const variantes=v=>{const sinArt=v.replace(/^(el|la|los|las|un|una) /,"");const out=new Set([v,sinArt]);[v,sinArt].forEach(x=>{if(x.endsWith("es"))out.add(x.slice(0,-2));if(x.endsWith("s"))out.add(x.slice(0,-1));out.add(x.split(" ")[0]);});[...out].forEach(x=>{/* femenino → masculino: abogada→abogado, doctora→doctor, gata→gato */if(x.endsWith("a")){out.add(x.slice(0,-1)+"o");out.add(x.slice(0,-1));}});return[...out].filter(Boolean);};
  function cargarDic(l){
    l=NORM(l)[0];if(!l)return Promise.resolve(null);
    if(dics[l])return dics[l];
    dics[l]=fetch("assets/diccionario/es-"+l+".txt").then(r=>r.ok?r.text():"").then(t=>new Set(t.split("\n").map(NORM))).catch(()=>null);
    return dics[l];
  }
  async function enDiccionario(v){const d=await cargarDic(v);if(!d||!d.size)return null;return variantes(v).some(x=>d.has(x))||v.split(" ").every(w=>w.length<3||d.has(w));}
  async function enWikipedia(v,estricto,q){
    q=q||v;const ck=(estricto?"!":"")+q;if(cacheWiki.has(ck))return cacheWiki.get(ck);
    const pr=(async()=>{try{
      const ctrl=typeof AbortController!=="undefined"?new AbortController():null;const t=setTimeout(()=>ctrl&&ctrl.abort(),4500);
      const r=await fetch("https://es.wikipedia.org/w/api.php?action=opensearch&limit=8&namespace=0&format=json&origin=*&search="+encodeURIComponent(q),ctrl?{signal:ctrl.signal}:{});
      clearTimeout(t);const d=await r.json();const titulos=(d&&d[1])||[];
      return titulos.some(x=>{const n=NORM(x);return n===v||n.startsWith(v+" ")||(!estricto&&n.startsWith(v));});
    }catch(e){return null;}})();
    cacheWiki.set(ck,pr);return pr;
  }
  /* Wikipedia con control de tipo: además de que exista la página, el
     resumen tiene que decir qué es (persona, marca, película, animal…).
     Así "Nene" no pasa como marca, "Nuria" (nombre de pila) no pasa como
     famoso y "Nuca" no pasa como animal. Para famosos vale el apellido solo
     ("Messi" → "Lionel Messi") pero no el nombre de pila solo. */
  const TIPOS={
    famoso:/\b(actor|actriz|cantante|cantautor|cantautora|futbolista|jugador|jugadora|politico|politica|escritor|escritora|poeta|poetisa|musico|compositor|compositora|presidente|presidenta|presentador|presentadora|conductor|conductora|periodista|modelo|deportista|tenista|boxeador|boxeadora|pintor|pintora|cientifico|cientifica|influencer|youtuber|streamer|comediante|humorista|director|directora|rapero|rapera|bailarin|bailarina|piloto|empresario|empresaria|banda|grupo musical|duo|atleta|nadador|nadadora|ciclista|basquetbolista|rey|reina|principe|princesa|militar|filosofo|filosofa|inventor|astronauta|dibujante|historietista|productor|productora|disc jockey|dj|murguista|payador)\b/,
    marca:/\b(empresa|marca|compania|fabricante|multinacional|cadena de|corporacion|tienda|supermercado|supermercados|automoviles|automotriz|bebida|refresco|cerveza|gaseosa|aerolinea|banco|red social|videojuego|videojuegos|software|consola|sitio web|plataforma|golosina|chocolate|galletitas|fabrica|comercializa|productos)\b/,
    pelicula:/\b(pelicula|serie|telenovela|film|filme|largometraje|cortometraje|animacion|animada|programa de television|programa televisivo|miniserie|anime|documental|saga|sitcom|reality|dibujos animados)\b/,
    animal:/\b(especie|especies|genero|familia|animal|animales|ave|aves|mamifero|mamiferos|pez|peces|reptil|reptiles|insecto|insectos|anfibio|anfibios|aracnido|aracnidos|molusco|moluscos|crustaceo|crustaceos|felino|felinos|canido|roedor|roedores|primate|primates|cetaceo|serpiente|serpientes|artropodo|marsupial|vertebrado|invertebrado|raza)\b/,
    comida:/\b(plato|comida|alimento|alimentos|fruta|fruto|planta|hortaliza|verdura|legumbre|postre|dulce|preparacion|receta|gastronomia|culinaria|culinario|pan|queso|salsa|sopa|guiso|embutido|carne|pescado|condimento|especia|cereal|tuberculo|golosina|torta|pastel|galleta|masa)\b/,
    fruta:/\b(fruta|fruto|frutos|planta|plantas|hortaliza|verdura|legumbre|tuberculo|especie|genero|arbol|arbusto|baya|citrico|vegetal|bulbo)\b/,
    color:/\b(color|colores|tono|tonalidad|pigmento|matiz)\b/,
    nombre:/\b(nombre (propio|de pila|masculino|femenino)|antroponimo|hipocoristico)\b/,
    lugar:/\b(ciudad|pais|localidad|municipio|capital|provincia|departamento|region|pueblo|villa|barrio|estado|isla|continente|comuna|distrito|condado|aldea|poblacion|balneario|parroquia|nacion|republica|reino|metropoli)\b/,
    profesion:/\b(profesion|oficio|ocupacion|trabajador|trabajadora|persona que|profesional|especialista|tecnico|empleo|cargo|se dedica)\b/};
  const TIPO_CAT={"Famoso":"famoso","Marca":"marca","Película o serie":"pelicula"};
  async function pedirWiki(url){
    const ctrl=typeof AbortController!=="undefined"?new AbortController():null;const t=setTimeout(()=>ctrl&&ctrl.abort(),4500);
    try{const r=await fetch(url,ctrl?{signal:ctrl.signal}:{});return await r.json();}finally{clearTimeout(t);}
  }
  const API="https://es.wikipedia.org/w/api.php?format=json&origin=*&";
  async function enWikiTipo(v,tipo,q){
    q=q||v;const ck=tipo+":"+q;if(cacheWiki.has(ck))return cacheWiki.get(ck);
    const pr=(async()=>{try{
      const o=await pedirWiki(API+"action=opensearch&limit=10&namespace=0&search="+encodeURIComponent(q));
      const sing=v.endsWith("s")?v.slice(0,-1):v;
      /* Plurales sueltos no la hacen perder: "Domingos en familia" = "Domingo en familia". */
      const sinS=t=>t.split(" ").map(w=>w.length>3?w.replace(/s$/,""):w).join(" ");
      const sirve=x=>{const n=NORM(x);return sinS(n)===sinS(v)||[v,sing].some(w=>n===w||n.startsWith(w+" ")&&/\(/.test(x)&&NORM(x.split("(")[0])===w)||(tipo==="famoso"&&n.endsWith(" "+v))||(tipo==="pelicula"&&n.startsWith(v+" "));};
      /* El título tal cual también, por si es una redirección ("Messi" → "Lionel Messi"). */
      const titulos=[...new Set([q,v].map(t=>t.replace(/(^|\s)\S/g,c=>c.toUpperCase())))].concat(((o&&o[1])||[]).filter(sirve)).slice(0,8);
      const d=await pedirWiki(API+"action=query&redirects=1&prop=extracts|description&exintro=1&explaintext=1&exchars=500&titles="+encodeURIComponent(titulos.join("|")));
      const pags=Object.values((d&&d.query&&d.query.pages)||{}).filter(p=>!("missing" in p));
      const re=TIPOS[tipo];
      return pags.some(p=>{const raw=(p.description||"")+" "+(p.extract||"");if(/puede referirse a|desambiguaci/i.test(raw)&&!re.test(NORM(p.description||"")))return (tipo==="famoso"&&v.includes(" ")||tipo==="nombre"||tipo==="lugar")&&re.test(NORM(p.extract||""));
        /* (Nombre y apellido con varias personas, ej. "Carlos Núñez": alcanza con que sean famosos.) */
        if(tipo==="famoso"&&/\bes un nombre (propio|de pila)\b/.test(NORM(raw)))return false;
        /* Personajes de ficción (dibujitos, películas, series, historietas)
           no son famosos: "Correcaminos" va en Película o serie. */
        if(tipo==="famoso"&&/\b(personaje (ficticio|de ficcion|animado|de (los )?dibujos( animados)?|de animacion|de (la |una )?(serie|pelicula|historieta|tira|comic|caricatura)|de (los )?videojuegos?|de looney tunes|de disney)|dibujos animados)\b/.test(NORM(raw)))return false;
        return re.test(NORM(raw))||(tipo==="famoso"&&/\([^)]*\b\d{3,4}\b[^)]*\)\s*(es|fue)\b/.test(raw));});
    }catch(e){return null;}})();
    cacheWiki.set(ck,pr);return pr;
  }
  /* Apellidos poco comunes: alguien en Wikipedia que lo tenga como apellido
     ("Negreiro" → "Fulano Negreiro"). */
  async function apellidoEnWiki(v,q){
    q=q||v;const ck="ap:"+q;if(cacheWiki.has(ck))return cacheWiki.get(ck);
    const pr=(async()=>{try{
      const d=await pedirWiki(API+"action=query&list=search&srlimit=30&srnamespace=0&srsearch="+encodeURIComponent('intitle:"'+q+'"'));
      return ((d&&d.query&&d.query.search)||[]).some(r=>{const w=NORM(r.title.split("(")[0]).split(" ");return w.indexOf(v)>0||w.indexOf(v+"s")>0;});
    }catch(e){return null;}})();
    cacheWiki.set(ck,pr);return pr;
  }

  const EN_TIPOS={
    "Nombre":/\b(given name|first name|forename|personal name)\b/i,
    "Apellido":/\b(surname|family name|last name)\b/i,
    "País o ciudad":/\b(city|country|town|village|capital|municipality|nation|republic|kingdom|island nation)\b/i,
    "Animal":/\b(species|animal|mammal|bird|fish|reptile|insect|amphibian|genus|crustacean|arachnid|mollusc|mollusk)\b/i,
    "Color":/\b(color|colour|shade|hue|pigment)\b/i,
    "Comida":/\b(food|dish|meal|fruit|vegetable|dessert|bread|cheese|soup|sauce|pastry|cake|cuisine|edible|drink|beverage|confection)\b/i,
    "Fruta o verdura":/\b(fruit|vegetable|edible plant|cultivar|berry|root vegetable)\b/i,
    "Profesión":/\b(profession|occupation|professional|person who|specialist|worker|job|practitioner)\b/i,
    "Famoso":/\b(actor|actress|singer|musician|player|athlete|politician|writer|author|artist|director|comedian|performer|band|rapper|presenter|journalist|scientist|businessperson|composer|model|producer)\b/i,
    "Marca":/\b(brand|company|corporation|manufacturer|retailer|trademark|business|automaker|fashion house|software company)\b/i,
    "Película o serie":/\b(film|movie|television series|tv series|sitcom|miniseries|animated series|documentary|television show)\b/i
  };
  function enForms(value){
    const v=NORM(value),forms=new Set([v,v.replace(/^(a|an|the) /,"")]);for(const x of [...forms]){if(x.endsWith("ies")&&x.length>4)forms.add(x.slice(0,-3)+"y");if(x.endsWith("es")&&x.length>3)forms.add(x.slice(0,-2));if(x.endsWith("s")&&x.length>3)forms.add(x.slice(0,-1));}return [...forms];
  }
  const englishLists=new Map();
  function enWords(cat){
    if(!englishLists.has(cat))englishLists.set(cat,(window.TUTTI_EN?.[cat]||[]).map(String));
    return englishLists.get(cat);
  }
  function enLocal(cat,value){
    if(!NORM(value))return false;
    const forms=enForms(value),list=cat==="Comida"?enWords(cat).concat(enWords("Fruta o verdura")):enWords(cat);
    return list.some(w=>enForms(w).some(v=>forms.includes(v)));
  }
  /* 23/12/2026 (Gonzalo: «que acepte la mayor cantidad posible de palabras en inglés»): diccionario propio por letra
     (assets/diccionario/en-tf-<l>.txt, ~470.000 palabras: WordNet, nombres del censo y de la SSA de EE. UU., ciudades
     de GeoNames, colores…). Cada línea: palabra|códigos de categoría. Se busca antes que Wikipedia/diccionario online. */
  const COD_EN={"Nombre":"n","Apellido":"a","País o ciudad":"l","Animal":"x","Color":"c","Comida":"of","Fruta o verdura":"f","Profesión":"p","Cosa":"t","Famoso":"m"};
  const dicEn={};
  function cargarDicEn(l){
    l=NORM(l)[0];if(!l||!/[a-z]/.test(l))return Promise.resolve(null);
    if(!dicEn[l])dicEn[l]=fetch("assets/diccionario/en-tf-"+l+".txt?v=1").then(r=>r.ok?r.text():"").then(t=>{const m=new Map();for(const x of t.split("\n")){const i=x.lastIndexOf("|");if(i>0)m.set(x.slice(0,i),x.slice(i+1));}return m;}).catch(()=>{delete dicEn[l];return null;});
    return dicEn[l];
  }
  async function enDicLocal(cat,valor){
    const cod=COD_EN[cat];if(!cod)return false;
    for(const f of enForms(valor)){const d=await cargarDicEn(f);const c=d&&d.get(f);if(c&&[...cod].some(x=>c.includes(x)))return true;}
    return false;
  }
  const englishCache=new Map();
  async function revisarEn(cat,valor){
    const v=NORM(valor);if(!v)return false;if(aprobada(cat,valor,"en")||enLocal(cat,valor))return true;
    if(await enDicLocal(cat,valor))return true;
    const key=cat+"|"+v;if(englishCache.has(key))return englishCache.get(key);
    const check=(async()=>{
      try{
        if(cat==="Cosa"){
          const ctrl=typeof AbortController!=="undefined"?new AbortController():null,t=setTimeout(()=>ctrl?.abort(),4500);
          try{const r=await fetch("https://api.dictionaryapi.dev/api/v2/entries/en/"+encodeURIComponent(v),ctrl?{signal:ctrl.signal}:{});if(r.ok){const d=await r.json();return Array.isArray(d)&&d.some(e=>e.meanings?.some(m=>m.partOfSpeech==="noun"));}}finally{clearTimeout(t)}
          return false;
        }
        const re=EN_TIPOS[cat];if(!re)return false;
        const query=String(valor).trim(),api="https://en.wikipedia.org/w/api.php?format=json&origin=*&";
        const search=await pedirWiki(api+"action=opensearch&limit=8&namespace=0&search="+encodeURIComponent(query));
        const forms=enForms(v);
        const titles=[...new Set([query,...((search&&search[1])||[]).filter(x=>{const n=NORM(x.split("(")[0]);return forms.some(f=>n===f||(cat==="Famoso"&&n.endsWith(" "+f)));})])].slice(0,6);
        const result=await pedirWiki(api+"action=query&redirects=1&prop=extracts|description&exintro=1&explaintext=1&exchars=450&titles="+encodeURIComponent(titles.join("|")));
        return Object.values(result?.query?.pages||{}).some(page=>{if("missing" in page)return false;const raw=(page.description||"")+" "+(page.extract||"");if(/\b(may refer to|disambiguation)\b/i.test(raw)&&!re.test(page.description||""))return false;if(cat==="Famoso"&&/\b(fictional character|given name|surname)\b/i.test(page.description||""))return false;return re.test(raw);});
      }catch(e){return false;}
    })();englishCache.set(key,check);const answer=await check;if(!answer)englishCache.delete(key);return answer;
  }

  /* ===== Ruso (10/12/2026): listas propias (TUTTI_RU), nombres/apellidos/lugares de OpenCorpora
     (assets/diccionario/ru-nombre|ru-apellido|ru-lugar.txt), sustantivos rusos para Cosa y Wikipedia en ruso. ===== */
  const ruLists=new Map();
  function ruWords(cat){if(!ruLists.has(cat))ruLists.set(cat,(window.TUTTI_RU?.[cat]||[]).map(String));return ruLists.get(cat);}
  function ruForms(value){const v=NORM(value),f=new Set([v]);for(const x of [v]){if(/[аяыи]$/.test(x)&&x.length>3)f.add(x.slice(0,-1));if(/(ый|ий|ой|ая|яя|ое|ее)$/.test(x))f.add(x.slice(0,-2)+"ый");}return [...f];}
  function ruLocal(cat,value){if(!NORM(value))return false;const fs=ruForms(value),l=cat==="Comida"?ruWords(cat).concat(ruWords("Fruta o verdura")):ruWords(cat);return l.some(w=>ruForms(w).some(x=>fs.includes(x)));}
  const ruArch={};
  function ruArchivo(n){if(!ruArch[n])ruArch[n]=fetch("assets/diccionario/"+n+".txt").then(r=>r.ok?r.text():"").then(t=>new Set(t.split("\n").map(NORM).filter(Boolean))).catch(()=>null);return ruArch[n];}
  async function ruSustantivo(v){const c=v.charCodeAt(0);if(!(c>=1072&&c<=1103))return null;const d=await ruArchivo("ru-"+c);if(!d||!d.size)return null;return d.has(v)||v.split(" ").every(w=>w.length<3||d.has(w));}
  const RU_TIPOS={
    "Nombre":/(личное имя|мужское имя|женское имя|имя\b|имя собственное)/i,
    "Apellido":/фамили/i,
    "País o ciudad":/(город|государств|стран|столиц|посёлок|поселок|село|деревн|республик|провинци|область|штат|остров|регион|муниципалитет)/i,
    "Animal":/(вид |род |семейств|животн|млекопитающ|птиц|рыб|пресмыкающ|рептили|насеком|земноводн|паукообразн|моллюск|ракообразн|хищн|грызун)/i,
    "Color":/(цвет|оттен|пигмент)/i,
    "Comida":/(блюд|еда|пищ|кушань|выпечк|десерт|суп|напит|продукт питания|кондитерск|хлеб|сыр|соус|кухн|фрукт|овощ|ягод)/i,
    "Fruta o verdura":/(фрукт|овощ|ягод|плод|растени|культур)/i,
    "Profesión":/(професси|специалист|работник|занимающийся|человек, который|должност|мастер)/i,
    "Famoso":/(актёр|актер|актриса|певец|певица|музыкант|футболист|спортсмен|хоккеист|теннисист|политик|писател|поэт|художник|режиссёр|режиссер|композитор|учёный|ученый|телеведущ|рок-групп|групп|рэпер|блогер|космонавт|император|царь|предприниматель)/i,
    "Marca":/(бренд|компани|марка|торгов|производител|корпораци|концерн|сеть|банк|автомобил)/i,
    "Película o serie":/(фильм|телесериал|сериал|мультфильм|мультсериал|кинофильм|аниме|кинокомеди)/i
  };
  const ruCache=new Map();
  async function ruWiki(cat,valor){
    const re=RU_TIPOS[cat];if(!re)return null;const query=String(valor).trim(),api="https://ru.wikipedia.org/w/api.php?format=json&origin=*&";
    try{const search=await pedirWiki(api+"action=opensearch&limit=8&namespace=0&search="+encodeURIComponent(query));if(!search)return null;const v=NORM(valor);
      const titles=[...new Set([query,...((search[1])||[]).filter(x=>{const n=NORM(x.split("(")[0]);return n===v||n.startsWith(v+" ")||(cat==="Famoso"&&n.split(" ").includes(v));})])].slice(0,6);
      const r=await pedirWiki(api+"action=query&redirects=1&prop=extracts|description&exintro=1&explaintext=1&exchars=450&titles="+encodeURIComponent(titles.join("|")));if(!r)return null;
      return Object.values(r.query?.pages||{}).some(p=>{if("missing" in p)return false;const raw=(p.description||"")+" "+(p.extract||"");if(/(значения|может означать|многозначн)/i.test(raw)&&!re.test(p.description||""))return false;return re.test(raw);});
    }catch(e){return null;}
  }
  async function revisarRu(cat,valor){
    const v=NORM(valor);if(!v)return false;if(aprobada(cat,valor,"ru")||ruLocal(cat,valor))return true;
    const key=cat+"|"+v;if(ruCache.has(key))return ruCache.get(key);
    const pr=(async()=>{
      const arch={"Nombre":"ru-nombre","Apellido":"ru-apellido","País o ciudad":"ru-lugar"}[cat];
      if(arch){const d=await ruArchivo(arch);if(d&&(d.has(v)||ruForms(valor).some(x=>d.has(x))))return true;const w=await ruWiki(cat,valor);return w===null?false:w;}
      if(cat==="Cosa"){const d=await ruSustantivo(v);return d===null?false:d;}
      const w=await ruWiki(cat,valor);if(w!==null)return w;
      if(["Animal","Comida","Fruta o verdura","Profesión","Color"].includes(cat)){const d=await ruSustantivo(v);return d===null?false:d;}
      return false;
    })();ruCache.set(key,pr);const a=await pr;if(!a)ruCache.delete(key);return a;
  }

  /* Devuelve true (✓), false (⚠️) o null (no se pudo revisar). */
  async function revisar(cat,valor,lang=langPartida()){
    if(lang==="ru")return revisarRu(cat,valor);
    if(lang==="en")return revisarEn(cat,valor);
    const v=NORM(valor);if(!v)return null;
    const k=CLAVE_CAT[cat];
    /* Para buscar en Wikipedia se usa lo escrito con su ñ y tildes: "Nunez" no
       encuentra "Carlos Núñez" (la ñ no es una n para el buscador). */
    const q=String(valor).toLowerCase().replace(/[^\p{L}\p{N} ]+/gu," ").replace(/\s+/g," ").trim()||v;
    if(cat==="Famoso"&&COMUNES.has(v))return false;
    if(aprobada(cat,v,"es"))return true;
    if(cat==="Marca"&&marcasSet().has(v))return true;
    if(cat==="Famoso"&&famSet().has(v))return true;
    if(cat==="Película o serie"&&(pelisSet().has(v)||pelisSet().has(v.replace(/^(el|la|los|las) /,""))))return true;
    if(cat==="Cosa"&&String(window.TUTTI_COSAS||"").split(",").some(x=>NORM(x)===v))return true;
    /* Lo que usan los bots siempre es válido (si no, un bot "perdía" por una
       falla de internet al revisar, como pasó con Nestlé). */
    if(k==="wiki"||k==="dic"){const B=window.TUTTI_BOTS||{},l=cat==="Famoso"?B.famoso:cat==="Marca"?B.marca:cat==="Cosa"?B.cosa:B.pelicula;if(String(l||"").split(",").some(x=>NORM(x)===v))return true;}
    if(k==="wiki"){const w=await enWikiTipo(v,TIPO_CAT[cat],q);return w===null?enWikipedia(v,false,q):w;}
    if(k==="dic")return enDiccionario(v);
    if(k&&variantes(v).some(x=>setDe(k).has(x)))return true;
    /* Comida también acepta frutas y verduras (palta, papa, banana…). */
    if(k==="comida"&&variantes(v).some(x=>setDe("fruta").has(x)))return true;
    /* No está en la lista: antes de marcarla mal, se busca afuera.
       Nombres, apellidos y lugares → Wikipedia (título igual o que empiece
       con la palabra, ej. "Oriana", "Esquivel (apellido)", "Orlando").
       Comidas, animales, colores, frutas y profesiones → Wikipedia con tipo
       (sin internet, el diccionario). */
    /* Nombre y lugar: Wikipedia tiene que decir que es un nombre propio o un
       lugar (antes valía cualquier página: "González" pasaba como nombre). Un
       apellido de la lista no vale como nombre. */
    if(k==="nombre"&&setDe("apellido").has(v))return false;
    if(k==="nombre"||k==="lugar"){const w=await enWikiTipo(v,k,q);return w===null?true:w;}
    if(k==="apellido"){const w=await enWikipedia(v,true,q);if(w)return true;const a=await apellidoEnWiki(v,q);return a===null?w===null:a;}
    /* Animal, comida, fruta, color y profesión: Wikipedia tiene que decir
       que es eso (si no hay internet, se usa el diccionario como antes). */
    if(k){const w=await enWikiTipo(v,k,q);if(w!==null)return w;const d=await enDiccionario(v);return d===null?false:d;}
    return false;
  }
  /* Lo que está en las listas propias vale siempre, aunque el anfitrión tenga
     una versión vieja del juego (pasó con Enxuta/Columbia: las marcas las
     manda el anfitrión y si su celular no se había actualizado, salían ⚠️). */
  function enListaPropia(cat,valor,lang=langPartida()){
    if(lang==="ru")return aprobada(cat,valor,"ru")||ruLocal(cat,valor);
    if(lang==="en")return aprobada(cat,valor,"en")||enLocal(cat,valor);
    const v=NORM(valor),k=CLAVE_CAT[cat];if(!v)return false;
    if(aprobada(cat,v,"es"))return true;
    if(cat==="Marca"&&marcasSet().has(v))return true;
    if(cat==="Famoso"&&famSet().has(v))return true;
    if(cat==="Película o serie"&&(pelisSet().has(v)||pelisSet().has(v.replace(/^(el|la|los|las) /,""))))return true;
    if(cat==="Cosa"&&String(window.TUTTI_COSAS||"").split(",").some(x=>NORM(x)===v))return true;
    if(k==="wiki"||k==="dic"){const B=window.TUTTI_BOTS||{},l=cat==="Famoso"?B.famoso:cat==="Marca"?B.marca:cat==="Cosa"?B.cosa:B.pelicula;return String(l||"").split(",").some(x=>NORM(x)===v);}
    return !!k&&(variantes(v).some(x=>setDe(k).has(x))||(k==="comida"&&variantes(v).some(x=>setDe("fruta").has(x))));
  }
  function reforzarMarcas(){
    if(!on||!on.marcas)return;
    Object.keys(on.resps||{}).forEach(a=>{const r=on.resps[a]||[],mk=on.marcas[a]=on.marcas[a]||[];on.cats.forEach((c,i)=>{if(r[i]&&!mk[i]&&enListaPropia(c,r[i],idiomaJugador(a)))mk[i]=true;});});
  }
  const NOM_CAT={"Nombre":"nombre","Apellido":"apellido","País o ciudad":"país o ciudad","Animal":"animal o especie","Color":"color","Fruta o verdura":"fruta o verdura","Comida":"comida","Profesión":"profesión","Famoso":"famoso o banda","Película o serie":"película o serie","Marca":"marca","Cosa":"cosa"};

  /* ======================= SALA (cada uno con su celular) ======================= */
  const CHARS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",MAXJ=10,RONDAS=3;
  const N=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().trim();
  let on=null;/* {cli,sala,host,pid,jug:[{pid,nombre}],ganadas:{},usadas:[],n,letra,cats,tiempo,fase,resps:{},ganador,timers} */
  const yo=()=>((typeof perfil!=="undefined"&&perfil&&perfil.nombre)||gyaT("Jugador","Player")).slice(0,14);
  function tema(){return "gyatutti/"+on.sala;}
  function mandar(m){m.pid=on.pid;try{on.cli&&on.cli.connected&&on.cli.publish(tema(),JSON.stringify(m));}catch(e){}manejar(m);}
  function nuevaSala(host,sala){
    cerrarSala();
    on={cli:null,sala,host,idioma:miIdioma(),pid:Math.random().toString(36).slice(2,10),jug:[],ganadas:{},usadas:[],n:0,letra:"",cats:cats.slice(),tiempo,fase:"lobby",resps:{},ganador:null,basta:null,timers:[]};
    if(host)on.jug=[{pid:on.pid,nombre:yo(),idioma:on.idioma,av:miAvatar(),pais:miPais()}];
  }
  function conectarSala(listo){
    const mio=on;if(!mio)return;
    const reintentar=v=>{const b=raiz&&raiz.querySelector("#tfReintentar");if(b)b.hidden=!v;};
    reintentar(false);estado("Conectando…");
    (mio.liga?.real?((ok,fail,assign)=>window.GyaLigaTransport.connect(mio.liga,mio.host?"host":"guest",ok,fail,assign)):MultiBroker.conectar)(()=>{
      if(on!==mio){try{mio.cli&&mio.cli.end(true);}catch(e){}return;}
      mio.cli.subscribe(tema());
      mio.cli.on("message",(t,pl)=>{if(on!==mio||t!==tema())return;let m;try{m=JSON.parse(pl.toString());}catch(e){return;}if(m.pid===mio.pid)return;manejar(m);});
      estado("");listo();
    },()=>{if(on!==mio)return;estado("No se pudo conectar ("+(window.gyaFalloConexion||"sin respuesta")+"). Probá con datos del celular o tocá Reintentar.");reintentar(true);},
    cl=>{if(on===mio)mio.cli=cl;else try{cl.end(true);}catch(e){}});
    mio.reconectar=()=>conectarSala(listo);
  }
  function crearSala(liga=null){
    nuevaSala(true,liga?.code||Array.from({length:4},()=>CHARS[Math.floor(Math.random()*CHARS.length)]).join(""));on.liga=liga;
    if(defSalaPend&&!liga){defSalaPend=false;on.defensa=true;on.defVs=true;}
    zonaAnfitrion();if(liga){for(const id of ["tfWpp","tfCopiar"]){const b=q(id);if(b)b.hidden=true;}}
    conectarSala(()=>{on.timers.push(setInterval(()=>{if(on&&on.host&&on.fase!=="jugando")difundirSala();},3000));difundirSala();});
  }
  function unirse(sala,de,liga=null){
    nuevaSala(false,sala);on.liga=liga;
    lobby(de);
    conectarSala(()=>{const hola=()=>{if(on&&!on.jug.some(j=>j.pid===on.pid))mandar({t:"hola",nombre:yo(),idioma:miIdioma(),bilingue:1,av:miAvatar(),pais:miPais()});};hola();on.timers.push(setInterval(hola,2000));});
  }
  function cerrarSala(){
    if(!on)return;on.reconectar=null;
    try{if(on.cli&&on.cli.connected)on.cli.publish(tema(),JSON.stringify({t:"chau",pid:on.pid}));}catch(e){}
    on.timers.forEach(t=>{clearInterval(t);clearTimeout(t);});
    const c=on.cli;on=null;if(c)setTimeout(()=>{try{c.end(true);}catch(e){}},300);
    actualizarChat();
  }
  function difundirSala(){mandar({t:"sala",idioma:on.idioma,jug:on.jug,ganadas:on.ganadas,rg:on.rg||{},re:on.re||{},cats:on.cats,tiempo:on.tiempo,fase:on.fase});}
  function textoInvitacion(){if(on&&on.defensa)return t3("¡Te desafío en Tutti Frutti! 🌎 Defendé tu país conmigo en el Ranking mundial de Girá y Adiviná. Tocá para jugar: ","I challenge you to Tutti Frutti! 🌎 Defend your country with me in the Girá y Adiviná World Ranking. Tap to play: ","Вызываю тебя в Tutti Frutti! 🌎 Защити свою страну со мной в мировом рейтинге Girá y Adiviná. Нажми, чтобы играть: ")+linkInvitacion();return gyaT("¡Juguemos Tutti Frutti en Girá y Adiviná! 🍓 Tocá para unirte: ","Let's play Stop on Spin & Guess! 🍓 Tap to join: ")+linkInvitacion()+gyaT(" (código "," (code ")+on.sala+")";}
  function copiarInvitacion(){
    const t=textoInvitacion(),ok=()=>estado("✅ Invitación copiada. Pegala en el chat.");
    try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,()=>{try{window.prompt("Copiá la invitación:",t);}catch(e){}});return;}}catch(e){}
    try{window.prompt("Copiá la invitación:",t);}catch(e){}
  }
  function linkInvitacion(){let base="";try{base=location.origin+location.pathname;}catch(e){}return base+"?tutti="+on.sala+"&de="+encodeURIComponent(yo())+(on.defensa?"&def=1":"");}
  /* Anfitrión: el código, la invitación y los que van entrando aparecen en
     la misma pantalla de las categorías (se pueden seguir cambiando). */
  function zonaAnfitrion(){
    const z=raiz&&raiz.querySelector("#tfZona");if(!z){lobby();return;}
    setTimeout(actualizarChat,0);
    z.innerHTML=`<div class="qs-sub">🔑 Código de la sala</div><div class="dl-codigo tf-cod">${on.sala}</div>
      <button type="button" id="tfWpp">📲 Invitar por WhatsApp</button>
      <button type="button" id="tfCopiar">📋 Copiar invitación</button>
      <div class="qs-sub">👥 En la sala</div><ul class="imp-tabla" id="tfJugs"></ul>
      <button type="button" class="mg-principal" id="tfArrancar">🎲 Empezar</button>
      <p class="imp-ayuda" id="tfEstado" role="status"></p><button type="button" id="tfReintentar" hidden>🔄 Reintentar</button>
      <button type="button" id="tfCancelar">✖ Cerrar la sala</button>`;
    pintarJugadores();eventosAnfitrion();
    q("tfReintentar").onclick=()=>{if(on&&on.reconectar)on.reconectar();};
    q("tfCancelar").onclick=configurar;
  }
  function eventosAnfitrion(){
    q("tfWpp").onclick=()=>{try{window.open("https://wa.me/?text="+encodeURIComponent(textoInvitacion()),"_blank");}catch(e){}};
    const cp=raiz.querySelector("#tfCopiar");if(cp)cp.onclick=copiarInvitacion;
    q("tfArrancar").onclick=()=>{if(!on.cli||!on.cli.connected){estado("Todavía conectando… esperá un segundo.");return;}if(on.jug.length<2){estado("Falta que se una al menos un jugador más.");return;}nuevaRonda();};
  }
  function lobby(de){
    if(!raiz||!on)return;
    PantallaFija.activar({completa:false});
    if(on.defVs){lobbyVs();return;}
    pantalla(`<div class="mg-panel imp-panel"><h3>🍓 Sala de Tutti Frutti</h3>
      ${on.defensa||window.gyaTuttiDefSala?`<p class="tfd-fin">🌎 ${t3("Defendé tu país: esta partida suma para el ranking","Defend your country: this match counts for the ranking","Защити свою страну: партия засчитывается в рейтинг")}</p>`:""}
      ${on.host?`<p>Pasales el código o invitalos por WhatsApp. Cuando estén todos, tocá <b>Empezar</b>.</p>
        <div class="dl-codigo tf-cod">${on.sala}</div>
        <button type="button" id="tfWpp">📲 Invitar por WhatsApp</button><button type="button" id="tfCopiar">📋 Copiar invitación</button>`
      :`<p>${de?"Sala de <b>"+esc(de)+"</b>. ":""}Esperando que el anfitrión empiece…</p><div class="dl-codigo tf-cod">${on.sala}</div>`}
      <div class="qs-sub">👥 En la sala</div><ul class="imp-tabla" id="tfJugs"></ul>
      ${on.host?`<button type="button" class="mg-principal" id="tfArrancar">🎲 Empezar</button>`:""}
      <p class="imp-ayuda" id="tfEstado" role="status"></p><button type="button" id="tfReintentar" hidden>🔄 Reintentar</button></div>`);
    pintarJugadores();
    q("tfReintentar").onclick=()=>{if(on&&on.reconectar)on.reconectar();};
    if(on.host)eventosAnfitrion();
  }
  /* Defendé tu país con un amigo (21/12, Gonzalo): en vez de la sala con código, los dos
     avatares frente a frente; el del amigo dice «Ingresando…» hasta que entra y arranca solo. */
  function lobbyVs(){
    pantalla(`<div class="mg-panel imp-panel tfv"><h3>🌎 ${t3("Defendé tu país","Defend your country","Защити свою страну")}</h3>
      <div class="tfv-duelo"><div class="tfv-j" id="tfvA"></div><div class="tfv-vs">VS</div><div class="tfv-j" id="tfvB"></div></div>
      <p class="tfv-msj" id="tfvMsj" role="status"></p>
      ${on.host?`<button type="button" id="tfWpp">📲 ${t3("Volver a mandar el link","Send the link again","Отправить ссылку ещё раз")}</button>`:""}
      <p class="imp-ayuda" id="tfEstado" role="status"></p><button type="button" id="tfReintentar" hidden>🔄 Reintentar</button>
      <button type="button" class="tfd-chico" id="tfvSalir">✖ ${t3("Cancelar","Cancel","Отмена")}</button></div>`);
    if(!document.getElementById("tfv-css")){const st=document.createElement("style");st.id="tfv-css";st.textContent=`.tfv{text-align:center}.tfv h3{margin:6px 0 14px}
.tfv-duelo{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px 0 14px}
.tfv-j{flex:1 1 0;min-width:0;display:flex;flex-direction:column;align-items:center;gap:6px}
.tfv-j .tfv-av{width:84px;height:84px;border-radius:50%;object-fit:cover;border:3px solid #FFD23F;box-shadow:0 0 0 4px #FFD23F33;background:#ffffff14;display:flex;align-items:center;justify-content:center;font-size:2.4rem}
.tfv-j b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:1.05rem}.tfv-j small{font-size:1.3rem;line-height:1}
.tfv-j.esperando .tfv-av{border-color:#ffffff55;box-shadow:none;animation:tfvLatido 1.2s ease-in-out infinite}
.tfv-j.esperando b{opacity:.8;font-weight:700}.tfv-j.esperando b::after{content:"";animation:tfvPuntos 1.2s steps(4) infinite}
.tfv-vs{font-family:'Luckiest Guy',inherit;font-size:2rem;color:#FFD23F;text-shadow:0 3px 0 #0008;flex:none}
.tfv-msj{min-height:1.4em;font-weight:800;color:#FFD23F;margin:0 0 10px}
@keyframes tfvLatido{50%{transform:scale(.92);opacity:.6}}@keyframes tfvPuntos{0%{content:""}25%{content:"."}50%{content:".."}75%{content:"..."}}`;document.head.appendChild(st);}
    const w=raiz.querySelector("#tfWpp");if(w)w.onclick=()=>{try{window.open("https://wa.me/?text="+encodeURIComponent(textoInvitacion()),"_blank");}catch(e){}};
    q("tfReintentar").onclick=()=>{if(on&&on.reconectar)on.reconectar();};
    q("tfvSalir").onclick=()=>{cerrarSala();configurar();};
    pintarVs();
  }
  function pintarVs(){
    const a=raiz&&raiz.querySelector("#tfvA"),b=raiz&&raiz.querySelector("#tfvB");if(!a||!b||!on)return;
    const ficha=(j,yoMismo)=>`${j&&j.av?`<img class="tfv-av" src="assets/avatars/${esc(j.av)}.webp" alt="">`:`<span class="tfv-av">🙂</span>`}<b>${esc(j?j.nombre:"")}${yoMismo?" ("+t3("vos","you","ты")+")":""}</b><small>${j&&j.pais?banderaDe(j.pais):""}</small>`;
    const yoJ={nombre:yo(),av:miAvatar(),pais:miPais()},otro=on.jug.find(j=>j.pid!==on.pid);
    a.innerHTML=ficha(yoJ,true);
    if(otro){b.className="tfv-j";b.innerHTML=ficha(otro,false);}
    else{b.className="tfv-j esperando";b.innerHTML=`<span class="tfv-av">❔</span><b>${on.host?t3("Ingresando","Joining","Подключается"):esc(on.defDe||"")}</b><small></small>`;}
    const msj=raiz.querySelector("#tfvMsj");
    if(on.host&&otro&&!on.vsArranque){on.vsArranque=true;const sala=on;let n=3;
      const tic=()=>{if(on!==sala||on.fase!=="lobby")return;if(n<=0){if(on.jug.length>=2)nuevaRonda();else{on.vsArranque=false;pintarVs();}return;}
        if(msj)msj.textContent="¡"+t3("Entró","Joined:","Вошёл")+" "+otro.nombre+"! "+t3("Arranca en","Starting in","Старт через")+" "+n+"…";n--;on.timers.push(setTimeout(tic,1000));};tic();}
    else if(msj&&!otro)msj.textContent=on.host?t3("Esperando que tu amigo toque el link…","Waiting for your friend to tap the link…","Ждём, пока друг откроет ссылку…"):"";
    else if(msj&&!on.host)msj.textContent=t3("¡Ya casi! Arranca enseguida…","Almost there! Starting soon…","Почти! Сейчас начнём…");
  }
  function pintarJugadores(){
    if(on&&on.defVs&&on.fase==="lobby")pintarVs();
    const ul=raiz&&raiz.querySelector("#tfJugs");if(!ul||!on)return;
    ul.innerHTML=on.jug.map(j=>`<li><span>${esc(j.nombre)}${j.pid===on.pid?gyaT(" (vos)"," (you)"):""}</span><b>${on.ganadas[j.pid]?on.ganadas[j.pid]+" pts":""}</b></li>`).join("");
  }
  /* ===== Jugar online (contra jugadores bot, como "Jugar online" de la rueda) =====
     Se simula una sala: el jugador es el anfitrión y los bots responden con
     palabras de las listas (TUTTI_LISTAS / TUTTI_BOTS), cada uno con su
     habilidad (cuántas categorías completa) y su velocidad (cuándo canta
     BASTA). A veces se equivocan al tipear. No hay red: mandar() solo llama
     a manejar() porque on.cli es null. */
  const BOT_NOMBRES=["Fede_UY","Male98","Tomi_ARG","CamiMdeo","PatoCanario","Vale_Punta","Juli.Salto","Nacho_10","Sofi.Cba","Lucho_MVD"];
  /* 22/12/2026: en inglés, rivales con nombres de EE. UU. (nada rioplatense). */
  const BOT_MAYORES_EN=[{n:"Grandpa_Joe",g:"m"},{n:"Linda1958",g:"f"},{n:"Bob_Miller",g:"m"},{n:"Peggy.Ohio",g:"f"},{n:"Frank65",g:"m"},{n:"Betty_TX",g:"f"},{n:"Walt_Iowa",g:"m"},{n:"Carol.NJ",g:"f"}],BOT_MAYORES_ES=[{n:"Abuelo_Tito",g:"m"},{n:"Marta1958",g:"f"},{n:"Don_Carlos",g:"m"},{n:"Nelly.Salto",g:"f"},{n:"Raúl_Pocitos",g:"m"},{n:"Chela_MVD",g:"f"},{n:"Oscar65",g:"m"},{n:"Beba.Minas",g:"f"}];
  /* Velocidad humana por categoría (pensar + escribir en el celular):
     normal 3,5-5 s, difícil (rivales rápidos) 3-4,5 s (como estaba, Gonzalo: "el difícil está bien"), persona mayor 9-14 s
     (25/10/2026: Gonzalo completaba todo y los bots "normales" iban por la 2ª categoría).
     Las categorías y letras difíciles llevan un 25% más. "hab" es la
     probabilidad de saber una palabra para cada categoría. */
  const MODOS_BOT={
    normal:{nombre:"🙂 Normal",desc:"Rivales a velocidad normal",seg:[3.5,5],hab:[.9,.97]},
    dificil:{nombre:"⚡ Difícil",desc:"Rivales rápidos que cantan BASTA enseguida",seg:[3,4.5],hab:[.96,1]},
    mayor:{nombre:"👴 "+gyaT("Persona mayor","Relaxed players"),desc:gyaT("Rivales tranquilos, sin apuro","Easygoing opponents, no rush"),seg:[9,14],hab:[.75,.9]}};
  const CATS_DIFICILES=["Famoso","Marca","Película o serie","Cosa","Profesión"],LETRAS_DIFICILES=window.GYA_RU?"ЕИУЧШ":"UIJV";
  const azar=(a,b)=>a+Math.random()*(b-a);
  const avatarImg=a=>a?`<img class="tf-av" src="assets/avatars/${esc(a)}.webp" alt="">`:`<span class="tf-av">🙂</span>`;
  function elegirBots(n,modo){
    /* 25/12/2026 (Gonzalo): online difícil pero ganable, con azar; los primeros 5 Tutti online, nivel mediano. */
    let nLiga=0;if(modo==="liga"){try{nLiga=Number(localStorage.getItem("gya_tf_liga_n"))||0;localStorage.setItem("gya_tf_liga_n",String(nLiga+1));}catch(e){nLiga=99;}}
    const M=modo==="liga"?(nLiga<5?{seg:[3.8,5.2],hab:[.86,.94]}:{seg:[3.3,4.9],hab:[.91,.98]}):(MODOS_BOT[modo]||MODOS_BOT.normal);
    let pool=modo==="mayor"?(window.GYA_IDIOMA==="en"&&!window.GYA_RU&&!window.GyaRuMenuActive?.()?BOT_MAYORES_EN:BOT_MAYORES_ES).slice():(typeof NOMBRES_ONLINE!=="undefined"?NOMBRES_ONLINE.slice():BOT_NOMBRES.map(x=>({n:x,g:Math.random()<.5?"m":"f"})));
    pool=pool.filter(p=>p.n.toLowerCase()!==yo().toLowerCase());
    const out=[];
    while(out.length<n&&pool.length){
      const p=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
      const av=p.g==="m"?(typeof AVATARES_M!=="undefined"?AVATARES_M:[]):(typeof AVATARES_F!=="undefined"?AVATARES_F:[]);
      out.push({nombre:String(p.n).slice(0,14),avatar:av.length?av[Math.floor(Math.random()*av.length)]:null,hab:azar(M.hab[0],M.hab[1]),seg:M.seg});
    }
    return out;
  }
  /* Popup de "Jugar online": elegir contra qué tipo de rivales. */
  function elegirModoOnline(){
    if(document.querySelector(".tf-modos"))return;
    const c=document.createElement("div");c.className="pf-confirmar tf-modos";
    c.innerHTML=`<div class="mg-panel pf-caja"><h3>🌐 Jugar online</h3><p class="imp-ayuda">¿Contra qué rivales querés jugar?</p>
      ${Object.entries(MODOS_BOT).map(([k,m])=>`<button type="button" class="tf-modo" data-m="${k}"><b>${m.nombre}</b><small>${m.desc}</small></button>`).join("")}
      <button type="button" data-x="1">Cancelar</button></div>`;
    c.addEventListener("click",e=>{const b=e.target.closest("button");if(!b&&e.target!==c)return;c.remove();if(b&&b.dataset.m)jugarBots(b.dataset.m);});
    document.body.appendChild(c);
  }
  function jugarBots(modo,liga=null,prueba=false,defensa=false){
    if(!prueba&&window.Fichas&&!Fichas.usar("tutti-frutti",()=>jugarBots(modo,liga,false,defensa)))return;
    nuevaSala(true,"BOTS");on.bots=true;on.modoBots=modo;on.liga=liga;on.defensa=!!defensa&&!liga;
    /* 18/12/2026 publicidad (?probar=1): una sola ronda real contra la máquina y después a registrarse. */
    if(prueba){on.prueba=true;on.tot=1;}
    const bots=liga?[{...elegirBots(1,modo)[0],nombre:liga.nombre,avatar:liga.avatar}]:elegirBots(2+Math.floor(Math.random()*2),modo),miAv=typeof perfil!=="undefined"&&perfil&&perfil.avatar;
    PantallaFija.activar({completa:false});
    if(liga){
      const salaLiga=on,b=bots[0];
      on.jug.push({pid:"liga-rival",nombre:b.nombre,bot:b});
      pantalla(`<div class="imp-centro"><div class="imp-quien">⚔️ ${gyaT("Emparejamiento listo","Match ready")}</div><p class="imp-ayuda">${gyaT("Rival virtual","Virtual opponent")}</p><ul class="tf-online"><li>${avatarImg(miAv)}<b>${esc(yo())} (${gyaT("vos","you")})</b><em>✔</em></li><li>${avatarImg(b.avatar)}<b>${esc(b.nombre)}</b><em>✔</em></li></ul></div>`);
      on.timers.push(setTimeout(()=>{if(on===salaLiga&&on.fase==="lobby")nuevaRonda();},750));
      return;
    }
    pantalla(`<div class="imp-centro"><div class="buscando-spinner"></div><div class="imp-quien" id="tfBusca">🌐 Buscando jugadores online…</div>
      <p class="imp-ayuda">${on.defensa?"🌎 "+t3("Defendé tu país","Defend your country","Защити свою страну")+" "+banderaDe(miPais()):liga?"Liga competitiva online":esc((MODOS_BOT[modo]||MODOS_BOT.normal).nombre)}</p>
      <ul class="tf-online" id="tfOnline"><li>${avatarImg(miAv)}<b>${esc(yo())}${gyaT(" (vos)"," (you)")}</b><em>✔ listo</em></li></ul></div>`);
    let t=1200;
    bots.forEach((b,k)=>{t+=700+Math.random()*1100;on.timers.push(setTimeout(()=>{
      if(!on||!on.bots)return;const pid="bot"+k+Math.random().toString(36).slice(2,7);
      on.jug.push({pid,nombre:b.nombre,bot:b});
      const ul=raiz&&raiz.querySelector("#tfOnline");if(ul)ul.insertAdjacentHTML("beforeend",`<li class="tf-entra">${avatarImg(b.avatar)}<b>${esc(b.nombre)}</b><em>✔ listo</em></li>`);
      if(typeof bip==="function")bip(660+k*80,.08,"sine",.04);
    },t));});
    on.timers.push(setTimeout(()=>{if(!on||!on.bots)return;const e=raiz&&raiz.querySelector("#tfBusca");if(e)e.textContent="✅ ¡Sala completa! Arranca la partida…";
      on.timers.push(setTimeout(()=>{if(on&&on.bots&&on.fase==="lobby")nuevaRonda();},1400));},t+700));
  }
  function respuestaBot(cat,letra,hab){
    if(Math.random()>hab)return "";
    if(enPartida()){const opts=(langPartida()==="ru"?ruWords(cat):enWords(cat)).filter(w=>NORM(w)[0]===String(letra).toLowerCase());return opts.length?opts[Math.floor(Math.random()*opts.length)]:"";}
    const k=CLAVE_CAT[cat],B=window.TUTTI_BOTS||{},L=window.TUTTI_LISTAS||{};
    /* Famoso/Marca/Película: también las listas grandes, así no ponen todos lo mismo (Puma, Pablo Picasso…). */
    const W=window,src=k==="wiki"?(cat==="Famoso"?B.famoso+","+(W.TUTTI_FAMOSOS||""):cat==="Marca"?B.marca+","+(W.TUTTI_MARCAS||""):B.pelicula+","+(W.TUTTI_PELICULAS||"")):k==="dic"?B.cosa:L[k];
    const l=String(letra).toLowerCase();
    const opc=String(src||"").split(",").map(x=>x.trim()).filter(x=>x.length>2&&NORM(x)[0]===l);
    if(!opc.length)return "";
    let w=opc[Math.floor(Math.random()*opc.length)];
    if(w===w.toLowerCase())w=w.split(" ").map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(" ");
    /* De vez en cuando, error de tipeo (como una persona apurada). */
    if(Math.random()<.05&&w.length>6){const i=1+Math.floor(Math.random()*(w.length-2));w=w.slice(0,i)+w.slice(i+1);}
    return w;
  }
  /* Cada bot "escribe" categoría por categoría: se calcula cuándo termina
     cada una (acumulado). Si completa todo antes del tiempo, canta BASTA. */
  function planBots(){
    const n=on.n,T=on.tiempo*1000,t0=Date.now(),letraDif=LETRAS_DIFICILES.includes(on.letra);
    on.botT0=t0;on.botResp={};
    on.jug.filter(j=>j.bot).forEach(j=>{
      const r=on.cats.map(c=>respuestaBot(c,on.letra,j.bot.hab));on.botResp[j.pid]=r;
      let acc=t0;j.bot.listas=r.map((w,i)=>{let d=azar(j.bot.seg[0],j.bot.seg[1])*1000;
        if(CATS_DIFICILES.includes(on.cats[i]))d*=1.25;if(letraDif)d*=1.25;if(!w)d*=.6;acc+=d;return acc;});
      j.bot.fin=acc;
      if(r.every(Boolean)&&j.bot.fin<t0+T)on.timers.push(setTimeout(()=>{if(on&&on.n===n&&on.fase==="jugando"&&!on.basta)manejar({t:"basta",n,pid:j.pid});},j.bot.fin-Date.now()));
    });
  }
  /* Al cortar la ronda, cada bot entrega solo lo que llegó a escribir. */
  function respuestasBots(){
    const n=on.n,ahora=Date.now();
    on.jug.filter(j=>j.bot).forEach(j=>{
      const r=(on.botResp&&on.botResp[j.pid])||[],listas=j.bot.listas||[];
      const parcial=r.map((w,i)=>listas[i]!=null&&listas[i]<=ahora?w:"");
      /* Al instante: con demora, si tocabas "Continuar" rápido los resultados
         salían antes de que llegaran y los bots quedaban todos en 0. */
      manejar({t:"resp",n,pid:j.pid,r:parcial});
    });
  }
  function nuevaRonda(){
    if(on&&on.defensa&&on.host&&!on.defMatch){if(!on.defPidiendo)defPedirPartida();return;}
    /* Las letras que ya salieron se recuerdan en el celular del anfitrión
       (no solo en la sala): así no se repiten en la revancha aunque la sala
       se haya vuelto a crear o la app se haya recargado. Recién cuando
       salieron las 20 se empieza de nuevo. */
    let guardadas=[];try{guardadas=JSON.parse(localStorage.getItem(langPartida()==="ru"?"gya_tf_letras_usadas_ru":enPartida()?"gya_tf_letras_usadas_en":"gya_tf_letras_usadas")||"[]");}catch(e){}
    on.usadas=[...new Set([...(on.usadas||[]),...(Array.isArray(guardadas)?guardadas:[])])].filter(l=>LETRAS.includes(l));
    let libres=LETRAS.filter(l=>!on.usadas.includes(l));if(on.prueba){const f=libres.filter(l=>!LETRAS_DIFICILES.includes(l)&&l!=="H"&&l!=="O"&&l!=="N");if(f.length)libres=f;}if(!libres.length){on.usadas=[];libres=LETRAS.slice();}
    const l=(on.defensa&&on.defMatch&&on.defMatch.letras[on.rj||0])||libres[Math.floor(Math.random()*libres.length)];on.usadas.push(l);
    try{localStorage.setItem(langPartida()==="ru"?"gya_tf_letras_usadas_ru":enPartida()?"gya_tf_letras_usadas_en":"gya_tf_letras_usadas",JSON.stringify(on.usadas));}catch(e){}
    on.rj=(on.rj||0)+1;on.tot=on.tot||RONDAS;
    mandar({t:"ronda",idioma:on.idioma,n:on.n+1,rj:on.rj,tot:on.tot,letra:l,cats:on.cats,tiempo:on.tiempo,usadas:on.usadas.slice(),dm:on.defensa&&on.defMatch?on.defMatch.id:undefined});
  }
  /* Chat de la sala: los mensajes viajan por la misma sala ({t:"chat"}). */
  let chatBtn=null,chatPanel=null,noLeidos=0;
  function actualizarChat(){
    const ver=!!(on&&raiz&&!on.bots&&on.fase!=="jugando");
    if(!ver){if(chatBtn)chatBtn.hidden=true;cerrarChat();if(!on)noLeidos=0;return;}
    if(!chatBtn){chatBtn=document.createElement("button");chatBtn.type="button";chatBtn.className="tf-chat-btn";chatBtn.setAttribute("aria-label","Chat");chatBtn.innerHTML='💬<span> Chat</span><i hidden></i>';chatBtn.onclick=abrirChat;}
    /* Que no tape nombres ni puntos: en las pantallas va arriba a la izquierda
       (enfrente de «✕ Salir»); en la sala del anfitrión, debajo de la lista. */
    const arriba=raiz.querySelector(".qns-pantalla"),lista=!arriba&&raiz.querySelector("#tfJugs");
    chatBtn.classList.toggle("tf-chat-arriba",!!arriba);chatBtn.classList.toggle("tf-chat-en-lista",!!lista);
    const dest=arriba||(lista&&lista.parentNode)||document.body;
    if(lista){if(chatBtn.previousElementSibling!==lista)lista.after(chatBtn);}else if(chatBtn.parentNode!==dest)dest.appendChild(chatBtn);
    chatBtn.hidden=!!chatPanel;const i=chatBtn.querySelector("i");i.hidden=!noLeidos;i.textContent=noLeidos>9?"9+":noLeidos;
  }
  function abrirChat(){
    if(!on)return;noLeidos=0;
    if(!chatPanel){
      chatPanel=document.createElement("div");chatPanel.className="tf-chat";
      chatPanel.innerHTML=`<div class="tf-chat-cab"><b>💬 Chat de la sala</b><button type="button" data-x="1" aria-label="Cerrar">✕</button></div>
        <ul class="tf-chat-lista"></ul>
        <div class="tf-chat-rapidos">${["😂","👍","👎","🤔","🔥","🙏"].map(e=>`<button type="button" data-e="${e}">${e}</button>`).join("")}</div>
        <form class="tf-chat-escribir"><input maxlength="140" placeholder="Escribí algo…" autocomplete="off" enterkeyhint="send"><button type="submit">➤</button></form>`;
      chatPanel.addEventListener("click",e=>{if(e.target.closest("[data-x]")){cerrarChat();actualizarChat();return;}const r=e.target.closest("[data-e]");if(r)enviarChat(r.dataset.e);});
      chatPanel.querySelector("form").onsubmit=e=>{e.preventDefault();const inp=chatPanel.querySelector("input");enviarChat(inp.value);inp.value="";};
      ["pointerdown","touchstart","keydown"].forEach(t=>chatPanel.addEventListener(t,ev=>ev.stopPropagation()));
      document.body.appendChild(chatPanel);
    }
    pintarChat();actualizarChat();
  }
  function cerrarChat(){if(chatPanel){chatPanel.remove();chatPanel=null;}}
  function pintarChat(){
    if(!chatPanel||!on)return;const l=chatPanel.querySelector(".tf-chat-lista");
    l.innerHTML=(on.chat||[]).map(c=>c.sis?`<li class="sis">${esc(c.txt)}</li>`:`<li class="${c.pid===on.pid?"mio":""}"><small>${esc(c.nombre)}</small>${esc(c.txt)}</li>`).join("")||`<li class="sis">Escriban acá para hablar las respuestas 👇</li>`;
    l.scrollTop=l.scrollHeight;
  }
  function enviarChat(t){t=String(t||"").trim().slice(0,140);if(!t||!on)return;mandar({t:"chat",id:Math.random().toString(36).slice(2,9),nombre:yo(),txt:t});}
  function anotarChat(txt){if(!on)return;on.chat=on.chat||[];on.chat.push({sis:true,txt});if(on.chat.length>80)on.chat.shift();if(chatPanel)pintarChat();}
  function manejar(m){
    if(!on)return;
    if(m.t==="chat"){
      on.chat=on.chat||[];if(on.chat.some(x=>x.id===m.id))return;
      on.chat.push({id:m.id,pid:m.pid,nombre:String(m.nombre||"Jugador").slice(0,14),txt:String(m.txt||"").slice(0,140)});if(on.chat.length>80)on.chat.shift();
      if(chatPanel)pintarChat();else if(m.pid!==on.pid){noLeidos++;if(typeof vibrar==="function")vibrar(20);actualizarChat();}
      return;
    }
    if(m.t==="hola"&&on.host){
      if(!on.jug.some(j=>j.pid===m.pid)){if(on.jug.length>=(on.liga?.real?2:MAXJ))return;on.jug.push({pid:m.pid,nombre:String(m.nombre||"Jugador").slice(0,14),idioma:m.bilingue===1?idiomaDe(m.idioma):on.idioma,av:/^avatar-\d{2}$/.test(String(m.av||""))?m.av:null,pais:/^[A-Z]{2}$/.test(String(m.pais||""))?m.pais:null});}
      difundirSala();pintarJugadores();
    }else if(m.t==="sala"&&!on.host){
      on.idioma=idiomaDe(m.idioma);
      on.jug=Array.isArray(m.jug)?m.jug:[];on.ganadas=m.ganadas||{};on.rg=m.rg||{};on.re=m.re||{};on.cats=m.cats||on.cats;on.tiempo=m.tiempo||on.tiempo;pintarJugadores();
    }else if(m.t==="chau"){
      const eraHost=!on.host&&on.jug[0]&&on.jug[0].pid===m.pid,quien=(on.jug.find(j=>j.pid===m.pid)||{}).nombre;
      if(quien&&!eraHost&&typeof mostrarToast==="function")mostrarToast("🚪",quien+" salió de la partida.","Se fue "+quien);
      on.jug=on.jug.filter(j=>j.pid!==m.pid);
      if(eraHost){cerrarSala();if(raiz){configurar();estado("El anfitrión cerró la sala.");}return;}
      if(on.host)difundirSala();pintarJugadores();
    }else if(m.t==="ronda"){
      /* El mismo aviso de ronda puede llegar dos veces (llega por varios
         servidores a la vez y alguno se atrasa): si ya estamos en esa ronda
         o en una posterior, se ignora. Antes volvía a sortear la letra en
         pantalla y borraba lo que el jugador había escrito. */
      if(Number(m.n)<=Number(on.n||0)&&on.fase!=="lobby")return;
      if(m.dm&&!on.host)defUnirse(m.dm);
      on.idioma=idiomaDe(m.idioma);on.n=m.n;if(Array.isArray(m.usadas))on.usadas=m.usadas.slice();on.rj=m.rj||on.rj;on.tot=m.tot||on.tot||RONDAS;on.letra=m.letra;on.cats=m.cats;on.tiempo=m.tiempo;on.fase="jugando";on.resps={};on.extra={};on.apeladas={};on.anuladas={};on.salidas={};on.avisoSalida=0;on.salidaPend=false;on.ganador=null;on.basta=null;on.mias=Array(on.cats.length).fill("");on.envie=false;
      jugarOnline();
    }else if(m.t==="basta"&&m.n===on.n){
      if(!on.basta){on.basta=m.pid;if(on.host)on.ganador=m.pid;}
      cortarRonda(m.pid);
    }else if(m.t==="resp"&&m.n===on.n){
      on.resps[m.pid]=Array.isArray(m.r)?m.r.map(x=>String(x||"").slice(0,30)):[];
      if(on.host&&on.jug.every(j=>on.resps[j.pid]))publicarResultado();
    }else if(m.t==="extra"&&m.n===on.n){
      on.extra=on.extra||{};on.extra[m.a+"|"+m.i]=Math.max(0,Math.min(20,Number(m.p)||0));pintarVotos();
      /* Con que uno solo le sume ya cuenta: a los demás se les cierra el aviso de apelación. */
      if(Number(m.p)>0){const ap=document.querySelector(`.tf-apelacion[data-k="${m.a}|${m.i}"]`);if(ap){ap.remove();if(m.pid!==on.pid&&typeof mostrarToast==="function"){const q2=(on.jug.find(j=>j.pid===m.pid)||{}).nombre||"Alguien";mostrarToast("✅",q2+" ya le sumó los puntos.");}}}
    }else if(m.t==="voto"&&m.n===on.n){
      /* Los votos para anular respuestas se retiraron. Ignorar mensajes de
         clientes con una versión anterior evita cambiar los puntos. */
      return;
    }else if(m.t==="apela"&&m.n===on.n){
      on.apeladas=on.apeladas||{};on.apeladas[m.a+"|"+m.i]=true;pintarVotos();
      const quien=(on.jug.find(j=>j.pid===m.a)||{}).nombre||"Alguien",pal=(on.resps[m.a]||[])[m.i]||"",cat=on.cats[m.i]||"";
      anotarChat("🙋 "+quien+" apela «"+pal+"» ("+cat+")");
      if(m.a!==on.pid&&on.fase==="resultado")apelacion(m.a,m.i);
    }else if(m.t==="anula"&&m.n===on.n){
      on.anuladas=on.anuladas||{};const k=m.a+"|"+m.i;if(m.v)on.anuladas[k]=true;else delete on.anuladas[k];pintarVotos();
      const quien=(on.jug.find(j=>j.pid===m.pid)||{}).nombre||"Alguien",de=(on.jug.find(j=>j.pid===m.a)||{}).nombre||"",pal=(on.resps[m.a]||[])[m.i]||"";
      const txt=(m.v?"🚫 "+quien+" anuló":"↩️ "+quien+" devolvió")+" «"+pal+"» de "+de+" ("+etiq(on.cats[m.i]||"")+")";
      anotarChat(txt);if(m.pid!==on.pid&&typeof mostrarToast==="function")mostrarToast(m.v?"🚫":"↩️",txt);
      document.querySelector(`.tf-pide-anular[data-k="${k}"]`)?.remove();
    }else if(m.t==="pideanular"&&m.n===on.n){
      /* Como Apelar al revés: el que quiere anular pregunta y los demás deciden. */
      const quien=(on.jug.find(j=>j.pid===m.pid)||{}).nombre||"Alguien",de=(on.jug.find(j=>j.pid===m.a)||{}).nombre||"",pal=(on.resps[m.a]||[])[m.i]||"";
      anotarChat("🚫 "+quien+gyaT(" pide anular «"," asks to cancel «")+pal+gyaT("» de ","» from ")+de+" ("+etiq(on.cats[m.i]||"")+")");
      if(m.pid!==on.pid&&on.fase==="resultado")pedidoAnular(m.pid,m.a,m.i);
    }else if(m.t==="vale"&&m.n===on.n){
      const quien=(on.jug.find(j=>j.pid===m.pid)||{}).nombre||"Alguien",pal=(on.resps[m.a]||[])[m.i]||"",txt="✅ "+quien+gyaT(" eligió no anular «"," chose not to cancel «")+pal+"».";
      anotarChat(txt);document.querySelector(`.tf-pide-anular[data-k="${m.a}|${m.i}"]`)?.remove();
      if(m.pid!==on.pid&&typeof mostrarToast==="function")mostrarToast("✅",txt);
    }else if(m.t==="salio"&&m.n===on.n){
      on.salidas=on.salidas||{};const c=Math.min(SALIDAS_MAX,Number(m.c)||0);
      if(m.pid===on.pid&&document.hidden)return;
      if(c<=(m.pid===on.pid?(on.avisoSalida||0):salidasDe(m.pid)))return;
      if(m.pid===on.pid)on.avisoSalida=c;else on.salidas[m.pid]=c;
      const quien=(on.jug.find(j=>j.pid===m.pid)||{}).nombre||"Alguien";
      if(typeof mostrarToast==="function"){
        if(m.pid===on.pid)mostrarToast(c>=SALIDAS_MAX?"🚫":"👀",c>=SALIDAS_MAX?"Saliste 3 veces: perdés los puntos de esta ronda.":"Saliste del juego. Aviso "+c+" de "+SALIDAS_MAX+": a la "+SALIDAS_MAX+"ª perdés los puntos de la ronda.","No vale salir");
        else mostrarToast(c>=SALIDAS_MAX?"🚫":"👀",c>=SALIDAS_MAX?quien+" salió 3 veces: pierde los puntos de esta ronda.":quien+": ¡no vale hacer trampa! Aviso "+c+" de "+SALIDAS_MAX+".",quien+" salió del juego");
      }
      anotarChat((c>=SALIDAS_MAX?"🚫 ":"👀 ")+quien+" salió del juego ("+c+" de "+SALIDAS_MAX+")");
      if(on.fase==="resultado")pintarVotos();
    }else if(m.t==="objecion"&&m.n===on.n){
      /* Las objeciones para quitar puntos también se retiraron. */
      return;
    }else if(m.t==="final"){
      on.ganadas=m.ganadas||on.ganadas;on.rg=m.rg||{};on.re=m.re||{};on.jug=m.jug||on.jug;on.tot=m.tot||on.tot;mostrarFinal();
    }else if(m.t==="resultado"&&m.n===on.n&&!on.host){
      on.resps=m.resps||{};on.ganador=m.ganador;on.ganadas=m.ganadas||on.ganadas;on.jug=m.jug||on.jug;on.marcas=m.marcas||{};reforzarMarcas();mostrarResultado();
    }
  }
  /* Ronda: animación de la letra y después una categoría por vez. */
  function jugarOnline(){
    cerrarApelaciones();
    PantallaFija.activar({completa:false});
    if(on.rj===1&&tecladoHorizontal()){
      pantalla(`<div class="tf-mic-aviso" role="dialog" aria-modal="true" aria-labelledby="tfMicTitulo"><div class="tf-mic-aviso-caja">
        <h3 id="tfMicTitulo">🎙️ Micrófono para jugar</h3>
        <p>Para una mejor jugabilidad en horizontal, recomendamos responder con el micrófono.</p>
        <p>Quedará encendido durante la ronda y se pausará al llegar a <b>¡BASTA!</b>. Podés volver a activarlo con el botón del juego.</p>
        <div class="tf-mic-aviso-botones"><button type="button" id="tfVozNo">No, escribir</button><button type="button" id="tfVozSi">Sí, usar micrófono</button></div>
        <small id="tfVozPermiso" role="status"></small>
      </div></div>`);
      q("tfVozNo").onclick=()=>{pararMicrofono();micAviso="";sortearLetra();};
      q("tfVozSi").onclick=async()=>{
        q("tfVozSi").disabled=true;q("tfVozNo").disabled=true;q("tfVozPermiso").textContent="Solicitando permiso para el micrófono…";
        await activarMicrofono(true);
        if(on&&on.fase==="jugando"&&!on.basta)sortearLetra();
      };
      return;
    }
    sortearLetra();
  }
  function sortearLetra(){
    if(!raiz||!on||on.fase!=="jugando"||on.basta)return;
    pantalla(`<div class="imp-centro"><div class="imp-quien">🎲 ${gyaT("Ronda","Round")} ${on.rj||1} ${gyaT("de","of")} ${on.tot||RONDAS} · ${gyaT("sorteando la letra…","drawing the letter…")}</div><div class="tf-ficha"><img src="${ARTE("ficha")}" alt="" draggable="false"><div class="tf-letra" id="tfLetra">?</div></div></div>`);
    let k=0;const giro=()=>{if(!raiz||!on)return;const el=q("tfLetra");if(!el)return;
      if(k<12){el.textContent=LETRAS[Math.floor(Math.random()*LETRAS.length)];if(typeof bip==="function")bip(600+k*25,.04,"square",.03);k++;setTimeout(giro,60+k*8);return;}
      el.textContent=on.letra;el.classList.add("tf-final");if(typeof bip==="function"){bip(784,.15);setTimeout(()=>bip(1047,.25),120);}setTimeout(campos,800);};
    giro();
  }
  function campos(){
    if(!raiz||!on||on.fase!=="jugando"||on.basta)return;
    on.fin=Date.now()+on.tiempo*1000;on.pend=on.cats.map((_,i)=>i);on.hist=[];
    if(on.bots)planBots();
    if(audioMusica)try{audioMusica.currentTime=0;}catch(e){}
    if(!micActivo)iniciarMusica();
    pantalla(`<div class="qs-tope"><span>🍓 ${gyaT("Letra","Letter")} ${on.letra}</span><b id="tfReloj">${on.tiempo}</b><span></span></div>
      <div class="imp-centro tf-campo"><div class="tf-ficha tf-ficha-chica"><img src="${ARTE("ficha")}" alt="" draggable="false"><div class="tf-letra tf-final tf-chica">${on.letra}</div></div>
      <div class="tf-prog" id="tfProg"></div>
      <button type="button" class="tf-mic-btn" id="tfMic" aria-pressed="false">🎙️ Activar micrófono</button>
      <div id="tfEdit"><div class="imp-quien" id="tfCat"></div>
      <input id="tfInput" maxlength="30" autocomplete="off" autocapitalize="words" enterkeyhint="next" aria-label="Tu palabra">
      <p class="imp-ayuda" id="tfMsg" role="status"></p>
      <div class="mim-btns"><button type="button" class="bb-pasar imp-gris" id="tfAnt">⟵ Anterior</button><button type="button" class="bb-pasar mim-ok" id="tfSig">Siguiente ➜</button></div>
      <div id="tfTeclado" class="tf-teclado-digital" role="group" aria-label="Teclado para responder"></div></div>
      <div id="tfRev" class="tf-rev" hidden></div></div>`);
    const inp=q("tfInput");
    crearTeclado();sincronizarTeclado();pintarMicrofono();
    q("tfMic").onclick=()=>{if(micActivo)pararMicrofono(true);else activarMicrofono();};
    q("tfSig").onclick=confirmarCampo;
    inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();confirmarCampo();}});
    /* Anterior: va a la categoría de antes en el orden (vacía o completa,
       da la vuelta); lo escrito queda guardado. */
    q("tfAnt").onclick=()=>{if(!on||on.fase!=="jugando"||on.basta||!on.pend.length)return;
      guardarCampo();if(todoCompleto()){on.pend=[];revision();return;}const n=on.cats.length;irACampo((on.pend[0]-1+n)%n);};
    /* Los puntitos de arriba también llevan directo a cualquier categoría. */
    q("tfProg").onclick=e=>{const d=e.target.closest("i[data-i]");if(!d||!on||on.fase!=="jugando"||on.basta)return;if(on.pend.length)guardarCampo();irACampo(Number(d.dataset.i));};
    pintarCampo();
    if(micAviso){q("tfMsg").textContent=micAviso;micAviso="";}
    if(micActivo&&micInicioPendiente){micInicioPendiente=false;escucharMicrofono();}
    relojOnline();
  }
  /* «Siguiente» va SIEMPRE a la categoría que sigue en el orden (completa o no, dando la vuelta al final): el jugador
     decide adónde ir; nunca salta solo a otra (Gonzalo, 10/11). */
  function siguienteIncompleta(i){return (i+1)%on.cats.length;}
  function irACampo(k){on.pend=[k,...on.pend.filter(x=>x!==k)];pintarCampo();}
  /* Con todo completo no se manda BASTA solo: se muestran las respuestas
     para corregir la que sea (tocándola) y recién después ¡BASTA!. */
  function revision(){
    if(!raiz||!on)return;const ed=q("tfEdit"),rv=q("tfRev");if(!ed||!rv)return;
    ed.hidden=true;rv.hidden=false;sincronizarTeclado();pintarMicrofono();
    q("tfProg").innerHTML=on.cats.map((c,j)=>`<i class="${on.mias[j]?"ok":""}" data-i="${j}"></i>`).join("");
    rv.innerHTML='<p class="imp-ayuda">¿Todo bien? Tocá una respuesta para corregirla.</p>'+
      on.cats.map((c,j)=>`<button type="button" class="tf-rev-fila" data-i="${j}"><small>${esc(etiq(c))}</small><b>${esc(on.mias[j]||"—")}</b><span>✏️</span></button>`).join("")+
      '<button type="button" class="bb-pasar mim-ok tf-rev-basta" id="tfBasta">✋ ¡BASTA!</button>';
    rv.onclick=e=>{const f=e.target.closest(".tf-rev-fila");if(f&&on&&on.fase==="jugando"&&!on.basta){irACampo(Number(f.dataset.i));return;}
      if(e.target.closest("#tfBasta")&&on&&on.fase==="jugando"&&!on.basta)mandar({t:"basta",n:on.n});};
  }
  function pintarCampo(){
    if(!raiz||!on||!on.pend)return;if(!on.pend.length){revision();return;}const i=on.pend[0];
    {const ed=q("tfEdit"),rv=q("tfRev");if(ed)ed.hidden=false;if(rv)rv.hidden=true;}
    q("tfCat").textContent=etiq(on.cats[i]);
    const inp=q("tfInput");inp.value=on.mias[i]||"";/* 23/12/2026: el texto de ayuda del campo salía en español en el anuncio en inglés. */inp.placeholder=(RU()?"Начинается на ":enUI()?"Starts with ":"Empieza con ")+on.letra+"…";if(langPartida()==="en")cargarDicEn(on.letra);
    sincronizarTeclado();if(!inp.readOnly)try{inp.focus();}catch(e){}
    q("tfProg").innerHTML=on.cats.map((c,j)=>`<i class="${on.mias[j]?"ok":""}${j===i?" act":""}" data-i="${j}"></i>`).join("");
    q("tfMsg").textContent="";
    const a=q("tfAnt");if(a)a.disabled=on.cats.length<2;
  }
  const valida=v=>{v=String(v||"").trim();return v.length>=2&&N(v)[0]===on.letra;};
  const todoCompleto=()=>on.cats.every((c,i)=>valida(on.mias[i]));
  function guardarCampo(){const i=on.pend[0];on.mias[i]=(q("tfInput").value||"").trim().slice(0,30);}
  function confirmarCampo(){
    if(!on||on.fase!=="jugando"||on.basta)return;
    const v=(q("tfInput").value||"").trim();
    /* Vacío: "Siguiente" pasa a la categoría que sigue sin trabar (se puede
       volver después); si ya está todo completo, va a la revisión y al BASTA. */
    if(!v&&on.cats.length>1){guardarCampo();if(todoCompleto()){on.pend=[];revision();return;}irACampo(siguienteIncompleta(on.pend[0]));return;}
    if(v.length<2||N(v)[0]!==on.letra){
      q("tfMsg").textContent=v?"Tiene que empezar con "+on.letra:"Escribí una palabra con "+on.letra;
      const inp=q("tfInput");inp.classList.remove("tf-mal");void inp.offsetWidth;inp.classList.add("tf-mal");return;
    }
    const cat=on.cats[on.pend[0]],actual=on.pend[0];
    guardarCampo();on.hist=(on.hist||[]).filter(x=>x!==on.pend[0]);on.hist.push(on.pend[0]);on.pend.shift();
    if(typeof bip==="function")bip(880,.06,"sine",.04);
    /* Terminó cuando todas las categorías tienen una palabra válida, aunque
       se hayan completado salteando o volviendo con Anterior. */
    if(!on.pend.length||todoCompleto()){on.pend=[];revision();return;}
    /* Sigue en orden hacia adelante (Gonzalo, 10/11): antes volvía a la que se había salteado. */
    irACampo(siguienteIncompleta(actual));
    revisar(cat,v).then(ok=>{if(ok===false&&on&&on.fase==="jugando"){const m=raiz&&raiz.querySelector("#tfMsg");if(m&&(!m.textContent||m.textContent.startsWith("✅")))m.textContent="⚠️ «"+v+"» no la encontré como "+NOM_CAT[cat]+". Al final la pueden votar.";}});
  }
  function relojOnline(){
    if(!raiz||!on||on.fase!=="jugando")return;
    const r=Math.max(0,Math.ceil((on.fin-Date.now())/1000)),el=q("tfReloj");
    if(el){el.textContent=r;if(r<=5&&r>0&&el.dataset.u!==String(r)){el.dataset.u=String(r);if(typeof bip==="function")bip(880,.07);}}
    if(r<=0){cortarRonda(null);return;}
    on.timers.push(setTimeout(relojOnline,250));
  }
  /* BASTA (o tiempo): todos mandan lo que tienen; el anfitrión junta y publica. */
  function cortarRonda(quien){
    if(!on||on.fase!=="jugando")return;
    pararMicrofono();
    detenerMusica();
    if(on.pend&&on.pend.length&&q("tfInput")){const v=(q("tfInput").value||"").trim();if(v.length>=2&&N(v)[0]===on.letra)guardarCampo();}
    on.fase="cortada";
    const nombre=(on.jug.find(j=>j.pid===quien)||{}).nombre;
    /* El aviso fuerte de ¡BASTA! suena para todos apenas se corta la ronda,
       tanto si lo cantamos nosotros como si lo hizo otro jugador. */
    if(quien&&typeof sonidoErrorExt==="function")sonidoErrorExt();
    if(quien&&typeof bip==="function"){bip(523,.14,"square",.06);setTimeout(()=>bip(392,.3,"square",.06),150);if(quien===on.pid)setTimeout(()=>[523,659,784].forEach((f,i)=>setTimeout(()=>bip(f,.16,"triangle",.05),i*110)),420);}
    if(typeof vibrar==="function")vibrar([80,50,80]);
    pantalla(`<div class="imp-centro">${quien?`<img class="tf-basta-img" src="${ARTE("basta")}" alt="¡BASTA!" draggable="false">`:`<div class="imp-rol">⏰ ¡Tiempo!</div>`}
      <p class="imp-ayuda">${quien?(quien===on.pid?"¡Completaste todo primero!":"<b>"+esc(nombre||"Alguien")+"</b> completó todo primero."):"Nadie llegó a completar todo."}</p>
      <p class="imp-ayuda">Juntando las respuestas…</p>
      ${on.host?`<button type="button" class="bb-pasar" id="tfYa">▶ Continuar</button>`:""}</div>`);
    const ya=raiz&&raiz.querySelector("#tfYa");if(ya)ya.onclick=()=>{if(on&&on.fase==="cortada")publicarResultado();};
    if(!on.envie){on.envie=true;mandar({t:"resp",n:on.n,r:on.mias});}
    if(on.bots)respuestasBots();
    if(on.host)on.timers.push(setTimeout(()=>{if(on&&on.fase==="cortada")publicarResultado();},2500));
  }
  /* Puntos por categoría: 10 si nadie más puso lo mismo, 5 si se repite,
     20 si sos el único que la completó, 0 si está vacía o no vale.
     El anfitrión revisa las respuestas (✓/⚠️) y manda las marcas a todos.
     Las dudosas se pueden apelar; una ✓ no se puede anular. */
  async function publicarResultado(){
    if(!on||!on.host||on.fase==="resultado"||on.calculando)return;
    on.calculando=true;
    const marcas={};
    await Promise.all(on.jug.map(async j=>{const r=on.resps[j.pid]||[];marcas[j.pid]=await Promise.all(on.cats.map((c,i)=>r[i]?revisar(c,r[i],idiomaJugador(j.pid)).then(x=>x===null?true:x).catch(()=>true):Promise.resolve(false)));}));
    on.calculando=false;if(!on||on.fase==="resultado")return;
    on.fase="resultado";on.marcas=marcas;registrarDudas(marcas);
    mandar({t:"resultado",n:on.n,resps:on.resps,ganador:on.ganador,ganadas:on.ganadas,jug:on.jug,marcas});
    mostrarResultado();
  }
  const marca=(a,i)=>!!(on.marcas&&on.marcas[a]&&on.marcas[a][i]);
  /* Una respuesta validada mantiene sus puntos: otros jugadores no pueden
     anularla. Las dudosas se revisan mediante Apelar y el sumador. */
  function vale(a,i){return !!((on.resps[a]||[])[i])&&marca(a,i)&&!anulada(a,i);}
  /* Anular: cualquiera puede marcar una respuesta que está mal (aunque el
     juego la haya dado por buena) → vale 0 y los puntos de los demás se
     recalculan (ej.: el otro pasa a 20 si queda como único). */
  const anulada=(a,i)=>!!(on.anuladas&&on.anuladas[a+"|"+i]);
  function puntosRonda(){
    const pts={};on.jug.forEach(j=>pts[j.pid]=Array(on.cats.length).fill(0));
    on.cats.forEach((c,i)=>{
      /* Una ⚠️ a la que le sumaron puntos cuenta como respondida para los
         demás: si no, el otro seguía con 20 ("sos el único") aunque sí respondí. */
      const validos=on.jug.filter(j=>!penalizado(j.pid)&&!anulada(j.pid,i)&&(vale(j.pid,i)||extraDe(j.pid,i)>0));
      validos.forEach(j=>{
        const n=NORM(on.resps[j.pid][i]);
        const iguales=validos.filter(o=>o.pid!==j.pid&&NORM(on.resps[o.pid][i])===n).length;
        pts[j.pid][i]=validos.length===1?20:iguales?5:10;
      });
    });
    /* ⚠️ dudosas: los puntos que le pusieron a mano con el sumador (5, 10 o 20). */
    on.jug.forEach(j=>on.cats.forEach((c,i)=>{const x=extraDe(j.pid,i);if(x!=null&&(on.resps[j.pid]||[])[i]&&!marca(j.pid,i)&&!anulada(j.pid,i))pts[j.pid][i]=x;}));
    /* Salió 3 veces del juego en la ronda: todo a 0. */
    on.jug.forEach(j=>{if(penalizado(j.pid))pts[j.pid]=pts[j.pid].map(()=>0);});
    return pts;
  }
  const sumar=a=>a.reduce((x,y)=>x+y,0);
  const extraDe=(a,i)=>{const x=on.extra&&on.extra[a+"|"+i];return typeof x==="number"?x:null;};
  /* El sumador lo usan los demás (no el autor); contra bots, vos con todas. */
  /* El +/− se ve siempre, pero en partidas con amigos solo suma si el
     autor apeló esa palabra (o si el que suma es Gonzalo). Contra bots,
     vos con todas. */
  const apelada=(a,i)=>!!(on.apeladas&&on.apeladas[a+"|"+i]);
  const puedeSumar=(a,i)=>on.bots||(a!==on.pid&&(apelada(a,i)||(typeof esGonzalo==="function"&&esGonzalo())));
  /* Letras que ya salieron (no vuelven hasta que salgan las 20): se
     muestran abajo de los puntos de cada ronda y del ganador. */
  const salieronHtml=()=>{const u=(on&&on.usadas||[]).filter(l=>LETRAS.includes(l));return u.length?`<p class="tf-salieron">🔤 Ya salieron: <b>${u.join(" · ")}</b><small>No se repiten hasta que salgan las ${LETRAS.length}.</small></p>`:"";};
  /* Sumador: 0 → 5 → 10 → 20 (el 15 no se usa en el Tutti). */
  const PASOS_SUMA=[0,5,10,20];
  const pasoSuma=(actual,dir)=>{let k=PASOS_SUMA.findIndex(x=>x>=actual);if(k<0)k=PASOS_SUMA.length-1;if(dir>0&&PASOS_SUMA[k]===actual)k++;else if(dir<0)k--;return PASOS_SUMA[Math.max(0,Math.min(PASOS_SUMA.length-1,k))];};
  function asignarPuntos(a,i,p){
    mandar({t:"extra",n:on.n,a,i,p});
    const palabra=(on.resps[a]||[])[i];
    if(p>0&&palabra&&typeof esGonzalo==="function"&&esGonzalo()){
      aprobarPalabra(on.cats[i],palabra,idiomaJugador(a));
      if(typeof mostrarToast==="function")mostrarToast("✅","«"+palabra+"» ya vale en "+on.cats[i]+" para las próximas partidas.");
    }
  }
  function revisarMiRespuesta(i){
    if(!on||!on.bots||on.fase!=="resultado")return;
    const palabra=(on.resps[on.pid]||[])[i];if(!palabra)return;
    document.querySelector(".tf-revision-propia")?.remove();
    const c=document.createElement("div");c.className="pf-confirmar tf-revision-propia";
    c.innerHTML=`<div class="mg-panel pf-caja"><h3>🙋 Apelar mi respuesta</h3>
      <p class="tf-obj-pal"><small>${esc(etiq(on.cats[i]))}</small><b>${esc(palabra)}</b></p>
      <p class="imp-ayuda">Revisá tu respuesta y elegí cuántos puntos vale.</p>
      <div class="tf-revision-puntos">${PASOS_SUMA.map(p=>`<button type="button" data-p="${p}"${extraDe(on.pid,i)===p?' class="elegido"':""}>${p} pts</button>`).join("")}</div>
      <button type="button" data-x="1">Cancelar</button></div>`;
    c.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===c||b&&b.dataset.x){c.remove();return;}
      if(!b||b.dataset.p===undefined||!on||on.fase!=="resultado")return;
      const p=Number(b.dataset.p);if(!PASOS_SUMA.includes(p))return;c.remove();asignarPuntos(on.pid,i,p);});
    document.body.appendChild(c);
  }
  function mostrarResultado(){
    detenerMusica();
    if(!raiz||!on)return;on.fase="resultado";on.marcas=on.marcas||{};
    if(on.defensa&&on.defMatch){on.defR=on.defR||{};on.defR[on.rj||1]={letra:on.letra,resps:(on.resps[on.pid]||[]).slice()};}
    const g=on.ganador;
    /* Resultados en grilla (como una planilla): jugadores × categorías, cada
       casilla con la palabra y sus puntos; ⚠️ en amarillo; total en la punta.
       Si no entra a lo ancho (celular parado), va hacia abajo: categorías en
       filas y jugadores en columnas (así lo prefiere Gonzalo). */
    const C=on.cats.length,P=on.jug.length,ancho=(raiz.clientWidth||360)-36,porFilas=56+C*78+64<=ancho;
    const pos=(fila,col)=>`grid-row:${fila};grid-column:${col}`;
    let celdas=`<div class="tf-g-esq" style="${pos(1,1)}"></div>`;
    on.cats.forEach((c,i)=>{celdas+=`<div class="tf-g-cat" style="${porFilas?pos(1,i+2):pos(i+2,1)}" title="${esc(etiq(c))}"><small>${esc(etiq(c))}</small></div>`;});
    celdas+=`<div class="tf-g-cat tf-g-tot-cab" style="${porFilas?pos(1,C+2):pos(C+2,1)}">TOTAL</div>`;
    on.jug.forEach((j,k)=>{const r=on.resps[j.pid]||[];
      celdas+=`<div class="tf-g-nom${j.pid===on.pid?" tf-yo":""}" data-nom="${j.pid}" style="${porFilas?pos(k+2,1):pos(1,k+2)}"><i class="tf-g-copa">🏆</i><b>${esc(j.nombre)}</b>${j.pid===g?`<em title="Cantó BASTA">🏁</em>`:""}<em class="tf-pen" title="Salió 3 veces del juego: 0 puntos" hidden>🚫</em></div>`;
      on.cats.forEach((c,i)=>{const v=r[i]||"",ok=marca(j.pid,i),mio=j.pid===on.pid;
        celdas+=`<div class="tf-cel${v?"":" tf-vacia"}${v&&!ok?" tf-dudosa":""}" data-a="${j.pid}" data-i="${i}" style="${porFilas?pos(k+2,i+2):pos(i+2,k+2)}">
          <span class="tf-w"${v&&!ok?` data-ver="1"`:""}>${esc(v||"—")}${v&&!ok?` <i class="tf-marca mal">⚠️</i>`:""}</span><small class="tf-pts">+0</small>
          ${v&&!ok?(mio?`<button type="button" class="tf-apelar">🙋 Apelar</button>`:`<span class="tf-sum"><button type="button" data-d="-5" aria-label="Restar">−</button><b>0</b><button type="button" data-d="5" aria-label="Sumar">+</button></span>`):""}
          </div>`;});
      celdas+=`<div class="tf-g-tot" data-tot="${j.pid}" style="${porFilas?pos(k+2,C+2):pos(C+2,k+2)}">0</div>`;});
    const cols=porFilas?`minmax(64px,1.1fr) repeat(${C},minmax(70px,1fr)) minmax(54px,.8fr)`:`40px repeat(${P},minmax(${P>3?56:72}px,1fr))`;
    pantalla(`<div class="mg-panel imp-panel imp-fin tf-res"><h3 id="tfTitulo" class="tf-res-tit"></h3>
      <p class="imp-ayuda tf-res-ayuda">${gyaT("Letra","Letter")} <b>${on.letra}</b> · <b>10</b> ${gyaT("única","unique")} · <b>5</b> ${gyaT("repetida","repeated")} · <b>20</b> ${gyaT("si sos el único","if you're the only one")}.<br><b class="tf-amar">⚠️ ${gyaT("amarilla","yellow")}</b> = ${gyaT("vale 0, tocala para ver por qué","worth 0, tap it to see why")} · <b class="tf-verde">🙋 ${gyaT("Apelar","Appeal")}</b> ${gyaT("la tuya","yours")} ${on.bots?gyaT("y elegí sus puntos","and choose its points"):gyaT("para que los demás decidan","so the others can decide")} · <b>+/−</b> ${gyaT("sumale a la de otro","add to someone else's")}.</p>
      <div class="tf-grilla-caja"><div class="tf-grilla${porFilas?"":" tf-vuelta"}${P>3?" tf-muchos":""}" id="tfGrilla" lang="es" style="--tf-categories:${C};--tf-players:${P};grid-template-columns:${cols}">${celdas}</div></div>
      <p class="tf-res-frase" id="tfFrase"></p>
      <button type="button" class="tf-anular-btn" id="tfAnular">🚫 Anular una respuesta</button>
      <div class="qs-sub">🏆 Puntos (con esta ronda)</div><ul class="imp-tabla" id="tfTabla"></ul>
      ${salieronHtml()}
      ${on.host?((on.rj||1)>=(on.tot||RONDAS)?`<button type="button" class="mg-principal" id="tfOtra">🏆 Ver ganador de la partida</button>`:`<button type="button" class="mg-principal" id="tfOtra">🎲 Siguiente ronda (${(on.rj||1)+1} de ${on.tot||RONDAS})</button>`):`<p class="imp-ayuda">Esperando al anfitrión…</p>`}</div>`);
    raiz.querySelector("#tfGrilla").onclick=e=>{
      const f=e.target.closest(".tf-cel");if(!f||!f.dataset.a)return;const a=f.dataset.a,i=Number(f.dataset.i);
      const ap=e.target.closest(".tf-apelar");if(ap){if(on.bots){revisarMiRespuesta(i);return;}if(ap.disabled)return;ap.disabled=true;ap.textContent="🙋 Apelada";mandar({t:"apela",n:on.n,a:on.pid,i});if(typeof mostrarToast==="function")mostrarToast("🙋","Les avisamos a todos: ellos deciden si te suman puntos.","Apelaste");return;}
      const sb=e.target.closest(".tf-sum button");if(sb){if(!puedeSumar(a,i)){if(a!==on.pid&&typeof mostrarToast==="function")mostrarToast("🙋","Solo se suma si el que la escribió la apela.");return;}asignarPuntos(a,i,pasoSuma(extraDe(a,i)||0,Number(sb.dataset.d)));return;}
      if(e.target.closest("[data-ver]"))explicar(on.cats[i],(on.resps[a]||[])[i],idiomaJugador(a));
    };
    q("tfAnular").onclick=elegirAnular;
    if(on.ganador===on.pid&&typeof bip==="function")[523,659,784].forEach((f,i)=>setTimeout(()=>bip(f,.2,"triangle",.05),i*130));
    pintarVotos();
    if(on.host){
      const cerrar=()=>{
        const pr=puntosRonda();on.rg=on.rg||{};
        on.jug.forEach(j=>on.ganadas[j.pid]=(on.ganadas[j.pid]||0)+sumar(pr[j.pid]));
        /* La ronda la gana el que más sumó (si empatan, se la llevan los dos). */
        const max=Math.max(...on.jug.map(j=>sumar(pr[j.pid])));
        const top=max>0?on.jug.filter(j=>sumar(pr[j.pid])===max):[];on.re=on.re||{};
        top.forEach(j=>{on.rg[j.pid]=(on.rg[j.pid]||0)+1;if(top.length>1)on.re[j.pid]=(on.re[j.pid]||0)+1;});
        difundirSala();
      };
      q("tfOtra").onclick=e=>{if(e&&e.currentTarget){if(e.currentTarget.disabled)return;e.currentTarget.disabled=true;}cerrar();if((on.rj||1)>=(on.tot||RONDAS)){mandar({t:"final",n:on.n,ganadas:on.ganadas,rg:on.rg,re:on.re||{},jug:on.jug,tot:on.tot||RONDAS});return;}nuevaRonda();};
    }
  }
  /* Popup para anular (o devolver) cualquier respuesta escrita de la ronda. */
  function elegirAnular(){
    if(!on||on.fase!=="resultado")return;
    document.querySelector(".tf-anular")?.remove();
    const pr=puntosRonda(),filas=[];
    on.cats.forEach((c,i)=>on.jug.forEach(j=>{const v=(on.resps[j.pid]||[])[i];if(!v)return;const an=anulada(j.pid,i);if(!an&&!pr[j.pid][i])return;
      filas.push(`<button type="button" class="tf-rev-fila${an?" tf-anulada-fila":""}" data-a="${j.pid}" data-i="${i}"><small>${esc(etiq(c))} · ${esc(j.nombre)}</small><b>${esc(v)}</b><span>${an?"↩️ Devolver":"🚫 +"+pr[j.pid][i]}</span></button>`);}));
    const c=document.createElement("div");c.className="pf-confirmar tf-anular";
    c.innerHTML=`<div class="mg-panel pf-caja"><h3>🚫 Anular una respuesta</h3>
      <p class="imp-ayuda">Tocá la que está mal: ${on.bots?"pasa a 0":"los demás deciden si se anula"} y los puntos se ajustan.</p>
      <div class="tf-rev tf-anular-lista">${filas.join("")||'<p class="imp-ayuda">No hay respuestas con puntos.</p>'}</div>
      <button type="button" data-x="1">Cancelar</button></div>`;
    c.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===c||b&&b.dataset.x){c.remove();return;}
      if(!b||!b.dataset.a||!on||on.fase!=="resultado")return;c.remove();
      const a=b.dataset.a,i=Number(b.dataset.i);
      /* Devolver o jugar contra bots: directo. Con amigos, deciden los demás. */
      if(anulada(a,i)||on.bots){mandar({t:"anula",n:on.n,a,i,v:!anulada(a,i)});return;}
      mandar({t:"pideanular",n:on.n,a,i});
      if(typeof mostrarToast==="function")mostrarToast("🚫","Les preguntamos a los demás si la anulan o no.","Pediste anular");});
    document.body.appendChild(c);
  }
  function pedidoAnular(quien,a,i){
    const k=a+"|"+i;if(!on||anulada(a,i)||document.querySelector(`.tf-pide-anular[data-k="${k}"]`))return;
    const nom=(on.jug.find(j=>j.pid===quien)||{}).nombre||"Alguien",de=a===on.pid?"tu respuesta":"la de "+((on.jug.find(j=>j.pid===a)||{}).nombre||""),pal=(on.resps[a]||[])[i]||"",cat=on.cats[i]||"";
    if(typeof vibrar==="function")vibrar([40,60,40]);
    const c=document.createElement("div");c.className="pf-confirmar tf-pide-anular";c.dataset.k=k;
    c.innerHTML=`<div class="mg-panel pf-caja"><div class="bb-icono">🚫</div><h3>${esc(nom)} quiere anular ${esc(de)}</h3>
      <p class="tf-obj-pal"><small>${esc(etiq(cat))}</small><b>${esc(pal)}</b></p><p class="imp-ayuda">¿La anulamos?</p>
      <button type="button" class="mg-principal" data-r="no">🚫 Anular (pasa a 0)</button><button type="button" data-r="si">✅ No anular</button></div>`;
    c.addEventListener("click",ev=>{const r=ev.target.closest("button[data-r]");if(!r)return;c.remove();
      if(!on||on.fase!=="resultado")return;
      if(r.dataset.r==="no")mandar({t:"anula",n:on.n,a,i,v:true});else mandar({t:"vale",n:on.n,a,i});});
    document.body.appendChild(c);
  }
  /* Mini popup: por qué está mal y cuál es la forma correcta (solo informa). */
  /* Distancia "como suena" (ll=y, v=b, z/ce/ci=s, h muda, c/qu=k, ge/gi=j)
     y desempate por letras: Martiyo → Martillo, Milaneza → Milanesa. */
  const fon=t=>t.replace(/h/g,"").replace(/ll/g,"y").replace(/v/g,"b").replace(/z/g,"s").replace(/c([ei])/g,"s$1").replace(/qu/g,"k").replace(/c/g,"k").replace(/g([ei])/g,"j$1").replace(/x/g,"ks").replace(/(.)\1+/g,"$1");
  let _marcas=null,_pelis=null;const marcasSet=()=>_marcas||(_marcas=new Set(String(window.TUTTI_MARCAS||"").split(",").map(NORM).filter(Boolean)));
  /* Apellidos comunes: en Famoso no valen solos ("González" es muy fácil),
     van con nombre y apellido ("Luis Suárez"). Los raros sí ("Cavani"). */
  const COMUNES=new Set("gonzalez,rodriguez,perez,garcia,martinez,fernandez,lopez,sanchez,gomez,diaz,alvarez,romero,sosa,silva,pereira,pereyra,torres,ruiz,ramirez,flores,benitez,acosta,medina,herrera,aguirre,castro,rojas,morales,gutierrez,ortiz,nunez,cabrera,olivera,mendez,ramos,vazquez,jimenez,gimenez,hernandez,moreno,molina,martin,dominguez,cruz,castillo,romano,rocha,santos,varela,paz,leon,rios,lima,bueno,sosa,ferreira,machado,da silva,de leon,de los santos,cardozo,correa,duarte,ferrari,blanco,rivero,vega,nieto,campos,mora,fonseca,borges,otero,acevedo,araujo,barrios,cortes,moreira,montero,cabral,luna,alonso,navarro,delgado,vidal,arias,sosa,aguilar,mendoza,miranda,garrido,pacheco,caceres,ortega,lima,leal,silvera,silveira,viera,pintos,alvez,techera,perdomo,larrosa,costa,marquez,piriz,curbelo,barboza,reyes,barreto,bentancor,dos santos,fagundez,velazquez,soria,umpierrez,franco,caballero,santana,lemos,bonilla,britos,tejera,da rosa,antunez,vera,caraballo,fleitas,carballo,guerra,clavijo,rosa,almeida,quintana,pena,cuello,fuentes,muniz,farias,camejo,godoy,sena,corbo,batista,rey,aguiar,peralta,luzardo,rosas,vargas,maciel,espinosa,mesa,bermudez,camacho,figueroa,souza,leites,duran,falero,davila,de souza,furtado,cedres,toledo,villalba,colman,acuna,marrero,lorenzo,machin,estevez,rivas,rossi,ibarra,fontes,gallo,alves,conde,pirez,saravia,figueredo,valdez,ojeda,denis,ayala,ribeiro,melo,mello,guerrero,collazo,mederos,dutra,ledesma,nieves,sellanes,prieto,sierra,maldonado,villar,rosano,burgos,sequeira,da costa,amaro,amaral,alfonso,parodi,barreiro,carrasco,gil,camargo,gadea,almada,moraes,soto,de armas,maidana,trinidad,cardoso,baez,ocampo,brun,vila,aquino,menendez,escobar,lucas,marichal,montes de oca,noble,robaina,freitas,carbajal,gularte,bravo,vaz,terra,lema,soca,bianchi,saavedra,roman,avila,barcelo,severo,alonzo,texeira,carro,segovia,barrera,nogueira,villanueva,fraga,centurion,trindade,san martin,fajardo,freire,presa,andrade,zeballos,cal,macedo,casas,galvan,chaves,guillen,banchero,lemes,pastorino,pedrozo,monzon,etcheverry,albornoz,roldan,sastre,izquierdo,chagas,ferreyra,cuadrado,echeverria,zapata,marin,magallanes,bruno,trujillo,borba,mattos,meneses,pose,caetano,peraza,viana,cuadro,colombo,guedes,espino,trias,bello,arevalo,miraballes,amorin,pais,cano,barros,motta,bentos,berrutti,padilla,falcon,rivera,brum,portillo,velazco,aranda,pino,juarez,beltran,paredes,ferraro,paiva,andrada,altez,alfaro,montiel,grana,ruiz diaz,coronel,jorge,zunino,cancela,souto,aguilera,de mello,risso,garay,perera,calvo,tabeira,lago,arbelo,aparicio".split(","));
  let _fam=null;const famSet=()=>{if(!_fam){_fam=new Set();String(window.TUTTI_BANDAS||"").split(",").map(NORM).filter(Boolean).forEach(x=>{_fam.add(x);const sin=x.replace(/^(el|la|los|las) /,"");if(sin!==x&&!COMUNES.has(sin))_fam.add(sin);});String(window.TUTTI_FAMOSOS||"").split(",").map(NORM).filter(Boolean).forEach(x=>{_fam.add(x);const w=x.split(" ");if(w.length>1)[w.slice(1).join(" "),w[w.length-1]].forEach(a=>{if(!COMUNES.has(a))_fam.add(a);});});}return _fam;};
  const pelisSet=()=>_pelis||(_pelis=new Set(String(window.TUTTI_PELICULAS||"").split(",").map(NORM).filter(Boolean)));
  const lev=(a,b)=>{const m=a.length,n=b.length;if(Math.abs(m-n)>3)return 99;let prev=Array.from({length:n+1},(_,k)=>k);for(let x=1;x<=m;x++){const cur=[x];for(let y=1;y<=n;y++)cur[y]=Math.min(prev[y]+1,cur[y-1]+1,prev[y-1]+(a[x-1]===b[y-1]?0:1));prev=cur;}return prev[n];};
  const lindo=t=>t.replace(/\b\w/g,c=>c.toUpperCase());
  async function sugerir(cat,valor){
    if(enPartida())return null;
    const v=NORM(valor),k=CLAVE_CAT[cat];if(!v)return null;
    const fv=fon(v),tope=v.length<=4?1:v.length<=8?2:3;
    /* La más parecida "como suena" de una lista (null si ninguna se parece). */
    const masParecida=lista=>{let mejor=null,puntaje=1e9;for(const c0 of lista){const c=NORM(c0);if(!c||c===v||Math.abs(c.length-v.length)>tope+1)continue;const df=lev(fv,fon(c));if(df>tope)continue;const p=df*10+lev(v,c);if(p<puntaje){puntaje=p;mejor=c0;}}return mejor;};
    if(k==="wiki"){
      /* Primero las listas propias (Rebook → Reebok); después Wikipedia, pero
         solo si el título se parece de verdad a lo escrito (antes devolvía el
         primer resultado aunque no tuviera nada que ver). */
      const B=window.TUTTI_BOTS||{},propia=cat==="Marca"?[...marcasSet()].concat(String(B.marca||"").split(",")):cat==="Famoso"?String(B.famoso||"").split(",").concat(String(window.TUTTI_FAMOSOS||"").split(","),String(window.TUTTI_BANDAS||"").split(",")):String(B.pelicula||"").split(",").concat([...pelisSet()]);
      const loc=masParecida(propia);if(loc)return lindo(loc);
      try{const r=await fetch("https://es.wikipedia.org/w/api.php?action=query&list=search&srlimit=8&srinfo=suggestion&format=json&origin=*&srsearch="+encodeURIComponent(valor));const d=await r.json();
        const titulos=((d&&d.query&&d.query.search)||[]).map(x=>x.title.replace(/\s*\(.*?\)\s*$/,""));
        const sg=d&&d.query&&d.query.searchinfo&&d.query.searchinfo.suggestion;if(sg)titulos.push(sg);
        const w=masParecida(titulos);if(!w)return null;
        /* Solo si es de la categoría (antes "todo terreno" en Película sugería "Todoterreno", que es un auto). */
        const t=await enWikiTipo(NORM(w),TIPO_CAT[cat]);return t===true?lindo(w):null;}catch(e){return null;}  /* solo si Wikipedia confirma que ES de la categoría (Emanero → "Enero" no es un famoso) */
    }
    let cand=[];
    if(k&&k!=="dic")cand=[...setDe(k)].concat(k==="comida"?[...setDe("fruta")]:[]);
    else{
      /* También la letra que "suena igual": Girafa → Jirafa, Vaca/Baca, Zapato/Sapato… */
      const ALT={g:["j"],j:["g"],b:["v"],v:["b"],s:["c","z"],c:["s","z","k"],z:["s","c"],y:["l"],l:["y"],h:[v[1]||""],k:["c","q"],q:["c","k"]};
      for(const l of [v[0]].concat(ALT[v[0]]||[]).filter(Boolean)){const d=await cargarDic(l);if(d)cand=cand.concat([...d]);}
    }
    let mejor=null,puntaje=1e9;
    for(const c of cand){if(c===v||Math.abs(c.length-v.length)>tope+1)continue;const df=lev(fv,fon(c));if(df>tope)continue;const p=df*10+lev(v,c);if(p<puntaje){puntaje=p;mejor=c;if(p<=1)break;}}
    return mejor?lindo(mejor):null;
  }
  function explicar(cat,valor,lang=langPartida()){
    if(!valor)return;
    const viejo=document.querySelector(".tf-pop");if(viejo)viejo.remove();
    const p=document.createElement("div");p.className="tf-pop";
    p.innerHTML=`<div class="tf-pop-caja"><div class="tf-pop-cab">⚠️ ${esc(etiq(cat))}</div><div class="tf-pop-mal">«${esc(valor)}»</div><div class="tf-pop-txt" id="tfPopTxt">Buscando la forma correcta…</div><button type="button" class="tf-pop-ok">Entendido</button></div>`;
    p.onclick=e=>{if(e.target===p||e.target.closest(".tf-pop-ok"))p.remove();};
    document.body.appendChild(p);
    if(lang!=="es"){p.querySelector("#tfPopTxt").textContent=gyaT("No se pudo confirmar esta respuesta en la categoría. Podés apelar para que los jugadores la revisen.","This answer could not be confirmed in the category. You can appeal for other players to review it.");return;}
    /* Si la "corrección" es la misma palabra (solo cambia un tilde), no está
       mal escrita: está bien, pero no es de esa categoría (Iglú no es marca). */
    if(cat==="Famoso"&&COMUNES.has(NORM(valor))){p.querySelector("#tfPopTxt").innerHTML=`<b>${esc(valor)}</b> es un apellido muy común: en Famoso va con nombre y apellido (ej. «Luis Suárez»).<br><small>Por eso vale 0.</small>`;return;}
    sugerir(cat,valor).then(async sg=>{const t=p.querySelector("#tfPopTxt");if(!t)return;
      const nc=esc(NOM_CAT[cat]||cat);
      if(sg&&NORM(sg)!==NORM(valor)){t.innerHTML=`Lo correcto es <b>${esc(sg)}</b>.<br><small>Por eso vale 0: estaba mal escrita.</small>`;return;}
      const existe=await enDiccionario(NORM(valor)).catch(()=>null);
      t.innerHTML=existe||sg?`<b>${esc(sg||valor)}</b> está bien escrita, pero no la encontré como ${nc}.<br><small>Por eso vale 0. Quien la escribió puede apelar.</small>`:`No la encontré como ${nc} y no hay una parecida.<br><small>Por eso vale 0.</small>`;});
  }
  function cerrarApelaciones(){document.querySelectorAll(".tf-apelacion,.tf-revision-propia,.tf-pide-anular,.tf-anular").forEach(x=>x.remove());}
  /* Apelación: el autor de una palabra en amarillo pide que se la cuenten;
     a cada uno le aparece el aviso y decide si le suma (+10, como el
     sumador) o no. Si alguien la acepta, además queda aprobada para siempre. */
  function apelacion(a,i){
    if(!on||document.querySelector(`.tf-apelacion[data-k="${a}|${i}"]`))return;
    const quien=(on.jug.find(j=>j.pid===a)||{}).nombre||"Alguien",pal=(on.resps[a]||[])[i]||"",cat=on.cats[i]||"";
    if(typeof vibrar==="function")vibrar([40,60,40]);
    const c=document.createElement("div");c.className="pf-confirmar tf-apelacion";c.dataset.k=a+"|"+i;
    c.innerHTML=`<div class="mg-panel pf-caja"><div class="bb-icono">🙋</div><h3>${esc(quien)} apela su respuesta</h3>
      <p class="tf-obj-pal"><small>${esc(etiq(cat))}</small><b>${esc(pal)}</b></p><p class="imp-ayuda">El juego no la reconoció. ¿Le sumás los puntos?</p>
      <button type="button" class="mg-principal" data-r="si">✅ Sí, vale (+10)</button><button type="button" data-r="no">❌ No vale</button></div>`;
    c.addEventListener("click",ev=>{const r=ev.target.closest("button[data-r]");if(!r)return;c.remove();
      if(r.dataset.r!=="si"||!on||on.fase!=="resultado")return;
      const p=Math.max(10,extraDe(a,i)||0);mandar({t:"extra",n:on.n,a,i,p});
      /* Apelación aceptada por otra persona: la palabra queda válida para siempre. */
      if(pal){aprobarPalabra(cat,pal,idiomaJugador(a));if(typeof mostrarToast==="function")mostrarToast("✅","«"+pal+"» ya vale en "+cat+" para las próximas partidas.");}});
    document.body.appendChild(c);
  }
  function pintarVotos(){
    if(!raiz||!on||on.fase!=="resultado")return;
    const pr=puntosRonda();
    raiz.querySelectorAll(".tf-cel[data-a]").forEach(b=>{const a=b.dataset.a,i=Number(b.dataset.i),ok=marca(a,i),v=(on.resps[a]||[])[i];
      const ex=extraDe(a,i),sm=b.querySelector(".tf-sum b");if(sm)sm.textContent=ex||0;
      const ap=b.querySelector(".tf-apelar");if(ap&&on.bots)ap.textContent=ex==null?"🙋 Apelar":"🙋 "+ex+" pts";
      const su=b.querySelector(".tf-sum");if(su)su.classList.toggle("tf-sum-off",!puedeSumar(a,i));
      const an=!!v&&anulada(a,i),salv=!!v&&!ok&&!an&&(vale(a,i)||ex>0);
      b.classList.toggle("tf-anulada",an);b.classList.toggle("tf-salvada",salv);b.classList.toggle("tf-dudosa",!!v&&!ok&&!salv&&!an);
      const mk=b.querySelector(".tf-marca.mal");if(mk)mk.textContent=salv?"✓":"⚠️";
      /* El porqué de cada puntaje, al lado de los puntos (sugerencia de ChatGPT, 11/11/2026). */
      const p=v?pr[a][i]:0,porque=!v?gyaT("vacía","empty"):an?gyaT("anulada","voided"):penalizado(a)?gyaT("penalizado","penalized"):(!ok&&!salv)?gyaT("no vale","not valid"):salv?gyaT("salvada","saved"):p===20?gyaT("nadie más","only one"):p===5?gyaT("repetida","repeated"):gyaT("única","unique");
      b.querySelector(".tf-pts").textContent="+"+p+" · "+porque;
    });
    const sumR=pid=>sumar(pr[pid]||[]);
    raiz.querySelectorAll("[data-tot]").forEach(el=>{el.textContent=sumR(el.dataset.tot);});
    const maxR=Math.max(...on.jug.map(j=>sumR(j.pid)));
    raiz.querySelectorAll("[data-nom]").forEach(el=>{el.classList.toggle("tf-lider",maxR>0&&sumR(el.dataset.nom)===maxR);const pe=el.querySelector(".tf-pen");if(pe)pe.hidden=!penalizado(el.dataset.nom);});
    raiz.querySelectorAll("[data-tot]").forEach(el=>el.classList.toggle("tf-lider",maxR>0&&sumR(el.dataset.tot)===maxR));
    const orden=on.jug.map(j=>[j,sumR(j.pid),(on.ganadas[j.pid]||0)+sumR(j.pid)]).sort((a,b)=>b[2]-a[2]);
    const t=raiz.querySelector("#tfTitulo");
    if(t)t.textContent=gyaT("RESULTADOS · ","RESULTS · ")+((on.rj||1)>=(on.tot||RONDAS)?gyaT("ÚLTIMA RONDA","LAST ROUND"):gyaT("RONDA ","ROUND ")+(on.rj||1)+gyaT(" DE "," OF ")+(on.tot||RONDAS));
    const fr=raiz.querySelector("#tfFrase");
    if(fr){const emp=orden.length>1&&orden[0][2]===orden[1][2];let txt=emp?gyaT("Vienen empatados…","It's a tie so far…"):(orden[0][0].pid===on.pid?gyaT("Vas ganando…","You're winning…"):esc(orden[0][0].nombre)+gyaT(" va ganando…"," is winning…"));
      const mias=on.resps[on.pid]||[],dud=on.cats.map((c,i)=>i).find(i=>mias[i]&&!marca(on.pid,i)&&!vale(on.pid,i)&&!(extraDe(on.pid,i)>0));
      if(dud!=null)txt+=enUI()&&!RU()?` and your “${esc(mias[dud])}” came out <span class="tf-amar">yellow</span>.`:` y tu «${esc(mias[dud])}» salió en <span class="tf-amar">amarillo</span>.`;
      fr.innerHTML=txt;}
    const tabla=raiz.querySelector("#tfTabla");
    if(tabla)tabla.innerHTML=orden.map(([j,r,tot])=>`<li><span>${esc(j.nombre)}</span><b>${tot} <small>(+${r})</small></b></li>`).join("");
  }
  /* Historial de palabras en amarillo (⚠️) para que Gonzalo las revise y las
     agreguemos a las listas: las anota el anfitrión en Supabase (gya_ranking,
     grupo "tutti_dudas", una fila por categoría+palabra con cuántas veces salió).
     Las de los bots no (sus errores de tipeo son a propósito). */
  const DUDAS="tutti_dudas";
  function registrarDudas(marcas){
    try{const supa=typeof obtenerSupa==="function"?obtenerSupa():null;if(!supa)return;
      on.jug.forEach(j=>{if(j.bot)return;const r=on.resps[j.pid]||[];(marcas[j.pid]||[]).forEach((ok,i)=>{if(r[i]&&!ok)anotarDuda(supa,on.cats[i],r[i],j.nombre);});});
    }catch(e){}
  }
  async function anotarDuda(supa,cat,w,quien){
    const pal=String(w).trim().slice(0,40),clave=(cat+"|"+NORM(pal)).slice(0,90),ahora=new Date().toISOString();
    try{
      const r=await supa.from("gya_ranking").select("estado_juego").eq("grupo",DUDAS).eq("apodo",clave).limit(1);
      const prev=(r&&r.data&&r.data[0]&&r.data[0].estado_juego)||{};
      await supa.from("gya_ranking").upsert({grupo:DUDAS,apodo:clave,monedas_totales:0,ciudades_ganadas:0,mejor_racha:0,logros:0,
        estado_juego:{cat,palabra:pal,veces:(Number(prev.veces)||0)+1,jugador:String(quien||"").slice(0,20),ultima:ahora},actualizado_en:ahora},{onConflict:"grupo,apodo"});
    }catch(e){}
  }
  /* Pantalla para Gonzalo (Pruebas): la lista, de la más nueva a la más vieja. */
  async function verDudas(){
    const viejo=document.querySelector(".tf-dudas");if(viejo)viejo.remove();
    const c=document.createElement("div");c.className="pf-confirmar tf-dudas";
    c.innerHTML=`<div class="mg-panel pf-caja"><h3>🍉 Palabras en amarillo</h3><p class="imp-ayuda">Las que el Tutti Frutti no reconoció. Pasame las que estén bien y las agrego.</p><div class="tf-dudas-lista">Cargando…</div><button type="button" class="mg-principal" data-c="1">📋 Copiar lista</button><button type="button" data-x="1">Cerrar</button></div>`;
    document.body.appendChild(c);
    let filas=[];
    c.addEventListener("click",e=>{const b=e.target.closest("button");if(e.target===c||(b&&b.dataset.x))c.remove();
      if(b&&b.dataset.c){const t=filas.map(f=>f.cat+": "+f.palabra+" ("+f.veces+")").join("\n");try{navigator.clipboard.writeText(t);if(typeof mostrarToast==="function")mostrarToast("📋","Lista copiada: pegámela en el chat.","Copiado");}catch(er){}}});
    const caja=c.querySelector(".tf-dudas-lista");
    try{const supa=typeof obtenerSupa==="function"?obtenerSupa():null;if(!supa)throw 0;
      const r=await supa.from("gya_ranking").select("estado_juego,actualizado_en").eq("grupo",DUDAS).order("actualizado_en",{ascending:false}).limit(500);
      /* Las que ya agregamos a las listas no se muestran (quedaban de partidas viejas). */
      filas=((r&&r.data)||[]).map(x=>x.estado_juego||{}).filter(x=>x.palabra&&!enListaPropia(x.cat,x.palabra));
      caja.innerHTML=filas.length?`<table><tr><th>Categoría</th><th>Palabra</th><th>Veces</th></tr>${filas.map(f=>`<tr><td>${esc(f.cat||"")}</td><td><b>${esc(f.palabra)}</b><small>${esc(f.jugador||"")} · ${esc(String(f.ultima||"").slice(0,10).split("-").reverse().join("/"))}</small></td><td>${Number(f.veces)||1}</td></tr>`).join("")}</table>`:"Todavía no hay palabras en amarillo.";
    }catch(e){caja.textContent="No se pudo cargar (¿sin internet?).";}
  }
  /* «2 ganadas · 1 empate»: on.rg cuenta los empates para los dos (así se ordena), on.re cuántos de esos fueron empate. */
  function rondasTxt(pid){const e=(on.re||{})[pid]||0,g=(on.rg[pid]||0)-e;return g+" "+(g===1?"ganada":"ganadas")+(e?" · "+e+" "+(e===1?"empate":"empates"):"");}
  /* ===== 🌎 Defendé tu país (21/12/2026, Gonzalo) =====
     Ranking mundial de Tutti Frutti, para siempre (no se reinicia). Solo
     suman las partidas que se juegan desde «Defendé tu país» (online contra
     rivales virtuales). Quien acepta aparece con su bandera (gya_pais_origen,
     se cambia acá o en la bandera de al lado de la campanita) y su nombre.
     Blindado en Supabase: función gya_tutti_pais (tabla privada
     gya_tutti_priv, fuente en chatgpt-claude-puente/herramientas/gya-tutti-pais). Se completa con 15 jugadores
     virtuales (Fabri_Paysandú…) que suman puntos distintos cada día. */
  const RK_TF="tutti_pais",RK_TF_LS="gya_tutti_pais",DIA0=20808;
  const t3=(es,en,ru)=>{const l=typeof pilotoIdioma==="function"?pilotoIdioma():window.GYA_IDIOMA==="en"?"en":"es";return l==="ru"?ru:l==="en"?en:(window.gyaPtS?gyaPtS(es):es);};
  const banderaDe=c=>/^[A-Z]{2}$/.test(String(c||""))&&typeof pilotoBandera==="function"?pilotoBandera(c):"🏳️";
  const miPais=()=>{try{return typeof paisOrigenActual==="function"?paisOrigenActual():"UY";}catch(e){return "UY";}};
  const miApodo=()=>String((typeof perfil!=="undefined"&&perfil&&perfil.nombre)||"").trim().slice(0,40);
  const fmtPts=n=>Math.round(n).toLocaleString(t3("es-UY","en-US","ru-RU"));
  function defDatos(){try{const d=JSON.parse(localStorage.getItem(RK_TF_LS)||"null");if(d&&typeof d==="object")return d;}catch(e){}return {si:false,pts:0,partidas:0,ganadas:0};}
  function defGuardar(d){try{localStorage.setItem(RK_TF_LS,JSON.stringify(d));}catch(e){}}
  const BOTS_PAIS=[["Fabri_Paysandú","UY","m",2350,190],["Vale_Punta","UY","f",1980,170],["CamiMdeo","UY","f",1420,150],["Nacho.Salto","UY","m",860,120],
    ["Tomi_ARG","AR","m",2280,185],["Sofi.Cba","AR","f",1760,160],["Lucho_Rosario","AR","m",1190,140],["Juli_Mendoza","AR","f",640,110],
    ["Valen_Medellín","CO","f",2100,175],["Caro.Bogotá","CO","f",1530,155],["Andrés_Cali","CO","m",980,125],
    ["Pedro_Stgo","CL","m",1310,135],["Mati_Asunción","PY","m",720,105],["Diego.Lima","PE","m",450,95],["Ana_CDMX","MX","f",380,90]];
  /* Puntos de los virtuales: base + promedio por día + un extra del día (menor
     que el promedio, así nunca bajan) → el orden cambia día a día. */
  function botsPais(){
    const d=Math.max(1,Math.floor(Date.now()/86400000)-DIA0+1);
    return BOTS_PAIS.map(([nombre,pais,g,base,prom],i)=>{
      const h=((d*2654435761+i*40503)>>>0)%prom,lista=g==="m"?(typeof AVATARES_M!=="undefined"?AVATARES_M:[]):(typeof AVATARES_F!=="undefined"?AVATARES_F:[]);
      const F=window.gyaTemporada?gyaTemporada.frac():null;
      return {nombre,pais,avatar:lista.length?lista[(i*7)%lista.length]:null,pts:F==null?base+d*prom+h:Math.round((base+6*prom)*F)+h,bot:true};});
  }
  function supaTf(){try{return typeof obtenerSupa==="function"?obtenerSupa():null;}catch(e){return null;}}
  /* Todo pasa por la función del servidor gya_tutti_pais (tabla privada):
     verifica que el perfil sea tuyo (cuenta de Google o clave del celular),
     elige las letras y solo suma lo que valen las palabras jugadas. */
  function defRpc(op,p){
    const supa=supaTf();if(!supa)return Promise.reject(Error("sin conexión"));
    let tok=null;try{tok=typeof claveDispositivoSegura==="function"?claveDispositivoSegura():null;}catch(e){}
    return Promise.resolve(supa.rpc("gya_tutti_pais",{p_op:op,p:Object.assign({token:tok,alias:miApodo()},p||{})})).then(r=>{if(!r||r.error)throw (r&&r.error)||Error("error");return r.data;});
  }
  const miAvatar=()=>(typeof perfil!=="undefined"&&perfil&&perfil.avatar)||null;
  async function defSubir(d){
    try{const r=await defRpc("join",{pais:miPais(),avatar:miAvatar(),oculto:!d.si});
      if(r&&r.ok){const n=defDatos();n.pts=Number(r.pts)||0;n.partidas=r.partidas||0;n.ganadas=r.ganadas||0;defGuardar(n);}return r;}catch(e){return {error:e};}
  }
  const normAp=x=>String(x||"").trim().replace(/\s+/g," ").toLowerCase();
  /* Lista completa: virtuales + reales (y yo, aunque no haya conexión). */
  async function defLista(){
/* 25/12/2026 (Gonzalo): temporada mensual — el ranking muestra los puntos del mes (gya_temporada); los virtuales arrancan de cero cada mes y Gonzalo ya no queda fijo. */
    let remotos=[];try{const r=window.gyaTemporada?await gyaTemporada.top("tutti"):await defRpc("top",{});if(Array.isArray(r))remotos=r;}catch(e){}
    const d=defDatos(),ap=miApodo(),apn=normAp(ap);
    const reales=remotos.filter(x=>normAp(x.apodo)!==apn).map(x=>({nombre:String(x.apodo),pais:x.pais,avatar:x.avatar,pts:Number(x.pts)||0,real:true}));
    const todos=botsPais().filter(b=>normAp(b.nombre)!==apn).concat(reales);
    const yoRem=remotos.find(x=>normAp(x.apodo)===apn);
    if(d.si&&ap)todos.push({nombre:ap,pais:miPais(),avatar:miAvatar(),pts:yoRem?Number(yoRem.pts)||0:d.pts||0,yo:true});
    /* El creador (Gonzalo) siempre primero, para todos. */
    /* 25/12/2026 (Gonzalo: «no me sumes más puntos por ahora así me pueden pasar y poneme como rival para jugar»):
       antes siempre quedaba primero (máximo + 137). Ahora queda fijo en 5753 (lo que tenía ese día), lo ven todos
       y se lo puede tocar para invitarlo a jugar. */
    const GZ_PTS=5753;let gz=todos.find(x=>normAp(x.nombre)==="gonzalo");
    if(!gz){gz={nombre:"Gonzalo",pais:"UY",avatar:"avatar-22",pts:window.gyaTemporada?0:GZ_PTS};todos.push(gz);}
    if(!window.gyaTemporada)gz.pts=GZ_PTS;if(!gz.yo){gz.real=true;delete gz.bot;}
    /* 25/12/2026 (Gonzalo: «poneme segundo, con menos que el primero, 5 mil y poco»): en la temporada Gonzalo queda SEGUNDO,
       un poco por debajo del primero (≈92 %) y siempre arriba del tercero. No pasa al primero. */
    if(window.gyaTemporada){const otros=todos.filter(x=>x!==gz).map(x=>x.pts).sort((a,b)=>b-a),p1=otros[0]||0,p2=otros[1]||0;
      if(p1>0)gz.pts=Math.max(Math.min(p1-1,Math.max(p2+1,Math.round(p1*.92))),0);}
    return todos.sort((a,b)=>b.pts-a.pts||(a.yo?-1:b.yo?1:0));
  }
  function avisoDef(r){
    const m=r&&r.error&&String(r.error.message||"");
    if(/otro jugador|reservado/i.test(m||""))return t3("Ese nombre ya es de otro jugador. Cambiá tu nombre en el perfil para entrar al ranking.","That name belongs to another player. Change your profile name to join the ranking.","Это имя уже занято другим игроком. Смени имя в профиле, чтобы войти в рейтинг.");
    return t3("No se pudo conectar con el ranking. Probá de nuevo.","Couldn't connect to the ranking. Try again.","Не удалось подключиться к рейтингу. Попробуй ещё раз.");
  }
  const toastDef=t=>{if(typeof mostrarToast==="function")mostrarToast("🌎",t);};
  /* Partida nueva en el servidor (anfitrión): devuelve las 3 letras. */
  function defPedirPartida(){
    const sala=on;on.defPidiendo=true;
    defRpc("start",{alfabeto:LETRAS[0]==="А"?"ru":"es"}).then(r=>{
      if(on!==sala)return;on.defPidiendo=false;
      if(r&&r.ok&&Array.isArray(r.letras)){on.defMatch={id:r.id,letras:r.letras};on.defR={};
        /* Categorías de la semana y 60 s: las elige el servidor, iguales para todos. */
        if(Array.isArray(r.cats)){const cs=r.cats.filter(c=>CLAVE_CAT[c]);if(cs.length)on.cats=cs;}
        if(Number(r.tiempo)>0)on.tiempo=Number(r.tiempo);}
      else{on.defensa=false;toastDef(r&&r.motivo==="limite"?t3("Llegaste a 40 partidas del ranking hoy: esta no suma. ¡Mañana seguís!","You reached 40 ranking matches today: this one won't count.","Сегодня уже 40 рейтинговых партий: эта не засчитается."):t3("Esta partida no suma para el ranking.","This match won't count for the ranking.","Эта партия не засчитается в рейтинг."));}
      nuevaRonda();
    }).catch(()=>{if(on!==sala)return;on.defPidiendo=false;on.defensa=false;toastDef(t3("Sin conexión con el ranking: esta partida no suma.","No connection to the ranking: this match won't count.","Нет связи с рейтингом: партия не засчитается."));nuevaRonda();});
  }
  /* Invitado en una sala de «Defendé tu país»: se suma a la misma partida. */
  function defUnirse(id){
    if(!on||on.host||(on.defMatch&&on.defMatch.id===id))return;
    const d=defDatos();if(!d.si||!miApodo())return;
    const sala=on;on.defMatch={id,letras:[]};on.defensa=true;on.defR={};
    defRpc("start",{match:id}).then(r=>{if(on===sala&&!(r&&r.ok)){on.defensa=false;on.defMatch=null;}}).catch(()=>{if(on===sala){on.defensa=false;on.defMatch=null;}});
  }
  /* «Cambiar bandera» (21/12, Gonzalo): acá no se cambia; se explica que se
     cambia en el inicio, tocando la bandera de al lado de la campanita. */
  function defComoCambiar(){
    defCss();if(document.querySelector(".tfd-como"))return;
    const c=document.createElement("div");c.className="pf-confirmar tf-modos tfd-como";
    c.innerHTML=`<div class="mg-panel pf-caja"><h3>${banderaDe(miPais())} ${t3("Cambiar bandera","Change flag","Сменить флаг")}</h3>
      <p class="imp-ayuda">${t3("¿Te equivocaste de país cuando te registraste? Podés cambiar tu bandera desde el <b>inicio</b>: tocá la bandera de arriba, al lado de la campanita.","Did you pick the wrong country when you signed up? You can change your flag from the <b>home screen</b>: tap the flag at the top, next to the bell.","Ошибся страной при регистрации? Флаг можно сменить на <b>главном экране</b>: нажми на флаг вверху, рядом с колокольчиком.")}</p>
      <div class="tfd-mock" aria-hidden="true"><span>📺</span><span>🔊</span><span>🔔</span><span class="tfd-mock-flag">${banderaDe(miPais())}<i>👆</i></span><span>⚙️</span></div>
      <p class="imp-ayuda"><small>${t3("Tu nueva bandera aparece en el ranking la próxima vez que lo abras.","Your new flag shows in the ranking next time you open it.","Новый флаг появится в рейтинге, когда ты откроешь его снова.")}</small></p>
      <button type="button" class="mg-principal" data-x="1">${t3("Entendido","Got it","Понятно")}</button></div>`;
    c.addEventListener("click",e=>{const b=e.target.closest("button");if(!b&&e.target!==c)return;c.remove();});
    document.body.appendChild(c);
  }
  let defSalaPend=false;
  function defInvitar(nombre){
    if(document.querySelector(".tf-modos"))return;
    const c=document.createElement("div");c.className="pf-confirmar tf-modos";
    c.innerHTML=`<div class="mg-panel pf-caja"><h3>⚔️ ${esc(nombre)}</h3><p class="imp-ayuda">${t3("Invitalo a jugar Tutti Frutti: la partida suma para el ranking de los dos.","Invite them to play Tutti Frutti: the match counts for both rankings.","Пригласи сыграть в Tutti Frutti: партия засчитается обоим.")}</p>
      <button type="button" class="mg-principal tf-defensa" data-ok="1">📨 ${t3("Invitar a jugar","Invite to play","Пригласить")}</button><button type="button" data-x="1">${t3("Cancelar","Cancel","Отмена")}</button></div>`;
    c.addEventListener("click",e=>{const b=e.target.closest("button");if(!b&&e.target!==c)return;c.remove();
      if(b&&b.dataset.ok){if(typeof invEnviarJuego!=="function"){toastDef(avisoDef(null));return;}defSalaPend=true;invEnviarJuego(nombre,"tutti");setTimeout(()=>{defSalaPend=false;},8000);}});
    document.body.appendChild(c);
  }
  function defCss(){
    if(document.getElementById("tf-defensa-css"))return;
    const s=document.createElement("style");s.id="tf-defensa-css";
    s.textContent=`.tf-defensa{background:linear-gradient(135deg,#1E7BD8,#12A150)!important;color:#fff!important}
.tfd{width:min(100%,520px);margin:0 auto;padding:12px 12px 16px;display:flex;flex-direction:column;gap:8px;max-height:100%;box-sizing:border-box}
.tfd h3{margin:26px 0 0;text-align:center;font-size:1.1rem}.tfd-toca{margin:0;text-align:center;font-size:.78rem;opacity:.85}.tfd .imp-ayuda{text-align:center;margin:0}
.tfd-lista{list-style:none;margin:4px 0;padding:0;display:flex;flex-direction:column;gap:5px;overflow-y:auto;flex:1 1 auto;min-height:150px}
.tfd-lista li{display:flex;align-items:center;gap:8px;background:#ffffff12;border:1px solid #ffffff22;border-radius:12px;padding:6px 10px;min-width:0}
.tfd-lista li.yo{background:#FFD23F33;border-color:#FFD23F;box-shadow:0 0 0 1px #FFD23F inset}
.tfd-lista .tfd-pos{width:28px;text-align:center;font-weight:900;flex:none}.tfd-lista .tfd-band{font-size:1.35rem;flex:none;line-height:1}
.tfd-lista .tf-av{width:30px;height:30px;border-radius:50%;flex:none;object-fit:cover;display:inline-flex;align-items:center;justify-content:center}
.tfd-lista b{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tfd-lista em{font-style:normal;font-weight:900;color:#FFD23F;flex:none}
.tfd-lista li.tfd-real{cursor:pointer}.tfd-lista li i{font-style:normal;flex:none;opacity:.8}
.tfd-sep{justify-content:center;opacity:.6;background:none!important;border:0!important;padding:0!important}
.tfd-botones{display:flex;flex-direction:column;gap:6px}.tfd-compartir{background:linear-gradient(135deg,#25D366,#128C7E)!important;color:#fff!important}.tfd-arenga{margin:4px 2px 2px;text-align:center;font-size:14px;line-height:1.35;font-weight:700;color:#ffd23f}.tfd-botones button{margin:0!important}
.tfd-chico{background:none!important;border:0!important;color:#ffffffaa!important;font-size:.8rem!important;text-decoration:underline;box-shadow:none!important;padding:4px!important;min-height:0!important}
.tfd-yo{display:flex;align-items:center;justify-content:center;gap:10px;font-size:1.1rem;font-weight:900;margin:6px 0}.tfd-yo span{font-size:2rem;line-height:1}
.tfd-mock{display:flex;justify-content:center;gap:8px;margin:10px 0 4px;padding:10px 6px 22px;border-radius:14px;background:#0f3b55}
.tfd-mock span{width:40px;height:40px;border-radius:50%;background:#ffffff1f;display:flex;align-items:center;justify-content:center;font-size:1.3rem;position:relative;flex:none}
.tfd-mock .tfd-mock-flag{box-shadow:0 0 0 3px #FFD23F;animation:tfdLatido 1.2s ease-in-out infinite}
.tfd-mock .tfd-mock-flag i{position:absolute;bottom:-24px;left:50%;font-style:normal;font-size:1.4rem;transform:translateX(-30%);animation:tfdDedo 1.2s ease-in-out infinite}
@keyframes tfdLatido{50%{box-shadow:0 0 0 6px #FFD23F88}}@keyframes tfdDedo{50%{transform:translate(-30%,-6px)}}
.tfd-semana{margin:0;text-align:center;font-size:.82rem;line-height:1.35;padding:6px 8px;border-radius:10px;background:#ffffff12}.tfd-semana:empty{display:none}
.tfd{gap:4px!important}.tfd .tfd-lista{margin:2px 0}.tfd .tfd-semana{font-size:.7rem;padding:4px 8px;line-height:1.3}.tfd .tfd-toca{font-size:.72rem}.tfd .tfd-botones{gap:5px}.tfd .tfd-arenga{font-size:12.5px;margin:1px 2px}.tfd-fila{display:flex;align-items:center;gap:8px}.tfd-fila>button:first-child{flex:1 1 auto;padding-top:8px!important;padding-bottom:8px!important;min-height:0!important}.tfd-fila .tfd-chico{flex:0 1 auto;max-width:48%;line-height:1.2}
.tfd-fin{margin:8px 0 0;padding:8px 10px;border-radius:12px;background:#12A15033;border:1px solid #12A150;text-align:center;font-weight:800}`;
    document.head.appendChild(s);
  }
  /* Primera vez: aceptar aparecer en el ranking con bandera y nombre. */
  function defensaAbrir(desafio){
    if(!desafio||typeof desafio.ir!=="function")desafio=null;
    defCss();const d=defDatos();
    if(desafio&&(d.si||!miApodo())){desafio.ir();return;}
    if(!miApodo()){if(typeof mostrarToast==="function")mostrarToast("🙂",t3("Creá tu jugador para defender tu país.","Create your player to defend your country.","Создай игрока, чтобы защищать свою страну."));return;}
    if(d.si){defensaRanking();return;}
    if(document.querySelector(".tf-modos")){if(desafio)desafio.ir();return;}
    const c=document.createElement("div");c.className="pf-confirmar tf-modos";
    c.innerHTML=`<div class="mg-panel pf-caja"><h3>${desafio?"⚔️ "+(desafio.de?esc(desafio.de)+" "+t3("te desafió","challenged you","бросает тебе вызов"):t3("¡Te desafiaron!","You've been challenged!","Тебе бросили вызов!")):"🌎 "+t3("Defendé tu país","Defend your country","Защити свою страну")}</h3>
      ${desafio?`<p class="imp-ayuda"><b>🌎 ${t3("Defendé tu país","Defend your country","Защити свою страну")}</b></p>`:""}
      <p class="imp-ayuda">${t3("Jugá online, sumá puntos en cada partida y subí en el <b>Ranking mundial de Tutti Frutti</b>.","Play online, add points every match and climb the <b>Tutti Frutti World Ranking</b>.","Играй онлайн, набирай очки в каждой партии и поднимайся в <b>мировом рейтинге Tutti Frutti</b>.")}</p>
      <p class="imp-ayuda"><small>${t3("Todos juegan con las mismas 6 categorías de la semana y 60 segundos. El que gana la partida suma +50.","Everyone plays the same 6 categories of the week with 60 seconds. The match winner gets +50.","Все играют в одни и те же 6 категорий недели, 60 секунд. Победитель партии получает +50.")}</small></p>
      <p class="imp-ayuda">${t3("¿Querés aparecer con tu bandera y tu nombre?","Do you want to appear with your flag and name?","Хочешь появиться со своим флагом и именем?")}</p>
      <div class="tfd-yo"><span id="tfdBand">${banderaDe(miPais())}</span><b>${esc(miApodo())}</b></div>
      <button type="button" class="tfd-chico" data-b="1">${t3("Cambiar bandera","Change flag","Сменить флаг")}</button>
      <button type="button" class="mg-principal" data-ok="1">✅ ${t3("Sí, quiero estar","Yes, count me in","Да, хочу участвовать")}</button>
      <button type="button" data-x="1">${t3("Ahora no","Not now","Не сейчас")}</button></div>`;
    const reloj=setInterval(()=>{const b=c.querySelector("#tfdBand");if(!document.body.contains(c)){clearInterval(reloj);return;}if(b)b.textContent=banderaDe(miPais());},500);
    c.addEventListener("click",e=>{const b=e.target.closest("button");
      if(b&&b.dataset.b){defComoCambiar();return;}
      if(!b&&e.target!==c)return;c.remove();clearInterval(reloj);
      if(b&&b.dataset.ok){const n=defDatos();n.si=true;defSubir(n).then(r=>{if(r&&r.ok){const k=defDatos();k.si=true;defGuardar(k);if(desafio)desafio.ir();else defensaRanking();}else{toastDef(avisoDef(r));if(desafio)desafio.ir();}});}
      else if(desafio)desafio.ir();});
    document.body.appendChild(c);
  }
  function filaRk(f,k){return `<li class="${f.yo?"yo":""}${f.real?" tfd-real":""}"${f.real?` data-inv="${esc(f.nombre)}"`:""}><span class="tfd-pos">${["🥇","🥈","🥉"][k]||k+1}</span><span class="tfd-band">${banderaDe(f.pais)}</span>${avatarImg(f.avatar)}<b>${esc(f.nombre)}${f.yo?" ("+t3("vos","you","ты")+")":""}</b>${f.real?"<i>⚔️</i>":""}<em>${fmtPts(f.pts)}</em></li>`;}
  async function defensaRanking(){
    defCss();parar();cerrarSala();
    pantalla(`<div class="mg-panel tfd"><h3>🌎 ${t3("Defendé tu país","Defend your country","Защити свою страну")}</h3>
      <p class="imp-ayuda">🏆 ${t3("Ranking mundial de Tutti Frutti","Tutti Frutti World Ranking","Мировой рейтинг Tutti Frutti")}</p>
      <div id="tfdTemp"></div>
      <p class="tfd-semana" id="tfdSemana"></p>
      <ol class="tfd-lista" id="tfdLista"><li class="tfd-sep">⏳</li></ol>
      <p class="tfd-toca">⚔️ ${t3("Tocá a un jugador para invitarlo a jugar","Tap a player to invite them","Нажми на игрока, чтобы пригласить")}</p>
      <div class="tfd-botones"><button type="button" class="mg-principal tf-defensa" id="tfdJugar">⚔️ ${t3("Jugar y sumar puntos","Play and score points","Играть и набирать очки")}</button>
      <button type="button" class="mg-principal tfd-compartir" id="tfdCompartir">📲 ${t3("Compartir y jugar con un amigo","Share and play with a friend","Поделиться и сыграть с другом")}</button>
      <p class="tfd-arenga">📣 ${t3("¡Compartilo con tus amigos y jugá más partidas para sumar más puntos! Defiendan su país 🌎","Share it with your friends and play more games to score more points! Defend your country 🌎","Поделись с друзьями и играй больше, чтобы набрать больше очков! Защитите свою страну 🌎")}</p>
      <div class="tfd-fila"><button type="button" id="tfdBandera">${banderaDe(miPais())} ${t3("Cambiar bandera","Change flag","Сменить флаг")}</button>
      <button type="button" class="tfd-chico" id="tfdSalirRk">${t3("No quiero aparecer en el ranking","I don't want to be in the ranking","Не хочу быть в рейтинге")}</button></div></div></div>`);
    q("tfdJugar").onclick=()=>jugarBots("dificil",null,false,true);
    /* Compartir (21/12, Gonzalo): abre una sala de «Defendé tu país» y manda el link por WhatsApp.
       El amigo se registra si hace falta, acepta entrar al ranking y cae directo en esta sala. */
    q("tfdCompartir").onclick=()=>{defSalaPend=true;crearSala();
      try{window.open("https://wa.me/?text="+encodeURIComponent(textoInvitacion()),"_blank");}catch(e){}};
    q("tfdBandera").onclick=defComoCambiar;
    try{if(window.gyaTemporada){gyaTemporada.caja(raiz.querySelector("#tfdTemp"),"tutti");gyaTemporada.cobrar();}}catch(e){}
    q("tfdSalirRk").onclick=()=>{const n=defDatos();n.si=false;defGuardar(n);defSubir(n);configurar();};
    defRpc("semana",{}).then(w=>{const e=raiz&&raiz.querySelector("#tfdSemana");if(!e||!w||!Array.isArray(w.cats))return;
      e.innerHTML=`📅 <b>${t3("Esta semana, para todos:","This week, for everyone:","На этой неделе для всех:")}</b> ${w.cats.map(c=>esc(etiq(c))).join(" · ")} · ⏱️ ${Number(w.tiempo)||60} s`;}).catch(()=>{});
    await defSubir(defDatos());
    const lista=await defLista(),ul=raiz&&raiz.querySelector("#tfdLista");if(!ul)return;
    /* 25/12/2026 (Gonzalo: «solo veo 30, que se puedan ver todos así se juegan entre todos, o un ver más»): 30 por vez y
       «Ver más» agrega 30 más hasta mostrar a todos los que aceptaron el ranking. */
    const yoI=lista.findIndex(f=>f.yo);let TOP=30;
    const pintarRk=()=>{
      let html=lista.slice(0,TOP).map(filaRk).join("");
      if(yoI>=TOP)html+=`<li class="tfd-sep">…</li>`+filaRk(lista[yoI],yoI);
      if(TOP<lista.length)html+=`<li class="tfd-sep tfd-mas"><button type="button" id="tfdMas" style="width:100%;padding:10px;border-radius:12px;border:1px solid #ffffff33;background:#ffffff14;color:#fff;font:800 15px Outfit,system-ui,sans-serif;cursor:pointer">⬇️ ${t3("Ver más","See more","Показать ещё")} (${lista.length-TOP})</button></li>`;
      ul.innerHTML=html;
      ul.querySelectorAll("li[data-inv]").forEach(li=>li.onclick=()=>defInvitar(li.dataset.inv));
      const m=ul.querySelector("#tfdMas");if(m)m.onclick=e=>{e.stopPropagation();const y=ul.scrollTop;TOP+=30;pintarRk();ul.scrollTop=y;};
    };
    pintarRk();
    ul.scrollTop=0;
  }
  /* Al terminar una partida de «Defendé tu país»: sumar y mostrar el puesto. */
  async function defensaFinal(pts,gane){
    const mt=on.defMatch,rondas=Object.keys(on.defR||{}).sort((a,b)=>a-b).map(k=>on.defR[k]);on.defMatch=null;on.defR={};
    const caja=raiz&&raiz.querySelector(".imp-fin");if(!caja||!mt)return;
    defCss();const p=document.createElement("div");p.className="tfd-fin";p.textContent="🌎 "+t3("Sumando al ranking…","Adding to the ranking…","Добавляем в рейтинг…");
    const b=document.createElement("button");b.type="button";b.className="mg-principal tf-defensa";b.textContent="🏆 "+t3("Ver ranking","See ranking","Смотреть рейтинг");b.onclick=()=>defensaRanking();
    const rev=caja.querySelector("#tfRevancha");caja.insertBefore(p,rev||null);caja.insertBefore(b,rev||null);
    let r=null;for(let k=0;k<3&&!(r&&(r.ok||r.motivo));k++){try{r=await defRpc("finish",{id:mt.id,pts:Math.max(0,Math.round(pts||0)),gane:!!gane,rondas});}catch(e){r=null;await new Promise(z=>setTimeout(z,1500));}}
    if(!r||!r.ok){p.textContent="🌎 "+t3("Esta partida no sumó para el ranking.","This match didn't count for the ranking.","Эта партия не засчитана в рейтинг.");return;}
    const d=defDatos();d.si=true;d.pts=Number(r.pts)||0;d.partidas=r.partidas||0;d.ganadas=r.ganadas||0;defGuardar(d);
    try{window.gyaTemporada?.jugada();}catch(e){}
    p.innerHTML=`🌎 +${fmtPts(r.sumados||0)} ${t3("puntos para","points for","очков для")} ${banderaDe(miPais())} · ${t3("Total","Total","Всего")} ${fmtPts(d.pts)}${r.bono?`<br>🏆 ${t3("Incluye +50 por ganar la partida","Includes +50 for winning","Включая +50 за победу")}`:""}<br><span id="tfdPuesto"></span>`;
    const lista=await defLista(),i=lista.findIndex(f=>f.yo),e=raiz&&raiz.querySelector("#tfdPuesto");
    if(e&&i>=0)e.textContent=t3("Puesto ","Rank ","Место ")+"#"+(i+1)+t3(" del mundo"," in the world"," в мире");
  }
  /* Final del mejor de 3: gana el que ganó más rondas; si empatan, el de más puntos. */
  function mostrarFinal(){
    detenerMusica();cerrarApelaciones();
    if(!raiz||!on||on.fase==="final")return;on.fase="final";window.GYAAds?.complete("tutti-frutti");
    const orden=on.jug.map(j=>[j,on.rg[j.pid]||0,on.ganadas[j.pid]||0]).sort((a,b)=>b[1]-a[1]||b[2]-a[2]);
    if(on.prueba){const yoRow=orden.find(o=>o[0].pid===on.pid),pts=yoRow?yoRow[2]:0,pos=orden.indexOf(yoRow)+1,gane=pos===1;
      try{localStorage.setItem("gya_tutti_prueba",JSON.stringify({pts,pos,f:Date.now()}));}catch(e){}
      /* 22/12/2026: anuncio en inglés — llegaban a esta pantalla y no tocaban el botón. En inglés: botón arriba, grande y latiendo, con el puntaje grande. El español queda igual (convierte bien). */
      if(window.GYA_IDIOMA==="en"&&window.GYA_TUTTI_EN){
        pantalla(`<div class="mg-panel imp-panel imp-fin tf-fin-en"><style>.tf-fin-en .tf-puntaje{font-size:2.4rem;font-weight:900;color:#ffd54a;margin:.1rem 0 .2rem;line-height:1}.tf-fin-en #tfCrearJugador{font-size:1.15rem;padding:1rem 1.2rem;width:100%;animation:tfLatido 1.4s ease-in-out infinite}.tf-fin-en .tf-facil{font-size:.85rem;opacity:.85;margin:.4rem 0 .9rem}@keyframes tfLatido{0%,100%{transform:scale(1)}50%{transform:scale(1.045)}}@media (prefers-reduced-motion:reduce){.tf-fin-en #tfCrearJugador{animation:none}}</style>
          <img class="tf-trofeo" src="${ARTE("trofeo")}" alt="" draggable="false"><h3>${gane?"You won the round! 🎉":"Well played! 👏"}</h3>
          <div class="tf-puntaje">${pts} pts</div><p class="imp-ayuda">You finished <b>${pos}${(["st","nd","rd"][pos-1]||"th")}</b> of ${orden.length}. Create your free player and play the <b>full game</b>: 3 rounds, with friends or people online.</p>
          <button type="button" class="mg-principal" id="tfCrearJugador">🎉 Create my free player & play more</button>
          <p class="tf-facil">✅ Free · No email · No password · Just your name (10 seconds)</p>
          <ul class="imp-tabla">${orden.map((o,k)=>`<li><span>${["🥇","🥈","🥉"][k]||"🎖️"} ${esc(o[0].pid===on.pid?"You":o[0].nombre)}</span><b>${o[2]} pts</b></li>`).join("")}</ul></div>`);
        q("tfCrearJugador").onclick=()=>{try{window.GyaPruebaTutti&&window.GyaPruebaTutti.registrar();}catch(e){}};
        return;}
      pantalla(`<div class="mg-panel imp-panel imp-fin"><img class="tf-trofeo" src="${ARTE("trofeo")}" alt="" draggable="false"><h3>${gane?gyaT("¡Ganaste la ronda!","You won the round!"):gyaT("¡Bien jugado!","Well played!")}</h3>
        <p class="imp-ayuda">${gyaT("Hiciste","You scored")} <b>${pts} ${gyaT("puntos","points")}</b> ${gyaT("y saliste","and finished")} <b>${pos}${window.GYA_IDIOMA==="en"?(["st","nd","rd"][pos-1]||"th"):"°"}</b> ${gyaT("de","of")} ${orden.length}.</p>
        <ul class="imp-tabla">${orden.map((o,k)=>`<li><span>${["🥇","🥈","🥉"][k]||"🎖️"} ${esc(o[0].pid===on.pid?gyaT("Vos","You"):o[0].nombre)}</span><b>${o[2]} pts</b></li>`).join("")}</ul>
        <p class="imp-ayuda">${gyaT("¿Te gustó? Creá tu jugador gratis y jugá el <b>Tutti completo</b>: 3 rondas, contra tus amigos o gente online.","Liked it? Create your free player and play the <b>full game</b>: 3 rounds, against your friends or people online.")}</p>
        <button type="button" class="mg-principal" id="tfCrearJugador">🎉 ${gyaT("Crear mi jugador y seguir jugando","Create my player and keep playing")}</button></div>`);
      q("tfCrearJugador").onclick=()=>{try{window.GyaPruebaTutti&&window.GyaPruebaTutti.registrar();}catch(e){}};
      return;}
    const top=orden[0],ganan=orden.filter(o=>o[1]===top[1]&&o[2]===top[2]).map(o=>o[0].nombre);
    if(ganan.includes(yo())||orden[0][0].pid===on.pid){if(typeof bip==="function")[523,659,784,1047].forEach((f,i)=>setTimeout(()=>bip(f,.22,"triangle",.05),i*140));}
    if(on.host){partidas++;guardar();}
    pantalla(`<div class="mg-panel imp-panel imp-fin"><img class="tf-trofeo" src="${ARTE("trofeo")}" alt="" draggable="false"><h3>${ganan.length>1?gyaT("¡Empate entre ","Tie between ")+esc(ganan.join(gyaT(" y "," and ")))+"!":gyaT("¡Ganó ","")+esc(ganan[0])+gyaT("!"," wins!")}</h3>
      <p class="imp-ayuda">${on.tot||RONDAS} rondas jugadas: gana el que ganó más rondas (un empate cuenta para los dos; si siguen iguales, el de más puntos).</p>
      <ol class="kar-podio">${orden.map(([j,rg,p],k)=>`<li style="--c:#E5197C"><span>${k+1}</span><i>${esc((j.nombre||"?")[0].toUpperCase())}</i><b>${esc(j.nombre)}${j.pid===on.pid?gyaT(" (vos)"," (you)"):""}</b><em>${rondasTxt(j.pid)} · ${p} pts</em></li>`).join("")}</ol>
      ${salieronHtml()}
      ${on.host?`<button type="button" class="mg-principal" id="tfRevancha">🔄 Revancha</button>`:`<p class="imp-ayuda">Esperando que el anfitrión arranque la revancha…</p>`}</div>`);
    if(window.CompartirResultado){const yoRow=orden.find(o=>o[0].pid===on.pid),pos=orden.indexOf(yoRow)+1,gane=ganan.includes((yoRow&&yoRow[0].nombre)||"");raiz.querySelector(".imp-fin")?.appendChild(CompartirResultado.boton(()=>({juego:"Tutti Frutti",logo:ARTE("logo"),archivo:"tutti-frutti",
      titulo:gane?gyaT("¡GANÉ EL TUTTI FRUTTI!","I WON TUTTI FRUTTI!"):ganan.length>1?gyaT("¡EMPATE!","TIE!"):gyaT("GANÓ ","")+String(ganan[0]||"").toUpperCase()+gyaT(""," WINS"),sub:(on.tot||RONDAS)+gyaT(" rondas · "," rounds · ")+orden.length+gyaT(" jugadores"," players"),
      cifras:[["🏅",pos+"°","mi puesto"],["🏆",yoRow?yoRow[1]-((on.re||{})[yoRow[0].pid]||0):0,"rondas ganadas"],["⭐",yoRow?yoRow[2]:0,"puntos"]],
      filas:orden.map(([j,rg,pt],k)=>({emoji:["🥇","🥈","🥉"][k]||"🎖️",texto:(j.nombre||"?")+(j.pid===on.pid?" (yo)":""),valor:pt+" pts",estado:k===0?"ok":""})),
      texto:"🍓 Tutti Frutti · "+(gane?"¡gané!":"salí "+pos+"°")+" · "+(yoRow?yoRow[2]:0)+" puntos."})));}
    if(on.defensa){const yoRow=orden.find(o=>o[0].pid===on.pid);defensaFinal(yoRow?yoRow[2]:0,!!yoRow&&ganan.includes(yoRow[0].nombre));}
    window.GyaReferral?.attach(raiz.querySelector(".imp-fin .cr-boton")||raiz.querySelector("#tfRevancha"),"tutti-frutti");
    if(on.liga){const liga=on.liga,yoRow=orden.find(o=>o[0].pid===on.pid),otro=orden.find(o=>o[0].pid!==on.pid);const resultado=orden.filter(o=>o[1]===top[1]&&o[2]===top[2]).length>1?"draw":top[0].pid===on.pid?"win":"loss";const status=document.createElement("p");status.className="imp-ayuda";status.textContent=liga.real?"Confirmando resultado con el rival…":"Guardando puntos de prueba…";raiz.querySelector(".imp-fin")?.appendChild(status);Promise.resolve(liga.resultado(yoRow?.[2]||0,otro?.[2]||0,resultado)).then(r=>status.textContent=liga.real?liga.texto(r):(r.delta>0?"+":"")+r.delta+" puntos · Total "+r.total).catch(()=>status.textContent="No se guardó el resultado.");let volver=q("tfRevancha");
      /* 25/12/2026 (Gonzalo): revancha también en el Tutti online contra los mismos rivales (partida nueva de la liga, gasta 1 ⚡). */
      if(volver&&!liga.real&&typeof liga.revancha==="function"){const rb=document.createElement("button");rb.type="button";rb.className="mg-principal";rb.textContent=gyaT("🔄 Revancha","🔄 Rematch");volver.parentNode.insertBefore(rb,volver);volver.style.cssText="background:rgba(255,255,255,.12);color:#fff;box-shadow:none;margin-top:8px";
        rb.onclick=async()=>{if(rb.disabled||!on)return;if(on.bots&&window.Fichas&&!Fichas.usar("tutti-frutti",()=>rb.onclick()))return;rb.disabled=true;
          try{await liga.revancha();}catch(e){rb.disabled=false;status.textContent=gyaT("No se pudo empezar la revancha. Probá de nuevo.","Couldn't start the rematch. Try again.");return;}
          if(!on)return;on.ganadas={};on.rg={};on.re={};on.rj=0;on.tot=RONDAS;difundirSala();nuevaRonda();};}
      if(!volver&&liga.real){volver=document.createElement("button");volver.className="mg-principal";raiz.querySelector(".imp-fin")?.appendChild(volver);}if(volver){volver.textContent="Volver a la liga";volver.onclick=()=>liga.volver()}return;}
    if(on.host)q("tfRevancha").onclick=e=>{const b=e&&e.currentTarget;if(b){if(b.disabled)return;b.disabled=true;}
      const revancha=()=>{if(!on)return;on.ganadas={};on.rg={};on.re={};on.rj=0;on.tot=RONDAS;difundirSala();nuevaRonda();};
      /* contra la máquina, cada revancha es una partida nueva: gasta 1 ficha */
      if(on.bots&&window.Fichas&&!Fichas.usar("tutti-frutti",revancha)){if(b)b.disabled=false;return;}
      revancha();};
  }
  /* Link ?tutti=<SALA>&de=<nombre>: abre el juego y se une solo. */
  function abrirInvitacion(sala,de){
    if(typeof Extensiones==="undefined")return;
    Extensiones.abrirJuego("tutti-frutti");
    const def=window.gyaTuttiDef===true;window.gyaTuttiDef=false;
    setTimeout(()=>{if(!raiz)return;if(def)defensaAbrir({de,ir:()=>{if(!raiz)return;window.gyaTuttiDefSala=defDatos().si;unirse(sala,de);window.gyaTuttiDefSala=false;if(on&&!on.host){on.defVs=true;on.defDe=de;lobby(de);}}});else unirse(sala,de);},300);
  }
  /* Invitación desde «Mis amigos» (09/11): abre el juego, crea la sala y devuelve el código para mandárselo al amigo. */
  function crearParaInvitar(cb){
    if(typeof Extensiones==="undefined")return;
    Extensiones.abrirJuego("tutti-frutti");
    setTimeout(()=>{if(!raiz)return;crearSala();if(cb&&on)cb(on.sala);},300);
  }
  return{abrir,salir,jugarPrueba:()=>{if(!raiz)return false;const bv=q("tfBienvenida"),ir=()=>{if(bv)bv.hidden=true;PantallaFija.entrar({completa:false});jugarBots("mayor",null,true);};
    if(bv&&!bv.hidden){const li=bv.querySelector("li:last-child em");if(li)li.innerHTML=gyaT("Probá <b>1 ronda gratis</b> contra jugadores online, sin registrarte.","Try <b>1 free round</b> against online players, no sign-up needed.");const ok=q("tfBienvOk");if(ok){ok.textContent=gyaT("¡Jugar una ronda!","Play a round!");ok.onclick=ir;}const x=q("tfBienvX");if(x)x.hidden=true;bv.onclick=null;}else ir();return true;},jugarLigaReal:liga=>{if(!raiz)return false;if(liga.host)crearSala(liga);else unirse(liga.code,liga.alias,liga);return true;},jugarLiga:liga=>jugarBots("liga",liga),abrirInvitacion,crearParaInvitar,verDudas,_revisar:(c,v)=>revisar(c,v),_respuestaBot:(c,l,h)=>respuestaBot(c,l,h),_aprobarPalabra:(c,v)=>aprobarPalabra(c,v),_explicar:(c,v)=>explicar(c,v),_sugerir:(c,v)=>sugerir(c,v),enter:()=>{try{confirmarCampo();}catch(e){}},partidasJugadas:()=>{cargar();return partidas;}};
})();
window.TuttiFrutti=TuttiFrutti;
