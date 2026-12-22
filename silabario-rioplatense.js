/* Silabario Rioplatense: práctica gratuita. Un solo tablero tiene TODAS las
   sílabas de TODAS las respuestas de la partida, mezcladas entre sí. Vas
   pasando de pregunta en pregunta y tocás, donde estén, las sílabas que
   arman cada respuesta — las que ya se usaron quedan apagadas pero a la
   vista. El tablero se reordena entre pregunta y pregunta, y también si te
   quedás mucho rato sin responder la actual. */
const SILABARIO_CONFIG={
  segundosPorPalabra:16,puntosAcierto:100,bonoSegundo:2,
  mezclaMs:550,pausaMs:900,ticMs:50,proporcionAvance:.7,distraccionMs:14000,
  margenMinimo:.75,descensoMargen:.05,
  niveles:{1:{fichas:25,columnas:5,margen:1.6},2:{fichas:36,columnas:6,margen:1.4},3:{fichas:49,columnas:7,margen:1.2}}
};
const SilabarioRioplatense=(()=>{
  const T=(a,b)=>window.GyaRuMenuActive?.()?window.gyaT(a,b):window.GYA_IDIOMA==="en"?b:a;
  const CLAVE="gya_silabario_rioplatense";
  let datos=cargar(),raiz=null,items=[],estados=[],fichas=[],elegidas=[],actual=-1,bloqueado=false,tiempoPregunta=0,usadasSesion=new Set();
  let nivel=1,config=null,fase="inicio",tiempo=0,tiempoTotal=0,espera=0,ultimo=0,intervalo=null,duelo=false;
  /* En equipo (12/12/2026): las mismas respuestas para los dos, cada uno con su tablero. Lo que contesta
     uno queda marcado en el otro (y se saltea); el reloj lo lleva el anfitrión y los aciertos son de los dos. */
  let soUsadaSb=false;let eqSb=null;
  const compaSb=()=>(typeof Duelo!=="undefined"&&Duelo.rivalActual?.()?.nombre)||T("Tu compañero","Your teammate");
  function avisarSb(fin){if(!eqSb)return;if(fin)eqSb.fin=1;try{Duelo.enviarProgreso({t:"sb-eq",k:eqSb.k,est:estados,ms:eqSb.host?Math.round(tiempo):null,fin:eqSb.host&&eqSb.fin?1:0});}catch(e){}}
  function recibirSb(m){
    if(!eqSb||!raiz||!m||m.t!=="sb-eq"||m.k!==eqSb.k||fase==="fin"||!Array.isArray(m.est)||m.est.length!==estados.length)return;
    let cambio=false;
    m.est.forEach((e,i)=>{if(estados[i]!=="pendiente"||(e!=="acierto"&&e!=="error"))return;
      estados[i]=e;cambio=true;
      fichas.filter(f=>f.palabraIdx===i).forEach(f=>{if(f.el){f.el.disabled=true;f.el.classList.remove("elegida");f.el.classList.add("usada");}if(e==="acierto")f.reponer=true;});
      if(i===actual&&fase==="jugando"){elegidas.forEach(f=>{if(f.palabraIdx!==i&&f.el){f.el.disabled=false;f.el.classList.remove("elegida");}});elegidas=[];fase="respuesta";espera=SILABARIO_CONFIG.pausaMs;
        mensaje("🤝 "+compaSb()+(e==="acierto"?T(" la acertó: "," got it: "):T(" no la sacó: "," missed it: "))+items[i].respuesta,e==="acierto"?"acierto":"error");}
      else mensaje("🤝 "+compaSb()+(e==="acierto"?T(" acertó "," got ")+items[i].respuesta:T(" falló una"," missed one")),e==="acierto"?"acierto":"");
    });
    if(!eqSb.host&&Number.isFinite(m.ms))tiempo=m.ms;
    if(cambio){if(eqSb.host)avisarSb();hud();}
    if(m.fin&&!eqSb.host){terminar();return;}
    if(cambio&&!pendientes().length&&fase!=="respuesta")terminar();
  }
  function rondaSb(){if(!eqSb?.host||!raiz)return;eqSb.fin=0;eqSb.k=Math.random().toString(36).slice(2,8);config=configNivel(nivel);items=armarRonda();Duelo.enviarRonda({items,config,k:eqSb.k,eq:1});arrancarRonda();}
  function iniciarEquipoSb(){
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby(T("Silabario Rioplatense","Syllable Board"),"silabario-colab",{titulo:T("Jugar en equipo","Play as a team"),sub:T("Las mismas respuestas · Entre los dos","Same answers · Together"),frase:T("te invita a jugar en equipo","invites you to play as a team"),
      detalle:T("🤝 <b>EN EQUIPO</b>: los dos tienen <b>las mismas respuestas</b>, cada uno con su tablero. La que contesta uno <b>queda resuelta en el otro</b> y se pasa a otra. Repártanse por el 💬 chat y terminen antes del tiempo.","🤝 <b>AS A TEAM</b>: you both get <b>the same answers</b>, each with your own board. One answered by either of you <b>is solved for both</b>. Split them via 💬 chat and finish before time runs out."),
      onListo:soyHost=>{
        if(!raiz)return;
        duelo=false;if(eqSb)clearInterval(eqSb.latido);eqSb={host:soyHost,k:"",fin:0};eqSb.latido=setInterval(()=>{if(eqSb?.host&&fase!=="inicio")avisarSb();},1500);
        Duelo.mostrarBadge();try{Duelo.activarChat();}catch(e){}Duelo.actualizarBadge("🤝 "+T("juntos","together"));
        Duelo.onProgresoRival(recibirSb);
        try{Duelo.onRivalSeFue(()=>{if(eqSb&&typeof mostrarToast==="function")mostrarToast("👋",compaSb()+T(" salió del equipo"," left the team"));});}catch(e){}
        if(soyHost){nivel=1;rondaSb();}
        else Duelo.onRondaRecibida(d=>{if(Array.isArray(d?.items)&&d.items.length&&d.config&&typeof d.k==="string"){eqSb.k=d.k;eqSb.fin=0;config=d.config;items=d.items;arrancarRonda();}});
      }});
  }
  function salirEqSb(){if(eqSb)clearInterval(eqSb.latido);eqSb=null;try{Duelo.salir();}catch(e){}}
  let audioMusica=null;
  /* Dibujos en assets/silabario/ (hoja de ChatGPT recortada). */
  const ARTE=n=>"assets/silabario/"+n+".webp",ico=n=>'<img class="sb-ico" src="'+ARTE(n)+'" alt="" draggable="false">';
  function iniciarMusicaJuego(){
    try{
      if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;
      if(!audioMusica){audioMusica=new Audio("assets/audio/silabario-rioplatense-musica.mp3");audioMusica.loop=true;audioMusica.volume=.28;}
      if(audioMusica.paused)audioMusica.play().catch(()=>{});
    }catch(e){}
  }
  function detenerMusicaJuego(){try{if(audioMusica&&!audioMusica.paused)audioMusica.pause();}catch(e){}}
  const $=s=>raiz?.querySelector(s);
  const numero=(v,base=0)=>Number.isFinite(v)&&v>=0?v:base;
  function cargar(){
    try{const d=JSON.parse(localStorage.getItem(CLAVE));if(d&&typeof d==="object")return{
      mejor:numero(d.mejor),nivelMax:Math.max(1,Math.floor(numero(d.nivelMax,1)))
    };}catch(e){}
    return{mejor:0,nivelMax:1};
  }
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(datos));}catch(e){}}
  function configNivel(n){
    const c=SILABARIO_CONFIG.niveles[n];
    if(c)return{...c};
    const columnas=n+4;
    return{fichas:columnas*columnas,columnas,margen:Math.max(SILABARIO_CONFIG.margenMinimo,1-(n-3)*SILABARIO_CONFIG.descensoMargen)};
  }
  function mezclar(lista){const a=[...lista];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  /* El tablero siempre tiene que quedar un cuadrado completo (5x5, 6x6...),
     nunca con la última fila a medias. Por eso elegimos palabras cuyas
     sílabas sumen EXACTO la cantidad de fichas del nivel, probando varias
     combinaciones al azar. Si ninguna cierra justo (dataset chico, puede
     pasar), se completa con alguna sílaba repetida como relleno inerte.
     Primero probamos solo con palabras que todavía no salieron en esta
     partida (para no repetir de un nivel a otro); si con esas no se puede
     cerrar el cuadrado, recién ahí se habilita el resto del banco. */
  function intentarCuadrado(pool){
    for(let intento=0;intento<80;intento++){
      const candidatas=mezclar(pool),elegidas=[];let suma=0;
      for(const palabra of candidatas){
        const n=palabra.silabas.length;
        if(suma+n<=config.fichas){elegidas.push(palabra);suma+=n;}
        if(suma===config.fichas)return elegidas;
      }
    }
    return null;
  }
  /* Ninguna respuesta se repite en todo el juego (Gonzalo, 26/10/2026): primero
     las nuevas del nivel; si con esas no cierra el cuadrado, cualquier nueva; si
     quedan pocas nuevas, se usan todas y se completa con ya vistas; recién cuando
     viste TODAS vuelven a salir. */
  function intentarMezcla(primero,resto){
    for(let intento=0;intento<80;intento++){
      const elegidas=[];let suma=0;
      for(const palabra of [...mezclar(primero),...mezclar(resto)]){
        const n=palabra.silabas.length;
        if(suma+n<=config.fichas){elegidas.push(palabra);suma+=n;}
        if(suma===config.fichas)return elegidas;
      }
    }
    return null;
  }
  function armarRonda(){
    const gen=d=>typeof SILABARIO_GENERICAS==="undefined"||SILABARIO_GENERICAS.has(d.respuesta);
    /* 22/12/2026: fuera de Uruguay/Argentina, palabras genéricas + como mucho 2 rioplatenses (window.GyaRio). */
    const banco=window.GyaRio?GyaRio.filtrar(SILABARIO_DATOS,gen,2):SILABARIO_DATOS;
    const prefiere=d=>nivel<3?d.nivel<=2:d.nivel>=2,disponibles=banco.filter(d=>!usadasSesion.has(d.respuesta));
    let vistas=Vistas.cargar("silabario"),nuevas=disponibles.filter(d=>!vistas.has(d.respuesta));
    if(!nuevas.length){Vistas.guardar("silabario",new Set());vistas=new Set();nuevas=disponibles;}
    const viejas=disponibles.filter(d=>vistas.has(d.respuesta));
    const elegidas=intentarCuadrado(nuevas.filter(prefiere))||intentarCuadrado(nuevas)||intentarMezcla(nuevas,viejas)||intentarCuadrado(SILABARIO_DATOS)||(()=>{
      const candidatas=mezclar(SILABARIO_DATOS),out=[];let suma=0;
      for(const palabra of candidatas){const n=palabra.silabas.length;if(suma+n<=config.fichas){out.push(palabra);suma+=n;}}
      return out;
    })();
    elegidas.forEach(d=>usadasSesion.add(d.respuesta));Vistas.marcar("silabario",elegidas.map(d=>d.respuesta));
    return elegidas;
  }
  function construirFichas(objetivo){
    let id=0;const todas=[];
    items.forEach((item,palabraIdx)=>item.silabas.forEach(texto=>todas.push({id:id++,texto,palabraIdx,relleno:false,el:null})));
    while(todas.length<objetivo){
      const texto=todas[Math.floor(Math.random()*todas.length)].texto;
      todas.push({id:id++,texto,palabraIdx:-1,relleno:true,el:null});
    }
    return mezclar(todas);
  }
  /* Cada acierto libera su lugar para sílabas nuevas. Así el tablero no se
     vacía a medida que avanzás y cada palabra conserva opciones para elegir. */
  function reponerUsadas(){
    const usadas=fichas.filter(f=>f.reponer);if(!usadas.length)return;
    const presentes=new Set(fichas.map(f=>f.texto));
    const nuevas=mezclar([...new Set(SILABARIO_DATOS.flatMap(d=>d.silabas))]).filter(t=>!presentes.has(t));
    for(const f of usadas){
      const texto=nuevas.pop();if(!texto)break;
      f.texto=texto;f.palabraIdx=-1;f.reponer=false;
      f.el.textContent=texto;f.el.classList.remove("usada");f.el.disabled=false;
    }
  }
  function pendientes(){return estados.map((s,i)=>s==="pendiente"?i:-1).filter(i=>i>=0);}
  function conteo(s){return estados.filter(x=>x===s).length;}
  function hud(){
    $("#sbNivel").textContent=nivel;$("#sbAciertos").textContent=conteo("acierto")+"/"+items.length;
    $("#sbErrores").textContent=conteo("error");$("#sbTiempo").textContent=Math.max(0,Math.ceil(tiempo/1000));
    $("#sbBarra").style.width=Math.max(0,tiempo/tiempoTotal*100)+"%";
    $("#sbBorrar").disabled=fase!=="jugando"||bloqueado||!elegidas.length;
    $("#sbPasar").disabled=fase!=="jugando"||bloqueado;
  }
  function mensaje(texto,tipo=""){const el=$("#sbMensaje");el.textContent=texto;el.className="sb-mensaje "+tipo;}
  function sonido(acierto){
    if(typeof bip!=="function")return;
    if(acierto){bip(660,.2,"sine",.065);bip(990,.3,"triangle",.04);}
    if(typeof vibrar==="function")vibrar(acierto?25:[45,40,45]);
  }
  function renderTablero(){
    const tablero=$("#sbTablero");tablero.replaceChildren();
    tablero.style.gridTemplateColumns="repeat("+config.columnas+",1fr)";
    fichas.forEach(f=>{
      const b=document.createElement("button");b.type="button";b.className="sb-ficha"+(f.relleno?" relleno":"");b.textContent=f.texto;
      b.disabled=f.relleno;
      if(!f.relleno)b.onclick=()=>tocarFicha(f);
      f.el=b;tablero.appendChild(b);
    });
  }
  function reordenar(cb){
    const tablero=$("#sbTablero"),reducido=matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reducido){fichas=mezclar(fichas);tablero.append(...fichas.map(f=>f.el));cb&&cb();return;}
    tablero.classList.add("girando");
    setTimeout(()=>{fichas=mezclar(fichas);tablero.append(...fichas.map(f=>f.el));},SILABARIO_CONFIG.mezclaMs/2);
    setTimeout(()=>{tablero.classList.remove("girando");cb&&cb();},SILABARIO_CONFIG.mezclaMs);
  }
  function renderRespuesta(item){
    const cont=$("#sbRespuesta");cont.replaceChildren();
    item.silabas.forEach((_,i)=>{
      const slot=document.createElement("span");slot.className="sb-slot"+(i<elegidas.length?" lleno":"");
      slot.textContent=i<elegidas.length?elegidas[i].texto:"";
      cont.appendChild(slot);
    });
  }
  function tocarFicha(f){
    if(fase!=="jugando"||bloqueado||f.el.disabled)return;
    f.el.disabled=true;f.el.classList.add("elegida");
    elegidas.push(f);
    renderRespuesta(items[actual]);
    if(elegidas.length===items[actual].silabas.length)verificar();
  }
  function borrar(){
    if(fase!=="jugando"||bloqueado||!elegidas.length)return;
    const ultima=elegidas.pop();
    ultima.el.disabled=false;ultima.el.classList.remove("elegida");
    renderRespuesta(items[actual]);
  }
  function verificar(){
    const item=items[actual],texto=elegidas.map(f=>f.texto).join(""),ok=texto===item.respuesta;
    estados[actual]=ok?"acierto":"error";
    elegidas.forEach(f=>f.el.classList.remove("elegida"));
    fichas.filter(f=>f.palabraIdx===actual).forEach(f=>{f.el.disabled=true;f.el.classList.add("usada");if(ok)f.reponer=true;});
    elegidas.forEach(f=>{if(f.palabraIdx!==actual)f.el.disabled=false;});
    elegidas=[];
    fase="respuesta";espera=SILABARIO_CONFIG.pausaMs;
    sonido(ok);
    mensaje(ok?T("¡Bien! +100 puntos · ","Nice! +100 points · ")+item.respuesta:T("Era ","It was ")+item.respuesta,ok?"acierto":"error");
    hud();
    if(duelo)Duelo.enviarProgreso({aciertos:conteo("acierto"),total:items.length});
    avisarSb();
  }
  function pasar(){if(fase==="jugando"&&!bloqueado)siguiente();}
  function distraer(){
    if(fase!=="jugando"||bloqueado)return;
    bloqueado=true;tiempoPregunta=0;
    elegidas.forEach(f=>{f.el.disabled=false;f.el.classList.remove("elegida");});elegidas=[];
    renderRespuesta(items[actual]);mensaje(T("El tablero se mezcló…","The board got shuffled…"));
    reordenar(()=>{bloqueado=false;hud();});
  }
  function siguiente(){
    const p=pendientes();if(!p.length){terminar();return;}
    reponerUsadas();
    const opciones=p.length>1?p.filter(i=>i!==actual):p;
    actual=opciones[Math.floor(Math.random()*opciones.length)];
    elegidas.forEach(f=>{f.el.disabled=false;f.el.classList.remove("elegida");});
    fase="jugando";elegidas=[];tiempoPregunta=0;bloqueado=true;mensaje("");
    $("#sbPista").textContent=window.GyaRio?GyaRio.marca(items[actual].pista,typeof SILABARIO_GENERICAS==="undefined"||SILABARIO_GENERICAS.has(items[actual].respuesta)):items[actual].pista;
    $("#sbSilabasCant").textContent="("+items[actual].silabas.length+(items[actual].silabas.length===1?T(" sílaba)"," syllable)"):T(" sílabas)"," syllables)"));
    if(typeof hablar==="function")hablar(items[actual].pista,audioMusica);
    renderRespuesta(items[actual]);hud();
    reordenar(()=>{bloqueado=false;hud();});
  }
  function iniciar(){if(window.Fichas&&!Fichas.usar("silabario-rioplatense",iniciar))return;soUsadaSb=false;if(eqSb)salirEqSb();duelo=false;config=configNivel(nivel);items=armarRonda();arrancarRonda();}
  function arrancarRonda(){
    estados=items.map(()=>"pendiente");fichas=construirFichas(config.fichas);
    actual=-1;tiempoTotal=Math.round(items.length*SILABARIO_CONFIG.segundosPorPalabra*config.margen)*1000;tiempo=tiempoTotal;
    ultimo=performance.now();bloqueado=false;
    $("#sbPanel").hidden=true;$("#sbJuego").hidden=false;
    renderTablero();siguiente();
    if(duelo){
      Duelo.mostrarBadge();Duelo.actualizarBadge("0/"+items.length);
      Duelo.onProgresoRival(p=>Duelo.actualizarBadge(p.aciertos+"/"+p.total));
    }
  }
  function iniciarDuelo(){
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby(T("Silabario Rioplatense","Syllable Board"),"silabario",{onListo:(soyHost)=>{
      duelo=true;
      if(soyHost){config=configNivel(nivel);items=armarRonda();Duelo.enviarRonda({items,config});arrancarRonda();}
      else Duelo.onRondaRecibida(datos=>{config=datos.config;items=datos.items;arrancarRonda();});
    }});
  }
  function panel(titulo,detalle,acciones,dibujo){
    const p=$("#sbPanel");p.innerHTML='<div class="sf-panel">'+(dibujo?'<img class="sb-panel-dibujo" src="'+ARTE(dibujo)+'" alt="" draggable="false">':"")+'<h3></h3><p></p><div class="sf-acciones"></div></div>';
    p.querySelector("h3").textContent=window.GyaGameLocale?.text(titulo)??titulo;p.querySelector("p").textContent=window.GyaGameLocale?.text(detalle)??detalle;
    const cont=p.querySelector(".sf-acciones");
    acciones.forEach(([texto,accion,eq],i)=>{const b=document.createElement("button");b.type="button";b.textContent=texto;if(eq)b.dataset.equipo=eq;if(i===0)b.className="sf-principal";b.onclick=()=>accion(b);cont.appendChild(b);});
    p.hidden=false;
  }
  /* Un color distinto por palabra encontrada (para la foto de compartir). */
  function coloresSb(){const P=[["#F5B301","#1E1033"],["#37D6C0","#1E1033"],["#7B3FE4","#fff"],["#E5197C","#fff"],["#2ED18A","#1E1033"],["#FF8A3D","#1E1033"],["#3DA5FF","#1E1033"],["#B66DFF","#fff"]];let n=0;return items.map((d,k)=>estados[k]==="acierto"?(c=>({fondo:c[0],texto:c[1]}))(P[n++%P.length]):null);}
  function terminar(){
    if(fase==="fin")return;fase="fin";if(!duelo)window.GYAAds?.complete("silabario-rioplatense");
    const aciertos=conteo("acierto"),errores=conteo("error"),faltan=pendientes().length;
    const bonus=faltan===0?Math.max(0,Math.ceil(tiempo/1000))*SILABARIO_CONFIG.bonoSegundo:0;
    const puntos=aciertos*SILABARIO_CONFIG.puntosAcierto+bonus;
    if(eqSb){
      if(eqSb.host)avisarSb(true);
      const avanzaEq=faltan===0&&aciertos>=Math.ceil(items.length*SILABARIO_CONFIG.proporcionAvance);
      datos.mejor=Math.max(datos.mejor,puntos);guardar();hud();
      panel(faltan?T("¡Se terminó el tiempo!","Time's up!"):T("¡Tablero terminado juntos! 🤝","Board finished together! 🤝"),aciertos+T(" aciertos · "," correct · ")+errores+T(" errores · "," mistakes · ")+faltan+T(" sin responder · "," unanswered · ")+puntos+T(" puntos entre los dos."," points together."),
        [eqSb.host?[avanzaEq?T("🤝 Siguiente nivel juntos","🤝 Next level together"):T("🤝 Otra ronda juntos","🤝 Another round together"),()=>{if(avanzaEq)nivel++;rondaSb();}]:[T("⏳ Esperá a que ","⏳ Wait for ")+compaSb()+T(" siga"," to continue"),()=>{}],
         [T("⟵ Salir del equipo","⟵ Leave the team"),()=>{salirEqSb();abrir(raiz.parentElement);}]],faltan?"tiempo":"perfecto");
      window.GYAAds?.complete("silabario-rioplatense");return;
    }
    if(duelo){
      datos.mejor=Math.max(datos.mejor,puntos);guardar();hud();
      Duelo.enviarFinal({valor:aciertos});
      Duelo.mostrarResultado({valor:aciertos},{etiqueta:T("aciertos sobre ","correct out of ")+items.length,onVolver:()=>{duelo=false;abrir(raiz.parentElement);}});
      return;
    }
    const avanzar=faltan===0&&aciertos>=Math.ceil(items.length*SILABARIO_CONFIG.proporcionAvance);
    datos.mejor=Math.max(datos.mejor,puntos);if(avanzar)datos.nivelMax=Math.max(datos.nivelMax,nivel+1);guardar();
    hud();
    const acciones=[];
    if(avanzar)acciones.push([T("Siguiente nivel","Next level"),()=>{nivel++;iniciar();}]);
    acciones.push([T("Otra ronda · nivel ","Another round · level ")+nivel,iniciar]);
    panel(faltan?T("¡Se terminó el tiempo!","Time's up!"):errores?T("Tablero terminado","Board finished"):T("¡Tablero perfecto!","Perfect board!"),
      aciertos+T(" aciertos · "," correct · ")+errores+T(" errores · "," mistakes · ")+faltan+T(" sin responder. "," unanswered. ")+puntos+T(" puntos"," points")+(bonus?" ("+bonus+T(" por tiempo)"," time bonus)"):"")+T(". Récord: ",". Record: ")+datos.mejor+"."+(avanzar?T(" ¡Desbloqueaste el nivel "," You unlocked level ")+(nivel+1)+"!":T(" Acertá al menos "," Get at least ")+Math.ceil(items.length*SILABARIO_CONFIG.proporcionAvance)+T(" y respondé todas para avanzar."," and answer them all to advance.")),acciones,faltan?"tiempo":errores?"terminado":"perfecto");
    if(window.CompartirResultado)$("#sbPanel .sf-acciones").appendChild(CompartirResultado.boton(()=>({juego:"Silabario Rioplatense",logo:ARTE("logo"),archivo:"silabario",
      titulo:faltan?T("¡SE TERMINÓ EL TIEMPO!","TIME'S UP!"):errores?T("¡TABLERO TERMINADO!","BOARD FINISHED!"):T("¡TABLERO PERFECTO!","PERFECT BOARD!"),sub:T("Nivel ","Level ")+nivel+" · "+puntos+T(" puntos"," points"),
      cifras:[["✅",aciertos,"aciertos"],["❌",errores,"errores"],["⭐",puntos,"puntos"]],
      captura:{el:"#sbTablero",estilo:"#sbTablero,#sbTablero *{opacity:1!important;filter:none!important}",preparar:(doc,t)=>{
        /* Tablero como en el juego (sílabas mezcladas en la grilla) con cada palabra encontrada resaltada de un color distinto. */
        const cols=coloresSb();let semilla=items.length*7+1;const azar=()=>(semilla=(semilla*9301+49297)%233280)/233280;
        const fichasF=[];items.forEach((d,k)=>(d.silabas||[]).forEach(sl=>fichasF.push({sl,k})));
        for(let a=fichasF.length-1;a>0;a--){const b=Math.floor(azar()*(a+1));[fichasF[a],fichasF[b]]=[fichasF[b],fichasF[a]];}
        t.replaceChildren();t.style.gridTemplateColumns="repeat("+Math.min(config.columnas,Math.max(3,Math.ceil(Math.sqrt(fichasF.length))))+",1fr)";
        fichasF.forEach(({sl,k})=>{const b=doc.createElement("button");b.className="sb-ficha";b.textContent=sl;const c=cols[k];
          if(c){b.style.borderImage="none";b.style.background=c.fondo;b.style.color=c.texto;b.style.borderRadius="12px";b.style.border="3px solid #fff";b.style.boxShadow="0 4px 0 #0005";}
          t.appendChild(b);});
      }},anchoTablero:600,ladoTitulo:T("Las respuestas","The answers"),lado:items.map((d,k)=>{const c=coloresSb()[k];return{texto:d.respuesta,color:c?c.fondo:estados[k]==="error"?"#842541":null,colorTexto:c?c.texto:estados[k]==="error"?"#fff":null};}),
      filas:items.map((d,k)=>({emoji:estados[k]==="acierto"?"✅":estados[k]==="error"?"❌":"⏳",texto:d.respuesta,estado:estados[k]==="acierto"?"ok":estados[k]==="error"?"mal":""})),
      texto:"🧩 "+T("Silabario Rioplatense · nivel ","Syllable Board · level ")+nivel+" · "+aciertos+T(" aciertos · "," correct · ")+puntos+T(" puntos."," points.")})));
  }
  function tic(){
    const ahora=performance.now(),dt=Math.max(0,ahora-ultimo);ultimo=ahora;
    if(!raiz||document.hidden||fase==="inicio"||fase==="fin")return;
    if(fase==="jugando"||fase==="respuesta"){
      tiempo=Math.max(0,tiempo-dt);if(tiempo===0){if(eqSb&&!eqSb.host)return;
        if(!eqSb&&!duelo&&!soUsadaSb&&window.SegundaOportunidad&&pendientes().length){
          soUsadaSb=true;const prev=fase;fase="pausa-so";
          SegundaOportunidad.ofrecer(T("Se terminó el tiempo. ¿Querés <b>30 segundos más</b> para completar el tablero?","Time's up. Want <b>30 more seconds</b> to finish the board?"),
            ()=>{if(fase==="fin")return;tiempo=30000;ultimo=performance.now();if(fase==="pausa-so")fase=prev;},
            ()=>{if(fase==="pausa-so")fase=prev;terminar();});
          return;
        }
        terminar();return;}
    }
    if(fase==="jugando"&&!bloqueado){
      tiempoPregunta+=dt;if(tiempoPregunta>=SILABARIO_CONFIG.distraccionMs)distraer();
    }else if(fase==="respuesta"){espera-=dt;if(espera<=0)siguiente();}
    hud();
  }
  function visibilidad(){if(document.hidden)detenerMusicaJuego();else iniciarMusicaJuego();ultimo=performance.now();}
  function abrir(contenedor){
    salir();datos=cargar();nivel=datos.nivelMax;config=configNivel(nivel);fase="inicio";usadasSesion=new Set();
    raiz=document.createElement("div");raiz.className="sb-game";
    raiz.innerHTML='<button type="button" class="ext-volver" id="sbVolver">⟵ Extensiones</button><div class="sb-titulo sb-titulo-arte"><h2 class="sb-logo-h"><img class="sb-logo" src="'+ARTE("logo")+'" alt="Silabario Rioplatense" draggable="false"></h2><p>Un tablero con todas las sílabas. Armá cada respuesta con las que estén.</p></div><div id="sbJuego" hidden><div class="sf-hud"><div><small>Nivel</small><b id="sbNivel"></b></div><div><small>'+ico("aciertos")+'Aciertos</small><b id="sbAciertos"></b></div><div><small>'+ico("errores")+'Errores</small><b id="sbErrores"></b></div><div><small>'+ico("reloj")+'Tiempo</small><b id="sbTiempo"></b></div></div><div class="sf-bar"><i id="sbBarra"></i></div><div class="sb-pista" role="status" aria-live="polite"><div class="voz-fila"><p id="sbPista"></p><button type="button" class="voz-btn" id="sbEscuchar" aria-label="Escuchar la pista">🔊</button></div><small id="sbSilabasCant"></small></div><div class="sb-respuesta" id="sbRespuesta"></div><p id="sbMensaje" class="sb-mensaje" role="status"></p><div class="sb-tablero-caja"><div class="sb-tablero" id="sbTablero"></div><img class="sb-mezcla" src="'+ARTE("mezcla")+'" alt="" draggable="false"></div><div class="sf-acciones"><button type="button" id="sbBorrar">⌫ Borrar</button><button type="button" id="sbPasar">Pasar ↻</button></div></div><div class="sf-panel-capa" id="sbPanel" hidden></div>';
    contenedor.appendChild(raiz);{const rz=raiz;window.GyaBarraInvitar?.(raiz,{equipo:()=>iniciarEquipoSb(),duelo:()=>iniciarDuelo(),oculto:()=>!!(eqSb||duelo),vivo:()=>raiz===rz});}
    $("#sbVolver").onclick=()=>Extensiones.abrirLobby();
    $("#sbBorrar").onclick=borrar;$("#sbPasar").onclick=pasar;
    $("#sbEscuchar").onclick=()=>{if(actual>=0&&typeof hablar==="function")hablar(items[actual].pista,audioMusica);};
    document.addEventListener("visibilitychange",visibilidad);ultimo=performance.now();intervalo=setInterval(tic,SILABARIO_CONFIG.ticMs);iniciarMusicaJuego();
    const acciones=[["Jugar nivel "+nivel,iniciar]];if(nivel>1)acciones.push(["Practicar desde el nivel 1",()=>{nivel=1;iniciar();}]);
    acciones.push(["🤝 Jugá colaborativo con tu amigo",iniciarEquipoSb,"silabario-colab"]);acciones.push(["⚔️ Jugá contra un amigo",iniciarDuelo]);
    panel(T("Silabario Rioplatense","Syllable Board"),(window.GyaGameLocale?.lookup("Un tablero de "+config.columnas+"×"+config.columnas+" con todas las sílabas de las respuestas de este nivel. Mejor: "+datos.mejor+" puntos.")??(T("Un tablero de ","A ")+config.columnas+"×"+config.columnas+T(" con todas las sílabas de las respuestas de este nivel. Tocá en orden las sílabas que arman cada respuesta. Tras cada acierto aparecen sílabas nuevas y aumentan las distractoras. El tablero se reordena entre preguntas y si te quedás trabado. Si no sabés, tocá Pasar. Respondé bien la mayoría para avanzar de nivel. Jugás gratis, sin gastar vidas ni monedas. Mejor: "," board with all the syllables of this level's answers. Tap, in order, the syllables that make up each answer. After each correct answer new syllables appear and more decoys are added. The board reshuffles between questions and if you get stuck. If you don't know, tap Skip. Answer most of them correctly to advance. Free to play, no lives or coins used. Best: ")+datos.mejor+T(" puntos."," points."))),acciones,"personaje");
  }
  function salir(){
    clearInterval(intervalo);intervalo=null;document.removeEventListener("visibilitychange",visibilidad);
    if("speechSynthesis" in window)speechSynthesis.cancel();
    if(typeof sincronizarMusica==="function")sincronizarMusica();
    detenerMusicaJuego();
    if(typeof Duelo!=="undefined")Duelo.salir();
    if(eqSb)clearInterval(eqSb.latido);eqSb=null;
    duelo=false;raiz=null;fase="inicio";items=[];estados=[];fichas=[];elegidas=[];
  }
  return{duelo:iniciarDuelo,abrir,salir,configNivel,mejorPuntaje:()=>cargar().mejor};
})();
window.SilabarioRioplatense=SilabarioRioplatense;
