/* Lectura en voz alta de las pistas/preguntas, compartida entre los
   juegos de palabras. Usa la voz nativa del celular (Web Speech API):
   no hay backend ni archivos de audio que mantener.

   Elegir "la voz masculina" no es 100% controlable: la Web Speech API no
   expone el género como dato, así que hay dos intentos (por nombre
   explícito tipo "Jorge"/"Diego", típico de voces de escritorio; y por el
   sufijo -B/-D de las voces de red de Google —Standard/Wavenet/Neural2—
   que en Android suele ser el motor detrás de Chrome, donde -A/-C son
   femeninas y -B/-D masculinas) y, además, se baja bastante el tono para
   que suene más grave de entrada, pase lo que pase con la voz que el
   celular tenga disponible. Si ningún celular del grupo tiene una voz
   realmente masculina instalada, no hay forma de forzarla desde acá. */
function obtenerVozMasculina(idioma=window.GyaRuMenuActive?.()?"ru-RU":window.GYA_IDIOMA==="en"?"en-US":"es-UY"){
  if(!("speechSynthesis" in window))return null;
  const voces=speechSynthesis.getVoices();if(!voces.length)return null;
  const en=/^en/i.test(idioma);if(/^ru/i.test(idioma))return voces.find(v=>/^ru/i.test(v.lang)&&/male|dmitry|pavel|yuri|александр|дмитрий|павел/i.test(v.name))||voces.find(v=>/^ru/i.test(v.lang))||null;
  const es=voces.filter(v=>en?/^en/i.test(v.lang):/^es/i.test(v.lang));
  const pool=es.length?es:en?[]:voces;
  /* Android (motor de Google) a veces marca el género en el nombre: "…#male_1-local". */
  const porMarca=pool.find(v=>/#male/i.test(v.name+" "+(v.voiceURI||"")));
  if(porMarca)return porMarca;
  /* Nombres de hombre de Windows/Edge (Mateo de Uruguay, Tomás de Argentina…) y de iPhone (Eddy, Reed, Rocko, Grandpa). */
  const porNombre=pool.find(v=>/\b(male|hombre|var[oó]n|jorge|diego|carlos|pablo|juan|miguel|enrique|pedro|andr[eé]s|[aá]lvaro|ra[uú]l|mateo|tom[aá]s|gonzalo|alonso|gerardo|sergio|emilio|lorenzo|federico|eddy|reed|rocko|grandpa|monte)\b/i.test(v.name));
  if(porNombre)return porNombre;
  const esSufijoMasculino=v=>/-(?:Standard|Wavenet|Neural2)-[BD]$/i.test(v.name)||/-(?:Standard|Wavenet|Neural2)-[BD]$/i.test(v.voiceURI||"");
  return pool.find(esSufijoMasculino)||(en?pool.find(v=>v.lang.toLowerCase()==="en-us")||pool[0]:null)||null;
}
/* Si no se dejó elegir una voz masculina real, igual bajamos el tono para
   que no quede una voz aguda — no cambia el género percibido del todo,
   pero suena más grave que la voz por defecto del celular. */
let hablarToken=0;
/* audioExtra (opcional): la música propia del juego que llama a hablar(),
   además de la música de la rueda principal. Cada extensión con su propia
   pista de fondo (Sopa Fugaz, Rueda de Letras, etc.) la pasa acá para que
   también se pause mientras lee y se reanude cuando termina. */
function hablar(texto,audioExtra){
  try{
    if(!("speechSynthesis" in window)||!texto)return;
    const t=++hablarToken;
    /* cancel() dispara el onend/onerror de la lectura anterior (si había
       una en curso) de forma asincrónica, un instante después de este
       punto. Si esa lectura vieja reanudara la música sin más, taparía
       la nueva que estamos por empezar. Por eso cada lectura guarda su
       propio número de turno y solo reanuda la música si sigue siendo
       la más reciente cuando termina. */
    speechSynthesis.cancel();
    if(typeof detenerMusica==="function")detenerMusica();
    if(audioExtra&&!audioExtra.paused)audioExtra.pause();
    const u=new SpeechSynthesisUtterance(texto);
    u.lang=window.GyaRuMenuActive?.()?"ru-RU":window.GYA_IDIOMA==="en"?"en-US":"es-UY";u.rate=.97;
    const voz=obtenerVozMasculina();
    u.pitch=voz?.75:.6;
    if(voz)u.voice=voz;
    if(typeof avisarVozGonzalo==="function")avisarVozGonzalo(voz);
    const reanudarMusica=()=>{
      if(t!==hablarToken)return;
      if(typeof sincronizarMusica==="function")sincronizarMusica();
      if(audioExtra&&typeof sonidoPermitido==="function"&&sonidoPermitido())audioExtra.play().catch(()=>{});
    };
    u.onend=reanudarMusica;u.onerror=reanudarMusica;
    speechSynthesis.speak(u);
  }catch(e){}
}
window.hablar=hablar;
/* Solo Gonzalo (prueba de voz de hombre en El Rosco): una vez por apertura le
   avisa qué voz eligió el juego, para saber qué ofrece su celular. */
let vozAvisadaGonzalo=false;
function avisarVozGonzalo(voz){
  return; /* Retirado: Giro usa grabaciones; el aviso amarillo "Prueba de voz" ya no hace falta. */
  if(vozAvisadaGonzalo||typeof esGonzalo!=="function"||!esGonzalo()||typeof mostrarToast!=="function")return;
  vozAvisadaGonzalo=true;
  mostrarToast("🔊",voz?"Voz de hombre: "+voz.name:"Este celular no le ofrece al juego una voz de hombre: se usa la común, más grave.","Prueba de voz");
}
window.avisarVozGonzalo=avisarVozGonzalo;

/* Duelo de Conocimiento se abre aislado en su HTML; esto evita tocar
   el estado de la ruleta y permite solicitar permiso de micrófono. */
const DueloConocimiento={
  iframe:null,
  marco:null,
  pantalla(jugando){
    /* Solo Duelo, en partida: la pantalla horizontal aprovecha toda el área.
       La configuración previa conserva el espacio para el teclado nativo. */
    this.marco?.closest(".ext-shell")?.classList.toggle("dc-partida-horizontal",Boolean(jugando));
  },
  abrir(contenedor){
    this.salir();
    if(!document.getElementById("dc-carga-estilo")){
      const estilo=document.createElement("style");estilo.id="dc-carga-estilo";
      estilo.textContent=".dc-marco{position:relative;width:100%;height:calc(100dvh - 82px);min-height:min(680px,calc(100dvh - 82px));border-radius:16px;overflow:hidden;background:radial-gradient(circle at 50% 38%,#38205e,#160b27 72%)}.dc-marco iframe{display:block;width:100%;height:100%;border:0;background:#160b27;opacity:0;transition:opacity .25s}.dc-marco iframe.dc-listo{opacity:1}.dc-cargando{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:15px;padding:24px;text-align:center;color:#fff5dc;font:800 17px system-ui,sans-serif}.dc-cargando img{width:min(45vw,165px);max-height:30vh;object-fit:contain;filter:drop-shadow(0 12px 24px #0008)}.dc-cargando small{font-size:13px;font-weight:600;color:#d7c6ed}.dc-cargando i{display:block;width:110px;height:5px;border-radius:8px;background:linear-gradient(90deg,#ffcb41,#38dac7);animation:dc-carga-pulso 1.2s ease-in-out infinite alternate}.dc-cargando button{border:1px solid #ffcd45;border-radius:10px;padding:9px 16px;background:#f7bd35;color:#241339;font-weight:900}@keyframes dc-carga-pulso{from{opacity:.35;transform:scaleX(.55)}to{opacity:1;transform:scaleX(1)}}";
      document.head.appendChild(estilo);
    }
    const marco=document.createElement("div");marco.className="dc-marco";
    const carga=document.createElement("div");carga.className="dc-cargando";carga.setAttribute("role","status");
    carga.innerHTML='<img src="logo-duelo-conocimiento.webp" alt=""><i aria-hidden="true"></i><small></small><button type="button" hidden>Reintentar</button>';
    const frame=document.createElement("iframe");
    const invitacion=new URLSearchParams(location.search).get("duelo_conocimiento");
    frame.src="duelo-conocimiento.html?v=36"+(/^[A-HJ-NP-Z2-9]{4}$/i.test(invitacion||"")?"&sala="+invitacion.toUpperCase():"");
    frame.title="Duelo de Conocimiento";
    frame.allow="microphone; autoplay";
    frame.setAttribute("allowfullscreen","");
    const lento=setTimeout(()=>{if(this.iframe===frame&&carga.isConnected){carga.querySelector("small").textContent="Está tardando más de lo habitual";carga.querySelector("button").hidden=false}},8500);
    carga.querySelector("button").onclick=()=>{carga.querySelector("button").hidden=true;carga.querySelector("small").textContent="Volviendo a cargar…";frame.src=frame.src};
    frame.onload=async()=>{
      try{
        const doc=frame.contentDocument;
        if(!doc?.querySelector("#setup-overlay")){carga.querySelector("small").textContent="No se pudo abrir el Duelo";carga.querySelector("button").hidden=false;return}
        const imagenes=[...doc.querySelectorAll("#char0,#char1,#host-img,#flag-img,.dc-setup-hero img")];
        await Promise.race([Promise.all(imagenes.map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve())),new Promise(r=>setTimeout(r,6000))]);
        if(frame.contentDocument!==doc)return;
      }catch(e){}
      if(this.iframe!==frame)return;
      clearTimeout(lento);frame.classList.add("dc-listo");carga.remove();
    };
    marco.append(frame,carga);contenedor.appendChild(marco);
    this.iframe=frame;
    this.marco=marco;
  },
  salir(){
    this.pantalla(false);
    if(this.marco){this.marco.remove();this.marco=null;this.iframe=null;}
  }
};
window.DueloConocimiento=DueloConocimiento;

