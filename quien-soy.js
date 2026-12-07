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
    PantallaFija.bienvenida(contenedor,{logo:src("logo"),alt:"¿Quién soy?",items:[["📱",gyaT("Ponete el celular en la <b>frente</b> sin mirar la pantalla.","Hold the phone on your <b>forehead</b> without looking at the screen.")],["🗣️",gyaT("Tus amigos te <b>describen</b> la palabra sin decirla.","Your friends <b>describe</b> the word without saying it.")],["👆",gyaT("<b>Un toque</b> si acertaste · <b>dos toques rápidos</b> para pasar.","<b>One tap</b> if you got it · <b>two quick taps</b> to skip.")],["⏱️",gyaT("Adiviná todas las que puedas antes de que se termine el <b>tiempo</b>.","Guess as many as you can before <b>time</b> runs out.")]]});
    ARTE.forEach(n=>{const i=new Image();i.src=src(n);});
    inicio();
  }
  function inicio(){
    const cats=window.QUIEN_SOY_CATEGORIAS||[];
    raiz.innerHTML=`<div class="mg-panel qs-panel">${ico("como","qs-como")}
      <p>${gyaT("Ponete el celular en la frente. Los demás te describen la palabra sin decirla y vos adiviná.","Hold the phone on your forehead. The others describe the word without saying it and you guess.")}</p>
      <div class="qns-nota qs-gestos"><span>${ico("ok")}<span>${gyaT("<b>Un toque</b> en cualquier lado si acertaste","<b>One tap</b> anywhere if you got it")}</span></span><span>${ico("paso")}<span>${gyaT("<b>Dos toques rápidos</b> para pasar","<b>Two quick taps</b> to skip")}</span></span></div>
      <div class="qs-sub">${ico("reloj")} ${gyaT("Tiempo","Time")}</div>
      <div class="qns-rangos" id="qsTiempos">${TIEMPOS.map(t=>`<button type="button" data-t="${t}">${t} s</button>`).join("")}</div>
      <div class="qs-sub">${gyaT("Elegí la categoría para empezar","Pick a category to start")}</div>
      <div class="qs-cats qs-tarjetas">${cats.map(c=>tarjeta(c.id,(gyaEn()?{casa:"Home"}:CORTO)[c.id]||c.nombre)).join("")}${tarjeta("mezcla",gyaT("Mezcla","Mix"))}</div>
      <button type="button" id="qsWpp">💬 ${gyaT("Invitar por WhatsApp","Invite on WhatsApp")}</button>
    </div>`;
    const pintarT=()=>raiz.querySelectorAll("#qsTiempos button").forEach(b=>b.classList.toggle("activo",Number(b.dataset.t)===tiempo));pintarT();
    q("qsTiempos").onclick=e=>{const b=e.target.closest("button[data-t]");if(!b)return;tiempo=Number(b.dataset.t);guardar();pintarT();};
    raiz.querySelector(".qs-cats").onclick=e=>{const b=e.target.closest("button[data-cat]");if(b)empezar(b.dataset.cat);};
    q("qsWpp").onclick=()=>PantallaFija.invitar("quien-soy","¿Quién soy?");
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
      <div class="qs-zona qs-toda"><span>${ico("ok")} ${gyaT("1 toque = ¡Acerté!","1 tap = Got it!")}</span><span>${ico("paso")} ${gyaT("2 toques = Paso","2 taps = Skip")}</span></div>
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
      pal.classList.remove("qns-cuenta");q("qsPie").hidden=true;q("qsJuego").classList.add("en-juego");jugando=true;fin=Date.now()+tiempo*1000;mostrar();reloj();};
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
  function responder(ok){
    if(!jugando||Date.now()<bloqueoToque)return;
    bloqueoToque=Date.now()+250;
    resultados.push({w:palabras[idx],ok});Vistas.marcar("quien_soy",palabras[idx]);idx++;
    const j=q("qsJuego");j.classList.remove("flash-ok","flash-paso");void j.offsetWidth;j.classList.add(ok?"flash-ok":"flash-paso");
    const m=q("qsMarca");m.src=src(ok?"ok":"paso");m.classList.remove("pop");void m.offsetWidth;m.classList.add("pop");
    if(typeof bip==="function"){if(ok){bip(660,.15,"sine",.06);bip(990,.22,"triangle",.04);}}
    if(typeof vibrar==="function")vibrar(ok?30:15);
    mostrar();
  }
  function terminar(){
    clearTimeout(timer);clearTimeout(cuenta);clearTimeout(toqueEspera);toqueEspera=0;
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
  function salir(){clearTimeout(timer);clearTimeout(cuenta);clearTimeout(toqueEspera);toqueEspera=0;if(raiz||jugando)PantallaFija.salir();jugando=false;if(raiz)raiz.remove();raiz=null;}
  return{abrir,salir,mejorPuntaje:()=>{cargar();return mejor;}};
})();
window.QuienSoy=QuienSoy;
