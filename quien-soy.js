/* ¿Quién soy?: el clásico de la frente (tipo Heads Up). Se elige una
   categoría y el celular muestra una palabra gigante; los demás la
   describen y el que tiene el celular en la frente adivina. Un toque en
   cualquier lado = ¡Acerté!; dos toques rápidos = Paso (no hace falta
   saber dónde tocar con el celular en la frente). Pantalla completa, sin
   apagarse y sin "atrás" (PantallaFija). Para cortar antes: ✕ Salir y confirmar.
   Récord en gya_quien_soy; Vistas evita repetir palabras entre días. */
const QuienSoy=(()=>{
  const CLAVE="gya_quien_soy",TIEMPOS=[30,40,50];
  let raiz=null,cat=null,tiempo=40,mejor=0,partidas=0,jugando=false,palabras=[],idx=0,resultados=[],fin=0,timer=0,cuenta=0,bloqueoToque=0,toqueEspera=0;
  function cargar(){try{const d=JSON.parse(localStorage.getItem(CLAVE));if(d&&typeof d==="object"){mejor=Number(d.mejor)||0;partidas=Number(d.partidas)||0;if(TIEMPOS.includes(d.tiempo))tiempo=d.tiempo;}}catch(e){}}
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify({mejor,partidas,tiempo}));}catch(e){}}
  cargar();
  const q=id=>raiz.querySelector("#"+id);
  const mezclar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const ARTE=["cat_famosos","cat_personajes","cat_animales","cat_casa","cat_oficios","cat_mezcla","logo","como","frente","ok","paso","reloj","tiempo","trofeo","fondo"];
  const src=n=>"assets/quien-soy/"+n+".webp";
  const ico=(n,c="qs-ico")=>`<img class="${c}" src="${src(n)}" alt="" draggable="false">`;
  const CORTO={casa:"Casa"};
  const tarjeta=(id,nom)=>`<button type="button" class="qs-tarjeta${cat&&id===cat.id?" ultima":""}" data-cat="${id}" style="background-image:url(${src("cat_"+id)})"><span>${esc(nom)}</span></button>`;
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
  function abrir(contenedor){
    salir();cargar();
    raiz=document.createElement("section");raiz.className="qs";
    contenedor.appendChild(raiz);
    PantallaFija.bienvenida(contenedor,{titulo:"¿Quién soy?",alt:"¿Quién soy?",dibujo:src("como"),items:[["1️⃣",gyaT("Elegí una categoría y ponete el celular en la <b>frente</b>, con la pantalla mirando a tus amigos (vos no la ves).","Pick a category and hold the phone on your <b>forehead</b>, screen facing your friends (you can't see it).")],["2️⃣",gyaT("Tus amigos ven la palabra y te la <b>describen sin decirla</b>.","Your friends see the word and <b>describe it without saying it</b>.")],["3️⃣",gyaT("Adiviná todas las que puedas antes de que se acabe el <b>tiempo</b>.","Guess as many as you can before <b>time</b> runs out.")],["🎙️",gyaT("<b>Decí la palabra en voz alta</b> y el juego la reconoce solo (o <b>un toque</b> si acertaste · <b>dos toques</b> o «paso» para pasar).","<b>Say the word out loud</b> and the game recognizes it (or <b>one tap</b> if you got it · <b>two taps</b> or «skip» to pass).")],["🌐",gyaT("<b>Jugá con un amigo</b>: vos das vuelta el celular y tu amigo vota desde el suyo.","<b>Play with a friend</b>: you flip your phone and your friend votes from theirs.")]]});
    ARTE.forEach(n=>{const i=new Image();i.src=src(n);});
    inicio();
  }
  function inicio(){
    cerrarSala();PantallaFija.desactivar();
    const cats=window.QUIEN_SOY_CATEGORIAS||[];
    raiz.innerHTML=`<div class="mg-panel qs-panel">
      <h3 class="qs-titulo-cat" style="margin:0 0 10px;text-align:center;font-size:1.2rem">${gyaT("Elegí tu categoría y comenzá","Pick your category and start")}</h3>
      <div class="qs-sub">${ico("reloj")} ${gyaT("Tiempo","Time")}</div>
      <div class="qns-rangos" id="qsTiempos">${TIEMPOS.map(t=>`<button type="button" data-t="${t}">${t} s</button>`).join("")}</div>
      <div class="qs-sub">📱 ${gyaT("Con un celular","One phone")}</div>
      <div class="qs-cats qs-tarjetas">${cats.map(c=>tarjeta(c.id,(gyaEn()?{casa:"Home"}:CORTO)[c.id]||c.nombre)).join("")}${tarjeta("mezcla",gyaT("Mezcla","Mix"))}</div>
      <div class="qs-sub">🌐 ${gyaT("O jugá con un amigo: vos das vuelta el celular y tu amigo vota","Or play with a friend: you flip your phone and your friend votes")}</div>
      <button type="button" class="mg-principal" id="qsWpp">🌐 ${gyaT("Jugá con un amigo","Play with a friend")}</button>
      <div style="display:flex;gap:8px;margin-top:8px"><input id="qsCod" maxlength="4" placeholder="${gyaT("CÓDIGO","CODE")}" autocomplete="off" autocapitalize="characters" style="flex:1;min-width:0;text-transform:uppercase;text-align:center;letter-spacing:.15em;font-weight:900;border-radius:12px;border:1px solid #ffffff33;background:#1B0F2A;color:#fff;padding:10px"><button type="button" id="qsUnir" style="flex:1">🔑 ${gyaT("Entrar con código","Join with code")}</button></div>
      <p class="imp-ayuda" id="qsEstado" role="status"></p>
    </div>`;
    const pintarT=()=>raiz.querySelectorAll("#qsTiempos button").forEach(b=>b.classList.toggle("activo",Number(b.dataset.t)===tiempo));pintarT();
    q("qsTiempos").onclick=e=>{const b=e.target.closest("button[data-t]");if(!b)return;tiempo=Number(b.dataset.t);guardar();pintarT();};
    raiz.querySelector(".qs-cats").onclick=e=>{const b=e.target.closest("button[data-cat]");if(b)empezar(b.dataset.cat);};
    q("qsWpp").onclick=crearSala;
    q("qsUnir").onclick=()=>{const c=(q("qsCod").value||"").toUpperCase().trim();if(/^[A-HJ-NP-Z2-9]{4}$/.test(c))unirse(c,"");else estadoOn(gyaT("Escribí el código de 4 letras que te pasaron.","Type the 4-letter code you got."));};
  }
  function elegirPalabras(id){
    const cats=window.QUIEN_SOY_CATEGORIAS||[];
    const lista=id==="mezcla"?cats.flatMap(c=>c.palabras):(cats.find(c=>c.id===id)||cats[0]).palabras;
    Vistas.unir("quien_soy");
    const libres=Vistas.filtrar("quien_soy",lista,x=>x);
    /* Primero las que no salieron; si no alcanzan, se completan con el resto. */
    return mezclar(libres).concat(mezclar(lista.filter(x=>!libres.includes(x))));
  }
  function empezar(id){
    const cats=window.QUIEN_SOY_CATEGORIAS||[];
    cat=id==="mezcla"?{id:"mezcla",nombre:gyaT("Mezcla","Mix"),emoji:"🎲"}:cats.find(c=>c.id===id);if(!cat)return;
    palabras=elegirPalabras(id);idx=0;resultados=[];
    raiz.innerHTML=`<div class="qns-pantalla qs-juego" id="qsJuego">
      <div class="qs-tope"><span id="qsCat">${cat.emoji} ${esc(cat.nombre)}</span><span class="qs-crono">${ico("reloj")}<b id="qsReloj">${tiempo}</b></span><button type="button" class="pf-salir" id="qsSalir">✕ ${gyaT("Salir","Exit")}</button></div>
      <div class="qs-zona qs-toda"><span>${ico("ok")} ${gyaT("1 toque o decila = ¡Acerté!","1 tap or say it = Got it!")}</span><span>${ico("paso")} ${gyaT("2 toques o «paso» = Paso","2 taps or «skip» = Skip")}</span></div>
      ${ico("frente","qs-frente")}
      <img class="qs-marca" id="qsMarca" alt="" draggable="false">
      <div class="qs-palabra" id="qsPalabra"></div>
      <div class="qns-pie" id="qsPie"></div>
    </div>`;
    PantallaFija.activar({orientacion:"landscape"});
    const juego=q("qsJuego");
    ["touchstart","touchmove","contextmenu","dblclick"].forEach(t=>juego.addEventListener(t,e=>{if(e.target.closest(".pf-salir"))return;if(e.cancelable)e.preventDefault();},{passive:false}));
    /* Un toque = acierto (se espera un instante por si viene el segundo); dos = paso. */
    raiz.querySelector(".qs-zona").addEventListener("pointerdown",e=>{e.preventDefault();
      if(!jugando||Date.now()<bloqueoToque)return;
      if(toqueEspera){clearTimeout(toqueEspera);toqueEspera=0;responder(false);return;}
      toqueEspera=setTimeout(()=>{toqueEspera=0;responder(true);},320);});
    PantallaFija.confirmar(q("qsSalir"),terminar);
    /* Cuenta regresiva para llegar a ponérselo en la frente. */
    let n=3;jugando=false;const pal=q("qsPalabra");pal.classList.add("qns-cuenta");q("qsPie").textContent=gyaT("Ponete el celular en la frente","Hold the phone on your forehead");q("qsPie").hidden=false;
    const paso=()=>{if(!raiz)return;if(n>0){pal.textContent=n;if(typeof bip==="function")bip(520,.08);n--;cuenta=setTimeout(paso,1000);return;}
      pal.classList.remove("qns-cuenta");q("qsPie").hidden=true;q("qsJuego").classList.add("en-juego");jugando=true;fin=Date.now()+tiempo*1000;yaOidoK=-1;escucharLocal();mostrar();reloj();};
    paso();
  }
  function mostrar(){
    if(idx>=palabras.length){terminar();return;}
    const pal=q("qsPalabra"),w=palabras[idx];pal.textContent=w;
    pal.style.fontSize=w.length>14?"min(13vw,17vh)":w.length>9?"min(16vw,22vh)":"min(20vw,28vh)";
  }
  function reloj(){
    if(!raiz||!jugando)return;
    const r=Math.max(0,Math.ceil((fin-Date.now())/1000));q("qsReloj").textContent=r;
    if(r<=5&&r>0&&typeof bip==="function"&&q("qsReloj").dataset.u!==String(r)){q("qsReloj").dataset.u=String(r);bip(880,.07);}
    if(r<=0){terminar();return;}
    timer=setTimeout(reloj,200);
  }
  /* 14/12/2026 (Gonzalo): como ¿Qué número soy?, el celular escucha. El que adivina dice la
     palabra en voz alta y el juego la reconoce y marca ✅ solo (con los mismos sonidos fuertes y
     el cartel ✔); «paso» pasa. Los toques y los botones siguen andando igual. */
  const archivo=(f,max)=>{try{if(typeof window.sonidoPermitido==="function"&&!sonidoPermitido())return;const a=new Audio(f);a.volume=1;a.play().catch(()=>{});if(max)setTimeout(()=>{try{a.pause();}catch(e){}},max);}catch(e){}};
  const fuerte=(f,d,t="sine")=>{try{window.bip?.(f,d,t,.22);}catch(e){}};
  function cartel(txt,color,fondo){try{const el=document.createElement("div");el.textContent=txt;el.style.cssText="position:fixed;inset:0;display:grid;place-items:center;font:900 40vmin/1 system-ui;color:"+color+";background:"+fondo+";z-index:2147483000;pointer-events:none;transition:opacity .35s";document.body.append(el);setTimeout(()=>{el.style.opacity="0";},650);setTimeout(()=>el.remove(),1050);}catch(e){}}
  const SND={ok(){cartel("✔","#4dff88","#0a4a2299");fuerte(660,.12);setTimeout(()=>fuerte(880,.12),110);setTimeout(()=>fuerte(1320,.25),220);archivo("assets/audio/festejo-frase.mp3",1300);try{window.vibrar?.(60);}catch(e){}},
    paso(){cartel("⏭","#FFD65C","#4a3a0a88");fuerte(300,.18,"triangle");try{window.vibrar?.(20);}catch(e){}}};
  const normV=t=>String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9ñ ]+/g," ").replace(/\s+/g," ").trim();
  /* ¿Lo que oyó contiene la palabra? Nombres largos: alcanza con la palabra más larga (ej. «Suárez»). */
  function dijo(oido,palabra){const o=" "+normV(oido)+" ",w=normV(palabra);if(!w)return false;if(o.includes(" "+w+" "))return true;
    const partes=w.split(" ").filter(x=>x.length>=4&&!["de","del","la","los","las","el"].includes(x));if(partes.length>1){const larga=partes.sort((a,b)=>b.length-a.length)[0];if(larga.length>=5&&o.includes(" "+larga+" "))return true;}return false;}
  const dijoPaso=oido=>/(^| )(paso|pasar|pasapalabra|siguiente|no se)( |$)/.test(normV(oido));
  const Oido=(()=>{let rec=null,quiere=false,alOir=null,reint=0;
    const hay=()=>!!(window.SpeechRecognition||window.webkitSpeechRecognition);
    function arrancar(){if(!quiere||rec||document.hidden||!hay())return;
      const C=window.SpeechRecognition||window.webkitSpeechRecognition,r=new C();rec=r;r.lang=gyaEn()?"en-US":"es-UY";r.continuous=true;r.interimResults=true;r.maxAlternatives=4;
      r.onresult=e=>{if(rec!==r)return;for(let i=e.resultIndex||0;i<e.results.length;i++){const alts=Array.from(e.results[i]).map(a=>String(a.transcript||""));if(alOir)alOir(alts,e.results[i].isFinal);}};
      r.onerror=e=>{if(rec!==r)return;if(["not-allowed","service-not-allowed","audio-capture","language-not-supported"].includes(e.error)){quiere=false;}};
      r.onend=()=>{if(rec!==r)return;rec=null;if(quiere)reint=setTimeout(arrancar,300);};
      try{r.start();}catch(e){rec=null;reint=setTimeout(arrancar,700);}}
    return{hay,prender(f){alOir=f;quiere=true;arrancar();},apagar(){quiere=false;alOir=null;clearTimeout(reint);if(rec){const r=rec;rec=null;r.onend=r.onresult=r.onerror=null;try{r.abort();}catch(e){}}}};})();
  let yaOidoK=-1;
  /* Escucha para el modo de un celular: compara con la palabra que está en pantalla. */
  function escucharLocal(){if(!Oido.hay())return;Oido.prender((alts,fin)=>{if(!jugando)return;const w=palabras[idx];if(yaOidoK===idx)return;
    if(alts.some(a=>dijo(a,w))){yaOidoK=idx;responder(true);return;}if(fin&&alts.some(dijoPaso)){yaOidoK=idx;responder(false);}});}
  function responder(ok){
    if(!jugando||Date.now()<bloqueoToque)return;
    bloqueoToque=Date.now()+250;
    resultados.push({w:palabras[idx],ok});Vistas.marcar("quien_soy",palabras[idx]);idx++;
    const j=q("qsJuego");j.classList.remove("flash-ok","flash-paso");void j.offsetWidth;j.classList.add(ok?"flash-ok":"flash-paso");
    const m=q("qsMarca");m.src=src(ok?"ok":"paso");m.classList.remove("pop");void m.offsetWidth;m.classList.add("pop");
    if(ok)SND.ok();else SND.paso();
    mostrar();
  }
  function terminar(){
    Oido.apagar();clearTimeout(timer);clearTimeout(cuenta);clearTimeout(toqueEspera);toqueEspera=0;
    const habiaJugado=jugando||resultados.length;jugando=false;PantallaFija.desactivar();
    if(!raiz)return;
    if(!habiaJugado){inicio();return;}
    const aciertos=resultados.filter(r=>r.ok).length;partidas++;window.GYAAds?.complete("quien-soy");
    const record=aciertos>mejor;if(record)mejor=aciertos;guardar();
    raiz.innerHTML=`<div class="mg-panel qs-panel">${ico(record&&aciertos?"trofeo":"tiempo","qs-final")}<h3 class="qs-final-t">${record&&aciertos?gyaT("¡Récord!","New record!"):gyaT("¡Tiempo!","Time's up!")}</h3>
      <div class="qs-total"><b>${aciertos}</b> ${gyaT("acierto"+(aciertos===1?"":"s"),"correct")}</div>
      <ul class="qs-lista">${resultados.map(r=>`<li class="${r.ok?"ok":"no"}">${r.ok?"✔":"✘"} ${esc(r.w)}</li>`).join("")}</ul>
      <button type="button" class="mg-principal" id="qsOtra">🔄 ${gyaT("Otra ronda","Another round")}</button>
      <button type="button" id="qsCambiar">${gyaT("Cambiar categoría","Change category")}</button>
    </div>`;
    q("qsOtra").onclick=()=>empezar(cat.id);q("qsCambiar").onclick=inicio;
    if(typeof bip==="function"){bip(523,.15);setTimeout(()=>bip(784,.25),160);}
  }
  /* ===== Jugá con un amigo (14/12/2026, pedido de Gonzalo): cada uno con su celular.
     El que adivina NO ve la palabra; los demás la ven en su celular, se la describen
     (en persona, por llamada o audio) y tocan ✅ si acertó o ⏭ para pasar.
     El anfitrión manda el estado (est) y decide. Link ?quien=<SALA>&de=<nombre>. */
  const CHARS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",VUELTAS_ON=2;
  const yo=()=>((typeof perfil!=="undefined"&&perfil&&perfil.nombre)||"Jugador").slice(0,14);
  const COLORES=["#E5197C","#1F6FB2","#1E9B7A","#F5B301","#7B3FE4","#FF6B3D","#00A8B5","#C2185B","#5C6BC0","#43A047","#8D6E63","#EC407A"];
  let on=null,mazoOn=[],idxOn=0;
  const tema=()=>"gyaquien/"+on.sala;
  function publicar(m){if(!on)return;m.pid=on.pid;try{on.cli&&on.cli.connected&&on.cli.publish(tema(),JSON.stringify(m));}catch(e){}}
  function mandar(m){if(!on)return;publicar(m);manejar(m);}
  const nombreCat=id=>{if(id==="mezcla")return gyaT("Mezcla","Mix");const c=(window.QUIEN_SOY_CATEGORIAS||[]).find(x=>x.id===id);return c?c.nombre:id;};
  function nuevaSala(host,sala){
    cerrarSala();
    on={cli:null,sala,host,pid:Math.random().toString(36).slice(2,10),s:null,key:"",timers:[],fin:0,finRonda:-1,nRes:0,finContado:""};
    if(host){on.h={sala,hostPid:on.pid,fase:"lobby",jug:[{pid:on.pid,nombre:yo()}],orden:[],pts:{},jugados:0,total:0,adivina:"",cat:"mezcla",tiempo,dur:tiempo*1000,ronda:0,palabra:"",k:0,res:[]};on.s=on.h;}
  }
  function conectarSala(listo){
    const mio=on;if(!mio)return;
    if(typeof MultiBroker==="undefined"){estadoOn(gyaT("No se pudo cargar la conexión. Probá de nuevo.","Could not load the connection."));return;}
    reintentarOn(false);estadoOn(gyaT("Conectando…","Connecting…"));
    MultiBroker.conectar(()=>{
      if(on!==mio){try{mio.cli&&mio.cli.end(true);}catch(e){}return;}
      mio.cli.subscribe(tema());
      mio.cli.on("message",(t,pl)=>{if(on!==mio||t!==tema())return;let m;try{m=JSON.parse(pl.toString());}catch(e){return;}if(m.pid===mio.pid)return;manejar(m);});
      estadoOn("");listo();
    },()=>{if(on!==mio)return;estadoOn(gyaT("No se pudo conectar ("+(window.gyaFalloConexion||"sin respuesta")+"). Probá con datos del celular o tocá Reintentar.","Could not connect. Try mobile data or tap Retry."));reintentarOn(true);},
    cl=>{if(on===mio)mio.cli=cl;else try{cl.end(true);}catch(e){}});
    mio.reconectar=()=>conectarSala(listo);
  }
  function estadoOn(t){const e=raiz&&raiz.querySelector("#qsEstado");if(e)e.textContent=t;}
  function reintentarOn(v){const b=raiz&&raiz.querySelector("#qsReintentar");if(b)b.hidden=!v;}
  function crearSala(){
    nuevaSala(true,Array.from({length:4},()=>CHARS[Math.floor(Math.random()*CHARS.length)]).join(""));
    render();conectarSala(()=>{on.timers.push(setInterval(()=>{if(on&&on.host)difundir();},2500));difundir();});
  }
  function unirse(sala,de){
    nuevaSala(false,sala);on.de=de||"";render();
    conectarSala(()=>{const hola=()=>{if(on&&!(on.s&&on.s.jug.some(j=>j.pid===on.pid)))mandar({t:"hola",nombre:yo()});};hola();on.timers.push(setInterval(hola,2000));});
  }
  function cerrarSala(){
    try{Oido.apagar();}catch(e){}
    if(!on)return;const c=on.cli;
    try{if(c&&c.connected)c.publish(tema(),JSON.stringify({t:"chau",pid:on.pid}));}catch(e){}
    on.timers.forEach(t=>{clearInterval(t);clearTimeout(t);});clearTimeout(on.tSig);clearTimeout(on.tFin);clearTimeout(on.tReloj);
    on=null;if(c)setTimeout(()=>{try{c.end(true);}catch(e){}},300);
  }
  /* --- anfitrión --- */
  function difundir(){if(!on||!on.host)return;const h=on.h;mandar({t:"est",s:h,q:h.fase==="jugando"?Math.max(0,h.finHost-Date.now()):0});}
  function empezarPartida(){
    const h=on.h;if(h.jug.length<2){estadoOn(gyaT("Falta que entre al menos un amigo más.","At least one more friend has to join."));return;}
    mazoOn=elegirPalabras(h.cat);idxOn=0;
    h.tiempo=tiempo;h.dur=tiempo*1000;h.orden=h.jug.map(j=>j.pid);h.pts={};h.jugados=0;h.total=h.orden.length*VUELTAS_ON;h.partida=(h.partida||0)+1;
    previaTurno();
  }
  function previaTurno(){
    const h=on.h,pres=h.orden.filter(p=>h.jug.some(j=>j.pid===p));
    if(pres.length<2||h.jugados>=h.total){h.fase="fin";difundir();return;}
    h.adivina=pres[h.jugados%pres.length];h.fase="previa";h.res=[];difundir();
  }
  function sacarPalabra(){const w=mazoOn[idxOn%Math.max(1,mazoOn.length)]||"?";idxOn++;return w;}
  function empezarTurno(){
    const h=on.h;h.ronda++;h.res=[];h.k=0;h.palabra=sacarPalabra();h.dur=h.tiempo*1000;h.finHost=Date.now()+h.dur;h.fase="jugando";difundir();
    clearTimeout(on.tFin);const r=h.ronda;on.tFin=setTimeout(()=>{if(on&&on.h.fase==="jugando"&&on.h.ronda===r)cerrarTurno();},h.dur);
  }
  function cerrarTurno(){
    const h=on.h;if(h.fase!=="jugando")return;clearTimeout(on.tFin);
    h.pts[h.adivina]=(h.pts[h.adivina]||0)+h.res.filter(r=>r.ok).length;h.jugados++;h.fase="resumen";difundir();
    clearTimeout(on.tSig);on.tSig=setTimeout(()=>{if(on&&on.host&&on.h.fase==="resumen")previaTurno();},7000);
  }
  function quitar(pid){
    const h=on.h;if(pid===on.pid)return;h.jug=h.jug.filter(j=>j.pid!==pid);
    if(pid===h.adivina&&h.fase==="previa"){h.jugados++;previaTurno();return;}
    if(pid===h.adivina&&h.fase==="jugando"){cerrarTurno();return;}
    if(h.fase==="jugando"&&h.jug.length<2){cerrarTurno();return;}
    difundir();
  }
  /* --- mensajes --- */
  function manejar(m){
    if(!on||!m||typeof m!=="object")return;const h=on.host?on.h:null;
    switch(m.t){
      case "est":
        if(on.host&&m.pid!==on.pid)return;if(!m.s||!Array.isArray(m.s.jug))return;
        if(!on.host&&on.s&&on.s.hostPid&&m.s.hostPid!==on.s.hostPid)return;
        on.s=m.s;if(m.s.fase==="jugando"&&on.finRonda!==m.s.ronda){on.finRonda=m.s.ronda;on.fin=Date.now()+(Number(m.q)||m.s.dur);on.nRes=0;}
        render();break;
      case "hola":
        if(!h)return;if(!h.jug.some(j=>j.pid===m.pid)){if(h.jug.length>=12)return;h.jug.push({pid:m.pid,nombre:String(m.nombre||"Jugador").slice(0,14)});}
        difundir();break;
      case "chau":if(h){quitar(m.pid);return;}if(on.s&&m.pid===on.s.hostPid)salaCerrada();break;
      case "listo":if(h&&h.fase==="previa"&&m.pid===h.adivina)empezarTurno();break;
      case "marca":
        if(h&&h.fase==="jugando"&&m.ronda===h.ronda&&m.k===h.k&&m.pid!==h.adivina){
          h.res.push({w:h.palabra,ok:!!m.ok});try{Vistas.marcar("quien_soy",h.palabra);}catch(e){}
          h.k++;h.palabra=sacarPalabra();difundir();}
        break;
      case "cat":if(h&&h.fase==="lobby"&&m.pid===h.hostPid){h.cat=m.c;difundir();}break;
    }
  }
  /* --- pantallas --- */
  const nombreDe=pid=>{const j=on.s&&on.s.jug.find(x=>x.pid===pid);return j?j.nombre:"?";};
  const colorDe=pid=>{const i=on.s?Math.max(0,on.s.jug.findIndex(x=>x.pid===pid)):0;return COLORES[i%COLORES.length];};
  const marcadorOn=()=>`<div class="kar-marcador qs-marc" id="qsMarc" style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:10px">${on.s.jug.map(j=>`<span style="background:${colorDe(j.pid)}33;border:1px solid ${colorDe(j.pid)};border-radius:999px;padding:4px 10px;font-weight:800;font-size:.85rem">${esc(j.nombre)}${j.pid===on.pid?gyaT(" (vos)"," (you)"):""} · <b>${on.s.pts[j.pid]||0}</b></span>`).join("")}</div>`;
  const BTN_ON=(c)=>`style="border:0;border-radius:14px;padding:14px;font-weight:900;font-size:1.05rem;color:#fff;box-shadow:0 4px 0 #0007;width:100%;margin-top:8px;font-family:inherit;background:${c}"`;
  const pantallaOn=html=>{raiz.innerHTML=`<div class="qs-panel qs-on" style="max-width:480px;margin:8px auto;padding:14px;text-align:center;background:#24163A;border:1px solid #ffffff22;border-radius:18px"><button type="button" class="pf-salir" id="qsSalirOn" style="position:static;width:auto;margin:0 0 8px auto;display:block;padding:6px 12px">✕ ${gyaT("Salir","Exit")}</button>${html}</div>`;PantallaFija.confirmar(q("qsSalirOn"),inicio);};
  function render(){
    if(!raiz||!on)return;const s=on.s;
    const key=s?s.fase+"|"+s.ronda+"|"+s.jugados+"|"+(s.partida||0)+"|"+(s.fase==="previa"?s.adivina:""):"conectando";
    if(key!==on.key){on.key=key;dibujar();}else actualizar();
  }
  function lobbyOn(){
    const s=on.s,host=on.host,cats=window.QUIEN_SOY_CATEGORIAS||[];PantallaFija.desactivar();
    raiz.innerHTML=`<div class="mg-panel qs-panel"><h3>🌐 ${gyaT("Sala de ¿Quién soy?","Who am I? room")}</h3>
      ${host?`<p>${gyaT("Invitá a tus amigos: cada uno juega <b>desde su celular</b>. El que adivina da vuelta el celular y se lo pone en la frente; los demás ven la palabra en su celular, se la describen y votan ✅ si acertó. Pueden estar juntos o hablando por llamada.","Invite your friends: everyone plays <b>on their own phone</b>. The guesser flips their phone onto their forehead; the others see the word, describe it and vote ✅ when they get it. Play together or over a call.")}</p>`
        :`<p>${on.de?gyaT("Sala de <b>"+esc(on.de)+"</b>. ","<b>"+esc(on.de)+"</b>'s room. "):""}${gyaT("Esperando que el anfitrión empiece…","Waiting for the host to start…")}</p>`}
      <div class="dl-codigo">${on.sala}</div>
      ${host?`<button type="button" id="qsInvWpp">📲 ${gyaT("Invitar por WhatsApp","Invite on WhatsApp")}</button><button type="button" id="qsCopiar">📋 ${gyaT("Copiar invitación","Copy invite")}</button>
        <div class="qs-sub">${gyaT("Categoría","Category")}</div>
        <div class="qns-rangos" id="qsCatOn" style="flex-wrap:wrap">${cats.map(c=>`<button type="button" data-c="${c.id}">${esc((gyaEn()?{casa:"Home"}:CORTO)[c.id]||c.nombre)}</button>`).join("")}<button type="button" data-c="mezcla">${gyaT("Mezcla","Mix")}</button></div>
        <p class="imp-ayuda">⏱️ ${tiempo} s ${gyaT("por turno","per turn")} · 🔁 ${VUELTAS_ON} ${gyaT("vueltas","rounds")}</p>`
        :(s?`<p class="imp-ayuda">${gyaT("Categoría","Category")}: <b id="qsCatTxt">${esc(nombreCat(s.cat))}</b></p>`:"")}
      <div class="qs-sub">👥 ${gyaT("En la sala","In the room")}</div><ul class="imp-tabla" id="qsJugs"></ul>
      ${host?`<button type="button" class="mg-principal" id="qsArrancar">▶ ${gyaT("Empezar","Start")}</button>`:""}
      <p class="imp-ayuda" id="qsEstado" role="status"></p><button type="button" id="qsReintentar" hidden>🔄 ${gyaT("Reintentar","Retry")}</button>
      <button type="button" id="qsCerrarSala">✖ ${host?gyaT("Cerrar la sala","Close the room"):gyaT("Salir de la sala","Leave the room")}</button></div>`;
    pintarJugsOn();
    q("qsReintentar").onclick=()=>{if(on&&on.reconectar)on.reconectar();};
    q("qsCerrarSala").onclick=inicio;
    if(host){
      const pintarC=()=>raiz.querySelectorAll("#qsCatOn button").forEach(b=>b.classList.toggle("activo",b.dataset.c===on.h.cat));pintarC();
      q("qsCatOn").onclick=e=>{const b=e.target.closest("button[data-c]");if(!b)return;mandar({t:"cat",c:b.dataset.c});pintarC();};
      q("qsInvWpp").onclick=()=>{try{window.open("https://wa.me/?text="+encodeURIComponent(textoInv()),"_blank");}catch(e){}};
      q("qsCopiar").onclick=()=>{const t=textoInv();try{navigator.clipboard.writeText(t).then(()=>estadoOn(gyaT("✅ Invitación copiada. Pegala en el chat.","✅ Invite copied.")),()=>window.prompt("",t));}catch(e){try{window.prompt("",t);}catch(e2){}}};
      q("qsArrancar").onclick=()=>{if(!on.cli||!on.cli.connected){estadoOn(gyaT("Todavía conectando… esperá un segundo.","Still connecting…"));return;}empezarPartida();};
    }
  }
  function textoInv(){let base="";try{base=location.origin+location.pathname;}catch(e){}
    return gyaT("🤔 ¡Juguemos ¿Quién soy? en Girá y Adiviná! Cada uno desde su celular. Tocá para entrar a mi sala: ","🤔 Let's play Who am I? on Girá y Adiviná! Everyone on their own phone. Tap to join my room: ")+base+"?quien="+on.sala+"&de="+encodeURIComponent(yo())+gyaT(" (código "," (code ")+on.sala+")";}
  function pintarJugsOn(){const ul=raiz&&raiz.querySelector("#qsJugs");if(!ul)return;const s=on.s;
    ul.innerHTML=s?s.jug.map(j=>`<li><span>${esc(j.nombre)}${j.pid===on.pid?gyaT(" (vos)"," (you)"):""}${j.pid===s.hostPid?" 👑":""}</span><b></b></li>`).join(""):`<li><span>${gyaT("Conectando…","Connecting…")}</span></li>`;
    const ct=raiz.querySelector("#qsCatTxt");if(ct&&s)ct.textContent=nombreCat(s.cat);}
  const vueltaTxt=()=>{const s=on.s,n=Math.max(1,s.orden.filter(p=>s.jug.some(j=>j.pid===p)).length);return gyaT("Vuelta "+Math.min(VUELTAS_ON,Math.floor(s.jugados/n)+1)+" de "+VUELTAS_ON,"Round "+Math.min(VUELTAS_ON,Math.floor(s.jugados/n)+1)+" of "+VUELTAS_ON);};
  function dibujar(){
    const s=on.s;
    if(!s||s.fase==="lobby"){lobbyOn();return;}
    PantallaFija.activar();
    const yoAdivino=s.adivina===on.pid;
    if(s.fase==="previa"){
      pantallaOn(`<p class="imp-ayuda">${vueltaTxt()} · ${esc(nombreCat(s.cat))}</p>
        <h3 style="margin:6px 0">${yoAdivino?gyaT("🤔 ¡Te toca adivinar!","🤔 Your turn to guess!"):gyaT("🗣️ Le toca adivinar a","🗣️ Up to guess:")+" "+esc(nombreDe(s.adivina))}</h3>
        <p>${yoAdivino?gyaT("Cuando toques «Estoy listo», <b>date vuelta el celular</b> y ponételo en la frente: la palabra sale en tu pantalla (vos no la mirás). Tu amigo también la ve en su celular, te la describe y <b>vota</b> si acertaste. Tenés <b>"+s.tiempo+" s</b>.","When you tap «I'm ready», <b>flip your phone</b> onto your forehead: the word shows on your screen (don't look). Your friend sees it too, describes it and <b>votes</b> whether you got it. You have <b>"+s.tiempo+" s</b>.")
          :gyaT("Vas a ver la palabra en tu celular: <b>describísela sin decirla</b> y <b>votá</b>: <b>✅ Acertó</b> o <b>⏭ Pasar</b>.","You'll see the word on your phone: <b>describe it without saying it</b> and <b>vote</b>: <b>✅ Got it</b> or <b>⏭ Skip</b>.")}</p>
        ${yoAdivino?`<button type="button" id="qsListoOn" ${BTN_ON("#E5197C")}>▶ ${gyaT("¡Estoy listo!","I'm ready!")}</button>`:`<p class="imp-ayuda">${gyaT("Esperando que "+esc(nombreDe(s.adivina))+" toque «Estoy listo»…","Waiting for "+esc(nombreDe(s.adivina))+" to get ready…")}</p>`}
        ${marcadorOn()}`);
      if(yoAdivino)q("qsListoOn").onclick=()=>{q("qsListoOn").disabled=true;mandar({t:"listo"});};
      return;
    }
    if(s.fase==="jugando"){
      pantallaOn(`<div style="display:flex;justify-content:space-between;align-items:center;font-weight:900"><span>${esc(nombreCat(s.cat))}</span><span>${ico("reloj")} <b id="qsRelojOn">${Math.ceil(s.dur/1000)}</b></span></div>
        <p class="imp-ayuda" style="margin:8px 0 0">${yoAdivino?gyaT("📱 Celu en la frente · decí la palabra en voz alta","📱 Phone on your forehead · say the word out loud"):gyaT("Describile a "+esc(nombreDe(s.adivina))+" sin decirla:","Describe it to "+esc(nombreDe(s.adivina))+" without saying it:")}</p>
        <div id="qsPalOn" style="font-family:'Archivo Black',sans-serif;font-size:${yoAdivino?"3.2rem":"2.3rem"};line-height:1.1;margin:18px 0;color:#FFD65C;word-break:break-word">${esc(s.palabra)}</div>
        <div class="qs-total"><b id="qsAcOn">${s.res.filter(r=>r.ok).length}</b> ${gyaT("aciertos","correct")}</div>
        ${yoAdivino?"":`<div style="display:flex;gap:10px;margin-top:14px"><button type="button" id="qsOkOn" ${BTN_ON("#1E9B7A")}>✅ ${gyaT("Acertó","Got it")}</button><button type="button" id="qsPasoOn" ${BTN_ON("#4A3168")}>⏭ ${gyaT("Pasar","Skip")}</button></div>`}`);
      if(!yoAdivino){const marcar=ok=>{if(Date.now()<(on.bloq||0))return;on.bloq=Date.now()+400;mandar({t:"marca",ronda:s.ronda,k:on.s.k,ok});};q("qsOkOn").onclick=()=>marcar(true);q("qsPasoOn").onclick=()=>marcar(false);}
      if(yoAdivino&&Oido.hay()){on.oidoK=-1;Oido.prender((alts,finl)=>{const t=on&&on.s;if(!t||t.fase!=="jugando"||t.adivina!==on.pid||on.oidoK===t.k)return;
        if(alts.some(a=>dijo(a,t.palabra))){on.oidoK=t.k;mandar({t:"marca",ronda:t.ronda,k:t.k,ok:true});return;}
        if(finl&&alts.some(dijoPaso)){on.oidoK=t.k;mandar({t:"marca",ronda:t.ronda,k:t.k,ok:false});}});}
      relojOn();return;
    }
    Oido.apagar();
    if(s.fase==="resumen"){
      const ac=s.res.filter(r=>r.ok).length;
      if(typeof bip==="function"){bip(523,.15);setTimeout(()=>bip(784,.25),160);}
      pantallaOn(`${ico("tiempo","qs-final")}<h3 class="qs-final-t">${gyaT("¡Tiempo!","Time's up!")}</h3>
        <div class="qs-total"><b>${esc(nombreDe(s.adivina))}</b> ${gyaT("adivinó","got")} <b>${ac}</b></div>
        <ul class="qs-lista">${s.res.map(r=>`<li class="${r.ok?"ok":"no"}">${r.ok?"✔":"✘"} ${esc(r.w)}</li>`).join("")}</ul>
        <p class="imp-ayuda">${gyaT("Sigue en un momento…","Next in a moment…")}</p>${marcadorOn()}`);
      return;
    }
    if(s.fase==="fin"){
      const k=s.hostPid+"|"+(s.partida||0);if(on.finContado!==k){on.finContado=k;partidas++;guardar();try{window.GYAAds?.complete("quien-soy");}catch(e){}}
      const orden=s.jug.map(j=>[j,s.pts[j.pid]||0]).sort((a,b)=>b[1]-a[1]),top=orden.length?orden[0][1]:0,ganan=orden.filter(o=>o[1]===top).map(o=>o[0].nombre);
      pantallaOn(`${ico("trofeo","qs-final")}<h3 class="qs-final-t">${ganan.length>1?gyaT("¡Empate!","It's a tie!"):gyaT("¡Ganó "+esc(ganan[0]||"")+"!","Winner: "+esc(ganan[0]||"")+"!")}</h3>
        <ul class="qs-lista">${orden.map(([j,p],i)=>`<li class="ok">${["🥇","🥈","🥉"][i]||"🎖️"} ${esc(j.nombre)} · ${p} ${gyaT("aciertos","correct")}</li>`).join("")}</ul>
        ${on.host?`<button type="button" id="qsRevOn" ${BTN_ON("#E5197C")}>🔄 ${gyaT("Revancha","Rematch")}</button><button type="button" id="qsASala" ${BTN_ON("#4A3168")}>👥 ${gyaT("Volver a la sala","Back to the room")}</button>`:`<p class="imp-ayuda">${gyaT("Esperando si el anfitrión arma la revancha…","Waiting for the host…")}</p>`}`);
      if(on.host){q("qsRevOn").onclick=empezarPartida;q("qsASala").onclick=()=>{on.h.fase="lobby";difundir();};}
    }
  }
  function actualizar(){
    if(!raiz||!on||!on.s)return;const s=on.s;pintarJugsOn();
    const m=raiz.querySelector("#qsMarc");if(m)m.outerHTML=marcadorOn();
    if(s.fase==="jugando"){
      const p=raiz.querySelector("#qsPalOn");if(p)p.textContent=s.palabra;
      const a=raiz.querySelector("#qsAcOn");if(a)a.textContent=s.res.filter(r=>r.ok).length;
      if(s.res.length>on.nRes){const ok=s.res[s.res.length-1].ok;on.nRes=s.res.length;
        if(ok)SND.ok();else SND.paso();
        const z=raiz.querySelector(".qs-on");if(z){z.classList.remove("flash-ok","flash-paso");void z.offsetWidth;z.classList.add(ok?"flash-ok":"flash-paso");}}
    }
  }
  function relojOn(){
    if(!raiz||!on||!on.s||on.s.fase!=="jugando")return;
    const r=Math.max(0,Math.ceil((on.fin-Date.now())/1000)),el=raiz.querySelector("#qsRelojOn");
    if(el&&el.textContent!==String(r)){el.textContent=r;if(r<=5&&r>0&&typeof bip==="function")bip(880,.07);}
    if(r<=0)return;clearTimeout(on.tReloj);on.tReloj=setTimeout(relojOn,200);
  }
  function salaCerrada(){
    cerrarSala();if(!raiz)return;PantallaFija.desactivar();
    raiz.innerHTML=`<div class="mg-panel qs-panel"><h3>${gyaT("La sala se cerró","The room was closed")}</h3><p>${gyaT("El anfitrión salió de la sala.","The host left the room.")}</p><button type="button" class="mg-principal" id="qsVolverOn">${gyaT("Volver","Back")}</button></div>`;
    q("qsVolverOn").onclick=inicio;
  }
  function abrirInvitacion(sala,de){if(!raiz)return;setTimeout(()=>{if(raiz)unirse(String(sala).toUpperCase(),de);},300);}
  function salir(){Oido.apagar();cerrarSala();clearTimeout(timer);clearTimeout(cuenta);clearTimeout(toqueEspera);toqueEspera=0;if(raiz||jugando)PantallaFija.salir();jugando=false;if(raiz)raiz.remove();raiz=null;}
  return{abrir,salir,abrirInvitacion,mejorPuntaje:()=>{cargar();return mejor;}};
})();
window.QuienSoy=QuienSoy;