/* Shared online lobby and results; the iframe owns board rules only. */
const PeeVsPoop=(()=>{
 let frame=null,shared=false,serial=0,timer=null,room=null,ready=false,reported=false;
 const valid=x=>typeof x==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x);
 const game=()=>frame?.contentWindow?.GyaPeeGame;
 const stop=()=>{clearInterval(timer);timer=null;};
 function salir(){serial++;stop();if(shared)Duelo.salir();shared=false;frame?.remove();frame=null;}
 function abrir(c){salir();frame=document.createElement("iframe");frame.src="batalla-naval-bano.html?v=en1712&embedded=1"+(window.GyaRuMenuActive?.()?"&lang=ru":"");frame.title="Pee vs Poop";frame.allow="autoplay";frame.style.cssText="display:block;width:100%;height:calc(100dvh - 65px);border:0;border-radius:12px";c.appendChild(frame);}
 function listoLiga(){return !!game();}
 function save(id){if(Duelo.esLigaReal()){try{if(id)sessionStorage.setItem("gya-pee-"+Duelo.ligaPartidaId(),id);else sessionStorage.removeItem("gya-pee-"+Duelo.ligaPartidaId())}catch(e){}}else Duelo.guardarPartida(id?{peeRoom:id}:null);}
 function previous(){if(Duelo.esLigaReal()){try{return sessionStorage.getItem("gya-pee-"+Duelo.ligaPartidaId())}catch(e){return null}}return Duelo.leerPartida()?.peeRoom;}
 async function begin(host,rival){
  const token=++serial;stop();room=null;ready=false;reported=false;
  const g=game();if(!g)return;if(Duelo.contraBot()){/* 29/12/2026: contra bot gasta ⚡ (con amigo no) */if(!Fichas.usar("batalla-naval-bano",()=>duelo())){try{Duelo.salir();}catch(e){}shared=false;g.home();return;}g.practice(rival?.nombre||"Bot");Duelo.mostrarBadge();return;}g.wait("Preparando partida con "+(rival?.nombre||"tu rival")+"…");Duelo.mostrarBadge();
  Duelo.onRivalSeFue(()=>{if(token===serial&&!reported)g.notice("Tu rival salió de la sala.");});
  Duelo.onRondaRecibida(d=>{
   if(token!==serial||!shared||!d)return;
   if(host&&d.tipo==="pee-room-request"&&ready)Duelo.enviarRonda({tipo:"pee-room",id:room});
   if(!host&&d.tipo==="pee-room"&&valid(d.id)&&!room){room=d.id;save(room);stop();g.start(room,false);}
  });
  if(host){const old=previous();room=Duelo.ligaPartidaId()||(valid(old)?old:crypto.randomUUID());save(room);
   const start=async()=>{if(token!==serial)return;const ok=await g.start(room,true);if(token!==serial)return;if(ok){ready=true;Duelo.enviarRonda({tipo:"pee-room",id:room});}else g.retry(start);};await start();
  }else if(!room){const ask=()=>Duelo.enviarRonda({tipo:"pee-room-request"});timer=setInterval(ask,2000);ask();}
 }
 function duelo(){if(!game()||shared)return false;shared=true;Duelo.mostrarLobby("Pee vs Poop","pee",{onListo:begin,onCancelar:()=>{shared=false;game()?.home();}});return true;}
 function finished(win,mine,theirs){if(!shared||reported)return;reported=true;stop();if(!Duelo.contraBot())save(null);const result={valor:win?5:Math.max(0,Math.min(4,mine)),rivalValor:win?Math.max(0,Math.min(4,theirs)):5};Duelo.enviarFinal(result);Duelo.mostrarResultado(result,{etiqueta:"Cacas limpiadas",onVolver:()=>{shared=false;game()?.home();}});}
 function back(){if(shared&&!confirm("¿Salir de la partida?"))return;Extensiones.cerrar();}
 return{abrir,salir,duelo,listoLiga,finished,back};
})();
window.PeeVsPoop=PeeVsPoop;
/* Catálogo de minijuegos. Cada entrada habilitada aporta su función abrir. */
/* Precarga de Truco dentro del catálogo, sin volver a navegar al mostrarlo. */
const TrucoExtension=(()=>{
  let frame=null,promesa=null,ready=false;
  function salir(){const f=frame;frame=null;promesa=null;ready=false;f?.remove();}
  function preparar(shell){
    if(frame?.isConnected)return promesa;
    const f=document.createElement("iframe");frame=f;ready=false;
    f.title="Truco Uruguayo";f.allow="autoplay";f.setAttribute("aria-hidden","true");f.inert=true;
    f.style.cssText="display:block;position:fixed;inset:0;width:100%;height:100dvh;border:0;z-index:6;background:#1a0f08;visibility:hidden;pointer-events:none";
    promesa=new Promise(resolve=>{
      let finished=false;
      const fin=ok=>{if(finished)return;finished=true;clearTimeout(timeout);if(frame!==f){resolve(false);return;}ready=ok;if(!ok)salir();resolve(ok);};
      const timeout=setTimeout(()=>fin(false),20000);
      f.addEventListener("load",async()=>{try{const w=f.contentWindow;fin(!!w.trucoListo&&await w.trucoListo===true);}catch(e){fin(false);}}, {once:true});
      f.addEventListener("error",()=>fin(false),{once:true});
      f.src="truco-uruguayo.html?trucoSolo=1&embedded=1&v=1300";
      shell.appendChild(f);
    });
    return promesa;
  }
  function abrir(){if(!ready||!frame?.isConnected)throw Error("Truco no preparado");frame.inert=false;frame.removeAttribute("aria-hidden");frame.style.visibility="visible";frame.style.pointerEvents="auto";}
  return{preparar,abrir,salir,lista:()=>ready&&!!frame?.isConnected};
})();
const EXTENSIONES=[
  {id:"agarrame-un-huevo",nombre:"¡Agarrame un huevo!",descripcion:"Simulador 3D · Recolectá un millón de huevos",icono:"logo-agarrame-un-huevo-v2.png",estado:"disponible",abrir:()=>{if(extensionVisible(EXTENSIONES.find(ext=>ext.id==="agarrame-un-huevo")))location.href="agarrame-un-huevo.html?v=1.32-play1135&lang="+(window.GyaRuMenuActive?.()?"ru":window.GYA_IDIOMA==="en"?"en":"es");},record:()=>"Simulador 3D"},
  {id:"batalla-naval-bano",nombre:"Pee vs Poop",descripcion:"Escondé tus cacas y limpiá las del rival por coordenadas",icono:"assets/batalla-bano/icono.svg",estado:"disponible",abrir:c=>PeeVsPoop.abrir(c),record:()=>"1 vs 1"},
  {id:"truco-uruguayo",nombre:"Truco Uruguayo",descripcion:"Muestra, flor, envido y truco contra la computadora",icono:"assets/truco-tv/cartas/espada1.webp",estado:"disponible",abrir:()=>TrucoExtension.abrir(),record:()=>"Contra la compu"},
  {id:"tutti-frutti",nombre:"Tutti Frutti",descripcion:"Cada uno con su celular: letra al azar y ¡BASTA!",icono:"assets/tutti/logo.webp?v=logos1324",estado:"disponible",abrir:contenedor=>TuttiFrutti.abrir(contenedor),record:()=>TuttiFrutti.partidasJugadas()+" partidas"},
  {id:"pool-uruguayo",/* Pool Bar: para todos desde el 21/12/2026 (ES/EN/RU dentro de pool.html) */nombre:"Pool Bar",descripcion:"Como en el bar: la negra a la tronera de tu última",icono:"logo-pool.svg",estado:"disponible",abrir:contenedor=>Pool.abrir(contenedor),record:()=>Pool.ganadas()+" victorias"},
  {id:"conga",/* 30/12/2026 publicado para todos («publicá para todos con anuncios y todo»); antes prueba de Gonzalo: la conga uruguaya (baraja española con 8 y 9 + 2 comodines), contra rivales online, con amigos o Defendé tu invicto (conga.html). Según el país: Uruguay «Conga», Argentina «Chinchón», el resto «Rummy» (cartas francesas). */get nombre(){const p=(window.paisOrigenActual&&window.paisOrigenActual())||"UY";return p==="UY"?"Conga":p==="AR"?"Chinchón":["BR","PT","AO","MZ"].includes(p)?"Pife":"Rummy";},get descripcion(){const p=(window.paisOrigenActual&&window.paisOrigenActual())||"UY";return p==="UY"?"La conga uruguaya: armá juegos con comodín y cortá con 3 o menos":p==="AR"?"El chinchón: armá juegos con comodín y cortá con 5 o menos":["BR","PT","AO","MZ"].includes(p)?"El pife brasileño: 9 cartas, armá trincas y secuencias y batí":"Rummy con cartas francesas: armá juegos y cortá antes que los demás";},get icono(){const p=(window.paisOrigenActual&&window.paisOrigenActual())||"UY";return p==="UY"||p==="AR"?"assets/conga/comodin.webp":["BR","PT","AO","MZ"].includes(p)?"assets/conga/c/h1.webp":"assets/conga/fr/joker.webp";},estado:"disponible",abrir:contenedor=>{const f=document.createElement("iframe");f.src="conga.html?v=24";f.title="Conga";f.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:60;background:#24163f";contenedor.appendChild(f);},record:()=>{try{const g=(JSON.parse(localStorage.getItem("gya_conga")||"{}").ganadas)||0;return g?g+" ganadas":"Cartas con comodín";}catch(e){return "Cartas con comodín";}}},
  {id:"concurso-triples",/* para todos desde el 28/12/2026 (v1702, sin novedades). 26/12/2026 prueba de Gonzalo: básquet en primera persona, la mano agarra del carrito y tira 6 triples con barra de fuerza (concurso-triples.html) */nombre:"Concurso de Triples",descripcion:"5 posiciones, 6 pelotas y contra reloj, como en el All-Star",icono:"logo-concurso-triples.svg",estado:"disponible",abrir:contenedor=>{const f=document.createElement("iframe");f.src="concurso-triples.html?v=24";f.title="Concurso de Triples";f.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:60;background:#0b0f1e";contenedor.appendChild(f);},record:()=>{try{const m=(JSON.parse(localStorage.getItem("gya_concurso_triples")||"{}").mejor)||0;return m?"Récord "+m+" pts":"6 triples";}catch(e){return "6 triples";}}},
  {id:"tapadita",soloGonzalo:true,/* 1/1/2027 (Gonzalo: «la tapadita, el tape», solo para él): figuritas boca abajo y el tape con la mano ahuecada; las que das vuelta son tuyas. Elegís qué figurita sacarle al rival (bot online), vitrina de especiales con monedas (tapadita.html). */nombre:"La Tapadita",descripcion:"Dale el tape a las figuritas: las que das vuelta son tuyas",icono:"assets/tapadita/icono.webp",estado:"disponible",abrir:contenedor=>{const f=document.createElement("iframe");f.src="tapadita.html?v=17";f.title="La Tapadita";f.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:60;background:#1a0f2e";contenedor.appendChild(f);},record:()=>{try{const g=JSON.parse(localStorage.getItem("gya_tapadita")||"{}").ganadas||0;return g?g+" ganadas":"Figuritas al tape";}catch(e){return "Figuritas al tape";}}},
  {id:"bolitas",/* 31/12/2026 publicado para todos como «Canicas» (Gonzalo: «dale», publicá para todos y en novedades); antes prueba de Gonzalo: bolitas (canicas). Piedra, papel o tijera para ver quién tira, bolsa con 100 bolitas de varios tipos, tirás con la bolita entre el gordo y el índice y la fuerza como en el Fut Tap; el que emboca se lleva todas (bolitas.html). */nombre:"Canicas",descripcion:"Pegale a las canicas del otro y llevate las que toques",icono:"assets/bolitas/icono.webp",estado:"disponible",abrir:contenedor=>{const f=document.createElement("iframe");f.src="bolitas.html?v=22";f.title="Canicas";f.style.cssText="position:fixed;left:0;right:0;bottom:0;top:env(safe-area-inset-top,0px);width:100%;height:calc(100% - env(safe-area-inset-top,0px));border:0;z-index:60;background:#1a0f2e";contenedor.appendChild(f);},record:()=>{try{const g=(JSON.parse(localStorage.getItem("gya_bolitas")||"{}").ganadas)||0;return g?g+" ganadas":"Bolsa de 50";}catch(e){return "Bolsa de 100";}}},
  {id:"futbol-tapitas",/* 25/12/2026 prueba de Gonzalo; para todos desde el 26/12/2026 (v1663, ES/EN/RU). Fútbol de tapitas con banderas y botón de pelota (futbol-tapitas.html) */nombre:"Fut Tap",descripcion:"Fútbol de tapitas con banderas: elegí formación y defendé tu país",icono:"logo-futbol-tapitas.svg?v=a1660",estado:"disponible",abrir:contenedor=>FutbolTapitas.abrir(contenedor),record:()=>FutbolTapitas.ganados()+" victorias"},
  {id:"puzzle",nombre:"Puzzle",descripcion:"Armá rompecabezas de dibujos y ciudades",icono:"assets/puzzle-arte/icono.webp",estado:"disponible",abrir:contenedor=>Puzzle.abrir(contenedor),record:()=>Puzzle.armados()+" armados"},
  {id:"palabra-secreta",nombre:"Palabra Secreta",descripcion:"Adiviná palabras y subí de nivel: cada vez tenés menos intentos",icono:"assets/palabra-secreta/logo.webp?v=logos1324",estado:PALABRA_HABILITADA?"disponible":"proximamente",abrir:contenedor=>PalabraSecreta.abrir(contenedor),record:()=>"Nivel "+PalabraSecreta.nivelActual()},
  {id:"palabras-cruzadas",nombre:"Palabras Cruzadas",descripcion:"Crucigramas con pistas rioplatenses: completá horizontales y verticales",icono:"assets/palabras-cruzadas/logo-v2.webp",estado:"disponible",abrir:contenedor=>PalabrasCruzadas.abrir(contenedor),record:()=>{const n=PalabrasCruzadas.resueltos();return n+(n===1?" resuelto":" resueltos");}},
  {id:"linea-tiempo",nombre:"Línea del tiempo",descripcion:"Ubicá cada hecho de Uruguay, Argentina y el mundo en su año",icono:"assets/linea-tiempo/logo.webp",estado:"disponible",abrir:contenedor=>LineaTiempo.abrir(contenedor),record:()=>LineaTiempo.record()+" puntos"},
  {id:"reloj-mental",/* 22/12/2026: Reloj Mental en el celular, para todos */nombre:"Reloj Mental",descripcion:"Frená el cronómetro a ciegas justo en 10,00 · Ranking mundial",icono:"assets/reloj-tv/logo.svg",estado:"disponible",abrir:contenedor=>RelojMental.abrir(contenedor),record:()=>RelojMental.aciertos()+" × 10,00"},
  {id:"gira-encaja",nombre:"Girá y encajá",descripcion:"Clasificá las fichas que caen y giralas para entrar por el huequito",icono:"assets/gira-encaja/logo-v3.webp",estado:"disponible",abrir:contenedor=>GiraEncaja.abrir(contenedor),record:()=>GiraEncaja.mejorPuntaje()+" puntos"},
  {id:"frases-en-giro",nombre:"Frases en Giro",descripcion:"Ordená frases entre giros y señuelos",icono:"assets/frases-giro/logo.webp?v=logos1324",estado:"disponible",abrir:contenedor=>FrasesEnGiro.abrir(contenedor),record:()=>FrasesEnGiro.mejorPuntaje()+" puntos"},
  {id:"memoria-en-giro",nombre:"Memoria en Giro",descripcion:"Encontrá los pares antes de que giren",icono:"assets/memoria-giro/logo.webp?v=logos1324",estado:"disponible",abrir:contenedor=>MemoriaEnGiro.abrir(contenedor),record:()=>MemoriaEnGiro.mejorPuntaje()+" puntos"},
  {id:"rosco-rioplatense",nombre:"El Rosco",descripcion:"Girá, leé la pista y descubrí la palabra",icono:"assets/rosco/logo.webp?v=logos1324",estado:ROSCO_HABILITADO?"disponible":"proximamente",abrir:contenedor=>RoscoRioplatense.abrir(contenedor),record:()=>RoscoRioplatense.mejorPuntaje()+" puntos"},
  {id:"silabario-rioplatense",nombre:"Silabario Rioplatense",descripcion:"Armá la respuesta con las sílabas del tablero que gira",icono:"assets/silabario/logo.webp?v=logos1324",estado:"disponible",abrir:contenedor=>SilabarioRioplatense.abrir(contenedor),record:()=>SilabarioRioplatense.mejorPuntaje()+" puntos"},
  {id:"cien-rioplatenses",nombre:"100 Rioplatenses Dicen",descripcion:"Girá por un tema y descubrí el panel",icono:"assets/cien/logo.webp?v=logos1324",estado:CIEN_HABILITADO?"disponible":"proximamente",abrir:contenedor=>CienRioplatenses.abrir(contenedor),record:()=>CienRioplatenses.mejorPuntaje()+" puntos"},
  {id:"ahorcado-rioplatense",nombre:"Ahorcado Rioplatense",descripcion:"La ruleta elige la categoría, adiviná la palabra",icono:"assets/ahorcado/logo.webp?v=logos1324",estado:AHORCADO_HABILITADO?"disponible":"proximamente",abrir:contenedor=>AhorcadoRioplatense.abrir(contenedor),record:()=>AhorcadoRioplatense.mejorPuntaje()+" puntos"},
  {id:"contra-reloj-rioplatense",grupo:"previa",soloGonzalo:true,/* oculto para todos menos Gonzalo hasta que esté listo (17/10/2026) */nombre:"Contra Reloj",descripcion:"Describí 5 palabras antes de que termine el tiempo · 4+ jugadores",icono:"logo-contra-reloj-rioplatense.svg",estado:"disponible",insignia:"🧪 Prueba",abrir:contenedor=>ContraRelojRioplatense.abrir(contenedor),record:()=>ContraRelojRioplatense.mejorPuntaje()+" puntos"},
  {id:"tele",grupo:"previa",soloUsuarios:[],/* oculto en la lista (31/10/2026, Gonzalo): a la tele se entra con el 📺 del inicio o Sala TV / Familia */nombre:"Juegos en la tele",descripcion:"La tele muestra el juego y respondés desde el celular",icono:"assets/social/tv-familia-icono.webp",estado:"disponible",insignia:"📺 Prueba",abrir:contenedor=>Tele.abrir(contenedor),record:()=>"Rosco · Ahorcado · Puzzle"},
  {id:"trato-sucio",grupo:"previa",soloUsuarios:[],/* prueba contra bots (30/10/2026), IDEA_TRATO_SUCIO.md */nombre:"El Trato Sucio",descripcion:"Pactos, sospechas y traiciones · prueba contra bots",icono:"assets/trato/icono.webp",estado:"disponible",insignia:"🧪 Prueba",abrir:contenedor=>TratoSucio.abrir(contenedor),record:()=>TratoSucio.partidasJugadas()+" partidas"},
  /* 21/12/2026 (Gonzalo): Impostor Trivia con tarjeta propia en Populares (antes solo como modalidad dentro de Impostor). Preguntas en español: oculto en inglés/ruso. */
  {id:"impostor-trivia",nombre:"Impostor Trivia",descripcion:"Encontrá al intruso · Solo o con amigos (de 2 a 12)",icono:"assets/impostor/logo-trivia.webp?v=1",estado:"disponible",abrir:contenedor=>Impostor.abrir(contenedor,"trivia"),record:()=>{let r=0;try{r=Number(localStorage.getItem("gya_impostor_trivia_best"))||0;}catch(e){}return r+" puntos";}},
  {id:"impostor",grupo:"previa",nombre:"Impostor",descripcion:"Todos tienen la misma palabra… menos uno",icono:"assets/impostor/logo.webp?v=logos1324",estado:"disponible",insignia:"👥 3+",abrir:contenedor=>Impostor.abrir(contenedor),record:()=>Impostor.partidasJugadas()+" rondas"},
  {id:"mimica",grupo:"previa",nombre:"Mímica rioplatense",descripcion:"Actuá sin hablar, tu equipo adivina",icono:"assets/mimica/icono.webp",estado:"disponible",insignia:"👥 4+",abrir:contenedor=>Mimica.abrir(contenedor),record:()=>Mimica.partidasJugadas()+" partidas"},
  {id:"canta-la-cancion",grupo:"previa",nombre:"Canta la Canción",descripcion:"Cantá una canción con la palabra antes de que se acabe el tiempo",icono:"assets/canta/icono.webp",estado:"disponible",abrir:contenedor=>CantaLaCancion.abrir(contenedor),record:()=>CantaLaCancion.partidasJugadas()+" partidas"},
  {id:"sopa-fugaz",nombre:"Sopa Fugaz",descripcion:"Sopa de letras gigante: tableros con forma y contra reloj",icono:"assets/sopa/logo.webp?v=logos1324",estado:"disponible",abrir:contenedor=>SopaFugaz.abrir(contenedor),record:()=>SopaFugaz.mejorPuntaje()+" puntos"},
  {id:"quien-soy",grupo:"previa",nombre:"¿Quién soy?",descripcion:"Celular en la frente: adiviná la palabra",icono:"assets/quien-soy/icono.webp",estado:"disponible",abrir:contenedor=>QuienSoy.abrir(contenedor),record:()=>QuienSoy.mejorPuntaje()+" aciertos"},
  {id:"bomba",grupo:"previa",nombre:"Bomba",descripcion:"Decí una palabra y pasala antes de que explote",icono:"assets/bomba/icono.webp",estado:"disponible",abrir:contenedor=>Bomba.abrir(contenedor),record:()=>Bomba.rondasJugadas()+" rondas"},
  {id:"que-numero-soy",grupo:"previa",nombre:"¿Qué número soy?",descripcion:"Preguntas por voz: da vuelta el celular y acertá en 30 segundos",icono:"assets/que-numero-soy/icono.webp",estado:"disponible",abrir:contenedor=>QueNumeroSoy.abrir(contenedor),record:()=>QueNumeroSoy.rondasJugadas()+" rondas"},
  {id:"rueda-de-letras",nombre:"Rueda de Letras",descripcion:"Completá el crucigrama uniendo letras",icono:"assets/rueda-letras/logo.webp?v=logos1324",estado:RUEDA_HABILITADA?"disponible":"proximamente",abrir:contenedor=>RuedaDeLetras.abrir(contenedor),record:()=>RuedaDeLetras.mejorPuntaje()+" puntos"},
  {id:"duelo-conocimiento",/* para todos desde el 21/12/2026 */nombre:"Duelo de Conocimiento",descripcion:"Banderas, matemática, famosos y fútbol · Contra BOT u online con micrófono",icono:"logo-duelo-conocimiento.webp",estado:"disponible",abrir:contenedor=>DueloConocimiento.abrir(contenedor),record:()=>"BOT · Online · Voz"},
];
function extensionVisible(ext){
  /* 10/12/2026: Silabario y 100 Rioplatenses ya tienen versión en inglés; Truco Uruguayo sigue oculto en inglés (solo español). */
  if((window.GYA_IDIOMA==="en"||window.GYA_RU||(window.GyaRuMenuActive&&window.GyaRuMenuActive()))&&ext.id==="truco-uruguayo")return false;if((window.GYA_RU||(window.GyaRuMenuActive&&window.GyaRuMenuActive()))&&ext.id==="impostor-trivia")return false;/* 22/12/2026: Impostor Trivia vuelve en inglés con banco propio (impostor-trivia-en.js) */ /* 11/12/2026: Truco solo en español (ni inglés ni ruso) */
  if(ext.soloUsuarios){let n="";try{n=(perfil&&perfil.nombre||"").trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}catch(e){}return ext.soloUsuarios.includes(n);}
  if(!ext.soloGonzalo)return true;
  /* 29/12/2026: el amigo que Gonzalo invita por link al Concurso de Triples puede entrar aunque el juego sea solo de Gonzalo. */
  if(ext.id==="concurso-triples"&&window.gyaTriInvitacion)return true;
  if(ext.id==="conga"&&window.gyaCongaInvitacion)return true;
  if(ext.id==="bolitas"&&window.gyaBolitasInvitacion)return true;/* 31/12/2026: el amigo invitado a la sala de Bolitas entra aunque sea de prueba *//* 30/12/2026: el amigo invitado a la sala de Conga entra aunque sea de prueba */
  /* Pool (21/12/2026): el amigo que entra con el link de invitación (?pool=) puede jugar aunque el pool todavía sea de prueba. */
  if(ext.id==="pool-uruguayo"&&window.gyaPoolInvitado)return true;
  return typeof esGonzalo==="function"&&esGonzalo();
}
window.EXTENSIONES=EXTENSIONES;
/* Fichas ⚡ de las extensiones. Los testers que ayudaron con el juego pueden
   jugar libremente a estas extensiones, sin consumir ni ver fichas. Cada juego
   tiene sus propias fichas: 3, se repone 1 cada 30 min. Se gasta 1 al empezar
   una partida/nivel en solitario (los duelos con amigos no gastan). En Palabra
   Secreta se cobra al primer intento de cada palabra. Sin fichas:
   esperar, recargar ese juego con monedas o probar otro juego. Las vidas del
   juego principal no se tocan. */
const Fichas=(()=>{
  const MAX=3,MS=30*60*1000,CLAVE="gya_fichas_ext",PRECIO=400;
  const ru=()=>!!window.GyaRuMenuActive?.();
  const tx=(es,en,ruso)=>ru()?ruso:gyaT(es,en);
  const JUEGOS=["palabra-secreta","sopa-fugaz","rueda-de-letras","frases-en-giro","memoria-en-giro","rosco-rioplatense","silabario-rioplatense","cien-rioplatenses","ahorcado-rioplatense","moon-tap","tutti-frutti","puzzle","duelo-conocimiento","palabras-cruzadas","gira-encaja","linea-tiempo","impostor-trivia","pool-uruguayo","futbol-tapitas","concurso-triples","conga","bolitas","reloj-mental","batalla-naval-bano"]; /* 21/12/2026: Pool Bar con rayitos (Gonzalo) */
  const TESTERS_LIBRES=new Set(["andres","flor","grace","mari","meg","romina","ruben","vale"]);
  const activo=()=>{
    try{
      // Pedido de Gonzalo: para Juan solo se admite el nombre literal "Juan e.".
      const nombrePerfil=String(perfil&&perfil.nombre||"");
      if(nombrePerfil==="Juan e.")return false;
      const nombre=nombrePerfil.toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\s+/g," ").trim();
      return !TESTERS_LIBRES.has(nombre);
    }catch(e){return true;}
  };
  // Gonzalo conserva el indicador de tres rayitos, pero no gasta fichas ni espera recargas.
  const creador=()=>{try{return typeof recursosInfinitosGonzalo==="function"&&recursosInfinitosGonzalo();}catch(e){return false;}};
  /* Con el Pase de extensiones (suscripción de Google Play, en index.html) no se gastan fichas. */
  const conPase=()=>{try{return typeof window.paseExtActivo==="function"&&window.paseExtActivo();}catch(e){return false;}};
  const cobra=id=>activo()&&JUEGOS.includes(id)&&!conPase();
  let datos={};try{datos=JSON.parse(localStorage.getItem(CLAVE))||{};}catch(e){datos={};}
  const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(datos));}catch(e){}};
  /* Fichas de un juego, reponiendo las que correspondan por el tiempo pasado. */
  function de(id){
    const d=datos[id]||(datos[id]={n:MAX,prox:0});const ahora=Date.now();let cambio=false;
    while(d.n<MAX&&d.prox&&ahora>=d.prox){d.n++;d.prox=d.n<MAX?d.prox+MS:0;cambio=true;}
    if(d.n>=MAX&&d.prox){d.prox=0;cambio=true;}
    if(cambio)guardar();return d;
  }
  const falta=id=>{const d=de(id);return d.n<MAX&&d.prox?Math.max(0,d.prox-Date.now()):0;};
  const reloj=ms=>{const t=Math.ceil(ms/1000),m=Math.floor(t/60),s=t%60;return m+":"+String(s).padStart(2,"0");};
  const nombre=id=>{const e=EXTENSIONES.find(x=>x.id===id);return e?e.nombre:id;};
  /* Tutti Frutti: 1 ficha por partida contra la máquina (3 rondas = 1 partida; con amigos no gasta).
     Puzzle: 1 ficha por cada puzzle nuevo que empezás solo (seguir uno guardado o armar con un amigo no gasta). */
  function usar(id,reintentar){
    if(!cobra(id)||creador())return true;
    const d=de(id);
    if(d.n>0){d.n--;if(!d.prox)d.prox=Date.now()+MS;guardar();pintarChip();
      const ch=document.getElementById("extFichas");if(ch){ch.classList.remove("gasto");void ch.offsetWidth;ch.classList.add("gasto");}
      return true;}
    if(window.GyaLigaRewards?.spend()===true){pintarChip();return true;}
    sinFichas(id,reintentar);return false;
  }
  function recargar(id){
    let monedas=0,infinitas=false;try{monedas=meta.monedas;infinitas=recursosInfinitosGonzalo();}catch(e){}
    if(!infinitas&&monedas<PRECIO){if(typeof mostrarToast==="function")mostrarToast("🪙",tx("Te faltan monedas: necesitás "+PRECIO+".","You need "+PRECIO+" coins.","Нужно "+PRECIO+" монет мини-игр."),tx("Recargar","Refill","Пополнить"));return false;}
    try{gastarMonedas(PRECIO);}catch(e){}
    datos[id]={n:MAX,prox:0};guardar();pintarChip();return true;
  }
  /* Cartel "te quedaste sin fichas" con cuenta regresiva. */
  let timerCartel=0;
  /* 26/12/2026 (Gonzalo: «compartí el juego y obtené una energía gratis, a los de iPhone»): en iPhone/iPad no hay anuncios con premio
     (solo existen en la app de Android). Sin energía, además de todo lo de siempre, aparece «📤 Compartí el juego y ganá +1 ⚡»:
     la energía se da solo si el compartir se completa (navigator.share termina bien; si lo cancelan, no). Una vez por día en cada juego. */
  function esIPhone(){const u=navigator.userAgent||"";return /iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);}
  function compartirOk(id){if(!esIPhone()||typeof navigator.share!=="function"||window.GYAAds?.rewardReady?.())return false;
    try{return localStorage.getItem("gya_compartir_energia_"+id)!==String(Math.floor(Date.now()/86400000));}catch(_){return false;}}
  /* 26/12/2026 (Gonzalo: «a los iPhone un popup tipo anuncio, con el mismo mecanismo que el anuncio de Android»): en iPhone/iPad
     (sin anuncios reales) «🎬 Mirá un anuncio · +1 ⚡» abre un anuncio propio de 15 s de nuestros juegos, alternando 3 estilos
     (A video, B ficha de app, C varios juegos). No se puede cerrar; el tiempo solo corre con la pantalla a la vista. Al terminar:
     «¡Ganaste +1 energía!» → Seguir jugando. Si lo cierran (✕ aparece recién al final) o salen, no da nada. */
  const CASA_SEG=15;
  const CASA_J=[["rosco-rioplatense","assets/rosco/logo.webp",["¿Te animás al Rosco?","Up for the Rosco?","Рискнёшь сыграть в Rosco?"],["De la A a la Z, contra el reloj.","From A to Z, against the clock.","От А до Я, на время."]],
    ["tutti-frutti","assets/tutti/logo.webp",["Tutti Frutti online","Tutti Frutti online","Tutti Frutti онлайн"],["Jugá con amigos, cada uno con su celular.","Play with friends, each on their own phone.","Играй с друзьями, каждый со своего телефона."]],
    ["palabra-secreta","assets/palabra-secreta/logo.webp",["Adiviná la Palabra Secreta","Guess the Secret Word","Угадай тайное слово"],["Pocas pistas, muchos intentos… ¿o al revés?","Few clues, many tries… or the other way round?","Мало подсказок, много попыток… или наоборот?"]],
    ["sopa-fugaz","assets/sopa/logo.webp",["Sopa Fugaz","Sopa Fugaz","Sopa Fugaz"],["Encontrá las palabras antes de que se escapen.","Find the words before they get away.","Найди слова, пока они не исчезли."]],
    ["silabario-rioplatense","assets/silabario/logo.webp",["Armá palabras con sílabas","Build words with syllables","Собирай слова из слогов"],["Rápido y adictivo.","Fast and addictive.","Быстро и затягивает."]],
    ["impostor","assets/impostor/logo.webp",["¿Quién es el Impostor?","Who is the Impostor?","Кто самозванец?"],["El juego para la previa con amigos.","The party game for friends.","Игра для вечеринки с друзьями."]],
    ["ahorcado-rioplatense","assets/ahorcado/logo.webp",["El Ahorcado de siempre","The classic Hangman","Классическая Виселица"],["Girá la ruleta y salvalo letra por letra.","Spin the wheel and save him letter by letter.","Крути рулетку и спасай его по букве."]]];
  const casaT=a=>ru()?a[2]:gyaT(a[0],a[1]);
  function casaOk(){return esIPhone()&&!window.GYAAds?.rewardReady?.();}
  function casaCss(){if(document.getElementById("caCss"))return;const st=document.createElement("style");st.id="caCss";st.textContent=`
#caAd{position:fixed;inset:0;z-index:100000;color:#fff;font-family:system-ui,-apple-system,sans-serif;overflow:hidden;user-select:none}
#caAd *{box-sizing:border-box}#caAd .ca-top{position:absolute;top:calc(env(safe-area-inset-top,0px) + 14px);left:14px;right:14px;display:flex;justify-content:space-between;align-items:center;z-index:5}
#caAd .ca-tag{background:#ffcc00;color:#111;font-weight:800;font-size:12px;padding:3px 8px;border-radius:4px}
#caAd .ca-cnt{background:#0009;border:1px solid #fff5;border-radius:16px;padding:5px 11px;font-size:13px}
#caAd .ca-bar{position:absolute;left:0;right:0;bottom:0;height:4px;background:#fff3}#caAd .ca-bar i{display:block;height:100%;width:0;background:#ffcc00;transition:width 1s linear}
#caAd .ca-cta{border-radius:14px;padding:16px;text-align:center;font-weight:900;font-size:18px;border:0;color:#fff;width:100%}
#caAd.ca-a{background:radial-gradient(circle at 50% 35%,#4b2a8f,#120a2e 70%)}
#caAd.ca-a .ca-in{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:70px 24px 90px;text-align:center}
#caAd.ca-a img{width:min(72vw,300px);max-height:38vh;object-fit:contain}#caAd.ca-a h2{font-size:28px;font-weight:900;margin:0}#caAd.ca-a p{font-size:17px;opacity:.85;margin:0}
#caAd.ca-a .ca-cta{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 34px);left:24px;right:24px;width:auto;background:#16a34a}
#caAd.ca-b{background:linear-gradient(#0f172a,#1e293b)}#caAd.ca-b .ca-shot{position:absolute;top:calc(env(safe-area-inset-top,0px) + 64px);left:20px;right:20px;bottom:250px;border-radius:18px;background:#123d2a center/80% no-repeat;box-shadow:0 10px 30px #0008}
#caAd.ca-b .ca-card{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 24px);left:16px;right:16px;background:#fff;color:#111;border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:12px}
#caAd.ca-b .ca-row{display:flex;gap:12px;align-items:center;text-align:left}#caAd.ca-b .ca-row img{width:62px;height:62px;border-radius:14px;background:#1b1430;object-fit:contain}
#caAd.ca-b .ca-row b{font-size:18px;display:block}#caAd.ca-b .ca-row small{color:#555;display:block}#caAd.ca-b .ca-st{color:#f59e0b;font-size:15px}
#caAd.ca-b .ca-cta{background:#2563eb;padding:14px;font-size:17px}#caAd.ca-b .ca-rec{font-size:13px;color:#555;text-align:center}
#caAd.ca-c{background:#120a2e}#caAd.ca-c h2{position:absolute;top:calc(env(safe-area-inset-top,0px) + 74px);width:100%;text-align:center;font-size:26px;font-weight:900;padding:0 20px;margin:0}
#caAd.ca-c .ca-grid{position:absolute;top:calc(env(safe-area-inset-top,0px) + 150px);left:18px;right:18px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
#caAd.ca-c .ca-g{background:#ffffff12;border:1px solid #fff2;border-radius:16px;padding:12px;text-align:center;font-size:14px;font-weight:700}#caAd.ca-c .ca-g img{width:100%;height:min(14vh,110px);object-fit:contain;margin-bottom:6px}
#caAd.ca-c .ca-cta{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 34px);left:24px;right:24px;width:auto;background:#e81a85}
#caAd.ca-d{background:radial-gradient(circle at 50% 40%,#3a1f73,#0d0720 70%);display:flex;align-items:center;justify-content:center;padding:24px}
#caAd .ca-box{background:#1b1430;border:2px solid #ffcc00;border-radius:24px;padding:28px 20px;text-align:center;width:100%;max-width:360px}
#caAd .ca-box .ca-rayo{font-size:72px}#caAd .ca-box h2{font-size:26px;font-weight:900;color:#ffcc00;margin:8px 0}#caAd .ca-box p{opacity:.85;font-size:16px;margin:0}
#caAd .ca-box .ca-cta{margin-top:22px;background:#ffcc00;color:#111}
#caAd .ca-msg{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 100px);text-align:center;font-size:14px;opacity:0;transition:opacity .3s}`;document.head.appendChild(st);}
  function casaAnuncio(alGanar,alCancelar){
    casaCss();document.getElementById("caAd")?.remove();
    let k=0;try{k=Number(localStorage.getItem("gya_casa_ad_n")||0);localStorage.setItem("gya_casa_ad_n",String(k+1));}catch(_){}
    const estilo="abc"[k%3],j=CASA_J[k%CASA_J.length],j2=CASA_J[(k+3)%CASA_J.length];
    const d=document.createElement("div");d.id="caAd";d.className="ca-"+estilo;
    const tag='<span class="ca-tag">'+tx("Anuncio","Ad","Реклама")+'</span>',cnt='<span style="display:flex;gap:8px;align-items:center"><button type="button" id="caMute" style="background:#0009;border:1px solid #fff5;border-radius:50%;width:32px;height:32px;color:#fff;font-size:15px;padding:0">🔊</button><span class="ca-cnt" id="caCnt"></span></span>';
    const cta=t=>'<button type="button" class="ca-cta" id="caCta">'+t+'</button>';
    if(estilo==="a")d.innerHTML='<div class="ca-top">'+tag+cnt+'</div><div class="ca-in"><img src="'+j[1]+'" alt=""><h2>'+casaT(j[2])+'</h2><p>'+casaT(j[3])+' '+tx("Jugalo gratis en Girá y Adiviná.","Play it free on Girá y Adiviná.","Играй бесплатно в Girá y Adiviná.")+'</p></div>'+cta("▶ "+tx("JUGAR AHORA","PLAY NOW","ИГРАТЬ"));
    else if(estilo==="b")d.innerHTML='<div class="ca-top">'+tag+cnt+'</div><div class="ca-shot" style="background-image:url('+j[1]+')"></div><div class="ca-card"><div class="ca-row"><img src="'+j[1]+'" alt=""><div><b>'+casaT(j[2])+'</b><small>Girá y Adiviná</small><div class="ca-st">★★★★★</div></div></div>'+cta(tx("Jugar gratis","Play for free","Играть бесплатно"))+'<div class="ca-rec">'+tx("Mirá hasta el final y ganás +1 ⚡","Watch to the end and get +1 ⚡","Досмотри до конца и получи +1 ⚡")+'</div></div>';
    else{const g=[0,1,2,3].map(i=>CASA_J[(k+i)%CASA_J.length]);d.innerHTML='<div class="ca-top">'+tag+cnt+'</div><h2>'+tx("Más de 30 juegos te esperan","Over 30 games are waiting for you","Тебя ждут более 30 игр")+'</h2><div class="ca-grid">'+g.map(x=>'<div class="ca-g"><img src="'+x[1]+'" alt="">'+casaT(x[2])+'</div>').join("")+'</div>'+cta("🎮 "+tx("Descubrilos","Discover them","Открой их"));}
    d.insertAdjacentHTML("beforeend",'<div class="ca-msg" id="caMsg"></div><div class="ca-bar"><i id="caBar"></i></div>');
    document.body.appendChild(d);
    /* 26/12/2026 (Gonzalo: «una canción de Gemini para los anuncios»): «The Last Card Drawn» (Gemini) recortada a 15 s: assets/anuncios/musica-anuncio.mp3. Arranca con el toque del botón (iPhone lo permite); 🔊/🔇 la silencia. */
    let mus=null;const sonOk=(()=>{try{return window.sonidoPermitido?window.sonidoPermitido()!==false:true;}catch(_){return true;}})();
    try{mus=new Audio("assets/anuncios/musica-anuncio.mp3");mus.volume=.8;if(!sonOk)mus.muted=true;mus.play().catch(()=>{});}catch(_){mus=null;}
    const mb=d.querySelector("#caMute");const pMute=()=>{mb.textContent=mus&&!mus.muted?"🔊":"🔇";};pMute();
    mb.onclick=e=>{e.stopPropagation();if(mus){mus.muted=!mus.muted;pMute();}};
    const parar=()=>{try{if(mus){mus.pause();mus.src="";}}catch(_){}mus=null;};
    let quedan=CASA_SEG,tm=0;const cntEl=d.querySelector("#caCnt"),bar=d.querySelector("#caBar");
    const pintar=()=>{cntEl.textContent=tx("Recompensa en ","Reward in ","Награда через ")+quedan+" s";bar.style.width=((CASA_SEG-quedan)/CASA_SEG*100)+"%";};
    const msg=t=>{const m=d.querySelector("#caMsg");m.textContent=t;m.style.opacity=1;clearTimeout(msg.t);msg.t=setTimeout(()=>m.style.opacity=0,1800);};
    d.querySelector("#caCta").onclick=()=>msg(tx("Terminá de mirar para ganar la energía ⚡","Finish watching to get the energy ⚡","Досмотри, чтобы получить энергию ⚡"));
    const fin=()=>{clearInterval(tm);setTimeout(parar,600);d.className="ca-d";
      d.innerHTML='<div class="ca-box"><div class="ca-rayo">⚡</div><h2>'+tx("¡Ganaste +1 energía!","You got +1 energy!","Ты получил +1 энергию!")+'</h2><p>'+tx("Gracias por mirar. Ya podés seguir jugando.","Thanks for watching. You can keep playing.","Спасибо за просмотр. Можно играть дальше.")+'</p><button type="button" class="ca-cta" id="caSeguir">'+tx("Seguir jugando ▶","Keep playing ▶","Играть дальше ▶")+'</button></div>';
      d.querySelector("#caSeguir").onclick=()=>{d.remove();alGanar&&alGanar();};};
    pintar();tm=setInterval(()=>{if(!d.isConnected){clearInterval(tm);parar();alCancelar&&alCancelar();return;}if(document.visibilityState!=="visible"){try{mus&&mus.pause();}catch(_){}return;}try{if(mus&&mus.paused)mus.play().catch(()=>{});}catch(_){}quedan--;pintar();if(quedan<=0)fin();},1000);
  }
  window.GyaCasaAnuncio=casaAnuncio;
  /* 26/12/2026 (Gonzalo: «que este sea el único popup que ven después de quedarse sin energía»): mientras está el cartel sin energía
     o el anuncio propio, cualquier otro cartel que se abra solo (sin que la persona toque) se cierra al instante; y durante 60 s
     después, se frenan los carteles automáticos conocidos (instalar en iPhone, Google Play, promo de tienda/eventos, tele, tutorial). */
  let gpToque=0,gpHasta=0;
  document.addEventListener("pointerdown",()=>{gpToque=Date.now();},true);
  const GP_AUTO=/^(capaInstalarIOS|capaPlayWeb|capaPromoTienda|capaPromoEventos|capaTutorial|popTeleNov)$/;
  const gpAbierto=()=>!!document.querySelector(".fx-capa,#caAd");
  const gpFrenar=e=>{if(!e||e.nodeType!==1||e.closest(".fx-capa,#caAd"))return;const id=e.id||"";
    if(gpAbierto()){if(Date.now()-gpToque<1500||!/^(capa|pop)/i.test(id))return;}
    else if(Date.now()>gpHasta||!GP_AUTO.test(id))return;
    if(id==="popTeleNov")e.remove();else e.classList.remove("ver");};
  try{new MutationObserver(ms=>{const ab=gpAbierto();if(ab)gpHasta=Date.now()+60000;if(!ab&&Date.now()>gpHasta)return;
    for(const m of ms){if(m.type==="attributes"){if(m.target.classList?.contains("ver"))gpFrenar(m.target);}else m.addedNodes.forEach(n=>{if(n.nodeType===1&&/^(capa|pop)/i.test(n.id||""))gpFrenar(n);});}})
    .observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});}catch(_){}
  function compartirUsado(id){if(!esIPhone()||typeof navigator.share!=="function")return false;try{return localStorage.getItem("gya_compartir_energia_"+id)===String(Math.floor(Date.now()/86400000));}catch(_){return false;}}
  function sinFichas(id,reintentar){
    document.querySelectorAll(".fx-capa").forEach(x=>x.remove());clearInterval(timerCartel);
    const otro=JUEGOS.filter(x=>x!==id&&EXTENSIONES.some(e=>e.id===x&&e.estado==="disponible")).map(x=>[x,de(x).n]).sort((a,b)=>b[1]-a[1])[0];
    const c=document.createElement("div");c.className="fx-capa";
    c.innerHTML=ru()?'<div class="fx-caja"><div class="fx-rayo">⚡</div><h3>Энергия закончилась!</h3><p>В этой мини-игре использованы все 3 единицы энергии.</p><div class="fx-reloj">Следующая энергия через <b id="fxReloj"></b></div><button type="button" class="fx-principal" id="fxRecargar">⚡ Пополнить 3 энергии · 🪙 '+PRECIO+'</button>'+(compartirOk(id)?'<button type="button" class="fx-principal" id="fxCompartir">📤 Поделись игрой и получи +1 ⚡</button>':"")+'<button type="button" class="fx-otro" id="fxAnuncio">🎬 Смотреть рекламу · +1 ⚡</button><button type="button" class="fx-otro" id="fxTiendaRu">🪙 Магазин монет мини-игр</button>'+(otro&&otro[1]>0?'<button type="button" class="fx-otro" id="fxOtro">🎮 Другая мини-игра · '+ "⚡".repeat(otro[1])+'</button>':"")+'<button type="button" class="fx-volver" id="fxVolver">Подождать</button></div>':'<div class="fx-caja"><div class="fx-rayo">⚡</div><h3>'+gyaT('¡Te quedaste sin energía ⚡!','You\'re out of energy ⚡!')+'</h3>'+
      '<p>'+gyaT('En <b>'+nombre(id)+'</b> usaste toda tu energía ⚡.','In <b>'+nombre(id)+'</b> you used all your energy ⚡.')+'</p><div class="fx-reloj">'+gyaT('La próxima vuelve en','The next one is back in')+' <b id="fxReloj"></b></div>'+
      /* 25/12/2026 (Gonzalo: «pierden la última energía: ¿querés seguir jugando? una energía más viendo un anuncio»): también en español e inglés, primero y grande, si hay anuncio listo (app de Google Play). */
      ((window.GYAAds?.rewardReady?.())||casaOk()?'<button type="button" class="fx-principal" id="fxAnuncio">🎬 '+gyaT('¿Seguís jugando? Mirá un anuncio','Keep playing? Watch an ad')+' · +1 ⚡</button>':"")+
      (compartirOk(id)?'<button type="button" class="fx-principal" id="fxCompartir">📤 '+gyaT('Compartí el juego y ganá','Share the game and get')+' +1 ⚡</button>':"")+
      '<button type="button" class="'+((window.GYAAds?.rewardReady?.())||compartirOk(id)||casaOk()?'fx-otro':'fx-principal')+'" id="fxRecargar">⚡ '+gyaT('Recargar energía','Refill energy')+' · 🪙 '+PRECIO+'</button>'+
      (typeof window.paseExtDisponible==="function"&&window.paseExtDisponible()?'<button type="button" class="fx-otro" id="fxPase">🔓 <b>'+gyaT('Pase VIP','VIP pass')+'</b>: '+gyaT('energía ⚡ infinita en todos los mini-juegos y sin publicidad','unlimited energy ⚡ in all mini-games and no ads')+'</button>':"")+
      (otro&&otro[1]>0?'<button type="button" class="fx-otro" id="fxOtro">🎮 '+gyaT('Probá','Try')+' <b>'+nombre(otro[0])+'</b> · '+gyaT('tiene','has')+' '+"⚡".repeat(otro[1])+'</button>':"")+
      '<button type="button" class="fx-volver" id="fxVolver">'+gyaT('Esperar','Wait')+'</button></div>';

    (document.getElementById("extShell")||document.body).appendChild(c);
    /* 26/12/2026 (Gonzalo: «que elijan entre los dos y elijan qué hacer»): en iPhone, si están el anuncio propio y compartir,
       van juntos en un recuadro «Elegí cómo ganar +1 ⚡» con dos opciones lado a lado. Compartir sigue siendo una vez por día. */
    {const a1=c.querySelector("#fxAnuncio");let s1=c.querySelector("#fxCompartir");
      /* 26/12/2026 (Gonzalo: «una vez y se bloquee, queda gris; después solo por anuncio»): ya compartido hoy, la opción queda gris y sin tocar. */
      if(!s1&&a1&&casaOk()&&compartirUsado(id)){s1=document.createElement("button");s1.type="button";s1.disabled=true;s1.dataset.usado="1";a1.after(s1);}
      if(a1&&s1&&casaOk()){const box=document.createElement("div");box.className="fx-elegir";
        box.style.cssText="border:2px solid #F5B301;border-radius:18px;padding:12px;margin:6px 0 4px;background:#F5B30114";
        box.innerHTML='<div style="font-weight:900;font-size:17px;color:#F5B301;text-align:center;margin-bottom:10px">'+tx("Elegí cómo ganar +1 ⚡","Choose how to get +1 ⚡","Выбери, как получить +1 ⚡")+'</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"></div>';
        const g=box.lastChild;a1.parentNode.insertBefore(box,a1);
        const op=(b,ico,t,sub)=>{b.className="fx-principal";b.style.cssText="margin:0;padding:12px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;line-height:1.15;min-height:96px;justify-content:center";
          b.innerHTML='<span style="font-size:30px">'+ico+'</span><b style="font-size:15px">'+t+'</b><small style="font-size:12px;opacity:.8">'+sub+'</small>';g.appendChild(b);};
        op(a1,"🎬",tx("Mirar un anuncio","Watch an ad","Смотреть рекламу"),tx("15 segundos","15 seconds","15 секунд"));
        if(s1.dataset.usado){op(s1,"📤",tx("Compartir el juego","Share the game","Поделиться игрой"),tx("✓ Ya compartiste hoy","✓ Already shared today","✓ Уже поделился сегодня"));s1.className="fx-otro";s1.style.filter="grayscale(1)";s1.style.opacity=".45";s1.style.boxShadow="none";s1.style.cursor="default";}
        else op(s1,"📤",tx("Compartir el juego","Share the game","Поделиться игрой"),tx("+1 ⚡ gratis","+1 ⚡ free","+1 ⚡ бесплатно"));}}
    let viendo=false;
    const cerrarC=()=>{clearInterval(timerCartel);c.remove();};
    const continuar=()=>{cerrarC();if(typeof reintentar==="function")reintentar();};
    const tic=()=>{const ms=falta(id),el=c.querySelector("#fxReloj");if(el)el.textContent=reloj(ms);if(!viendo&&(de(id).n>0||window.GyaLigaRewards?.available()>0))continuar();};
    timerCartel=setInterval(tic,1000);tic();
    const sh=c.querySelector("#fxCompartir");
    if(sh)sh.onclick=async()=>{
      if(viendo||!c.isConnected)return;viendo=true;sh.disabled=true;
      try{await navigator.share({title:"Girá y Adiviná",text:tx("¡Jugá conmigo a Girá y Adiviná! Juegos de palabras, trivia, pool, fútbol de tapitas y más, gratis:","Play Girá y Adiviná with me! Word games, trivia, pool, bottle-cap football and more, for free:","Играй со мной в Girá y Adiviná! Словесные игры, викторины, бильярд, футбол крышками и многое другое — бесплатно:"),url:"https://girayadivina.com/"});
        if(!c.isConnected||!compartirOk(id))return;
        try{localStorage.setItem("gya_compartir_energia_"+id,String(Math.floor(Date.now()/86400000)));}catch(_){}
        const d=de(id);d.n=Math.min(MAX,d.n+1);if(d.n>=MAX)d.prox=0;else if(!d.prox)d.prox=Date.now()+MS;guardar();pintarChip();
        mostrarToast("⚡",tx("¡Gracias por compartir! +1 ⚡","Thanks for sharing! +1 ⚡","Спасибо, что поделился! +1 ⚡"));continuar();
      }catch(_){if(c.isConnected)mostrarToast("📤",tx("Para ganar la energía tenés que compartirlo.","Share it to get the energy.","Чтобы получить энергию, нужно поделиться."));}
      finally{viendo=false;if(c.isConnected)sh.disabled=false;}
    };
    const ad=c.querySelector("#fxAnuncio");
    if(ad)ad.onclick=async()=>{
      if(viendo||!c.isConnected)return;
      if(casaOk()){viendo=true;c.querySelectorAll("button").forEach(b=>b.disabled=true);
        casaAnuncio(()=>{viendo=false;if(!c.isConnected)return;c.querySelectorAll("button").forEach(b=>b.disabled=false);
          const d=de(id);d.n=Math.min(MAX,d.n+1);if(d.n>=MAX)d.prox=0;else if(!d.prox)d.prox=Date.now()+MS;guardar();pintarChip();continuar();},
          ()=>{viendo=false;if(c.isConnected)c.querySelectorAll("button").forEach(b=>b.disabled=false);});return;}
      if(!(window.GYAAds?.rewardReady?.()??window.GYAAds?.ready?.())){mostrarToast("📺",tx("No hay un anuncio disponible ahora. Probá en un rato.","No ad available right now. Try again later.","Сейчас реклама недоступна. Попробуй позже."));return;}
      const owner=JSON.stringify(perfil||null),before=meta;viendo=true;ad.disabled=true;c.querySelectorAll("button").forEach(b=>b.disabled=true);
      try{const earned=await window.GYAAds.reward();
        if(earned&&before===meta&&owner===JSON.stringify(perfil||null)){
          const d=de(id);d.n=Math.min(MAX,d.n+1);if(d.n>=MAX)d.prox=0;else if(!d.prox)d.prox=Date.now()+MS;guardar();pintarChip();if(c.isConnected)continuar();
        }else if(c.isConnected)mostrarToast("📺",tx("El anuncio no terminó o no está disponible.","The ad didn't finish or isn't available.","Реклама не завершена или недоступна."));
      }catch(_){if(c.isConnected)mostrarToast("📺",tx("No hay un anuncio disponible ahora.","No ad available right now.","Сейчас реклама недоступна."));}
      finally{viendo=false;if(c.isConnected)c.querySelectorAll("button").forEach(b=>b.disabled=false);}
    };
    const tienda=c.querySelector("#fxTiendaRu");if(tienda)tienda.onclick=()=>{cerrarC();document.getElementById("bTienda")?.click();};
    c.querySelector("#fxRecargar").onclick=()=>{if(recargar(id)){cerrarC();if(typeof reintentar==="function")reintentar();}};
    const ps=c.querySelector("#fxPase");if(ps)ps.onclick=()=>{cerrarC();window.abrirPaseExt();};
    const o=c.querySelector("#fxOtro");if(o)o.onclick=()=>{cerrarC();Extensiones.abrirJuego(otro[0]);};
    c.querySelector("#fxVolver").onclick=cerrarC;
    c.onclick=e=>{if(e.target===c&&!viendo)cerrarC();};
  }
  /* Chip "⚡ 2/3" arriba, al lado del nombre del juego. */
  let vistaActual="",timerChip=0;
  function pintarChip(){
    const ch=document.getElementById("extFichas");if(!ch)return;
    if(!cobra(vistaActual)){ch.hidden=true;return;}
    if(creador()){ch.hidden=false;ch.innerHTML='<span>⚡⚡⚡</span>';return;}
    const d=de(vistaActual),ms=falta(vistaActual);ch.hidden=false;
    ch.innerHTML='<span>'+"⚡".repeat(d.n)+'<i>'+"⚡".repeat(MAX-d.n)+'</i></span>'+(ms?'<small>+1 '+tx('en','in','через')+' '+reloj(ms)+'</small>':"")+(window.GyaLigaRewards?.available()>0?'<small title="Vidas compartidas de Liga">+ '+window.GyaLigaRewards.available()+' ⚡ Liga</small>':"");
  }
  function enJuego(id){vistaActual=id||"";clearInterval(timerChip);pintarChip();if(cobra(vistaActual)&&!creador())timerChip=setInterval(pintarChip,1000);}
  /* Texto para la tarjeta del juego en la lista de Extensiones. */
  function etiqueta(id){if(!cobra(id))return"";if(creador())return"⚡⚡⚡";const d=de(id),ms=falta(id);return (d.n>0?"⚡".repeat(d.n)+(d.n<MAX?' · +1 '+tx('en','in','через')+' '+reloj(ms):""):tx("⚡ 0 · vuelve en ","⚡ 0 · back in ","⚡ 0 · через ")+reloj(ms))+(window.GyaLigaRewards?.available()>0?" · +"+window.GyaLigaRewards.available()+" ⚡ Liga":"");}
  /* 12/12/2026 (Gonzalo): premio ⚡ de la Ruleta en inglés/ruso: +n fichas en cada juego (sin pasar de 3). */
  function regalar(n=1){JUEGOS.forEach(id=>{const d=de(id);d.n=Math.min(MAX,d.n+n);if(d.n>=MAX)d.prox=0;});guardar();try{pintarChip();}catch(e){}}
  /* 30/12/2026: devolver 1 ficha de un juego (Conga: partida que se cortó y no se siguió). */
  function devolver(id){if(!cobra(id))return false;const d=de(id);if(d.n>=MAX)return false;d.n++;if(d.n>=MAX)d.prox=0;guardar();try{pintarChip();}catch(e){}return true;}
  return{usar,enJuego,etiqueta,cobra,de,regalar,devolver,libre:()=>!activo()};
})();
window.Fichas=Fichas;
const Extensiones=(()=>{
  let shell=null,contenido=null,vista="",solicitudCarga=0;
  const MODULOS_CARGA={"reloj-mental":["RelojMental","reloj-mental.js"],"tutti-frutti":["TuttiFrutti","duelo-extensiones.js","pantalla-fija.js","tutti-frutti-datos.js","tutti-frutti-datos-ru.js","tutti-frutti.js"],"puzzle":["Puzzle","puzzle.js"],"pool-uruguayo":["Pool","pool.js"],"futbol-tapitas":["FutbolTapitas","futbol-tapitas.js"],"palabra-secreta":["PalabraSecreta","duelo-extensiones.js","palabra-secreta-sala.js","palabra-secreta-datos.js","palabra-secreta.js"],"palabras-cruzadas":["PalabrasCruzadas","palabras-cruzadas-datos.js","palabras-cruzadas.js"],"linea-tiempo":["LineaTiempo","linea-tiempo-datos.js","linea-tiempo.js"],"gira-encaja":["GiraEncaja","gira-encaja-preguntas.js","gira-encaja.js"],"frases-en-giro":["FrasesEnGiro","frases-en-giro-datos.js","frases-en-giro.js"],"memoria-en-giro":["MemoriaEnGiro","memoria-en-giro.js"],"rosco-rioplatense":["RoscoRioplatense","rosco-rioplatense-datos.js","rosco-english-datos.js","rosco-russian-datos.js","rosco-rioplatense.js"],"silabario-rioplatense":["SilabarioRioplatense","silabario-rioplatense-datos.js","silabario-rioplatense.js"],"cien-rioplatenses":["CienRioplatenses","cien-rioplatenses-datos.js","cien-rioplatenses.js"],"ahorcado-rioplatense":["AhorcadoRioplatense","ahorcado-rioplatense-datos.js","ahorcado-rioplatense.js"],"contra-reloj-rioplatense":["ContraRelojRioplatense","contra-reloj-rioplatense-datos.js","contra-reloj-rioplatense-voz.js","contra-reloj-rioplatense-online.js","contra-reloj-rioplatense.js"],"tele":["Tele","tele.js"],"trato-sucio":["TratoSucio","trato-sucio.js"],"impostor":["Impostor","impostor-datos.js","impostor.js"],"impostor-trivia":["Impostor","impostor-datos.js","impostor.js"],"mimica":["Mimica","mimica-datos.js","mimica.js"],"canta-la-cancion":["CantaLaCancion","duelo-extensiones.js","pantalla-fija.js","canta-la-cancion-datos.js","canta-la-cancion.js"],"sopa-fugaz":["SopaFugaz","sopa-fugaz-datos.js","sopa-fugaz.js"],"quien-soy":["QuienSoy","duelo-extensiones.js","pantalla-fija.js","quien-soy-datos.js","quien-soy.js"],"bomba":["Bomba","bomba.js"],"que-numero-soy":["QueNumeroSoy","que-numero-soy.js"],"rueda-de-letras":["RuedaDeLetras","rueda-de-letras-datos.js","rueda-de-letras-diccionario.js","rueda-de-letras.js"],"moon-tap":["MoonTap","moon-tap.js"]};
  function textoCarga(es,en,ru){return (window.GYA_RU||window.GYA_IDIOMA==="ru")&&ru?ru:window.GYA_IDIOMA==="en"?en:es;}
  function estadoCarga(ext,fallo){
    contenido.replaceChildren();const panel=document.createElement("div");panel.className="ext-hero";panel.setAttribute("role","status");
    const titulo=document.createElement("h2");titulo.textContent=ext.id==="impostor"?(window.ImpostorIdioma?.t(ext.nombre)??ext.nombre):ext.nombre;
    const msg=document.createElement("p");msg.textContent=fallo?textoCarga("No pudimos cargar este juego. Podés reintentar sin salir de la app.","This game could not load. You can retry without leaving the app.","Не удалось загрузить игру. Попробуй ещё раз, не выходя из приложения."):"";
    if(!fallo&&ext.icono){const img=document.createElement("img");img.src=ext.icono;img.alt="";img.style.cssText="width:96px;height:96px;object-fit:contain;display:block;margin:10px auto";panel.append(img);}
    panel.append(titulo,msg);
    if(fallo){const b=document.createElement("button");b.type="button";b.className="btn-grande";b.textContent=textoCarga("Reintentar","Retry","Повторить");b.onclick=()=>abrirJuego(ext.id);panel.append(b);}
    const volver=document.createElement("button");volver.type="button";volver.className="btn-grande sec";volver.textContent=textoCarga("Volver a juegos","Back to games","Назад к играм");if(!fallo){volver.style.visibility="hidden";setTimeout(()=>{volver.style.visibility=""},5000);}volver.onclick=()=>abrirLobby();panel.append(volver);contenido.append(panel);
  }
  let modoTVElegido=false,versionModo=0;
  let avisoTV=null,focoAntesAvisoTV=null;
  /* El selector Celular/TV de Extensiones está disponible para todos.
     El modo TV sigue siendo opcional y el menú mantiene su orientación. */
  const modoTVDisponible=()=>typeof puedeModoTVExtensiones==="function"&&puedeModoTVExtensiones();
  function pintarTV(){
    const boton=shell?.querySelector("#extTV");if(!boton)return;
    shell.classList.toggle("ext-tv-activo",Boolean(window.GyaTV?.activo("ext")));
    boton.hidden=!modoTVDisponible()||vista==="lobby";
    boton.setAttribute("aria-pressed",String(Boolean(window.GyaTV?.activo("ext"))));
  }
  function salirTV(){window.GyaTV?.soltar("ext");pintarTV();}
  function pintarSelectorModo(){
    const selector=contenido?.querySelector(".ext-selector-modo");if(!selector)return;
    selector.querySelectorAll("button[data-modo]").forEach(b=>
      b.setAttribute("aria-pressed",String((b.dataset.modo==="tv")===modoTVElegido)));
  }
  async function seleccionarModo(modo){
    if(!modoTVDisponible())return;
    const version=++versionModo;
    if(modo==="celular"){
      modoTVElegido=false;salirTV();pintarSelectorModo();return;
    }
    if(modo!=="tv")return;
    modoTVElegido=true;pintarSelectorModo();
    /* Al elegir TV en Más juegos todavía no giramos: el menú sigue
       vertical. El giro se solicita al abrir un juego si se eligió TV. */
    if(vista==="lobby"){salirTV();pintarSelectorModo();return;}
    if(!window.GyaTV?.activo("ext"))await window.GyaTV?.alternar("ext");
    if(version!==versionModo)return;
    if(!window.GyaTV?.activo("ext"))modoTVElegido=false;
    pintarSelectorModo();pintarTV();
  }
  function cerrarAvisoTV(){
    if(!avisoTV)return;
    avisoTV.remove();avisoTV=null;
    if(focoAntesAvisoTV?.isConnected&&!shell?.hidden)focoAntesAvisoTV.focus({preventScroll:true});
    focoAntesAvisoTV=null;
  }
  function mostrarAvisoTV(){
    if(avisoTV||!shell||shell.hidden)return;
    focoAntesAvisoTV=document.activeElement;
    const capa=document.createElement("div");capa.className="ext-tv-aviso";
    capa.setAttribute("role","dialog");capa.setAttribute("aria-modal","true");capa.setAttribute("aria-labelledby","extTvAvisoTitulo");
    capa.innerHTML=`<div class="ext-tv-aviso-caja"><div class="ext-tv-aviso-icono" aria-hidden="true">📺</div><h3 id="extTvAvisoTitulo">${textoCarga("Jugá en modo TV","Play in TV mode","Играйте в режиме ТВ")}</h3><p>${textoCarga("Los juegos se adaptan al formato horizontal para aprovechar mejor la pantalla.","Games switch to landscape to make better use of the screen.","Игры адаптируются к горизонтальному формату, чтобы использовать всю площадь экрана.")}</p><p>${textoCarga("En los juegos que permiten hablar, te recomendamos activar el micrófono. Si preferís escribir, podés usar el teclado adaptado del juego.","For games with voice input, we recommend enabling the microphone. You can also use the in-game keyboard.","В играх с голосовым вводом рекомендуем включить микрофон. Если удобнее печатать, используйте игровую клавиатуру.")}</p><small>${textoCarga("El modo horizontal se activa al abrir un juego.","Landscape mode starts when you open a game.","Горизонтальный режим включается при запуске игры.")}</small><div class="ext-tv-aviso-acciones"><button type="button" data-tv="no">${textoCarga("Ahora no","Not now","Не сейчас")}</button><button type="button" data-tv="si">${textoCarga("Usar modo TV","Use TV mode","Использовать режим ТВ")}</button></div></div>`;
    capa.onclick=e=>{const boton=e.target.closest("button[data-tv]");if(!boton&&e.target!==capa)return;const activar=boton?.dataset.tv==="si";cerrarAvisoTV();if(activar)void seleccionarModo("tv");};
    shell.appendChild(capa);avisoTV=capa;
    capa.querySelector('[data-tv="si"]').focus({preventScroll:true});
  }
  function ajustarTeclado(){
    if(!shell||shell.hidden||shell.classList.contains("rr-abierta"))return;
    const campo=document.activeElement;
    const escribiendo=shell.contains(campo)&&campo.matches("input:not([type=checkbox]):not([type=radio]),textarea");
    if(!escribiendo){shell.classList.remove("ext-teclado-abierto");shell.style.top="";shell.style.height="";shell.style.bottom="";return;}
    const vv=window.visualViewport;
    shell.classList.toggle("ext-teclado-abierto",!!vv&&innerHeight-vv.height>90);
    shell.style.top=Math.max(0,Math.round(vv?.offsetTop||0))+"px";
    shell.style.height=Math.round(vv?.height||innerHeight)+"px";
    shell.style.bottom="auto";
    requestAnimationFrame(()=>{
      if(shell.hidden||document.activeElement!==campo)return;
      const visible=shell.getBoundingClientRect(),objetivo=(campo.closest("form")||campo.parentElement||campo).getBoundingClientRect();
      if(objetivo.bottom>visible.bottom-10)shell.scrollTop+=objetivo.bottom-(visible.bottom-10);
      else if(objetivo.top<visible.top+8)shell.scrollTop-=visible.top+8-objetivo.top;
    });
  }
  function asegurar(){
    if(shell)return;
    shell=document.createElement("section");shell.id="extShell";shell.className="ext-shell";shell.hidden=true;
    shell.innerHTML=`<div class="ext-wrap"><header class="ext-header"><button class="ext-atras" id="extAtras" type="button" aria-label="${textoCarga("Volver","Back","Назад")}">‹</button><strong id="extTitulo">${textoCarga("Extensiones","Games","Игры")}</strong><span class="ext-fichas" id="extFichas" hidden></span><button class="ext-tv-mini" id="extTV" type="button" aria-label="${textoCarga("Modo TV, horizontal opcional","TV mode, optional landscape","Режим ТВ, горизонтальный экран")}" title="${textoCarga("Modo TV","TV mode","Режим ТВ")}" aria-pressed="false" hidden>TV</button><button class="ext-cerrar" id="extCerrar" type="button" aria-label="${textoCarga("Cerrar","Close","Закрыть")}">✕</button></header><div id="extContenido"></div></div>`;
    document.body.appendChild(shell);
    contenido=shell.querySelector("#extContenido");
    /* Todas las ventanitas de inicio/fin de los juegos llevan un "Volver"
       al final, por si alguien entró sin querer. */
    const TARJETAS=".sf-panel,.fg-panel,.mg-panel,.rr-panel,.crr-grupo-card";
    new MutationObserver(()=>{
      contenido.querySelectorAll(TARJETAS).forEach(t=>{
        if(t.querySelector(":scope>.ext-panel-volver"))return;
        const b=document.createElement("button");b.type="button";b.className="ext-panel-volver";b.textContent="⟵ Volver a Extensiones";
        b.onclick=()=>abrirLobby();t.appendChild(b);
      });
    }).observe(contenido,{childList:true,subtree:true});
    shell.querySelector("#extAtras").onclick=()=>vista==="lobby"?cerrar():abrirLobby();
    shell.querySelector("#extCerrar").onclick=ev=>{ev.preventDefault();ev.stopPropagation();cerrar();};
    shell.querySelector("#extTV").onclick=()=>seleccionarModo(modoTVElegido?"celular":"tv");
    shell.addEventListener("focusin",()=>{ajustarTeclado();setTimeout(ajustarTeclado,350);});
    shell.addEventListener("focusout",()=>setTimeout(ajustarTeclado,150));
    window.visualViewport?.addEventListener("resize",ajustarTeclado);
    window.visualViewport?.addEventListener("scroll",ajustarTeclado);
    window.addEventListener("resize",ajustarTeclado);
    document.addEventListener("keydown",e=>{
      if(shell.hidden)return;
      // Let the native button activation handle Enter/Space on the shared header.
      if((e.key==="Enter"||e.key===" ")&&e.target.closest?.("#extAtras,#extCerrar,#extTV"))return;
      /* El canvas de encajar administra sus flechas, giro y pausa. */
      if(vista==="gira-encaja"&&e.target.closest?.('.ge-game'))return;
      if(vista==="palabras-cruzadas"&&document.querySelector(".pc-juego dialog[open]"))return;
      /* El lobby de salas necesita sus teclas nativas (escribir código, Enter,
         pegar y borrar). Palabra Secreta solo captura letras del tablero. */
      if(document.querySelector(".dl-capa")||(["palabra-secreta","palabras-cruzadas"].includes(vista)&&e.target.closest?.("input,textarea,select,[contenteditable='true']")))return;
      if(e.key==="Escape"&&avisoTV){e.preventDefault();e.stopImmediatePropagation();cerrarAvisoTV();return;}
      /* Juegos de previa en pantalla fija: Escape no saca del juego. */
      /* Solo Escape se bloquea: las demás teclas tienen que escribir (en iPhone,
         frenar todas dejaba sin escribir ni borrar en el Tutti Frutti). */
      if(window.PantallaFija&&PantallaFija.activo()&&e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();return;}
      if(vista==="tutti-frutti"&&e.key==="Enter"&&!e.isComposing&&e.target.id==="tfInput"&&window.TuttiFrutti){e.preventDefault();TuttiFrutti.enter();}
      if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();vista==="lobby"?cerrar():abrirLobby();return;}
      if(vista==="palabra-secreta"&&window.PalabraSecreta){if(e.key!=="Tab")e.preventDefault();PalabraSecreta.tecla(e.key);}
      if(vista==="palabras-cruzadas"&&window.PalabrasCruzadas){
        if(e.key==="Tab"||e.ctrlKey||e.metaKey||e.altKey||(["Enter"," "].includes(e.key)&&e.target.closest?.("button")))return;
        if(PalabrasCruzadas.tecla(e.key))e.preventDefault();
      }
      if(vista==="ahorcado-rioplatense"&&window.AhorcadoRioplatense)AhorcadoRioplatense.tecla(e.key,e);
      if(vista==="moon-tap"&&window.MoonTap)MoonTap.tecla(e.key,e);
      if(vista==="rosco-rioplatense"&&e.key==="Enter"&&!e.isComposing&&e.target.id==="rrEntrada"){e.preventDefault();RoscoRioplatense.enviar();}
      if(vista==="cien-rioplatenses"&&e.key==="Enter"&&!e.isComposing&&e.target.id==="crEntrada"){e.preventDefault();CienRioplatenses.enviar();}
      if(e.key!=="Tab")e.stopImmediatePropagation();
    },true);
  }
  function mostrar(){asegurar();shell.hidden=false;document.body.classList.add("ext-abierta");if(typeof detenerMusica==="function")detenerMusica();}
  /* Las tarjetas y el arte de cada juego se descargan según necesidad. No decodificar todas las portadas al iniciar. */
  /* Secciones del lobby (06/11/2026, Gonzalo): Favoritos (solo si hay alguno, con el ❤️ de cada tarjeta),
     Más populares, Desafiá a un amigo, Colaborativos, Desafíos y Juegos de previa. Un juego nuevo sin
     sección va a Desafíos (o a previa si tiene grupo:"previa"). */
  const SECCIONES_LOBBY=[
    {id:"populares",titulo:"🔥 Más populares",sub:"Los que más se juegan",ids:["pool-uruguayo","tutti-frutti","impostor-trivia","palabra-secreta","rosco-rioplatense","puzzle"]},
    {id:"amigo",titulo:"⚔️ Desafiá a un amigo",sub:"1 vs 1, cada uno en su celular",ids:["reloj-mental","ahorcado-rioplatense","cien-rioplatenses","frases-en-giro","memoria-en-giro","silabario-rioplatense","rueda-de-letras","duelo-conocimiento"]},
    {id:"equipo",titulo:"🤝 Colaborativos",sub:"Jueguen juntos en el mismo tablero",ids:["sopa-fugaz","palabras-cruzadas","linea-tiempo","ahorcado-rioplatense","cien-rioplatenses","frases-en-giro","memoria-en-giro","silabario-rioplatense","rueda-de-letras"]},
    {id:"desafios",titulo:"🏆 Desafíos",sub:"Superá tus récords",ids:["bolitas"]},
    {id:"previa",titulo:"🎉 Juegos de previa",sub:"Para jugar en grupo con un solo celular",ids:[]}
  ];
  /* Cómo se puede jugar cada juego: etiquetas debajo del logo y filtros de arriba del lobby. */
  const MODOS_JUEGO={
    equipo:["pool-uruguayo","palabra-secreta","puzzle","sopa-fugaz","palabras-cruzadas","linea-tiempo","ahorcado-rioplatense","cien-rioplatenses","frases-en-giro","memoria-en-giro","silabario-rioplatense","rueda-de-letras"],
    amigo:["bolitas","conga","pool-uruguayo","tutti-frutti","palabra-secreta","rosco-rioplatense","puzzle","sopa-fugaz","linea-tiempo","ahorcado-rioplatense","cien-rioplatenses","frases-en-giro","memoria-en-giro","silabario-rioplatense","rueda-de-letras","duelo-conocimiento","impostor-trivia"]
  };
  /* 26/12/2026 (Gonzalo): filtro «Novedades» al lado de «Todos»: los juegos más nuevos primero (los que son solo de Gonzalo, como Fut Tap, solo los ve él). */
  const NOVEDADES=["bolitas","conga","concurso-triples","futbol-tapitas","reloj-mental","pool-uruguayo","duelo-conocimiento","truco-uruguayo","agarrame-un-huevo","batalla-naval-bano"];
  const FILTROS_LOBBY=[{id:"todos",texto:"Todos"},{id:"novedades",texto:"✨ Novedades",sub:"Los juegos más nuevos"},{id:"equipo",texto:"🤝 En equipo",sub:"Jueguen juntos en el mismo tablero"},{id:"amigo",texto:"⚔️ Vs amigo",sub:"Desafiá a un amigo, cada uno en su celular"},{id:"previa",texto:"🎉 Previa",sub:"Para jugar en grupo con un solo celular"}];
  let filtroLobby="todos";
  const KEY_FAVORITOS="gya_ext_favoritos";
  function favoritos(){try{const l=JSON.parse(localStorage.getItem(KEY_FAVORITOS)||"[]");return Array.isArray(l)?l.filter(x=>typeof x==="string"):[];}catch(e){return [];}}
  function alternarFavorito(id,tarjeta){
    const l=favoritos(),i=l.indexOf(id);if(i>=0)l.splice(i,1);else l.push(id);
    try{localStorage.setItem(KEY_FAVORITOS,JSON.stringify(l));}catch(e){}
    /* Repintar sin que la tarjeta tocada salte de lugar en la pantalla. */
    const antes=tarjeta?.getBoundingClientRect().top,seccion=tarjeta?.closest("[data-seccion]")?.dataset.seccion;
    pintarSecciones();
    const misma=contenido.querySelector('[data-seccion="'+(seccion==="fav"&&i>=0?seccionDe(EXTENSIONES.find(x=>x.id===id)):seccion)+'"] .ext-tarjeta[data-ext="'+id+'"]');
    if(misma&&antes!=null)shell.scrollTop+=misma.getBoundingClientRect().top-antes;
  }
  function seccionDe(ext){if(!ext)return"desafios";if(ext.grupo==="previa")return"previa";return(SECCIONES_LOBBY.find(s=>s.ids.includes(ext.id))||{id:"desafios"}).id;}
  function crearTarjeta(ext,favs){
    const b=document.createElement("button");b.type="button";b.className="ext-tarjeta";b.dataset.ext=ext.id;
    b.disabled=ext.estado!=="disponible";
    const img=document.createElement("img");img.src=ext.icono;img.alt="";img.decoding="async";img.loading="lazy";
    const txt=document.createElement("span");txt.className="ext-tarjeta-texto";
    const nombre=document.createElement("b");nombre.textContent=ext.nombre;
    const desc=document.createElement("small");desc.textContent=ext.descripcion;
    const record=document.createElement("em");
    try{record.textContent=ext.id==="truco-uruguayo"?"Contra la compu":ext.id==="duelo-conocimiento"?"BOT · Online · Voz":ext.estado==="disponible"?"Mejor: "+ext.record():"Próximamente";}catch(err){record.textContent=ext.estado==="disponible"?textoCarga("Listo para jugar","Ready to play"):textoCarga("Próximamente","Coming soon");}
    txt.append(nombre,desc,record);b.append(img);
    const modos=[["equipo","🤝 Equipo"],["amigo","⚔️ Vs amigo"]].filter(([m])=>MODOS_JUEGO[m].includes(ext.id));
    if(modos.length){const et=document.createElement("span");et.className="ext-modos";modos.forEach(([m,t])=>{const i=document.createElement("i");i.className="ext-modo-"+m;i.textContent=t;et.appendChild(i);});b.appendChild(et);}
    b.appendChild(txt);
    if(Fichas.cobra(ext.id)){const f=document.createElement("span");f.className="ext-fichas-tarjeta";f.textContent=Fichas.etiqueta(ext.id);b.appendChild(f);}
    if(!b.disabled){
      const es=favs.includes(ext.id),cor=document.createElement("span");
      cor.className="ext-fav"+(es?" on":"");cor.setAttribute("role","button");cor.tabIndex=0;cor.textContent=es?"❤️":"🤍";
      cor.setAttribute("aria-label",(es?gyaT("Sacar de favoritos: ","Remove from favorites: "):gyaT("Agregar a favoritos: ","Add to favorites: "))+(typeof gyaT==="function"&&window.GYA_IDIOMA==="en"&&window.gyaTexto?window.gyaTexto(ext.nombre):ext.nombre));cor.setAttribute("aria-pressed",String(es));
      const tocar=ev=>{ev.preventDefault();ev.stopPropagation();alternarFavorito(ext.id,b);};
      cor.addEventListener("click",tocar);cor.addEventListener("keydown",ev=>{if(ev.key==="Enter"||ev.key===" ")tocar(ev);});
      b.appendChild(cor);
      b.onclick=()=>abrirJuego(ext.id);b.addEventListener("pointerdown",()=>{try{window.GyaCargaExtensiones?.preparar(ext.id);}catch(_){}},{passive:true});
    }
    if(ext.insignia){const ins=document.createElement("span");ins.className="ext-insignia";ins.textContent=ext.insignia;b.appendChild(ins);}
    return b;
  }
  let selectorLobby="";
  function pintarSecciones(){
    const zona=contenido.querySelector("#extSecciones");if(!zona)return;const selector=selectorLobby;
    const visibles=EXTENSIONES.filter(extensionVisible),favs=favoritos();
    let filtros=contenido.querySelector(".ext-filtros");
    if(!filtros){filtros=document.createElement("div");filtros.className="ext-filtros";filtros.setAttribute("role","group");filtros.setAttribute("aria-label","Filtrar juegos");zona.before(filtros);}
    filtros.innerHTML=FILTROS_LOBBY.map(f=>'<button type="button" data-filtro="'+f.id+'" aria-pressed="'+(f.id===filtroLobby)+'">'+f.texto+'</button>').join("");
    filtros.onclick=ev=>{const bt=ev.target.closest("button[data-filtro]");if(!bt||bt.dataset.filtro===filtroLobby)return;filtroLobby=bt.dataset.filtro;pintarSecciones();};
    const filtro=FILTROS_LOBBY.find(f=>f.id===filtroLobby);
    const orden=SECCIONES_LOBBY.flatMap(x=>x.ids),pos=id=>{const i=orden.indexOf(id);return i<0?99:i;};
    const grupos=filtroLobby!=="todos"?[{id:"filtro-"+filtroLobby,titulo:filtro.texto,sub:filtro.sub,lista:filtroLobby==="novedades"?NOVEDADES.map(id=>visibles.find(x=>x.id===id)).filter(Boolean):visibles.filter(x=>filtroLobby==="previa"?x.grupo==="previa":MODOS_JUEGO[filtroLobby].includes(x.id)).sort((a,b)=>pos(a.id)-pos(b.id))}]:[{id:"fav",titulo:"❤️ Mis favoritos",sub:"Tocá el corazón de un juego para tenerlo acá",lista:favs.map(id=>visibles.find(x=>x.id===id&&x.estado==="disponible")).filter(Boolean)}]
      .concat(SECCIONES_LOBBY.map(s=>({...s,lista:visibles.filter(x=>seccionDe(x)===s.id).sort((a,b)=>{const ia=s.ids.indexOf(a.id),ib=s.ids.indexOf(b.id);return(ia<0?99:ia)-(ib<0?99:ib);})})));
    zona.replaceChildren();let primero=true;
    for(const g of grupos){
      if(!g.lista.length)continue;
      const cab=document.createElement("div");
      cab.innerHTML=(primero&&selector?'<div class="ext-seccion-barra"><h3 class="ext-seccion">'+g.titulo+'</h3>'+selector+'</div>':'<h3 class="ext-seccion">'+g.titulo+'</h3>')+'<p class="ext-seccion-sub">'+g.sub+'</p>';
      const lista=document.createElement("div");lista.className="ext-lista";lista.dataset.seccion=g.id;
      if(g.id==="previa")lista.id="extListaPrevia";else if(g.id==="populares")lista.id="extListaResto";
      g.lista.forEach(ext=>lista.appendChild(crearTarjeta(ext,favs)));
      zona.append(...cab.childNodes,lista);primero=false;
    }
    const barra=zona.querySelector(".ext-selector-modo");
    if(barra){
      barra.onclick=ev=>{const boton=ev.target.closest("button[data-modo]");if(!boton)return;if(boton.dataset.modo==="tv")mostrarAvisoTV();else void seleccionarModo("celular");};
      pintarSelectorModo();
    }
  }
  function abrirLobby(filtroInicial){
    ++solicitudCarga;
    if(!EXTENSIONES_HABILITADAS)return;
    cerrarAvisoTV();
    salirJuego();
    vista="lobby";salirTV();mostrar();pintarTV();Fichas.enJuego("");
    shell.querySelector("#extTitulo").textContent="Jugá más juegos de Girá y Adiviná";
    const selector=modoTVDisponible()?'<div class="ext-selector-modo" role="group" aria-label="Modo de pantalla"><span>Pantallas</span><button type="button" data-modo="celular" aria-pressed="true">📱 Celular</button><button type="button" data-modo="tv" aria-pressed="false">📺 TV</button></div>':"";
    contenido.innerHTML='<div class="ext-hero"><span>✦ MÁS JUEGOS, MÁS DESAFÍOS</span><h2>Extensiones</h2><p>Elegí un juego del universo Girá y Adiviná. Cada juego tiene su propia energía ⚡ que se recarga sola con el tiempo.</p></div><div id="extSecciones"></div>';
    selectorLobby=selector;filtroLobby=FILTROS_LOBBY.some(f=>f.id===filtroInicial)?filtroInicial:"todos";pintarSecciones();
    shell.scrollTop=0;
    if(extensionVisible(EXTENSIONES.find(x=>x.id==="truco-uruguayo"))&&navigator.onLine!==false)void TrucoExtension.preparar(shell);
  }
  function prepararDueloTV(){
    /* Girar únicamente después de configurar los nombres y pulsar Empezar,
       nunca mientras el teclado de la configuración está en pantalla. */
    if(vista!=="duelo-conocimiento"||!modoTVDisponible()||!modoTVElegido||window.GyaTV?.activo("ext"))return;
    void window.GyaTV?.alternar("ext").then(()=>pintarTV());
  }
  function abrirJuego(id){
    if(!EXTENSIONES_HABILITADAS)return;
    const ext=EXTENSIONES.find(x=>x.id===id&&x.estado==="disponible"&&extensionVisible(x));if(!ext)return;
    if(id==="truco-uruguayo"&&!TrucoExtension.lista()){
      const espera=++solicitudCarga;mostrar();
      return TrucoExtension.preparar(shell).then(ok=>{
        if(espera!==solicitudCarga||shell.hidden)return false;
        if(ok)return abrirJuego(id);
        if(typeof mostrarToast==="function")mostrarToast("⚠️","No se pudo abrir el Truco. Tocá para reintentar.");
        return false;
      });
    }
    /* «Probá otro» abre un juego sin pasar por el lobby: detener el anterior. */
    const solicitud=++solicitudCarga;
    if(vista&&vista!=="lobby")salirJuego();
    mostrar();vista=id;shell.dataset.juego=id;contenido.replaceChildren();Fichas.enJuego("");pintarTV();
    const modulo=MODULOS_CARGA[id],disponible=()=>!modulo||typeof window[modulo[0]]?.abrir==="function";
    const iniciar=()=>{
      if(solicitud!==solicitudCarga||vista!==id||shell.hidden)return false;
      Fichas.enJuego(id);
    /* Pedir orientación horizontal solo al entrar al juego y solo cuando
       el usuario eligió TV, nunca al seleccionar el modo en el menú. */
    if(id!=="duelo-conocimiento"&&modoTVDisponible()&&modoTVElegido&&!window.GyaTV?.activo("ext"))
      void window.GyaTV?.alternar("ext").then(()=>pintarTV());
    shell.querySelector("#extTitulo").textContent=id==="impostor"?(window.ImpostorIdioma?.t(ext.nombre)??ext.nombre):ext.nombre;
    if(typeof window.anotarUltimoJuego==="function")window.anotarUltimoJuego(ext.nombre);
      objJugadoArmar(ext.id);contarJugada(ext.id,"e");
      try{ext.abrir(contenido);shell.scrollTop=0;return true;}
      catch(err){console.warn("Extensión no disponible",id,err);Fichas.enJuego("");estadoCarga(ext,true);return false;}
    };
    if(!modulo||!window.GyaCargaExtensiones)return iniciar();
    /* Si ya está disponible, conserva el gesto original (micrófono/audio). */
    if(disponible()&&window.GyaCargaExtensiones.cargados(modulo.slice(1)))return iniciar();
    estadoCarga(ext,false);
    return window.GyaCargaExtensiones.esperar(modulo.slice(1),disponible).then(ok=>{
      if(solicitud!==solicitudCarga||vista!==id||shell.hidden)return false;
      if(ok){contenido.replaceChildren();return iniciar();}estadoCarga(ext,true);return false;
    }).catch(err=>{if(solicitud===solicitudCarga&&vista===id&&!shell.hidden)estadoCarga(ext,true);return false;});
  }
  /* Close only the extension that owns the visible screen. Other loaded modules
     may own global listeners, fullscreen and shared room state. */
  /* Objetivo «Jugá a …»: no cuenta al abrir. Cuenta al terminar una partida (GYAAds.complete avisa con
     gyaPartidaTerminada, o al aparecer «Compartir resultado»); en los juegos que no avisan, tras 3 minutos jugando. */
  const OBJ_CON_FINAL=new Set(["ahorcado-rioplatense","bomba","canta-la-cancion","cien-rioplatenses","contra-reloj-rioplatense","frases-en-giro","gira-encaja","impostor","impostor-trivia","linea-tiempo","memoria-en-giro","mimica","palabra-secreta","palabras-cruzadas","que-numero-soy","quien-soy","rosco-rioplatense","rueda-de-letras","silabario-rioplatense","sopa-fugaz","trato-sucio","tutti-frutti","puzzle","duelo-conocimiento"]);
  let objTimer=0,objActual="",objHecho=false;
  window.gyaPartidaTerminada=(game)=>{try{if(game)contarJugada(String(game),"p");}catch(_){}try{if(vista&&vista!=="lobby"){window.GyaPinterest?.played(vista);objJugadoSumar(vista);}}catch(_){}};
  /* 31/12/2026 (Gonzalo: «un ranking de qué persona juega más un juego en el mes… top 5», lo ve él en el chat):
     cada celular cuenta en el mes cuántas veces entró a cada juego (e) y cuántas partidas terminó (p) y lo sube a gya_ranking,
     grupo "jugadas_AAAA-MM", apodo = nombre del perfil, estado_juego = {e:{juego:n},p:{juego:n},pais}. Sin nombre no sube. */
  function contarJugada(id,tipo){try{
    const mes=new Date().toISOString().slice(0,7),k="gya_jugadas_mes";let d={};try{d=JSON.parse(localStorage.getItem(k)||"{}")||{};}catch(_){}
    if(d.mes!==mes)d={mes,e:{},p:{}};d[tipo]=d[tipo]||{};d[tipo][id]=(d[tipo][id]||0)+1;localStorage.setItem(k,JSON.stringify(d));
    let nom="";try{nom=String(perfil&&perfil.nombre||"").trim();}catch(_){}if(!nom)return;
    clearTimeout(contarJugada.t);contarJugada.t=setTimeout(()=>{try{const kk="sb_publishable_NHKQdADMpHSaSDW9WAlRGA_QLLJkeR7";let pais="";try{pais=window.paisOrigenActual?.()||"";}catch(_){}
      fetch("https://qfeubudlnoogwzozywph.supabase.co/rest/v1/gya_ranking?on_conflict=grupo,apodo",{method:"POST",keepalive:true,headers:{apikey:kk,Authorization:"Bearer "+kk,"Content-Type":"application/json",Prefer:"resolution=merge-duplicates,return=minimal"},
        body:JSON.stringify({grupo:"jugadas_"+mes,apodo:nom.slice(0,60),monedas_totales:0,ciudades_ganadas:0,mejor_racha:0,logros:0,estado_juego:{e:d.e||{},p:d.p||{},pais},actualizado_en:new Date().toISOString()})}).catch(()=>{});}catch(_){}},3000);
  }catch(_){}}
  function objJugadoSumar(id){if(objHecho||id!==objActual||vista!==id)return;objHecho=true;clearInterval(objTimer);try{if(typeof objSumar==="function")objSumar("jugar_"+id,1);}catch(_){}}
  function objJugadoArmar(id){
    objEngancharFinal();clearInterval(objTimer);objActual=id;objHecho=false;
    if(OBJ_CON_FINAL.has(id))return;
    let seg=0;objTimer=setInterval(()=>{if(vista!==id||shell.hidden){clearInterval(objTimer);return;}if(document.visibilityState==="visible"&&(seg+=5)>=180)objJugadoSumar(id);},5000);
  }
  function objEngancharFinal(){
    const C=window.CompartirResultado;if(!C||C.__obj)return;C.__obj=true;const b=C.boton;
    C.boton=function(){try{if(vista&&OBJ_CON_FINAL.has(vista)){window.GyaPinterest?.played(vista);objJugadoSumar(vista);}}catch(_){}return b.apply(this,arguments);};
  }
  objEngancharFinal();document.addEventListener("DOMContentLoaded",objEngancharFinal);
  function salirJuego(){
    clearInterval(objTimer);objActual="";
    const id=vista;
    if(id==="truco-uruguayo")TrucoExtension.salir();
    if(shell)delete shell.dataset.juego;
    const nombre=MODULOS_CARGA[id]?.[0]||(id==="batalla-naval-bano"?"PeeVsPoop":null);
    if(nombre)try{window[nombre]?.salir?.();}catch(err){console.warn("No se pudo cerrar la extensión",id,err);}
    // Always clear shared fixed-screen state after leaving, even if a module failed.
    if(id&&id!=="lobby")try{window.PantallaFija?.salir?.();}catch(err){console.warn("No se pudo liberar pantalla fija",err);}
    if(contenido)contenido.replaceChildren();
  }
  let cerrando=false;
  function cerrar(){
    ++solicitudCarga;if(!shell||cerrando)return;
    cerrando=true;
    try{
      cerrarAvisoTV();
      salirJuego();TrucoExtension.salir();
    }finally{
      vista="";modoTVElegido=false;++versionModo;
      try{Fichas.enJuego("");}catch(err){console.warn(err);}
      try{salirTV();}catch(err){console.warn(err);}
      shell.hidden=true;shell.classList.remove("ext-teclado-abierto");
      shell.style.top="";shell.style.height="";shell.style.bottom="";
      document.body.classList.remove("ext-abierta","pf-activo");
      cerrando=false;
      if(typeof sincronizarMusica==="function")sincronizarMusica();
    }
  }
  return{abrirLobby,abrirJuego,cerrar,prepararDueloTV};
})();
window.Extensiones=Extensiones;
/* «Probá otro» (07/12/2026, Gonzalo): después de 2 partidas terminadas del mismo juego, se sugiere uno parecido
   («¿Te gusta Palabra Secreta? Probá Tutti Frutti»). Sale cada 3 partidas del mismo juego (15/12/2026, Gonzalo: anuncio en la 2.ª, recomendación en la 3.ª).
   Se engancha al aviso de fin de partida que ya mandan todos los juegos (GYAAds.complete). */
