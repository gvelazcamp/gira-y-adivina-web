/* Crucigramas clásicos: cada cruce es una única casilla compartida. */
window.PalabrasCruzadas=(()=>{
  const AYUDAS=3;
  const idiomaUI=()=>window.GyaRuMenuActive?.()?"ru":window.GYA_IDIOMA==="en"?"en":window.GyaRio?.extranjero()&&window.PALABRAS_CRUZADAS_DATOS_GEN?"gen":"es";/* "gen" (22/12/2026): crucigramas generales para otros países, con su propio guardado. */let idiomaPC=idiomaUI();
  const claveDatos=()=>idiomaPC==="ru"?"gya_palabras_cruzadas_ru":idiomaPC==="en"?"gya_palabras_cruzadas_en":idiomaPC==="gen"?"gya_palabras_cruzadas_gen":"gya_palabras_cruzadas";
  const banco=()=>((idiomaPC==="ru"&&window.PALABRAS_CRUZADAS_DATOS_RU)||(idiomaPC==="en"&&window.PALABRAS_CRUZADAS_DATOS_EN)||(idiomaPC==="gen"&&window.PALABRAS_CRUZADAS_DATOS_GEN)||bancoEs())||[];
  /* 22/12/2026: Uruguay/Argentina juegan los 12 rioplatenses y después los generales (pc-gen-*), con el nivel siguiendo la cuenta. */
  let bancoEsCache=null;
  const bancoEs=()=>{const r=window.PALABRAS_CRUZADAS_DATOS||[],g=window.PALABRAS_CRUZADAS_DATOS_GEN||[];if(!bancoEsCache||bancoEsCache.r!==r||bancoEsCache.g!==g)bancoEsCache={r,g,l:r.concat(g.map(p=>({...p,nivel:r.length+(p.nivel||1)})))};return bancoEsCache.l;};
  const bancoTodos=()=>[...(window.PALABRAS_CRUZADAS_DATOS||[]),...(window.PALABRAS_CRUZADAS_DATOS_EN||[]),...(window.PALABRAS_CRUZADAS_DATOS_RU||[]),...(window.PALABRAS_CRUZADAS_DATOS_GEN||[])];
  const normalizar=s=>idiomaPC==="ru"?String(s||"").toUpperCase().normalize("NFC").replace(/[^А-ЯЁ]/g,""):String(s||"").toUpperCase().replace(/Ñ/g,"\u0001").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/\u0001/g,"Ñ").replace(/[^A-ZÑ]/g,"");
  const clave=(f,c)=>f+","+c;
  let raiz=null,crucigrama=null,palabras=[],celdas=new Map(),seleccion=0,cursor=null,errores=new Set(),mensajeActual="";
  let datos=cargar(),observador=null,paginaPistas=0,direccionPistas="H",paginaGuia=0,vistaCompleta=false,firmaVista="";
  function cargar(){
    try{
      const d=JSON.parse(localStorage.getItem(claveDatos())||"null");
      if(d&&d.version===1)return{version:1,actual:typeof d.actual==="string"?d.actual:"pc-1",letras:d.letras&&typeof d.letras==="object"&&!Array.isArray(d.letras)?d.letras:{},ayudas:Array.isArray(d.ayudas)?d.ayudas:[],revisadas:Array.isArray(d.revisadas)?d.revisadas:[],guiaVista:d.guiaVista===true,resueltos:Array.isArray(d.resueltos)?d.resueltos.filter(x=>typeof x==="string"):[],total:Number.isSafeInteger(d.total)&&d.total>=0?d.total:0,seleccion:Number.isInteger(d.seleccion)?d.seleccion:0};
    }catch(e){}
    return{version:1,actual:"pc-1",letras:{},ayudas:[],revisadas:[],guiaVista:false,resueltos:[],total:0,seleccion:0};
  }
  function guardar(){datos.seleccion=seleccion;if(equipo){enviarCambios();if(!equipo.host)return;}try{localStorage.setItem(claveDatos(),JSON.stringify(datos));}catch(e){}}
  /* En equipo: el mismo crucigrama en los dos celulares; cada letra que pone uno aparece en el otro.
     El anfitrión guarda el progreso (es su crucigrama); el invitado no toca su partida guardada. */
  let equipo=null;
  const foto=()=>({letras:{...datos.letras},ayudas:[...datos.ayudas],revisadas:[...datos.revisadas]});
  function enviarCambios(){
    if(!equipo||equipo.aplicando)return;const ant=equipo.visto,cambios={};
    for(const k of new Set([...Object.keys(ant.letras),...Object.keys(datos.letras)]))if((ant.letras[k]||"")!==(datos.letras[k]||""))cambios[k]=datos.letras[k]||"";
    const ay=datos.ayudas.filter(k=>!ant.ayudas.includes(k)),rv=datos.revisadas.filter(k=>!ant.revisadas.includes(k));
    equipo.visto=foto();
    const t={};for(const k of Object.keys(cambios)){equipo.ts[k]=++equipo.reloj;t[k]=equipo.ts[k];}
    if(Object.keys(cambios).length||ay.length||rv.length)Duelo.enviarProgreso({tipo:"pc-cambios",n:++equipo.n,id:datos.actual,cambios,t,ayudas:ay,revisadas:rv});
  }
  function recibirCambios(p){
    if(!equipo||!raiz||!p)return;
    if(p.tipo==="pc-sync"){recibirSync(p);return;}
    if(p.tipo!=="pc-cambios"||p.id!==datos.actual)return;
    equipo.aplicando=true;
    for(const [k,l] of Object.entries(p.cambios||{})){if(!celdas.has(k)||datos.ayudas.includes(k))continue;
      const rt=Number(p.t&&p.t[k])||0;if(rt&&!gana(rt,k))continue;if(rt){equipo.ts[k]=rt;equipo.reloj=Math.max(equipo.reloj,rt);}
      if(l&&/^[A-ZÑА-ЯЁ]$/.test(l))datos.letras[k]=l;else delete datos.letras[k];}
    for(const k of p.ayudas||[])if(celdas.has(k)&&!datos.ayudas.includes(k)){datos.ayudas.push(k);datos.letras[k]=celdas.get(k).letra;}
    for(const k of p.revisadas||[])if(celdas.has(k)&&!datos.revisadas.includes(k))datos.revisadas.push(k);
    equipo.visto=foto();equipo.aplicando=false;
    if(equipo.host)try{localStorage.setItem(claveDatos(),JSON.stringify(datos));}catch(e){}
    pintar();if(terminado())verificarFinal();
  }
  /* Cada casilla lleva un número de versión (reloj de Lamport): gana el cambio más nuevo y,
     si empatan, el del anfitrión. Cada 4 s los dos mandan el crucigrama entero, así lo que se
     perdió por mala señal se recupera solo; si el invitado quedó en otro crucigrama, se pasa al del anfitrión. */
  const gana=(rt,k)=>{const lt=equipo.ts[k]||0;return rt>lt||(rt===lt&&!equipo.host);};
  function sincronizar(){if(!equipo||!raiz)return;try{Duelo.enviarProgreso({tipo:"pc-sync",h:equipo.host?1:0,id:datos.actual,letras:datos.letras,ts:equipo.ts,ayudas:datos.ayudas,revisadas:datos.revisadas});}catch(e){}}
  function recibirSync(p){
    if(p.id!==datos.actual){if(!equipo.host&&p.h&&bancoTodos().some(c=>c.id===p.id)){recibirInicio({tipo:"pc-inicio",id:p.id,letras:p.letras,ayudas:p.ayudas,revisadas:p.revisadas});equipo.ts={...(p.ts||{})};equipo.reloj=Math.max(equipo.reloj,...Object.values(equipo.ts).map(Number).filter(Number.isFinite),0);}return;}
    let cambio=false;equipo.aplicando=true;
    const L=p.letras||{},T=p.ts||{};
    for(const k of new Set([...Object.keys(L),...Object.keys(T)])){
      if(!celdas.has(k)||datos.ayudas.includes(k))continue;
      const rt=Number(T[k])||0,remota=/^[A-ZÑА-ЯЁ]$/.test(L[k]||"")?L[k]:"",local=datos.letras[k]||"";
      if(remota===local)continue;
      if(rt===0&&(equipo.ts[k]||0)===0){if(!(p.h&&!equipo.host))continue;}
      else if(!gana(rt,k))continue;
      if(rt){equipo.ts[k]=rt;equipo.reloj=Math.max(equipo.reloj,rt);}
      if(remota)datos.letras[k]=remota;else delete datos.letras[k];cambio=true;
    }
    for(const k of p.ayudas||[])if(celdas.has(k)&&!datos.ayudas.includes(k)){datos.ayudas.push(k);datos.letras[k]=celdas.get(k).letra;cambio=true;}
    for(const k of p.revisadas||[])if(celdas.has(k)&&!datos.revisadas.includes(k)){datos.revisadas.push(k);cambio=true;}
    equipo.visto=foto();equipo.aplicando=false;
    if(!cambio)return;
    if(equipo.host)try{localStorage.setItem(claveDatos(),JSON.stringify(datos));}catch(e){}
    pintar();if(terminado())verificarFinal();
  }
  function enviarInicio(){equipo.ts={};try{Duelo.guardarPartida({id:datos.actual});}catch(e){}Duelo.enviarRonda({tipo:"pc-inicio",id:datos.actual,...foto()});equipo.visto=foto();}
  function recibirInicio(d){
    if(!equipo||!raiz||!d||d.tipo!=="pc-inicio"||!bancoTodos().some(c=>c.id===d.id))return;
    raiz.querySelector("#pcFinal")?.close();
    if(!equipo.host)idiomaPC=d.id.startsWith("pc-ru-")?"ru":d.id.startsWith("pc-en-")?"en":d.id.startsWith("pc-gen-")?"gen":"es";datos.actual=d.id;datos.letras=d.letras||{};datos.ayudas=d.ayudas||[];datos.revisadas=d.revisadas||[];datos.seleccion=0;equipo.ts={};
    try{Duelo.guardarPartida({id:d.id,invitado:1});}catch(e){}
    equipo.aplicando=true;preparar();equipo.visto=foto();equipo.aplicando=false;pintar();pintarEquipo();
  }
  function pintarEquipo(){
    const b=raiz?.querySelector("#pcEquipoBoton");if(b){b.textContent=equipo?"🤝 Salir":"🤝";b.setAttribute("aria-label",equipo?"Salir del equipo":"Jugar en equipo");}
    if(equipo){Duelo.actualizarBadge("🤝 en equipo");const sig=raiz?.querySelectorAll("#pcSiguiente,#pcSiguienteFinal");sig?.forEach(x=>{x.disabled=!equipo.host;if(!equipo.host)x.textContent="Esperá a "+(((Duelo.rivalActual()||{}).nombre)||"tu compañero");});}
  }
  function iniciarEquipo(){
    if(equipo){salirEquipo();return;}
    if(typeof Duelo==="undefined")return;
    const respaldo=localStorage.getItem(claveDatos()),idiomaRespaldo=idiomaPC;
    Duelo.mostrarLobby("Palabras Cruzadas","cruzadas-colab",{titulo:"Jugar en equipo",sub:"Un crucigrama · Entre los dos",frase:"te invita a completar un crucigrama juntos en",
      detalle:"Creá una sala para completar <b>tu crucigrama</b> entre dos, o unite al de otra persona. Cada letra que pone uno <b>aparece en el otro celular</b>.",
      onListo:soyHost=>{
        if(!raiz)return;document.querySelectorAll(".pf-bienv").forEach(x=>x.remove());raiz.querySelector("#pcAyuda")?.close?.();if(equipo)clearInterval(equipo.sync);equipo={host:soyHost,respaldo,idiomaRespaldo,visto:foto(),aplicando:false,n:0,ts:{},reloj:0};equipo.sync=setInterval(sincronizar,4000);
        Duelo.mostrarBadge();Duelo.activarChat();Duelo.onProgresoRival(recibirCambios);
        Duelo.onRivalSeFue(()=>{mensajeActual=(((Duelo.rivalActual()||{}).nombre)||"Tu compañero")+" salió del equipo.";pintar();});
        if(soyHost)enviarInicio();else Duelo.onRondaRecibida(recibirInicio);
        pintarEquipo();
      }});
  }
  function salirEquipo(){
    const e=equipo;if(e)clearInterval(e.sync);equipo=null;try{Duelo.salir();}catch(err){}
    if(e&&!e.host){idiomaPC=e.idiomaRespaldo||idiomaUI();datos=cargar();if(e.respaldo!=null)try{localStorage.setItem(claveDatos(),e.respaldo);}catch(err){}datos=cargar();preparar();}
    if(raiz){raiz.querySelectorAll("#pcSiguiente,#pcSiguienteFinal").forEach(x=>{x.disabled=false;x.textContent="Siguiente crucigrama";});pintar();pintarEquipo();}
  }
  const completa=p=>p.casillas.every(k=>datos.letras[k]===celdas.get(k).letra);
  const terminado=()=>palabras.length>0&&palabras.every(completa);
  const fija=k=>datos.ayudas.includes(k);
  // Se fija cuando se muestra verde: comprobada o parte de una palabra resuelta.
  const correcta=k=>!!datos.letras[k]&&datos.letras[k]===celdas.get(k)?.letra&&(datos.revisadas.includes(k)||celdas.get(k).palabras.some(i=>completa(palabras[i])));
  const bloqueada=k=>fija(k)||correcta(k);
  const avisoFija=k=>fija(k)?"Esta letra es una ayuda fija y no se puede cambiar.":"Esta letra ya es correcta y no se puede cambiar.";
  function preparar(){
    crucigrama=banco().find(p=>p.id===datos.actual)||banco()[0];if(!crucigrama)return false;
    datos.actual=crucigrama.id;celdas=new Map();
    palabras=crucigrama.palabras.map((p,i)=>{
      const respuesta=normalizar(p.respuesta),casillas=[];
      for(let n=0;n<respuesta.length;n++){
        const f=p.fila+(p.direccion==="V"?n:0),c=p.columna+(p.direccion==="H"?n:0),k=clave(f,c);
        if(!celdas.has(k))celdas.set(k,{fila:f,columna:c,letra:respuesta[n],palabras:[]});
        celdas.get(k).palabras.push(i);casillas.push(k);
      }
      return{...p,respuestaNormal:respuesta,casillas};
    });
    const comienzos=[...new Set(palabras.map(p=>p.casillas[0]))].sort((a,b)=>{const x=celdas.get(a),y=celdas.get(b);return x.fila-y.fila||x.columna-y.columna;});
    palabras.forEach(p=>p.numero=comienzos.indexOf(p.casillas[0])+1);
    datos.letras=Object.fromEntries(Object.entries(datos.letras).filter(([k,l])=>celdas.has(k)&&typeof l==="string"&&/^[A-ZÑА-ЯЁ]$/.test(l)));
    datos.ayudas=[...new Set(datos.ayudas)].filter(k=>celdas.has(k)&&datos.letras[k]===celdas.get(k).letra).slice(0,AYUDAS);
    datos.revisadas=[...new Set(datos.revisadas)].filter(k=>celdas.has(k)&&datos.letras[k]);
    datos.resueltos=[...new Set(datos.resueltos)].filter(id=>banco().some(p=>p.id===id));
    seleccion=datos.seleccion>=0&&datos.seleccion<palabras.length?datos.seleccion:0;
    cursor=palabras[seleccion].casillas.find(k=>!datos.letras[k])||palabras[seleccion].casillas.find(k=>!bloqueada(k))||palabras[seleccion].casillas[0];
    errores=new Set();mensajeActual="";vistaCompleta=false;firmaVista="";guardar();return true;
  }
  const esGrande=()=>crucigrama&&(crucigrama.filas>10||crucigrama.columnas>15);
  function limitesVista(){
    if(!esGrande()||vistaCompleta)return{f:0,c:0,filas:crucigrama.filas,columnas:crucigrama.columnas};
    const marco=raiz.querySelector(".pc-grilla-marco"),foco=celdas.get(cursor);
    const filas=Math.min(crucigrama.filas,Math.max(3,Math.floor((marco.clientHeight-12)/28)));
    const columnas=Math.min(crucigrama.columnas,Math.max(3,Math.floor((marco.clientWidth-12)/28)));
    const anterior=firmaVista.split(",").map(Number);
    // Mantener la grilla quieta mientras la casilla siga dentro de la vista.
    if(anterior.length===4&&anterior[2]===filas&&anterior[3]===columnas&&foco.fila>=anterior[0]&&foco.fila<anterior[0]+filas&&foco.columna>=anterior[1]&&foco.columna<anterior[1]+columnas)return{f:anterior[0],c:anterior[1],filas,columnas};
    return{f:Math.max(0,Math.min(crucigrama.filas-filas,foco.fila-Math.floor(filas/2))),c:Math.max(0,Math.min(crucigrama.columnas-columnas,foco.columna-Math.floor(columnas/2))),filas,columnas};
  }
  const firmaDeVista=v=>[v.f,v.c,v.filas,v.columnas].join(",");
  function ajustarCuadricula(){
    if(!raiz||!crucigrama)return;
    const zona=raiz.querySelector(".pc-grilla-marco"),g=raiz.querySelector("#pcGrilla");if(!zona||!g)return;
    const vista=limitesVista();if(firmaDeVista(vista)!==firmaVista){pintar();return;}
    const ancho=zona.clientWidth,alto=zona.clientHeight;
    const tam=Math.max(1,Math.floor(Math.min((ancho-12-(vista.columnas-1)*2)/vista.columnas,(alto-12-(vista.filas-1)*2)/vista.filas,46)));
    g.style.setProperty("--pc-casilla",tam+"px");g.classList.toggle("pc-mini-mapa",tam<12);
  }
  function ajustarPantalla(){
    if(!raiz)return;
    const vv=window.visualViewport,alto=vv?.height||innerHeight,ancho=vv?.width||innerWidth;
    const shell=raiz.closest(".ext-shell"),juego=raiz.querySelector(".pc-juego");if(!juego)return;
    for(const el of [shell,juego])if(el){el.style.setProperty("--pc-vh",alto+"px");el.style.setProperty("--pc-vy",(vv?.offsetTop||0)+"px");}
    juego.classList.toggle("pc-ancho",ancho>=600&&ancho>alto);
    juego.classList.toggle("pc-bajo",alto<700);juego.classList.toggle("pc-mini",alto<420);
    if(shell)shell.scrollTop=0;
    ajustarCuadricula();
    if(raiz.querySelector("#pcPistas")?.open)pintarPistas();
  }
  function pintarGuia(){
    if(!raiz)return;
    raiz.querySelectorAll(".pc-guia-pagina").forEach((el,i)=>el.hidden=i!==paginaGuia);
    raiz.querySelector("#pcGuiaPagina").textContent="Paso "+(paginaGuia+1)+" de 3";
    raiz.querySelector("#pcGuiaAnterior").disabled=paginaGuia===0;
    raiz.querySelector("#pcGuiaSiguiente").disabled=paginaGuia===2;
  }
  function mostrarGuia(){paginaGuia=0;pintarGuia();raiz.querySelector("#pcAyuda").showModal();}
  function mostrarPistas(){
    direccionPistas=palabras[seleccion].direccion;
    const porPagina=(window.visualViewport?.height||innerHeight)<480?1:3;
    paginaPistas=Math.floor(palabras.filter(p=>p.direccion===direccionPistas).sort((a,b)=>a.numero-b.numero).indexOf(palabras[seleccion])/porPagina);
    pintarPistas();raiz.querySelector("#pcPistas").showModal();
  }
  function pintarPistas(){
    if(!raiz)return;
    const dialogo=raiz.querySelector("#pcPistas");if(!dialogo)return;
    const porPagina=(window.visualViewport?.height||innerHeight)<480?1:3;
    const filtradas=palabras.map((p,i)=>({p,i})).filter(x=>x.p.direccion===direccionPistas).sort((a,b)=>a.p.numero-b.p.numero);
    const paginas=Math.max(1,Math.ceil(filtradas.length/porPagina));paginaPistas=Math.max(0,Math.min(paginaPistas,paginas-1));
    for(const [dir,id] of [["H","pcHorizontales"],["V","pcVerticales"]]){
      const panel=raiz.querySelector("#"+id);panel.replaceChildren();panel.hidden=dir!==direccionPistas;
      raiz.querySelector(dir==="H"?"#pcTabHorizontal":"#pcTabVertical").setAttribute("aria-pressed",String(dir===direccionPistas));
      if(dir!==direccionPistas)continue;
      for(const {p,i} of filtradas.slice(paginaPistas*porPagina,(paginaPistas+1)*porPagina)){
        const b=document.createElement("button");b.type="button";b.className="pc-pista"+(i===seleccion?" pc-elegida":"")+(completa(p)?" pc-lista":"");b.dataset.palabra=i;b.setAttribute("aria-pressed",String(i===seleccion));
        const n=document.createElement("b");n.textContent=p.numero;const t=document.createElement("span");t.textContent=p.pista+(completa(p)?" ✓":"");b.append(n,t);
        b.onclick=()=>{elegir(i);dialogo.close();raiz.querySelector('.pc-celda[data-casilla="'+cursor+'"]').focus({preventScroll:true});};panel.appendChild(b);
      }
    }
    raiz.querySelector("#pcPistasPagina").textContent="Página "+(paginaPistas+1)+" de "+paginas;
    raiz.querySelector("#pcPistasAnterior").disabled=paginaPistas===0;raiz.querySelector("#pcPistasSiguiente").disabled=paginaPistas===paginas-1;
  }

  function estructura(){
    raiz.innerHTML=`<div class="pc-juego">
      <header class="pc-barra"><span class="pc-marca"><img src="assets/palabras-cruzadas/logo-v2.webp" alt="" class="pc-logo"></span><div class="pc-avance"><span id="pcNivel"></span><span id="pcProgreso" role="status"></span></div><button type="button" id="pcPistasBoton" class="pc-menu-boton">Pistas</button><button type="button" id="pcAyudaBoton" class="pc-menu-boton" aria-label="Cómo jugar">Cómo jugar</button><button type="button" id="pcEquipoBoton" class="pc-menu-boton" data-equipo="cruzadas-colab" aria-label="Jugar en equipo">🤝</button></header>
      <div class="pc-contenido"><section class="pc-panel-tablero" aria-label="Crucigrama">
        <p class="pc-instruccion">Tocá una casilla clara y escribí la respuesta.</p>
        <div class="pc-pista-actual"><button type="button" class="pc-flecha" id="pcAnterior" aria-label="Pista anterior">‹<small>Anterior</small></button><div><b id="pcDireccion"></b><p id="pcPista"></p><small id="pcLargo"></small></div><button type="button" class="pc-flecha" id="pcProxima" aria-label="Pista siguiente">›<small>Otra pista</small></button></div>
        <div class="pc-leyenda" role="group" aria-label="Qué significa cada color"><span><i class="pc-muestra-blanca"></i>Sin revisar</span><span><i class="pc-muestra-palabra"></i>Elegida</span><span><i class="pc-muestra-cursor"></i>Escribís</span><span><i class="pc-muestra-bien">✓</i>Correcta</span><span><i class="pc-muestra-mal">×</i>Error</span><span><i class="pc-muestra-ayuda">🔒</i>Fija</span></div>
        <div class="pc-zona-grilla"><div class="pc-vista-controles" hidden><small id="pcVistaEstado"></small><button type="button" id="pcVistaBoton" aria-pressed="false">Ver todo</button></div><div class="pc-grilla-marco"><div id="pcGrilla" class="pc-grilla" role="group" aria-label="Tablero de palabras cruzadas"></div></div></div>
        <div class="pc-seleccion-info"><span id="pcPosicion" role="status" aria-live="polite"></span><button type="button" id="pcCambiarDireccion" hidden>↔ Cambiar dirección</button></div>
        <p id="pcMensaje" class="pc-mensaje" role="status" aria-live="polite"></p>
        <div class="pc-acciones"><button type="button" id="pcComprobar">Comprobar palabra</button><button type="button" id="pcRevelar">Revelar letra (3)</button></div>
        <div id="pcTeclado" class="pc-teclado" aria-label="Teclado del crucigrama"></div>
        <div id="pcContinuar" class="pc-continuar" hidden><button type="button" id="pcVerResultado">Ver resultado</button><button type="button" id="pcSiguiente">Siguiente crucigrama</button></div>
      </section></div>
      <dialog id="pcPistas" class="pc-dialogo pc-dialogo-pistas"><button type="button" class="pc-cerrar" aria-label="Cerrar pistas">×</button><h2>Elegí una pista</h2><div class="pc-pistas-tabs"><button type="button" id="pcTabHorizontal" aria-pressed="true">Horizontales →</button><button type="button" id="pcTabVertical" aria-pressed="false">Verticales ↓</button></div><div class="pc-panel-pistas"><div id="pcHorizontales"></div><div id="pcVerticales" hidden></div></div><div class="pc-paginador"><button type="button" id="pcPistasAnterior">Anterior</button><span id="pcPistasPagina"></span><button type="button" id="pcPistasSiguiente">Siguiente</button></div></dialog>
      <dialog id="pcAyuda" class="pc-dialogo pc-dialogo-guia"><button type="button" class="pc-cerrar" aria-label="Cerrar ayuda">×</button><h2>Así se juega</h2><small id="pcGuiaPagina"></small>
        <section class="pc-guia-pagina"><p>Leé la pista: <b>«Lugar donde vivís»</b> (4 letras). Tocá sus casillas violetas y escribí CASA. El borde violeta muestra dónde va la próxima letra.</p><div class="pc-demo" role="img" aria-label="CASA horizontal comparte la S con SOL vertical. Falta la A en la casilla con borde violeta."><span>C</span><span>A</span><span>S</span><span class="pc-demo-activa"></span><i></i><i></i><span class="pc-demo-cruce">O</span><i></i><i></i><i></i><span class="pc-demo-cruce">L</span><i></i></div><p>Falta la última A de CASA. La S se comparte con SOL.</p></section>
        <section class="pc-guia-pagina" hidden><div class="pc-guia-colores"><p>⬜ <b>Blanco:</b> letra sin comprobar.</p><p>🟪 <b>Violeta:</b> palabra que elegiste.</p><p>🟣 <b>Borde violeta:</b> próxima letra que escribís.</p><p>🟩 <b>Verde ✓:</b> letra correcta, queda fija.</p><p>🟥 <b>Rojo ×:</b> letra incorrecta: tocala y cambiala.</p><p>🔒 <b>Dorado:</b> ayuda fija, no se puede cambiar.</p></div></section>
        <section class="pc-guia-pagina" hidden><p><b>Comprobar palabra</b> revisa las letras escritas.</p><p><b>Revelar letra</b> escribe una por vos. Hay tres ayudas por crucigrama.</p><p><b>Pistas</b> permite elegir otra palabra. En un cruce, usá <b>Cambiar dirección</b>.</p><p>En las grillas grandes, la vista sigue tu casilla. <b>Ver todo</b> muestra el tablero completo.</p><p>Escribí sin tildes ni espacios, conservando la Ñ. La partida se guarda.</p></section>
        <div class="pc-paginador"><button type="button" id="pcGuiaAnterior">Anterior</button><button type="button" id="pcGuiaSiguiente">Siguiente</button><button type="button" class="pc-principal pc-entendido" autofocus>Jugar</button></div></dialog>
      <dialog id="pcFinal" class="pc-dialogo"><button type="button" class="pc-cerrar" aria-label="Ver el tablero">×</button><span class="pc-trofeo" aria-hidden="true">✦</span><h2>¡Crucigrama completo!</h2><p id="pcResumen"></p><button type="button" id="pcSiguienteFinal" class="pc-principal">Siguiente crucigrama</button><button type="button" id="pcRevisar">Ver el tablero</button></dialog>
    </div>`;
    const significados=["Blanco: sin comprobar","Violeta: palabra elegida","Borde violeta: escribís acá","Verde: letra correcta, no se puede cambiar","Rojo: letra incorrecta","Dorado: ayuda fija"];
    raiz.querySelectorAll(".pc-leyenda>span").forEach((el,i)=>{el.title=significados[i];el.setAttribute("aria-label",significados[i]);el.querySelector("i").setAttribute("aria-hidden","true");});
    raiz.querySelector("#pcVistaBoton").onclick=()=>{vistaCompleta=!vistaCompleta;pintar();};
    raiz.querySelector("#pcAyudaBoton").onclick=mostrarGuia;
    raiz.querySelector("#pcAyuda").addEventListener("close",()=>{datos.guiaVista=true;guardar();});
    raiz.querySelectorAll("#pcAyuda .pc-cerrar,#pcAyuda .pc-entendido").forEach(b=>b.onclick=()=>raiz.querySelector("#pcAyuda").close());
    raiz.querySelector("#pcGuiaAnterior").onclick=()=>{paginaGuia=Math.max(0,paginaGuia-1);pintarGuia();};
    raiz.querySelector("#pcGuiaSiguiente").onclick=()=>{paginaGuia=Math.min(2,paginaGuia+1);pintarGuia();};
    raiz.querySelector("#pcPistasBoton").onclick=mostrarPistas;raiz.querySelector("#pcEquipoBoton").onclick=iniciarEquipo;
    raiz.querySelector("#pcPistas .pc-cerrar").onclick=()=>raiz.querySelector("#pcPistas").close();
    raiz.querySelector("#pcTabHorizontal").onclick=()=>{direccionPistas="H";paginaPistas=0;pintarPistas();};
    raiz.querySelector("#pcTabVertical").onclick=()=>{direccionPistas="V";paginaPistas=0;pintarPistas();};
    raiz.querySelector("#pcPistasAnterior").onclick=()=>{paginaPistas--;pintarPistas();};
    raiz.querySelector("#pcPistasSiguiente").onclick=()=>{paginaPistas++;pintarPistas();};
    raiz.querySelector("#pcCambiarDireccion").onclick=()=>{const opts=celdas.get(cursor).palabras;const otra=opts.find(i=>i!==seleccion);if(otra!==undefined)elegir(otra,cursor);};
    raiz.querySelectorAll("#pcFinal .pc-cerrar,#pcRevisar").forEach(b=>b.onclick=()=>raiz.querySelector("#pcFinal").close());
    raiz.querySelector("#pcVerResultado").onclick=mostrarResultado;
    raiz.querySelector("#pcSiguiente").onclick=siguiente;raiz.querySelector("#pcSiguienteFinal").onclick=siguiente;
    raiz.querySelector("#pcAnterior").onclick=()=>elegir((seleccion+palabras.length-1)%palabras.length);
    raiz.querySelector("#pcProxima").onclick=()=>elegir((seleccion+1)%palabras.length);
    raiz.querySelector("#pcComprobar").onclick=comprobar;raiz.querySelector("#pcRevelar").onclick=revelar;
    const teclado=raiz.querySelector("#pcTeclado");
    for(const fila of (idiomaPC==="ru"?["ЙЦУКЕНГШЩЗХ","ФЫВАПРОЛДЖЭ","ЯЧСМИТЬБЮЪЁ"]:["QWERTYUIOP",idiomaPC==="en"?"ASDFGHJKL":"ASDFGHJKLÑ","ZXCVBNM"])){
      const row=document.createElement("div");row.className="pc-teclas";
      for(const letra of fila){const b=document.createElement("button");b.type="button";b.textContent=letra;b.setAttribute("aria-label","Letra "+letra);b.onclick=()=>tecla(letra);row.appendChild(b);}
      if(fila==="ZXCVBNM"||fila==="ЯЧСМИТЬБЮЪЁ"){const b=document.createElement("button");b.type="button";b.textContent="⌫";b.setAttribute("aria-label","Borrar letra");b.onclick=()=>tecla("Backspace");row.appendChild(b);}
      teclado.appendChild(row);
    }
  }
  function elegir(i,k=null){
    if(!raiz)return;vistaCompleta=false;firmaVista="";seleccion=i;cursor=k||palabras[i].casillas.find(x=>!bloqueada(x))||palabras[i].casillas[0];
    mensajeActual="";guardar();pintar();
  }
  function tocar(k){
    const opciones=celdas.get(k).palabras;
    let i=opciones.includes(seleccion)?seleccion:opciones.find(n=>palabras[n].direccion===palabras[seleccion].direccion)??opciones[0];
    if(k===cursor&&opciones.length>1)i=opciones.find(n=>n!==seleccion)??i;
    elegir(i,k);
  }
  function pintar(){
    if(!raiz)return;
    errores=new Set(datos.revisadas.filter(k=>datos.letras[k]&&datos.letras[k]!==celdas.get(k).letra));
    const g=raiz.querySelector("#pcGrilla"),foco=document.activeElement?.classList.contains("pc-celda");
    const controles=raiz.querySelector(".pc-vista-controles");controles.hidden=!esGrande();
    raiz.querySelector("#pcVistaEstado").textContent=vistaCompleta?"Tablero completo":"Vista cercana";
    const botonVista=raiz.querySelector("#pcVistaBoton");botonVista.textContent=vistaCompleta?"Acercar":"Ver todo";botonVista.setAttribute("aria-label",vistaCompleta?"Acercar a la casilla seleccionada":"Ver tablero completo");botonVista.setAttribute("aria-pressed",String(vistaCompleta));
    const vista=limitesVista();firmaVista=firmaDeVista(vista);
    g.dataset.filaInicial=vista.f;g.dataset.columnaInicial=vista.c;g.setAttribute("aria-label",esGrande()&&!vistaCompleta?"Vista cercana de la casilla seleccionada":"Tablero completo de palabras cruzadas");
    g.style.setProperty("--pc-cols",vista.columnas);g.style.setProperty("--pc-filas",vista.filas);g.replaceChildren();
    const seleccionada=palabras[seleccion],ganadas=palabras.filter(completa),verdes=new Set(ganadas.flatMap(p=>p.casillas).concat(datos.revisadas.filter(k=>datos.letras[k]===celdas.get(k).letra)));
    for(let f=vista.f;f<vista.f+vista.filas;f++)for(let c=vista.c;c<vista.c+vista.columnas;c++){
      const k=clave(f,c),celda=celdas.get(k);
      if(!celda){const negro=document.createElement("span");negro.className="pc-negra";negro.setAttribute("aria-hidden","true");g.appendChild(negro);continue;}
      const b=document.createElement("button");b.type="button";b.className="pc-celda"+(seleccionada.casillas.includes(k)?" pc-seleccionada":"")+(cursor===k?" pc-activa":"")+(verdes.has(k)?" pc-correcta":"")+(errores.has(k)?" pc-error":"")+(datos.ayudas.includes(k)?" pc-revelada":"");
      b.dataset.casilla=k;b.tabIndex=cursor===k?0:-1;b.setAttribute("aria-pressed",String(cursor===k));b.setAttribute("aria-invalid",String(errores.has(k)));
      const comienzo=palabras.find(p=>p.casillas[0]===k);
      if(comienzo){const n=document.createElement("small");n.textContent=comienzo.numero;b.appendChild(n);}
      const l=document.createElement("span");l.textContent=datos.letras[k]||"";b.appendChild(l);
      b.setAttribute("aria-label",`Fila ${f+1}, columna ${c+1}: ${datos.letras[k]||"vacía"}${cursor===k?(bloqueada(k)?", seleccionada":", escribís aquí"):""}${datos.ayudas.includes(k)?", ayuda fija, no editable":errores.has(k)?", letra incorrecta":verdes.has(k)?", letra correcta, no editable":""}`);b.onclick=()=>tocar(k);g.appendChild(b);
    }
    if(foco)g.querySelector('[data-casilla="'+cursor+'"]').focus({preventScroll:true});
    raiz.querySelector("#pcNivel").textContent=(window.gyaT?gyaT("Nivel ","Level "):"Nivel ")+(crucigrama.nivel||banco().indexOf(crucigrama)+1)+" · "+(crucigrama.dificultad||"Inicial");
    raiz.querySelector("#pcProgreso").textContent="Resueltas: "+ganadas.length+" / "+palabras.length;
    raiz.querySelector("#pcDireccion").textContent="Pista "+seleccionada.numero+" · "+(seleccionada.direccion==="H"?"Horizontal →":"Vertical ↓");
    raiz.querySelector("#pcPista").textContent=seleccionada.pista;
    const largos=seleccionada.respuesta.split(/\s+/).map(w=>normalizar(w).length);
    raiz.querySelector("#pcLargo").textContent=largos.length>1?largos.join(" + ")+" letras · sin espacio":largos[0]+" letras";
    pintarPistas();
    const posicion=raiz.querySelector("#pcPosicion");
    posicion.textContent=completa(seleccionada)?"✓ Resuelta. Elegí otra pista.":fija(cursor)?"🔒 Ayuda fija. Elegí otra casilla.":correcta(cursor)?"✓ Letra correcta y fija. Elegí otra casilla.":"Borde violeta: "+(seleccionada.casillas.indexOf(cursor)+1)+" de "+seleccionada.casillas.length;
    const cambiar=raiz.querySelector("#pcCambiarDireccion");cambiar.hidden=celdas.get(cursor).palabras.length<2;
    raiz.querySelector("#pcMensaje").textContent=mensajeActual;raiz.querySelector("#pcMensaje").hidden=!mensajeActual;
    const fin=terminado();raiz.querySelector("#pcRevelar").textContent="Revelar letra ("+(AYUDAS-datos.ayudas.length)+")";
    raiz.querySelector("#pcRevelar").disabled=fin||completa(seleccionada)||datos.ayudas.length>=AYUDAS;raiz.querySelector("#pcComprobar").disabled=fin;
    raiz.querySelectorAll("#pcTeclado button").forEach(b=>b.disabled=fin);
    raiz.querySelector("#pcContinuar").hidden=!fin;raiz.querySelector(".pc-juego").classList.toggle("pc-finalizado",fin);
    const ultimo=banco().indexOf(crucigrama)===banco().length-1;
    raiz.querySelector("#pcSiguiente").textContent=ultimo?"Volver a empezar":"Siguiente crucigrama";
    raiz.querySelector("#pcSiguienteFinal").textContent=ultimo?"Volver a empezar":"Siguiente crucigrama";
    ajustarPantalla();
  }
  /* 07/12/2026: «Jugar online» (carrera contra un rival bot): gana el que lo resuelve más rápido. */
  let online=null;
  function duelo(){if(typeof Duelo==="undefined"||!Duelo.carreraBot||equipo)return;
    Duelo.carreraBot("Palabras Cruzadas","cruzadas",()=>{online={t0:Date.now(),ult:-1};Duelo.mostrarBadge();Duelo.actualizarBadge("0/"+palabras.length);
      Duelo.onProgresoRival(p=>Duelo.actualizarBadge((Number(p&&p.hechas)||0)+"/"+(Number(p&&p.total)||palabras.length)));onlineProgreso();});}
  function onlineProgreso(){if(!online||!raiz)return;const h=palabras.filter(completa).length;if(h!==online.ult){online.ult=h;Duelo.enviarProgreso({hechas:h,total:palabras.length});}}
  function verificarFinal(){
    const fin=terminado();
    onlineProgreso();
    if(fin&&online){const seg=Math.round((Date.now()-online.t0)/1000),valor=Math.max(100,1200-seg*2);online=null;
      Duelo.enviarFinal({valor});Duelo.mostrarResultado({valor},{etiqueta:"puntos: más rápido, más puntos ("+Math.floor(seg/60)+":"+String(seg%60).padStart(2,"0")+")",onVolver:()=>{}});}
    if(fin){
      window.GYAAds?.complete("palabras-cruzadas",celdas);
      if((!equipo||equipo.host)&&!datos.resueltos.includes(crucigrama.id)){datos.resueltos.push(crucigrama.id);datos.total++;guardar();}
      pintar();mostrarResultado();if(typeof bip==="function")bip(900,.1);
    }
  }
  function avanzar(){
    const lista=palabras[seleccion].casillas,pos=lista.indexOf(cursor);
    const siguiente=lista.find((k,i)=>i>pos&&!bloqueada(k));if(siguiente)cursor=siguiente;
  }
  function tecla(valor){
    if(!raiz||raiz.querySelector("dialog[open]")||terminado())return false;
    if(valor==="Backspace"||valor==="Delete"||normalizar(valor).length===1)vistaCompleta=false;
    if(valor==="Enter"){const siguientes=palabras.map((_,i)=>(seleccion+i+1)%palabras.length);elegir(siguientes.find(i=>!completa(palabras[i]))??seleccion);return true;}
    if(valor===" "){const opts=celdas.get(cursor).palabras;if(opts.length>1)elegir(opts.find(i=>i!==seleccion),cursor);return true;}
    if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(valor)){
      const df=valor==="ArrowDown"?1:valor==="ArrowUp"?-1:0,dc=valor==="ArrowRight"?1:valor==="ArrowLeft"?-1:0;
      let {fila:f,columna:c}=celdas.get(cursor);
      while((f+=df)>=0&&f<crucigrama.filas&&(c+=dc)>=0&&c<crucigrama.columnas){const k=clave(f,c);if(celdas.has(k)){const opts=celdas.get(k).palabras;elegir(opts.find(i=>palabras[i].direccion===(df?"V":"H"))??opts[0],k);break;}}
      return true;
    }
    if(valor==="Backspace"||valor==="Delete"){
      if(bloqueada(cursor)){mensajeActual=avisoFija(cursor);pintar();return true;}
      if(datos.letras[cursor])delete datos.letras[cursor];
      else if(valor==="Backspace"){const lista=palabras[seleccion].casillas;for(let i=lista.indexOf(cursor)-1;i>=0;i--)if(!bloqueada(lista[i])){cursor=lista[i];delete datos.letras[cursor];break;}}
      datos.revisadas=datos.revisadas.filter(k=>k!==cursor);errores.delete(cursor);mensajeActual="";guardar();pintar();return true;
    }
    const letra=normalizar(valor);if(letra.length!==1||valor.length!==1)return false;
    if(bloqueada(cursor)){mensajeActual=avisoFija(cursor);pintar();return true;}
    datos.letras[cursor]=letra;datos.revisadas=datos.revisadas.filter(k=>k!==cursor);errores.delete(cursor);mensajeActual="";avanzar();guardar();pintar();verificarFinal();return true;
  }
  function comprobar(){
    const p=palabras[seleccion],escritas=p.casillas.filter(k=>datos.letras[k]),malas=escritas.filter(k=>datos.letras[k]!==celdas.get(k).letra),vacias=p.casillas.filter(k=>!datos.letras[k]);
    datos.revisadas=[...new Set(datos.revisadas.concat(escritas))];
    const buenas=escritas.length-malas.length;
    if(esGrande()&&(malas.length||vacias.length)){cursor=malas[0]||vacias[0];vistaCompleta=false;}
    mensajeActual=malas.length?buenas+(buenas===1?" correcta · ":" correctas · ")+malas.length+(malas.length===1?" incorrecta. ":" incorrectas. ")+"Tocá una roja para cambiarla.":vacias.length?(escritas.length===0?"Tocá la casilla con borde violeta y escribí la respuesta.":vacias.length===1?"Falta una letra para completar esta palabra.":"Faltan "+vacias.length+" letras para completar esta palabra."):"¡Palabra correcta! Elegí otra pista para seguir.";
    guardar();pintar();
  }
  function revelar(){
    if(terminado()||completa(palabras[seleccion])||datos.ayudas.length>=AYUDAS)return;
    const lista=palabras[seleccion].casillas;
    const k=datos.letras[cursor]!==celdas.get(cursor).letra?cursor:lista.find(x=>datos.letras[x]!==celdas.get(x).letra);if(!k)return;
    datos.letras[k]=celdas.get(k).letra;datos.ayudas.push(k);datos.revisadas=datos.revisadas.filter(x=>x!==k);
    const pos=lista.indexOf(k);cursor=lista.find((x,i)=>i>pos&&!bloqueada(x)&&datos.letras[x]!==celdas.get(x).letra)||lista.find(x=>!bloqueada(x)&&datos.letras[x]!==celdas.get(x).letra)||k;
    mensajeActual="Mostramos una letra dorada con 🔒. Seguí en la casilla con borde violeta.";
    guardar();pintar();verificarFinal();
  }
  function mostrarResultado(){
    if(!raiz||!terminado())return;
    raiz.querySelector("#pcResumen").textContent=gyaT("Resolviste las ","You solved all ")+palabras.length+gyaT(" palabras de «"," words in “")+crucigrama.titulo+gyaT("»","”")+(datos.ayudas.length?gyaT(" con "," with ")+datos.ayudas.length+(datos.ayudas.length===1?gyaT(" letra de ayuda."," revealed letter."):gyaT(" letras de ayuda."," revealed letters.")):gyaT(" sin revelar letras. ¡Bien ahí!"," without revealing letters. Well done!"));
    const d=raiz.querySelector("#pcFinal");
    if(window.CompartirResultado&&!d.querySelector(".cr-boton")){const ref=d.querySelector("#pcRevisar");ref.before(CompartirResultado.boton(()=>({juego:"Palabras Cruzadas",logo:"assets/palabras-cruzadas/logo-v2.webp",archivo:"palabras-cruzadas",
      titulo:"¡CRUCIGRAMA COMPLETO!",sub:"«"+crucigrama.titulo+"»",
      cifras:[["📝",palabras.length,"palabras"],["💡",datos.ayudas.length,datos.ayudas.length===1?"ayuda":"ayudas"],["🏆",(datos.resueltos||[]).length||1,"resueltos"]],
      captura:{el:raiz.querySelector(".pc-grilla"),preparar:(doc,g)=>{
        /* Crucigrama armado y completo (aunque en el juego se esté viendo de cerca): todas las casillas con su letra. */
        const cs=[...celdas.values()],f0=Math.min(...cs.map(x=>x.fila)),c0=Math.min(...cs.map(x=>x.columna)),nf=Math.max(...cs.map(x=>x.fila))-f0+1,nc=Math.max(...cs.map(x=>x.columna))-c0+1;
        g.style.setProperty("--pc-cols",nc);g.style.setProperty("--pc-filas",nf);g.replaceChildren();
        for(let f=f0;f<f0+nf;f++)for(let c=c0;c<c0+nc;c++){const k=clave(f,c),celda=celdas.get(k);
          if(!celda){const ne=doc.createElement("span");ne.className="pc-negra";g.appendChild(ne);continue;}
          const b=doc.createElement("button");b.className="pc-celda "+(datos.ayudas.includes(k)?"pc-revelada":"pc-correcta");
          const ini=palabras.find(p=>p.casillas[0]===k);if(ini){const n=doc.createElement("small");n.textContent=ini.numero;b.appendChild(n);}
          const l=doc.createElement("span");l.textContent=celda.letra;b.appendChild(l);g.appendChild(b);}
      }},anchoTablero:640,ladoTitulo:"Las palabras",lado:palabras.length>16?[]:palabras.slice().sort((a,b)=>a.numero-b.numero||(a.direccion<b.direccion?-1:1)).map(p=>({texto:p.numero+(p.direccion==="V"?"↓ ":"→ ")+p.respuesta,estado:"ok"})),
      grilla:{celdas:[...celdas.entries()].map(([k,c])=>({f:c.fila,c:c.columna,letra:c.letra,estado:datos.ayudas.includes(k)?"ayuda":"ok"}))},
      texto:"✏️ Palabras Cruzadas · resolví «"+crucigrama.titulo+"» ("+palabras.length+" palabras"+(datos.ayudas.length?", "+datos.ayudas.length+" ayudas":", sin ayudas")+")."}),"pc-compartir"));}
    if(!d.open)d.showModal();
  }
  function siguiente(){
    if(!terminado())return;
    if(equipo&&!equipo.host)return;
    if(!equipo&&window.Fichas&&!Fichas.usar("palabras-cruzadas",siguiente))return;
    raiz.querySelector("#pcFinal").close();const indice=banco().indexOf(crucigrama),nuevo=(indice+1)%banco().length;
    if(nuevo===0)datos.resueltos=[];
    datos.actual=banco()[nuevo].id;datos.letras={};datos.ayudas=[];datos.revisadas=[];datos.seleccion=0;preparar();pintar();
    if(equipo){enviarInicio();guardar();pintarEquipo();}
  }
  function abrir(contenedor){
    salir();idiomaPC=idiomaUI();datos=cargar();raiz=contenedor;raiz.closest(".ext-shell")?.classList.add("pc-abierta");
    if(!preparar()){raiz.textContent="No se pudo cargar Palabras Cruzadas. Recargá el juego.";return;}
    estructura();pintar();
    window.addEventListener("resize",ajustarPantalla);window.visualViewport?.addEventListener("resize",ajustarPantalla);window.visualViewport?.addEventListener("scroll",ajustarPantalla);
    if(typeof ResizeObserver!=="undefined"){observador=new ResizeObserver(ajustarCuadricula);observador.observe(raiz.querySelector(".pc-grilla-marco"));}
    PantallaFija.bienvenida(raiz.closest("#extContenido")||document.body,{logo:"assets/palabras-cruzadas/logo-v2.webp",alt:"Palabras Cruzadas",dibujo:"assets/palabras-cruzadas/como.webp",sinFija:true,items:[["📝","Leé la <b>pista</b> y tocá sus casillas."],["⌨️","Escribí la respuesta: el <b>borde violeta</b> marca dónde va la letra."],["✅","<b>Comprobar</b> revisa tus letras; tenés 3 ayudas para revelar."],["🏆","Completá todas las palabras para ganar el crucigrama."]]});
  }
  function salir(){
    if(online){online=null;try{Duelo.salir();}catch(e){}}
    if(equipo)salirEquipo();
    document.querySelectorAll(".pf-bienv").forEach(x=>x.remove());
    window.removeEventListener("resize",ajustarPantalla);window.visualViewport?.removeEventListener("resize",ajustarPantalla);window.visualViewport?.removeEventListener("scroll",ajustarPantalla);observador?.disconnect();observador=null;
    if(raiz){const shell=raiz.closest(".ext-shell");shell?.classList.remove("pc-abierta");shell?.style.removeProperty("--pc-vh");shell?.style.removeProperty("--pc-vy");guardar();raiz.querySelectorAll("dialog[open]").forEach(d=>d.close());}
    raiz=null;crucigrama=null;palabras=[];celdas=new Map();
  }
  return{duelo,abrir,salir,tecla,resueltos:()=>datos.total};
})();
