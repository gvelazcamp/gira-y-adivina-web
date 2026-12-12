/* Memoria en Giro: pares contra reloj, sin gastar monedas ni vidas. */
const MEMORIA_GIRO_SIMBOLOS=["🌟","🦋","🍓","🐚","🌈","🎈","🍋","🐝","🪁","🌻","🐬","🍀","🧩","🦊","🍄","🪐","🐸","🎸","⚓","🍒"];
const MEMORIA_GIRO_NIVELES={
  1:{pares:3,columnas:3,segundos:45,vista:3.5,vistaGiro:2.5,giro:18},
  2:{pares:4,columnas:4,segundos:50,vista:3.8,vistaGiro:2.8,giro:16},
  3:{pares:6,columnas:4,segundos:65,vista:4.5,vistaGiro:3,giro:15},
  4:{pares:8,columnas:4,segundos:80,vista:5,vistaGiro:3.2,giro:14}
};
const MEMORIA_GIRO_GIROS=3;
const MemoriaEnGiro=(()=>{
  const gyaT=(es,en)=>window.GyaGameT?.(es,en)??window.gyaT(es,en);
  const CLAVE="gya_memoria_en_giro";
  const azar=n=>Math.floor(Math.random()*n);
  /* Dibujos en assets/memoria-giro/ (hoja de ChatGPT recortada). */
  const ARTE=n=>"assets/memoria-giro/"+n+".webp",ico=n=>'<img class="mgx-ico" src="'+ARTE(n)+'" alt="" draggable="false">';
  const ponerHtml=(el,html)=>{if(el.dataset.h!==html){el.dataset.h=html;el.innerHTML=html;}};   /* el HUD corre 20 veces por segundo: solo se redibuja si cambió */
  let datos=cargar(),raiz=null,cartas=[],config=null,nivel=1,puntos=0,pares=0,racha=0,fallos=0,girosRestantes=MEMORIA_GIRO_GIROS;
  let fase="inicio",primera=null,segunda=null,tiempoMs=0,vistaMs=0,falloMs=0,giroMs=0,animacionMs=0,recuerdoMs=0;
  let intervalo=null,ultimoTic=0,mensaje="",duelo=false;
  /* En equipo (12/12/2026): un solo tablero para los dos. Cada uno da vuelta sus cartas, pero los pares
     encontrados, el reloj, los puntos y los giros los lleva el anfitrión y los reparte (así las cartas
     quedan en el mismo lugar en los dos celulares). */
  let soUsadaMg=false;let eqMg=null;
  const compaMg=()=>(typeof Duelo!=="undefined"&&Duelo.rivalActual?.()?.nombre)||gyaT("Tu compañero","Your teammate");
  function avisarMg(fin){if(!eqMg?.host||!config)return;if(fin)eqMg.fin=fin;try{Duelo.enviarProgreso({t:"mg-eq",k:eqMg.k,ord:cartas.map(c=>c.id),enc:cartas.filter(c=>c.encontrada).map(c=>c.id),ms:Math.round(tiempoMs),pts:puntos,gr:girosRestantes,fin:eqMg.fin||null});}catch(e){}}
  function recibirMg(m){
    if(!eqMg||!raiz||!config||!m)return;
    if(eqMg.host){
      if(m.t!=="mg-acc"||m.k!==eqMg.k||fase==="ganado"||fase==="perdido")return;
      if(m.err){tiempoMs=Math.max(0,tiempoMs-3000);avisar(compaMg()+gyaT(" se equivocó · −3 s"," missed · −3 s"));}
      else if(Number.isInteger(m.par)){const cs=cartas.filter(c=>c.par===m.par&&!c.encontrada);
        if(cs.length===2){cs.forEach(c=>c.encontrada=true);if(primera!==null&&cartas[primera].encontrada)primera=null;pares++;racha++;puntos+=60+racha*15;sonarPar();avisar("🤝 "+compaMg()+gyaT(" encontró un par"," found a pair"));pintarCartas();if(pares===config.pares){terminar(true);return;}}}
      avisarMg();return;
    }
    if(m.t!=="mg-eq"||m.k!==eqMg.k||fase==="ganado"||fase==="perdido")return;
    const porId=new Map(cartas.map(c=>[c.id,c]));
    if(!Array.isArray(m.ord)||m.ord.length!==cartas.length||!m.ord.every(id=>porId.has(id)))return;
    const enc=new Set(Array.isArray(m.enc)?m.enc:[]),cambio=m.ord.some((id,i)=>cartas[i].id!==id);
    if(cambio){cartas=m.ord.map(id=>porId.get(id));primera=null;segunda=null;}
    let nuevo=false;cartas.forEach(c=>{if(enc.has(c.id)&&!c.encontrada){c.encontrada=true;nuevo=true;}});
    if(primera!==null&&cartas[primera]?.encontrada)primera=null;
    pares=cartas.filter(c=>c.encontrada).length/2;if(Number.isFinite(m.ms))tiempoMs=m.ms;puntos=Number(m.pts)||0;girosRestantes=Number(m.gr)||0;
    if(m.fin){terminar(!!m.fin.g,true);return;}
    if(cambio&&fase!=="vista"){recuerdoMs=config.vistaGiro*1000;fase="recuerdo";avisar(gyaT("¡Giro! Miren dónde quedaron las cartas pendientes.","Spin! Memorize where the unmatched cards went."));dibujarTablero();}
    else if(nuevo){avisar("🤝 "+compaMg()+gyaT(" encontró un par"," found a pair"));sonarPar();pintarCartas();}
    else actualizarHud();
  }
  function rondaMg(){if(!eqMg?.host||!raiz)return;eqMg.fin=null;eqMg.k=Math.random().toString(36).slice(2,8);config=configNivel(nivel);nuevasCartas();Duelo.enviarRonda({cartas,nivel,k:eqMg.k,eq:1});arrancarRonda();avisarMg();}
  function iniciarEquipoMg(){
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby("Memoria en Giro","memoria-colab",{titulo:gyaT("Jugar en equipo","Play as a team"),sub:gyaT("Un tablero · Entre los dos","One board · Together"),frase:gyaT("te invita a jugar en equipo","invites you to play as a team"),
      detalle:gyaT("🤝 <b>EN EQUIPO</b>: los dos juegan <b>el mismo tablero</b>, cada uno en su celular. Los pares que encuentra uno <b>quedan fijos en el otro</b> y el reloj es de los dos. Repártanse las cartas por el 💬 chat.","🤝 <b>AS A TEAM</b>: you both play <b>the same board</b>, each on your own phone. Pairs one finds <b>stay matched for the other</b> and the timer is shared. Split the cards using the 💬 chat."),
      onListo:soyHost=>{
        if(!raiz)return;
        duelo=false;if(eqMg)clearInterval(eqMg.latido);eqMg={host:soyHost,fin:null,k:""};eqMg.latido=setInterval(()=>avisarMg(),1000);
        Duelo.mostrarBadge();try{Duelo.activarChat();}catch(e){}Duelo.actualizarBadge("🤝 "+gyaT("juntos","together"));
        Duelo.onProgresoRival(recibirMg);
        try{Duelo.onRivalSeFue(()=>{if(eqMg&&typeof mostrarToast==="function")mostrarToast("👋",compaMg()+gyaT(" salió del equipo"," left the team"));});}catch(e){}
        if(soyHost){nivel=1;puntos=0;rondaMg();}
        else Duelo.onRondaRecibida(d=>{if(Array.isArray(d?.cartas)&&d.cartas.length>=6&&typeof d.k==="string"){eqMg.k=d.k;nivel=Number(d.nivel)||1;config=configNivel(nivel);cartas=d.cartas.map(c=>({...c,encontrada:false}));arrancarRonda();}});
      }});
  }
  function salirEqMg(){if(eqMg)clearInterval(eqMg.latido);eqMg=null;try{Duelo.salir();}catch(e){}}
  let audioMusica=null;
  function iniciarMusicaJuego(){
    try{
      if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;
      if(!audioMusica){audioMusica=new Audio("assets/audio/memoria-en-giro-musica.mp3");audioMusica.loop=true;audioMusica.volume=.28;}
      if(audioMusica.paused)audioMusica.play().catch(()=>{});
    }catch(e){}
  }
  function detenerMusicaJuego(){try{if(audioMusica&&!audioMusica.paused)audioMusica.pause();}catch(e){}}

  function cargar(){
    try{const d=JSON.parse(localStorage.getItem(CLAVE)||"null");if(d&&typeof d==="object")return{
      mejor:Math.max(0,Number(d.mejor)||0),nivelMax:Math.max(1,Number(d.nivelMax)||1),
      ganadas:Math.max(0,Number(d.ganadas)||0)
    };}catch(e){}
    return{mejor:0,nivelMax:1,ganadas:0};
  }
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(datos));}catch(e){}}
  function mejorPuntaje(){return datos.mejor;}
  function configNivel(n){
    if(MEMORIA_GIRO_NIVELES[n])return MEMORIA_GIRO_NIVELES[n];
    const paso=n-4;
    return{pares:8,columnas:4,segundos:Math.max(55,80-paso*3),vista:Math.max(3.5,5-paso*.2),vistaGiro:3.2,giro:Math.max(9,14-paso)};
  }
  function mezclar(lista){
    const copia=[...lista];for(let i=copia.length-1;i>0;i--){const j=azar(i+1);[copia[i],copia[j]]=[copia[j],copia[i]];}return copia;
  }
  function nuevasCartas(){
    const elegidos=mezclar(MEMORIA_GIRO_SIMBOLOS).slice(0,config.pares);
    cartas=mezclar(elegidos.flatMap((simbolo,par)=>[
      {id:par*2,simbolo,par,encontrada:false},{id:par*2+1,simbolo,par,encontrada:false}
    ]));
  }
  function sonar(f,d=.1,vol=.06){if(typeof bip==="function")bip(f,d,"sine",vol);}
  function sonarPar(){sonar(590,.1,.07);setTimeout(()=>{if(raiz)sonar(790,.16,.07);},100);}
  function avisar(texto){mensaje=texto;if(raiz)raiz.querySelector("#mgMensaje").textContent=texto;}
  function puedeGirar(){return girosRestantes>0&&cartas.filter(c=>!c.encontrada).length>=4;}
  function actualizarHud(){
    if(!raiz||!config)return;
    raiz.querySelector("#mgNivel").textContent=nivel;
    raiz.querySelector("#mgPares").textContent=pares+"/"+config.pares;
    raiz.querySelector("#mgPuntos").textContent=puntos;
    raiz.querySelector("#mgTiempo").textContent=Math.max(0,Math.ceil(tiempoMs/1000));
    raiz.querySelector("#mgTiempoBarra").style.width=Math.max(0,tiempoMs/(config.segundos*1000)*100)+"%";
    ponerHtml(raiz.querySelector("#mgFallas"),gyaT("Fallos: ","Mistakes: ")+fallos+" · "+ico("giro")+girosRestantes+gyaT(" giros con pista"," hint spins")+(racha>1?" · "+ico("racha")+racha+gyaT(" pares seguidos"," pairs in a row"):""));
    const giroTexto=raiz.querySelector("#mgGiroTexto");
    if(fase==="vista")ponerHtml(giroTexto,ico("ojo")+"Memorizá: las cartas se tapan en "+Math.max(1,Math.ceil(vistaMs/1000))+" s");
    else if(fase==="giro")ponerHtml(giroTexto,ico("giro")+"¡Giran solo las cartas pendientes!");
    else if(fase==="recuerdo")ponerHtml(giroTexto,ico("ojo")+"Nueva oportunidad: memorizá en "+Math.max(1,Math.ceil(recuerdoMs/1000))+" s");
    else if(fase==="juego"||fase==="fallo")ponerHtml(giroTexto,puedeGirar()?"Próximo giro en "+Math.max(0,Math.ceil(giroMs/1000))+" s":girosRestantes?"Queda un par: el tablero ya no gira":"Sin más giros: el tablero queda quieto");
    else ponerHtml(giroTexto,"Encontrá todos los pares");
    raiz.querySelector("#mgGiroBarra").style.width=(fase==="juego"||fase==="fallo"?puedeGirar()?Math.max(0,giroMs/(config.giro*1000)*100):0:100)+"%";
  }
  function pintarCartas(){
    if(!raiz)return;
    [...raiz.querySelectorAll("#mgTablero .mg-carta")].forEach((boton,i)=>{
      const carta=cartas[i],abierta=fase==="vista"||fase==="recuerdo"||carta.encontrada||i===primera||i===segunda;
      boton.classList.toggle("abierta",abierta);
      boton.classList.toggle("encontrada",carta.encontrada);
      boton.classList.toggle("girando",fase==="giro"&&!carta.encontrada);
      boton.disabled=fase!=="juego"||carta.encontrada||i===primera;
      boton.setAttribute("aria-label",carta.encontrada?"Pareja encontrada: "+carta.simbolo:abierta?"Carta "+(i+1)+": "+carta.simbolo:"Carta "+(i+1)+" tapada");
    });
    actualizarHud();
  }
  function dibujarTablero(){
    const tablero=raiz.querySelector("#mgTablero");tablero.replaceChildren();
    tablero.style.setProperty("--mg-columnas",config.columnas);
    cartas.forEach((carta,i)=>{
      const boton=document.createElement("button");boton.type="button";boton.className="mg-carta";
      boton.dataset.id=String(carta.id);
      const interior=document.createElement("span");interior.className="mg-carta-interior";
      const dorso=document.createElement("span");dorso.className="mg-carta-dorso";dorso.setAttribute("aria-hidden","true");
      const cara=document.createElement("span");cara.className="mg-carta-cara";cara.textContent=carta.simbolo;cara.setAttribute("aria-hidden","true");
      interior.append(dorso,cara);boton.appendChild(interior);boton.onclick=()=>elegir(i);tablero.appendChild(boton);
    });
    pintarCartas();
  }
  function panel(titulo,detalle,botonTexto,accion,alternativas,dibujo){
    const capa=raiz.querySelector("#mgPanel");capa.replaceChildren();capa.hidden=false;
    const tarjeta=document.createElement("div");tarjeta.className="mg-panel";
    if(dibujo){const im=document.createElement("img");im.className="mgx-panel-dibujo";im.src=ARTE(dibujo);im.alt="";im.draggable=false;tarjeta.appendChild(im);}
    const h=document.createElement("h3");h.textContent=titulo;
    const p=document.createElement("p");p.textContent=window.GyaGameLocale?.text(detalle)??detalle;
    const b=document.createElement("button");b.type="button";b.className="mg-principal";b.textContent=botonTexto;b.onclick=accion;
    tarjeta.append(h,p,b);
    (Array.isArray(alternativas)?alternativas:[alternativas]).forEach(alt=>{if(!alt)return;const otro=document.createElement("button");otro.type="button";otro.textContent=alt.texto;if(alt.eq)otro.dataset.equipo=alt.eq;otro.onclick=alt.accion;tarjeta.appendChild(otro);});
    capa.appendChild(tarjeta);
  }
  function comenzar(){if(window.Fichas&&!Fichas.usar("memoria-en-giro",comenzar))return;soUsadaMg=false;if(eqMg)salirEqMg();duelo=false;config=configNivel(nivel);nuevasCartas();arrancarRonda();}
  function arrancarRonda(){
    pares=0;racha=0;fallos=0;girosRestantes=MEMORIA_GIRO_GIROS;
    primera=null;segunda=null;tiempoMs=config.segundos*1000;vistaMs=config.vista*1000;
    falloMs=0;giroMs=config.giro*1000;animacionMs=0;recuerdoMs=0;fase="vista";ultimoTic=performance.now();
    raiz.querySelector("#mgPanel").hidden=true;
    raiz.closest(".ext-shell")?.scrollTo(0,0);
    avisar("Mirá bien dónde está cada símbolo. El reloj empieza cuando se tapen.");
    dibujarTablero();
    if(duelo){
      Duelo.mostrarBadge();Duelo.actualizarBadge("0/"+config.pares);
      Duelo.onProgresoRival(p=>Duelo.actualizarBadge(p.pares+"/"+p.total));
    }
  }
  function iniciarDuelo(){
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby("Memoria en Giro","memoria",{onListo:(soyHost)=>{
      duelo=true;config=configNivel(nivel);
      if(soyHost){nuevasCartas();Duelo.enviarRonda({cartas,nivel});arrancarRonda();}
      else Duelo.onRondaRecibida(datos=>{nivel=datos.nivel;config=configNivel(nivel);cartas=datos.cartas;arrancarRonda();});
    }});
  }
  function terminar(gano,remoto){
    if(fase==="ganado"||fase==="perdido")return;
    if(eqMg){
      const ph=puntos;fase=gano?"ganado":"perdido";primera=null;segunda=null;
      if(!remoto){if(gano)puntos+=Math.ceil(tiempoMs/1000)*4;else puntos=0;avisarMg({g:gano?1:0});}else puntos=ph;
      if(gano){datos.mejor=Math.max(datos.mejor,puntos);datos.nivelMax=Math.max(datos.nivelMax,nivel+1);guardar();nivel++;if(typeof sonarSFX==="function")sonarSFX("festejo");}
      pintarCartas();window.GYAAds?.complete("memoria-en-giro");
      panel(gano?gyaT("¡Todos los pares juntos! 🤝","All pairs together! 🤝"):gyaT("Se terminó el tiempo","Time’s up"),(gano?"":gyaT("Encontraron ","You found ")+pares+gyaT(" de "," of ")+config.pares+gyaT(" pares. "," pairs. "))+puntos+gyaT(" puntos entre los dos."," points together."),
        eqMg.host?(gano?gyaT("🤝 Siguiente nivel juntos","🤝 Next level together"):gyaT("🤝 Otra ronda juntos","🤝 Another round together")):gyaT("⏳ Esperá a que ","⏳ Wait for ")+compaMg()+gyaT(" siga"," to continue"),eqMg.host?rondaMg:()=>{},
        [{texto:gyaT("⟵ Salir del equipo","⟵ Leave the team"),accion:()=>{salirEqMg();abrir(raiz.parentElement);}}],gano?"pares":"tiempo");
      return;
    }
    const puntosPrevios=puntos;fase=gano?"ganado":"perdido";if(!duelo)window.GYAAds?.complete("memoria-en-giro");primera=null;segunda=null;
    if(gano){
      const bonus=Math.ceil(tiempoMs/1000)*4;puntos+=bonus;
      datos.mejor=Math.max(datos.mejor,puntos);datos.nivelMax=Math.max(datos.nivelMax,nivel+1);datos.ganadas++;guardar();
      if(typeof sonarSFX==="function")sonarSFX("festejo");else sonar(1000,.25);
      if(typeof vibrar==="function")vibrar([35,45,60]);
      pintarCartas();
      if(duelo){Duelo.enviarFinal({valor:puntos});Duelo.mostrarResultado({valor:puntos},{etiqueta:"puntos · encontró todos los pares",onVolver:()=>{duelo=false;abrir(raiz.parentElement);}});return;}
      nivel++;
      panel(gyaT("¡Todos los pares!","All pairs found!"),"+"+bonus+gyaT(" puntos por el tiempo que sobró. Total: "," points for time left. Total: ")+puntos+gyaT(" · mejor marca: "," · best: ")+datos.mejor+gyaT(". Las cartas que encontraste quedaron a salvo en los giros.",". Your matched cards stayed safe during spins."),gyaT("Siguiente nivel","Next level"),comenzar,null,"pares");
    }else{
      puntos=0;racha=0;if(typeof vibrar==="function")vibrar(85);
      pintarCartas();
      if(duelo){Duelo.enviarFinal({valor:puntos});Duelo.mostrarResultado({valor:puntos},{etiqueta:"puntos · "+pares+" de "+config.pares+" pares",onVolver:()=>{duelo=false;abrir(raiz.parentElement);}});return;}
      panel(gyaT("Se terminó el tiempo","Time’s up"),gyaT("Encontraste ","You found ")+pares+gyaT(" de "," of ")+config.pares+gyaT(" pares. Se cortó la racha"," pairs. Your streak ended")+(puntosPrevios?gyaT(" y perdiste "," and you lost ")+puntosPrevios+gyaT(" puntos de esta partida"," points from this match"):"")+gyaT(". Mejor marca: ",". Best: ")+datos.mejor+".",gyaT("Otra ronda del nivel ","Another round at level ")+nivel,comenzar,null,"tiempo");
    }
    if(window.CompartirResultado){const nv=gano?nivel-1:nivel,vistos=new Map();cartas.forEach(c=>{if(!vistos.has(c.par))vistos.set(c.par,c);});raiz.querySelector("#mgPanel .mg-panel")?.appendChild(CompartirResultado.boton(()=>({juego:"Memoria en Giro",logo:ARTE("logo"),archivo:"memoria-en-giro",
      titulo:gano?"¡TODOS LOS PARES!":pares+" DE "+config.pares+" PARES",sub:"Nivel "+nv+" · "+(gano?puntos+" puntos":"se terminó el tiempo"),
      cifras:[["🃏",pares+"/"+config.pares,"pares"],["⭐",gano?puntos:datos.mejor,gano?"puntos":"mejor"],["⏱",Math.ceil(Math.max(0,tiempoMs)/1000)+"s",gano?"me sobró":"tiempo"]],
      captura:{el:"#mgTablero"},
      filas:[...vistos.values()].map(c=>({emoji:c.simbolo,texto:c.encontrada?"Par encontrado":"Me faltó este par",estado:c.encontrada?"ok":"mal"})),
      texto:"🃏 Memoria en Giro · nivel "+nv+" · "+pares+"/"+config.pares+" pares."})));}
  }
  function elegir(i){
    if(fase!=="juego"||cartas[i].encontrada||i===primera)return;
    if(primera===null){primera=i;sonar(450,.06,.04);pintarCartas();return;}
    segunda=i;pintarCartas();
    if(cartas[primera].par===cartas[segunda].par){
      const parId=cartas[primera].par;
      cartas[primera].encontrada=true;cartas[segunda].encontrada=true;
      pares++;racha++;const premio=60+racha*15;puntos+=premio;
      primera=null;segunda=null;sonarPar();
      avisar(gyaT("¡Par encontrado! +","Pair found! +")+premio+gyaT(" puntos"," points")+(racha>1?gyaT(" · racha de "," · streak of ")+racha:""));
      if(duelo)Duelo.enviarProgreso({pares,total:config.pares});
      if(eqMg){if(eqMg.host)avisarMg();else try{Duelo.enviarProgreso({t:"mg-acc",k:eqMg.k,par:parId});}catch(e){}}
      if(pares===config.pares&&!(eqMg&&!eqMg.host)){terminar(true);return;}
      pintarCartas();
    }else{
      fase="fallo";fallos++;racha=0;falloMs=850;tiempoMs=Math.max(0,tiempoMs-3000);
      if(eqMg){if(eqMg.host)avisarMg();else try{Duelo.enviarProgreso({t:"mg-acc",k:eqMg.k,err:1});}catch(e){}}
      if(typeof vibrar==="function")vibrar(60);
      avisar("No son iguales. −3 segundos. "+(puedeGirar()?"Mirá bien antes del próximo giro.":"Probá otra pareja."));
      pintarCartas();
    }
  }
  function iniciarGiro(){
    if(!puedeGirar())return;
    fase="giro";girosRestantes--;primera=null;segunda=null;animacionMs=850;
    avisar("¡Giro! Solo se mueven las cartas pendientes. Después podrás verlas otra vez.");
    pintarCartas();sonar(500,.12,.05);
  }
  function terminarGiro(){
    const indices=cartas.map((c,i)=>c.encontrada?-1:i).filter(i=>i>=0);
    const anteriores=indices.map(i=>cartas[i]);let nuevas=mezclar(anteriores);
    if(nuevas.length>1&&nuevas.every((c,i)=>c.id===anteriores[i].id))nuevas.push(nuevas.shift());
    indices.forEach((i,j)=>{cartas[i]=nuevas[j];});
    giroMs=config.giro*1000;recuerdoMs=config.vistaGiro*1000;fase="recuerdo";
    avisar(gyaT("Mirá de nuevo dónde quedaron las cartas pendientes. Te quedan ","Memorize the new positions of unmatched cards. You have ")+girosRestantes+gyaT(" giros con pista."," hint spins left."));
    dibujarTablero();if(eqMg?.host)avisarMg();
  }
  function tic(){
    const ahora=performance.now(),paso=Math.max(0,ahora-ultimoTic);ultimoTic=ahora;
    if(!raiz||document.hidden)return;
    if(fase==="vista"){
      vistaMs-=paso;
      if(vistaMs<=0){vistaMs=0;fase="juego";avisar("Encontrá 2 cartas iguales. Las parejas encontradas quedan fijas.");pintarCartas();}
    }else if(fase==="juego"||fase==="fallo"){
      tiempoMs=Math.max(0,tiempoMs-paso);if(puedeGirar())giroMs-=paso;
      if(fase==="fallo"){
        falloMs-=paso;
        if(falloMs<=0){primera=null;segunda=null;fase="juego";pintarCartas();}
      }
      if(tiempoMs<=0){if(eqMg&&!eqMg.host)return;
        if(!eqMg&&!duelo&&!soUsadaMg&&window.SegundaOportunidad){
          soUsadaMg=true;fase="pausa-so";const cfg=config;
          SegundaOportunidad.ofrecer(gyaT("Se terminó el tiempo. ¿Querés <b>20 segundos más</b> para encontrar los pares?","Time's up. Want <b>20 more seconds</b> to find the pairs?"),
            ()=>{if(config!==cfg||fase!=="pausa-so")return;tiempoMs=20000;primera=null;segunda=null;fase="juego";pintarCartas();},
            ()=>{if(config!==cfg||fase!=="pausa-so")return;fase="juego";terminar(false);});
          return;
        }
        terminar(false);return;}
      if(fase==="juego"&&primera===null&&giroMs<=0&&puedeGirar()&&!(eqMg&&!eqMg.host))iniciarGiro();
    }else if(fase==="giro"){
      animacionMs-=paso;if(animacionMs<=0)terminarGiro();
    }else if(fase==="recuerdo"){
      recuerdoMs-=paso;
      if(recuerdoMs<=0){recuerdoMs=0;fase="juego";avisar("Elegí una pareja. Las cartas encontradas siguen en su lugar.");pintarCartas();}
    }
    actualizarHud();
  }
  function visibilidad(){if(document.hidden)detenerMusicaJuego();else iniciarMusicaJuego();ultimoTic=performance.now();}
  function abrir(contenedor){
    salir();datos=cargar();nivel=datos.nivelMax;puntos=0;
    raiz=document.createElement("div");raiz.className="mg-game";
    raiz.innerHTML='<button type="button" class="ext-volver" id="mgVolver">⟵ Extensiones</button><div class="mg-titulo mgx-titulo"><h2 class="mgx-logo-h"><img class="mgx-logo" src="'+ARTE("logo")+'" alt="Memoria en Giro" draggable="false"></h2><p>Recordá los símbolos y encontrá sus parejas.</p></div><div class="mg-hud"><div><small>Nivel</small><b id="mgNivel">1</b></div><div><small>Pares</small><b id="mgPares">0/3</b></div><div><small>Puntos</small><b id="mgPuntos">0</b></div><div><small>'+ico("reloj")+'Tiempo</small><b id="mgTiempo">45</b></div></div><div class="mg-bar"><i id="mgTiempoBarra"></i></div><p class="mg-fallas" id="mgFallas"></p><div class="mg-tablero" id="mgTablero" aria-label="Tablero de cartas"></div><p class="mg-mensaje" id="mgMensaje" role="status" aria-live="polite"></p><p class="mg-giro-texto" id="mgGiroTexto"></p><div class="mg-bar giro"><i id="mgGiroBarra"></i></div><div class="mg-panel-capa" id="mgPanel"></div>';
    contenedor.appendChild(raiz);{const rz=raiz;window.GyaBarraInvitar?.(raiz,{equipo:()=>iniciarEquipoMg(),duelo:()=>iniciarDuelo(),oculto:()=>!!(eqMg||duelo),vivo:()=>raiz===rz});}raiz.querySelector("#mgVolver").onclick=()=>Extensiones.abrirLobby();ultimoTic=performance.now();intervalo=setInterval(tic,50);document.addEventListener("visibilitychange",visibilidad);iniciarMusicaJuego();
    panel("Memoria en Giro","Primero ves todas las cartas. Cuando se tapen, encontrá los pares antes de que termine el tiempo. Tenés 3 giros con pista: solo giran las cartas pendientes y luego podés verlas unos segundos más. Después el tablero queda quieto. Una pareja equivocada te quita 3 segundos. Estos corazones no gastan vidas del juego principal.","Jugar nivel "+nivel,comenzar,
      [nivel>1?{texto:"Empezar desde el nivel 1",accion:()=>{nivel=1;puntos=0;comenzar();}}:null,{texto:"🤝 Jugá colaborativo con tu amigo",accion:iniciarEquipoMg,eq:"memoria-colab"},{texto:"⚔️ Jugá contra un amigo",accion:iniciarDuelo}],"personaje");
  }
  function salir(){
    clearInterval(intervalo);intervalo=null;document.removeEventListener("visibilitychange",visibilidad);
    detenerMusicaJuego();
    if(typeof Duelo!=="undefined")Duelo.salir();
    if(eqMg)clearInterval(eqMg.latido);eqMg=null;
    duelo=false;raiz=null;cartas=[];config=null;fase="inicio";
  }
  return{duelo:iniciarDuelo,abrir,salir,mejorPuntaje,configNivel};
})();
window.MemoriaEnGiro=MemoriaEnGiro;