(function(){
  const PARECIDO={"palabra-secreta":"tutti-frutti","tutti-frutti":"palabra-secreta","rosco-rioplatense":"silabario-rioplatense","silabario-rioplatense":"rosco-rioplatense",
    "ahorcado-rioplatense":"palabra-secreta","sopa-fugaz":"palabras-cruzadas","palabras-cruzadas":"sopa-fugaz","rueda-de-letras":"ahorcado-rioplatense",
    "cien-rioplatenses":"linea-tiempo","memoria-en-giro":"sopa-fugaz","linea-tiempo":"cien-rioplatenses",
    "quien-soy":"mimica","mimica":"quien-soy","canta-la-cancion":"mimica","impostor":"bomba","impostor-trivia":"duelo-conocimiento","bomba":"impostor","que-numero-soy":"quien-soy",
    "duelo-extensiones":"tutti-frutti","truco-uruguayo":"palabra-secreta"};
  const FRASE={"tutti-frutti":"letra al azar y ¡BASTA!","palabra-secreta":"adiviná la palabra con pocos intentos","silabario-rioplatense":"armá palabras con sílabas","rosco-rioplatense":"de la A a la Z contra el reloj",
    "palabras-cruzadas":"completá el crucigrama","sopa-fugaz":"encontrá las palabras escondidas","ahorcado-rioplatense":"salvá al muñeco letra por letra",
    "cien-rioplatenses":"adiviná lo que dijo la gente","mimica":"actuá sin hablar","quien-soy":"adiviná quién sos","bomba":"pasala antes de que explote","impostor":"descubrí quién miente","impostor-trivia":"encontrá al intruso"};
  const hoy=()=>new Date().toISOString().slice(0,10);
  const leer=()=>{try{const d=JSON.parse(localStorage.getItem("gya_proba_otro")||"{}");return d.dia===hoy()?d:{dia:hoy(),hechos:[]};}catch(e){return{dia:hoy(),hechos:[]};}};
  const cuenta={};
  function sugerir(origen){
    const dest=PARECIDO[origen];if(!dest)return;
    const ext=(window.EXTENSIONES||[]).find(x=>x.id===dest&&x.estado==="disponible");const de=(window.EXTENSIONES||[]).find(x=>x.id===origen);
    if(!ext||!de||(ext.soloGonzalo&&!(typeof esGonzalo==="function"&&esGonzalo())))return;
    /* 07/12/2026 (Gonzalo): cada 2 partidas del mismo juego, sin tope por día. */
    /* Espera a que no haya otro cartel abierto (máx. 30 s) para no encimarse. */
    let intentos=0;const libre=()=>!document.querySelector(".capa.ver,dialog[open],#popTeleNov,#popGuardar,#popProbaOtro,#rosaCapa");
    const probar=()=>{if(!libre()){if(++intentos<15)setTimeout(probar,2000);return;}mostrarPO();};setTimeout(probar,2200);
    function mostrarPO(){const sh=document.getElementById("extShell");if(!sh||sh.hidden)return;
      const c=document.createElement("div");c.id="popProbaOtro";
      c.innerHTML='<div style="position:fixed;inset:0;z-index:99998;background:#0008;display:flex;align-items:flex-end;justify-content:center;padding:16px 14px calc(16px + env(safe-area-inset-bottom))"><div style="width:min(380px,100%);background:linear-gradient(#2a1745,#160B24);border:2px solid #F5B301;border-radius:22px;padding:16px;color:#fff;text-align:center;box-shadow:0 10px 30px #000a;animation:poIn .25s ease-out">'
        +'<p style="margin:0 0 8px;color:#E4D8EB;font-size:.95rem">¿Te gusta <b>'+de.nombre+'</b>? 😎</p>'
        +'<div style="display:flex;align-items:center;gap:12px;text-align:left;margin-bottom:12px"><img src="'+ext.icono+'" alt="" style="width:64px;height:64px;border-radius:16px;background:#fff1;object-fit:contain"><div><b style="font-size:1.25rem;color:#F5B301">Probá '+ext.nombre+'</b><div style="font-size:.9rem;color:#E4D8EB">'+(FRASE[dest]||ext.descripcion||"")+'</div></div></div>'
        +'<button type="button" data-si style="display:block;width:100%;border:0;border-radius:14px;padding:12px;font:800 1.05rem inherit;background:linear-gradient(#ff3d96,#E5197C);color:#fff;box-shadow:0 4px 0 #8a0f4b">▶ Jugar '+ext.nombre+'</button>'
        +'<button type="button" data-no style="margin-top:8px;border:0;background:none;color:#cbbfd8;font-size:.95rem;padding:6px">Seguir con '+de.nombre+'</button></div></div><style>@keyframes poIn{from{transform:translateY(30px);opacity:0}}</style>';
      document.body.appendChild(c);
      c.querySelector("[data-no]").onclick=()=>c.remove();
      c.querySelector("[data-si]").onclick=()=>{c.remove();try{window.Extensiones.abrirJuego(dest);}catch(e){}};
    }
  }
  function enganchar(){const o=window.GYAAds;if(!o||o.__probaOtro)return false;
    window.GYAAds=Object.freeze({...o,__probaOtro:true,complete:(g,k)=>{try{if(g){cuenta[g]=(cuenta[g]||0)+1;if(cuenta[g]%3===0)sugerir(g);/* 15/12/2026: cada 3 (el anuncio va en la 2.ª) */}}catch(e){}return o.complete(g,k);}});return true;}
  /* En el navegador no hay anuncios (solo en la app de Play): se deja un aviso vacío para poder contar las partidas. */
  if(!window.GYAAds&&!window.GYAAdsNativeProvider)window.GYAAds=Object.freeze({complete:()=>false,ready:()=>false,reward:()=>Promise.resolve(false)});
  if(!enganchar()){let n=0;const t=setInterval(()=>{if(enganchar()||++n>60)clearInterval(t);},1000);}
})();
const botonExtensiones=document.getElementById("bExtensiones");
if(botonExtensiones){
  botonExtensiones.hidden=!EXTENSIONES_HABILITADAS;
  if(EXTENSIONES_HABILITADAS){botonExtensiones.onclick=()=>window.GyaCargaExtensiones?window.GyaCargaExtensiones.abrir():Extensiones.abrirLobby();window.GyaCargaExtensiones?.listo();if(botonExtensiones.dataset.pendiente){delete botonExtensiones.dataset.pendiente;Extensiones.abrirLobby();}}
}
/* Link de invitación de Contra Reloj (?sala=XXXX): abre el juego directo
   para que el invitado solo ponga su nombre y entre. */
