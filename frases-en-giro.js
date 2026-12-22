/* Frases en Giro: extensión local, independiente de las monedas y vidas. */
const FRASES_GIRO_CONFIG={
  primerNivel:1,intentos:3,penalidadErrorMs:10000,puntosBase:100,puntosPorSegundo:3,
  puntosPorRacha:20,giroAnimacionMs:650,ticMs:50,recientesMax:24,
  niveles:{
    1:{grupo:1,segundos:65,giro:18,senuelos:0},
    2:{grupo:1,segundos:60,giro:15,senuelos:1},
    3:{grupo:2,segundos:70,giro:14,senuelos:1},
    4:{grupo:2,segundos:65,giro:12,senuelos:2},
    5:{grupo:3,segundos:75,giro:11,senuelos:2}
  }
};
const FrasesEnGiro=(()=>{
  const CLAVE="gya_frases_en_giro";
  const azar=n=>Math.floor(Math.random()*n);
  let datos=cargar(),raiz=null,frase=null,fichas=[],ordenBanco=[],espacios=[];
  let nivel=1,puntos=0,racha=0,errores=0,tiempoMs=0,duracionMs=0,giroMs=0,proximoGiro=0;
  let jugando=false,girando=false,intervalo=null,giroTimer=null,ultimoTic=0,ocultoDesde=0,token=0,duelo=false;
  /* En equipo (12/12/2026): los dos arman LA MISMA frase, cada uno en su celular, con chat para ponerse
     de acuerdo. Manda el anfitrión: el compañero propone (lugares y «Comprobar») y él reparte el estado. */
  let soUsadaFg=false;let eqFg=null;
  const compaFg=()=>(typeof Duelo!=="undefined"&&Duelo.rivalActual?.()?.nombre)||gyaT("tu compañero","your teammate");
  function validoFg(esp){if(!Array.isArray(esp)||esp.length!==espacios.length)return false;const v=new Set();for(const x of esp){if(x===null)continue;if(!Number.isInteger(x)||!ficha(x)||v.has(x))return false;v.add(x);}return true;}
  function avisarFg(fin){if(!eqFg?.host||!frase)return;if(fin)eqFg.fin=fin;try{Duelo.enviarProgreso({t:"fg-eq",f:frase.texto,esp:espacios,err:errores,ms:Math.round(tiempoMs),pts:puntos,fin:eqFg.fin||null});}catch(e){}}
  function cambioFg(){if(!eqFg||!frase)return;if(eqFg.host)avisarFg();else try{Duelo.enviarProgreso({t:"fg-acc",f:frase.texto,esp:espacios});}catch(e){}}
  function recibirFg(m){
    if(!eqFg||!raiz||!frase||!m)return;
    if(eqFg.host){
      if(m.t!=="fg-acc"||m.f!==frase.texto||!jugando||girando)return;
      if(validoFg(m.esp)){espacios=m.esp.slice();avisar("🤝 "+compaFg()+gyaT(" movió una palabra."," moved a word."));dibujar();}
      if(m.ok&&!espacios.includes(null))comprobar();else avisarFg();
      return;
    }
    if(m.t!=="fg-eq"||m.f!==frase.texto||!jugando)return;
    if(validoFg(m.esp))espacios=m.esp.slice();
    const err=Number(m.err)||0;if(err>errores){avisar(gyaT("❌ No era así. Rearmen la frase: les quedan ","❌ Not quite. Rebuild it: ")+Math.max(0,FRASES_GIRO_CONFIG.intentos-err)+gyaT(" intentos."," tries left."),true);sonidoErrorExt();}
    errores=err;if(Number.isFinite(m.ms))tiempoMs=m.ms;puntos=Number(m.pts)||0;
    if(m.fin){terminar(!!m.fin.g,m.fin.m,true);return;}
    dibujar();
  }
  function rondaFg(){if(!eqFg?.host||!raiz)return;eqFg.fin=null;token++;clearTimeout(giroTimer);frase=elegir(nivel);Duelo.enviarRonda({frase,nivel,eq:1});arrancarRonda();avisarFg();}
  function iniciarEquipoFg(){
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby("Frases en Giro","frases-colab",{titulo:gyaT("Jugar en equipo","Play as a team"),sub:gyaT("Una frase · Entre los dos","One sentence · Together"),frase:gyaT("te invita a jugar en equipo","invites you to play as a team"),
      detalle:gyaT("🤝 <b>EN EQUIPO</b>: los dos arman <b>la misma frase</b>, cada uno en su celular. Lo que pone uno <b>aparece al instante en el otro</b>. Usen el <b>💬 chat</b> para ponerse de acuerdo antes de comprobar.","🤝 <b>AS A TEAM</b>: you both build <b>the same sentence</b>, each on your own phone. What one places <b>appears instantly for the other</b>. Use the <b>💬 chat</b> to agree before checking."),
      onListo:soyHost=>{
        if(!raiz)return;
        duelo=false;if(eqFg)clearInterval(eqFg.latido);eqFg={host:soyHost,fin:null};eqFg.latido=setInterval(()=>avisarFg(),1500);
        Duelo.mostrarBadge();try{Duelo.activarChat();}catch(e){}Duelo.actualizarBadge("🤝 "+gyaT("juntos","together"));
        Duelo.onProgresoRival(recibirFg);
        try{Duelo.onRivalSeFue(()=>{if(eqFg&&typeof mostrarToast==="function")mostrarToast("👋",compaFg()+gyaT(" salió del equipo"," left the team"));});}catch(e){}
        if(soyHost){nivel=1;puntos=0;racha=0;rondaFg();}
        else Duelo.onRondaRecibida(d=>{if(d?.frase?.texto&&Array.isArray(d.frase.trampas)){token++;clearTimeout(giroTimer);frase=d.frase;nivel=Number(d.nivel)||1;arrancarRonda();}});
      }});
  }
  function salirEqFg(){if(eqFg)clearInterval(eqFg.latido);eqFg=null;try{Duelo.salir();}catch(e){}}
  let audioMusica=null;
  function iniciarMusicaJuego(){
    try{
      if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;
      if(!audioMusica){audioMusica=new Audio("assets/audio/frases-en-giro-musica.mp3");audioMusica.loop=true;audioMusica.volume=.28;}
      if(audioMusica.paused)audioMusica.play().catch(()=>{});
    }catch(e){}
  }
  function detenerMusicaJuego(){try{if(audioMusica&&!audioMusica.paused)audioMusica.pause();}catch(e){}}

  function cargar(){
    try{const d=JSON.parse(localStorage.getItem(CLAVE)||"null");if(d&&typeof d==="object")return{
      mejor:Math.max(0,Number(d.mejor)||0),nivelMax:Math.max(1,Number(d.nivelMax)||1),
      ganadas:Math.max(0,Number(d.ganadas)||0),recientes:Array.isArray(d.recientes)?d.recientes.filter(Number.isInteger).slice(-FRASES_GIRO_CONFIG.recientesMax):[]
    };}catch(e){}
    return{mejor:0,nivelMax:1,ganadas:0,recientes:[]};
  }
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(datos));}catch(e){}}
  function mejorPuntaje(){return datos.mejor;}
  function configNivel(n){
    if(FRASES_GIRO_CONFIG.niveles[n])return FRASES_GIRO_CONFIG.niveles[n];
    const paso=n-5;
    return{grupo:3,segundos:Math.max(60,75-paso*2),giro:Math.max(8,11-paso*.5),senuelos:Math.min(3,2+Math.floor(paso/2))};
  }
  function mezclar(lista){
    const a=[...lista];for(let i=a.length-1;i>0;i--){const j=azar(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;
  }
  /* Ninguna frase se repite en todo el juego (Gonzalo, 26/10/2026): primero las
     nuevas del nivel; si ya viste todas las de ese nivel, una nueva del nivel más
     cercano; recién cuando viste TODAS las frases del juego vuelven a salir. */
  function elegir(n){
    const grupo=configNivel(n).grupo,todas=((window.GyaRuMenuActive?.()||window.GYA_RU)&&typeof FRASES_EN_GIRO_DATOS_RU!=="undefined"?FRASES_EN_GIRO_DATOS_RU:window.GYA_IDIOMA==="en"&&typeof FRASES_EN_GIRO_DATOS_EN!=="undefined"?FRASES_EN_GIRO_DATOS_EN:FRASES_EN_GIRO_DATOS).map((d,id)=>({...d,id}));
    /* 22/12/2026: fuera de Uruguay/Argentina, casi sin frases rioplatenses. */
    const todasV=!(window.GyaRuMenuActive?.()||window.GYA_RU)&&window.GYA_IDIOMA!=="en"&&window.GyaRio&&typeof FRASES_RIO_RX!=="undefined"?GyaRio.banco(todas,d=>!FRASES_RIO_RX.test(d.pista+" "+d.texto)):todas;
    const libres=Vistas.filtrar("frases",todasV,d=>d.texto);
    const cerca=Math.min(...libres.map(d=>Math.abs(d.nivel-grupo)));
    const posibles=libres.filter(d=>Math.abs(d.nivel-grupo)===cerca);
    const elegida=posibles[azar(posibles.length)];
    Vistas.marcar("frases",elegida.texto);return elegida;
  }
  /* Dibujos en assets/frases-giro/ (hoja de ChatGPT recortada). */
  const ARTE=n=>"assets/frases-giro/"+n+".webp",ico=n=>'<img class="fg-ico" src="'+ARTE(n)+'" alt="" draggable="false">';
  function sonido(f=750){if(typeof bip==="function")bip(f,.075,"sine",.05);}
  function sonidoAcierto(){
    if(typeof bip==="function"){
      bip(720,.13,"triangle",.08);
      setTimeout(()=>{if(raiz)bip(980,.22,"sine",.09);},120);
    }
    if(typeof sonarSFX==="function")sonarSFX("festejo");
  }
  function hud(){
    if(!raiz)return;
    raiz.querySelector("#fgNivel").textContent=nivel;
    raiz.querySelector("#fgPuntos").textContent=puntos;
    const intentosRestantes=FRASES_GIRO_CONFIG.intentos-errores;
    raiz.querySelector("#fgIntentos").textContent=intentosRestantes;
    raiz.querySelector("#fgIntentos").classList.toggle("peligro",intentosRestantes===1);
    raiz.querySelector("#fgTiempo").textContent=Math.max(0,Math.ceil(tiempoMs/1000));
    raiz.querySelector("#fgTiempoBarra").style.width=Math.max(0,tiempoMs/duracionMs*100)+"%";
    raiz.querySelector("#fgGiroBarra").style.width=girando?"0%":Math.max(0,(proximoGiro-performance.now())/giroMs*100)+"%";
    raiz.querySelector("#fgGiroTexto").textContent=girando?"¡Las palabras giran!":"Próximo giro en "+Math.max(0,Math.ceil((proximoGiro-performance.now())/1000))+" s";
    {const el=raiz.querySelector("#fgRacha");if(el.dataset.r!==String(racha)){el.dataset.r=racha;/* hud corre 20 veces por segundo: solo se redibuja si cambió */
      if(racha>1)el.innerHTML=ico("racha")+gyaT("Racha de ","Streak of ")+racha+gyaT(" frases"," sentences");else el.textContent=gyaT("Armá la frase antes de que se acabe el tiempo","Build the sentence before time runs out");}}
  }
  function avisar(texto,fallo=false){
    if(!raiz)return;
    const mensaje=raiz.querySelector("#fgMensaje");mensaje.textContent=texto;mensaje.classList.toggle("fallo",fallo);
  }
  function ficha(id){return fichas.find(f=>f.id===id);}
  function dibujarEspacios(){
    const zona=raiz.querySelector("#fgEspacios");zona.replaceChildren();
    espacios.forEach((id,i)=>{
      const b=document.createElement("button");b.type="button";b.className="fg-espacio"+(id===null?" vacio":" lleno");
      b.textContent=id===null?String(i+1):ficha(id).palabra;
      b.setAttribute("aria-label",id===null?"Lugar "+(i+1)+" vacío":"Lugar "+(i+1)+": "+ficha(id).palabra+". Tocar para quitar");
      b.disabled=!jugando||girando||id===null;
      b.onclick=()=>{espacios[i]=null;avisar("Elegí la palabra que va en el lugar "+(i+1)+".");dibujar();cambioFg();};
      zona.appendChild(b);
    });
  }
  function dibujarBanco(){
    const zona=raiz.querySelector("#fgBanco");zona.replaceChildren();
    const seleccionadas=new Set(espacios.filter(id=>id!==null));
    ordenBanco.filter(id=>!seleccionadas.has(id)).forEach(id=>{
      const b=document.createElement("button");b.type="button";b.className="fg-ficha";
      b.textContent=ficha(id).palabra;
      b.disabled=!jugando||girando;
      b.onclick=()=>{
        const lugar=espacios.indexOf(null);if(lugar<0)return;
        espacios[lugar]=id;avisar(espacios.includes(null)?"Tocá una ficha para sumarla. Tocá una colocada para cambiarla.":"Frase completa. ¿La comprobamos?");
        sonido(590);dibujar();cambioFg();
      };
      zona.appendChild(b);
    });
  }
  function dibujar(){
    if(!raiz)return;
    dibujarEspacios();dibujarBanco();
    raiz.querySelector("#fgComprobar").disabled=!jugando||girando||espacios.includes(null);
    raiz.querySelector("#fgVaciar").disabled=!jugando||girando||espacios.every(id=>id===null);
    hud();
  }
  function panel(titulo,detalle,principal,accion,secundarios,dibujo){
    const capa=raiz.querySelector("#fgPanel");capa.replaceChildren();capa.hidden=false;
    const tarjeta=document.createElement("div");tarjeta.className="fg-panel";
    if(dibujo){const im=document.createElement("img");im.className="fg-panel-dibujo";im.src=ARTE(dibujo);im.alt="";im.draggable=false;tarjeta.appendChild(im);}
    const h=document.createElement("h3");h.textContent=window.GyaGameLocale?.text(titulo)??titulo;
    const p=document.createElement("p");p.textContent=window.GyaGameLocale?.text(detalle)??detalle;
    const acciones=document.createElement("div");acciones.className="fg-panel-acciones";
    const b=document.createElement("button");b.type="button";b.className="fg-principal";b.textContent=principal;b.onclick=accion;acciones.appendChild(b);
    (Array.isArray(secundarios)?secundarios:[secundarios]).forEach(sec=>{if(!sec)return;const otro=document.createElement("button");otro.type="button";otro.textContent=sec.texto;if(sec.eq)otro.dataset.equipo=sec.eq;otro.onclick=sec.accion;acciones.appendChild(otro);});
    tarjeta.append(h,p,acciones);capa.appendChild(tarjeta);
  }
  function prepararFichas(c){
    const palabras=frase.texto.split(" ");
    fichas=palabras.map((palabra,id)=>({id,palabra}));
    frase.trampas.slice(0,c.senuelos).forEach(palabra=>fichas.push({id:fichas.length,palabra}));
    ordenBanco=mezclar(fichas.map(f=>f.id));
    if(ordenBanco.every((id,i)=>id===i)&&ordenBanco.length>1)ordenBanco.push(ordenBanco.shift());
    espacios=Array(palabras.length).fill(null);
  }
  function comenzar(){
    if(window.Fichas&&!Fichas.usar("frases-en-giro",comenzar))return;soUsadaFg=false;
    if(eqFg)salirEqFg();duelo=false;token++;clearTimeout(giroTimer);
    frase=elegir(nivel);datos.recientes.push(frase.id);datos.recientes=datos.recientes.slice(-FRASES_GIRO_CONFIG.recientesMax);guardar();
    arrancarRonda();
  }
  function arrancarRonda(){
    const c=configNivel(nivel);
    prepararFichas(c);errores=0;girando=false;duracionMs=c.segundos*1000;tiempoMs=duracionMs;giroMs=c.giro*1000;
    ultimoTic=performance.now();proximoGiro=ultimoTic+giroMs;ocultoDesde=0;jugando=true;
    raiz.querySelector("#fgPista").innerHTML=ico("pista")+"Escena: ";raiz.querySelector("#fgPista").append(frase.pista);
    raiz.querySelector("#fgPanel").hidden=true;
    raiz.querySelector("#fgBanco").classList.remove("gira");
    raiz.closest(".ext-shell")?.scrollTo(0,0);
    avisar(c.senuelos?"Ojo: hay "+c.senuelos+" palabra"+(c.senuelos===1?" señuelo.":"s señuelo."):"Tocá las palabras en orden. Podés quitar cualquiera.");
    dibujar();
  }
  function iniciarDuelo(){
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby("Frases en Giro","frases",{onListo:(soyHost)=>{
      duelo=true;token++;clearTimeout(giroTimer);
      if(soyHost){frase=elegir(nivel);Duelo.enviarRonda({frase,nivel});arrancarRonda();}
      else Duelo.onRondaRecibida(datos=>{frase=datos.frase;nivel=datos.nivel;arrancarRonda();});
    }});
  }
  function terminar(gano,motivo,remoto){
    if(!jugando)return;
    const ptsEq=puntos;
    jugando=false;if(!duelo)window.GYAAds?.complete('frases-en-giro');girando=false;token++;clearTimeout(giroTimer);raiz.querySelector("#fgBanco").classList.remove("gira");
    const puntosPerdidos=gano?0:puntos;
    if(gano){
      racha++;puntos+=FRASES_GIRO_CONFIG.puntosBase+Math.ceil(tiempoMs/1000)*FRASES_GIRO_CONFIG.puntosPorSegundo+racha*FRASES_GIRO_CONFIG.puntosPorRacha;
      datos.ganadas++;datos.nivelMax=Math.max(datos.nivelMax,nivel+1);
      sonidoAcierto();
      if(typeof vibrar==="function")vibrar([30,40,55]);
    }else{racha=0;puntos=0;sonidoErrorExt();if(typeof vibrar==="function")vibrar(85);}
    if(remoto)puntos=gano?ptsEq:0;
    datos.mejor=Math.max(datos.mejor,puntos);guardar();dibujar();
    if(eqFg){
      if(eqFg.host)avisarFg({g:gano?1:0,m:motivo||""});
      if(gano)nivel++;
      panel(gano?gyaT("¡Frase armada juntos! 🤝","Sentence built together! 🤝"):gyaT("Se les escapó esta frase","This one got away"),(gano?"“"+frase.texto+"” · ":gyaT("La frase era: “","The sentence was: “")+frase.texto+"”. ")+puntos+gyaT(" puntos entre los dos"," points together"),
        eqFg.host?(gano?gyaT("🤝 Siguiente frase juntos","🤝 Next sentence together"):gyaT("🤝 Otra frase juntos","🤝 Another sentence together")):gyaT("⏳ Esperá a que ","⏳ Wait for ")+compaFg()+gyaT(" siga"," to continue"),eqFg.host?rondaFg:()=>{},
        [{texto:gyaT("⟵ Salir del equipo","⟵ Leave the team"),accion:()=>{salirEqFg();abrir(raiz.parentElement);}}],gano?"armada":"perdio");
      return;
    }
    if(duelo){
      Duelo.enviarFinal({valor:puntos});
      Duelo.mostrarResultado({valor:puntos},{etiqueta:gano?"puntos · ganó la frase":"puntos · no llegó a armarla",onVolver:()=>{duelo=false;abrir(raiz.parentElement);}});
      return;
    }
    if(gano){nivel++;panel(gyaT("¡Frase armada!","Sentence complete!"),"“"+frase.texto+"” · "+puntos+gyaT(" puntos · mejor: "," points · best: ")+datos.mejor,gyaT("Siguiente nivel","Next level"),comenzar,null,"armada");}
    else panel(gyaT("Perdiste esta frase","You lost this sentence"),(motivo==="intentos"?gyaT("Agotaste los 3 intentos.","You used all 3 attempts."):gyaT("Se terminó el tiempo.","Time’s up."))+gyaT(" La frase era: “"," The sentence was: “")+frase.texto+gyaT("”. Se cortó tu racha","”. Your streak ended")+(puntosPerdidos?gyaT(" y perdiste "," and you lost ")+puntosPerdidos+gyaT(" puntos de esta partida"," points from this match"):"")+gyaT(". Mejor marca: ",". Best: ")+datos.mejor+".",gyaT("Otra frase del nivel ","Another sentence at level ")+nivel,comenzar,null,"perdio");
    if(window.CompartirResultado){const nv=gano?nivel-1:nivel,palabras=frase.texto.split(" ");raiz.querySelector("#fgPanel .fg-panel-acciones")?.appendChild(CompartirResultado.boton(()=>({juego:"Frases en Giro",logo:ARTE("logo"),archivo:"frases-en-giro",
      titulo:gano?"¡FRASE ARMADA!":"ESTA SE ME ESCAPÓ",sub:"Nivel "+nv+" · "+puntos+" puntos"+(racha>1?" · racha x"+racha:""),
      cifras:[["⭐",puntos,"puntos"],["🔥",racha,"racha"],["🏆",datos.mejor,"mejor"]],
      captura:[{el:"#fgEspacios",factor:1.7,estilo:"#fgEspacios,#fgEspacios *{opacity:1!important;filter:none!important}",preparar:(doc,z)=>{
        /* Frase completa y resaltada: cada palabra en su lugar; las que pusiste bien, de colores; las que no, en bordó. */
        const P=[["#F5B301","#1E1033"],["#37D6C0","#1E1033"],["#7B3FE4","#fff"],["#E5197C","#fff"],["#2ED18A","#1E1033"],["#FF8A3D","#1E1033"],["#3DA5FF","#1E1033"],["#B66DFF","#fff"]];
        const correctas=frase.texto.split(" ");z.replaceChildren();
        correctas.forEach((w,i)=>{const puesta=espacios[i]!=null&&ficha(espacios[i])?.palabra===w,ok=gano||puesta,c=ok?P[i%P.length]:["#842541","#fff"];
          const b=doc.createElement("span");b.textContent=w;b.style.cssText="display:inline-grid;place-items:center;min-height:40px;padding:4px 12px;margin:4px;border-radius:12px;border:2px solid #fff8;box-shadow:0 3px 0 #0005;font:900 18px Outfit,sans-serif;background:"+c[0]+";color:"+c[1];z.appendChild(b);});
        z.style.display="flex";z.style.flexWrap="wrap";z.style.justifyContent="center";z.style.alignItems="center";
      }}],
      filas:[{emoji:gano?"✅":"❌",texto:"“"+frase.texto+"”",estado:gano?"ok":"mal"}].concat(gano?[]:[{emoji:"💬",texto:palabras.length+" palabras para ordenar",estado:""}]),
      texto:"🌀 Frases en Giro · nivel "+nv+" · "+puntos+" puntos."})));}
  }
  function comprobar(){
    if(!jugando||girando||espacios.includes(null))return;
    if(eqFg&&!eqFg.host){try{Duelo.enviarProgreso({t:"fg-acc",f:frase.texto,esp:espacios,ok:1});}catch(e){}avisar(gyaT("Comprobando…","Checking…"));return;}
    const correctas=frase.texto.split(" ");
    const elegidas=espacios.map(id=>ficha(id).palabra);
    if(elegidas.every((palabra,i)=>palabra===correctas[i])){terminar(true);return;}
    const enSuLugar=elegidas.filter((palabra,i)=>palabra===correctas[i]).length;
    errores++;tiempoMs=Math.max(0,tiempoMs-FRASES_GIRO_CONFIG.penalidadErrorMs);
    sonidoErrorExt();if(typeof vibrar==="function")vibrar(50);
    if(errores>=FRASES_GIRO_CONFIG.intentos||tiempoMs<=0){perderFg(errores>=FRASES_GIRO_CONFIG.intentos?"intentos":"tiempo");return;}
    espacios.fill(null);ordenBanco=mezclar(ordenBanco);
    avisar("❌ "+enSuLugar+" de "+correctas.length+" palabras estaban en su lugar. Perdiste un intento y 10 segundos. Rearmá la frase: te quedan "+(FRASES_GIRO_CONFIG.intentos-errores)+" intentos.",true);
    dibujar();if(eqFg)avisarFg();
  }
  function girar(){
    if(!jugando||girando)return;
    girando=true;dibujar();
    const t=++token,zona=raiz.querySelector("#fgBanco");zona.classList.add("gira");
    giroTimer=setTimeout(()=>{
      if(t!==token||!jugando)return;
      const elegidas=new Set(espacios.filter(id=>id!==null));
      const activas=ordenBanco.filter(id=>!elegidas.has(id));
      const nuevas=mezclar(activas);
      if(nuevas.length>1&&nuevas.every((id,i)=>id===activas[i]))nuevas.push(nuevas.shift());
      ordenBanco=[...nuevas,...ordenBanco.filter(id=>elegidas.has(id))];
      dibujarBanco();
      giroTimer=setTimeout(()=>{
        if(t!==token||!jugando)return;
        zona.classList.remove("gira");girando=false;proximoGiro=performance.now()+giroMs;dibujar();
      },FRASES_GIRO_CONFIG.giroAnimacionMs/2);
    },FRASES_GIRO_CONFIG.giroAnimacionMs/2);
  }
  function perderFg(motivo){
    if(eqFg||duelo||soUsadaFg||!window.SegundaOportunidad){terminar(false,motivo);return;}
    soUsadaFg=true;jugando=false;const fr=frase;
    SegundaOportunidad.ofrecer(motivo==="intentos"?gyaT("Agotaste los 3 intentos. ¿Querés <b>un intento más</b> y 15 segundos extra?","You used all 3 attempts. Want <b>one more try</b> and 15 extra seconds?"):gyaT("Se terminó el tiempo. ¿Querés <b>20 segundos más</b>?","Time's up. Want <b>20 more seconds</b>?"),
      ()=>{if(frase!==fr||!raiz)return;if(motivo==="intentos")errores=Math.max(0,FRASES_GIRO_CONFIG.intentos-1);tiempoMs=Math.max(0,tiempoMs)+(motivo==="intentos"?15000:20000);ultimoTic=performance.now();jugando=true;hud();},
      ()=>{if(frase!==fr||!raiz)return;jugando=true;terminar(false,motivo);});
  }
  function tic(){
    const ahora=performance.now();
    if(!jugando){ultimoTic=ahora;return;}
    if(document.hidden){if(!ocultoDesde)ocultoDesde=ahora;ultimoTic=ahora;return;}
    tiempoMs-=Math.max(0,ahora-ultimoTic);ultimoTic=ahora;
    if(tiempoMs<=0){tiempoMs=0;if(eqFg&&!eqFg.host){hud();return;}perderFg("tiempo");return;}
    if(!girando&&ahora>=proximoGiro)girar();
    hud();
  }
  function visibilidad(){
    if(document.hidden){detenerMusicaJuego();if(jugando&&!ocultoDesde)ocultoDesde=performance.now();return;}
    iniciarMusicaJuego();
    if(ocultoDesde){proximoGiro+=performance.now()-ocultoDesde;ultimoTic=performance.now();ocultoDesde=0;}
  }
  function abrir(contenedor){
    salir();datos=cargar();nivel=datos.nivelMax;puntos=0;racha=0;
    raiz=document.createElement("div");raiz.className="fg-game";
    raiz.innerHTML='<button type="button" class="ext-volver" id="fgVolver">⟵ Extensiones</button><h2 class="fg-logo-h"><img class="fg-logo" src="'+ARTE("logo")+'" alt="Frases en Giro" draggable="false"></h2><p class="fg-sub">Ordená palabras, esquivá señuelos y ganale al reloj.</p><div class="fg-hud"><div><small>Nivel</small><b id="fgNivel">1</b></div><div><small>Puntos</small><b id="fgPuntos">0</b></div><div><small>'+ico("intentos")+'Intentos</small><b id="fgIntentos">3</b></div><div><small>'+ico("reloj")+'Tiempo</small><b id="fgTiempo">0</b></div></div><div class="fg-bar"><i id="fgTiempoBarra"></i></div><div class="fg-escena" id="fgPista"></div><p class="fg-racha" id="fgRacha"></p><div class="fg-espacios" id="fgEspacios" aria-label="Frase en construcción"></div><p class="fg-etiqueta">Palabras disponibles</p><div class="fg-banco-caja"><div class="fg-banco" id="fgBanco" aria-label="Palabras para elegir"></div><img class="fg-remolino" src="'+ARTE("giro")+'" alt="" draggable="false"></div><p class="fg-mensaje" id="fgMensaje" role="status" aria-live="polite"></p><div class="fg-acciones"><button type="button" id="fgComprobar">'+ico("comprobar")+'Comprobar frase</button><button type="button" id="fgVaciar">Vaciar</button></div><p class="fg-giro-texto" id="fgGiroTexto"></p><div class="fg-bar giro"><i id="fgGiroBarra"></i></div><div class="fg-panel-capa" id="fgPanel"></div>';
    contenedor.appendChild(raiz);{const rz=raiz;window.GyaBarraInvitar?.(raiz,{equipo:()=>iniciarEquipoFg(),duelo:()=>iniciarDuelo(),oculto:()=>!!(eqFg||duelo),vivo:()=>raiz===rz});}
    raiz.querySelector("#fgVolver").onclick=()=>Extensiones.abrirLobby();
    raiz.querySelector("#fgComprobar").onclick=comprobar;
    raiz.querySelector("#fgVaciar").onclick=()=>{espacios.fill(null);avisar("Empezá de nuevo: tocá las palabras en orden.");dibujar();cambioFg();};
    intervalo=setInterval(tic,FRASES_GIRO_CONFIG.ticMs);document.addEventListener("visibilitychange",visibilidad);iniciarMusicaJuego();
    panel("Frases en Giro",gyaT("Armá frases disparatadas tocando las palabras en orden. Cada giro mezcla las fichas libres; lo que ya colocaste queda seguro. Desde el nivel 2 aparecen palabras señuelo. Tenés 3 intentos: cada error te quita 10 segundos y te obliga a rearmar la frase. Si perdés, se corta la racha y los puntos de esta partida.","Build silly sentences by tapping the words in order. Each spin shuffles the free tiles; what you already placed stays safe. From level 2, decoy words appear. You have 3 tries: each mistake costs you 10 seconds and forces you to rebuild the sentence. If you lose, your streak and this game's points are gone."),"Jugar nivel "+nivel,comenzar,
      [nivel>1?{texto:"Empezar desde el nivel 1",accion:()=>{nivel=1;puntos=0;comenzar();}}:null,{texto:"🤝 Jugá colaborativo con tu amigo",accion:iniciarEquipoFg,eq:"frases-colab"},{texto:"⚔️ Jugá contra un amigo",accion:iniciarDuelo}],"personaje");
  }
  function salir(){
    jugando=false;girando=false;token++;clearInterval(intervalo);clearTimeout(giroTimer);intervalo=null;giroTimer=null;
    document.removeEventListener("visibilitychange",visibilidad);
    detenerMusicaJuego();
    if(typeof Duelo!=="undefined")Duelo.salir();
    if(eqFg)clearInterval(eqFg.latido);eqFg=null;
    duelo=false;raiz=null;frase=null;fichas=[];ordenBanco=[];espacios=[];
  }
  return{duelo:iniciarDuelo,abrir,salir,mejorPuntaje,configNivel,elegir};
})();
window.FrasesEnGiro=FrasesEnGiro;
