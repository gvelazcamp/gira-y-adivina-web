/* Bomba: aparece una sílaba y hay que decir una palabra que la tenga,
   tocar "Pasar" y darle el celular al de al lado. La bomba explota en un
   momento secreto (entre 15 y 45 s): pierde quien la tenga en la mano.
   El tic-tac se acelera. Con "árbitro por voz" (SpeechRecognition) no hace
   falta tocar Pasar: si la palabra que se dice tiene la sílaba (y no se
   repitió en la ronda), suena el acierto y pasa sola; si no cuenta, suena
   el error. Pantalla completa, sin apagarse y sin "atrás"
   (PantallaFija). Para cortar antes: ✕ Salir y confirmar. Récord en gya_bomba. */
const Bomba=(()=>{
  const CLAVE="gya_bomba";
  // Preview exclusive to the local Gonzalo profile. No changes to the public round rules.
  const personajePreview=()=>{try{return (localStorage.getItem("gya_nombre")||"").trim().toLowerCase()==="gonzalo";}catch(e){return false;}};
  let preview=false,playerCount=4,activePlayer=0,poseTimer=0,receiveTimer=0;
  const previewCss=`<style>
  .bb .bb-preview-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));gap:5px;width:min(100%,490px);height:min(43dvh,300px);min-height:112px;margin:0 auto;position:relative;flex:0 1 auto}
  .bb .bb-preview-person{min-width:0;min-height:0;position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;border:2px solid #ffffff20;border-radius:14px;background:#231538;transition:border-color .16s,box-shadow .16s}
  .bb .bb-preview-person{container-type:size}.bb .bb-preview-sprite{width:min(100cqw,145.4545cqh);height:auto;max-width:none;max-height:100%;aspect-ratio:16/11}
  .bb .bb-preview-person:nth-child(3){grid-column:2;grid-row:2}.bb .bb-preview-person:nth-child(4){grid-column:1;grid-row:2}
  .bb .bb-preview-grid[data-count="2"]{grid-template-rows:minmax(0,1fr);height:min(29dvh,190px)}
  .bb .bb-preview-grid[data-count="3"] .bb-preview-person:nth-child(3){grid-column:1/-1;width:50%;justify-self:center}
  .bb .bb-preview-sprite{width:100%;height:100%;max-width:240px;aspect-ratio:16/11;background-image:url("assets/bomba/personajes-prueba-v2.webp");background-size:500% 400%;background-repeat:no-repeat;position:relative;pointer-events:none}
  .bb .bb-preview-person.active{border-color:#ffe16b;box-shadow:0 0 13px #ffbe4270}
  .bb .bb-preview-person.lost{border-color:#ff5252;box-shadow:0 0 20px #ff525299;animation:bbPreviewShake .36s ease}
  .bb .bb-preview-person>small{position:absolute;bottom:2px;left:50%;transform:translateX(-50%);white-space:nowrap;padding:2px 7px;border-radius:8px;background:#170d23de;color:white;font-size:10px;font-weight:800;pointer-events:none}
  .bb .bb-preview-turn{color:#ffe16b;font-weight:800;font-size:clamp(11px,2.6vw,15px);text-align:center;margin:0}
  .bb .bb-preview-select{display:flex;align-items:center;justify-content:center;gap:8px;font-weight:700}.bb .bb-preview-select select{background:#2b1b3c;color:white;border:1px solid #ab85de;border-radius:8px;padding:5px 9px}
  .bb .bb-preview-game .bb-mecha{display:none!important}.bb .bb-preview-game .bb-silaba{font-size:clamp(33px,9vw,64px);margin:0}.bb .bb-preview-game .bb-pasar{margin:0 auto}.bb .bb-preview-game .bb-oido{min-height:18px}.bb .bb-preview-game .bb-pasar-img{max-height:56px;width:auto}
  .bb .bb-preview-boom .bb-preview-grid{height:min(35dvh,240px)}.bb .bb-preview-boom .bb-boom-t{margin:0}
  @keyframes bbPreviewShake{25%,75%{transform:translateX(4px)}50%{transform:translateX(-4px)}}
  @media(max-height:520px) and (orientation:landscape){.bb .bb-preview-grid{height:33dvh;min-height:95px}.bb .bb-preview-game .bb-silaba{font-size:34px}.bb .bb-preview-game .bb-pasar-img{max-height:30px}.bb .bb-preview-boom .bb-preview-grid{height:28dvh}}
  </style>`;
  function previewBoard(){return '<div class="bb-preview-grid" id="bbPreviewGrid" data-count="'+playerCount+'">'+Array.from({length:playerCount},(_,i)=>'<div class="bb-preview-person" data-player="'+i+'"><div class="bb-preview-sprite" aria-hidden="true" style="background-position:0% '+(i/3*100)+'%"></div><small>'+gyaT("Jugador ","Player ")+(i+1)+'</small></div>').join("")+'</div><p class="bb-preview-turn" id="bbPreviewTurn" aria-live="polite"></p>';}
  function previewPose(i,pose){const p=raiz?.querySelector('.bb-preview-person[data-player="'+i+'"]');if(!p)return;const frame=p.querySelector(".bb-preview-sprite");frame.style.backgroundPosition=(pose*25)+"% "+(i/3*100)+"%";p.classList.toggle("active",i===activePlayer&&pose!==4);p.classList.toggle("lost",pose===4);}
  function previewClear(){clearTimeout(poseTimer);clearTimeout(receiveTimer);poseTimer=receiveTimer=0;}
  function previewDraw(lost=false){if(!preview||!raiz)return;for(let i=0;i<playerCount;i++)previewPose(i,i===activePlayer?(lost?4:2):0);const t=raiz.querySelector("#bbPreviewTurn");if(t)t.textContent=lost?gyaT("Perdió el jugador ","Player lost: ")+(activePlayer+1):gyaT("La bomba la tiene el jugador ","Bomb held by player ")+(activePlayer+1);}
  function previewPass(){if(!preview)return;previewClear();const from=activePlayer;activePlayer=(activePlayer+1)%playerCount;previewDraw();previewPose(from,3);previewPose(activePlayer,1);poseTimer=setTimeout(()=>{if(jugando&&preview)previewPose(from,0);},230);receiveTimer=setTimeout(()=>{if(jugando&&preview)previewPose(activePlayer,2);},360);}
  
  const SILABAS_ES=["CA","CO","CU","MA","ME","MI","MO","PA","PE","PI","PO","LA","LO","LI","TA","TE","TO","RE","RO","SA","SE","SO","DE","DO","NA","NE","NO","BA","BO","BU","GA","GO","VA","VE","FA","FI","JA","JU","RA","RI","CHA","CHI","CHO","LLA","LLO","TRA","TRE","PRE","PRO","BRA","BLA","CLA","PLA","GRA","FRA","CRE","MEN","CON","TER","POR","SAL","MAR","CAN","TAR","PAN","SOL","DOR","ITO","ADA","ERO","OSO","ADO","ENTE","ANTE","ICO","ERA","ILLA","ÓN","EZ","AJE"];
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  /* En Android, si la página hace sonidos mientras el reconocimiento de voz
     escucha, el celular corta la escucha (aborted) y no llega nada. Con
     árbitro por voz en Android el tic-tac es con vibración, sin sonido. */
  const ANDROID=/Android/i.test(navigator.userAgent||"");
  let pausaVoz=0,silencioError=0,textoOido="",cortes=[],voz=null,conVoz=!!SR,usadas=new Set(),consumido={},cerrado=-1,fallosVoz=0;
  let raiz=null,rondas=0,jugando=false,explota=0,inicioT=0,tic=0,pasadas=0,ultima="",bloqueoToque=0;
  function cargar(){try{const d=JSON.parse(localStorage.getItem(CLAVE));if(d&&typeof d==="object"){rondas=Number(d.rondas)||0;if(SR&&typeof d.voz==="boolean")conVoz=d.voz;}}catch(e){}}
  function guardar(){try{localStorage.setItem(CLAVE,JSON.stringify({rondas,voz:conVoz}));}catch(e){}}
  cargar();
  const q=id=>raiz.querySelector("#"+id);
  /* Arte en assets/bomba/ (hoja de ChatGPT recortada). */
  const src=n=>"assets/bomba/"+n+".webp";
  const img=(n,c)=>`<img class="${c}" src="${src(n)}" alt="" draggable="false">`;
  function abrir(contenedor){
    salir();cargar();preview=personajePreview();
    raiz=document.createElement("section");raiz.className="bb";
    contenedor.appendChild(raiz);
    PantallaFija.bienvenida(contenedor,{logo:src("logo"),alt:"Bomba",items:[["🔤",gyaT("Aparece una <b>sílaba</b>: decí una palabra que la tenga.","A <b>syllable</b> appears: say a word that contains it.")],["➡️",gyaT("Tocá <b>Pasar</b> y dale el celular al de al lado.","Tap <b>Pass</b> and hand the phone to the next person.")],["💥",gyaT("La bomba explota en un <b>momento secreto</b>: pierde el que la tiene en la mano.","The bomb explodes at a <b>secret moment</b>: whoever holds it loses.")],["🎤",gyaT("Con el <b>árbitro por voz</b> pasa sola si la palabra está bien. ¡Subí el volumen!","With the <b>voice referee</b> it passes by itself if the word is right. Turn the volume up!")]]});
    ["bomba","pasar","fondo","boom","perdedor"].forEach(n=>{const i=new Image();i.src=src(n);});
    inicio();
  }
  function inicio(){
    raiz.innerHTML=`${preview?previewCss:""}<div class="mg-panel bb-panel">${img("como","bb-como")}
      <p>${gyaT("Aparece una sílaba: decí una palabra que la tenga (al principio, al medio o al final), tocá <b>Pasar</b> y dale el celular al de al lado.","A syllable appears: say a word that contains it (at the start, middle or end), tap <b>Pass</b> and hand the phone to the next person.")}</p>
      <p class="qns-nota bb-nota">${img("chispa","bb-chispa")}<span>${gyaT("La bomba explota en un momento secreto. Pierde el que la tiene en la mano. ¡Subí el volumen!","The bomb explodes at a secret moment. Whoever holds it loses. Turn the volume up!")}</span></p>
      ${SR?`<button type="button" class="bb-voz" id="bbVoz"></button>`:""}
      ${preview?`<label class="bb-preview-select">${gyaT("Personajes · prueba","Characters · preview")} <select id="bbPreviewCount"><option value="2">2</option><option value="3">3</option><option value="4">4</option></select></label><small style="color:#ffdf83">Bomba · prueba Gonzalo v2</small>`:""}
      <button type="button" class="mg-principal" id="bbEmpezar">💣 ${gyaT("Empezar","Start")}</button>
      <button type="button" id="bbWpp">💬 ${gyaT("Jugar con un amigo","Play with a friend")}</button>
    </div>`;
    if(preview){const c=q("bbPreviewCount");c.value=String(playerCount);c.onchange=()=>{playerCount=Math.min(4,Math.max(2,Number(c.value)||4));};const art=new Image();art.src="assets/bomba/personajes-prueba-v2.webp";}
    q("bbEmpezar").onclick=empezar;
    const bv=raiz.querySelector("#bbVoz");
    const pintarVoz=()=>{if(bv)bv.innerHTML=img("micro","bb-mic")+(conVoz?gyaT("<span>Árbitro por voz: <b>SÍ</b><small>Si la palabra está bien, suena y pasa sola</small></span>","<span>Voice referee: <b>ON</b><small>If the word is right, it beeps and passes by itself</small></span>"):gyaT("<span>Árbitro por voz: <b>NO</b><small>Se pasa tocando el botón</small></span>","<span>Voice referee: <b>OFF</b><small>Pass by tapping the button</small></span>"));};
    if(bv){pintarVoz();bv.onclick=()=>{conVoz=!conVoz;guardar();pintarVoz();};}
    q("bbWpp").onclick=()=>PantallaFija.invitar("bomba","Bomba");
  }
  /* Ninguna sílaba se repite hasta que salieron todas (Vistas "bomba"). */
  const SILABAS_EN=["ING","ER","TION","EN","AL","ST","TH","CH","SH","AN","RE","ON","AR","OR","IN","ES","ED","LE","ND","NT","OU","EA","AT","IT","IS","ME","RA","TER","ENT","ION","ATE","ABLE","OUS","ALL","OUT","OVER","UN","DIS","PRE","PRO","CON","COM","STR","TR","PL","BL","BR","CL","GR","FL","SP","SW","TO","SO","MA","CA","LA","BA","PA","DE","RI","LI","NE","OW","OO","EE","IGHT","ARE","ERE","ORE","UR","AY","ACK","ACT","ADE","AGE","AIN","AKE","AME","ANCE","AND","ANE","ANT","APE","ARD","ARK","ART","ASH","ATCH","EAD","EAK","EAL","EAM","EAN","EAR","EAT","ECK","EED","EEL","EEP","EET","ELL","END","EST","ICE","ICK","IDE","ILL","IME","INE","INK","IRE","ISH","ITE","OAT","OCK","OIL","OKE","OLD","OME","ONE","OOK","OOL","OON","OOT","ORN","OUND","OUSE","OWN","UCK","UMP","UNCH","UNK","URN","USH","ACE","AIR","AMP","ANK","ASS","AST","EER","IFT","ILD","IMP","IND","INT","OST","OUR","UST","BE","BI","BO","CO","DA","DO","FA","FI","FO","GA","GO","HA","HE","HI","HO","LO","MI","MO","NA","NO","PE","PI","PO","RO","SA","SE","TA","TI","WA","WI"];
  const ruBomba=()=>!!window.GyaRuMenuActive?.();
  const SILABAS_RU="МА МО ЛА ЛО КА КО ПА ПО СА СО РА РО ТА ТО НА НО ВА ВО ДА ДО БА БО ГА ГО МИ ЛИ КИ ПИ СИ РИ ТИ НИ ВИ ДИ БИ ГИ СТ ПР КР ТР ГР БР СЛ СП СК ПЛ ЗА ЗО ЖА ША ЧА ЩА НЕ РЕ ЛЕ МЕ ВЕ СЕ".split(" ");
  function silaba(){const ruPool=ruBomba()&&window.GyaRuDictionary?SILABAS_RU.filter(s=>window.GyaRuDictionary.nouns().filter(w=>w.length>s.length&&w.includes(s)).length>=12):SILABAS_RU;const SILABAS=ruBomba()?(ruPool.length?ruPool:SILABAS_RU):gyaEn()?SILABAS_EN:SILABAS_ES;const libres=Vistas.filtrar("bomba",SILABAS,x=>x).filter(x=>x!==ultima);const s=(libres.length?libres:SILABAS.filter(x=>x!==ultima))[Math.floor(Math.random()*(libres.length||SILABAS.length-1))];Vistas.marcar("bomba",s);ultima=s;return s;}
  function empezar(){
    previewClear();activePlayer=0;
    raiz.innerHTML=`${preview?previewCss:""}<div class="qns-pantalla bb-juego${preview?" bb-preview-game":""}" id="bbJuego">
      <div class="qs-tope"><span class="bb-tit">${img("bomba","bb-mini")}Bomba</span><b id="bbPasadas">0</b><button type="button" class="pf-salir" id="bbSalir">✕ ${gyaT("Salir","Exit")}</button></div>
      <div class="bb-mecha" id="bbMecha">${img("bomba","bb-bomba")}${img("chispa","bb-chispa-mecha")}</div>
      ${preview?previewBoard():""}
      <div class="bb-silaba" id="bbSilaba"></div>
      <div class="bb-oido" id="bbOido"></div>
      <button type="button" class="bb-pasar bb-pasar-arte" id="bbPasar">${img("pasar","bb-pasar-img")}<span>${gyaT("Pasar","Pass")}</span></button>
    </div>`;
    PantallaFija.activar();
    const juego=q("bbJuego");
    ["touchmove","contextmenu","dblclick"].forEach(t=>juego.addEventListener(t,e=>{if(e.cancelable)e.preventDefault();},{passive:false}));
    q("bbPasar").addEventListener("pointerdown",e=>{e.preventDefault();pasar();});
    PantallaFija.confirmar(q("bbSalir"),()=>{parar();PantallaFija.desactivar();if(raiz)inicio();});
    pasadas=0;jugando=true;inicioT=Date.now();explota=inicioT+15000+Math.random()*30000;
    q("bbSilaba").textContent=silaba();usadas=new Set();previewDraw();
    if(conVoz)escuchar();
    tictac();
  }
  const norm=t=>ruBomba()?String(t||"").toUpperCase().replace(/Ё/g,"Е").replace(/[^А-Я ]+/g," ").replace(/\s+/g," ").trim():String(t||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-ZÑ ]+/g," ").replace(/\s+/g," ").trim();
  /* Árbitro por voz: escucha todo el tiempo; cada palabra nueva que tenga
     la sílaba (y sea más larga que la sílaba sola) cuenta como acierto. */
  function escuchar(){
    if(!SR||voz)return;
    try{voz=new SR();}catch(e){voz=null;return;}
    voz.lang=ruBomba()?"ru-RU":gyaEn()?"en-US":"es-UY";voz.continuous=true;voz.interimResults=true;voz.maxAlternatives=1;consumido={};cerrado=-1;fallosVoz=0;
    voz.onstart=()=>{if(!/^[✔✘]/.test(textoOido))oido("🎤 Escuchando…");};
    voz.onspeechstart=()=>{if(!/^[✔✘]/.test(textoOido))oido("🎤 Te escucho…");};
    voz.onresult=e=>{
      if(!jugando)return;fallosVoz=0;
      const sil=norm(ultima);
      /* Las frases que ya dieron un acierto quedan cerradas: cuando el celular
         termina de procesarlas (resultado final, a veces con otras palabras)
         no se vuelven a juzgar contra la sílaba nueva. */
      for(let i=Math.max(e.resultIndex,cerrado+1);i<e.results.length;i++){
        const ps=norm(e.results[i][0].transcript).split(" ").filter(Boolean);
        for(let k=consumido[i]||0;k<ps.length;k++){
          const w=ps[k];
          if(w.length>sil.length&&w.includes(sil)&&!usadas.has(w)){
            /* Lo ya oído no cuenta para la sílaba que viene. */
            cerrado=e.results.length-1;
            usadas.add(w);acierto(w);return;
          }
        }
        /* Frase terminada sin palabra válida: sonido de error (sílaba sola,
           repetida o sin la sílaba). Solo con el resultado final, no con
           los parciales, para no sonar mientras la persona sigue hablando. */
        if(e.results[i].isFinal&&ps.length>(consumido[i]||0)){
          const nuevas=ps.slice(consumido[i]||0);consumido[i]=ps.length;
          const w=nuevas[nuevas.length-1];
          oido("✘ "+w.toLowerCase()+(usadas.has(w)?gyaT(" (ya la dijeron)"," (already said)"):w===sil?gyaT(" (solo la sílaba)"," (just the syllable)"):gyaT(" (no cuenta)"," (doesn't count)")));
          if(Date.now()>silencioError){silencioError=Date.now()+1200;sonarSinCortar(()=>{if(typeof sonidoErrorExt==="function")sonidoErrorExt();},1350);}
          if(typeof vibrar==="function")vibrar([40,40,40]);
          continue;
        }
        if(ps.length)oido("🎤 "+ps.slice(-2).join(" ").toLowerCase());
      }
    };
    voz.onerror=e=>{const err=e&&e.error||"";if(err==="no-speech"||err==="aborted")return;fallosVoz++;
      if(err==="not-allowed"||err==="service-not-allowed"){oido(gyaT("🎤 Sin permiso de micrófono: usá el botón Pasar","🎤 No microphone permission: use the Pass button"));pararVoz();}
      else if(err==="network")oido(gyaT("🎤 Sin internet para escuchar: usá el botón Pasar","🎤 No internet to listen: use the Pass button"));
      else if(err==="audio-capture")oido(gyaT("🎤 El micrófono está ocupado por otra app","🎤 The microphone is busy with another app"));
      else if(err==="language-not-supported"&&voz&&ruBomba()){oido("🎤 Русское распознавание недоступно. Используй кнопку «Передать».");pararVoz();}
      else if(err==="language-not-supported"&&voz)voz.lang=gyaEn()?"en-GB":(voz.lang==="es-UY"?"es-AR":"es-ES");
      else oido(gyaT("🎤 Problema con la voz (","🎤 Voice problem (")+err+")");};
    /* Si la escucha se corta sola muchas veces seguidas sin oír nada, se avisa. */
    voz.onend=()=>{consumido={};cerrado=-1;
      const ahora=Date.now();cortes=cortes.filter(t=>ahora-t<10000);if(ahora>pausaVoz)cortes.push(ahora);
      if(cortes.length>=10&&!/^[✔✘]/.test(textoOido))oido(gyaT("🎤 La voz se corta en este celular: usá el botón Pasar","🎤 Voice keeps cutting out on this phone: use the Pass button"));
      if(jugando&&voz&&fallosVoz<6)setTimeout(()=>{if(jugando&&voz)try{voz.start();}catch(e){}},Math.max(fallosVoz?500:250,pausaVoz-Date.now()));};
    try{voz.start();}catch(e){voz=null;}
  }
  /* En Android el micrófono abierto silencia los sonidos de la página: para
     que se oiga el acierto o el error, se corta la escucha un momento, suena
     y después se vuelve a escuchar (onend espera hasta pausaVoz). */
  function sonarSinCortar(fn,ms){
    if(!(voz&&ANDROID)){fn();return;}
    pausaVoz=Date.now()+ms;
    try{voz.abort();}catch(e){}
    setTimeout(fn,120);
  }
  function pararVoz(){if(voz){try{voz.onend=null;voz.abort();}catch(e){}voz=null;}}
  function oido(t){textoOido=t;if(raiz){const o=raiz.querySelector("#bbOido");if(o)o.textContent=t;}}
  function acierto(w){
    sonarSinCortar(()=>{if(typeof bip==="function"){bip(660,.15,"sine",.07);bip(990,.25,"triangle",.05);}},450);
    oido("✔ "+w.toLowerCase());
    const s=q("bbSilaba");s.classList.remove("ok");void s.offsetWidth;s.classList.add("ok");
    bloqueoToque=0;pasar();
  }
  function pasar(){
    if(!jugando||Date.now()<bloqueoToque)return;
    if(preview&&Date.now()>=explota){boom();return;}
    bloqueoToque=Date.now()+350;pasadas++;q("bbPasadas").textContent=pasadas;previewPass();
    const s=q("bbSilaba");s.textContent=silaba();s.classList.remove("nueva");void s.offsetWidth;s.classList.add("nueva");
    if(typeof vibrar==="function")vibrar(20);
  }
  /* El tic-tac arranca lento y se acelera a medida que se acerca la explosión. */
  function tictac(){
    if(!raiz||!jugando)return;
    const ahora=Date.now();
    if(ahora>=explota){boom();return;}
    const avance=Math.min(1,(ahora-inicioT)/(explota-inicioT));
    const intervalo=Math.max(110,700-avance*590);
    if(voz&&ANDROID){if(typeof vibrar==="function")vibrar(avance>.75?25:12);}
    else if(typeof bip==="function")bip(avance>.75?1200:950,.04,"square",.035);
    const m=q("bbMecha");m.classList.remove("late");void m.offsetWidth;m.classList.add("late");
    tic=setTimeout(tictac,intervalo);
  }
  function explosion(){
    try{if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;
      const ac=new (window.AudioContext||window.webkitAudioContext)(),dur=1.3;
      const buf=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate),d=buf.getChannelData(0);
      for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2.2);
      const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
      src.buffer=buf;f.type="lowpass";f.frequency.value=900;g.gain.value=.9;
      src.connect(f);f.connect(g);g.connect(ac.destination);src.start();
      setTimeout(()=>{try{ac.close();}catch(e){}},dur*1000+300);
    }catch(e){}
  }
  function boom(){
    jugando=false;clearTimeout(tic);previewClear();pararVoz();rondas++;guardar();window.GYAAds?.complete("bomba");
    explosion();if(typeof vibrar==="function")vibrar([400,80,300]);
    raiz.innerHTML=`${preview?previewCss:""}<div class="qns-pantalla bb-boom${preview?" bb-preview-boom":""}" id="bbBoom"><div class="mg-panel bb-panel">
      ${preview?previewBoard():`<div class="bb-boom-arte">${img("boom","bb-boom-img")}${img("perdedor","bb-perdedor")}</div>`}<h3 class="bb-boom-t">${gyaT("¡BOOM!","BOOM!")}</h3>
      <p>${gyaT("Perdió el que tiene el celular en la mano.<br>La bomba pasó <b>"+pasadas+"</b> "+(pasadas===1?"vez":"veces")+".","Whoever holds the phone loses.<br>The bomb was passed <b>"+pasadas+"</b> "+(pasadas===1?"time":"times")+".")}</p>
      <button type="button" class="mg-principal" id="bbOtra">💣 ${gyaT("Otra ronda","Another round")}</button>
      <button type="button" id="bbTerminar">${gyaT("Terminar","Finish")}</button>
    </div></div>`;
    /* La pantalla sigue prendida hasta que tocan "Terminar". */
    previewDraw(true);
    q("bbOtra").onclick=empezar;
    q("bbTerminar").onclick=()=>{PantallaFija.desactivar();inicio();};
  }
  function parar(){jugando=false;clearTimeout(tic);previewClear();pararVoz();}
  function salir(){parar();if(raiz)PantallaFija.salir();if(raiz)raiz.remove();raiz=null;}
  return{abrir,salir,rondasJugadas:()=>{cargar();return rondas;}};
})();
window.Bomba=Bomba;