/* Lo mismo para los duelos 1 vs 1 (?duelo=<juego>&sala=XXXX). Si el
   invitado todavía no tiene perfil, se espera a que lo cree. */
try{
  const q=new URLSearchParams(location.search),hayDuelo=!!q.get("duelo"),haySala=/^[A-Za-z0-9]{4}$/.test(q.get("sala")||""),salaDuelo=(q.get("duelo_conocimiento")||"").toUpperCase(),haySalaDuelo=/^[A-HJ-NP-Z2-9]{4}$/.test(salaDuelo);
  /* Invitación simple a un juego (?ext=<id>), sin sala. */
  /* Sala de Tutti Frutti (?tutti=XXXX&de=<nombre>). */
  window.gyaTuttiDef=q.get("def")==="1";const salaTutti=(q.get("tutti")||"").toUpperCase(),hayTutti=/^[A-HJ-NP-Z2-9]{4}$/.test(salaTutti),deTutti=(q.get("de")||"").replace(/[^\p{L}\p{N} ]/gu,"").trim().slice(0,14);
  /* Sala del Puzzle en pareja (?puzzle=XXXXX&de=<nombre>). */
  const salaPuzzle=(q.get("puzzle")||"").toUpperCase(),hayPuzzle=/^[A-HJ-NP-Z2-9]{5}$/.test(salaPuzzle);
  /* Sala de Canta la Canción (?canta=XXXX&de=<nombre>), 14/12/2026. */
  const salaCanta=(q.get("canta")||"").toUpperCase(),hayCanta=/^[A-HJ-NP-Z2-9]{4}$/.test(salaCanta);
  const salaQuien=(q.get("quien")||"").toUpperCase(),hayQuien=/^[A-HJ-NP-Z2-9]{4}$/.test(salaQuien);
  /* Sala del Pool uruguayo (?pool=XXXX&de=<nombre>), 21/12/2026. */
  const salaPool=(q.get("pool")||"").toUpperCase(),hayPool=/^[A-HJ-NP-Z2-9]{4}$/.test(salaPool);if(hayPool)window.gyaPoolInvitado=true;if(hayPool){window.gyaPoolDef=q.get("def")==="1";window.gyaPoolDe=(q.get("de")||"").replace(/[^\p{L}\p{N} ._-]/gu,"").trim().slice(0,16);}
  /* Sala de Fut Tap con un amigo (?futtap=XXXX&de=<nombre>), 26/12/2026 v1664. */
  const salaFut=(q.get("futtap")||"").toUpperCase(),hayFut=/^[A-HJ-NP-Z2-9]{4}$/.test(salaFut);if(hayFut)window.gyaFutDe=(q.get("de")||"").replace(/[^\p{L}\p{N} ._-]/gu,"").trim().slice(0,16);
  /* Sala del Concurso de Triples (?triples=XXXX&de=<nombre>), 29/12/2026. */
  const salaTri=(q.get("triples")||"").toUpperCase(),hayTri=/^[A-Z0-9]{4}$/.test(salaTri);if(hayTri)window.gyaTriDe=(q.get("de")||"").replace(/[^\p{L}\p{N} ._-]/gu,"").trim().slice(0,16);
  const salaCon=(q.get("conga")||""),hayCon=/^\d{4}$/.test(salaCon);if(hayCon)window.gyaCongaDe=(q.get("de")||"").replace(/[^\p{L}\p{N} ._-]/gu,"").trim().slice(0,16);
  /* Sala de Bolitas (?bolitas=1234&de=<nombre>), 31/12/2026. */
  const salaBol=(q.get("bolitas")||""),hayBol=/^\d{4}$/.test(salaBol);if(hayBol)window.gyaBolitasDe=(q.get("de")||"").replace(/[^\p{L}\p{N} ._-]/gu,"").trim().slice(0,16);
  const extDirecta=!haySala&&/^[a-z-]{3,40}$/.test(q.get("ext")||"")?q.get("ext"):"";
  if(EXTENSIONES_HABILITADAS&&(haySala||extDirecta||hayTutti||hayPuzzle||haySalaDuelo||hayCanta||hayQuien||hayPool||hayFut||hayTri||hayCon||hayBol)){
    let intentos=0;
    const t=setInterval(()=>{
      if(++intentos>80){clearInterval(t);return;}
      if(document.readyState!=="complete"||typeof perfil==="undefined"||!perfil||!perfil.nombre)return;
      clearInterval(t);
      setTimeout(()=>{try{if(hayBol){try{history.replaceState(null,"",location.pathname);}catch(e){}window.gyaBolitasInvitacion=salaBol;Extensiones.abrirJuego("bolitas");}else if(hayCon){try{history.replaceState(null,"",location.pathname);}catch(e){}window.gyaCongaInvitacion=salaCon;Extensiones.abrirJuego("conga");}else if(hayTri){try{history.replaceState(null,"",location.pathname);}catch(e){}window.gyaTriInvitacion=salaTri;Extensiones.abrirJuego("concurso-triples");}else if(hayFut){try{history.replaceState(null,"",location.pathname);}catch(e){}window.gyaFutInvitacion=salaFut;Extensiones.abrirJuego("futbol-tapitas");}else if(hayPool){try{history.replaceState(null,"",location.pathname);}catch(e){}window.gyaPoolInvitacion=salaPool;Extensiones.abrirJuego("pool-uruguayo");}else if(haySalaDuelo){Extensiones.abrirJuego("duelo-conocimiento");}else if(hayPuzzle){try{history.replaceState(null,"",location.pathname);}catch(e){}window.gyaPuzzleInvitacion=salaPuzzle;Extensiones.abrirJuego("puzzle");}else if(hayQuien){try{history.replaceState(null,"",location.pathname);}catch(e){}Promise.resolve(Extensiones.abrirJuego("quien-soy")).then(ok=>{if(ok)window.QuienSoy?.abrirInvitacion(salaQuien,deTutti);});}else if(hayCanta){try{history.replaceState(null,"",location.pathname);}catch(e){}Promise.resolve(Extensiones.abrirJuego("canta-la-cancion")).then(ok=>{if(ok)window.CantaLaCancion?.abrirInvitacion(salaCanta,deTutti);});}else if(hayTutti){try{history.replaceState(null,"",location.pathname);}catch(e){}Promise.resolve(Extensiones.abrirJuego("tutti-frutti")).then(ok=>{if(ok)window.TuttiFrutti?.abrirInvitacion(salaTutti,deTutti);});}else if(extDirecta){const itroom=(q.get("itroom")||"").toUpperCase();try{history.replaceState(null,"",location.pathname);}catch(e){}if(extDirecta==="impostor"&&/^[A-HJ-NP-Z2-9]{6}$/.test(itroom)){Promise.resolve(Extensiones.abrirJuego("impostor")).then(ok=>{if(ok)window.Impostor?.abrirInvitacion(itroom);});}else Promise.resolve(Extensiones.abrirJuego(extDirecta)).then(ok=>{/* 🌎 Rosco «Defendé tu país» (21/12): invitación con &def=1 */if(ok&&extDirecta==="rosco-rioplatense"&&q.get("def")==="1")setTimeout(()=>{try{window.RoscoRioplatense?.defDesafio?.({de:deTutti});}catch(e){}},700);});}else if(hayDuelo){if(window.Duelo)Duelo.abrirInvitacion();}else Extensiones.abrirJuego("contra-reloj-rioplatense");}catch(e){}},1200);
    },1500);
  }
}catch(e){}
/* 12/12/2026 — 🛟 Segunda oportunidad de los mini-juegos (pedido de Gonzalo).
   Cuando perdés jugando SOLO, cada juego llama SegundaOportunidad.ofrecer(texto, alSeguir, alTerminar)
   una vez por partida. Usa un 🛟 guardado (meta.salvavidasMini, se compran en la Tienda) o se paga
   en el momento con 🪙 PRECIO. Nunca en equipo ni contra un amigo (lo controla cada juego). */
