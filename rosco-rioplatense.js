/* El Rosco: práctica gratuita. Usa el audio, logros y objetivos de la app. */
const ROSCO_CONFIG={
  letras:"ABCDEFGHIJKLMNOPQRSTUVYZ",segundosPorLetra:6,puntosAcierto:100,bonoSegundo:2,
  giroMs:1500,vueltas:3,pausaMs:1000,ticMs:50,proporcionAvance:.7,
  margenMinimo:.75,descensoMargen:.05,
  niveles:{1:{letras:12,margen:1.6},2:{letras:16,margen:1.4},3:{letras:20,margen:1.2},4:{letras:24,margen:1}}
};
const RoscoRioplatense=(()=>{
  const RUSO=()=>typeof window!=="undefined"&&!!window.GYA_RU&&typeof ROSCO_RU_DATOS!=="undefined";
  const BANCO_EN=()=>RUSO()?ROSCO_RU_DATOS:ROSCO_EN_DATOS;
  const ABC_EN=()=>RUSO()?"АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЭЯ":"ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const idiomaElegido=()=>typeof window!=="undefined"&&(RUSO()||window.GYA_IDIOMA==="en"&&typeof ROSCO_EN_DATOS!=="undefined")?"en":"es";
  let idiomaRonda=idiomaElegido();
  const ingles=()=>idiomaRonda==="en";
  const CLAVE=()=>ingles()?(RUSO()?"gya_rosco_ruso":"gya_rosco_english"):"gya_rosco_rioplatense";
  const claveVistas=()=>ingles()?(RUSO()?"rosco_ru":"rosco_en"):"rosco";
  const vozIdioma=()=>ingles()?(RUSO()?"ru-RU":"en-US"):"es-UY";
  function fijarIdioma(lang){const nuevo=(lang==="en"||lang==="ru")&&typeof ROSCO_EN_DATOS!=="undefined"?"en":"es";if(nuevo!==idiomaRonda){idiomaRonda=nuevo;datos=cargar();nivel=datos.nivelMax;usadasSesion=new Set();} }
  function pistaHablada(d){
    const nombres={A:"a",B:"be",C:"ce",D:"de",E:"e",F:"efe",G:"ge",H:"hache",I:"i",J:"jota",K:"ka",L:"ele",M:"eme",N:"ene",Ñ:"eñe",O:"o",P:"pe",Q:"cu",R:"erre",S:"ese",T:"te",U:"u",V:"uve",W:"doble ve",X:"equis",Y:"ye",Z:"zeta"};
    const letra=String(d.letra||"").toUpperCase();
    const regla=RUSO()?(d.contiene?"Содержит букву ":"Начинается на букву ")+letra:ingles()?(d.contiene?"Contains the letter ":"Starts with the letter ")+letra:(d.contiene?"Contiene la letra ":"Empieza con la letra ")+(nombres[letra]||letra);
    return regla+". "+d.definicion;
  }
  function hablarPista(texto){if(!ingles()){if(typeof hablar==="function")hablar(texto,audioMusica);return}try{if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(texto);u.lang=vozIdioma();u.rate=.97;const v=RUSO()?speechSynthesis.getVoices().find(x=>/^ru\b/i.test(x.lang)):(speechSynthesis.getVoices().find(x=>x.lang.toLowerCase()==="en-us")||speechSynthesis.getVoices().find(x=>/^en\b/i.test(x.lang)));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
  function contieneIngles(items,vistas,alCambiar){const used=new Set(items.map(d=>d.palabra)),idx=mezclar(items.map((_,i)=>i).filter(i=>!items[i].contiene));for(const i of idx.slice(0,Math.max(0,Math.round(items.length*.2)-items.filter(d=>d.contiene).length))){const old=items[i],ops=BANCO_EN().filter(d=>d.letra!==old.letra&&!used.has(d.palabra)&&d.palabra.replace(/[^A-ZА-Я]/g,"").indexOf(old.letra)>0);const fresh=ops.filter(d=>!vistas.has(d.palabra));const d=mezclar(fresh.length?fresh:ops)[0];if(d){const next={...d,letra:old.letra,contiene:true};alCambiar(old,next);used.add(next.palabra);items[i]=next}}}

  let datos=cargar(),raiz=null,shell=null,items=[],estados=[],respuestas=[],actual=-1,destino=-1,angulo=0;
  let nivel=1,config=null,fase="inicio",tiempo=0,espera=0,ultimo=0,intervalo=null,ultimoTac=0,duelo=false,usadasSesion=new Set(),soUsadaRr=false;
  let audioMusica=null,reconocimiento=null,escuchando=false,altoLibre=0;
  /* Voz y teclado del Rosco para todos los jugadores. */
  let avisoTiempoG=false,pruebaG=false,vozG=false,vozLeyendoG=false,vozTimerG=null,vozResultadoTimerG=null,vozMensajeG="",vozPistaG=null,vozSilenciosG=0,vozStreamG=null,vozGeneracionG=0,vozPaseTimerG=null,vozErrorTimerG=null,vozErrorPendienteG=null;
  let vozConsultadaG=false,avisoVozG=null;
  function cerrarConsultaVozG(){if(avisoVozG){avisoVozG.remove();avisoVozG=null;}}
  /* Una única decisión en la partida: Sí activa voz sin tocar de nuevo Hablar;
     No mantiene exactamente el manejo previo con teclado. */
  /* (31/10/2026) En la tele la pregunta del micrófono va ANTES de que gire la rueda (Gonzalo: "gira antes del
     popup del audio; que gire después"). Con "despues" se usa al arrancar: al contestar, recién gira. */
  let vozPendienteG=false;
  const debeConsultarVozG=()=>pruebaG&&!vozConsultadaG&&!avisoVozG&&horizontalG()&&!!window.GyaTV?.activo?.("ext");
  function mostrarConsultaVozG(despues){
    if(!debeConsultarVozG())return false;
    vozConsultadaG=true;vozLeyendoG=true;ultimo=performance.now();
    const capa=document.createElement("div");capa.className="rr-voz-consulta";
    capa.setAttribute("role","dialog");capa.setAttribute("aria-modal","true");
    capa.setAttribute("aria-label","Activar respuestas por voz");
    capa.innerHTML='<div class="rr-voz-consulta-caja"><h3>¿Querés jugar con el micrófono?</h3><p>Respondé hablando o decí «Pasar», sin tocar Enviar.</p><div class="rr-voz-consulta-acciones"><button type="button" data-voz="no">No, escribir</button><button type="button" data-voz="si">Sí, activar voz</button></div></div>';
    capa.addEventListener("click",e=>{
      const boton=e.target.closest("button[data-voz]");if(!boton)return;
      const activar=boton.dataset.voz==="si";
      cerrarConsultaVozG();vozLeyendoG=false;ultimo=performance.now();
      if(typeof despues==="function"){vozPendienteG=activar;if(raiz)despues();return;}
      if(!raiz||fase!=="resolver"||document.hidden)return;
      if(activar)alternarVozG();
      else hablarPista(pistaHablada(items[actual]));
    });
    raiz.appendChild(capa);avisoVozG=capa;
    capa.querySelector('[data-voz="si"]').focus({preventScroll:true});
    return true;
  }
  /* Dibujos en assets/rosco/ (hoja de ChatGPT recortada). */
  const ARTE=n=>"assets/rosco/"+n+".webp",ico=n=>'<img class="rr-ico" src="'+ARTE(n)+'" alt="" draggable="false">';
  function iniciarMusicaJuego(){
    /* En el show de Giro se usa su propia música. */
    if(!ingles()&&pruebaG&&window.GIRO_ROSCO_PILOTO!==false)return;
    try{
      if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;
      if(!audioMusica){audioMusica=new Audio("assets/audio/rosco-rioplatense-musica.mp3");audioMusica.loop=true;audioMusica.volume=.28;}
      if(audioMusica.paused)audioMusica.play().catch(()=>{});
    }catch(e){}
  }
  function detenerMusicaJuego(){try{if(audioMusica&&!audioMusica.paused)audioMusica.pause();}catch(e){}}
  const $=s=>raiz?.querySelector(s);
  const normalizar=s=>RUSO()?String(s??"").toUpperCase().replace(/Ё/g,"Е").replace(/[^А-Я0-9]/g,""):String(s??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  /* Vale la palabra, sus alternativas, y también la palabra con un complemento corto "de/del…"
     (ej. "pronóstico del tiempo" para PRONOSTICO): reclamos de jugadores, 22/10/2026. */
  /* Singular o plural cuenta igual (31/10/2026, Gonzalo: "uñas" por UÑA, "departamentos" por DEPARTAMENTO):
     +S, +ES y Z→CES (lápiz/lápices), en las dos direcciones. */
  const mismoNumero=(a,b)=>{if(a===b)return true;const[c,l]=a.length<b.length?[a,b]:[b,a];if(c.length<3)return false;
    return l===c+"S"||l===c+"ES"||(c.endsWith("Z")&&l===c.slice(0,-1)+"CES");};
  function vale(d,valor){
    const opciones=[d.palabra,...(d.alternativas||[])].map(normalizar);
    if(d.idioma==="en"||ingles()){return opciones.some(o=>{if(o===valor)return true;const [a,b]=o.length<valor.length?[o,valor]:[valor,o];return a.length>=3&&(b===a+"S"||(/(?:S|X|Z|CH|SH)$/.test(a)&&b===a+"ES")||(/[^AEIOU]Y$/.test(a)&&b===a.slice(0,-1)+"IES"));});}
    if(opciones.some(o=>mismoNumero(o,valor)))return true;
    const base=normalizar(d.palabra),resto=valor.startsWith(base)?valor.slice(base.length):"";
    return resto.length>0&&resto.length<=12&&/^(DEL?|DELA|DELOS|DELAS)[A-Z]{3,}$/.test(resto);
  }
  /* En voz, Chrome puede elegir otra grafía del mismo sonido rioplatense
     (s/z, b/v, ll/y, qu/k, h muda). No aplicar esta tolerancia al teclado. */
  function sonidoEspanol(s){
    /* Sheísmo rioplatense: LL, Y, SH y CH se confunden al oído ("lluvia" → "chubia", 31/10/2026). */
    return normalizar(s).replace(/CH|SH|LL/g,"Y")
      .replace(/GU(?=[EI])/g,"#").replace(/QU(?=[EI])/g,"K")
      .replace(/G(?=[EI])/g,"J").replace(/C(?=[EI])/g,"S")
      .replace(/C/g,"K").replace(/Z/g,"S").replace(/V/g,"B")
      .replace(/H/g,"").replace(/#/g,"G");
  }
  /* Voz: el reconocimiento a veces oye casi lo mismo ("uva" → "Cuba", 31/10/2026). Se acepta si suena casi igual:
     1 letra de diferencia (2 si la palabra es larga), comparando cómo suena (b/v, s/z/c, h muda, etc.). */
  const distancia=(a,b)=>{const m=a.length,n=b.length;let pr=Array.from({length:n+1},(_,j)=>j);
    for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(pr[j]+1,c[j-1]+1,pr[j-1]+(a[i-1]===b[j-1]?0:1));pr=c;}return pr[n];};
  const casiIgual=(a,b)=>{if(!a||!b)return false;const l=Math.max(a.length,b.length);if(Math.min(a.length,b.length)<3)return a===b;
    /* Palabras cortas: solo una letra de más al principio o al final ("uva"/"cuba"); así "pato" no vale por GATO. */
    if(l<=5){const[c,g]=a.length<b.length?[a,b]:[b,a];return a===b||(g.length===c.length+1&&(g.slice(1)===c||g.slice(0,-1)===c));}
    return distancia(a,b)<=(l>=8?2:1);};
  function valeVoz(d,valor){
    const limpio=normalizar(valor);
    if(vale(d,limpio))return true;
    if(d.idioma==="en"||ingles())return false;
    const sonido=sonidoEspanol(limpio);
    return sonido.length>=3&&[d.palabra,...(d.alternativas||[])].some(x=>{const o=sonidoEspanol(x);return o===sonido||casiIgual(o,sonido);});
  }
  const numero=(v,base=0)=>Number.isFinite(v)&&v>=0?v:base;
  function cargar(){
    try{const d=JSON.parse(localStorage.getItem(CLAVE()));if(d&&typeof d==="object")return{
      mejor:numero(d.mejor),nivelMax:Math.max(1,Math.floor(numero(d.nivelMax,1))),
      ultimas:d.ultimas&&typeof d.ultimas==="object"?d.ultimas:{}
    };}catch(e){}
    return{mejor:0,nivelMax:1,ultimas:{}};
  }
  function guardar(){try{localStorage.setItem(CLAVE(),JSON.stringify(datos));}catch(e){}}
  function configNivel(n){
    const c=ROSCO_CONFIG.niveles[n]||{letras:24,margen:Math.max(ROSCO_CONFIG.margenMinimo,1-(n-4)*ROSCO_CONFIG.descensoMargen)};
    const letras=ingles()&&n>=4?26:c.letras;
    return{...c,letras,segundos:Math.round(letras*ROSCO_CONFIG.segundosPorLetra*c.margen),...(ingles()?{idioma:RUSO()?"ru":"en"}:{})};
  }
  function mezclar(lista){const a=[...lista];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function armarRonda(){
    const letras=mezclar([...(ingles()?ABC_EN():ROSCO_CONFIG.letras)]).slice(0,config.letras).sort();
    /* Nunca se repite una palabra entre partidas: primero salen todas las que
       todavía no viste de esa letra (de cualquier nivel, prefiriendo el tuyo);
       recién cuando se agotan todas, esa letra vuelve a empezar. */
    const vistas=Vistas.cargar(claveVistas());
    /* 22/12/2026: fuera de Uruguay/Argentina, palabras genéricas y solo 2 letras pueden traer una rioplatense (🧉). */
    const rioOk=!ingles()&&window.GyaRio?.extranjero()&&typeof ROSCO_RIO!=="undefined"?new Set(mezclar(letras).slice(0,2)):null;
    const elegidas=letras.map(letra=>{
      let banco=(ingles()?BANCO_EN():ROSCO_DATOS).filter(d=>d.letra===letra);
      if(rioOk&&!rioOk.has(letra)){const g=banco.filter(d=>!ROSCO_RIO.has(d.palabra));if(g.length)banco=g;}
      let libres=banco.filter(d=>!vistas.has(d.palabra)&&!usadasSesion.has(d.palabra));
      if(!libres.length){banco.forEach(d=>vistas.delete(d.palabra));libres=banco.filter(d=>d.palabra!==datos.ultimas[letra]);if(!libres.length)libres=banco;}
      const preferidas=libres.filter(d=>nivel<3?d.nivel<=2:d.nivel>=2);
      const elegida=mezclar(preferidas.length?preferidas:libres)[0];
      datos.ultimas[letra]=elegida.palabra;usadasSesion.add(elegida.palabra);vistas.add(elegida.palabra);return elegida;
    });
    try{const contiene=ingles()?contieneIngles:typeof roscoConContiene==="function"?roscoConContiene:null;if(contiene)contiene(elegidas,vistas,(viejo,nuevo)=>{vistas.delete(viejo.palabra);usadasSesion.delete(viejo.palabra);vistas.add(nuevo.palabra);usadasSesion.add(nuevo.palabra);});}catch(e){}
    Vistas.guardar(claveVistas(),vistas);
    return elegidas;
  }
  function pendientes(){return estados.map((s,i)=>s==="pendiente"?i:-1).filter(i=>i>=0);}
  function conteo(s){return estados.filter(x=>x===s).length;}
  function hud(){
    $("#rrNivel").textContent=nivel;$("#rrAciertos").textContent=conteo("acierto")+"/"+items.length;
    $("#rrErrores").textContent=conteo("error");$("#rrTiempo").textContent=Math.max(0,Math.ceil(tiempo/1000));
    $("#rrBarra").style.width=Math.max(0,tiempo/(config.segundos*1000)*100)+"%";
    $("#rrEnviar").disabled=fase!=="resolver";$("#rrPasar").disabled=fase!=="resolver";
    const micro=$("#rrVoz");if(micro)micro.disabled=fase!=="resolver";
    raiz.dataset.fase=fase;
    raiz.querySelectorAll(".rr-letra").forEach((el,i)=>{
      el.className="rr-letra "+estados[i]+(i===actual?" actual":"");
      el.setAttribute("aria-label",items[i].letra+": "+(i===actual?"actual, ":"")+estados[i]);
    });
  }
  function mensaje(texto,tipo=""){const el=$("#rrMensaje");el.textContent=texto;el.className="rr-mensaje "+tipo;}
  function sonido(acierto){
    if(typeof bip!=="function")return;
    // Acorde luminoso para acertar; al fallar solo vibra.
    if(acierto){bip(660,.2,"sine",.065);bip(990,.3,"triangle",.04);}
    if(typeof vibrar==="function")vibrar(acierto?25:[45,40,45]);
  }

  function horizontalG(){
    return pruebaG&&matchMedia("(orientation: landscape) and (min-width:700px) and (max-width:1024px) and (max-height:600px)").matches;
  }
  function mostrarEstadoVozG(texto){
    vozMensajeG=texto;
    const estado=$("#rrEstadoVozG"),boton=$("#rrVoz");
    if(estado)estado.textContent=texto;
    if(boton&&pruebaG){boton.classList.toggle("rr-grabando",vozG);boton.setAttribute("aria-pressed",String(vozG));const span=boton.querySelector("span");if(span)span.textContent=vozG?"Apagar":"Hablar";}
  }
  function actualizarEntradaG(){
    if(!raiz||!pruebaG)return;
    const campo=$("#rrEntrada"),propio=horizontalG();
    campo.readOnly=propio||vozG;campo.inputMode=propio||vozG?"none":"text";
    if((propio||vozG)&&document.activeElement===campo)campo.blur();
    raiz.classList.toggle("rr-con-teclado",propio&&!vozG);
    raiz.classList.toggle("rr-con-voz",vozG);
    if(!vozG)mostrarEstadoVozG(propio?"Escribí a la derecha o activá Hablar.":"Modo escritura.");
  }
  function tecladoG(){
    const panel=$("#rrTecladoG");if(!panel)return;
    panel.replaceChildren();
    for(const letras of RUSO()?["ЙЦУКЕНГШЩЗХ","ФЫВАПРОЛДЖЭ","ЯЧСМИТЬБЮ"]:["QWERTYUIOP",ingles()?"ASDFGHJKL":"ASDFGHJKLÑ","ZXCVBNM"]){
      const fila=document.createElement("div");fila.className="rr-teclas-fila";
      for(const letra of letras){
        const b=document.createElement("button");b.type="button";b.className="rr-tecla-g";b.textContent=letra;
        b.onclick=()=>{if(fase!=="resolver"||vozG)return;const input=$("#rrEntrada");input.value=(input.value+letra).slice(0,60);};fila.appendChild(b);
      }
      panel.appendChild(fila);
    }
    const fila=document.createElement("div");fila.className="rr-teclas-fila";
    for(const [t,f] of [["⌫ Borrar",()=>{$("#rrEntrada").value=$("#rrEntrada").value.slice(0,-1);}],["Limpiar",()=>{$("#rrEntrada").value="";}]]){
      const b=document.createElement("button");b.type="button";b.className="rr-tecla-g rr-tecla-accion";b.textContent=t;b.onclick=()=>{if(fase==="resolver"&&!vozG)f();};fila.appendChild(b);
    }
    panel.appendChild(fila);
  }
  function liberarMicrofonoG(){
    const stream=vozStreamG;vozStreamG=null;
    if(stream)for(const track of stream.getTracks())try{track.stop();}catch(e){}
  }
  function cancelarPaseVozG(){clearTimeout(vozPaseTimerG);vozPaseTimerG=null;}
  function cancelarErrorVozG(){clearTimeout(vozErrorTimerG);vozErrorTimerG=null;vozErrorPendienteG=null;cancelarParcialVozG();}
  /* Respuesta equivocada que Android deja "a medio escribir" (parcial, nunca final):
     antes no contaba nunca como error y el micrófono seguía escuchando para siempre.
     Si el parcial queda quieto 2 s, o el micrófono se corta, pasa a error pendiente. */
  let vozParcialG=null,vozParcialTimerG=null;
  function cancelarParcialVozG(){clearTimeout(vozParcialTimerG);vozParcialTimerG=null;vozParcialG=null;}
  function parcialAErrorVozG(){
    const p=vozParcialG;cancelarParcialVozG();
    if(!p||!vozG||vozLeyendoG||fase!=="resolver"||actual!==p.letra||vozGeneracionG!==p.generacion||vozErrorPendienteG)return;
    errorVozYaG(p.texto);
  }
  /* Gonzalo (30/10/2026): "si dice mal es mal". Lo que se oye equivocado cuenta
     como error en el acto, sin margen para repetir. */
  function errorVozYaG(texto){
    cancelarErrorVozG();vozSilenciosG=0;
    if($("#rrEntrada").value.trim())return; // El jugador está escribiendo con teclado.
    mostrarEstadoVozG("Oí «"+String(texto).slice(0,30)+"»");
    $("#rrEntrada").value=texto;enviar();
  }
  function programarErrorVozG(ms){
    clearTimeout(vozErrorTimerG);
    const pendiente=vozErrorPendienteG;if(!pendiente)return;
    vozErrorTimerG=setTimeout(()=>{
      vozErrorTimerG=null;
      if(vozErrorPendienteG!==pendiente||!vozG||vozLeyendoG||fase!=="resolver"||actual!==pendiente.letra||vozGeneracionG!==pendiente.generacion)return;
      vozErrorPendienteG=null;
      if($("#rrEntrada").value.trim())return; // El jugador está corrigiendo con teclado.
      $("#rrEntrada").value=pendiente.texto;enviar();
    },ms);
  }
  function pararVozG(){
    cancelarPaseVozG();cancelarErrorVozG();
    ++vozGeneracionG;
    vozG=false;vozLeyendoG=false;vozSilenciosG=0;clearTimeout(vozTimerG);vozTimerG=null;
    if(vozPistaG){try{speechSynthesis.cancel();}catch(e){}vozPistaG=null;}
    detenerVoz();liberarMicrofonoG();actualizarEntradaG();
    mostrarEstadoVozG("Micrófono apagado.");
  }

  /* El acierto se acepta aun en parciales. Un resultado final incorrecto es
     error al instante; un parcial incorrecto que queda quieto 1,5 s, también. */
  function procesarResultadoVozG(e){
    if(!vozG||vozLeyendoG||fase!=="resolver"||actual<0)return;
    const resultados=e.results||[];
    cancelarPaseVozG();
    for(let i=Math.max(0,e.resultIndex||0);i<resultados.length;i++){
      const resultado=resultados[i];if(!resultado)continue;
      const opciones=Array.from(resultado).map(x=>String(x.transcript||"").trim().replace(/[¿¡!?,.;:]+$/g,"")).filter(Boolean);
      if(!opciones.length)continue;
      const pasa=opciones.some(t=>(ingles()?["PASS","SKIP","PASSWORD","ПАС","ДАЛЬШЕ","ПРОПУСК","ПРОПУСТИТЬ","СЛЕДУЮЩИЙ"]:["PASAPALABRA","PASAR","PASO"]).includes(normalizar(t)));
      if(pasa){
        cancelarErrorVozG();
        mostrarEstadoVozG(resultado.isFinal?"Pasar reconocido":"Oí «Pasar» · confirmando…");
        if(resultado.isFinal){vozSilenciosG=0;pasar();return;}
        /* Chrome puede quedarse en resultado parcial: una sola vez basta
           para Pasapalabra, siempre que no cambie la transcripción. */
        if(opciones.some(t=>(ingles()?["PASS","SKIP","ПАС","ДАЛЬШЕ","ПРОПУСК","ПРОПУСТИТЬ"].includes(normalizar(t)):normalizar(t)==="PASAPALABRA"))){
          const letra=actual,generacion=vozGeneracionG;
          vozPaseTimerG=setTimeout(()=>{
            vozPaseTimerG=null;
            if(vozG&&!vozLeyendoG&&fase==="resolver"&&actual===letra&&vozGeneracionG===generacion)pasar();
          },500);
        }
        continue;
      }
      /* Aceptar una sola frase natural, por ejemplo "la respuesta es acuario". */
      const opcionesRespuesta=opciones.flatMap(texto=>{
        const sinIntro=RUSO()?texto.replace(/^(?:(?:мой\s+)?ответ|это|я\s+думаю|наверное|слово)\s+/i,""):ingles()?texto.replace(/^(?:the answer is|my answer is|i think it is|it is|it\x27s|i say)\s+/i,""):texto.replace(/^(?:(?:(?:la|mi)\s+)?(?:respuesta|palabra)\s+(?:es|ser[ií]a)|(?:yo\s+)?(?:creo|pienso)\s+que\s+es|(?:yo\s+)?digo|se\s+llama|(?:es|ser[ií]a))\s+/i,"");
        const sinArticulo=sinIntro.replace(ingles()? /^(?:a|an|the)\s+/i : /^(?:el|la|los|las|un|una)\s+/i,"");
        return [texto,sinIntro,sinArticulo];
      });
      const correcta=opcionesRespuesta.find(t=>valeVoz(items[actual],t));
      if(correcta){
        cancelarErrorVozG();
        vozSilenciosG=0;$("#rrEntrada").value=items[actual].palabra;
        enviar();return;
      }
      /* Ignorar el eco de la locución; no penalizar al jugador. */
      const eco=opciones.some(t=>{
        const frase=normalizar(t),pista=normalizar(items[actual].definicion||"");
        return frase.length>=5&&pista.includes(frase);
      });
      if(eco)continue;
      if(resultado.isFinal){
        /* Respuesta final equivocada: error al instante (sin margen para repetir). */
        errorVozYaG(opciones[0].slice(0,60));return;
      }
      mostrarEstadoVozG("Oí «"+opciones[0].slice(0,45)+"»");
      if(!vozErrorPendienteG){
        const texto=opciones[0].slice(0,60);
        if(!vozParcialG||vozParcialG.letra!==actual||vozParcialG.texto!==texto){
          vozParcialG={letra:actual,texto,generacion:vozGeneracionG};
          clearTimeout(vozParcialTimerG);vozParcialTimerG=setTimeout(parcialAErrorVozG,1500);
        }
      }
    }
  }
  /* Android puede detectar voz y quedarse sin entregar una transcripción.
     Reiniciar solo ese intento; no apagar la opción Hablar ni exigir otro toque. */
  function esperarResultadoVozG(r,ms=6000){
    clearTimeout(vozResultadoTimerG);
    vozResultadoTimerG=setTimeout(()=>{
      vozResultadoTimerG=null;
      if(reconocimiento!==r||!vozG||vozLeyendoG||fase!=="resolver")return;
      mostrarEstadoVozG("No llegó la respuesta · reconectando micrófono…");
      clearTimeout(vozTimerG);
      vozTimerG=setTimeout(()=>{
        if(reconocimiento!==r)return;
        reconocimiento=null;escuchando=false;arrancarEscuchaG();
      },1000);
      try{r.abort();}catch(e){}
    },ms);
  }
  function arrancarEscuchaG(){
    if(!pruebaG||!vozG||vozLeyendoG||fase!=="resolver"||document.hidden||escuchando)return;
    const Recon=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Recon){pararVozG();mensaje("El navegador no permite reconocer voz. Probá abrir girayadivina.com desde Chrome.");return;}
    const r=new Recon();reconocimiento=r;escuchando=true;
    r.lang=vozIdioma();r.continuous=true;r.interimResults=true;r.maxAlternatives=5;
    let inicioIntento=performance.now(),huboResultado=false;
    detenerMusicaJuego();
    if(!vozErrorPendienteG)mostrarEstadoVozG("Conectando micrófono…");
    r.onstart=()=>{if(reconocimiento===r&&!vozLeyendoG&&!vozErrorPendienteG)mostrarEstadoVozG("Micrófono conectado · preparando audio…");};
    r.onaudiostart=()=>{
      if(reconocimiento!==r)return;
      if(!vozLeyendoG&&fase==="resolver"){
        if(!vozErrorPendienteG)mostrarEstadoVozG("🎙 ESCUCHANDO · Respondé una sola vez");
        /* Algunos Android entregan audio pero nunca disparan speechstart. */
        esperarResultadoVozG(r,9000);
      }
    };
    r.onspeechstart=()=>{if(reconocimiento===r&&!vozLeyendoG&&fase==="resolver"){
      /* No alargar el error pendiente cada vez que Android detecta voz:
         con ruido de fondo podía quedarse para siempre en esta letra. */
      if(!vozErrorPendienteG)mostrarEstadoVozG("🎙 Te escucho · decí tu respuesta");
      esperarResultadoVozG(r);
    }};
    r.onresult=e=>{if(reconocimiento===r){
      clearTimeout(vozResultadoTimerG);vozResultadoTimerG=null;
      const nuevos=Array.from(e.results||[]).slice(e.resultIndex||0);
      huboResultado=nuevos.some(x=>x&&Array.from(x).some(a=>String(a.transcript||"").trim()));
      procesarResultadoVozG(e);
      if(reconocimiento===r&&vozG&&fase==="resolver"&&(!huboResultado||nuevos.some(x=>x&&!x.isFinal)))esperarResultadoVozG(r);
    }};
    r.onerror=e=>{
      if(reconocimiento!==r)return;
      clearTimeout(vozResultadoTimerG);vozResultadoTimerG=null;
      const error=String(e.error||"");
      if(["not-allowed","service-not-allowed","audio-capture","language-not-supported"].includes(error)){
        pararVozG();mensaje("No se pudo usar el micrófono ("+error+"). Revisá el permiso del navegador y si otra app lo está usando.");return;
      }
      if(error==="network")mostrarEstadoVozG("Sin conexión para reconocer voz · reintentando…");
      else if(error==="no-speech")mostrarEstadoVozG("No se escuchó voz · vuelvo a escuchar…");
      else if(error!=="aborted")mostrarEstadoVozG("Micrófono interrumpido · reintentando…");
      if(error!=="aborted")esperarResultadoVozG(r,1500);
    };
    r.onend=()=>{
      if(reconocimiento!==r)return;
      clearTimeout(vozResultadoTimerG);vozResultadoTimerG=null;
      reconocimiento=null;escuchando=false;
      /* Se cortó con una respuesta equivocada a medio escribir: cuenta como error pendiente. */
      if(vozParcialG)parcialAErrorVozG();
      if(vozG&&!vozLeyendoG&&fase==="resolver"&&!document.hidden){
        const duro=performance.now()-inicioIntento;
        vozSilenciosG=huboResultado?0:duro<800?Math.min(vozSilenciosG+1,3):0;
        /* Reabrir pronto tras una respuesta, como Duelo; los cierres
           repetidos sin audio conservan un pequeño freno anti-bucle. */
        const pausa=huboResultado?200:Math.min(700,350+vozSilenciosG*100);
        clearTimeout(vozTimerG);vozTimerG=setTimeout(arrancarEscuchaG,pausa);
      }
    };
    try{r.start();inicioIntento=performance.now();esperarResultadoVozG(r,8000);}
    catch(err){reconocimiento=null;escuchando=false;mostrarEstadoVozG("El micrófono no inició · reintentando…");clearTimeout(vozTimerG);vozTimerG=setTimeout(arrancarEscuchaG,950);}
  }
  function leerPistaG(){
    if(!pruebaG||!vozG||fase!=="resolver"||actual<0)return;
    window.GiroRoscoPiloto?.detenerReaccion?.();
    cancelarPaseVozG();
    /* Igual que Duelo: durante la pregunta hablada el micrófono
       no compite con el altavoz. Volvemos a escuchar al terminar. */
    detenerVoz();detenerMusicaJuego();vozLeyendoG=true;
    mostrarEstadoVozG("Leyendo la pista…");
    try{
      if(!("speechSynthesis" in window))throw Error("Sin lectura de voz");
      speechSynthesis.cancel();
      const u=new SpeechSynthesisUtterance(pistaHablada(items[actual]));
      u.lang=vozIdioma();u.rate=.97;vozPistaG=u;
      /* La voz de Giro lee la pista para todos. */
      if(ingles()){const v=RUSO()?speechSynthesis.getVoices().find(x=>/^ru\b/i.test(x.lang)):speechSynthesis.getVoices().find(x=>x.lang.toLowerCase()==="en-us")||speechSynthesis.getVoices().find(x=>/^en\b/i.test(x.lang));if(v)u.voice=v;}else if(typeof obtenerVozMasculina==="function"){const vm=obtenerVozMasculina();if(vm)u.voice=vm;u.pitch=vm?.9:.75;if(typeof avisarVozGonzalo==="function")avisarVozGonzalo(vm);}
      const terminar=()=>{
        if(vozPistaG!==u)return;vozPistaG=null;vozLeyendoG=false;
        ultimo=performance.now();
        if(vozG&&fase==="resolver"&&!document.hidden){
          mostrarEstadoVozG("Conectando micrófono…");
          /* Dejar que Android libere el audio de la locución antes de grabar. */
          clearTimeout(vozTimerG);vozTimerG=setTimeout(arrancarEscuchaG,300);
        }
      };
      u.onend=terminar;u.onerror=terminar;
      speechSynthesis.speak(u);
      clearTimeout(vozTimerG);
      vozTimerG=setTimeout(()=>{if(vozPistaG===u){try{speechSynthesis.cancel();}catch(e){}terminar();}},16000);
    }catch(err){vozPistaG=null;vozLeyendoG=false;arrancarEscuchaG();}
  }

  function alternarVozG(){
    if(!pruebaG)return;
    if(vozG){pararVozG();return;}
    if(fase!=="resolver")return;
    if(!window.SpeechRecognition&&!window.webkitSpeechRecognition){
      mostrarEstadoVozG("Este navegador no admite respuestas habladas.");
      mensaje("Para probar voz usá Chrome en Android.");return;
    }
    if(!window.isSecureContext){
      mensaje("El micrófono necesita HTTPS. Abrí girayadivina.com en Chrome.");return;
    }
    vozG=true;vozSilenciosG=0;++vozGeneracionG;
    actualizarEntradaG();
    /* Evitar una segunda captura getUserMedia: Duelo funciona usando
       SpeechRecognition directamente, incluso al duplicar pantalla. */
    mostrarEstadoVozG("Voz activada · leyendo la pista…");
    leerPistaG();
  }
  /* El modo Hablar funciona tanto vertical como horizontal.
     Girar el teléfono no debe apagar una captura de audio activa. */
  function cambioOrientacionG(){
    if(!pruebaG||!raiz)return;
    actualizarEntradaG();
    ajustarPantalla();
  }
  // Al girar el celular, el teclado se abre solo cuando se toca el campo.
  const esRoscoHorizontal=()=>horizontalG()||matchMedia("(orientation: landscape) and (max-width:1024px) and (max-height:600px)").matches;
  // Vertical: the native keyboard is opened only by the player, never between letters.
  function roscoVertical(){
    return !document.body.classList.contains("tvhost")&&matchMedia("(max-width:600px)").matches&&
      (matchMedia("(orientation:portrait)").matches||!!shell?.classList.contains("rr-vertical-fit"));
  }
  function enfocar(){
    if(!raiz||document.hidden)return;
    if(roscoVertical()){
      if(fase!=="resolver")$("#rrEntrada").blur();
      ajustarPantalla();return;
    }
    /* En voz no abrir el teclado Android: la palabra entra por el micrófono. */
    if((pruebaG&&vozG)||esRoscoHorizontal())$("#rrEntrada").blur();
    /* Estudio: no abrir el teclado del celular solo; se abre al tocar el cuadro
       (si ya está abierto, se mantiene). Así el rosco arranca grande y no salta. */
    else if(raiz.classList.contains("rr-estudio")&&document.activeElement!==$("#rrEntrada")){}
    else $("#rrEntrada").focus({preventScroll:true});
    ajustarPantalla();
  }
  function detenerVoz(){
    cancelarPaseVozG();cancelarErrorVozG();
    clearTimeout(vozResultadoTimerG);vozResultadoTimerG=null;
    const r=reconocimiento;reconocimiento=null;escuchando=false;
    const boton=$("#rrVoz");
    if(boton){boton.classList.remove("rr-grabando");boton.setAttribute("aria-pressed","false");}
    if(r){r.onend=null;r.onerror=null;r.onresult=null;try{r.abort();}catch(e){}}
    if(raiz&&fase!=="fin"&&!(pruebaG&&vozG))iniciarMusicaJuego();
  }
  function responderPorVoz(){
    if(pruebaG){alternarVozG();return;}
    if(!raiz||fase!=="resolver")return;
    if(escuchando){detenerVoz();return;}
    const Recon=window.SpeechRecognition||window.webkitSpeechRecognition;
    if(!Recon){mensaje("Este navegador no admite respuestas por voz. Podés escribir la palabra.");return;}
    try{
      const r=new Recon();reconocimiento=r;escuchando=true;
      r.lang=vozIdioma();r.continuous=false;r.interimResults=false;r.maxAlternatives=3;
      const boton=$("#rrVoz");boton.classList.add("rr-grabando");boton.setAttribute("aria-pressed","true");
      // Evitar que la voz de la pista o la música entren por el micrófono.
      try{window.speechSynthesis?.cancel();}catch(e){}
      detenerMusicaJuego();
      $("#rrEntrada").blur();ajustarPantalla();
      mensaje("Escuchando… decí tu respuesta.");
      const limpiar=()=>{
        if(reconocimiento!==r)return;
        reconocimiento=null;escuchando=false;
        boton.classList.remove("rr-grabando");boton.setAttribute("aria-pressed","false");
        if(raiz&&fase!=="fin")iniciarMusicaJuego();
      };
      r.onresult=e=>{
        if(reconocimiento!==r||fase!=="resolver"||actual<0)return;
        const palabras=Array.from(e.results?.[0]||[]).map(a=>String(a.transcript||"").trim()).filter(Boolean);
        const reconocida=palabras[0]||"";
        if(!reconocida){mensaje("No entendí la respuesta. Tocá el micrófono y repetila.");return;}
        // No marcar una respuesta incorrecta si Android transcribió otra palabra.
        // La palabra queda lista: basta tocar «Enviar», sin abrir teclado.
        $("#rrEntrada").value=reconocida.slice(0,60);
        mensaje('Escuché «'+reconocida.slice(0,45)+'». Tocá Enviar para confirmarla.');
      };
      r.onerror=e=>{
        if(reconocimiento!==r)return;
        const nombre=String(e.error||"");
        if(nombre==="not-allowed"||nombre==="service-not-allowed")mensaje("Permití el micrófono en el navegador para responder hablando.");
        else if(nombre==="no-speech")mensaje("No escuché ninguna palabra. Probá otra vez.");
        else if(nombre==="language-not-supported")mensaje("El idioma del micrófono no está disponible en este dispositivo.");
        else if(nombre!=="aborted")mensaje("No se pudo usar el micrófono. Podés responder escribiendo.");
      };
      r.onend=limpiar;
      r.start();
    }catch(e){detenerVoz();mensaje("No se pudo iniciar el micrófono. Revisá los permisos del navegador.");}
  }
  /* Que el teclado nunca tape donde se escribe (Android e iPhone), sin cambiar cómo se ve el juego:
     la ventana del Rosco ocupa exactamente la parte de la pantalla que queda ARRIBA del teclado
     (visualViewport) y, si el campo queda abajo, se corre solo un poquito hasta que se vea. */
  function ajustarPantalla(){
    if(!raiz||!shell)return;
    if(pruebaG)actualizarEntradaG();
    const vv=window.visualViewport,alto=Math.round(vv?vv.height:innerHeight),arriba=vv?Math.max(0,Math.round(vv.offsetTop)):0;
    const enfocado=document.activeElement===$("#rrEntrada");
    if(!enfocado)altoLibre=Math.max(altoLibre,alto);
    const vertical=roscoVertical()&&!$("#rrJuego").hidden&&fase!=="fin"&&fase!=="inicio";
    const escribiendo=vertical&&(altoLibre-alto>75||innerHeight-alto>75);
    shell.classList.toggle("rr-vertical-fit",vertical);
    shell.classList.toggle("rr-vertical-writing",escribiendo);
    const teclado=!vertical&&enfocado&&esRoscoHorizontal()&&(altoLibre-alto>90||innerHeight-alto>90);
    shell.classList.toggle("rr-teclado-abierto",teclado);
    shell.style.height=alto+"px";shell.style.top=arriba+"px";shell.style.bottom="auto";
    shell.style.setProperty("--rr-viewport-alto",alto+"px");
    /* Alto SIN teclado (el mayor visto sin el cuadro enfocado): el rosco del estudio usa este, así no se achica al responder. */
    shell.style.setProperty("--rr-alto-libre",Math.max(altoLibre,alto)+"px");
    if(vertical||teclado){shell.scrollTop=0;return;}
    if(enfocado){
      const sb=shell.getBoundingClientRect(),fb=$("#rrForm").getBoundingClientRect();
      if(fb.bottom>sb.bottom-10)shell.scrollTop+=fb.bottom-(sb.bottom-10);
    }
  }
  function siguiente(){
    if(debeConsultarVozG()&&mostrarConsultaVozG(siguiente))return;
    cancelarPaseVozG();cancelarErrorVozG();
    if(!(pruebaG&&vozG))detenerVoz();
    const p=pendientes();if(!p.length){terminar();return;}
    const opciones=p.length>1?p.filter(i=>i!==actual):p;
    destino=opciones[Math.floor(Math.random()*opciones.length)];actual=-1;fase="giro";
    if(roscoVertical()){$("#rrEntrada").blur();ajustarPantalla();}
    $("#rrGrande").textContent="✦";$("#rrRegla").textContent=ingles()?"The wheel is spinning":"La rueda está girando";
    $("#rrDefinicion").textContent=ingles()?"The clock is paused. Get ready for your next answer.":"El reloj está en pausa. Prepará tu próxima respuesta.";mensaje("");
    const reducido=matchMedia("(prefers-reduced-motion: reduce)").matches;
    espera=reducido?0:ROSCO_CONFIG.giroMs;
    const ajuste=((-destino*360/items.length-angulo)%360+360)%360;
    angulo+=(reducido?0:ROSCO_CONFIG.vueltas*360)+ajuste;
    $("#rrDisco").style.setProperty("--rr-giro-ms",espera+"ms");
    $("#rrDisco").style.transform="rotate("+angulo+"deg)";
    raiz.querySelectorAll(".rr-letra span").forEach(el=>el.style.transform="rotate("+(-angulo)+"deg)");
    ultimoTac=0;hud();if(reducido)detenerGiro();
  }
  function detenerGiro(){
    actual=destino;fase="resolver";const d=items[actual];
    /* Giro no habla encima de la pista que comienza ahora. */
    window.GiroRoscoPiloto?.detenerReaccion?.();
    $("#rrGrande").textContent=d.letra;$("#rrRegla").textContent=(ingles()?(d.contiene?"Contains ":"Starts with "):(d.contiene?"Contiene la ":"Empieza con "))+d.letra;
    $("#rrDefinicion").textContent=!ingles()&&window.GyaRio&&typeof ROSCO_RIO!=="undefined"?GyaRio.marca(d.definicion,!ROSCO_RIO.has(d.palabra)):d.definicion;hud();enfocar();
    if(vozPendienteG){vozPendienteG=false;if(!vozG){alternarVozG();return;}}
    if(mostrarConsultaVozG())return;
    if(pruebaG&&vozG)leerPistaG();
    else hablarPista(pistaHablada(d));
  }
  function iniciar(){fijarIdioma(idiomaElegido());if(window.Fichas&&!Fichas.usar("rosco-rioplatense",iniciar))return;soUsadaRr=false;
    /* La presentación aparece antes de arrancar la partida. */
    const empezar=()=>{if(!raiz)return;duelo=false;config=configNivel(nivel);items=armarRonda();guardar();arrancarRonda();if(defOn)defStart();};
    /* La rueda arranca cuando ya se fue la presentación (antes empezaba a girar por detrás del fundido). */
    if(!ingles()&&pruebaG&&window.GiroRoscoPiloto?.presentarSolo?.(()=>{if(raiz){raiz.classList.add("rr-estudio");const sp=$("#rrPasar span");if(sp)sp.textContent="Pasar";}setTimeout(empezar,450);})){
      /* El cartel de Jugar queda oculto debajo de la presentación (si no, se veía al desvanecerse). */
      $("#rrPanel").hidden=true;return;}
    empezar();}
  function arrancarRonda(){
    estados=items.map(()=>"pendiente");respuestas=items.map(()=>"");
    actual=-1;destino=-1;angulo=0;tiempo=config.segundos*1000;ultimo=performance.now();avisoTiempoG=false;
    $("#rrPanel").hidden=true;$("#rrEntrada").value="";$("#rrJuego").hidden=false;requestAnimationFrame(ajustarPantalla);
    const disco=$("#rrDisco");disco.replaceChildren();disco.style.transition="none";disco.style.transform="rotate(0deg)";
    items.forEach((d,i)=>{
      const el=document.createElement("div"),span=document.createElement("span"),a=i*2*Math.PI/items.length;
      el.className="rr-letra";el.style.left=(50+42*Math.sin(a))+"%";el.style.top=(50-42*Math.cos(a))+"%";
      span.textContent=d.letra;el.appendChild(span);disco.appendChild(el);
    });
    void disco.offsetWidth;disco.style.transition="";enfocar();siguiente();
    if(duelo){
      Duelo.mostrarBadge();Duelo.actualizarBadge("0/"+items.length);
      Duelo.onProgresoRival(p=>Duelo.actualizarBadge(p.aciertos+"/"+p.total));
    }
  }
  function iniciarDuelo(){
    defOn=false;fijarIdioma(idiomaElegido());
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby(ingles()?"The Word Wheel":"El Rosco","rosco",{onListo:(soyHost)=>{
      duelo=true;raiz?.classList.remove("rr-estudio");
      if(soyHost){config=configNivel(nivel);items=armarRonda();guardar();Duelo.enviarRonda({items,config});arrancarRonda();}
      else Duelo.onRondaRecibida(datos=>{fijarIdioma(datos.config?.idioma==="en"||datos.items?.[0]?.idioma==="en"?"en":"es");config=datos.config;items=datos.items;arrancarRonda();});
    }});
  }
  function enviar(){
    if(!raiz||fase!=="resolver"||document.hidden)return;
    cancelarPaseVozG();cancelarErrorVozG();
    if(!(pruebaG&&vozG))detenerVoz();
    tic();if(fase!=="resolver")return;
    const crudo=$("#rrEntrada").value.trim().slice(0,30);
    const valor=normalizar($("#rrEntrada").value);if(!valor){mensaje("Escribí una palabra o tocá Pasar.");enfocar();return;}
    const d=items[actual],ok=vale(d,valor);
    /* Jugando con voz (01/11/2026, Gonzalo: "por ruido no podía jugarlo bien"): si el micrófono oye algo
       equivocado, el reloj se frena y se elige: Fue ruido (otra vez la misma pista), Lo dije bien (vale)
       o Seguir. La palabra correcta se muestra recién al seguir. */
    if(!ok&&vozG&&!duelo){revisarErrorVozG(d,crudo);return;}
    estados[actual]=ok?"acierto":"error";respuestas[actual]=crudo;fase="respuesta";espera=ROSCO_CONFIG.pausaMs;
    if(raiz.classList.contains("rr-estudio"))window.GiroRoscoPiloto?.reaccion?.(ok?"acierto":"error");
    $("#rrEntrada").value="";sonido(ok);mensaje(ok?"¡Bien! +100 puntos · "+d.palabra:"Era "+d.palabra,ok?"acierto":"error");
    if(typeof objSumar==="function")objSumar("roscoLetras",1);
    if(ok&&typeof logroDesbloquear==="function")logroDesbloquear("roscoPrimera");
    hud();enfocar();
    if(duelo)Duelo.enviarProgreso({aciertos:conteo("acierto"),total:items.length});
  }
  /* ¿Lo que oyó el micrófono se parece a la respuesta (puede haber entendido mal)? Mismo sonido al
     empezar y no más de la mitad de letras distintas, o una contiene a la otra. «zapallo» por DURAZNO: no. */
  function parecidoVoz(d,crudo){
    if(d.idioma==="en"||ingles())return false;
    const partes=String(crudo||"").split(/\s+/).map(normalizar).filter(x=>x.length>=2);partes.push(normalizar(crudo));
    return [d.palabra,...(d.alternativas||[])].some(r=>{const o=sonidoEspanol(normalizar(r));
      return partes.some(p=>{const s=sonidoEspanol(p);if(s.length<2||!o)return false;
        if((s.length>=3&&o.includes(s))||s.includes(o))return true;
        return (s[0]===o[0]&&distancia(s,o)<=Math.ceil(o.length/2))||(o.length>=4&&distancia(s,o)<=1);});});
  }
  function revisarErrorVozG(d,crudo){
    const i=actual;fase="revision";detenerVoz();$("#rrEntrada").value="";sonido(false);mensaje("Oí «"+crudo+"»","error");hud();
    const cerrar=()=>{$("#rrPanel").hidden=true;};
    const seguirConError=(texto)=>{cerrar();if(!raiz||fase!=="revision")return;
      estados[i]="error";respuestas[i]=crudo;fase="respuesta";espera=ROSCO_CONFIG.pausaMs;
      if(raiz.classList.contains("rr-estudio"))window.GiroRoscoPiloto?.reaccion?.("error");
      mensaje(texto||"Era "+d.palabra,"error");if(typeof objSumar==="function")objSumar("roscoLetras",1);hud();};
    panel(ingles()?"❌ Oops, not quite!":"❌ ¡Uy, no era!",ingles()?"The microphone heard “"+crudo+"”. The clock is paused. What happened?":"El micrófono escuchó «"+crudo+"». El reloj está en pausa. ¿Qué pasó?",[
      [ingles()?"🔊 It was noise: repeat the clue":"🔊 Fue ruido: volver a preguntar",()=>{cerrar();if(!raiz||fase!=="revision")return;
        estados[i]="pendiente";respuestas[i]="";destino=i;mensaje("🔁 Otra vez la "+d.letra);detenerGiro();}],
      /* «Lo dije bien» (11/11/2026, prueba Claude–ChatGPT: valía cualquier cosa, hasta «zapallo»):
         solo aparece si lo que oyó se parece a la respuesta, y antes de valer muestra la palabra
         correcta y pregunta si es lo que dijo. Ya no se puede volver a «Fue ruido» después de verla. */
      ...(parecidoVoz(d,crudo)?[["⚖️ Lo dije bien: que valga",()=>{cerrar();if(!raiz||fase!=="revision")return;
        panel("⚖️ ¿Es lo que dijiste?","La respuesta era «"+d.palabra+"». Si es lo que dijiste, vale. Si no, cuenta como error.",[
          ["✅ Sí, eso dije",()=>{cerrar();if(!raiz||fase!=="revision")return;
            estados[i]="acierto";respuestas[i]=crudo;fase="respuesta";espera=ROSCO_CONFIG.pausaMs;sonido(true);
            if(raiz.classList.contains("rr-estudio"))window.GiroRoscoPiloto?.reaccion?.("acierto");
            mensaje("✅ Apelada · +100 puntos · "+d.palabra,"acierto");if(typeof objSumar==="function")objSumar("roscoLetras",1);hud();}],
          ["❌ No, me equivoqué",()=>seguirConError()]]);}]]:[]),
      [ingles()?"Continue":"Seguir",()=>seguirConError()]]);
  }
  function pasar(){
    if(!raiz||fase!=="resolver"||document.hidden)return;
    cancelarPaseVozG();cancelarErrorVozG();
    if(!(pruebaG&&vozG))detenerVoz();
    tic();if(fase!=="resolver")return;
    if(raiz.classList.contains("rr-estudio"))window.GiroRoscoPiloto?.reaccion?.("pasar");
    $("#rrEntrada").value="";if(roscoVertical())$("#rrEntrada").blur();enfocar();siguiente();
  }
  function panel(titulo,detalle,acciones,dibujo){
    const capa=$("#rrPanel");capa.hidden=false;capa.replaceChildren();
    const tarjeta=document.createElement("div");tarjeta.className="rr-panel";
    if(dibujo){const im=document.createElement("img");im.className="rr-panel-dibujo";im.src=ARTE(dibujo);im.alt="";im.draggable=false;tarjeta.appendChild(im);}
    const h=document.createElement("h3"),p=document.createElement("p");h.textContent=titulo;p.textContent=detalle;tarjeta.append(h,p);
    acciones.forEach(([texto,accion,cls],i)=>{const b=document.createElement("button");b.type="button";b.textContent=texto;b.className=i===0?"rr-principal":(cls||"");b.onclick=()=>accion(b);tarjeta.appendChild(b);});
    capa.appendChild(tarjeta);
  }
  function mostrarMenu(){
    if(!raiz)return;
    fase="inicio";raiz.dataset.fase="inicio";raiz.classList.remove("rr-estudio");
    $("#rrJuego").hidden=true;
    const capa=$("#rrPanel");capa.classList.remove("rr-resultado-capa");
    capa.removeAttribute("role");capa.removeAttribute("aria-modal");capa.removeAttribute("aria-label");
    config=configNivel(nivel);
    const acciones=[["Jugar nivel "+nivel,iniciar]];
    if(nivel>1)acciones.push(["Practicar desde el nivel 1",()=>{nivel=1;iniciar();}]);
    acciones.push(["🌎 "+T3("Defendé tu país","Defend your country","Защити свою страну"),()=>{pdCss();defAbrir();},"rr-defensa"]);
    acciones.push(["⚔️ Jugá contra un amigo",iniciarDuelo]);
    if(ingles()){panel("The Word Wheel",config.letras+" letters and "+config.segundos+" seconds. Read each clue and type or say the answer. Pass to return later. Get at least "+Math.ceil(config.letras*ROSCO_CONFIG.proporcionAvance)+" correct and answer every letter to advance. Best: "+datos.mejor+" points.",acciones,"personaje");const credits=document.createElement("a");credits.href="rosco-english-LICENSE.txt";credits.target="_blank";credits.rel="noopener";credits.textContent="Dictionary: Open English WordNet (CC BY 4.0)";if(RUSO())credits.hidden=true;credits.style.cssText="font-size:11px;color:inherit;opacity:.85;display:block;margin-top:8px";$("#rrPanel .rr-panel")?.appendChild(credits);if(!credits.isConnected)$("#rrPanel").appendChild(credits);}else panel("El Rosco Rioplatense",config.letras+" letras y "+config.segundos+" segundos. Leé cada pista y escribí la palabra: tenés un intento por letra. Pasar la deja para después. El reloj se pausa al girar. Acertá al menos "+Math.ceil(config.letras*ROSCO_CONFIG.proporcionAvance)+" y respondé todas para avanzar. Jugás gratis, sin gastar vidas ni monedas. Mejor: "+datos.mejor+" puntos.",acciones,"personaje");
    $(".rr-principal")?.focus({preventScroll:true});ajustarPantalla();
  }
  /* Resumen final: por letra, la palabra correcta, lo que escribiste vos y
     (en duelo) lo que escribió el rival. ✓ acertó · ✕ erró · — no respondió. */
  const escH=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function marcaDe(d,txt){if(!txt)return["nada","—"];const ok=vale(d,normalizar(txt));return[ok?"ok":"mal",escH(txt.toLowerCase())+(ok?" ✓":" ✕")];}
  function tablaRespuestas(mias,rival,nombreRival){
    const yo=(typeof perfil!=="undefined"&&perfil&&perfil.nombre)||"Vos";
    return'<div class="rr-resumen">'+items.map((d,i)=>{
      const[c1,t1]=marcaDe(d,mias[i]);
      let fila='<div class="rr-res-fila"><b>'+d.letra+'</b><span class="rr-res-palabra">'+escH(d.palabra.toLowerCase())+'</span><span class="rr-res-'+c1+'"><small>'+escH(yo)+'</small>'+t1+'</span>';
      if(rival){const[c2,t2]=marcaDe(d,Array.isArray(rival)?rival[i]:"");fila+='<span class="rr-res-'+c2+'"><small>'+escH(nombreRival||"Rival")+'</small>'+t2+'</span>';}
      return fila+'</div>';
    }).join("")+'</div>';
  }
  function terminar(){
    if(fase==="fin")return;
    if(pruebaG)pararVozG();else detenerVoz();fase="fin";if(!duelo&&!pruebaG)window.GYAAds?.complete("rosco-rioplatense");actual=-1;$("#rrEntrada").blur();ajustarPantalla();
    const aciertos=conteo("acierto"),errores=conteo("error"),faltan=pendientes().length;
    const bonus=faltan===0&&aciertos>0?Math.max(0,Math.ceil(tiempo/1000))*ROSCO_CONFIG.bonoSegundo:0;
    const puntos=aciertos*ROSCO_CONFIG.puntosAcierto+bonus;
    if(duelo){
      datos.mejor=Math.max(datos.mejor,puntos);guardar();hud();
      const mias=[...respuestas];
      Duelo.enviarFinal({valor:aciertos,respuestas:mias});
      Duelo.mostrarResultado({valor:aciertos},{etiqueta:"aciertos sobre "+items.length,extra:fr=>tablaRespuestas(mias,fr&&Array.isArray(fr.respuestas)?fr.respuestas.map(x=>String(x||"").slice(0,30)):null,(Duelo.rivalActual()||{}).nombre),onVolver:()=>{duelo=false;abrir(raiz.parentElement);}});
      return;
    }
    const avanzar=faltan===0&&aciertos>=Math.ceil(items.length*ROSCO_CONFIG.proporcionAvance);
    datos.mejor=Math.max(datos.mejor,puntos);if(avanzar)datos.nivelMax=Math.max(datos.nivelMax,nivel+1);guardar();
    if(aciertos===items.length&&typeof logroDesbloquear==="function"){
      logroDesbloquear("roscoPerfecto");if(tiempo>30000)logroDesbloquear("roscoVeloz");
    }
    hud();
    const enDef=defOn&&!!defMatch;defOn=false;
    const continuar=()=>{nivel=avanzar?nivel+1:nivel;mostrarMenu();if(enDef){pdCss();defRanking();}};
    panel(faltan?"¡Se terminó el tiempo!":errores?"Rosco terminado":"¡Rosco perfecto!",
      aciertos+" aciertos · "+errores+" errores · "+faltan+" sin responder · "+puntos+" puntos"+(bonus?" ("+bonus+" por tiempo)":"")+" · Récord: "+datos.mejor+(avanzar?" · Nivel "+(nivel+1)+" desbloqueado":""),[["Continuar",continuar]]);
    const capa=$("#rrPanel");capa.classList.add("rr-resultado-capa");
    capa.setAttribute("role","dialog");capa.setAttribute("aria-modal","true");capa.setAttribute("aria-label","Resultados del Rosco");
    $(".rr-panel").classList.add("rr-resultado");
    const revision=document.createElement("div");revision.innerHTML=tablaRespuestas(respuestas,null);
    const leyenda=document.createElement("small");leyenda.className="rr-resultado-leyenda";
    leyenda.textContent="Letra · Respuesta correcta · Tu respuesta";revision.prepend(leyenda);
    $(".rr-panel").insertBefore(revision,$(".rr-panel button"));
    if(enDef){pdCss();const fin=document.createElement("p");fin.className="rrd-fin";$(".rr-panel").insertBefore(fin,revision);defFinish(aciertos,items.length,faltan,fin);}$(".rr-principal").focus({preventScroll:true});
    if(window.CompartirResultado){const bc=CompartirResultado.boton(()=>null);bc.onclick=ev=>{ev.stopPropagation();compartir(bc,puntos,aciertos,errores,faltan);};const pb=$(".rr-panel button");pb.after(bc);window.GyaReferral?.attach(bc,"rosco-rioplatense");}
    if(!ingles()&&pruebaG&&typeof window.GiroRoscoPiloto?.mostrarFinal==="function"){
      window.GiroRoscoPiloto.mostrarFinal({aciertos,errores,total:items.length,puntos,estudio:raiz.classList.contains("rr-estudio")});
    }
  }
  function compartir(b,puntos,aciertos,errores,faltan){
    if(!window.CompartirResultado)return;
    CompartirResultado.abrir({juego:"El Rosco",logo:ARTE("logo"),archivo:"el-rosco",
      titulo:faltan?"¡VUELTA AL ROSCO!":errores?"¡ROSCO COMPLETO!":"¡ROSCO PERFECTO!",sub:"Nivel "+nivel+" · "+items.length+" letras",
      cifras:[["✅",aciertos,"aciertos"],["❌",errores,"errores"],["⏳",faltan,"sin responder"]],
      captura:{el:raiz.querySelector(".rr-rueda")},anchoTablero:540,ladoTitulo:"Las palabras",
      lado:items.map((d,i)=>({texto:d.letra+" · "+String(d.palabra||"").toUpperCase(),estado:estados[i]==="acierto"?"ok":estados[i]==="error"?"mal":""})),
      circulo:items.map((d,i)=>({t:d.letra,estado:estados[i]==="acierto"?"ok":estados[i]==="error"?"mal":""})),centro:[puntos,"PUNTOS"],
      reto:"¿Te animás a completar la vuelta?",texto:"🎡 El Rosco · nivel "+nivel+" · "+puntos+" puntos · ✓ "+aciertos+" ✕ "+errores+"."});
  }
  function tic(){
    const ahora=performance.now(),dt=Math.max(0,ahora-ultimo);ultimo=ahora;
    if(!raiz||document.hidden||fase==="inicio"||fase==="fin")return;
    if((fase==="resolver"||fase==="respuesta")&&!vozLeyendoG){
      tiempo=Math.max(0,tiempo-dt);if(tiempo===0){
        if(!duelo&&!pruebaG&&!soUsadaRr&&window.SegundaOportunidad&&pendientes().length){
          soUsadaRr=true;const prev=fase;fase="pausa-so";try{$("#rrEntrada").blur();}catch(e){}
          SegundaOportunidad.ofrecer(gyaT("Se terminó el tiempo. ¿Querés <b>30 segundos más</b> para completar el rosco?","Time's up. Want <b>30 more seconds</b> to finish?"),
            ()=>{if(fase==="fin")return;tiempo=30000;ultimo=performance.now();if(fase==="pausa-so")fase=prev;hud();ajustarPantalla();},
            ()=>{if(fase==="pausa-so")fase=prev;terminar();});
          return;
        }
        terminar();return;}
    }
    if(fase==="giro"){
      espera-=dt;ultimoTac+=dt;
      if(ultimoTac>110+(1-Math.max(0,espera)/ROSCO_CONFIG.giroMs)*230){if(typeof tac==="function")tac();ultimoTac=0;}
      if(espera<=0)detenerGiro();
    }else if(fase==="respuesta"){espera-=dt;if(espera<=0)siguiente();}
    /* Estudio: a los 10 segundos finales Giro avisa una vez, sin pisar la lectura de la pista. */
    if(!avisoTiempoG&&tiempo<=10000&&(fase==="respuesta"||fase==="giro")&&raiz.classList.contains("rr-estudio")){avisoTiempoG=true;window.GiroRoscoPiloto?.reaccion?.("tiempo");}
    hud();
  }
  function visibilidad(){
    if(document.hidden){
      cancelarPaseVozG();
      detenerMusicaJuego();
      if(pruebaG&&vozG){
        clearTimeout(vozTimerG);vozTimerG=null;
        if(vozPistaG){try{speechSynthesis.cancel();}catch(e){}vozPistaG=null;vozLeyendoG=false;}
        detenerVoz();
        mostrarEstadoVozG("Micrófono en pausa · se reanuda al volver.");
      }else if(pruebaG)detenerVoz();
    }else if(pruebaG&&vozG&&fase==="resolver"){
      clearTimeout(vozTimerG);vozTimerG=setTimeout(arrancarEscuchaG,450);
      mostrarEstadoVozG("Reconectando micrófono…");
    }else iniciarMusicaJuego();
    ultimo=performance.now();
  }
  /* El módulo del estudio se carga para todos los jugadores.
     Sin depender de él para iniciar ni terminar una partida normal. */
  /* Cortina negra del show: tapa el cartel de "Jugar" desde el primer
     instante hasta que arranca la apertura del show, así lo último que se ve es
     ese cartel y no aparece antes mientras carga lo de Giro. */
  let cortinaTimerG=null;
  function cortinaG(poner){
    let c=document.getElementById("rrCortinaG");clearTimeout(cortinaTimerG);
    if(!poner){c?.remove();return;}
    if(!c){c=document.createElement("div");c.id="rrCortinaG";c.setAttribute("aria-hidden","true");
      c.style.cssText="position:fixed;inset:0;z-index:2147482999;background:radial-gradient(circle at 50% 40%,#3A1D63,#160B24 70%)";document.body.appendChild(c);}
    cortinaTimerG=setTimeout(()=>cortinaG(false),7000);
  }
  function cargarEscenaGiroG(referencia){
    if(!pruebaG||window.GIRO_ROSCO_PILOTO===false)return;
    cortinaG(true);
    const activar=()=>{
      if(raiz===referencia&&raiz.isConnected&&fase==="inicio"&&typeof window.GiroRoscoPiloto?.mostrarInicio==="function"){
        window.GiroRoscoPiloto.mostrarInicio();
      }
      cortinaG(false);
    };
    if(window.GiroRoscoPiloto){activar();return;}
    if(!document.querySelector('link[data-giro-rosco]')){
      const estilo=document.createElement("link");estilo.rel="stylesheet";estilo.href="giro-rosco-piloto.css?v=23";
      estilo.dataset.giroRosco="1";document.head.appendChild(estilo);
    }
    let script=document.querySelector('script[data-giro-rosco]');
    if(!script){
      script=document.createElement("script");script.src="giro-rosco-piloto.js?v=46";script.async=true;
      script.dataset.giroRosco="1";script.addEventListener("load",activar,{once:true});script.addEventListener("error",()=>cortinaG(false),{once:true});
      document.head.appendChild(script);
    }else script.addEventListener("load",activar,{once:true});
  }
  /* Pantalla siempre encendida mientras el Rosco está abierto (se juega por voz y sin tocar). */
  let wakeR=null;
  async function pedirWakeR(){try{if(raiz&&"wakeLock" in navigator&&!wakeR&&document.visibilityState==="visible"){wakeR=await navigator.wakeLock.request("screen");wakeR.addEventListener("release",()=>{wakeR=null;});}}catch(e){wakeR=null;}}
  function soltarWakeR(){try{if(wakeR)wakeR.release();}catch(e){}wakeR=null;}
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")pedirWakeR();});
  ["pointerdown","keydown"].forEach(ev=>document.addEventListener(ev,()=>{if(raiz&&!wakeR)pedirWakeR();},{passive:true}));
  function abrir(contenedor){
    salir();idiomaRonda=idiomaElegido();datos=cargar();nivel=datos.nivelMax;config=configNivel(nivel);fase="inicio";usadasSesion=new Set();
    raiz=document.createElement("div");raiz.className="rr-game";raiz.dataset.fase="inicio";altoLibre=0;
    pruebaG=true;
    vozG=false;vozConsultadaG=false;cerrarConsultaVozG();
    if(pruebaG)raiz.classList.add("rr-gonzalo");
    raiz.innerHTML='<button type="button" class="ext-volver" id="rrVolver">⟵ Extensiones</button><div class="rr-titulo rr-titulo-arte"><h2 class="rr-logo-h"><img class="rr-logo" src="'+ARTE("logo")+'" alt="El Rosco" draggable="false"></h2><p>Una vuelta, muchas palabras nuestras.</p></div><div id="rrJuego" hidden><div class="sf-hud"><div><small>Nivel</small><b id="rrNivel"></b></div><div><small>'+ico("aciertos")+'Aciertos</small><b id="rrAciertos"></b></div><div><small>'+ico("errores")+'Errores</small><b id="rrErrores"></b></div><div><small>'+ico("reloj")+'Tiempo</small><b id="rrTiempo"></b></div></div><div class="sf-bar"><i id="rrBarra"></i></div><div class="rr-rueda"><div id="rrDisco"></div><b id="rrGrande"></b></div><div class="rr-pista" role="status" aria-live="polite"><div class="voz-fila"><span class="rr-pista-ico">'+ico("pista")+'</span><small id="rrRegla"></small><button type="button" class="voz-btn rr-escuchar" id="rrEscuchar" aria-label="Escuchar la pista">'+ico("escuchar")+'</button></div><p id="rrDefinicion"></p></div><p id="rrMensaje" class="rr-mensaje" role="status"></p><form id="rrForm" autocomplete="off"><label class="rr-sr" for="rrEntrada">Tu respuesta</label><div class="rr-fila"><input id="rrEntrada" placeholder="Tu palabra" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" enterkeyhint="send" maxlength="60"><button id="rrEnviar" type="submit">Enviar</button><button id="rrPasar" type="button">'+ico("pasapalabra")+'<span>Pasar</span></button><button id="rrVoz" type="button" class="rr-microfono" aria-label="Responder hablando" aria-pressed="false" title="Responder por voz">🎙<span>Hablar</span></button></div></form></div><div id="rrPanel" class="rr-panel-capa"></div>';
    // Keep the new layout and its behavior in one file, including cached clients.
    const estiloVertical=document.createElement("style");
    estiloVertical.textContent=`
      .ext-shell.rr-abierta.rr-vertical-fit{overflow:hidden!important;overscroll-behavior:none;box-sizing:border-box;padding-top:max(5px,var(--safe-top,0px));padding-bottom:max(5px,var(--safe-bottom,0px))}
      .rr-vertical-fit>.ext-wrap{height:100%;min-height:0;display:flex;flex-direction:column;gap:4px}
      .rr-vertical-fit .ext-header{flex:0 0 auto;min-height:40px;margin-bottom:0}
      .rr-vertical-fit #extContenido{flex:1 1 0;min-height:0;display:flex;flex-direction:column}
      .rr-vertical-fit #extContenido>.rr-game{flex:1 1 0;display:flex;flex-direction:column;width:100%;min-height:0;margin:0 auto;gap:3px}
      .rr-vertical-fit .rr-game>.rr-titulo{display:none!important}
      .rr-vertical-fit .rr-game>#rrVolver{flex:0 0 auto;margin:0 auto;padding:4px 12px;min-height:27px}
      .rr-vertical-fit .rr-game #rrJuego:not([hidden]){flex:1 1 0;min-height:0;display:grid!important;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr) auto auto auto;gap:4px;align-items:stretch}
      .rr-vertical-fit .rr-game #rrJuego>.sf-hud{margin:0;gap:4px}
      .rr-vertical-fit .rr-game #rrJuego>.sf-hud>div{padding:4px 2px}
      .rr-vertical-fit .rr-game #rrJuego>.sf-bar{margin:0;height:6px}
      body .ext-shell.rr-vertical-fit .rr-game #rrJuego>.rr-rueda{width:auto!important;height:100%;min-width:0!important;min-height:0;max-height:min(76vw,320px);aspect-ratio:1;align-self:center;justify-self:center;margin:0;box-sizing:border-box;border:0}
      .rr-vertical-fit .rr-game #rrJuego>.rr-pista{min-height:0;margin:0;padding:7px 10px}
      .rr-vertical-fit .rr-game .rr-pista p{font-size:clamp(13px,3.7vw,16px);line-height:1.25;overflow-wrap:anywhere}
      .rr-vertical-fit .rr-game #rrJuego>.rr-mensaje{min-height:16px;margin:0;font-size:12px;line-height:1.2}
      .rr-vertical-fit .rr-game #rrForm{margin:0;min-width:0}
      .rr-vertical-fit .rr-game #rrForm .rr-fila{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
      .rr-vertical-fit .rr-game #rrForm #rrEntrada{grid-column:1/-1;width:100%;height:42px;min-height:42px;margin:0;padding:6px 10px;font-size:16px;box-sizing:border-box}
      .rr-vertical-fit .rr-game #rrForm :is(#rrEnviar,#rrPasar,#rrVoz){display:flex;align-items:center;justify-content:center;flex-direction:row;width:100%;min-width:0;min-height:40px;height:40px;margin:0;padding:4px;box-sizing:border-box;gap:3px}
      .rr-vertical-fit .rr-game #rrJuego>.rr-estado-voz-g{margin:0;font-size:11px;line-height:1.2;min-height:0}
      /* Compact keyboard view: preserve the whole wheel, let its grid row absorb the keyboard height. */
      .rr-vertical-fit.rr-vertical-writing .ext-header,.rr-vertical-fit.rr-vertical-writing #rrVolver,.rr-vertical-fit.rr-vertical-writing #rrJuego>.rr-mensaje,.rr-vertical-fit.rr-vertical-writing #rrJuego>.rr-estado-voz-g{display:none!important}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrJuego:not([hidden]){display:grid!important;grid-template-rows:auto auto minmax(0,1fr) auto auto;gap:3px}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrJuego>.sf-hud>div{padding:2px}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrJuego>.sf-hud small{font-size:10px}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrJuego>.sf-hud b{font-size:14px}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrJuego>.rr-rueda{max-height:min(72vw,235px);container-type:inline-size}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrJuego>.rr-rueda .rr-letra{font-size:clamp(6px,6cqi,13px)}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrJuego>.rr-rueda #rrGrande{font-size:clamp(20px,24cqi,55px)}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrJuego>.rr-pista{min-height:0;padding:4px 8px}
      .rr-vertical-fit.rr-vertical-writing .rr-game .rr-pista .voz-fila{min-height:0}
      .rr-vertical-fit.rr-vertical-writing .rr-game .rr-pista p{font-size:clamp(12px,3.5vw,15px);line-height:1.2;margin:2px 0 0}
      .rr-vertical-fit.rr-vertical-writing .rr-game .rr-pista .rr-escuchar .rr-ico{width:22px;height:22px}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrForm #rrEntrada{height:36px;min-height:36px}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrForm :is(#rrEnviar,#rrPasar,#rrVoz){height:36px;min-height:36px}
      .rr-vertical-fit.rr-vertical-writing .rr-game #rrForm .rr-fila{gap:3px}
      .rr-vertical-fit .rr-game #rrJuego>.rr-rueda:before{top:-10px;font-size:16px}
    `;
    raiz.appendChild(estiloVertical);
    contenedor.appendChild(raiz);shell=raiz.closest(".ext-shell");shell?.classList.add("rr-abierta");
    if(pruebaG){
      const teclado=document.createElement("div");teclado.id="rrTecladoG";teclado.className="rr-teclado-g";teclado.setAttribute("aria-label","Teclado propio del Rosco");
      $("#rrJuego").appendChild(teclado);tecladoG();
      const estado=document.createElement("p");estado.id="rrEstadoVozG";estado.className="rr-estado-voz-g";$("#rrJuego").appendChild(estado);
      actualizarEntradaG();
    }
    $("#rrVolver").onclick=()=>Extensiones.abrirLobby();
    $("#rrForm").onsubmit=e=>{e.preventDefault();enviar();};$("#rrPasar").onclick=pasar;$("#rrVoz").onclick=responderPorVoz;
    $("#rrEscuchar").onclick=()=>{
      if(actual<0)return;
      if(pruebaG&&vozG)leerPistaG();
      else hablarPista(pistaHablada(items[actual]));
    };
    for(const b of raiz.querySelectorAll("#rrForm button"))b.onpointerdown=e=>e.preventDefault();
    $("#rrEntrada").onbeforeinput=e=>{if(fase!=="resolver")e.preventDefault();};
    $("#rrEntrada").addEventListener("focus",()=>{ajustarPantalla();setTimeout(ajustarPantalla,350);});$("#rrEntrada").addEventListener("blur",()=>{ajustarPantalla();setTimeout(ajustarPantalla,350);});
    window.visualViewport?.addEventListener("resize",ajustarPantalla);window.visualViewport?.addEventListener("scroll",ajustarPantalla);window.addEventListener("resize",ajustarPantalla);
    if(pruebaG)window.addEventListener("orientationchange",cambioOrientacionG);
    document.addEventListener("visibilitychange",visibilidad);ultimo=performance.now();intervalo=setInterval(tic,ROSCO_CONFIG.ticMs);iniciarMusicaJuego();
    mostrarMenu();
    if(!ingles())cargarEscenaGiroG(raiz);
    pedirWakeR();
  }
  /* ===== 🌎 Defendé tu país (21/12/2026, Gonzalo): misma idea que en Pool, Tutti y Palabra Secreta.
     Ranking mundial del Rosco: suma +1 por cada ROSCO COMPLETO (todas las letras respondidas y 80 % o más bien)
     jugado desde «Defendé tu país», y lleva la racha de roscos completos seguidos. Números chicos (Gonzalo ~28).
     Servidor: public.gya_rosco_pais (top/join/start/finish): dueño del perfil, mínimo 30 s, 40 por día. */
  const T3=(es,en,ru)=>{const l=typeof pilotoIdioma==="function"?pilotoIdioma():window.GYA_IDIOMA==="en"?"en":"es";return l==="ru"?ru:l==="en"?en:(window.gyaPtS?gyaPtS(es):es);};
  const PD_LS="gya_rosco_pais",PD_DIA0=20808;
  const PD_AV_M=["avatar-01","avatar-03","avatar-05","avatar-07","avatar-09","avatar-11","avatar-13","avatar-15","avatar-18","avatar-21","avatar-33"],PD_AV_F=["avatar-02","avatar-04","avatar-06","avatar-08","avatar-10","avatar-12","avatar-14","avatar-16","avatar-17","avatar-19","avatar-20"];
  /* [nombre, país, género, roscos al arrancar, roscos que suma por semana] → crecen despacio y nunca bajan. */
  const PD_BOTS=[["Flor_Rivera","UY","f",25,2],["Tincho.Tandil","AR","m",22,2],["Caro_Arequipa","PE","f",20,2],["Andrés.Medellín","CO","m",19,2],["Bruno_Minas","UY","m",17,2],
    ["Ani.Rosario","AR","f",15,1],["Josué_Cuenca","EC","m",13,1],["Javi.Viña","CL","m",11,1],["Regina_Puebla","MX","f",10,1],["Gabi.Valencia","VE","f",8,1],
    ["Lola_Sevilla","ES","f",7,1],["Rafa.Recife","BR","m",5,1],["Nati_Luque","PY","f",4,1],["Mauri.Tarija","BO","m",3,1],["Kari_Heredia","CR","f",2,1]];
  let defOn=false,defMatch=null,defCapa=null;
  const pdEsc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pdNorm=x=>String(x||"").trim().replace(/\s+/g," ").toLowerCase();
  function pdDatos(){try{const d=JSON.parse(localStorage.getItem(PD_LS)||"null");if(d&&typeof d==="object")return d;}catch(_){}return {si:false,pts:0,racha:0,mejor:0};}
  function pdGuardar(d){try{localStorage.setItem(PD_LS,JSON.stringify(d));}catch(_){}}
  function pdApodo(){try{return String((typeof perfil!=="undefined"&&perfil&&perfil.nombre)||localStorage.getItem("gya_nombre")||"").trim().slice(0,40);}catch(_){return ""}}
  function pdAvatar(){try{return (typeof perfil!=="undefined"&&perfil&&perfil.avatar)||null;}catch(_){return null}}
  function pdPais(){try{return typeof paisOrigenActual==="function"?paisOrigenActual():"UY";}catch(_){return "UY"}}
  function pdBand(c){try{return /^[A-Z]{2}$/.test(String(c||""))&&typeof pilotoBandera==="function"?pilotoBandera(c):"🏳️";}catch(_){return "🏳️"}}
  const pdFmt=n=>Math.round(n).toLocaleString(T3("es-UY","en-US","ru-RU"));
  async function pdRpc(op,p){const supa=typeof obtenerSupa==="function"&&obtenerSupa();if(!supa)throw new Error("sin conexión");
    const r=await supa.rpc("gya_rosco_pais",{p_op:op,p:Object.assign({token:typeof claveDispositivoSegura==="function"?claveDispositivoSegura():null,alias:pdApodo()},p||{})});
    if(r.error)throw r.error;return r.data;}
  /* Virtuales: suben de a poco (nunca bajan); su racha cambia cada día. */
  function pdBots(){const d=Math.max(0,Math.floor(Date.now()/86400000)-PD_DIA0);
    return PD_BOTS.map(([nombre,pais,g,base,sem],i)=>{const L=g==="m"?PD_AV_M:PD_AV_F;
      const F=window.gyaTemporada?gyaTemporada.frac():null;
      return {nombre,pais,avatar:L[(i*3+5)%L.length],pts:F==null?base+Math.floor((d+i)*sem/7):Math.round((base+Math.floor((6+i)*sem/7))*F),racha:((d*7+i*5)>>>0)%6};});}
  async function pdSubir(d){const r=await pdRpc("join",{pais:pdPais(),avatar:pdAvatar(),oculto:!d.si});
    if(r&&r.ok){const k=pdDatos();k.pts=r.pts;k.racha=r.racha;k.mejor=r.mejor;pdGuardar(k);}return r;}
  /* 25/12/2026 (Gonzalo): temporada mensual — el ranking muestra los puntos del mes (gya_temporada); los virtuales arrancan de cero cada mes y Gonzalo ya no queda fijo. */
  async function pdLista(){let rem=[];try{const r=window.gyaTemporada?await gyaTemporada.top("rosco"):await pdRpc("top",{});if(Array.isArray(r))rem=r;}catch(_){}
    const d=pdDatos(),ap=pdApodo(),apn=pdNorm(ap);
    const todos=pdBots().filter(b=>pdNorm(b.nombre)!==apn).concat(rem.filter(x=>pdNorm(x.apodo)!==apn).map(x=>({nombre:String(x.apodo),pais:x.pais,avatar:x.avatar,pts:Number(x.pts)||0,racha:Number(x.racha)||0,real:true})));
    const yoR=rem.find(x=>pdNorm(x.apodo)===apn);
    if(d.si&&ap)todos.push({nombre:ap,pais:pdPais(),avatar:pdAvatar(),pts:yoR?Number(yoR.pts)||0:d.pts||0,racha:yoR?Number(yoR.racha)||0:d.racha||0,yo:true});
    /* 25/12/2026 (Gonzalo: «no me sumes más puntos por ahora así me pueden pasar y poneme como rival», y «todo lo que diga Defendé que haga lo mismo»): Gonzalo fijo en 29 (lo que mostraba ese día), lo ven todos y se lo puede invitar. */
    let gz=todos.find(x=>pdNorm(x.nombre)==="gonzalo");if(!gz){gz={nombre:"Gonzalo",pais:"UY",avatar:"avatar-22"};todos.push(gz);}
    if(!window.gyaTemporada)gz.pts=29;else gz.pts=gz.pts||0;gz.racha=Math.max(gz.racha||0,7);if(!gz.yo)gz.real=true;
    return todos.sort((a,b)=>b.pts-a.pts||(a.yo?-1:b.yo?1:0));}
  function pdToast(t){let d=document.getElementById("rrdToast");if(!d){d=document.createElement("div");d.id="rrdToast";document.body.appendChild(d);}d.textContent=t;clearTimeout(pdToast.t);pdToast.t=setTimeout(()=>d.remove(),3500);}
  function pdError(e){const m=String(e&&e.message||"");return /otro jugador|reservado/i.test(m)?T3("Ese nombre ya es de otro jugador. Cambiá tu nombre en el perfil para entrar al ranking.","That name belongs to another player. Change your profile name to join the ranking.","Это имя уже занято. Смени имя в профиле."):T3("No se pudo conectar con el ranking. Probá de nuevo.","Couldn't connect to the ranking. Try again.","Не удалось подключиться к рейтингу. Попробуй ещё раз.");}
  function pdCss(){if(document.getElementById("rrd-css"))return;const s=document.createElement("style");s.id="rrd-css";
    s.textContent=`.rr-panel button.rr-defensa{background:linear-gradient(135deg,#1E7BD8,#12A150)!important;color:#fff!important}
.rrd-capa{position:fixed;inset:0;z-index:9990;background:#0d0820e6;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box}
.rrd-caja{max-width:420px;width:100%;max-height:100%;overflow-y:auto;background:#2a1d44;border:2px solid #FFD23F;border-radius:18px;padding:16px;text-align:center;color:#fff;font-family:Outfit,system-ui,sans-serif;box-sizing:border-box}
.rrd-caja h3{margin:0 0 4px;font-size:1.45rem;color:#FFD23F}.rrd-caja p{margin:6px 0;font-size:14px;opacity:.92}
.rrd-btn{display:block;width:100%;margin:8px 0 0;padding:12px;border:0;border-radius:14px;font:900 16px Outfit,system-ui,sans-serif;background:#4a3a6a;color:#fff;cursor:pointer}
.rrd-btn.def{background:linear-gradient(135deg,#1E7BD8,#12A150)}.rrd-btn.wpp{background:#25d366;color:#05300f}.rrd-btn.ok{background:#FFD23F;color:#2a1700}
.rrd-lista{list-style:none;margin:8px 0;padding:0;display:flex;flex-direction:column;gap:5px;max-height:42vh;overflow-y:auto;text-align:left}
.rrd-lista li{display:flex;align-items:center;gap:8px;background:#ffffff12;border:1px solid #ffffff22;border-radius:12px;padding:5px 9px;min-width:0}
.rrd-lista li.yo{background:#FFD23F33;border-color:#FFD23F}.rrd-lista .ps{width:26px;text-align:center;font-weight:900;flex:none}.rrd-lista .pb{font-size:1.25rem;flex:none}
.rrd-lista img,.rrd-lista .pa{width:28px;height:28px;border-radius:50%;object-fit:cover;flex:none;display:inline-flex;align-items:center;justify-content:center;background:#ffffff1a}
.rrd-lista b{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rrd-lista em{font-style:normal;font-weight:900;color:#FFD23F;flex:none}.rrd-lista i{font-style:normal;font-size:.8rem;opacity:.9;flex:none}
.rrd-arenga{margin:8px 0 0!important;font-weight:700;color:#ffd23f;line-height:1.35}.rrd-chico{background:none;border:0;color:#ffffffaa;text-decoration:underline;font:600 13px Outfit,system-ui,sans-serif;margin-top:8px;cursor:pointer}
.rrd-yo{display:flex;align-items:center;justify-content:center;gap:10px;font-size:1.1rem;font-weight:900;margin:8px 0}.rrd-yo span{font-size:2rem}
#rrdToast{position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:9999;background:#2a1d44;border:2px solid #FFD23F;border-radius:14px;padding:10px 14px;color:#fff;font-weight:700;text-align:center;width:min(320px,calc(100% - 32px));font-family:Outfit,system-ui,sans-serif}
.rrd-fin{margin:8px 0 0;padding:8px 10px;border-radius:12px;background:#12A15033;border:1px solid #12A150;font-weight:800;text-align:center}.rrd-fin:empty{display:none}`;
    document.head.appendChild(s);}
  function pdCerrar(){if(defCapa){defCapa.remove();defCapa=null;}}
  function pdCapa(html){pdCss();pdCerrar();defCapa=document.createElement("div");defCapa.className="rrd-capa";defCapa.innerHTML=`<div class="rrd-caja">${html}</div>`;document.body.appendChild(defCapa);return defCapa;}
  const pq=id=>defCapa&&defCapa.querySelector("#"+id);
  function pdComoCambiar(){pdToast(T3("Tu bandera se cambia en el inicio: tocá la bandera de arriba, al lado de la campanita.","Change your flag on the home screen: tap the flag at the top, next to the bell.","Флаг меняется на главном экране: нажми на флаг вверху, рядом с колокольчиком."));}
  /* Primera vez (o invitación de un amigo): aceptar aparecer con bandera y nombre. */
  function defAbrir(desafio){
    if(!desafio||typeof desafio!=="object")desafio=null;
    const d=pdDatos();
    if(!pdApodo()){pdToast(T3("Creá tu jugador para defender tu país.","Create your player to defend your country.","Создай игрока, чтобы защищать свою страну."));return;}
    if(d.si){defRanking();return;}
    pdCapa(`<h3>${desafio&&desafio.de?"⚔️ "+pdEsc(desafio.de)+" "+T3("te invitó","invited you","приглашает тебя"):"🌎 "+T3("Defendé tu país","Defend your country","Защити свою страну")}</h3>
    ${desafio?`<p><b>🌎 ${T3("Defendé tu país","Defend your country","Защити свою страну")} · El Rosco</b></p>`:""}
    <p>${T3("Cada <b>rosco completo</b> suma <b>+1</b> en el <b>Ranking mundial del Rosco</b>: respondé todas las letras y acertá al menos el 80 %. ¡Y cuidá tu 🔥 racha!","Every <b>complete wheel</b> adds <b>+1</b> in the <b>Word Wheel World Ranking</b>: answer every letter and get at least 80% right. Keep your 🔥 streak!","Каждый <b>пройденный круг</b> даёт <b>+1</b> в <b>мировом рейтинге</b>: ответь на все буквы и угадай не меньше 80 %. Береги 🔥 серию!")}</p>
    <p>${T3("¿Querés aparecer con tu bandera y tu nombre?","Do you want to appear with your flag and name?","Хочешь появиться со своим флагом и именем?")}</p>
    <div class="rrd-yo"><span>${pdBand(pdPais())}</span><b>${pdEsc(pdApodo())}</b></div>
    <button type="button" class="rrd-chico" id="rrdBand">${T3("Cambiar bandera","Change flag","Сменить флаг")}</button>
    <button type="button" class="rrd-btn ok" id="rrdSi">✅ ${T3("Sí, quiero estar","Yes, count me in","Да, хочу участвовать")}</button><button type="button" class="rrd-btn" id="rrdNo">${T3("Ahora no","Not now","Не сейчас")}</button>`);
    pq("rrdBand").onclick=pdComoCambiar;
    pq("rrdNo").onclick=pdCerrar;
    pq("rrdSi").onclick=()=>{const b=pq("rrdSi");b.disabled=true;const n=pdDatos();n.si=true;
      pdSubir(n).then(r=>{if(r&&r.ok){const k=pdDatos();k.si=true;pdGuardar(k);defRanking();}else throw 0;})
        .catch(e=>{pdToast(pdError(e));b.disabled=false;});};
  }
  function textoInvitarRosco(){let base="https://girayadivina.com/";try{base=location.origin+location.pathname;}catch(_){}
    return T3(`🎡 ¡${pdApodo()||"Tu amigo"} te invita a defender tu país en El Rosco! Cada rosco completo suma para tu bandera en el Ranking mundial de Girá y Adiviná. Entrá acá: `,`🎡 ${pdApodo()||"Your friend"} invites you to defend your country in The Word Wheel! Every complete wheel counts for your flag in the Girá y Adiviná World Ranking. Join here: `,`🎡 ${pdApodo()||"Твой друг"} приглашает тебя защитить свою страну в «Круге»! Каждый пройденный круг идёт в зачёт твоему флагу в мировом рейтинге Girá y Adiviná: `)+base+"?ext=rosco-rioplatense&def=1&de="+encodeURIComponent(pdApodo());}
  async function defRanking(){
    defOn=false;
    pdCapa(`<h3>🌎 ${T3("Defendé tu país","Defend your country","Защити свою страну")}</h3><p>🏆 ${T3("Ranking mundial del Rosco","Word Wheel World Ranking","Мировой рейтинг «Круга»")} · <b>+1</b> ${T3("por rosco completo","per complete wheel","за пройденный круг")}</p><div id="rrdTemp"></div>
    <ol class="rrd-lista" id="rrdLista"><li>⏳</li></ol>
    <button type="button" class="rrd-btn def" id="rrdJugar">⚔️ ${T3("Jugar y sumar roscos","Play and add wheels","Играть и набирать круги")}</button>
    <button type="button" class="rrd-btn wpp" id="rrdComp">📲 ${T3("Compartir con un amigo","Share with a friend","Поделиться с другом")}</button>
    <p class="rrd-arenga">📣 ${T3("¡Compartilo con tus amigos y completá más roscos para sumar más puntos! Defiendan su país 🌎","Share it with your friends and complete more wheels to score more! Defend your country 🌎","Поделись с друзьями и проходи больше кругов! Защитите свою страну 🌎")}</p>
    <button type="button" class="rrd-btn" id="rrdBand2">${pdBand(pdPais())} ${T3("Cambiar bandera","Change flag","Сменить флаг")}</button>
    <button type="button" class="rrd-chico" id="rrdSalir">${T3("No quiero aparecer en el ranking","I don't want to be in the ranking","Не хочу быть в рейтинге")}</button>
    <button type="button" class="rrd-btn" id="rrdVolver">${T3("Volver","Back","Назад")}</button>`);
    pq("rrdJugar").onclick=()=>{pdCerrar();defOn=true;iniciar();};
    pq("rrdComp").onclick=()=>{const t=textoInvitarRosco();try{if(navigator.share){navigator.share({text:t}).catch(()=>{});return;}}catch(_){}try{window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank");}catch(_){}};
    pq("rrdBand2").onclick=pdComoCambiar;
    pq("rrdSalir").onclick=()=>{const n=pdDatos();n.si=false;pdGuardar(n);pdSubir(n).catch(()=>{});pdCerrar();};
    pq("rrdVolver").onclick=pdCerrar;
    try{pdSubir(pdDatos()).catch(()=>{});}catch(_){}
    try{if(window.gyaTemporada){gyaTemporada.caja(pq("rrdTemp"),"rosco");gyaTemporada.cobrar();}}catch(_){}
    const L=await pdLista(),ul=pq("rrdLista");if(!ul)return;
    const fila=(f,k)=>`<li class="${f.yo?"yo":""}"${f.real&&!f.yo?` data-inv="${pdEsc(f.nombre)}" style="cursor:pointer"`:""}><span class="ps">${["🥇","🥈","🥉"][k]||k+1}</span><span class="pb">${pdBand(f.pais)}</span>${f.avatar?`<img src="assets/avatars/${pdEsc(f.avatar)}.webp" alt="">`:'<span class="pa">🙂</span>'}<b>${pdEsc(f.nombre)}${f.yo?" ("+T3("vos","you","ты")+")":""}</b>${f.racha>1?`<i>🔥${f.racha}</i>`:""}<em>${pdFmt(f.pts)}</em></li>`;
    /* «Ver más» de a 30 hasta ver a todos (25/12/2026, igual que el Tutti). */
    const yoI=L.findIndex(f=>f.yo);let TOP=30;
    const pintar=()=>{let h=L.slice(0,TOP).map(fila).join("");if(yoI>=TOP)h+=`<li>⋯</li>`+fila(L[yoI],yoI);
      if(TOP<L.length)h+=`<li class="gya-vermas" style="display:block;padding:0;border:0;background:none"><button type="button" style="width:100%;padding:10px;border-radius:12px;border:1px solid #ffffff33;background:#ffffff14;color:#fff;font:800 15px Outfit,system-ui,sans-serif;cursor:pointer">⬇️ ${T3("Ver más","See more","Показать ещё")} (${L.length-TOP})</button></li>`;
      const y=ul.scrollTop;ul.innerHTML=h;ul.scrollTop=y;
      const m=ul.querySelector(".gya-vermas button");if(m)m.onclick=e=>{e.stopPropagation();TOP+=30;pintar();};
      ul.querySelectorAll("li[data-inv]").forEach(li=>li.onclick=()=>{if(typeof window.gyaInvitarRival==="function")window.gyaInvitarRival(li.dataset.inv,"rosco");});
    };
    pintar();
  }
  function defStart(){defMatch=null;
    pdRpc("start",{}).then(r=>{if(r&&r.ok){defMatch=r.id;return;}
      pdToast(r&&r.motivo==="limite"?T3("Llegaste a 40 roscos del ranking hoy: este no suma. ¡Mañana seguís!","You reached 40 ranking wheels today: this one won't count.","Сегодня уже 40 рейтинговых кругов: этот не засчитается."):T3("Este rosco no suma para el ranking.","This wheel won't count for the ranking.","Этот круг не засчитается в рейтинг."));})
     .catch(()=>pdToast(T3("Sin conexión con el ranking: este rosco no suma.","No connection to the ranking: this wheel won't count.","Нет связи с рейтингом: круг не засчитается.")));}
  function defFinish(aciertos,total,faltan,el){const id=defMatch;defMatch=null;if(!id||!el)return;
    const pon=t=>{el.innerHTML=t;if(t!=="🌎 …"){pdCss();pdToast(el.textContent);clearTimeout(pdToast.t);pdToast.t=setTimeout(()=>document.getElementById("rrdToast")?.remove(),6000);}};
    pon("🌎 …");
    const intento=n=>pdRpc("finish",{id,aciertos,total,faltan}).then(r=>{
      if(r&&r.ok){const k=pdDatos();k.pts=r.pts;k.racha=r.racha;k.mejor=r.mejor;pdGuardar(k);try{window.gyaTemporada?.jugada();}catch(_){}
        pon(r.completo?`🌎 +1 ${T3("rosco para","wheel for","круг для")} ${pdBand(pdPais())} · ${T3("Total","Total","Всего")} ${pdFmt(r.pts)} · 🔥 ${T3("racha","streak","серия")} ${r.racha}`:`🌎 ${T3("Rosco incompleto: para sumar respondé todas las letras y acertá el 80 %. La racha vuelve a 0.","Incomplete wheel: answer every letter and get 80% right to score. Your streak resets.","Круг не пройден: ответь на все буквы и угадай 80 %. Серия сброшена.")} · ${T3("Total","Total","Всего")} ${pdFmt(r.pts)}`);}
      else pon(r&&r.motivo==="invalida"?"🌎 "+T3("Rosco muy corto: no suma.","Too short: it doesn't count.","Слишком быстро: не засчитано."):"🌎 "+T3("Este rosco no suma.","This wheel doesn't count.","Этот круг не засчитан."));})
     .catch(()=>{if(n<3)setTimeout(()=>intento(n+1),3000);else pon("🌎 "+T3("No se pudo guardar en el ranking.","Couldn't save to the ranking.","Не удалось сохранить в рейтинг."));});
    intento(0);}
  function salir(){
    pdCerrar();defOn=false;defMatch=null;cortinaG(false);soltarWakeR();
    cerrarConsultaVozG();vozConsultadaG=false;
    if(window.GiroRoscoPiloto)window.GiroRoscoPiloto.cerrar();
    if(pruebaG)pararVozG();
    detenerVoz();clearInterval(intervalo);intervalo=null;document.removeEventListener("visibilitychange",visibilidad);
    window.visualViewport?.removeEventListener("resize",ajustarPantalla);window.visualViewport?.removeEventListener("scroll",ajustarPantalla);window.removeEventListener("resize",ajustarPantalla);
    window.removeEventListener("orientationchange",cambioOrientacionG);
    if(shell){shell.style.height="";shell.style.top="";shell.style.bottom="";shell.style.removeProperty("--rr-viewport-alto");}
    shell?.classList.remove("rr-abierta","rr-teclado-abierto","rr-vertical-fit","rr-vertical-writing");altoLibre=0;pruebaG=false;vozG=false;
    if("speechSynthesis" in window)speechSynthesis.cancel();
    if(typeof sincronizarMusica==="function")sincronizarMusica();
    detenerMusicaJuego();
    if(typeof Duelo!=="undefined")Duelo.salir();
    duelo=false;raiz=null;shell=null;fase="inicio";items=[];estados=[];
  }
  return{defDesafio:d=>{/* espera a que se vea el menú del Rosco sin nada encima (la presentación del show lo tapa) */let k=0;const t=setInterval(()=>{if(!raiz||++k>360){clearInterval(t);return;}const b=raiz.querySelector(".rr-panel button.rr-defensa");if(!b||!b.offsetParent)return;const r=b.getBoundingClientRect(),e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);if(e!==b&&!b.contains(e))return;clearInterval(t);pdCss();defAbrir(d);},500);},duelo:iniciarDuelo,abrir,salir,enviar,configNivel,mejorPuntaje:()=>cargar().mejor};
})();
window.RoscoRioplatense=RoscoRioplatense;
