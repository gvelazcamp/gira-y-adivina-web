/* Ahorcado Rioplatense: el clásico del muñeco, con una ruleta de categorías
   que gira antes de cada palabra. Partida de 5 palabras sin repetir, todas
   difíciles (sin niveles): la categoría donde frena la ruleta es la única
   pista. 6 errores = se pierde esa palabra y se dibuja el muñeco completo. */
const AHORCADO_CONFIG={palabras:5,vidas:6,ptsPalabra:150,ptsVida:20,giroMs:1800,pausaMs:900};
const AHORCADO_LETRAS="ABCDEFGHIJKLMNOPQRSTUVYZ";
const AHORCADO_LETRAS_EN="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const AhorcadoRioplatense=(()=>{
  const CLAVE="gya_ahorcado_rioplatense";
  const $=s=>raiz?.querySelector(s);
  let raiz=null,fase="inicio",datos=cargar(),duelo=false,palabrasDuelo=null;
  /* Duelo "por turnos": los dos juegan la MISMA palabra en el mismo tablero.
     Acertar suma puntos y sigue jugando el mismo; errar dibuja el muñeco
     (compartido) y pasa el turno. Cada letra viaja con la lista completa de
     letras jugadas, así los dos celulares quedan siempre iguales. */
  const TURNO_PTS_LETRA=10,TURNO_PTS_COMPLETAR=50;
  let turnos=false,yo="host",turnoDe="host",ptsRival=0,ordenLetras=[],colaRemota=[];
  /* Cada jugador tiene SU ahorcado chico: el que erra suma una parte en el
     suyo y pasa el turno. El que completa la palabra la gana; si a uno se le
     completa el muñeco, la palabra es para el otro. Gana quien se lleve más
     palabras de las 5 (nunca hay empate: cada palabra tiene dueño). */
  let erroresDuo={host:0,guest:0},ganadas={host:0,guest:0};
  /* En equipo (12/12/2026): los dos juegan la MISMA palabra con UN solo muñeco y puntos compartidos;
     cualquiera toca letras cuando quiere (viajan como en "por turnos": la lista completa de letras). */
  let equipoAh=false,ahEquipoArr=null,soUsadaAh=false;
  const otro=q=>q==="host"?"guest":"host";
  function miniSVG(color){return'<svg viewBox="0 0 120 130" aria-hidden="true"><path d="M10 122H80M30 122V10H85V26" stroke="#F6EFE2" stroke-width="5" stroke-linecap="round" fill="none"/><g stroke="'+color+'" stroke-width="5" stroke-linecap="round" fill="none"><circle cx="85" cy="36" r="10"/><path d="M85 46V80"/><path d="M85 54L68 68"/><path d="M85 54L102 68"/><path d="M85 80L70 102"/><path d="M85 80L100 102"/></g></svg>';}
  function pintarMinis(){
    if(!turnos||!raiz)return;
    for(const [rol,id] of [[yo,"#ahMiniYo"],[otro(yo),"#ahMiniRival"]]){
      const box=$(id);if(!box)continue;
      [...box.querySelectorAll("g>*")].forEach((e,i)=>e.classList.toggle("on",i<erroresDuo[rol]));
      box.classList.toggle("activo",fase==="jugando"&&turnoDe===rol);
      box.classList.toggle("perdida",erroresDuo[rol]>=AHORCADO_CONFIG.vidas);
      box.querySelector("small").textContent=(rol===yo?"Vos":nombreRival())+" · 🏆"+ganadas[rol];
    }
  }
  let resultadosAh=[],palabra=null,usadas=[],adivinadas=new Set(),errores=0,puntos=0,n=0,W=0,etiquetas=[],intervalo=null;
  let audioMusica=null;
  /* Dibujos en assets/ahorcado/ (hoja de ChatGPT recortada); los íconos de los temas son los de 100 Rioplatenses (assets/cien/). */
  const ARTE=n=>"assets/ahorcado/"+n+".webp",ico=n=>'<img class="ah-ico" src="'+ARTE(n)+'" alt="" draggable="false">';
  /* Con dibujo propio (assets/cien/c_<id>.webp) las categorías de siempre; las nuevas usan su emoji. */
  const CON_ARTE=new Set(["comida","carnaval","futbol","costumbres","lunfardo","ciudades","animales","casa","escuela","musica","playa","viajes"]);
  const icoTema=c=>CON_ARTE.has(c.id)&&!(c.id==="futbol"&&c.emoji==="🏈")?'<img class="ah-ico-tema" src="assets/cien/c_'+c.id+'.webp" alt="" draggable="false">':'<span class="ah-ico-tema ah-ico-emoji">'+(c.emoji||"❓")+'</span>';
  /* La ruleta muestra 8 categorías por vez (son muchas): la de la palabra y 7 al azar. */
  /* Inglés (07/12/2026, Gonzalo): con el idioma en English el juego usa ahorcado-rioplatense-datos-en.js (se baja al abrirlo)
     y el teclado A-Z completo. Todo se lee en cada uso, así sigue el idioma activo. */
  const enIdioma=()=>window.GYA_IDIOMA==="en"||!!window.GYA_RU; /* 🇷🇺: corre en modo inglés con datos rusos (i18n-ru-juegos.js) */
  let idiomaAH=null;
  const idiomaJuego=()=>idiomaAH||(window.GYA_RU?"ru":enIdioma()?"en":"es");
  const modoEn=()=>idiomaJuego()!=="es"&&typeof AHORCADO_DATOS_EN!=="undefined";
  let datosEnPromesa=null;
  function cargarEn(){if(typeof AHORCADO_DATOS_EN!=="undefined")return Promise.resolve(true);
    if(!datosEnPromesa)datosEnPromesa=new Promise(r=>{const sc=document.createElement("script");sc.src=window.GYA_RU?"ahorcado-rioplatense-datos-ru.js?v=dict1161":"ahorcado-rioplatense-datos-en.js?v=4";sc.onload=()=>r(typeof AHORCADO_DATOS_EN!=="undefined");sc.onerror=()=>{datosEnPromesa=null;r(false);};document.head.appendChild(sc);});
    return datosEnPromesa;}
  const CATS=()=>modoEn()?AHORCADO_CATEGORIAS_EN:AHORCADO_CATEGORIAS;
  const DATOS=()=>modoEn()?AHORCADO_DATOS_EN:AHORCADO_DATOS;
  const LETRAS=()=>modoEn()?(window.GYA_RU?"АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ":AHORCADO_LETRAS_EN):AHORCADO_LETRAS;
  let RUEDA=AHORCADO_CATEGORIAS.slice(0,8);
  function armarRueda(catId){const otras=CATS().filter(c=>c.id!==catId).sort(()=>Math.random()-.5).slice(0,7);
    const propia=CATS().find(c=>c.id===catId);RUEDA=(propia?[propia]:[]).concat(otras).sort(()=>Math.random()-.5);construirRueda();}
  function iniciarMusicaJuego(){
    try{
      if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;
      if(!audioMusica){audioMusica=new Audio("assets/audio/ahorcado-rioplatense-musica.mp3");audioMusica.loop=true;audioMusica.volume=.28;}
      if(audioMusica.paused)audioMusica.play().catch(()=>{});
    }catch(e){}
  }
  function detenerMusicaJuego(){try{if(audioMusica&&!audioMusica.paused)audioMusica.pause();}catch(e){}}
  function visibilidad(){if(document.hidden)detenerMusicaJuego();else iniciarMusicaJuego();}
  function numero(v,base=0){return Number.isFinite(v)&&v>=0?v:base;}
  function cargar(){
    try{const d=JSON.parse(localStorage.getItem(CLAVE));if(d&&typeof d==="object")return{mejor:numero(d.mejor)};}catch(e){}
    return{mejor:0};
  }
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(datos));}catch(e){}}
  function mezclar(lista){const a=[...lista];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function panel(titulo,detalle,acciones,dibujo){
    const p=$("#ahPanel");p.innerHTML='<div class="sf-panel">'+(dibujo?'<img class="ah-panel-dibujo" src="'+ARTE(dibujo)+'" alt="" draggable="false">':"")+'<h3></h3><p></p><div class="sf-acciones"></div></div>';
    p.querySelector("h3").textContent=titulo;p.querySelector("p").textContent=detalle;
    const cont=p.querySelector(".sf-acciones");
    acciones.forEach(([texto,accion,eq],i)=>{const b=document.createElement("button");b.type="button";b.textContent=texto;if(eq)b.dataset.equipo=eq;if(i===0)b.className="sf-principal";b.onclick=()=>accion(b);cont.appendChild(b);});
    p.hidden=false;
  }
  function posicionarRueda(){
    const wrap=$("#ahRuedaWrap");if(!wrap)return;
    const N=RUEDA.length,R=wrap.clientWidth*(wrap.clientWidth>200?.335:.31);
    etiquetas.forEach((d,i)=>{const a=i*360/N+180/N;d.style.transform=`translate(-50%,-50%) rotate(${a}deg) translateY(${-R}px) rotate(${-a}deg) rotate(${-W}deg)`});
    $("#ahRueda").style.transform=`rotate(${W}deg)`;
  }
  function construirRueda(){if(window.GYA_RU&&modoEn()&&!CATS().includes(RUEDA[0]))RUEDA=CATS().slice(0,8);
    const N=RUEDA.length,rueda=$("#ahRueda");
    rueda.style.setProperty("--seg",360/N+"deg");rueda.style.background="conic-gradient("+RUEDA.map((c,i)=>`${c.color} ${i*360/N}deg ${(i+1)*360/N}deg`).join(",")+")";
    rueda.replaceChildren();etiquetas=[];
    RUEDA.forEach(c=>{const d=document.createElement("div");d.className="ah-cat";d.innerHTML=icoTema(c)+c.nombre;rueda.appendChild(d);etiquetas.push(d);});
    posicionarRueda();
  }
  function girarA(indice,cb){
    const N=RUEDA.length,reducido=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a=indice*360/N+180/N,falta=((-a-W)%360+360)%360;
    W+=reducido?falta:1080+falta;posicionarRueda();
    const partida=raiz;
    setTimeout(()=>{if(raiz===partida)cb();},reducido?30:AHORCADO_CONFIG.giroMs);
  }
  function elegirPalabra(excluir){
    const libres=Vistas.filtrar("ahorcado",(!modoEn()&&window.GyaRio&&typeof ahorcadoGenerica==="function"?GyaRio.banco(DATOS(),ahorcadoGenerica):DATOS()).filter(d=>!excluir.some(u=>u.palabra===d.palabra)),d=>d.palabra);
    const cats=[...new Set(libres.map(d=>d.categoria))];
    const catId=cats[Math.floor(Math.random()*cats.length)];
    const opciones=libres.filter(d=>d.categoria===catId);
    const elegida=opciones[Math.floor(Math.random()*opciones.length)];
    Vistas.marcar("ahorcado",elegida.palabra);return elegida;
  }
  /* Carrera de Liga: la réplica del rival sólo recibe bits de posiciones
     acertadas y contadores. Ni la palabra ni las teclas pulsadas se envían
     en estos mensajes; por turnos y partidas normales conservan su lógica. */
  let ligaAhRival=null;
  const vistaAhActiva=()=>duelo&&!turnos&&!!Duelo.esLigaReal?.();
  function limpiarVistaLigaAH(){
    raiz?.querySelector(".lg-ah-rival")?.remove();raiz?.classList.remove("lg-ah-compartida");ligaAhRival=null;
  }
  function estadoLigaAH(p){
    if(!p||typeof p!=="object")return null;
    const ronda=Number(p.n),fallos=Number(p.errores),pt=Number(p.puntos),mask=p.casillas,estado=p.estado;
    if(!Number.isInteger(ronda)||ronda<1||ronda>AHORCADO_CONFIG.palabras||!Number.isInteger(fallos)||fallos<0||fallos>AHORCADO_CONFIG.vidas||!Number.isInteger(pt)||pt<0||pt>AHORCADO_CONFIG.palabras*(AHORCADO_CONFIG.ptsPalabra+AHORCADO_CONFIG.ptsVida*AHORCADO_CONFIG.vidas)||!Array.isArray(mask)||mask.length<1||mask.length>48||!mask.every(b=>b===0||b===1)||!["jugando","ganada","perdida"].includes(estado))return null;
    if(estado==="ganada"&&!mask.every(b=>b===1)||estado==="perdida"&&fallos!==AHORCADO_CONFIG.vidas)return null;
    return {n:ronda,errores:fallos,puntos:pt,casillas:mask.slice(),estado};
  }
  function progresoLigaAH(estado="jugando"){
    if(!vistaAhActiva()||!palabra)return;
    Duelo.enviarProgreso({n,errores,puntos,estado,casillas:[...palabra.palabra].map(c=>adivinadas.has(c)?1:0)});
  }
  function vistaLigaAH(){
    if(!raiz||!vistaAhActiva())return;
    let panel=raiz.querySelector(".lg-ah-rival");
    if(!panel){
      raiz.classList.add("lg-ah-compartida");
      panel=document.createElement("section");panel.className="lg-ah-rival";
      panel.innerHTML='<b class="lg-oculto-titulo"></b><small class="lg-ah-ronda"></small><div class="lg-ah-muneco">'+miniSVG("#F5B301")+'</div><div class="lg-ah-casillas" aria-hidden="true"></div><small class="lg-oculto-estado" role="status"></small>';
      panel.setAttribute("aria-label",gyaT("Ahorcado del rival, letras ocultas","Opponent hangman, hidden letters"));
      panel.querySelector("b").textContent=String(nombreRival()).slice(0,40);
      raiz.querySelector(".ah-top").appendChild(panel);
    }
    const r=ligaAhRival;
    panel.querySelector(".lg-ah-ronda").textContent=r?gyaT("Palabra ","Word ")+r.n+"/"+AHORCADO_CONFIG.palabras+" · "+r.puntos+" pts":gyaT("Esperando…","Waiting…");
    panel.querySelectorAll(".lg-ah-muneco g>*").forEach((e,i)=>e.classList.toggle("on",i<(r?.errores||0)));
    panel.classList.toggle("perdida",r?.estado==="perdida");
    const casillas=panel.querySelector(".lg-ah-casillas"),frag=document.createDocumentFragment();
    for(const bit of r?.casillas||[]){const c=document.createElement("span");c.className="lg-ah-celda"+(bit?" ok":"");frag.appendChild(c);}
    casillas.replaceChildren(frag);
    const aciertos=r?.casillas.reduce((a,b)=>a+b,0)||0;
    panel.querySelector(".lg-oculto-estado").textContent=!r?gyaT("Letras ocultas","Hidden letters"):r.estado==="ganada"?gyaT("¡Palabra descubierta!","Word found!"):r.estado==="perdida"?gyaT("Palabra perdida","Word lost"):gyaT(aciertos+"/"+r.casillas.length+" · "+r.errores+"/6 errores",aciertos+"/"+r.casillas.length+" · "+r.errores+"/6 misses");
  }
  function dibujarPalabra(revelar){
    $("#ahPalabra").innerHTML=palabra.palabra.split("").map(c=>{
      const vista=adivinadas.has(c);
      return `<div class="ah-letra${!vista&&revelar?" x":""}">${vista||revelar?c:""}</div>`;
    }).join("");
  }
  function hud(){$("#ahN").textContent=n+"/"+AHORCADO_CONFIG.palabras;$("#ahPt").textContent=puntos;$("#ahMejor").textContent=datos.mejor;}
  const nombreRival=()=>(typeof Duelo!=="undefined"&&Duelo.rivalActual()?.nombre)||gyaT("tu rival","your opponent");
  function avisoTurno(){
    if(!turnos||fase!=="jugando")return;
    const mio=turnoDe===yo,f=$("#ahFeedback");
    f.textContent=mio?gyaT("🎯 ¡Tu turno! Elegí una letra","🎯 Your turn! Pick a letter"):gyaT("⏳ Turno de "+nombreRival()+"…","⏳ "+nombreRival()+"'s turn…");f.style.color=mio?"#F5B301":"#CBB8DB";
    $("#ahTeclado").classList.toggle("ah-espera",!mio);
  }
  function construirTeclado(){
    $("#ahTeclado").innerHTML=LETRAS().split("").map(c=>`<button type="button" data-l="${c}">${c}</button>`).join("");
  }
  function resetTeclado(){document.querySelectorAll("#ahTeclado button").forEach(b=>{b.className="";b.disabled=false;});}
  function siguientePalabra(){
    n++;errores=0;adivinadas=new Set();ordenLetras=[];fase="girando";$("#ahTeclado").classList.remove("ah-espera");
    if(turnos){turnoDe=n%2===1?"host":"guest";erroresDuo={host:0,guest:0};}$("#ahSiguiente").hidden=true;$("#ahFeedback").textContent="";
    document.querySelectorAll(".ah-figura g>*").forEach(e=>e.classList.remove("on"));$("#ahFigura").classList.remove("perdida");
    resetTeclado();$("#ahPalabra").innerHTML="";$("#ahPregunta").innerHTML="<small>"+gyaT("Girando…","Spinning…")+"</small>";hud();
    /* 07/12/2026 (Gonzalo): en vertical primero gira la ruleta GRANDE y sola; al frenar, desaparece y la categoría queda como título sobre el ahorcado. */
    raiz.classList.remove("ah-jugando","ah-parada");raiz.classList.add("ah-girando");{const t=$("#ahCatTitulo");if(t)t.innerHTML="";}
    if(duelo){palabra=palabrasDuelo[n-1];}else{palabra=elegirPalabra(usadas);usadas.push(palabra);}
    armarRueda(palabra.categoria);
    const indice=Math.max(0,RUEDA.findIndex(c=>c.id===palabra.categoria));
    girarA(indice,()=>{
      const cat=RUEDA[indice];
      const detalleCat=`${cat.nombre} · ${palabra.palabra.length} ${enIdioma()?"letters":"letras"}`;
      $("#ahPregunta").innerHTML=`<small>${enIdioma()?"Category":"Categoría"}</small>${icoTema(cat)} ${detalleCat}`;
      {const t=$("#ahCatTitulo");if(t)t.innerHTML=`${icoTema(cat)}<span>${detalleCat}</span>`;}
      const rz=raiz;rz.classList.add("ah-parada");
      const seguir=()=>{if(raiz!==rz)return;rz.classList.remove("ah-girando","ah-parada");rz.classList.add("ah-jugando");
        dibujarPalabra(false);fase="jugando";if(vistaAhActiva()){vistaLigaAH();progresoLigaAH();}
        if(turnos){avisoTurno();pintarMinis();}if(turnos||equipoAh){const cola=colaRemota;colaRemota=[];cola.forEach(letraRemota);}};
      setTimeout(seguir,matchMedia("(prefers-reduced-motion: reduce)").matches?0:1000);
    });
  }
  function sonido(acierto){
    if(typeof bip==="function"){
      if(acierto){bip(660,.2,"sine",.065);bip(990,.3,"triangle",.04);}
      else if(duelo)sonidoErrorExt();
    }
    if(typeof vibrar==="function")vibrar(acierto?25:[45,40,45]);
  }
  function marcarError(){
    $("#p"+errores)?.classList.add("on");errores++;
    if(errores>=AHORCADO_CONFIG.vidas){
      if(!duelo&&!turnos&&!equipoAh&&!soUsadaAh&&window.SegundaOportunidad&&fase==="jugando"){
        soUsadaAh=true;const yo=palabra;
        SegundaOportunidad.ofrecer(gyaT("Te ahorcaron. ¿Querés <b>un error más</b> para salvar esta palabra?","You got hanged. Want <b>one more miss</b> to save this word?"),
          ()=>{if(palabra!==yo||fase!=="jugando")return;errores--;$("#p"+errores)?.classList.remove("on");},
          ()=>{if(palabra===yo)terminarPalabra(false);});
        return;
      }
      terminarPalabra(false);
    }
  }
  function tocarLetra(L,remoto){
    if(fase!=="jugando"||adivinadas.has(L))return;
    if(turnos&&!remoto&&turnoDe!==yo){avisoTurno();return;}
    const quien=turnoDe;
    adivinadas.add(L);ordenLetras.push(L);
    if((turnos||equipoAh)&&!remoto)Duelo.enviarProgreso({t:"letra",n,letras:ordenLetras.join("")});
    const b=$(`#ahTeclado [data-l="${L}"]`);if(b)b.disabled=true;
    if(turnos){
      const veces=palabra.palabra.split("").filter(c=>c===L).length;
      if(veces){
        const p=veces*TURNO_PTS_LETRA;if(quien===yo)puntos+=p;else ptsRival+=p;
        if(b)b.className="ok";sonido(true);dibujarPalabra(false);hud();
        if(palabra.palabra.split("").every(c=>adivinadas.has(c)))terminarPalabra(true,quien);
      }else{
        if(b)b.className="no";sonido(false);
        erroresDuo[quien]++;
        if(erroresDuo[quien]>=AHORCADO_CONFIG.vidas){pintarMinis();terminarPalabra(true,otro(quien),true);}
        else turnoDe=otro(quien);
      }
      pintarMinis();avisoTurno();return;
    }
    if(palabra.palabra.includes(L)){
      if(b)b.className="ok";sonido(true);dibujarPalabra(false);
      if(palabra.palabra.split("").every(c=>adivinadas.has(c)))terminarPalabra(true,quien);
    }else{if(b)b.className="no";sonido(false);marcarError();}
    if(fase==="jugando")progresoLigaAH();
    avisoTurno();
  }
  // Letra jugada por el rival: se aplican, en orden, las que falten.
  function letraRemota(m){
    if(!(turnos||equipoAh)||!m||typeof m.letras!=="string")return;
    if(m.n!==n||fase==="girando"){if(m.n>=n)colaRemota.push(m);return;}
    for(const L of m.letras.split("")){if(fase!=="jugando")break;if(!adivinadas.has(L)&&LETRAS().includes(L))tocarLetra(L,true);}
  }
  function terminarPalabra(gano,quien,porAhorcado){
    if(fase!=="jugando")return;
    fase="resultado";const f=$("#ahFeedback");$("#ahTeclado").classList.remove("ah-espera");
    if(turnos){
      ganadas[quien]++;
      if(quien===yo)puntos+=TURNO_PTS_COMPLETAR;else ptsRival+=TURNO_PTS_COMPLETAR;
      if(porAhorcado){
        dibujarPalabra(true);
        if(quien===yo){f.textContent=gyaT("¡"+nombreRival()+" se ahorcó! La palabra es tuya 🎉",nombreRival()+" got hanged! The word is yours 🎉");f.style.color="#37D6C0";}
        else{f.textContent=gyaT("¡Te ahorcaste! La palabra es para "+nombreRival()+" ("+palabra.palabra+")","You got hanged! The word goes to "+nombreRival()+" ("+palabra.palabra+")");f.style.color="#FF9DA7";}
      }else if(quien===yo){f.textContent=gyaT("¡La completaste vos! Palabra para vos 🧉","You completed it! The word is yours 🧉");f.style.color="#37D6C0";}
      else{f.textContent=gyaT("La completó "+nombreRival()+": palabra para "+nombreRival(),nombreRival()+" completed it: the word goes to "+nombreRival());f.style.color="#FF9DA7";}
      hud();pintarMinis();Duelo.actualizarBadge("🏆 "+ganadas[otro(yo)]);
      setTimeout(()=>{if(!raiz||!duelo)return;if(n<AHORCADO_CONFIG.palabras)siguientePalabra();else terminar();},AHORCADO_CONFIG.pausaMs+1300);
      return;
    }
    resultadosAh.push({p:palabra.palabra,gano:!!gano});
    if(gano){
      const p=AHORCADO_CONFIG.ptsPalabra+AHORCADO_CONFIG.ptsVida*(AHORCADO_CONFIG.vidas-errores);
      puntos+=p;f.textContent=(enIdioma()?"Nice! +":"¡Bien! +")+p+" 🧉";f.style.color="#37D6C0";
    }else{
      $("#ahFigura").classList.add("perdida");dibujarPalabra(true);
      f.textContent=(enIdioma()?"It was ":"Era ")+palabra.palabra;f.style.color="#FF9DA7";
    }
    hud();
    if(equipoAh){setTimeout(()=>{if(!raiz||!equipoAh)return;if(n<AHORCADO_CONFIG.palabras)siguientePalabra();else terminar();},AHORCADO_CONFIG.pausaMs+1300);return;}
    if(duelo){if(vistaAhActiva())progresoLigaAH(gano?"ganada":"perdida");else Duelo.enviarProgreso({puntos,n});}
    if(n<AHORCADO_CONFIG.palabras)setTimeout(()=>{$("#ahSiguiente").hidden=false;},AHORCADO_CONFIG.pausaMs);
    else setTimeout(terminar,1200);
  }
  function iniciar(){if(window.Fichas&&!Fichas.usar("ahorcado-rioplatense",iniciar))return;soUsadaAh=false;resultadosAh=[];duelo=false;turnos=false;equipoAh=false;palabrasDuelo=null;n=0;puntos=0;usadas=[];fase="girando";$("#ahPanel").hidden=true;siguientePalabra();}
  // modo: "turnos" (misma palabra, de a una letra cada uno) o "carrera"
  // (mismas palabras, cada uno en su tablero). Lo decide quien crea la sala.
  function iniciarDuelo(modo){
    if(typeof Duelo==="undefined")return;
    const etiqueta=gyaEn()?(modo==="turnos"?"Hangman (turn by turn)":"Hangman (race)"):(modo==="turnos"?"Ahorcado Rioplatense (por turnos)":"Ahorcado Rioplatense (carrera)");
    Duelo.mostrarLobby(etiqueta,"ahorcado",{detalle:EXPLICA[modo==="turnos"?"turnos":"carrera"],onListo:(soyHost)=>{
      duelo=true;yo=soyHost?"host":"guest";ptsRival=0;colaRemota=[];Duelo.mostrarBadge();Duelo.actualizarBadge("0");
      Duelo.onProgresoRival(p=>{if(turnos){letraRemota(p);return;}if(!vistaAhActiva()){Duelo.actualizarBadge(String(p?.puntos??0));return;}
        const r=estadoLigaAH(p);if(!r)return;const ant=ligaAhRival;
        if(ant&&(r.n<ant.n||r.n===ant.n&&(ant.estado!=="jugando"||r.errores<ant.errores||r.casillas.length!==ant.casillas.length||ant.casillas.some((b,i)=>b===1&&r.casillas[i]!==1))))return;
        ligaAhRival=r;Duelo.actualizarBadge(String(r.puntos));vistaLigaAH();
      });
      const arrancar=(lista,m,lang)=>{
        limpiarVistaLigaAH();idiomaAH=lang;construirTeclado();equipoAh=false;turnos=m==="turnos";erroresDuo={host:0,guest:0};ganadas={host:0,guest:0};
        $("#ahDuo").hidden=!turnos;$("#ahFigura").style.display=turnos?"none":"";if(turnos)Duelo.actualizarBadge("🏆 0");
        palabrasDuelo=lista;n=0;puntos=0;ptsRival=0;usadas=[];fase="girando";$("#ahPanel").hidden=true;vistaLigaAH();siguientePalabra();};
      const local=window.GYA_RU?"ru":enIdioma()?"en":"es",rival=Duelo.rivalActual?.(),m=modo==="turnos"?"turnos":"carrera";
      const listaPar=(ix,lang)=>ix.map(i=>({categoria:AH_PARES_BILINGUES[i][0],palabra:AH_PARES_BILINGUES[i][lang==="en"?2:1]}));
      const empezar=async(lista,modo,lang)=>{const rz=raiz;if(lang!=="es"&&!await cargarEn()){if(raiz===rz)$("#ahFeedback").textContent=gyaT("No se pudo cargar el diccionario inglés.","Could not load the English dictionary.");return;}if(raiz===rz&&raiz)arrancar(lista,modo,lang);};
      if(soyHost){
        const bi=local!=="ru"&&m==="carrera"&&rival?.bilingue&&rival.idioma!==local&&typeof AH_PARES_BILINGUES!=="undefined";
        if(bi){const ix=AH_PARES_BILINGUES.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,AHORCADO_CONFIG.palabras),lista=listaPar(ix,local);Duelo.enviarRonda({palabras:lista,modo:m,idioma:local,bilingue:1,pares:ix});empezar(lista,m,local);}
        else{const lista=[];for(let i=0;i<AHORCADO_CONFIG.palabras;i++)lista.push(elegirPalabra(lista));Duelo.enviarRonda({palabras:lista,modo:m,idioma:local});empezar(lista,m,local);}
      }else Duelo.onRondaRecibida(d=>{
        if(d?.bilingue===1&&d.modo==="carrera"&&Array.isArray(d.pares)&&d.pares.length===AHORCADO_CONFIG.palabras&&typeof AH_PARES_BILINGUES!=="undefined"&&d.pares.every(i=>Number.isInteger(i)&&AH_PARES_BILINGUES[i])){empezar(listaPar(d.pares,local),"carrera",local);return;}
        if(Array.isArray(d?.palabras)&&d.palabras.length===AHORCADO_CONFIG.palabras)empezar(d.palabras,d.modo==="turnos"?"turnos":"carrera",d.idioma==="en"?"en":d.idioma==="es"?"es":d.idioma==="ru"?"ru":local);
      });
    }});
  }
  const EXPLICA={
    get turnos(){if(window.GYA_RU&&window.AH_EXPLICA_RU)return AH_EXPLICA_RU.turnos;return gyaEn()?"🔄 <b>TURN BY TURN</b>: you both play the <b>same word</b>, one letter at a time. <b>Each of you has your own hangman</b>: if you miss, a piece is drawn on yours and the other player goes. Whoever completes the word takes it; if someone's figure is completed, the word goes to the other. Whoever wins <b>more words</b> out of 5 wins.":"🔄 <b>POR TURNOS</b>: los dos juegan la <b>misma palabra</b>, de a una letra. <b>Cada uno tiene su ahorcado</b>: si errás, se dibuja una parte en el tuyo y juega el otro. El que completa la palabra se la lleva; si a uno se le completa el muñeco, la palabra es para el otro. Gana el que se lleve <b>más palabras</b> de las 5.";},
    get carrera(){if(window.GYA_RU&&window.AH_EXPLICA_RU)return AH_EXPLICA_RU.carrera;return gyaEn()?"🏁 <b>RACE</b>: you both get the <b>same 5 words</b>, but each plays on <b>their own board</b> without seeing the other's letters. Whoever scores more points wins.":"🏁 <b>CARRERA</b>: los dos reciben las <b>mismas 5 palabras</b>, pero cada uno juega en <b>su propio tablero</b> sin ver las letras del otro. Gana el que suma más puntos.";}
  };
  function iniciarEquipo(){
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby(gyaT("Ahorcado en equipo","Hangman as a team"),"ahorcado-colab",{titulo:gyaT("Jugar en equipo","Play as a team"),sub:gyaT("Una palabra · Entre los dos","One word · Together"),frase:gyaT("te invita a jugar en equipo","invites you to play as a team"),
      detalle:gyaT("🤝 <b>EN EQUIPO</b>: los dos juegan <b>la misma palabra</b>, cada uno en su celular, con <b>un solo muñeco</b>. Cualquiera toca letras y <b>se ve al instante en el otro</b>. Los puntos son de los dos.","🤝 <b>AS A TEAM</b>: you both play <b>the same word</b>, each on your own phone, with <b>one shared figure</b>. Either of you can tap letters and <b>the other sees it instantly</b>. Points are shared."),
      onListo:soyHost=>{
        if(!raiz)return;
        duelo=true;equipoAh=true;turnos=false;yo=soyHost?"host":"guest";colaRemota=[];
        Duelo.mostrarBadge();try{Duelo.activarChat();}catch(e){}Duelo.actualizarBadge("🤝 "+gyaT("juntos","together"));
        Duelo.onProgresoRival(p=>letraRemota(p));
        try{Duelo.onRivalSeFue(()=>{if(equipoAh&&typeof mostrarToast==="function")mostrarToast("👋",nombreRival()+gyaT(" salió del equipo"," left the team"));});}catch(e){}
        ahEquipoArr=async(lista,lang)=>{const rz=raiz;if(lang!=="es"&&!await cargarEn())return;if(!raiz||raiz!==rz||!equipoAh)return;
          limpiarVistaLigaAH();idiomaAH=lang;construirTeclado();$("#ahDuo").hidden=true;$("#ahFigura").style.display="";
          palabrasDuelo=lista;resultadosAh=[];n=0;puntos=0;usadas=[];colaRemota=[];fase="girando";$("#ahPanel").hidden=true;siguientePalabra();};
        const local=window.GYA_RU?"ru":enIdioma()?"en":"es";
        if(soyHost)rondaEquipoAh();
        else Duelo.onRondaRecibida(d=>{if(Array.isArray(d?.palabras)&&d.palabras.length===AHORCADO_CONFIG.palabras)ahEquipoArr?.(d.palabras,["es","en","ru"].includes(d.idioma)?d.idioma:local);});
      }});
  }
  async function rondaEquipoAh(){
    if(!equipoAh||yo!=="host"||!ahEquipoArr)return;
    const local=window.GYA_RU?"ru":enIdioma()?"en":"es";idiomaAH=local;
    if(local!=="es"&&!await cargarEn())return;
    const lista=[];for(let i=0;i<AHORCADO_CONFIG.palabras;i++)lista.push(elegirPalabra(lista));
    Duelo.enviarRonda({palabras:lista,modo:"equipo",idioma:local});ahEquipoArr(lista,local);
  }
  const OPCIONES_AMIGO=[["🤝 Jugá colaborativo con tu amigo",()=>iniciarEquipo(),"ahorcado-colab"],["⚔️ Contra un amigo · Por turnos",()=>iniciarDuelo("turnos")],["⚔️ Contra un amigo · Carrera",()=>iniciarDuelo("carrera")]];
  function terminar(){
    if(!duelo||equipoAh)window.GYAAds?.complete("ahorcado-rioplatense");
    if(equipoAh){
      fase="fin";datos.mejor=Math.max(datos.mejor,puntos);guardar();hud();
      const ok=resultadosAh.filter(r=>r.gano).length;
      panel(gyaT("¡Terminaron juntos! 🤝","You finished together! 🤝"),gyaT("Entre los dos: "+puntos+" puntos · "+ok+" de "+resultadosAh.length+" palabras.","Together: "+puntos+" points · "+ok+" of "+resultadosAh.length+" words."),
        [yo==="host"?[gyaT("🤝 Otra partida juntos","🤝 Play again together"),()=>rondaEquipoAh()]:[gyaT("⏳ Esperá a que ","⏳ Wait for ")+nombreRival()+gyaT(" arranque otra"," to start another"),()=>{}],
         [gyaT("⟵ Salir del equipo","⟵ Leave the team"),()=>{equipoAh=false;duelo=false;abrir(raiz.parentElement);}]],ok>=3?"gano":"perdio");
      if(window.CompartirResultado)$("#ahPanel .sf-acciones").appendChild(CompartirResultado.boton(()=>({juego:gyaT("El Ahorcado","Hangman"),logo:ARTE("logo"),archivo:"el-ahorcado",
        titulo:gyaT("EN EQUIPO: "+ok+" DE "+resultadosAh.length,"AS A TEAM: "+ok+" OF "+resultadosAh.length),sub:puntos+gyaT(" puntos entre los dos"," points together"),
        lado:resultadosAh.map(r=>({emoji:r.gano?"✅":"💀",texto:r.p,estado:r.gano?"ok":"mal"})),ladoTitulo:gyaT("Las palabras","The words"),
        texto:gyaT("🪢 El Ahorcado en equipo · "+ok+" palabras · "+puntos+" puntos.","🪢 Hangman as a team · "+ok+" words · "+puntos+" points.")})));
      return;
    }
    if(duelo){
      datos.mejor=Math.max(datos.mejor,puntos);guardar();hud();
      const valor=turnos?ganadas[yo]:puntos;
      Duelo.enviarFinal({valor});
      Duelo.mostrarResultado({valor},{etiqueta:gyaEn()?(turnos?"words won (out of "+AHORCADO_CONFIG.palabras+")":"game points"):(turnos?"palabras ganadas (de "+AHORCADO_CONFIG.palabras+")":"puntos de la partida"),onVolver:()=>{duelo=false;turnos=false;abrir(raiz.parentElement);}});
      return;
    }
    const record=puntos>0&&puntos>datos.mejor;
    fase="fin";datos.mejor=Math.max(datos.mejor,puntos);guardar();hud();
    panel(enIdioma()?"Game over!":"¡Se terminó!",enIdioma()?"Points: "+puntos+". Best: "+datos.mejor+".":"Puntos: "+puntos+". Mejor: "+datos.mejor+".",[[enIdioma()?"Play again":"Jugar de nuevo",iniciar],...OPCIONES_AMIGO],record?"record":puntos>0?"gano":"perdio");
    if(window.CompartirResultado){const ok=resultadosAh.filter(r=>r.gano).length;$("#ahPanel .sf-acciones").appendChild(CompartirResultado.boton(()=>({juego:gyaT("El Ahorcado","Hangman"),logo:ARTE("logo"),archivo:"el-ahorcado",
      titulo:enIdioma()?(record?"NEW RECORD!":ok+" OF "+resultadosAh.length+" WORDS"):record?"¡NUEVO RÉCORD!":ok+" DE "+resultadosAh.length+" PALABRAS",sub:puntos+gyaT(" puntos · Mejor: "," points · Best: ")+datos.mejor,
      captura:[{el:"#ahFigura",factor:2.2},{el:"#ahPregunta"},{el:"#ahPalabra",factor:1.15}],anchoTablero:620,
      ladoTitulo:gyaT("Las que tocaron","Your words"),lado:resultadosAh.map(r=>({emoji:r.gano?"✅":"💀",texto:r.p,estado:r.gano?"ok":"mal"})),
      texto:gyaEn()?"🪢 Hangman · "+ok+" words · "+puntos+" points.":"🪢 El Ahorcado · "+ok+" palabras · "+puntos+" puntos."})));}
  }
  function quitarTildes(s){if(window.GYA_RU)return s.replace(/ё/g,"е").replace(/Ё/g,"Е");return s.normalize("NFD").split("").filter(ch=>{const n=ch.charCodeAt(0);return n<0x300||n>0x36f;}).join("");}
  function tecla(key,evento){
    if(!raiz||document.hidden||fase!=="jugando")return;
    if(evento&&(evento.ctrlKey||evento.metaKey||evento.altKey))return;
    const c=quitarTildes(key).toUpperCase();
    if(c.length===1&&LETRAS().includes(c))tocarLetra(c);
  }
  /* Todos los dibujos del juego se bajan y decodifican al abrir, y quedan guardados en memoria:
     antes la casilla con letra (casilla_ok) recién se pedía con el primer acierto y, después
     de mucho rato quieto, se veía vacía/oscura un momento hasta cargar. */
  const PRECARGA=["casilla","casilla_ok","horca","personaje","pista","vida","vida_perdida","gano","perdio","record","ruleta","logo"];let precargadas=[];
  function precargar(){if(precargadas.length)return;precargadas=PRECARGA.map(n=>{const i=new Image();i.decoding="async";i.src=ARTE(n);try{i.decode().catch(()=>{});}catch(e){}return i;});}
  function abrir(contenedor){if(enIdioma()&&typeof AHORCADO_DATOS_EN==="undefined"){cargarEn().then(()=>{if(contenedor.isConnected)abrirJuego(contenedor);});return;}abrirJuego(contenedor);}
  function abrirJuego(contenedor){
    salir();fase="inicio";precargar();
    raiz=document.createElement("div");raiz.className="ah-game";
    raiz.innerHTML='<button type="button" class="ext-volver" id="ahVolver">⟵ Extensiones</button>'
      +'<div class="ah-titulo ah-titulo-arte"><h2 class="ah-logo-h"><img class="ah-logo" src="'+ARTE("logo")+'" alt="Ahorcado Rioplatense" draggable="false"></h2><p>La ruleta elige la categoría, vos adiviná la palabra.</p></div>'
      +'<div class="sf-hud"><div><small>'+gyaT("Palabra","Word")+'</small><b id="ahN">0/'+AHORCADO_CONFIG.palabras+'</b></div><div><small>'+gyaT("Puntos","Points")+'</small><b id="ahPt">0</b></div><div><small>'+gyaT("Mejor","Best")+'</small><b id="ahMejor">'+datos.mejor+'</b></div></div>'
      +'<div class="ah-cat-titulo" id="ahCatTitulo"></div>'
      +'<div class="ah-top"><div class="ah-rueda-wrap" id="ahRuedaWrap"><div class="ah-rueda" id="ahRueda"></div><div class="ah-hub"></div></div>'
      +'<div class="ah-figura" id="ahFigura" role="img" aria-label="'+gyaT("Muñeco del ahorcado","Hangman figure")+'"><img src="'+ARTE("horca")+'" alt="" draggable="false"><svg viewBox="0 0 315 309" aria-hidden="true"><path d="M245 50V76" stroke="#C99A5B" stroke-width="7" stroke-linecap="round"/><g stroke="#F5B301" stroke-width="9" stroke-linecap="round" fill="none"><circle id="p0" cx="245" cy="98" r="22"/><path id="p1" d="M245 120V185"/><path id="p2" d="M245 138L210 168"/><path id="p3" d="M245 138L280 168"/><path id="p4" d="M245 185L215 235"/><path id="p5" d="M245 185L275 235"/></g></svg></div>'
      +'<div class="ah-duo" id="ahDuo" hidden><div class="ah-mini" id="ahMiniYo"><small>Vos</small>'+miniSVG("#F5B301")+'</div><div class="ah-mini" id="ahMiniRival"><small>Rival</small>'+miniSVG("#E5197C")+'</div></div></div>'
      +'<div class="ah-pregunta" id="ahPregunta"></div>'
      +'<div class="ah-palabra" id="ahPalabra"></div>'
      +'<div class="ah-feedback" id="ahFeedback"></div>'
      +'<div class="ah-teclado" id="ahTeclado"></div>'
      +'<button type="button" class="ah-siguiente" id="ahSiguiente" hidden>Siguiente palabra ▶</button>'
      +'<div class="sf-panel-capa" id="ahPanel" hidden></div>';
    contenedor.appendChild(raiz);{const rz=raiz;window.GyaBarraInvitar?.(raiz,{equipo:()=>iniciarEquipo(),duelo:()=>iniciarDuelo("turnos"),oculto:()=>!!(equipoAh||duelo),vivo:()=>raiz===rz});}
    $("#ahVolver").onclick=()=>Extensiones.abrirLobby();
    construirRueda();construirTeclado();
    $("#ahTeclado").addEventListener("click",e=>{const l=e.target?.dataset?.l;if(l)tocarLetra(l);});
    $("#ahSiguiente").addEventListener("click",siguientePalabra);
    addEventListener("resize",posicionarRueda);
    document.addEventListener("visibilitychange",visibilidad);iniciarMusicaJuego();
    hud();
    panel(enIdioma()?"Hangman":"Ahorcado Rioplatense",enIdioma()?"The wheel picks the category and you guess the word before the figure is complete. Best: "+datos.mejor+" points.":"La ruleta elige la categoría y vos adiviná la palabra antes de completar el muñeco. Mejor: "+datos.mejor+" puntos.",
      [["Jugar",iniciar],...OPCIONES_AMIGO],"personaje");
  }
  function salir(){
    limpiarVistaLigaAH();
    removeEventListener("resize",posicionarRueda);
    document.removeEventListener("visibilitychange",visibilidad);detenerMusicaJuego();
    if(typeof Duelo!=="undefined")Duelo.salir();
    duelo=false;idiomaAH=null;turnos=false;equipoAh=false;ahEquipoArr=null;colaRemota=[];palabrasDuelo=null;raiz=null;fase="inicio";
  }
  return{listoLiga:()=>!!raiz&&(!enIdioma()||typeof AHORCADO_DATOS_EN!=="undefined"),duelo:()=>iniciarDuelo("carrera"),abrir,salir,tecla,mejorPuntaje:()=>cargar().mejor};
})();
window.AhorcadoRioplatense=AhorcadoRioplatense;