window.SegundaOportunidad=(function(){
  const PRECIO=300;
  const T=(es,en)=>typeof gyaT==="function"?gyaT(es,en):es;
  function stock(){try{return meta.salvavidasMini||0;}catch(e){return 0;}}
  function monedas(){try{return recursosInfinitosGonzalo()?1e9:meta.monedas;}catch(e){return 0;}}
  function ofrecer(texto,alSeguir,alTerminar){
    try{if(!window.meta&&typeof meta==="undefined"){alTerminar();return;}}catch(e){alTerminar();return;}
    document.querySelectorAll(".so-capa").forEach(x=>x.remove());
    const n=stock(),puede=n>0||monedas()>=PRECIO;
    const c=document.createElement("div");c.className="fx-capa so-capa";
    c.innerHTML='<div class="fx-caja"><div style="font-size:3rem;line-height:1;margin-bottom:6px">🛟</div><h3>'+T("¡Segunda oportunidad!","Second chance!")+'</h3><p>'+texto+'</p>'+
      '<button type="button" class="fx-principal" id="soSi"'+(puede?'':' disabled style="opacity:.55"')+'>'+(n>0?T("🛟 Usar salvavidas · te quedan ","🛟 Use a lifesaver · you have ")+n:T("🛟 Seguir jugando · 🪙 ","🛟 Keep playing · 🪙 ")+PRECIO)+'</button>'+
      (!puede?'<p style="font-size:.8rem;margin:-2px 0 8px">'+T("Te faltan monedas. Conseguí salvavidas 🛟 en la Tienda.","Not enough coins. Get lifesavers 🛟 in the Shop.")+'</p>':'')+
      '<button type="button" class="fx-volver" id="soNo">'+T("No, terminar","No, end it")+'</button></div>';
    (document.getElementById("extShell")||document.body).appendChild(c);
    let hecho=false;const fin=(seguir)=>{if(hecho)return;hecho=true;c.remove();try{(seguir?alSeguir:alTerminar)();}catch(e){console.error(e);}};
    c.querySelector("#soSi").onclick=()=>{
      if(stock()>0){meta.salvavidasMini=stock()-1;}
      else{if(monedas()<PRECIO)return;gastarMonedas(PRECIO);}
      try{guardarMeta();}catch(e){}
      if(typeof mostrarToast==="function")mostrarToast("🛟",T("¡Seguís jugando!","Keep going!"));
      fin(true);
    };
    c.querySelector("#soNo").onclick=()=>fin(false);
  }
  return {ofrecer,PRECIO,stock};
})();
