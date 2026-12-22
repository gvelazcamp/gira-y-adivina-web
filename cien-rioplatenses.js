/* 100 Rioplatenses Dicen: edición de práctica con paneles originales. */
const CIEN_CONFIG={rondas:3,multiplicadores:[1,2,3],maxErrores:3,giroMs:2400,vueltas:3,seleccionMs:750,ticMs:50};
const tCien=(a,b)=>window.GyaGameT?.(a,b)??(window.GYA_IDIOMA==="en"?b:a);
const CienRioplatenses=(()=>{
  const ru=()=>!!window.GyaRuMenuActive?.();
  const CIEN_PREGUNTAS=ru()?CIEN_PREGUNTAS_RU:window.GyaCienBase.preguntas;
  const CIEN_CATEGORIAS=ru()?CIEN_CATEGORIAS_RU:window.GyaCienBase.categorias;
  const CLAVE=ru()?"gya_cien_rioplatenses_ru":"gya_cien_rioplatenses",norm=s=>ru()?s.normalize("NFC").toUpperCase().replace(/Ё/g,"Е").replace(/[^\p{L}\p{N}]/gu,""):s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  /* Adem\u00e1s de los alias cargados a mano, aceptamos singular/plural autom\u00e1ticamente
     (p.ej. "disfraz" vale como "disfraces") probando las formas t\u00edpicas del espa\u00f1ol
     en vez de una sola regla fija, porque "panes" y "llaves" singularizan distinto. */
  function leerRuso(t){try{if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(t);u.lang="ru-RU";speechSynthesis.cancel();speechSynthesis.speak(u);}catch(_){}}
  function formasSingulares(s){
    const f=new Set([s]);if(ru())return f;
    if(s.length>4&&s.endsWith("CES"))f.add(s.slice(0,-3)+"Z");
    if(s.length>3&&s.endsWith("ES")){f.add(s.slice(0,-2));f.add(s.slice(0,-1));}
    else if(s.length>2&&s.endsWith("S"))f.add(s.slice(0,-1));
    return f;
  }
  function mismaPalabra(a,b){const fa=formasSingulares(a);for(const x of formasSingulares(b))if(fa.has(x))return true;return false;}
  let datos=cargar(),raiz=null,shell=null,fase="inicio",ronda=0,puntos=0,errores=0,pregunta=null,encontradas=[];
  let usadasPartida=[],resumen=[],angulo=0,espera=0,ultimo=0,tacMs=0,intervalo=null,categoriaActual=null;
  let duelo=false,preguntasDuelo=null;
  /* En equipo (12/12/2026): las mismas 3 preguntas y UN solo panel para los dos. Lo que encuentra uno
     aparece en el otro; los errores se suman entre los dos (3 por ronda) y los puntos son compartidos. */
  let equipo=null,soUsadaCr=false;
  function estadoEq(cerrada){return{t:"cr-eq",r:ronda,enc:encontradas.map(b=>b?1:0),e:equipo?equipo.errYo:0,c:cerrada||fase==="rondaTerminada"?1:0};}
  function avisarEq(){if(equipo&&ronda>0)try{Duelo.enviarProgreso(estadoEq());}catch(e){}}
  function recibirEq(m){
    if(!equipo||!raiz||!m||m.t!=="cr-eq"||!Number.isInteger(m.r))return;
    if(m.r>ronda){if(fase==="rondaTerminada"&&m.r===ronda+1)girar();equipo.pend=m;return;}
    if(m.r<ronda)return;
    if(fase!=="responder"){equipo.pend=m;return;}
    aplicarEq(m);
  }
  function aplicarEq(m){
    if(!equipo||m.r!==ronda||fase!=="responder"||!Array.isArray(m.enc))return;
    let nuevo=false;
    m.enc.forEach((b,i)=>{if(b===1&&i<encontradas.length&&!encontradas[i]){encontradas[i]=true;puntos+=pregunta.respuestas[i].puntos*CIEN_CONFIG.multiplicadores[ronda-1];revelar(i);nuevo=true;}});
    const eo=Math.max(equipo.errOtro,Math.min(CIEN_CONFIG.maxErrores,Number(m.e)||0));
    if(eo>equipo.errOtro){equipo.errOtro=eo;mostrarMensaje(nombreCompa()+tCien(" probó una que no está."," tried one that isn't there."),"error");}
    errores=Math.min(CIEN_CONFIG.maxErrores,equipo.errYo+equipo.errOtro);
    if(nuevo){mostrarMensaje(tCien("✓ ¡","✓ ")+nombreCompa()+tCien(" encontró una!"," found one!"),"acierto");if(typeof bip==="function")bip(740,.16,"sine",.06);}
    hud();
    if(m.c===1||encontradas.every(Boolean)||errores>=CIEN_CONFIG.maxErrores)cerrarRonda();
  }
  const nombreCompa=()=>(typeof Duelo!=="undefined"&&Duelo.rivalActual?.()?.nombre)||tCien("Tu compañero","Your teammate");
  function rondaEquipo(){
    if(!equipo?.host)return;
    const ids=[];for(let i=0;i<CIEN_CONFIG.rondas;i++)ids.push(elegirPreguntaParaDuelo(ids).id);
    preguntasDuelo=ids;Duelo.enviarRonda({ids,equipo:1});iniciar();
  }
  function iniciarEquipo(){
    if(ru()){mostrarToast("ℹ️","Русская версия пока доступна в одиночном режиме.");return;}
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby("100 Rioplatenses Dicen","cien-colab",{titulo:tCien("Jugar en equipo","Play as a team"),sub:tCien("Un panel · Entre los dos","One board · Together"),frase:tCien("te invita a jugar en equipo","invites you to play as a team"),
      detalle:tCien("🤝 <b>EN EQUIPO</b>: los dos ven <b>el mismo panel</b>, cada uno en su celular. Lo que encuentra uno <b>aparece al instante en el otro</b>. Los 3 errores por ronda son <b>entre los dos</b> y los puntos, compartidos.","🤝 <b>AS A TEAM</b>: you both see <b>the same board</b>, each on your own phone. What one finds <b>appears instantly for the other</b>. The 3 misses per round are <b>shared</b>, and so are the points."),
      onListo:soyHost=>{
        if(!raiz)return;
        duelo=true;if(equipo)clearInterval(equipo.latido);
        equipo={host:soyHost,errYo:0,errOtro:0,pend:null};equipo.latido=setInterval(avisarEq,2000);
        Duelo.mostrarBadge();try{Duelo.activarChat();}catch(e){}Duelo.actualizarBadge("🤝 "+tCien("juntos","together"));
        Duelo.onProgresoRival(recibirEq);
        try{Duelo.onRivalSeFue(()=>{if(equipo&&typeof mostrarToast==="function")mostrarToast("👋",nombreCompa()+tCien(" salió del equipo"," left the team"));});}catch(e){}
        if(soyHost)rondaEquipo();
        else Duelo.onRondaRecibida(d=>{if(Array.isArray(d?.ids)&&d.ids.length===CIEN_CONFIG.rondas&&d.ids.every(id=>CIEN_PREGUNTAS.some(p=>p.id===id))){preguntasDuelo=d.ids;fase="inicio";iniciar();}});
      }});
  }
  /* Ronda final (06/11/2026, Gonzalo): después de la ronda 3, Giro contesta 5 preguntas rápidas y después entrás
     vos con 25 s para las mismas 5 sin repetir lo que dijo Giro. Si entre los dos llegan a la meta, premio. */
  const FINAL={preguntas:5,segundos:25,meta:150,premio:200,pesosGiro:[.15,.2,.2,.17,.13,.08]};
  let fin=null,finalRes=null;
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  let audioMusica=null;
  /* Dibujos en assets/cien/ (hoja de ChatGPT recortada): logo, panel, cruz, íconos de los 12 temas y la conductora. */
  const ARTE=n=>"assets/cien/"+n+".webp",icoTema=c=>window.GYA_IDIOMA==="en"&&!ru()&&["futbol","costumbres","carnaval","ciudades"].includes(c.id)?'<span class="cr-ico-tema" style="display:inline-grid;place-items:center;font-size:1.5em;line-height:1;font-style:normal">'+c.icono+'</span>':'<img class="cr-ico-tema" src="'+ARTE("c_"+c.id)+'" alt="" draggable="false">';
  function iniciarMusicaJuego(){
    try{
      if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;
      if(!audioMusica){audioMusica=new Audio("assets/audio/cien-rioplatenses-musica.mp3");audioMusica.loop=true;audioMusica.volume=.28;}
      if(audioMusica.paused)audioMusica.play().catch(()=>{});
    }catch(e){}
  }
  function detenerMusicaJuego(){try{if(audioMusica&&!audioMusica.paused)audioMusica.pause();}catch(e){}}
  const $=s=>raiz?.querySelector(s);
  function cargar(){
    try{const d=JSON.parse(localStorage.getItem(CLAVE)||"null");if(d&&typeof d==="object")return{
      mejor:Number.isFinite(d.mejor)&&d.mejor>=0?d.mejor:0,
      usadas:Array.isArray(d.usadas)?d.usadas.filter(id=>CIEN_PREGUNTAS.some(p=>p.id===id)):[]
    };}catch(e){}
    let anterior=0;try{anterior=Number(localStorage.getItem("gya_100rio_best"))||0;}catch(e){}
    return{mejor:Math.max(0,anterior),usadas:[]};
  }
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify(datos));}catch(e){}}
  function disponibles(){return CIEN_PREGUNTAS.filter(p=>!datos.usadas.includes(p.id)&&!usadasPartida.includes(p.id));}
  function prepararBanco(){if(!disponibles().length){datos.usadas=[...usadasPartida];guardar();}}
  function elegirPregunta(){
    prepararBanco();const pool=disponibles();
    const categorias=CIEN_CATEGORIAS.filter(c=>pool.some(p=>p.categoria===c.id));
    const categoria=categorias[Math.floor(Math.random()*categorias.length)];
    if(!categoria)return null;
    const opciones=pool.filter(p=>p.categoria===categoria.id);return opciones[Math.floor(Math.random()*opciones.length)];
  }
  function dibujarRuleta(){
    const disco=$("#crDisco"),svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 400 400");svg.setAttribute("aria-hidden","true");disco.replaceChildren(svg);
    const n=CIEN_CATEGORIAS.length,punto=a=>[200+194*Math.sin(a),200-194*Math.cos(a)];
    CIEN_CATEGORIAS.forEach((c,i)=>{
      const inicio=i*2*Math.PI/n,fin=(i+1)*2*Math.PI/n,[x1,y1]=punto(inicio),[x2,y2]=punto(fin);
      const path=document.createElementNS(svg.namespaceURI,"path");path.setAttribute("d",`M200 200 L${x1} ${y1} A194 194 0 0 1 ${x2} ${y2} Z`);
      path.setAttribute("fill",c.color);path.setAttribute("stroke","#FFE8AA88");path.setAttribute("stroke-width","1.2");path.dataset.categoria=c.id;svg.appendChild(path);
      const label=document.createElement("div"),interior=document.createElement("span"),icono=document.createElement("i"),nombre=document.createElement("b"),a=(inicio+fin)/2;
      label.className="cr-gajo";label.dataset.categoria=c.id;label.style.left=(50+35*Math.sin(a))+"%";label.style.top=(50-35*Math.cos(a))+"%";
      label.setAttribute("aria-label",c.nombre);icono.innerHTML=icoTema(c);nombre.textContent=c.corto;interior.append(icono,nombre);label.appendChild(interior);disco.appendChild(label);
    });
    const luces=$("#crLuces");luces.replaceChildren();
    for(let i=0;i<36;i++){const b=document.createElement("i"),a=i*Math.PI/18;b.style.left=(50+48*Math.sin(a))+"%";b.style.top=(50-48*Math.cos(a))+"%";b.style.animationDelay=(i%3)*.18+"s";luces.appendChild(b);}
    marcarDisponibles();
  }
  function marcarDisponibles(){
    const cats=new Set(disponibles().map(p=>p.categoria));
    raiz.querySelectorAll("[data-categoria]").forEach(el=>{el.classList.toggle("agotada",!cats.has(el.dataset.categoria));el.classList.remove("elegida");});
  }
  function mostrarMensaje(texto,tipo=""){const el=$("#crMensaje");el.textContent=texto;el.className="cr-mensaje "+tipo;}
  function hud(){
    raiz.dataset.fase=fase;{const on=$("#crOnline");if(on)on.hidden=!!(equipo||duelo||ru()||fase==="inicio"||fase==="giro"||fase==="seleccion");}$("#crRonda").textContent=(ronda||1)+" / "+CIEN_CONFIG.rondas;
    $("#crPuntos").textContent=puntos;$("#crMejor").textContent=datos.mejor;
    $("#crMultiplicador").textContent="×"+CIEN_CONFIG.multiplicadores[Math.max(0,ronda-1)];
    const fallos=$("#crFallos");fallos.setAttribute("aria-label",errores+" de "+CIEN_CONFIG.maxErrores+" errores");
    [...fallos.children].forEach((el,i)=>el.classList.toggle("usado",i<errores));
    $("#crEnviar").disabled=fase!=="responder";$("#crRendirse").disabled=fase!=="responder";
  }
  function enfocar(){if(!raiz||document.hidden)return;$("#crEntrada").focus({preventScroll:true});ajustarPantalla();}
  function ajustarPantalla(){
    if(!raiz||!shell)return;
    if(document.activeElement===$("#crEntrada"))$("#crForm").scrollIntoView({block:"nearest"});
  }
  function iniciar(){if(!duelo&&window.Fichas&&!Fichas.usar("cien-rioplatenses",iniciar))return;if(!duelo&&equipo){clearInterval(equipo.latido);equipo=null;}soUsadaCr=false;ronda=0;puntos=0;usadasPartida=[];resumen=[];fin=null;finalRes=null;{const z=$("#crEscenaFinal");if(z){z.hidden=true;z.innerHTML="";}}$("#crFinal").hidden=true;girar();}
  function elegirPreguntaParaDuelo(yaElegidas){
    const pool=CIEN_PREGUNTAS.filter(p=>!yaElegidas.includes(p.id));
    const categorias=CIEN_CATEGORIAS.filter(c=>pool.some(p=>p.categoria===c.id));
    const categoria=categorias[Math.floor(Math.random()*categorias.length)];
    const opciones=pool.filter(p=>p.categoria===categoria.id);
    return opciones[Math.floor(Math.random()*opciones.length)];
  }
  function iniciarDuelo(){
    if(ru()){mostrarToast("ℹ️","Русская версия пока доступна в одиночном режиме.");return;}
    if(typeof Duelo==="undefined")return;
    Duelo.mostrarLobby("100 Rioplatenses Dicen","cien",{onListo:(soyHost)=>{
      duelo=true;Duelo.mostrarBadge();Duelo.actualizarBadge("0");
      Duelo.onProgresoRival(p=>Duelo.actualizarBadge(String(p.puntos)));
      if(soyHost){
        const ids=[];
        for(let i=0;i<CIEN_CONFIG.rondas;i++)ids.push(elegirPreguntaParaDuelo(ids).id);
        preguntasDuelo=ids;Duelo.enviarRonda({ids});iniciar();
      }else Duelo.onRondaRecibida(datos=>{preguntasDuelo=datos.ids;iniciar();});
    }});
  }
  function girar(){
    if(!raiz||fase==="giro"||fase==="seleccion"||ronda>=CIEN_CONFIG.rondas)return;
    pregunta=duelo?(CIEN_PREGUNTAS.find(p=>p.id===preguntasDuelo[ronda])||(!ru()&&window.GyaCienTodas?GyaCienTodas.preguntas.find(p=>p.id===preguntasDuelo[ronda]):null)):elegirPregunta();if(!pregunta)return;
    if(!duelo)marcarDisponibles();categoriaActual=(CIEN_CATEGORIAS.find(c=>c.id===pregunta.categoria)||(!ru()&&window.GyaCienTodas?GyaCienTodas.categorias.find(c=>c.id===pregunta.categoria):null));
    ronda++;errores=0;encontradas=pregunta.respuestas.map(()=>false);fase="giro";if(equipo){equipo.errYo=0;equipo.errOtro=0;avisarEq();}
    usadasPartida.push(pregunta.id);datos.usadas.push(pregunta.id);guardar();
    $("#crEscenaRuleta").hidden=false;$("#crEscenaPanel").hidden=true;$("#crIntro").hidden=true;$("#crSiguiente").hidden=true;
    $("#crEntrada").blur();$("#crForm").hidden=true;$("#crRendirse").hidden=true;$("#crEntrada").value="";
    $("#crRuletaTitulo").textContent=tCien("¡Que gire la suerte!","Let luck spin!");$("#crSeleccion").textContent=tCien("Eligiendo el tema de la ronda ","Choosing the topic for round ")+ronda;
    $("#crSeleccion").classList.remove("lista");$("#crRuleta").classList.add("girando");mostrarMensaje("");
    const reducido=matchMedia("(prefers-reduced-motion: reduce)").matches;
    const indice=CIEN_CATEGORIAS.indexOf(categoriaActual),centro=(indice+.5)*360/CIEN_CATEGORIAS.length;
    angulo+=(reducido?0:CIEN_CONFIG.vueltas*360)+((-centro-angulo)%360+360)%360;
    espera=reducido?0:CIEN_CONFIG.giroMs;tacMs=0;
    $("#crDisco").style.setProperty("--cr-duracion",espera+"ms");$("#crDisco").style.transform="rotate("+angulo+"deg)";
    raiz.querySelectorAll(".cr-gajo>span").forEach(el=>el.style.transform="rotate("+(-angulo)+"deg)");
    ultimo=performance.now();hud();if(shell)shell.scrollTop=0;if(reducido)seleccionar();
  }
  function seleccionar(){
    fase="seleccion";espera=matchMedia("(prefers-reduced-motion: reduce)").matches?0:CIEN_CONFIG.seleccionMs;
    $("#crRuleta").classList.remove("girando");$("#crRuletaTitulo").textContent=tCien("El tema de esta ronda es…","This round's topic is…");
    $("#crSeleccion").textContent=categoriaActual.icono+" "+categoriaActual.nombre+tCien(" · puntos ×"," · points ×")+CIEN_CONFIG.multiplicadores[ronda-1];
    $("#crSeleccion").classList.add("lista");
    raiz.querySelectorAll('[data-categoria="'+categoriaActual.id+'"]').forEach(el=>el.classList.add("elegida"));
    hud();if(espera===0)mostrarPanel();
  }
  function mostrarPanel(){
    fase="responder";$("#crEscenaRuleta").hidden=true;$("#crEscenaPanel").hidden=false;$("#crForm").hidden=false;$("#crRendirse").hidden=false;
    $("#crCategoria").innerHTML=icoTema(categoriaActual);$("#crCategoria").append(" "+categoriaActual.nombre);
    $("#crPregunta").textContent=pregunta.pregunta;$("#crEntrada").placeholder=tCien("Tu respuesta…","Your answer…");
    if(ru())leerRuso(pregunta.pregunta);else if(typeof hablar==="function")hablar(pregunta.pregunta,audioMusica);
    const tablero=$("#crTablero");tablero.replaceChildren();
    pregunta.respuestas.forEach((r,i)=>{
      const fila=document.createElement("div"),num=document.createElement("b"),txt=document.createElement("span"),pts=document.createElement("em");
      fila.className="cr-respuesta";fila.id="crRespuesta"+i;num.textContent=i+1;txt.textContent=tCien("RESPUESTA OCULTA","HIDDEN ANSWER");pts.textContent="?";
      fila.append(num,txt,pts);tablero.appendChild(fila);
    });
    mostrarMensaje(equipo?tCien("Busquen las 6 respuestas entre los dos. Tienen 3 errores entre los dos.","Find the 6 answers together. You have 3 shared misses."):tCien("Buscá las 6 respuestas. Tenés 3 oportunidades de fallar.","Find the 6 answers. You have 3 chances to miss."));hud();if(shell)shell.scrollTop=0;ajustarPantalla();
    if(equipo?.pend){const m=equipo.pend;equipo.pend=null;if(m.r===ronda)aplicarEq(m);}
  }
  function revelar(i,pendiente=false){
    const fila=$("#crRespuesta"+i),r=pregunta.respuestas[i];fila.classList.add(pendiente?"pendiente":"acierto");
    fila.querySelector("span").textContent=r.texto;fila.querySelector("em").textContent=r.puntos*CIEN_CONFIG.multiplicadores[ronda-1];
    fila.setAttribute("aria-label",r.texto+", "+(pendiente?"sin encontrar":"encontrada")+", "+r.puntos+" puntos base");
  }
  const buscar=(preg,valor)=>preg.respuestas.findIndex(r=>[r.texto,...r.alias].some(a=>{const an=norm(a);return an===valor||mismaPalabra(an,valor);}));
  function enviar(){
    if(fase==="final-vos"){enviarFinal();return;}
    if(!raiz||fase!=="responder"||document.hidden)return;
    const valor=norm($("#crEntrada").value);if(!valor){mostrarMensaje(tCien("Escribí una respuesta para probar.","Type an answer to try."));enfocar();return;}
    $("#crEntrada").value="";
    const i=pregunta.respuestas.findIndex(r=>[r.texto,...r.alias].some(a=>{const an=norm(a);return an===valor||mismaPalabra(an,valor);}));
    if(i>=0&&encontradas[i]){mostrarMensaje(tCien("¡Esa ya está! Probá con otra.","That one is already there! Try another."),"repetida");enfocar();return;}
    if(i>=0){
      encontradas[i]=true;const valor=pregunta.respuestas[i].puntos*CIEN_CONFIG.multiplicadores[ronda-1];puntos+=valor;revelar(i);
      mostrarMensaje(tCien("✓ ¡Está en el panel! +","✓ It's on the board! +")+valor+tCien(" puntos"," points"),"acierto");
      if(typeof bip==="function"){bip(740,.16,"sine",.06);bip(1110,.23,"triangle",.035);}
      if(typeof sonarSFX==="function")sonarSFX("aplausos");
      if(typeof vibrar==="function")vibrar(25);
      if(typeof logroDesbloquear==="function")logroDesbloquear("cienPrimera");
    }else{
      if(equipo){equipo.errYo++;errores=Math.min(CIEN_CONFIG.maxErrores,equipo.errYo+equipo.errOtro);}else errores++;mostrarMensaje(tCien("✕ Esa respuesta no está en este panel.","✕ That answer is not on this board."),"error");
      sonidoErrorExt();if(typeof vibrar==="function")vibrar([40,30,40]);
    }
    hud();avisarEq();
    if(!encontradas.every(Boolean)&&errores>=CIEN_CONFIG.maxErrores&&!equipo&&!duelo&&!soUsadaCr&&window.SegundaOportunidad){
      soUsadaCr=true;const pq=pregunta;
      SegundaOportunidad.ofrecer(tCien("Llegaste a 3 errores. ¿Querés <b>un intento más</b> en este panel?","You reached 3 misses. Want <b>one more try</b> on this board?"),
        ()=>{if(pregunta!==pq)return;errores--;hud();enfocar();},()=>{if(pregunta===pq)cerrarRonda();});
      return;
    }
    if(encontradas.every(Boolean)||errores>=CIEN_CONFIG.maxErrores)cerrarRonda();else enfocar();
  }
  function cerrarRonda(){
    if(fase!=="responder")return;fase="rondaTerminada";$("#crEntrada").blur();$("#crForm").hidden=true;$("#crRendirse").hidden=true;
    pregunta.respuestas.forEach((r,i)=>{if(!encontradas[i])revelar(i,true);});
    const completas=encontradas.filter(Boolean).length;
    resumen.push({panel:$("#crEscenaPanel")?.innerHTML||"",categoria:categoriaActual.nombre,aciertos:completas,errores,puntos:pregunta.respuestas.reduce((s,r,i)=>s+(encontradas[i]?r.puntos*CIEN_CONFIG.multiplicadores[ronda-1]:0),0)});
    if(typeof objSumar==="function")objSumar("cienRonda",1);
    if(completas===pregunta.respuestas.length&&errores===0&&typeof logroDesbloquear==="function")logroDesbloquear("cienPanel");
    mostrarMensaje(completas===pregunta.respuestas.length?tCien("¡Panel completo! Las encontraste todas.","Board complete! You found them all."):tCien("Encontraste ","You found ")+completas+tCien(" de "," of ")+pregunta.respuestas.length+tCien(". Las restantes quedan a la vista.",". The rest are shown."));
    const siguiente=$("#crSiguiente");siguiente.hidden=false;
    const conFinal=ronda>=CIEN_CONFIG.rondas&&!duelo;
    siguiente.textContent=ronda<CIEN_CONFIG.rondas?tCien("Girar la ruleta · puntos ×","Spin the wheel · points ×")+CIEN_CONFIG.multiplicadores[ronda]:conFinal?tCien("🔥 Ronda final con Giro","🔥 Final round with Giro"):tCien("Ver mi resultado","See my result");
    siguiente.onclick=ronda<CIEN_CONFIG.rondas?girar:conFinal?rondaFinal:terminar;
    if(ronda===CIEN_CONFIG.rondas){datos.mejor=Math.max(datos.mejor,puntos);guardar();}
    if(equipo)avisarEq();else if(duelo)Duelo.enviarProgreso({puntos});
    hud();siguiente.focus({preventScroll:true});ajustarPantalla();
  }
  /* --- Ronda final --- */
  function rondaFinal(){
    if(!raiz||fase!=="rondaTerminada")return;
    const banco=disponibles().filter(p=>!usadasPartida.includes(p.id));
    const elegidas=[];while(elegidas.length<FINAL.preguntas&&banco.length)elegidas.push(banco.splice(Math.floor(Math.random()*banco.length),1)[0]);
    if(elegidas.length<FINAL.preguntas){terminar();return;}
    elegidas.forEach(p=>{usadasPartida.push(p.id);if(!datos.usadas.includes(p.id))datos.usadas.push(p.id);});guardar();
    const giro=elegidas.map(p=>{let r=Math.random(),i=-1;for(let k=0;k<FINAL.pesosGiro.length;k++){r-=FINAL.pesosGiro[k];if(r<0){i=k;break;}}
      if(i>=p.respuestas.length)i=-1;return i<0?{texto:"…",i:-1,puntos:0}:{texto:p.respuestas[i].texto,i,puntos:p.respuestas[i].puntos};});
    fin={preguntas:elegidas,giro,vos:[],actual:0,resto:FINAL.segundos*1000};
    fase="final-giro";$("#crEscenaPanel").hidden=true;$("#crEscenaRuleta").hidden=true;$("#crSiguiente").hidden=true;$("#crForm").hidden=true;$("#crRendirse").hidden=true;
    const z=$("#crEscenaFinal");z.hidden=false;
    z.innerHTML='<div class="cr-fin-cab"><b>'+tCien("🔥 RONDA FINAL","🔥 FINAL ROUND")+'</b><span>'+tCien("Meta entre los dos:","Goal for both:")+' <b>'+FINAL.meta+'</b> '+tCien("puntos","points")+'</span></div>'+
      '<div class="cr-fin-tabla"><div class="cr-fin-th"><span>'+tCien("Pregunta","Question")+'</span><span>🤖 Giro</span><span>🙋 '+tCien("Vos","You")+'</span></div>'+
      elegidas.map((p,i)=>'<div class="cr-fin-fila" id="crFin'+i+'"><span class="cr-fin-preg">'+esc(p.pregunta)+'</span><span class="cr-fin-giro"><i>…</i><em></em></span><span class="cr-fin-vos"><i></i><em></em></span></div>').join("")+'</div>'+
      '<div class="cr-fin-tot"><span>Giro <b id="crFinGiro">0</b></span><span>'+tCien("Vos","You")+' <b id="crFinVos">?</b></span><span>Total <b id="crFinTotal">0</b>/'+FINAL.meta+'</span></div>'+
      '<div class="cr-fin-reloj" id="crFinReloj" hidden><span><i></i></span><b></b></div><div class="cr-fin-acciones" id="crFinAcciones"></div>';
    hud();$("#crRonda").textContent="Final";$("#crMultiplicador").textContent="🔥";
    mostrarMensaje("Primero contesta Giro…");
    let k=0,suma=0;
    const paso=()=>{if(!raiz||!fin||fase!=="final-giro")return;
      if(k<FINAL.preguntas){const g=giro[k],f=$("#crFin"+k);f.querySelector(".cr-fin-giro i").textContent="🔒 tapada";f.classList.add("giro-listo");
        suma+=g.puntos;$("#crFinGiro").textContent=suma;$("#crFinTotal").textContent=suma;if(typeof tac==="function")tac();k++;setTimeout(paso,850);return;}
      fin.giroTotal=suma;
      mostrarMensaje(tCien("Giro sumó ","Giro scored ")+suma+tCien(" (sus respuestas quedan tapadas, como en la tele). Te faltan "," (its answers stay hidden, like on TV). You need ")+Math.max(0,FINAL.meta-suma)+tCien(". Tenés ",". You have ")+FINAL.segundos+tCien(" s para las 5. Si repetís lo de Giro, decí otra."," s for the 5. If you repeat what Giro said, say another."));
      const a=$("#crFinAcciones");a.innerHTML='<button type="button" class="cr-principal" id="crFinEmpezar">'+tCien("¡Empezar! ⏱","Start! ⏱")+'</button>';$("#crFinEmpezar").onclick=turnoVos;$("#crFinEmpezar").focus({preventScroll:true});
    };
    setTimeout(paso,700);
  }
  function turnoVos(){
    if(!fin||fase!=="final-giro")return;fase="final-vos";fin.resto=FINAL.segundos*1000;
    const a=$("#crFinAcciones");a.innerHTML='<button type="button" class="cr-rendirse" id="crFinPaso">'+tCien("Paso ⏭","Skip ⏭")+'</button>';$("#crFinPaso").onclick=()=>responderFinal({texto:"—",i:-1,puntos:0});
    $("#crFinReloj").hidden=false;$("#crForm").hidden=false;$("#crEntrada").value="";marcarActual();enfocar();
  }
  function marcarActual(){document.querySelectorAll(".cr-fin-fila").forEach((f,i)=>f.classList.toggle("actual",fase==="final-vos"&&i===fin.actual));
    if(fase==="final-vos")mostrarMensaje((fin.actual+1)+"/"+FINAL.preguntas+" · "+fin.preguntas[fin.actual].pregunta);}
  function enviarFinal(){
    if(!fin||fase!=="final-vos")return;const crudo=$("#crEntrada").value.trim(),valor=norm(crudo);if(!valor){enfocar();return;}
    const p=fin.preguntas[fin.actual],i=buscar(p,valor),g=fin.giro[fin.actual];
    if(i>=0&&i===g.i){$("#crEntrada").value="";mostrarMensaje(tCien("✕ ¡Repetida! Giro ya dijo eso. Decí otra.","✕ Repeated! Giro already said that. Say another."),"error");sonidoErrorExt();if(typeof vibrar==="function")vibrar([40,30,40]);enfocar();return;}
    $("#crEntrada").value="";responderFinal({texto:crudo.slice(0,24),i,puntos:i>=0?p.respuestas[i].puntos:0});
  }
  function responderFinal(r){
    if(!fin||fase!=="final-vos")return;const f=$("#crFin"+fin.actual);f.querySelector(".cr-fin-vos i").textContent=r.texto;f.classList.add("vos-listo");
    fin.vos.push(r);fin.actual++;if(typeof tac==="function")tac();
    if(fin.actual>=FINAL.preguntas)cerrarFinal();else{marcarActual();enfocar();}
  }
  function cerrarFinal(){
    if(!fin||fase!=="final-vos")return;fase="final-revela";$("#crForm").hidden=true;$("#crEntrada").blur();$("#crFinReloj").hidden=true;$("#crFinAcciones").innerHTML="";
    while(fin.vos.length<FINAL.preguntas)fin.vos.push({texto:"⏱",i:-1,puntos:0});
    marcarActual();mostrarMensaje(tCien("Veamos qué dijo la gente…","Let's see what people said…"));
    let k=0,suma=0;
    const paso=()=>{if(!raiz||!fin)return;
      if(k<FINAL.preguntas){const r=fin.vos[k],g=fin.giro[k],f=$("#crFin"+k);f.querySelector(".cr-fin-giro i").textContent=g.texto;f.querySelector(".cr-fin-giro em").textContent=g.puntos;f.querySelector(".cr-fin-vos i").textContent=r.texto;f.querySelector(".cr-fin-vos em").textContent=r.puntos;f.classList.add(r.puntos?"vos-ok":"vos-cero");
        suma+=r.puntos;$("#crFinVos").textContent=suma;$("#crFinTotal").textContent=fin.giroTotal+suma;
        if(r.puntos){if(typeof bip==="function")bip(740,.12,"sine",.05);}else if(typeof bip==="function")bip(220,.12);k++;setTimeout(paso,800);return;}
      const total=fin.giroTotal+suma,gano=total>=FINAL.meta,premio=gano?FINAL.premio:0;
      puntos+=suma+premio;finalRes={giro:fin.giroTotal,vos:suma,total,gano,premio};
      datos.mejor=Math.max(datos.mejor,puntos);guardar();
      if(gano&&typeof sonarSFX==="function")sonarSFX("aplausos");
      mostrarMensaje(gano?tCien("🔥 ¡GANARON LA FINAL! ","🔥 YOU WON THE FINAL! ")+total+tCien(" puntos entre los dos · +"," points between you · +")+premio+tCien(" de premio"," prize"):tCien("Sumaron ","You scored ")+total+tCien(". Les faltaron ",". You were ")+(FINAL.meta-total)+tCien(" para la meta. Sumás tus "," short of the goal. You keep your ")+suma+tCien(" puntos."," points."),gano?"acierto":"");
      fase="rondaTerminada";hud();$("#crRonda").textContent="Final";$("#crMultiplicador").textContent="🔥";
      const sig=$("#crSiguiente");sig.hidden=false;sig.textContent="Ver mi resultado";sig.onclick=()=>{$("#crEscenaFinal").hidden=true;terminar();};sig.focus({preventScroll:true});
    };
    setTimeout(paso,700);
  }
  function terminar(){
    if(fase!=="rondaTerminada")return;fase="fin";if(!duelo||equipo)window.GYAAds?.complete("cien-rioplatenses");
    if(resumen.every(r=>r.aciertos===6&&r.errores===0)&&typeof logroDesbloquear==="function")logroDesbloquear("cienPerfecta");
    if(duelo&&!equipo){
      Duelo.enviarFinal({valor:puntos});
      Duelo.mostrarResultado({valor:puntos},{etiqueta:tCien("puntos de la partida","game points"),onVolver:()=>{duelo=false;abrir(raiz.parentElement);}});
      return;
    }
    $("#crEscenaPanel").hidden=true;$("#crSiguiente").hidden=true;$("#crFinal").hidden=false;mostrarMensaje("");
    $("#crFinalDibujo").src=ARTE(puntos>=datos.mejor&&puntos>0?"record":resumen.some(r=>r.aciertos>=4)?"gano":"perdio");
    $("#crResultadoPuntos").textContent=puntos;$("#crResultadoMarca").textContent=equipo?tCien("🤝 Entre los dos, con ","🤝 Together with ")+nombreCompa():tCien("Tu mejor marca: ","Your best score: ")+datos.mejor+tCien(" puntos"," points");
    $("#crOtra").textContent=equipo?(equipo.host?tCien("🤝 Otra partida juntos","🤝 Play again together"):tCien("⏳ Esperá a que ","⏳ Wait for ")+nombreCompa()+tCien(" arranque otra"," to start another")):tCien("Volver a girar ↻","Spin again ↻");
    const lista=$("#crResumen");lista.replaceChildren();
    resumen.forEach((r,i)=>{const p=document.createElement("p"),b=document.createElement("b"),span=document.createElement("span");b.textContent=tCien("Ronda ","Round ")+(i+1)+" · "+r.categoria;span.textContent=r.aciertos+"/6 · "+r.puntos+tCien(" puntos"," points");p.append(b,span);lista.appendChild(p);});
    if(finalRes){const p=document.createElement("p"),b=document.createElement("b"),span=document.createElement("span");b.textContent=tCien("🔥 Ronda final · ","🔥 Final round · ")+(finalRes.gano?tCien("¡ganada!","won!"):tCien("no llegaron","not reached"));span.textContent=finalRes.total+"/"+FINAL.meta+" · +"+(finalRes.vos+finalRes.premio)+tCien(" puntos"," points");p.append(b,span);lista.appendChild(p);}
    hud();$("#crOtra").focus({preventScroll:true});shell?.scrollTo(0,0);
  }
  function compartir(b){
    if(!window.CompartirResultado)return;
    const aciertos=resumen.reduce((a,r)=>a+(r.aciertos||0),0);
    CompartirResultado.abrir({juego:window.GyaRio?GyaRio.cienNombre("100 Rioplatenses Dicen"):"100 Rioplatenses Dicen",logo:window.GyaRio?.extranjero()?ARTE("logo-lat"):ARTE("logo"),archivo:"100-rioplatenses",
      titulo:puntos+tCien(" PUNTOS"," POINTS"),sub:resumen.length+tCien(" rondas · "," rounds · ")+aciertos+tCien(" respuestas encontradas"," answers found"),
      cifras:[["⭐",puntos,tCien("puntos","points")],["✅",aciertos+"/"+(resumen.length*6),tCien("respuestas","answers")],["🎯",resumen.length?Math.max(...resumen.map(r=>r.puntos||0)):0,tCien("mejor ronda","best round")]],
      /* Foto: el panel del juego (categoría, pregunta y tablero de 6 respuestas) de la mejor ronda, tal como quedó. */
      ...(()=>{const mejor=resumen.reduce((m,r)=>r.panel&&(!m||r.puntos>m.puntos)?r:m,null);if(!mejor)return{};const el=$("#crEscenaPanel");let previo=null,oculto=false;
        return{captura:{el,ignorar:".voz-btn"},antes:()=>{previo=el.innerHTML;oculto=el.hidden;el.innerHTML=mejor.panel;el.hidden=false;},despues:()=>{if(previo!==null){el.innerHTML=previo;el.hidden=oculto;}}};})(),anchoTablero:640,ladoTitulo:tCien("Mis rondas","My rounds"),lado:resumen.map((r,i)=>({texto:tCien("Ronda ","Round ")+(i+1)+" · "+r.aciertos+"/6",valor:r.puntos,estado:r.aciertos>=3?"ok":""})),
      filas:resumen.map((r,i)=>({emoji:r.aciertos>=4?"🔥":r.aciertos>=2?"👍":"😅",texto:tCien("Ronda ","Round ")+(i+1)+" · "+r.aciertos+tCien("/6 respuestas","/6 answers"),valor:r.puntos+" pts",estado:r.aciertos>=3?"ok":""})).concat(finalRes?[{emoji:finalRes.gano?"🏆":"⏱",texto:tCien("Ronda final con Giro · ","Final round with Giro · ")+finalRes.total+"/"+FINAL.meta,valor:"+"+(finalRes.vos+finalRes.premio)+" pts",estado:finalRes.gano?"ok":""}]:[]),
      texto:"🎡 "+(window.GyaRio?GyaRio.cienNombre(tCien("100 Rioplatenses Dicen · ","100 Americans Say · ")):tCien("100 Rioplatenses Dicen · ","100 Americans Say · "))+puntos+tCien(" puntos"," points")+"."});
  }
  function tic(){
    const ahora=performance.now(),dt=ahora-ultimo;ultimo=ahora;
    if(!raiz||document.hidden)return;
    if(fase==="giro"){
      espera-=dt;tacMs+=dt;
      if(tacMs>90+(1-Math.max(0,espera)/CIEN_CONFIG.giroMs)*240){if(typeof tac==="function")tac();tacMs=0;}
      if(espera<=0)seleccionar();
    }else if(fase==="seleccion"){espera-=dt;if(espera<=0)mostrarPanel();}
    else if(fase==="final-vos"&&fin){fin.resto-=dt;const r=Math.max(0,fin.resto),z=$("#crFinReloj");if(z){z.querySelector("i").style.width=(r/(FINAL.segundos*1000)*100)+"%";z.querySelector("b").textContent="⏱ "+Math.ceil(r/1000)+" s";z.classList.toggle("apurado",r<=5000);}
      if(fin.resto<=0){mostrarMensaje(tCien("⏱ ¡Tiempo!","⏱ Time's up!"),"error");cerrarFinal();}}
  }
  function visibilidad(){ultimo=performance.now();if(document.hidden)detenerMusicaJuego();else iniciarMusicaJuego();}
  function abrir(contenedor){
    salir();datos=cargar();ronda=0;puntos=0;errores=0;angulo=0;fase="inicio";usadasPartida=[];prepararBanco();
    raiz=document.createElement("div");raiz.className="cr-game";
    raiz.innerHTML='<button type="button" class="ext-volver" id="crVolver">⟵ Extensiones</button><header class="cr-titulo cr-titulo-arte"><h2 class="cr-logo-h"><img class="cr-logo" src="'+ARTE("logo")+'" alt="'+tCien("100 Rioplatenses Dicen","100 Americans Say")+'" draggable="false"></h2></header><div class="cr-hud"><div><small>Ronda</small><b id="crRonda"></b></div><div><small>Puntos</small><b id="crPuntos"></b></div><div><small>Mejor</small><b id="crMejor"></b></div><div class="cr-multi"><small>Multiplicador</small><b id="crMultiplicador"></b></div></div><section id="crEscenaRuleta"><h3 id="crRuletaTitulo">¿Qué tema te toca?</h3><div id="crRuleta" class="cr-ruleta"><div class="cr-aro"><div id="crDisco"></div></div><div id="crLuces" aria-hidden="true"></div><div class="cr-puntero" aria-hidden="true"></div><div class="cr-centro"><strong>100</strong><span>DICEN</span></div></div><p id="crSeleccion" class="cr-seleccion" aria-live="polite">12 temas · una nueva sorpresa en cada giro</p><div id="crIntro"><button id="crJugar" class="cr-principal" type="button">Girar y jugar <span>↻</span></button><button id="crEquipo" class="cr-rendirse" type="button" data-equipo="cien-colab">🤝 Jugá colaborativo con tu amigo</button><button id="crDuelo" class="cr-rendirse" type="button">⚔️ Jugá contra un amigo</button><p class="cr-reglas">Descubrí las 6 respuestas del panel.<br>3 rondas · 3 errores por ronda · puntos ×1, ×2 y ×3<br>🔥 y al final, la ronda final con Giro</p><button type="button" class="cr-ayuda-btn" id="crAyudaBtn">❓ Cómo se juega</button></div></section><section id="crEscenaPanel" hidden><div class="cr-panel-cabecera"><span id="crCategoria"></span><div id="crFallos" role="img"><i><img src="'+ARTE("error")+'" alt=""></i><i><img src="'+ARTE("error")+'" alt=""></i><i><img src="'+ARTE("error")+'" alt=""></i></div></div><div class="voz-fila"><h3 id="crPregunta"></h3><button type="button" class="voz-btn" id="crEscuchar" aria-label="Escuchar la pregunta">🔊</button></div><div id="crTablero" class="cr-tablero"></div></section><section id="crEscenaFinal" class="cr-final-rapida" hidden></section><div id="crControles"><p id="crMensaje" class="cr-mensaje" role="status"></p><form id="crForm" autocomplete="off" hidden><label class="cr-sr" for="crEntrada">'+tCien("Tu respuesta para el panel","Your answer for the board")+'</label><div class="cr-fila"><input id="crEntrada" maxlength="80" placeholder=tCien("Tu respuesta…","Your answer…") autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="send"><button id="crEnviar" type="submit">Enviar</button></div></form><button id="crRendirse" class="cr-rendirse" type="button" hidden>'+tCien("Me rindo · mostrar respuestas","I give up · show answers")+'</button><button id="crSiguiente" class="cr-principal" type="button" hidden></button><div id="crOnline" class="cr-online"><button id="crEquipo2" class="cr-rendirse" type="button">'+tCien("🤝 Pedile ayuda a un amigo y jueguen juntos","🤝 Ask a friend for help and play together")+'</button><button id="crDuelo2" class="cr-rendirse" type="button">'+tCien("⚔️ Jugá contra un amigo","⚔️ Play against a friend")+'</button></div></div><section id="crFinal" class="cr-final" hidden><img class="cr-final-dibujo" id="crFinalDibujo" src="'+ARTE("gano")+'" alt="" draggable="false"><small>¡LAS TRES RONDAS COMPLETAS!</small><h3>Así quedó tu partida</h3><strong id="crResultadoPuntos"></strong><span>puntos</span><p id="crResultadoMarca"></p><div id="crResumen"></div><button id="crOtra" class="cr-principal" type="button">Volver a girar ↻</button><button id="crCompartir" class="cr-boton" type="button">📲 Compartir resultado</button></section><p class="cr-nota">Edición de práctica · respuestas y puntajes de juego, sin encuesta real.</p><div id="crBienvenida" class="cr-bienv"><div class="cr-bienv-caja"><button type="button" class="cr-bienv-x" id="crBienvX" aria-label="Cerrar">✕</button><img class="cr-conductora" src="'+ARTE("personaje")+'" alt="" draggable="false"><h3>¡Bienvenidos a 100&nbsp;Rioplatenses Dicen!</h3><p class="cr-bienv-intro">La ruleta elige el tema y te hago una pregunta. Tenés que adivinar las <b>6 respuestas</b> que dio la gente.</p><ul><li><span>✍️</span><em>Escribí una respuesta y mandala: si está en el panel, sumás sus puntos.</em></li><li><span>❌</span><em>Tenés <b>3 errores</b> por ronda. Al tercero se revelan las que faltan.</em></li><li><span>🔥</span><em>Son <b>3 rondas</b> y los puntos valen ×1, ×2 y ×3.</em></li><li><span>👥</span><em>También podés jugar con un amigo.</em></li></ul><button type="button" class="cr-principal" id="crBienvOk">¡A jugar!</button></div></div>';
    contenedor.appendChild(raiz);window.GyaGameLocale?.paint(raiz);shell=raiz.closest(".ext-shell");shell?.classList.add("cr-abierta");dibujarRuleta();hud();
    $("#crVolver").onclick=()=>Extensiones.abrirLobby();
    $("#crJugar").onclick=iniciar;$("#crOtra").onclick=()=>{if(equipo){if(equipo.host){$("#crFinal").hidden=true;rondaEquipo();}return;}iniciar();};$("#crCompartir").onclick=e=>compartir(e.currentTarget);
    $("#crDuelo").onclick=iniciarDuelo;$("#crEquipo").onclick=iniciarEquipo;$("#crDuelo2").onclick=iniciarDuelo;$("#crEquipo2").onclick=iniciarEquipo;if(ru()){$("#crDuelo").hidden=true;$("#crEquipo").hidden=true;}
    const bienv=$("#crBienvenida"),cerrarBienv=()=>{bienv.hidden=true;};
    $("#crBienvOk").onclick=cerrarBienv;$("#crBienvX").onclick=()=>{bienv.hidden=true;try{window.Extensiones?.abrirLobby();}catch(_){}};bienv.onclick=e=>{if(e.target===bienv)cerrarBienv();};
    $("#crAyudaBtn").onclick=()=>{bienv.hidden=false;};
    $("#crEscuchar").onclick=()=>{if(pregunta){if(ru())leerRuso(pregunta.pregunta);else if(typeof hablar==="function")hablar(pregunta.pregunta,audioMusica);}};
    $("#crForm").onsubmit=e=>{e.preventDefault();enviar();};$("#crRendirse").onclick=cerrarRonda;
    $("#crEnviar").onpointerdown=e=>e.preventDefault();$("#crEntrada").onbeforeinput=e=>{if(fase!=="responder"&&fase!=="final-vos")e.preventDefault();};
    document.addEventListener("visibilitychange",visibilidad);window.visualViewport?.addEventListener("resize",ajustarPantalla);window.visualViewport?.addEventListener("scroll",ajustarPantalla);window.addEventListener("resize",ajustarPantalla);
    ultimo=performance.now();intervalo=setInterval(tic,CIEN_CONFIG.ticMs);ajustarPantalla();iniciarMusicaJuego();
  }
  function salir(){
    clearInterval(intervalo);intervalo=null;document.removeEventListener("visibilitychange",visibilidad);
    window.visualViewport?.removeEventListener("resize",ajustarPantalla);window.visualViewport?.removeEventListener("scroll",ajustarPantalla);window.removeEventListener("resize",ajustarPantalla);
    shell?.classList.remove("cr-abierta");
    raiz=null;shell=null;fase="inicio";pregunta=null;encontradas=[];fin=null;finalRes=null;
    if("speechSynthesis" in window)speechSynthesis.cancel();
    detenerMusicaJuego();
    if(typeof sincronizarMusica==="function")sincronizarMusica();
    if(typeof Duelo!=="undefined")Duelo.salir();
    duelo=false;preguntasDuelo=null;if(equipo)clearInterval(equipo.latido);equipo=null;
  }
  return{duelo:iniciarDuelo,abrir,salir,enviar,mejorPuntaje:()=>cargar().mejor,_final:()=>fin};
})();
window.CienRioplatenses=CienRioplatenses;
