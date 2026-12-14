/* Canta la Canción (karaoke): aparece una palabra y el jugador de turno
   canta un pedacito de una canción que la tenga hasta que se acaba el
   tiempo (o toca "Terminé"). Después el jurado (los demás) vota 👍/👎:
   mayoría (empate vale) suma 1 punto. Se graba el canto (MediaRecorder)
   para que el jurado lo escuche de nuevo antes de votar; si sale mudo (se mide
   el volumen) no se ofrece. Mientras se canta no
   hay sonidos (cortan el micrófono en Android): el tic-tac va con vibración.
   Se juegan N vueltas y gana el que suma más. Pantalla fija (PantallaFija). Datos en gya_canta. */
const CantaLaCancion=(()=>{
  const CLAVE="gya_canta",TIEMPOS=[15,20,30],VUELTAS=[2,3,5];
  const ANDROID=/Android/i.test(navigator.userAgent||"");
  const GRABA=!!(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);
  let raiz=null,est={cant:3,nombres:[]},tiempo=20,vueltas=3,partidas=0;
  let pts=[],turno=0,jugados=0,mazo=[],idx=0,palabra="",fin=0,timer=0,jugando=false,bloqueo=0,ronda=0,volMax=0,votos={},grab=null,flujo=null,audioURL="",audio=null,medidor=null;
  function cargar(){try{const d=JSON.parse(localStorage.getItem(CLAVE));if(d&&typeof d==="object"){est.cant=Math.min(12,Math.max(2,Number(d.cant)||3));est.nombres=Array.isArray(d.nombres)?d.nombres.map(String):[];if(TIEMPOS.includes(d.tiempo))tiempo=d.tiempo;if(VUELTAS.includes(d.vueltas))vueltas=d.vueltas;partidas=Number(d.partidas)||0;}}catch(e){}}
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify({cant:est.cant,nombres:est.nombres,tiempo,vueltas,partidas}));}catch(e){}}
  cargar();
  const q=id=>raiz.querySelector("#"+id);
  const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
  const nom=i=>PantallaFija.nombreJugador(est,i);
  const mezclar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const sonar=(f,d,t,v)=>{if(typeof bip==="function")bip(f,d,t,v);};
  const iniciales=i=>nom(i).split(" ").map(x=>x[0]||"").join("").slice(0,2).toUpperCase();
  const COLORES=["#E5197C","#1F6FB2","#1E9B7A","#F5B301","#7B3FE4","#FF6B3D","#00A8B5","#C2185B","#5C6BC0","#43A047","#8D6E63","#EC407A"];
  const ficha=(i,extra="")=>`<span class="kar-ficha ${extra}" style="--c:${COLORES[i%COLORES.length]}"><i>${esc(iniciales(i))}</i><b>${esc(nom(i))}</b><em>${pts[i]||0}</em></span>`;

  /* Arte en assets/canta/ (hoja de ChatGPT recortada), tema karaoke. */
  const src=n=>"assets/canta/"+n+".webp";
  const img=(n,c)=>`<img class="${c}" src="${src(n)}" alt="" draggable="false">`;
  function abrir(contenedor){salir();cargar();raiz=document.createElement("section");raiz.className="kar";contenedor.appendChild(raiz);
    PantallaFija.bienvenida(contenedor,{logo:src("logo"),alt:"Canta la Canción",items:[["🎤",gyaT("Sale una palabra: <b>cantá un pedacito</b> de una canción que la tenga.","A word comes up: <b>sing a bit</b> of a song that has it.")],["⏱️",gyaT("Cantás hasta que termina el <b>tiempo</b> o tocás <b>Terminé</b>.","You sing until <b>time</b> runs out or you tap <b>Done</b>.")],["👍",gyaT("El <b>jurado</b> (los demás) vota si valió. Empate vale.","The <b>jury</b> (everyone else) votes on whether it counts. A tie counts.")],["🏆",gyaT("Gana el que suma <b>más puntos</b>.","Whoever scores the <b>most points</b> wins.")]]});
    ["micro","fondo","jurado","arriba","abajo","parlante","vale","novale","trofeo","crono"].forEach(n=>{const i=new Image();i.src=src(n);});
    configurar();}
  function configurar(){
    cerrarSala();parar();PantallaFija.desactivar();
    raiz.innerHTML=`<div class="mg-panel imp-panel kar-panel">${img("como","kar-como")}
      <p>${gyaT("Sale una palabra y tenés que <b>cantar un pedacito de una canción</b> que la tenga. Cuando termina el tiempo, <b>el jurado</b> (los demás) vota si valió.","A word comes up and you have to <b>sing a bit of a song</b> that has it. When time is up, <b>the jury</b> (everyone else) votes on whether it counts.")}${GRABA?gyaT(" Se graba lo que cantás para que el jurado lo escuche de nuevo."," What you sing is recorded so the jury can listen again."):""}</p>
      <div class="qs-sub">👥 ${gyaT("Jugadores","Players")}</div><div id="ctaJug"></div>
      <div class="qs-sub">${img("crono","kar-ico")} ${gyaT("Tiempo para cantar","Time to sing")}</div>
      <div class="qns-rangos" id="ctaT">${TIEMPOS.map(t=>`<button type="button" data-v="${t}">${t} s</button>`).join("")}</div>
      <div class="qs-sub">🔁 ${gyaT("Vueltas","Rounds")}</div>
      <div class="qns-rangos" id="ctaV">${VUELTAS.map(t=>`<button type="button" data-v="${t}">${t} ${gyaT("vueltas","rounds")}</button>`).join("")}</div>
      <button type="button" class="mg-principal" id="ctaEmpezar">🎤 ${gyaT("Empezar","Start")}</button>
      <button type="button" id="ctaWpp">🌐 ${gyaT("Jugar online con amigos","Play online with friends")}</button>
      <div style="display:flex;gap:8px;margin-top:8px"><input id="ctaCod" maxlength="4" placeholder="${gyaT("CÓDIGO","CODE")}" autocomplete="off" autocapitalize="characters" style="flex:1;min-width:0;text-transform:uppercase;text-align:center;letter-spacing:.15em;font-weight:900;border-radius:12px;border:1px solid #ffffff33;background:#1B0F2A;color:#fff;padding:10px"><button type="button" id="ctaUnir" style="flex:1">🔑 ${gyaT("Entrar con código","Join with code")}</button></div>
      <p class="imp-ayuda" id="ctaEstado" role="status"></p></div>`;
    PantallaFija.editorJugadores(q("ctaJug"),est,{min:2,max:12,alCambiar:guardar});
    const pintar=()=>{
      raiz.querySelectorAll("#ctaT button").forEach(b=>b.classList.toggle("activo",Number(b.dataset.v)===tiempo));
      raiz.querySelectorAll("#ctaV button").forEach(b=>b.classList.toggle("activo",Number(b.dataset.v)===vueltas));
    };pintar();
    q("ctaT").onclick=e=>{const b=e.target.closest("button[data-v]");if(b){tiempo=Number(b.dataset.v);guardar();pintar();}};
    q("ctaV").onclick=e=>{const b=e.target.closest("button[data-v]");if(b){vueltas=Number(b.dataset.v);guardar();pintar();}};
    q("ctaEmpezar").onclick=empezar;
    q("ctaWpp").onclick=crearSala;
    q("ctaUnir").onclick=()=>{const c=(q("ctaCod").value||"").toUpperCase().trim();if(/^[A-HJ-NP-Z2-9]{4}$/.test(c))unirse(c,"");else{const e=q("ctaEstado");if(e)e.textContent=gyaT("Escribí el código de 4 letras que te pasaron.","Type the 4-letter code you got.");}};
  }
  function empezar(){
    const todas=window.CANTA_PALABRAS||[];const libres=Vistas.filtrar("canta",todas,x=>x);
    mazo=mezclar(libres).concat(mezclar(todas.filter(x=>!libres.includes(x))));idx=0;
    pts=Array(est.cant).fill(0);turno=0;jugados=0;
    PantallaFija.activar();previa();
  }
  function pantalla(html,clase=""){raiz.innerHTML=`<div class="qns-pantalla kar-escena ${clase}"><button type="button" class="pf-salir" id="ctaSalir">✕ ${gyaT("Salir","Exit")}</button>${html}</div>`;PantallaFija.confirmar(q("ctaSalir"),configurar);}
  const marcador=()=>`<div class="kar-marcador">${pts.map((_,i)=>ficha(i,i===turno?"activa":"")).join("")}</div>`;
  function previa(){
    const vuelta=Math.floor(jugados/est.cant)+1;
    pantalla(`<div class="kar-centro">
      <div class="kar-vuelta">${gyaT("Vuelta "+vuelta+" de "+vueltas,"Round "+vuelta+" of "+vueltas)}</div>
      <div class="kar-turno" style="--c:${COLORES[turno%COLORES.length]}"><i>${esc(iniciales(turno))}</i></div>
      <div class="kar-le">${gyaT("Le toca cantar a","Up to sing:")}</div><div class="kar-nombre">${esc(nom(turno))}</div>
      <p class="kar-ayuda">${gyaT("Tocá el micrófono y cantá un pedacito de una canción con la palabra. Tenés <b>"+tiempo+" s</b>; si terminás antes, tocá <b>Terminé</b>.","Tap the microphone and sing a bit of a song with the word. You have <b>"+tiempo+" s</b>; if you finish early, tap <b>Done</b>.")}</p>
      <button type="button" class="kar-mic" id="ctaListo" aria-label="${gyaT("Empezar a cantar","Start singing")}">${img("micro","kar-mic-img")}</button>
      ${marcador()}</div>`);
    q("ctaListo").onclick=jugar;
  }
  function jugar(){
    palabra=mazo[idx%mazo.length];idx++;Vistas.marcar("canta",palabra);jugando=true;bloqueo=Date.now()+700;
    const C=2*Math.PI*54;
    pantalla(`<div class="kar-centro">
      <div class="kar-le">🎤 ${esc(nom(turno))} · ${gyaT("cantá una canción con","sing a song with")}</div>
      <div class="kar-cartel"><span>${esc(palabra)}</span></div>
      <div class="kar-reloj">${img("crono","kar-crono")}<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" class="kar-aro"/><circle cx="60" cy="60" r="54" class="kar-avance" id="ctaAro" style="stroke-dasharray:${C};stroke-dashoffset:0"/></svg><b id="ctaReloj">${tiempo}</b></div>
      <div class="kar-eq" id="ctaEq"><i></i><i></i><i></i><i></i><i></i></div>
      <div class="kar-oido" id="ctaOido">${GRABA?gyaT("🔴 Grabando… cantá tranquilo hasta el final","🔴 Recording… sing calmly until the end"):gyaT("Cantá tranquilo hasta el final","Sing calmly until the end")}</div>
      <button type="button" class="bb-pasar imp-gris kar-termine" id="ctaFin">✋ ${gyaT("Terminé","Done")}</button></div>`,"cantando");
    q("ctaFin").addEventListener("pointerdown",e=>{e.preventDefault();if(Date.now()>=bloqueo)terminar();});
    fin=Date.now()+tiempo*1000;
    audioURL&&URL.revokeObjectURL(audioURL);audioURL="";ronda++;
    if(GRABA){prenderMedidor();grabarAudio();}
    reloj();
  }
  /* Grabación del canto para que el jurado lo escuche de nuevo. */
  function grabarAudio(){
    audioURL&&URL.revokeObjectURL(audioURL);audioURL="";const trozos=[];
    navigator.mediaDevices.getUserMedia({audio:true}).then(st=>{
      if(!jugando){st.getTracks().forEach(t=>t.stop());return;}
      flujo=st;try{grab=new MediaRecorder(st);}catch(e){st.getTracks().forEach(t=>t.stop());flujo=null;return;}
      grab.ondataavailable=e=>{if(e.data&&e.data.size)trozos.push(e.data);};
      volMax=0;medirVolumen(st);
      const mia=ronda;
      grab.onstop=()=>{if(mia!==ronda)return;
        if(!(trozos.length&&volMax>=0.01))return;
        audioURL=URL.createObjectURL(new Blob(trozos,{type:trozos[0].type||"audio/webm"}));
        const b=raiz&&raiz.querySelector("#ctaOir");if(b)b.hidden=false;
      };
      grab.start();
    }).catch(()=>{const o=raiz&&raiz.querySelector("#ctaOido");if(o)o.textContent=gyaT("🎤 Sin permiso de micrófono: el jurado decide igual","🎤 No microphone permission: the jury decides anyway");});
  }
  /* Si otra app se quedó con el micrófono la grabación sale muda: se mide el
     volumen para no ofrecer un audio vacío. */
  /* El medidor se prende en el toque del micrófono: fuera de un toque el
     celular lo deja dormido y mediría todo en silencio. */
  function prenderMedidor(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!medidor)medidor=new AC();if(medidor.state==="suspended")medidor.resume();}catch(e){}}
  function medirVolumen(st){
    try{if(!medidor||medidor.state!=="running"){volMax=1;return;}
      const fuente=medidor.createMediaStreamSource(st),an=medidor.createAnalyser();an.fftSize=1024;fuente.connect(an);
      const datos=new Float32Array(an.fftSize);
      const paso=()=>{if(!flujo){try{fuente.disconnect();}catch(e){}return;}an.getFloatTimeDomainData(datos);let m=0;for(const v of datos)m=Math.max(m,Math.abs(v));volMax=Math.max(volMax,m);setTimeout(paso,150);};paso();
    }catch(e){volMax=1;}
  }
  function pararGrabacion(){try{if(grab&&grab.state!=="inactive")grab.stop();}catch(e){}grab=null;if(flujo){flujo.getTracks().forEach(t=>t.stop());flujo=null;}}
  function reloj(){
    if(!raiz||!jugando)return;
    const quedan=Math.max(0,fin-Date.now()),r=Math.ceil(quedan/1000),el=q("ctaReloj"),aro=q("ctaAro");
    if(aro){const C=2*Math.PI*54;aro.style.strokeDashoffset=String(C*(1-quedan/(tiempo*1000)));aro.classList.toggle("urgente",r<=5);}
    if(el&&el.textContent!==String(r)){el.textContent=r;if(r<=5&&r>0&&typeof vibrar==="function")vibrar(20);}
    if(quedan<=0){terminar();return;}
    timer=setTimeout(reloj,100);
  }
  /* Fin del canto: el jurado (los demás) vota si vale. */
  function terminar(){
    if(!jugando)return;
    jugando=false;clearTimeout(timer);pararGrabacion();const eq=q("ctaEq");if(eq)eq.classList.add("quieto");
    setTimeout(()=>{sonar(523,.12);setTimeout(()=>sonar(392,.2),140);},ANDROID?150:0);
    votos={};
    const jueces=pts.map((_,i)=>i).filter(i=>i!==turno);
    pantalla(`<div class="kar-centro">
      <div class="kar-vuelta">${gyaT("Vuelta "+(Math.floor(jugados/est.cant)+1)+" de "+vueltas+" · canta "+(turno+1)+" de "+est.cant,"Round "+(Math.floor(jugados/est.cant)+1)+" of "+vueltas+" · singer "+(turno+1)+" of "+est.cant)}</div>
      ${img("jurado","kar-jurado-img")}<div class="kar-veredicto">${gyaT("¿Vale?","Does it count?")}</div>
      <div class="kar-le">${gyaT(esc(nom(turno))+" tenía que cantar",esc(nom(turno))+" had to sing")}</div><div class="kar-cartel chico"><span>${esc(palabra)}</span></div>
      <button type="button" class="kar-oir" id="ctaOir" ${audioURL?"":"hidden"}>${img("parlante","kar-ico")} ${gyaT("Escuchar de nuevo","Listen again")}</button>
      <div class="kar-le">${gyaT("Jurado: ¿era una canción con la palabra?","Jury: was it a song with the word?")}</div>
      <div class="kar-jurado">${jueces.map(i=>`<div class="kar-juez" data-i="${i}" style="--c:${COLORES[i%COLORES.length]}"><i>${esc(iniciales(i))}</i><b>${esc(nom(i))}</b><button type="button" data-v="1" aria-label="${gyaT("Vale","Counts")}">${img("arriba","kar-voto")}</button><button type="button" data-v="0" aria-label="${gyaT("No vale","Doesn't count")}">${img("abajo","kar-voto")}</button></div>`).join("")}</div>
      <p class="kar-ayuda">${gyaT("Cada uno del jurado toca 👍 o 👎. Cuando votan todos, sigue el juego (gana la mayoría; empate vale).","Each juror taps 👍 or 👎. When everyone has voted the game goes on (majority wins; a tie counts).")}</p>
      ${marcador()}</div>`);
    q("ctaOir").onclick=()=>{if(!audioURL)return;if(audio){audio.pause();}audio=new Audio(audioURL);audio.play().catch(()=>{});};
    raiz.querySelectorAll(".kar-juez button").forEach(b=>b.onclick=()=>{
      const j=b.closest(".kar-juez"),i=Number(j.dataset.i);votos[i]=b.dataset.v==="1";
      j.querySelectorAll("button").forEach(x=>x.classList.toggle("activo",x===b));
      if(Object.keys(votos).length===jueces.length)setTimeout(()=>{if(raiz&&raiz.querySelector(".kar-jurado"))veredicto();},450);
    });
  }
  function veredicto(){
    if(audio){audio.pause();audio=null;}
    const v=Object.values(votos),si=v.filter(Boolean).length,ok=si>=v.length-si;
    if(ok){sonar(660,.15,"sine",.07);sonar(990,.25,"triangle",.05);if(typeof vibrar==="function")vibrar(40);pts[turno]++;}
    else{if(typeof sonidoErrorExt==="function")sonidoErrorExt();if(typeof vibrar==="function")vibrar([60,40,60]);}
    jugados++;
    const ultimo=jugados>=est.cant*vueltas;
    pantalla(`<div class="kar-centro">
      ${img(ok?"vale":"novale","kar-resultado")}<div class="kar-veredicto ${ok?"bien":"mal"}">${ok?gyaT("¡Vale!","It counts!"):gyaT("No vale","Doesn't count")}</div>
      <div class="kar-le">${gyaT("El jurado votó","The jury voted")} ${si} 👍 · ${v.length-si} 👎</div><div class="kar-cartel chico"><span>${esc(palabra)}</span></div>
      <p class="kar-ayuda"><b>${esc(nom(turno))}</b> ${ok?gyaT("suma 1 punto.","scores 1 point."):gyaT("no suma.","doesn't score.")}</p>
      ${marcador()}
      <button type="button" class="bb-pasar" id="ctaSig">${ultimo?gyaT("🏆 Ver ganador","🏆 See winner"):gyaT("Siguiente ➜","Next ➜")}</button></div>`,ok?"festeja":"");
    q("ctaSig").onclick=()=>{if(ultimo){ganador();return;}turno=(turno+1)%est.cant;previa();};
  }
  function ganador(){
    partidas++;guardar();window.GYAAds?.complete("canta-la-cancion");
    const orden=pts.map((p,i)=>[i,p]).sort((a,b)=>b[1]-a[1]);
    const top=orden[0][1],ganan=orden.filter(o=>o[1]===top).map(o=>nom(o[0]));
    [523,659,784,1047].forEach((f,i)=>setTimeout(()=>sonar(f,.22,"triangle",.05),i*140));
    pantalla(`<div class="kar-centro">
      ${img("trofeo","kar-resultado")}<div class="kar-veredicto bien">${ganan.length>1?gyaT("¡Empate!","It's a tie!"):gyaT("¡Ganó!","Winner!")}</div>
      <div class="kar-nombre">${esc(ganan.join(gyaT(" y "," and ")))}</div>
      <ol class="kar-podio">${orden.map(([i,p],k)=>`<li style="--c:${COLORES[i%COLORES.length]}"><span>${k+1}</span><i>${esc(iniciales(i))}</i><b>${esc(nom(i))}</b><em>${p} ${gyaT(p===1?"punto":"puntos",p===1?"point":"points")}</em></li>`).join("")}</ol>
      <button type="button" class="bb-pasar" id="ctaRevancha">🔄 ${gyaT("Revancha","Rematch")}</button>
      <button type="button" class="bb-pasar imp-gris" id="ctaCambiar">⚙️ ${gyaT("Cambiar jugadores","Change players")}</button></div>`,"festeja");
    q("ctaRevancha").onclick=empezar;q("ctaCambiar").onclick=configurar;
  }
  /* ===== Sala online (14/12/2026, pedido de Gonzalo): cada uno con su celular.
     El anfitrión manda el estado (est) y decide; el que canta graba y manda el
     audio en pedazos (aud) por la misma sala; el jurado lo escucha y vota en su
     celular. Link ?canta=<SALA>&de=<nombre>. Transporte: MultiBroker (duelo-extensiones.js). */
  const CHARS="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const yo=()=>((typeof perfil!=="undefined"&&perfil&&perfil.nombre)||"Jugador").slice(0,14);
  let on=null;
  const tema=()=>"gyacanta/"+on.sala;
  function publicar(m){if(!on)return;m.pid=on.pid;try{on.cli&&on.cli.connected&&on.cli.publish(tema(),JSON.stringify(m));}catch(e){}}
  function mandar(m){if(!on)return;publicar(m);manejar(m);}
  function nuevaSala(host,sala){
    cerrarSala();
    on={cli:null,sala,host,pid:Math.random().toString(36).slice(2,10),s:null,key:"",timers:[],aud:{},audURL:{},miVoto:{},fin:0,finRonda:-1,grabRonda:-1,grabando:false,listoEnviado:-1,finContado:""};
    if(host){on.h={sala,hostPid:on.pid,fase:"lobby",jug:[{pid:on.pid,nombre:yo()}],orden:[],pts:{},jugados:0,total:0,cantor:"",palabra:"",ronda:0,dur:tiempo*1000,tiempo,vueltas,votos:{},sinAudio:false,si:0,no:0,ok:false};on.s=on.h;}
  }
  function conectarSala(listo){
    const mio=on;if(!mio)return;
    if(typeof MultiBroker==="undefined"){estadoOn(gyaT("No se pudo cargar la conexión. Probá de nuevo.","Could not load the connection. Try again."));reintentarOn(true);return;}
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
  function estadoOn(t){const e=raiz&&raiz.querySelector("#ctaEstado");if(e)e.textContent=t;}
  function reintentarOn(v){const b=raiz&&raiz.querySelector("#ctaReintentar");if(b)b.hidden=!v;}
  function crearSala(){
    nuevaSala(true,Array.from({length:4},()=>CHARS[Math.floor(Math.random()*CHARS.length)]).join(""));
    render();
    conectarSala(()=>{on.timers.push(setInterval(()=>{if(on&&on.host)difundir();},2500));difundir();});
  }
  function unirse(sala,de){
    nuevaSala(false,sala);on.de=de||"";
    render();
    conectarSala(()=>{const hola=()=>{if(on&&!(on.s&&on.s.jug.some(j=>j.pid===on.pid)))mandar({t:"hola",nombre:yo()});};hola();on.timers.push(setInterval(hola,2000));});
  }
  function cerrarSala(){
    if(!on)return;const c=on.cli;
    try{if(c&&c.connected)c.publish(tema(),JSON.stringify({t:"chau",pid:on.pid}));}catch(e){}
    on.timers.forEach(t=>{clearInterval(t);clearTimeout(t);});clearTimeout(on.tSig);clearTimeout(on.tCanto);
    Object.values(on.audURL).forEach(u=>{try{URL.revokeObjectURL(u);}catch(e){}});
    on=null;if(c)setTimeout(()=>{try{c.end(true);}catch(e){}},300);
  }
  /* --- anfitrión --- */
  function difundir(){if(!on||!on.host)return;const h=on.h;mandar({t:"est",s:h,q:h.fase==="cantando"?Math.max(0,h.finHost-Date.now()):0});}
  const jurados=()=>on.h.jug.map(j=>j.pid).filter(p=>p!==on.h.cantor);
  function empezarPartida(){
    const h=on.h;if(h.jug.length<2){estadoOn(gyaT("Falta que entre al menos un amigo más.","At least one more friend has to join."));return;}
    const todas=window.CANTA_PALABRAS||[];const libres=Vistas.filtrar("canta",todas,x=>x);
    mazo=mezclar(libres).concat(mezclar(todas.filter(x=>!libres.includes(x))));idx=0;
    h.tiempo=tiempo;h.vueltas=vueltas;h.dur=tiempo*1000;h.orden=h.jug.map(j=>j.pid);h.pts={};h.jugados=0;h.total=h.orden.length*vueltas;h.partida=(h.partida||0)+1;
    previaTurno();
  }
  function previaTurno(){
    const h=on.h,pres=h.orden.filter(p=>h.jug.some(j=>j.pid===p));
    if(pres.length<2||h.jugados>=h.total){h.fase="fin";difundir();return;}
    h.cantor=pres[h.jugados%pres.length];h.fase="previa";h.votos={};difundir();
  }
  function empezarCanto(){
    const h=on.h;h.palabra=mazo[idx%Math.max(1,mazo.length)]||"amor";idx++;try{Vistas.marcar("canta",h.palabra);}catch(e){}
    h.ronda++;h.dur=h.tiempo*1000;h.finHost=Date.now()+h.dur;h.fase="cantando";h.votos={};h.sinAudio=false;difundir();
    clearTimeout(on.tCanto);const r=h.ronda;
    on.tCanto=setTimeout(()=>{if(on&&on.h.fase==="cantando"&&on.h.ronda===r){on.h.fase="votando";on.h.sinAudio=true;difundir();}},h.dur+9000);
  }
  function resolver(){
    const h=on.h;if(h.fase!=="votando")return;
    const v=Object.values(h.votos),si=v.filter(Boolean).length,no=v.length-si,ok=si>=no;
    if(ok)h.pts[h.cantor]=(h.pts[h.cantor]||0)+1;
    h.si=si;h.no=no;h.ok=ok;h.jugados++;h.fase="resultado";difundir();
    clearTimeout(on.tSig);on.tSig=setTimeout(()=>{if(on&&on.host&&on.h.fase==="resultado")previaTurno();},4500);
  }
  function quitar(pid){
    const h=on.h;if(pid===on.pid)return;h.jug=h.jug.filter(j=>j.pid!==pid);delete h.votos[pid];
    if(pid===h.cantor&&(h.fase==="previa"||h.fase==="cantando")){h.jugados++;previaTurno();return;}
    if(h.fase==="votando"&&pid===h.cantor){resolver();return;}
    if(h.fase==="votando"&&jurados().every(p=>p in h.votos)){resolver();return;}
    difundir();
  }
  /* --- mensajes --- */
  function manejar(m){
    if(!on||!m||typeof m!=="object")return;const h=on.host?on.h:null;
    switch(m.t){
      case "est":
        if(on.host&&m.pid!==on.pid)return;if(!m.s||!Array.isArray(m.s.jug))return;
        if(!on.host&&on.s&&on.s.hostPid&&m.s.hostPid!==on.s.hostPid)return;
        on.s=m.s;
        if(m.s.fase==="cantando"&&on.finRonda!==m.s.ronda){on.finRonda=m.s.ronda;on.fin=Date.now()+(Number(m.q)||m.s.dur);}
        render();break;
      case "hola":
        if(!h)return;
        if(!h.jug.some(j=>j.pid===m.pid)){if(h.jug.length>=12)return;h.jug.push({pid:m.pid,nombre:String(m.nombre||"Jugador").slice(0,14)});}
        difundir();break;
      case "chau":
        if(h){quitar(m.pid);return;}
        if(on.s&&m.pid===on.s.hostPid)salaCerrada();
        break;
      case "canto":if(h&&h.fase==="previa"&&m.pid===h.cantor)empezarCanto();break;
      case "listo":if(h&&h.fase==="cantando"&&m.ronda===h.ronda&&m.pid===h.cantor){h.fase="votando";h.sinAudio=!m.audio;difundir();}break;
      case "voto":
        if(h&&h.fase==="votando"&&m.ronda===h.ronda&&m.pid!==h.cantor&&h.jug.some(j=>j.pid===m.pid)){h.votos[m.pid]=!!m.v;difundir();if(jurados().every(p=>p in h.votos))resolver();}
        break;
      case "aud":recibirAudio(m);break;
    }
  }
  /* --- audio: grabar, mandar en pedazos y armar del otro lado --- */
  function grabarOn(r){
    const trozos=[];on.grabFallo=false;
    navigator.mediaDevices.getUserMedia({audio:true}).then(st=>{
      if(!on||!on.grabando||on.grabRonda!==r){st.getTracks().forEach(t=>t.stop());if(on&&on.grabRonda===r)enviarAudio(r,null);return;}
      flujo=st;let ops={audioBitsPerSecond:24000};
      try{if(MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported("audio/webm;codecs=opus"))ops.mimeType="audio/webm;codecs=opus";}catch(e){}
      try{grab=new MediaRecorder(st,ops);}catch(e){try{grab=new MediaRecorder(st);}catch(e2){st.getTracks().forEach(t=>t.stop());flujo=null;on.grabFallo=true;return;}}
      grab.ondataavailable=e=>{if(e.data&&e.data.size)trozos.push(e.data);};
      volMax=0;medirVolumen(st);
      grab.onstop=()=>{const ok=trozos.length&&volMax>=0.01;enviarAudio(r,ok?new Blob(trozos,{type:trozos[0].type||"audio/webm"}):null);};
      grab.start();
      const o=raiz&&raiz.querySelector("#ctaOido");if(o)o.textContent=gyaT("🔴 Grabando… cantá tranquilo hasta el final","🔴 Recording… sing calmly until the end");
    }).catch(()=>{if(!on)return;on.grabFallo=true;const o=raiz&&raiz.querySelector("#ctaOido");if(o)o.textContent=gyaT("🎤 Sin permiso de micrófono: el jurado no te va a escuchar","🎤 No microphone permission: the jury won't hear you");});
  }
  function terminarCanto(){
    if(!on||!on.grabando)return;on.grabando=false;const r=on.grabRonda;
    if(grab&&grab.state!=="inactive"){pararGrabacion();on.timers.push(setTimeout(()=>enviarAudio(r,null),5000));}
    else{pararGrabacion();if(on.grabFallo||!GRABA)enviarAudio(r,null);}
  }
  function enviarAudio(r,blob){
    if(!on||on.listoEnviado===r)return;on.listoEnviado=r;
    if(!blob||blob.size>700000){mandar({t:"listo",ronda:r,audio:false});return;}
    try{on.audURL[r]=URL.createObjectURL(blob);}catch(e){}
    const fr=new FileReader();
    fr.onload=()=>{
      if(!on)return;const txt=String(fr.result||""),coma=txt.indexOf(","),d=txt.slice(coma+1),mime=blob.type||"audio/webm",T=15000,n=Math.ceil(d.length/T);
      const partes=Array.from({length:n},(_,i)=>d.slice(i*T,(i+1)*T));
      const tanda=()=>partes.forEach((p,i)=>on.timers.push(setTimeout(()=>publicar({t:"aud",ronda:r,i,n,mime,d:p}),i*70)));
      tanda();on.timers.push(setTimeout(()=>mandar({t:"listo",ronda:r,audio:true}),n*70+120));
      on.timers.push(setTimeout(tanda,2500));
    };
    fr.onerror=()=>mandar({t:"listo",ronda:r,audio:false});
    fr.readAsDataURL(blob);
  }
  function recibirAudio(m){
    if(!on||typeof m.d!=="string"||!(m.n>0&&m.n<80)||on.audURL[m.ronda])return;
    const b=on.aud[m.ronda]||(on.aud[m.ronda]={n:m.n,p:[]});b.p[m.i]=m.d;
    for(let i=0;i<b.n;i++)if(typeof b.p[i]!=="string")return;
    try{const bin=atob(b.p.join("")),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
      on.audURL[m.ronda]=URL.createObjectURL(new Blob([u],{type:String(m.mime||"audio/webm")}));}catch(e){return;}
    delete on.aud[m.ronda];actualizar();
    if(on.s&&on.s.fase==="votando"&&on.s.ronda===m.ronda&&on.s.cantor!==on.pid)oirOn(true);
  }
  function oirOn(auto){const s=on&&on.s,u=s&&on.audURL[s.ronda];if(!u)return;if(audio)audio.pause();audio=new Audio(u);audio.play().catch(()=>{});}
  /* --- pantallas --- */
  const nombreDe=pid=>{const j=on.s&&on.s.jug.find(x=>x.pid===pid);return j?j.nombre:"?";};
  const colorDe=pid=>{const i=on.s?Math.max(0,on.s.jug.findIndex(x=>x.pid===pid)):0;return COLORES[i%COLORES.length];};
  const iniDe=pid=>nombreDe(pid).split(" ").map(x=>x[0]||"").join("").slice(0,2).toUpperCase();
  const marcadorOn=()=>`<div class="kar-marcador" id="ctaMarc">${on.s.jug.map(j=>`<span class="kar-ficha ${j.pid===on.s.cantor&&on.s.fase!=="fin"?"activa":""}" style="--c:${colorDe(j.pid)}"><i>${esc(iniDe(j.pid))}</i><b>${esc(j.nombre)}${j.pid===on.pid?gyaT(" (vos)"," (you)"):""}</b><em>${on.s.pts[j.pid]||0}</em></span>`).join("")}</div>`;
  const vueltaTxt=()=>{const s=on.s,n=Math.max(1,s.orden.filter(p=>s.jug.some(j=>j.pid===p)).length);return gyaT("Vuelta "+Math.min(s.vueltas,Math.floor(s.jugados/n)+1)+" de "+s.vueltas,"Round "+Math.min(s.vueltas,Math.floor(s.jugados/n)+1)+" of "+s.vueltas);};
  function render(){
    if(!raiz||!on)return;const s=on.s;
    const key=s?s.fase+"|"+s.ronda+"|"+s.jugados+"|"+(s.partida||0)+"|"+(s.fase==="previa"?s.cantor:""):"conectando";
    if(key!==on.key){on.key=key;dibujar();}else actualizar();
  }
  function lobbyOn(){
    const s=on.s,host=on.host;PantallaFija.desactivar();
    raiz.innerHTML=`<div class="mg-panel imp-panel kar-panel"><h3>🎤 ${gyaT("Sala de Canta la Canción","Sing the Song room")}</h3>
      ${host?`<p>${gyaT("Invitá a tus amigos: cada uno juega <b>desde su celular</b>. El que canta se graba y a los demás les llega el audio para votar. Cuando estén todos, tocá <b>Empezar</b>.","Invite your friends: everyone plays <b>on their own phone</b>. The singer is recorded and the others get the audio to vote. When everyone is in, tap <b>Start</b>.")}</p>`
        :`<p>${on.de?gyaT("Sala de <b>"+esc(on.de)+"</b>. ","<b>"+esc(on.de)+"</b>'s room. "):""}${gyaT("Esperando que el anfitrión empiece…","Waiting for the host to start…")}</p>`}
      <div class="dl-codigo">${on.sala}</div>
      ${host?`<button type="button" id="ctaInvWpp">📲 ${gyaT("Invitar por WhatsApp","Invite on WhatsApp")}</button><button type="button" id="ctaCopiar">📋 ${gyaT("Copiar invitación","Copy invite")}</button>
        <p class="kar-ayuda">⏱️ ${tiempo} s · 🔁 ${vueltas} ${gyaT("vueltas","rounds")}</p>`:""}
      <div class="qs-sub">👥 ${gyaT("En la sala","In the room")}</div><ul class="imp-tabla" id="ctaJugs"></ul>
      ${host?`<button type="button" class="mg-principal" id="ctaArrancar">🎤 ${gyaT("Empezar","Start")}</button>`:""}
      <p class="imp-ayuda" id="ctaEstado" role="status"></p><button type="button" id="ctaReintentar" hidden>🔄 ${gyaT("Reintentar","Retry")}</button>
      <button type="button" id="ctaCerrarSala">✖ ${host?gyaT("Cerrar la sala","Close the room"):gyaT("Salir de la sala","Leave the room")}</button></div>`;
    pintarJugsOn();
    q("ctaReintentar").onclick=()=>{if(on&&on.reconectar)on.reconectar();};
    q("ctaCerrarSala").onclick=configurar;
    if(host){
      q("ctaInvWpp").onclick=()=>{try{window.open("https://wa.me/?text="+encodeURIComponent(textoInv()),"_blank");}catch(e){}};
      q("ctaCopiar").onclick=()=>{const t=textoInv();try{navigator.clipboard.writeText(t).then(()=>estadoOn(gyaT("✅ Invitación copiada. Pegala en el chat.","✅ Invite copied.")),()=>window.prompt("",t));}catch(e){try{window.prompt("",t);}catch(e2){}}};
      q("ctaArrancar").onclick=()=>{if(!on.cli||!on.cli.connected){estadoOn(gyaT("Todavía conectando… esperá un segundo.","Still connecting…"));return;}empezarPartida();};
    }
  }
  function textoInv(){let base="";try{base=location.origin+location.pathname;}catch(e){}
    return gyaT("🎤 ¡Juguemos Canta la Canción en Girá y Adiviná! Cada uno desde su celular. Tocá para entrar a mi sala: ","🎤 Let's play Sing the Song on Girá y Adiviná! Everyone on their own phone. Tap to join my room: ")+base+"?canta="+on.sala+"&de="+encodeURIComponent(yo())+gyaT(" (código "," (code ")+on.sala+")";}
  function pintarJugsOn(){const ul=raiz&&raiz.querySelector("#ctaJugs");if(!ul)return;const s=on.s;
    ul.innerHTML=s?s.jug.map(j=>`<li><span>${esc(j.nombre)}${j.pid===on.pid?gyaT(" (vos)"," (you)"):""}${j.pid===s.hostPid?" 👑":""}</span><b></b></li>`).join(""):`<li><span>${gyaT("Conectando…","Connecting…")}</span></li>`;}
  function dibujar(){
    const s=on.s;
    if(!s||s.fase==="lobby"){lobbyOn();return;}
    if(!on.activo){on.activo=true;PantallaFija.activar();}
    const yoCanto=s.cantor===on.pid;
    if(s.fase==="previa"){
      pantalla(`<div class="kar-centro">
        <div class="kar-vuelta">${vueltaTxt()}</div>
        <div class="kar-turno" style="--c:${colorDe(s.cantor)}"><i>${esc(iniDe(s.cantor))}</i></div>
        <div class="kar-le">${yoCanto?gyaT("¡Te toca cantar!","Your turn to sing!"):gyaT("Le toca cantar a","Up to sing:")}</div><div class="kar-nombre">${esc(nombreDe(s.cantor))}</div>
        ${yoCanto?`<p class="kar-ayuda">${gyaT("Tocá el micrófono: te sale una palabra y cantás un pedacito de una canción que la tenga. Tenés <b>"+s.tiempo+" s</b>. Se graba y les llega a los demás.","Tap the microphone: a word comes up and you sing a bit of a song with it. You have <b>"+s.tiempo+" s</b>. It's recorded and sent to the others.")}</p>
          <button type="button" class="kar-mic" id="ctaListo">${img("micro","kar-mic-img")}</button>`
          :`<p class="kar-ayuda">${gyaT("Esperando que arranque… Después te llega el audio y votás si valió.","Waiting for them to start… Then you'll get the audio and vote.")}</p>`}
        ${marcadorOn()}</div>`);
      if(yoCanto)q("ctaListo").onclick=()=>{prenderMedidor();q("ctaListo").disabled=true;mandar({t:"canto"});};
      return;
    }
    if(s.fase==="cantando"){
      const C=2*Math.PI*54;
      pantalla(`<div class="kar-centro">
        <div class="kar-le">🎤 ${esc(nombreDe(s.cantor))} · ${gyaT("canta una canción con","sings a song with")}</div>
        <div class="kar-cartel"><span>${esc(s.palabra)}</span></div>
        <div class="kar-reloj">${img("crono","kar-crono")}<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" class="kar-aro"/><circle cx="60" cy="60" r="54" class="kar-avance" id="ctaAro" style="stroke-dasharray:${C};stroke-dashoffset:0"/></svg><b id="ctaReloj">${Math.ceil(s.dur/1000)}</b></div>
        <div class="kar-eq" id="ctaEq"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="kar-oido" id="ctaOido">${yoCanto?(GRABA?gyaT("🎤 Preparando el micrófono…","🎤 Getting the microphone ready…"):gyaT("🎤 Este celular no puede grabar: el jurado no te va a escuchar","🎤 This phone can't record: the jury won't hear you")):gyaT("🎧 Cuando termine te llega el audio para votar","🎧 When they finish you'll get the audio to vote")}</div>
        ${yoCanto?`<button type="button" class="bb-pasar imp-gris kar-termine" id="ctaFin">✋ ${gyaT("Terminé","Done")}</button>`:""}</div>`,"cantando");
      if(yoCanto){
        const b=q("ctaFin"),desde=Date.now()+700;b.addEventListener("pointerdown",e=>{e.preventDefault();if(Date.now()>=desde)terminarCanto();});
        if(on.grabRonda!==s.ronda){on.grabRonda=s.ronda;on.grabando=true;if(GRABA){prenderMedidor();grabarOn(s.ronda);}else on.grabFallo=true;}
      }
      relojOn();return;
    }
    if(s.fase==="votando"){
      const soyJurado=!yoCanto&&s.jug.some(j=>j.pid===on.pid),mio=on.miVoto[s.ronda];
      pantalla(`<div class="kar-centro">
        <div class="kar-vuelta">${vueltaTxt()}</div>
        ${img("jurado","kar-jurado-img")}<div class="kar-veredicto">${gyaT("¿Vale?","Does it count?")}</div>
        <div class="kar-le">${esc(nombreDe(s.cantor))} ${gyaT("tenía que cantar","had to sing")}</div><div class="kar-cartel chico"><span>${esc(s.palabra)}</span></div>
        <button type="button" class="kar-oir" id="ctaOir" hidden>${img("parlante","kar-ico")} ${gyaT("Escuchar","Listen")}</button>
        <p class="kar-ayuda" id="ctaAudEst"></p>
        ${soyJurado?`<div class="kar-jurado"><div class="kar-juez" style="--c:${colorDe(on.pid)}"><i>${esc(iniDe(on.pid))}</i><b>${gyaT("Tu voto","Your vote")}</b><button type="button" data-v="1" class="${mio===true?"activo":""}">${img("arriba","kar-voto")}</button><button type="button" data-v="0" class="${mio===false?"activo":""}">${img("abajo","kar-voto")}</button></div></div>`
          :`<p class="kar-ayuda">${yoCanto?gyaT("El jurado está escuchando y votando…","The jury is listening and voting…"):""}</p>`}
        <p class="kar-ayuda" id="ctaVotosN"></p>
        ${on.host?`<button type="button" class="bb-pasar imp-gris" id="ctaForzar">⏭ ${gyaT("Seguir sin esperar","Continue without waiting")}</button>`:""}
        ${marcadorOn()}</div>`);
      q("ctaOir").onclick=()=>oirOn(false);
      raiz.querySelectorAll(".kar-juez button").forEach(b=>b.onclick=()=>{const v=b.dataset.v==="1";on.miVoto[s.ronda]=v;raiz.querySelectorAll(".kar-juez button").forEach(x=>x.classList.toggle("activo",x===b));mandar({t:"voto",ronda:s.ronda,v});});
      if(on.host)q("ctaForzar").onclick=()=>resolver();
      actualizar();
      if(soyJurado&&on.audURL[s.ronda])oirOn(true);
      return;
    }
    if(s.fase==="resultado"){
      const ok=s.ok;
      if(ok){sonar(660,.15,"sine",.07);sonar(990,.25,"triangle",.05);if(typeof vibrar==="function")vibrar(40);}else if(typeof sonidoErrorExt==="function")sonidoErrorExt();
      if(audio){audio.pause();audio=null;}
      pantalla(`<div class="kar-centro">
        ${img(ok?"vale":"novale","kar-resultado")}<div class="kar-veredicto ${ok?"bien":"mal"}">${ok?gyaT("¡Vale!","It counts!"):gyaT("No vale","Doesn't count")}</div>
        <div class="kar-le">${gyaT("El jurado votó","The jury voted")} ${s.si} 👍 · ${s.no} 👎</div><div class="kar-cartel chico"><span>${esc(s.palabra)}</span></div>
        <p class="kar-ayuda"><b>${esc(nombreDe(s.cantor))}</b> ${ok?gyaT("suma 1 punto.","scores 1 point."):gyaT("no suma.","doesn't score.")} ${gyaT("Sigue en un momento…","Next in a moment…")}</p>
        ${marcadorOn()}</div>`,ok?"festeja":"");
      return;
    }
    if(s.fase==="fin"){
      const k=s.hostPid+"|"+(s.partida||0);if(on.finContado!==k){on.finContado=k;partidas++;guardar();try{window.GYAAds?.complete("canta-la-cancion");}catch(e){}}
      const orden=s.jug.map(j=>[j,s.pts[j.pid]||0]).sort((a,b)=>b[1]-a[1]),top=orden.length?orden[0][1]:0,ganan=orden.filter(o=>o[1]===top).map(o=>o[0].nombre);
      [523,659,784,1047].forEach((f,i)=>setTimeout(()=>sonar(f,.22,"triangle",.05),i*140));
      pantalla(`<div class="kar-centro">
        ${img("trofeo","kar-resultado")}<div class="kar-veredicto bien">${ganan.length>1?gyaT("¡Empate!","It's a tie!"):gyaT("¡Ganó!","Winner!")}</div>
        <div class="kar-nombre">${esc(ganan.join(gyaT(" y "," and ")))}</div>
        <ol class="kar-podio">${orden.map(([j,p],k)=>`<li style="--c:${colorDe(j.pid)}"><span>${k+1}</span><i>${esc(iniDe(j.pid))}</i><b>${esc(j.nombre)}</b><em>${p} ${gyaT(p===1?"punto":"puntos",p===1?"point":"points")}</em></li>`).join("")}</ol>
        ${on.host?`<button type="button" class="bb-pasar" id="ctaRevancha">🔄 ${gyaT("Revancha","Rematch")}</button><button type="button" class="bb-pasar imp-gris" id="ctaASala">👥 ${gyaT("Volver a la sala","Back to the room")}</button>`
          :`<p class="kar-ayuda">${gyaT("Esperando si el anfitrión arma la revancha…","Waiting to see if the host starts a rematch…")}</p>`}</div>`,"festeja");
      if(on.host){q("ctaRevancha").onclick=empezarPartida;q("ctaASala").onclick=()=>{on.h.fase="lobby";on.activo=false;difundir();};}
    }
  }
  function actualizar(){
    if(!raiz||!on||!on.s)return;const s=on.s;
    pintarJugsOn();
    const m=raiz.querySelector("#ctaMarc");if(m)m.outerHTML=marcadorOn();
    if(s.fase==="votando"){
      const u=on.audURL[s.ronda],b=raiz.querySelector("#ctaOir"),e=raiz.querySelector("#ctaAudEst"),n=raiz.querySelector("#ctaVotosN");
      if(b)b.hidden=!u;
      if(e)e.textContent=u?"":(s.sinAudio?gyaT("🔇 No llegó el audio: decidan igual.","🔇 No audio arrived: decide anyway."):gyaT("⏳ Llegando el audio…","⏳ Audio on its way…"));
      const jur=s.jug.filter(j=>j.pid!==s.cantor);
      if(n)n.textContent=gyaT("Votaron "+Object.keys(s.votos).length+" de "+jur.length,"Voted: "+Object.keys(s.votos).length+" of "+jur.length);
    }
  }
  function relojOn(){
    if(!raiz||!on||!on.s||on.s.fase!=="cantando")return;
    const s=on.s,quedan=Math.max(0,on.fin-Date.now()),r=Math.ceil(quedan/1000),el=raiz.querySelector("#ctaReloj"),aro=raiz.querySelector("#ctaAro");
    if(aro){const C=2*Math.PI*54;aro.style.strokeDashoffset=String(C*(1-quedan/s.dur));aro.classList.toggle("urgente",r<=5);}
    if(el&&el.textContent!==String(r))el.textContent=r;
    if(quedan<=0){if(s.cantor===on.pid)terminarCanto();const o=raiz.querySelector("#ctaOido");if(o&&s.cantor!==on.pid)o.textContent=gyaT("⏳ Mandando el audio…","⏳ Sending the audio…");const eq=raiz.querySelector("#ctaEq");if(eq)eq.classList.add("quieto");return;}
    clearTimeout(on.tReloj);on.tReloj=setTimeout(relojOn,100);
  }
  function salaCerrada(){
    const c=on;cerrarSala();on=null;if(!raiz)return;PantallaFija.desactivar();
    raiz.innerHTML=`<div class="mg-panel imp-panel kar-panel"><h3>🎤 ${gyaT("La sala se cerró","The room was closed")}</h3><p>${gyaT("El anfitrión salió de la sala.","The host left the room.")}</p><button type="button" class="mg-principal" id="ctaVolver">${gyaT("Volver","Back")}</button></div>`;
    q("ctaVolver").onclick=configurar;
  }
  /* Link ?canta=<SALA>&de=<nombre>: abre el juego y entra solo a la sala. */
  function abrirInvitacion(sala,de){if(!raiz)return;setTimeout(()=>{if(raiz)unirse(String(sala).toUpperCase(),de);},300);}
  function parar(){jugando=false;clearTimeout(timer);pararGrabacion();if(audio){audio.pause();audio=null;}}
  function salir(){cerrarSala();parar();if(raiz)PantallaFija.salir();if(raiz)raiz.remove();raiz=null;}
  return{abrir,salir,abrirInvitacion,partidasJugadas:()=>{cargar();return partidas;}};
})();
window.CantaLaCancion=CantaLaCancion;
