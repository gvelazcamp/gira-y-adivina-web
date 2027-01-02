/* Reloj Mental en el celular (22/12/2026, Gonzalo: «que se pueda jugar en el cel, un ranking de los que
   frenaron en 10 y que puedan jugar contra alguien»). Mismas reglas que el de la tele pero la meta es siempre
   10,00 s: el cronómetro corre a la vista y se tapa (3 s → 1 s según la ronda), 5 rondas, la última vale doble.
   Puntos: 10,00 clavado = 5 ⭐ · perfecto (±0,10) = 3 · muy cerca (±0,40) = 2 · cerca (±1) = 1.
   Modos: online contra un bot con nombre, o 1 vs 1 con un amigo (Duelo, clave «reloj»).
   Ranking mundial «Frenaron justo en 10,00»: los jugadores reales (Supabase gya_ranking, grupo "reloj10",
   logros = veces que clavaron 10,00) junto con jugadores bot (máximo 8, a pedido de Gonzalo). Local en gya_reloj_mental. */
const RelojMental=(()=>{
  const CLAVE="gya_reloj_mental",RK="reloj10",RONDAS=5,VIS=[3000,2500,2000,1500,1000],SC=20000;
  /* 2/1/2027 (Gonzalo: «las 5 rondas quedaron en solo 10 segundos, era algún tiempo más»): cada ronda tiene su meta,
     como en la tele (5-6, 7-8, 10, 12-13 y 15 s), en orden al azar. El ranking mundial sigue contando solo los 10,00 clavados. */
  let META=10000,TOPE=18000;const metasNuevas=()=>[5000+Math.round(Math.random()*10)*100,7000+Math.round(Math.random()*10)*100,10000,12000+Math.round(Math.random()*10)*100,15000].sort(()=>Math.random()-.5);
  const ponerMeta=ms=>{META=ms;TOPE=ms+8000;};const seg=ms=>(ms/1000).toFixed(ms%1000?1:0).replace(".",",");
  const L=(es,en,ru)=>{const r=!!(window.GYA_RU||window.GyaRuMenuActive?.());return r?ru:window.GYA_IDIOMA==="en"?en:(window.gyaPtS?gyaPtS(es):es);};
  const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const bip_=(f,d,t,g)=>{try{if(typeof bip==="function")bip(f,d,t,g);}catch(e){}};
  const fmt=ms=>(Math.max(0,ms||0)/1000).toFixed(2).padStart(5,"0");
  const clavado=ms=>ms!=null&&Math.round(ms/10)===META/10;
  const tierDe=ms=>{if(ms==null)return 5;if(clavado(ms))return 0;const d=Math.round(Math.abs(ms-META)/10)*10;return d<=100?1:d<=400?2:d<=1000?3:4;};
  const PTS=[5,3,2,1,0,0],TC=["#ffd23f","#ffd23f","#3dff8a","#7fd0ff","#ff9a9a","#ff9a9a"];
  const tierTxt=t=>[(META===10000?L("¡10,00 CLAVADO!","10.00 NAILED IT!","10,00 В ТОЧКУ!"):L("¡CLAVADO!","NAILED IT!","В ТОЧКУ!")),L("¡PERFECTO!","PERFECT!","ИДЕАЛЬНО!"),L("¡Muy cerca!","So close!","Очень близко!"),L("Cerca","Close","Близко"),L("Lejos","Too far","Далеко"),L("No apretó","Didn't press","Не нажал")][t];
  /* ---------- Memoria local ---------- */
  let st={aciertos:0,partidas:0,mejor:0,mejorMs:null};
  try{const d=JSON.parse(localStorage.getItem(CLAVE));if(d&&typeof d==="object")st={...st,...d};}catch(e){}
  const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(st));}catch(e){}};
  const miNombre=()=>{try{return String((typeof perfil!=="undefined"&&perfil&&perfil.nombre)||localStorage.getItem("gya_nombre")||"").trim().slice(0,40);}catch(e){return"";}};
  const miPais=()=>{try{return String((typeof perfil!=="undefined"&&perfil&&perfil.pais)||localStorage.getItem("gya_pais")||"");}catch(e){return"";}};
  const bandera=p=>{p=String(p||"").trim();const l=p.toLowerCase();if(l==="argentina")return"🇦🇷";if(l==="uruguay")return"🇺🇾";
    if(/^[a-z]{2}$/i.test(p))return String.fromCodePoint(...[...p.toUpperCase()].map(c=>0x1F1E6+c.charCodeAt(0)-65));return"🌎";};
  /* ---------- Ranking ---------- */
  const BOTS=[["Mati_10","ar",8],["Sofi.uy","uy",7],["Lucas R.","ar",7],["Valen","uy",6],["Cami Gómez","ar",6],["Tomás","cl",5],["Agus","ar",5],["Jenny","us",5],
    ["Nico P.","uy",4],["Mica","ar",4],["Diego_77","pe",4],["Flor","uy",4],["Santi","co",3],["Juli","ar",3],["Mike","us",3],["Pato","uy",3],["Ana López","mx",3],
    ["Bruno","py",2],["Rodri","ar",2],["Lu","uy",2],["Emma","us",2],["Joaco","ar",2],["Caro","bo",2],["Fede","uy",1],["Ramiro","ec",1],["Dani","ve",1],["Ximena","pe",1],["Leo","ar",1]];
  let remotos=null,cargandoRk=false;
  const supa=()=>{try{return typeof obtenerSupa==="function"?obtenerSupa():null;}catch(e){return null;}};
  async function subirRanking(){const n=miNombre(),s=supa();if(!n||!s||!st.aciertos)return;
    try{await s.from("gya_ranking").upsert({grupo:RK,apodo:n,monedas_totales:0,ciudades_ganadas:st.partidas||0,mejor_racha:st.mejor||0,logros:st.aciertos,
      avatar:(typeof perfil!=="undefined"&&perfil&&perfil.avatar)||null,estado_juego:{pais:miPais()},actualizado_en:new Date().toISOString()},{onConflict:"grupo,apodo"});}catch(e){}}
  async function bajarRanking(){const s=supa();if(!s||cargandoRk)return;cargandoRk=true;
    try{const c=new AbortController(),t=setTimeout(()=>c.abort(),6000);
      const r=await s.from("gya_ranking").select("apodo,logros,estado_juego").eq("grupo",RK).gt("logros",0).order("logros",{ascending:false}).limit(60).abortSignal(c.signal);clearTimeout(t);
      if(r&&Array.isArray(r.data))remotos=r.data.map(x=>({n:String(x.apodo||"").slice(0,24),p:(x.estado_juego&&x.estado_juego.pais)||"",a:Number(x.logros)||0}));}catch(e){}
    cargandoRk=false;}
  function filasRanking(){const m=new Map(),yo=miNombre();
    BOTS.forEach(([n,p,a])=>m.set(n.toLowerCase(),{n,p,a}));
    (remotos||[]).forEach(x=>{if(x.n)m.set(x.n.toLowerCase(),x);});
    if(yo&&st.aciertos)m.set(yo.toLowerCase(),{n:yo,p:miPais(),a:st.aciertos,yo:true});
    else if(yo&&m.has(yo.toLowerCase()))m.get(yo.toLowerCase()).yo=true;
    return[...m.values()].sort((x,y)=>y.a-x.a||(y.yo?1:0)-(x.yo?1:0)||x.n.localeCompare(y.n));}
  /* ---------- Estilos ---------- */
  function css(){if(document.getElementById("rmCss"))return;const s=document.createElement("style");s.id="rmCss";s.textContent=`
.rm{max-width:520px;margin:0 auto;padding:10px 12px 24px;color:#fff;font-family:'Outfit',system-ui,sans-serif;text-align:center}
.rm h2{margin:6px 0 2px;font-size:1.7rem;color:#ffd23f}.rm .rm-sub{opacity:.85;margin:0 0 12px;font-size:.95rem}
.rm-logo{width:150px;max-width:44vw;display:block;margin:6px auto}
.rm-btn{display:block;width:100%;margin:9px 0;padding:14px 12px;border-radius:16px;border:0;font:800 1.05rem 'Outfit',system-ui,sans-serif;color:#fff;background:#ffffff14;border:1px solid #ffffff30;cursor:pointer}
.rm-btn.oro{background:linear-gradient(180deg,#ffcf3a,#e59a00);color:#2a1600;border:0;box-shadow:0 5px 0 #8a5a00}
.rm-btn.rosa{background:linear-gradient(180deg,#ff4f9a,#d41f6e);border:0;box-shadow:0 5px 0 #7a0f3d}
.rm-stats{display:flex;gap:8px;justify-content:center;margin:10px 0}.rm-stats div{flex:1;background:#ffffff10;border:1px solid #ffffff22;border-radius:14px;padding:8px 4px}
.rm-stats b{display:block;font-size:1.35rem;color:#ffd23f}.rm-stats small{opacity:.8;font-size:.75rem}
.rm-cab{display:flex;justify-content:space-between;align-items:center;font-weight:800;margin:4px 2px 6px;font-size:.95rem}
.rm-cv{width:min(84vw,340px);aspect-ratio:1;display:block;margin:0 auto}
.rm-dos{display:flex;gap:8px;justify-content:center}.rm-dos>div{flex:1;min-width:0;max-width:240px}.rm-cv2{width:100%;aspect-ratio:1;display:block}
.rm-nom{display:inline-block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:3px 12px;border-radius:999px;font-weight:900;font-size:.9rem;margin-bottom:2px}
.rm-msg{min-height:2.6em;margin:6px 0;font-weight:800;font-size:1.05rem}
.rm-ya{display:block;width:min(62vw,210px);aspect-ratio:1;margin:6px auto;border-radius:50%;border:7px solid #fff;background:radial-gradient(circle at 35% 30%,#ff8a7a,#d62d20);color:#fff;font:900 2.1rem system-ui;box-shadow:0 9px 0 #7a1810;cursor:pointer;-webkit-user-select:none;user-select:none}
.rm-ya:disabled{background:#3b2a55;border-color:#ffffff40;box-shadow:0 9px 0 #1d1330;color:#ffffffa0}
.rm-res{background:#06102ee6;border:3px solid #ffd23f;border-radius:18px;padding:10px;margin:6px 0}
.rm-res2{margin:4px 0 8px}.rm-quien{font-weight:900;font-size:1.15rem;margin:0 0 8px;color:#fff}
.rm-col{position:relative;background:#06102ee6;border:3px solid var(--tc);border-radius:16px;padding:10px 6px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;box-shadow:inset 0 0 0 1px #ffffff14}
.rm-col.gana{box-shadow:0 0 16px var(--tc),inset 0 0 0 1px #ffffff22}
.rm-corona{position:absolute;top:-16px;left:50%;transform:translateX(-50%);font-size:1.3rem}
.rm-tiempo{font:800 1.75rem/1 ui-monospace,Consolas,monospace;color:#fff;letter-spacing:1px}
.rm-dif{font:700 .85rem ui-monospace,Consolas,monospace;opacity:.8}
.rm-chip{background:var(--tc);color:#0b1030;font-weight:900;font-size:.8rem;padding:3px 10px;border-radius:999px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rm-gan{font-weight:900;font-size:1rem;color:#ffd23f}
.rm-res .rm-t{font-size:1.35rem;font-weight:900}.rm-res .rm-d{font:800 2rem ui-monospace,Consolas,monospace}
.rm-rk{list-style:none;padding:0;margin:8px 0;text-align:left}.rm-rk li{display:flex;align-items:center;gap:8px;padding:9px 10px;margin:5px 0;border-radius:12px;background:#ffffff0e;border:1px solid #ffffff1c}
.rm-rk li.yo{background:#ffd23f22;border-color:#ffd23f}.rm-rk .p{width:2.1em;text-align:center;font-weight:900}.rm-rk .n{flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rm-rk .a{font-weight:900;color:#ffd23f}
.rm-pop{position:fixed;inset:0;z-index:100000;display:grid;place-items:center;background:#0a0418d9;padding:16px;animation:rmIn .25s ease}
.rm-pop-c{position:relative;max-width:360px;width:100%;background:linear-gradient(180deg,#2b1250,#160b2e);border:3px solid #ffd23f;border-radius:24px;padding:22px 18px;text-align:center;color:#fff;box-shadow:0 0 50px #ffd23f66;animation:rmPop .5s cubic-bezier(.2,1.6,.4,1)}
.rm-pop-c .big{font:900 3.2rem ui-monospace,Consolas,monospace;color:#ffd23f;text-shadow:0 0 18px #ffd23f}
.rm-pop-c h3{margin:6px 0;font-size:1.6rem;color:#fff}.rm-pop-c p{margin:6px 0;font-size:1rem}
.rm-pop-c .pos{display:inline-block;margin:8px 0;padding:8px 14px;border-radius:14px;background:#ffd23f22;border:1px solid #ffd23f;font-weight:900;color:#ffd23f}
.rm-conf{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:100001}.rm-conf i{position:absolute;top:-12px;width:9px;height:14px;border-radius:2px;animation:rmCae linear forwards}
@keyframes rmCae{to{transform:translateY(110vh) rotate(720deg)}}@keyframes rmIn{from{opacity:0}}@keyframes rmPop{from{transform:scale(.4);opacity:0}}
.rm-flash{animation:rmFlash .9s ease 2}@keyframes rmFlash{50%{transform:scale(1.08);filter:brightness(1.5)}}`;document.head.appendChild(s);}
  /* ---------- Cronómetro ---------- */
  function cronometro(cv,o){const x=cv.getContext("2d"),W=cv.width,CX=W/2,CY=W/2+18,RR=W*.36,ang=t=>-Math.PI/2+2*Math.PI*Math.min(Math.max(t,0),SC)/SC;
    x.clearRect(0,0,W,W);const rr=(X,Y,w,h,r,f,s,lw)=>{x.beginPath();if(x.roundRect)x.roundRect(X,Y,w,h,r);else x.rect(X,Y,w,h);if(f){x.fillStyle=f;x.fill();}if(s){x.strokeStyle=s;x.lineWidth=lw||3;x.stroke();}};
    const tx=(t,X,Y,sz,c)=>{x.font="900 "+sz+"px system-ui,sans-serif";x.textAlign="center";x.textBaseline="middle";x.lineWidth=Math.max(3,sz/7);x.strokeStyle="#06102e";x.strokeText(t,X,Y);x.fillStyle=c;x.fillText(t,X,Y);};
    rr(CX-18,CY-RR-48,36,34,6,"#c9a23a","#4a3008",3);rr(CX-36,CY-RR-64,72,22,11,"#ffd86b","#4a3008",3);
    for(const s of[-1,1]){x.save();x.translate(CX,CY);x.rotate(s*Math.PI/4);rr(-12,-RR-38,24,24,5,"#c9a23a","#4a3008",3);x.restore();}
    x.beginPath();x.arc(CX,CY,RR+18,0,7);const gb=x.createLinearGradient(CX-RR,CY-RR,CX+RR,CY+RR);gb.addColorStop(0,"#fff3c4");gb.addColorStop(.45,"#e3ad33");gb.addColorStop(1,"#7a5212");x.fillStyle=gb;x.fill();x.lineWidth=4;x.strokeStyle="#3d2806";x.stroke();
    x.beginPath();x.arc(CX,CY,RR,0,7);const gf=x.createRadialGradient(CX,CY-RR*.35,RR*.1,CX,CY,RR);gf.addColorStop(0,"#1b3a8c");gf.addColorStop(1,"#050c2a");x.fillStyle=gf;x.fill();
    const band=RR*.12,arc=(a,b,c)=>{x.beginPath();x.arc(CX,CY,RR-band/2-2,ang(a),ang(b));x.lineWidth=band;x.strokeStyle=c;x.stroke();};
    arc(META-1000,META+1000,"#7fd0ff40");arc(META-400,META+400,"#3dff8a90");arc(META-100,META+100,"#ffd23f");
    for(let i=0;i<100;i++){const a=-Math.PI/2+i/100*2*Math.PI,m=i%25===0?3:i%5===0?2:1,l=m===3?RR*.17:m===2?RR*.11:RR*.05;
      x.beginPath();x.moveTo(CX+Math.cos(a)*(RR-3),CY+Math.sin(a)*(RR-3));x.lineTo(CX+Math.cos(a)*(RR-3-l),CY+Math.sin(a)*(RR-3-l));x.lineWidth=m===3?4:m===2?3:1.5;x.strokeStyle=m>1?"#fff":"#ffffff80";x.stroke();}
    [0,5,10,15].forEach(s=>{const a=ang(s*1000);tx(String(s),CX+Math.cos(a)*RR*.66,CY+Math.sin(a)*RR*.66,RR*.16,"#ffffffd0");});
    if(o.tapa<1){x.save();x.globalAlpha=1-o.tapa;x.translate(CX,CY);x.rotate(ang(o.tH)+Math.PI/2);x.lineCap="round";x.beginPath();x.moveTo(0,RR*.2);x.lineTo(0,-RR*.84);x.lineWidth=RR*.05;x.strokeStyle="#ff3b30";x.stroke();x.restore();}
    /* El visor va arriba de la aguja, para que el número se lea siempre. */
    rr(CX-RR*.46,CY+RR*.2,RR*.92,RR*.3,10,"#020617","#3fa0ff88",2);
    x.save();x.font="800 "+Math.round(RR*.22)+"px ui-monospace,Consolas,monospace";x.textAlign="center";x.textBaseline="middle";x.shadowColor=o.digC;x.shadowBlur=10;x.fillStyle=o.digC;x.fillText(o.dig,CX,CY+RR*.35);x.restore();
    if(o.tapa>0){x.save();x.globalAlpha=o.tapa;x.beginPath();x.arc(CX,CY,RR-band-4,0,7);const gc=x.createRadialGradient(CX,CY,8,CX,CY,RR);gc.addColorStop(0,"#43228a");gc.addColorStop(1,"#140b3a");x.fillStyle=gc;x.fill();
      tx("?",CX,CY+RR*.08,RR*.95*(1+Math.sin(performance.now()/240)*.07),"#ffd23f");x.restore();}
    tx("🎯 "+seg(META)+" s",CX,CY-RR*.33,RR*.16,"#ffd23f");
    x.beginPath();x.arc(CX,CY,RR*.075,0,7);x.fillStyle="#ffd86b";x.fill();x.lineWidth=2;x.strokeStyle="#4a3008";x.stroke();
    if(o.big){x.save();x.beginPath();x.arc(CX,CY,RR-band-4,0,7);x.fillStyle="#050c2acc";x.fill();tx(o.big,CX,CY+RR*.06,RR*.95,"#fff");x.restore();}
    (o.flags||[]).forEach((f,k,arr)=>{const a0=ang(f.ms),prev=k?arr[k-1]._a:-1e9,D=44/(RR+40),a=Math.max(a0,prev+D);f._a=a;const r2=RR+40,fx=CX+Math.cos(a)*r2,fy=CY+Math.sin(a)*r2;
      x.beginPath();x.moveTo(CX+Math.cos(a0)*(RR+14),CY+Math.sin(a0)*(RR+14));x.lineTo(fx,fy);x.lineWidth=3;x.strokeStyle="#fff";x.stroke();
      x.beginPath();x.arc(fx,fy,19,0,7);x.fillStyle=f.c;x.fill();x.lineWidth=3;x.strokeStyle="#fff";x.stroke();tx(f.l,fx,fy+1,20,"#fff");});
  }
  /* ---------- Pantallas ---------- */
  let raiz=null,raf=0,g=null;
  const parar=()=>{cancelAnimationFrame(raf);raf=0;};
  /* 22/12/2026 (Gonzalo): suena la música del Pool Bar mientras está abierto el juego (pausa sola durante el anuncio). */
  let mus=null;const musVis=()=>{if(document.visibilityState==="hidden")musStop();else if(raiz)musPlay();};
  function musPlay(){try{if(typeof sonidoPermitido==="function"&&!sonidoPermitido())return;if(!mus){mus=new Audio("assets/pool/musica.mp3");mus.loop=true;mus.volume=.3;}if(mus.paused)mus.play().catch(()=>{});}catch(e){}}
  function musStop(){try{if(mus&&!mus.paused)mus.pause();}catch(e){}}
  function abrir(cont){css();parar();raiz=cont;g=null;menu();musPlay();document.removeEventListener("visibilitychange",musVis);document.addEventListener("visibilitychange",musVis);bajarRanking().then(()=>{if(raiz&&raiz.querySelector("[data-rm-top]"))pintarTop();});}
  function menu(){parar();g=null;if(!raiz)return;
    raiz.innerHTML='<div class="rm"><img class="rm-logo" src="assets/reloj-tv/logo.svg" alt=""><h2>⏱️ '+L("Reloj Mental","Mental Clock","Часы в голове")+'</h2>'+
      '<p class="rm-sub">'+L("El cronómetro corre a la vista y se tapa. Contá en tu cabeza y frená justo en el tiempo de la ronda: <b>entre 5 y 15 segundos</b>.","The stopwatch runs in plain sight and then gets covered. Count in your head and stop it right at the round's time: <b>between 5 and 15 seconds</b>.","Секундомер идёт на виду, а потом закрывается. Считай про себя и останови ровно на времени раунда: <b>от 5 до 15 секунд</b>.")+'</p>'+
      '<div class="rm-stats"><div><b>'+st.aciertos+'</b><small>🎯 '+L("Veces en 10,00","Times at 10.00","Раз на 10,00")+'</small></div><div><b>'+(st.mejorMs!=null?fmt(st.mejorMs):"--.--")+'</b><small>'+L("Tu más cerca","Your closest","Ближе всего")+'</small></div><div><b>'+st.mejor+'</b><small>⭐ '+L("Récord","Best","Рекорд")+'</small></div></div>'+
      '<button type="button" class="rm-btn oro" data-rm="solo">▶ '+L("Jugar online","Play online","Играть онлайн")+'</button>'+
      '<button type="button" class="rm-btn rosa" data-rm="duelo">👥 '+L("Jugar contra un amigo","Play against a friend","Играть против друга")+'</button>'+
      '<button type="button" class="rm-btn" data-rm="rk">🏆 '+L("Ranking mundial","World ranking","Мировой рейтинг")+'</button>'+
      '<div data-rm-top></div>'+
      '<p class="rm-sub" style="margin-top:14px;font-size:.85rem">'+L("5 rondas con tiempos distintos · cada vez se ve menos · la última vale doble.<br>Clavado = 5 ⭐ · ±0,10 = 3 · ±0,40 = 2 · ±1 = 1 · el ranking mundial cuenta los 10,00 clavados","5 rounds with different times · less time in sight each round · the last one counts double.<br>Nailed = 5 ⭐ · ±0.10 = 3 · ±0.40 = 2 · ±1 = 1 · the world ranking counts 10.00 nailed","5 раундов с разным временем · каждый раз видно меньше · последний — очки x2.<br>В точку = 5 ⭐ · ±0,10 = 3 · ±0,40 = 2 · ±1 = 1 · мировой рейтинг считает ровно 10,00")+'</p></div>';
    raiz.querySelector('[data-rm="solo"]').onclick=()=>empezar("solo");
    raiz.querySelector('[data-rm="duelo"]').onclick=iniciarDuelo;raiz.onpointerdown=musPlay;
    raiz.querySelector('[data-rm="rk"]').onclick=ranking;
    pintarTop();}
  function filaHtml(f,i){return'<li class="'+(f.yo?"yo":"")+'"><span class="p">'+(i<3?["🥇","🥈","🥉"][i]:(i+1))+'</span><span>'+bandera(f.p)+'</span><span class="n" data-no-ru>'+esc(f.n)+(f.yo?" · "+L("Vos","You","Ты"):"")+'</span><span class="a">🎯 '+f.a+'</span></li>';}
  function pintarTop(){const el=raiz&&raiz.querySelector("[data-rm-top]");if(!el)return;const f=filasRanking();
    el.innerHTML='<p style="margin:16px 0 0;font-weight:900;color:#ffd23f">🏆 '+L("Frenaron justo en 10,00","Stopped right at 10.00","Остановили ровно на 10,00")+'</p><ul class="rm-rk">'+f.slice(0,5).map(filaHtml).join("")+'</ul>';}
  function ranking(){parar();const f=filasRanking(),yoI=f.findIndex(x=>x.yo);
    raiz.innerHTML='<div class="rm"><h2>🏆 '+L("Ranking mundial","World ranking","Мировой рейтинг")+'</h2><p class="rm-sub">'+L("Personas que frenaron el reloj justo en <b>10,00</b> y cuántas veces lo lograron","People who stopped the clock right at <b>10.00</b> and how many times they did it","Кто остановил часы ровно на <b>10,00</b> и сколько раз")+'</p>'+
      (yoI<0?'<p class="rm-sub">'+L("Todavía no clavaste ningún 10,00. ¡Jugá y aparecé acá!","You haven't nailed a 10.00 yet. Play and show up here!","Ты ещё ни разу не остановил на 10,00. Играй и попади сюда!")+'</p>':"")+
      '<ul class="rm-rk">'+f.slice(0,50).map(filaHtml).join("")+'</ul>'+(yoI>=50?'<ul class="rm-rk">'+filaHtml(f[yoI],yoI)+'</ul>':"")+
      '<button type="button" class="rm-btn oro" data-rm="solo">▶ '+L("Jugar","Play","Играть")+'</button><button type="button" class="rm-btn" data-rm="menu">⟵ '+L("Volver","Back","Назад")+'</button></div>';
    raiz.querySelector('[data-rm="solo"]').onclick=()=>empezar("solo");raiz.querySelector('[data-rm="menu"]').onclick=menu;}
  /* ---------- Partida ----------
     22/12/2026 (Gonzalo: «pantalla partida, ves el reloj de cada uno»): dos relojes lado a lado, el tuyo y el del rival
     (el bot o el amigo). Arrancan juntos; cuando el otro aprieta su reloj se tapa con ✋ (sin mostrar el tiempo, para
     no copiarse) y al final la repetición lleva cada aguja a su tiempo. Contra un amigo las rondas van sincronizadas:
     cada ronda arranca cuando los dos tocaron «Siguiente». */
  function empezar(modo){/* 29/12/2026 (Gonzalo): gasta ⚡ como los demás (solo contra el bot; el duelo con amigo no) */if(modo==="solo"&&window.Fichas&&!Fichas.usar("reloj-mental",()=>empezar(modo)))return;parar();const rv=modo==="duelo"&&typeof Duelo!=="undefined"?(Duelo.rivalActual?.()||{}):{};
    g={modo,metas:(modo==="duelo"&&Array.isArray(window.__rmMetas)&&window.__rmMetas.length===RONDAS)?window.__rmMetas:metasNuevas(),ronda:0,hits:0,fase:"listo",t0:0,hasta:0,tRep:0,ultSeg:-1,tapSon:false,espera:modo==="duelo",reenvio:0,
      yo:{n:L("Vos","You","Ты"),ms:null,pts:0,c:"#e5197c"},riv:{n:modo==="solo"?botRival():String(rv.nombre||L("Tu amigo","Your friend","Друг")).slice(0,14),ms:null,pts:0,ya:false,c:"#2e86de",listo:-1,yaR:{}}};
    raiz.innerHTML='<div class="rm"><div class="rm-cab"><span data-rm-r></span><span data-rm-p></span></div>'+
      '<div class="rm-dos"><div><div class="rm-nom" data-no-ru style="background:#e5197c">'+esc(g.yo.n)+'</div><canvas class="rm-cv2" data-rm-c="yo" width="400" height="400"></canvas></div>'+
      '<div><div class="rm-nom" data-no-ru style="background:#2e86de">'+'<span data-no-ru>'+esc(g.riv.n)+'</span>'+'</div><canvas class="rm-cv2" data-rm-c="riv" width="400" height="400"></canvas></div></div>'+
      '<p class="rm-msg" data-rm-m></p><div data-rm-z></div></div>';
    nuevaRonda();raf=requestAnimationFrame(frame);}
  /* 22/12/2026 (Gonzalo): «no sería la compu, como siempre, que aparezcan bots»: rival con nombre y bandera. */
  function botRival(){if(window.GYA_IDIOMA==="en"&&!window.GYA_RU&&!window.GyaRuMenuActive?.()&&typeof NOMBRES_ONLINE!=="undefined"&&NOMBRES_ONLINE.length){const x=NOMBRES_ONLINE[Math.floor(Math.random()*NOMBRES_ONLINE.length)];return"🇺🇸 "+x.n;}const b=BOTS[Math.floor(Math.random()*BOTS.length)];return bandera(b[1])+" "+b[0];}
  const cpuMs=()=>{if(Math.random()<.035)return META+(Math.random()<.5?-3:3);const sd=380+g.ronda*70,u=Math.random()+Math.random()+Math.random()-1.5;return Math.max(1500,Math.round(META+u*sd*1.4));};
  const mandarD=d=>{try{if(g&&g.modo==="duelo"&&typeof Duelo!=="undefined")Duelo.enviarProgreso({...d,puntos:g.yo.pts,ronda:g.ronda+1});}catch(e){}};
  function nuevaRonda(){ponerMeta(g.metas[g.ronda]||10000);g.fase="listo";g.yo.ms=null;g.riv.ms=g.modo==="solo"?cpuMs():null;g.riv.ya=false;g.ultSeg=-1;g.tapSon=false;
    if(g.modo==="duelo"){g.espera=true;g.hasta=0;g.reenvio=0;}else{g.espera=false;g.hasta=performance.now()+3000;}
    bip_(660,.1,"sine",.05);setTimeout(()=>bip_(880,.14,"triangle",.06),100);zona();cabecera();}
  function cabecera(){if(!g||!raiz)return;const r=raiz.querySelector("[data-rm-r]"),p=raiz.querySelector("[data-rm-p]");if(!r)return;
    r.textContent=(g.ronda===RONDAS-1?"🔥 "+L("FINAL x2","FINAL x2","ФИНАЛ x2"):L("Ronda ","Round ","Раунд ")+(g.ronda+1)+"/"+RONDAS);
    p.innerHTML='<span style="color:#ff7ab8">⭐ '+g.yo.pts+'</span> · <span style="color:#7fc3ff">⭐ '+g.riv.pts+'</span>';}
  /* 22/12/2026 (Gonzalo: «que esté bien alineado y se vea lindo»): una tarjeta debajo de cada reloj, con la misma grilla. */
  function lineaRes(j,gana,pierde){const t=tierDe(j.ms),d=j.ms==null?0:(j.ms-META)/1000,gan=(PTS[t]+(!pierde&&j.ms!=null?2:0))*(g.ronda===RONDAS-1?2:1);
    return'<div class="rm-col'+(gana?" gana":"")+'" style="--tc:'+(pierde?"#c9d3ea":TC[t])+';--jc:'+j.c+'">'+(gana?'<span class="rm-corona">👑</span>':"")+
      '<div class="rm-tiempo">'+(j.ms!=null?fmt(j.ms):"--.--")+'</div>'+
      '<div class="rm-dif">'+(j.ms!=null?(d>=0?"+":"−")+Math.abs(d).toFixed(2)+" s":L("No frenó","Didn't stop","Не остановил"))+'</div>'+
      '<div class="rm-chip">'+tierTxt(t)+'</div><div class="rm-gan">'+(gan?"+"+gan+" ⭐":"0 ⭐")+'</div></div>';}
  function zona(){const z=raiz&&raiz.querySelector("[data-rm-z]");if(!z)return;
    if(g.fase==="listo"||g.fase==="corre"){const on=g.fase==="corre"&&g.yo.ms==null;z.innerHTML='<button type="button" class="rm-ya" '+(on?"":"disabled")+'>'+(on?L("¡YA!","NOW!","СТОП!"):g.fase==="corre"?"✋":"…")+'</button>';
      const b=z.querySelector(".rm-ya");b.onpointerdown=ev=>{ev.preventDefault();if(!g||g.fase!=="corre"||g.yo.ms!=null)return;const now=performance.now(),ts=ev.timeStamp,t=ts>g.t0-50&&ts<=now+50?ts:now;apretar(t-g.t0);};}
    else if(g.fase==="res"){const a=tierDe(g.yo.ms),b=tierDe(g.riv.ms),da=g.yo.ms==null?1e9:Math.abs(g.yo.ms-META),db=g.riv.ms==null?1e9:Math.abs(g.riv.ms-META);
      /* 24/12/2026 (Gonzalo): que diga quién ganó la ronda y los puntos que va sumando cada uno; festeja solo el que gana. */
      const rn=(g.ronda===RONDAS-1?L("Final","Final","Финал"):L("Ronda ","Round ","Раунд ")+(g.ronda+1)+"/"+RONDAS)+": ",
        quien="🏆 "+rn+(da<db?L("ganaste vos","you won","победа твоя"):db<da?L("ganó ","","победил ")+'<span data-no-ru>'+esc(g.riv.n)+'</span>'+L(""," won",""):L("empate","tie","ничья"))+
        '<div style="font-size:.95rem;color:#ffe14d;margin-top:4px">'+L("Vos","You","Ты")+" ⭐ "+g.yo.pts+' · <span data-no-ru>'+esc(g.riv.n)+'</span> ⭐ '+g.riv.pts+'</div>';
      z.innerHTML='<div class="rm-res2'+(a===0&&da<=db?" rm-flash":"")+'"><div class="rm-quien">'+quien+'</div><div class="rm-dos rm-cols">'+lineaRes(g.yo,da<db,db<da)+lineaRes(g.riv,db<da,da<db)+'</div></div>'+
        '<button type="button" class="rm-btn oro" data-rm="sig">'+(g.ronda>=RONDAS-1?L("Ver resultado","See result","Результат"):L("Siguiente ronda ▶","Next round ▶","Следующий раунд ▶"))+'</button>';
      z.querySelector('[data-rm="sig"]').onclick=siguiente;}
    else z.innerHTML="";}
  function apretar(ms){g.yo.ms=Math.round(ms);bip_(520,.06,"sine",.05);try{navigator.vibrate?.(40);}catch(e){}mandarD({k:"ya",r:g.ronda,ms:g.yo.ms});zona();}
  function bonoRonda(){const dY=g.yo.ms==null?1e9:Math.abs(g.yo.ms-META),dR=g.riv.ms==null?1e9:Math.abs(g.riv.ms-META);return{yo:g.yo.ms!=null&&dY<=dR?2:0,riv:g.riv.ms!=null&&dR<=dY?2:0};}
  function terminarRonda(){g.fase="repe";g.tRep=performance.now();g.ultSeg=-1;zona();
    const mul=g.ronda===RONDAS-1?2:1,t=tierDe(g.yo.ms),bo=bonoRonda();/* 24/12/2026 (Gonzalo): ganar la ronda da +2 ⭐ */g.yo.pts+=(PTS[t]+bo.yo)*mul;g.riv.pts+=(PTS[tierDe(g.riv.ms)]+bo.riv)*mul;
    if(t===0&&META===10000){g.hits++;st.aciertos++;guardar();void subirRanking();}
    if(META===10000&&g.yo.ms!=null&&(st.mejorMs==null||Math.abs(g.yo.ms-META)<Math.abs(st.mejorMs-META))){st.mejorMs=g.yo.ms;guardar();}
    mandarD({k:"pts"});}
  function alRival(p){if(!g||g.modo!=="duelo"||!p)return;
    if(p.k==="listo"&&Number.isFinite(+p.r))g.riv.listo=Math.max(g.riv.listo,+p.r);
    if(p.k==="ya"&&Number.isFinite(+p.r))g.riv.yaR[+p.r]=p.ms==null?null:Number(p.ms);}
  /* Popup al clavar 10,00 (22/12/2026, Gonzalo: «que aparezca un popup de felicitaciones y se sume al ranking mundial»). */
  function festejo(){document.querySelector(".rm-pop")?.remove();const f=filasRanking(),i=f.findIndex(x=>x.yo),el=document.createElement("div");el.className="rm-pop";el.setAttribute("role","dialog");
    el.innerHTML='<div class="rm-pop-c"><div style="font-size:3rem">🎯</div><div class="big">10.00</div><h3>'+L("¡FELICITACIONES!","CONGRATULATIONS!","ПОЗДРАВЛЯЕМ!")+'</h3>'+
      '<p>'+L("Frenaste el reloj justo en 10,00. ¡Sumaste un acierto al ranking mundial!","You stopped the clock right at 10.00. You added a hit to the world ranking!","Ты остановил часы ровно на 10,00. Это засчитано в мировой рейтинг!")+'</p>'+
      '<div class="pos">🏆 '+(i>=0?L("Puesto ","Rank ","Место ")+"#"+(i+1)+" · ":"")+"🎯 "+st.aciertos+" "+L(st.aciertos===1?"vez":"veces",st.aciertos===1?"time":"times","раз")+'</div>'+
      '<button type="button" class="rm-btn oro" data-rm="ok">'+L("¡Genial, seguir!","Awesome, continue!","Отлично, дальше!")+'</button></div>';
    const cf=document.createElement("div");cf.className="rm-conf";const col=["#FFC928","#FF4FA3","#3DDC84","#4FC3F7","#B388FF","#FF8A3D"];
    for(let k=0;k<70;k++){const c=document.createElement("i");c.style.left=Math.random()*100+"%";c.style.background=col[k%col.length];c.style.animationDelay=(Math.random()*1.2)+"s";c.style.animationDuration=(2.2+Math.random()*2)+"s";cf.appendChild(c);}
    document.body.append(el,cf);setTimeout(()=>cf.remove(),5500);
    const cerrar=()=>{el.remove();cf.remove();};el.querySelector('[data-rm="ok"]').onclick=cerrar;el.onclick=e=>{if(e.target===el)cerrar();};
    try{navigator.vibrate?.([80,60,160]);}catch(e){}bip_(784,.12,"triangle",.08);setTimeout(()=>bip_(988,.12,"triangle",.08),130);setTimeout(()=>bip_(1319,.35,"sine",.08),260);}
  function siguiente(){if(!g)return;g.ronda++;if(g.ronda>=RONDAS)return final();nuevaRonda();}
  const tRepDe=j=>j.ms!=null?Math.min(SC,j.ms):META;
  function frame(now){if(!g||!raiz||!raiz.isConnected){parar();return;}
    const cvA=raiz.querySelector('[data-rm-c="yo"]'),cvB=raiz.querySelector('[data-rm-c="riv"]');if(!cvA||!cvB){raf=requestAnimationFrame(frame);return;}
    const base=()=>({tH:0,tapa:0,dig:"00.00",digC:"#ffd23f",big:""});let A=base(),B=base(),msg="";
    if(g.fase==="listo"){
      if(g.espera){if(now-g.reenvio>2500){g.reenvio=now;mandarD({k:"listo",r:g.ronda});}
        if(g.riv.listo>=g.ronda){g.espera=false;g.hasta=now+3000;}else{A.big=B.big="⏳";msg=L("Esperando a ","Waiting for ","Ждём: ")+g.riv.n+"…";}}
      if(!g.espera){const s=Math.max(1,Math.ceil((g.hasta-now)/1000));if(s!==g.ultSeg){g.ultSeg=s;bip_(520,.06,"sine",.04);}A.big=B.big=String(s);
        msg=(g.ronda===RONDAS-1?L("¡Última ronda, vale doble! ","Last round, double points! ","Последний раунд, очки x2! "):"")+L("Esta ronda: frená en ","This round: stop at ","В этом раунде: стоп на ")+seg(META)+" s";
        if(now>=g.hasta){g.fase="corre";g.t0=now;g.ultSeg=-1;bip_(880,.18,"triangle",.07);zona();}}}
    else if(g.fase==="corre"){const e=now-g.t0,v=VIS[Math.min(g.ronda,4)];
      if(g.modo==="solo"){if(!g.riv.ya&&e>=g.riv.ms){g.riv.ya=true;bip_(440,.06,"sine",.04);}}
      else if(!g.riv.ya&&g.ronda in g.riv.yaR){g.riv.ya=true;g.riv.ms=g.riv.yaR[g.ronda];bip_(440,.06,"sine",.04);}
      if(g.yo.ms==null&&e>TOPE){g.yo.ms=null;g.yoFuera=true;mandarD({k:"ya",r:g.ronda,ms:null});}
      if(e<v){A.dig=B.dig=fmt(e);A.tH=B.tH=e;msg=L("¡Mirá y contá en tu cabeza!","Watch and count in your head!","Смотри и считай про себя!");const s=Math.floor(e/1000);if(s!==g.ultSeg){g.ultSeg=s;bip_(1000,.05,"sine",.05);}}
      else{A.tapa=B.tapa=Math.min(1,(e-v)/450);A.dig=B.dig="??.??";A.digC=B.digC="#8fb8ff";msg=L("¡Se tapó! Seguí contando y apretá en ","It's covered! Keep counting and press at ","Закрыто! Считай дальше и нажми на ")+seg(META);if(!g.tapSon){g.tapSon=true;bip_(196,.4,"sine",.07);}}
      const yoListo=g.yo.ms!=null||e>TOPE;
      if(g.yo.ms!=null){A.tapa=1;A.big="✋";A.dig="??.??";}
      if(g.riv.ya){B.tapa=1;B.big="✋";B.dig="??.??";}
      if(yoListo&&!g.riv.ya)msg=L("¡Listo! Esperando a ","Done! Waiting for ","Готово! Ждём: ")+g.riv.n+"…";
      if(yoListo&&(g.riv.ya||e>TOPE+5000)){if(!g.riv.ya)g.riv.ms=null;terminarRonda();}}
    else if(g.fase==="repe"){const p=Math.min(1,(now-g.tRep)/1800),ra=tRepDe(g.yo)*p,rb=tRepDe(g.riv)*p;A.tH=ra;A.dig=fmt(ra);B.tH=rb;B.dig=fmt(rb);msg=L("A ver dónde frenó cada uno…","Let's see where everyone stopped…","Смотрим, кто где остановил…");
      const s=Math.floor(Math.max(ra,rb)/1000);if(s!==g.ultSeg){g.ultSeg=s;bip_(1250,.025,"square",.02);}
      if(now-g.tRep>2300){g.fase="res";const t=tierDe(g.yo.ms),dY=g.yo.ms==null?1e9:Math.abs(g.yo.ms-META),dR=g.riv.ms==null?1e9:Math.abs(g.riv.ms-META);if(dY<dR||(t===0&&dY<=dR)){bip_(720,.12,"triangle",.08);setTimeout(()=>bip_(980,.22,"sine",.08),110);if(t===0){setTimeout(()=>{try{sonarSFX("aplausos");}catch(e){}},200);if(META===10000)festejo();}}else if(t>=4)bip_(170,.3,"sawtooth",.05);cabecera();zona();}}
    else if(g.fase==="res"){const a=tRepDe(g.yo),b=tRepDe(g.riv);A.tH=a;A.dig=g.yo.ms!=null?fmt(a):"--.--";const dY=g.yo.ms==null?1e9:Math.abs(g.yo.ms-META),dR=g.riv.ms==null?1e9:Math.abs(g.riv.ms-META);A.digC=dY>dR?"#c9d3ea":TC[tierDe(g.yo.ms)];B.tH=b;B.dig=g.riv.ms!=null?fmt(b):"--.--";B.digC=dR>dY?"#c9d3ea":TC[tierDe(g.riv.ms)];}
    cronometro(cvA,A);cronometro(cvB,B);const m=raiz.querySelector("[data-rm-m]");if(m&&m.textContent!==msg)m.textContent=msg;
    raf=requestAnimationFrame(frame);}
  function final(){parar();const pts=g.yo.pts;st.partidas++;if(pts>st.mejor)st.mejor=pts;guardar();void subirRanking();/* Anuncio después de cada partida (5 rondas: cuenta como dos en gya-ads-live.js; solo en la app de Android). */try{window.GYAAds?.complete?.("reloj-mental",{valor:pts});}catch(e){}
    if(g.modo==="duelo"&&typeof Duelo!=="undefined"){try{Duelo.enviarFinal({valor:pts});Duelo.mostrarResultado({valor:pts},{etiqueta:L("puntos en 5 rondas","points in 5 rounds","очков за 5 раундов"),onVolver:()=>{if(raiz)menu();}});}catch(e){}menuFin(pts);return;}
    menuFin(pts);}
  function menuFin(pts){const rp=g.riv.pts,gano=pts>rp?1:pts<rp?-1:0,solo=g.modo==="solo";
    raiz.innerHTML='<div class="rm"><h2>'+(gano>0?"🏆 "+L("¡Ganaste!","You won!","Победа!"):gano<0?"👤 "+L("Ganó ","","Победил ")+'<span data-no-ru>'+esc(g.riv.n)+'</span>'+L(""," won",""):"🤝 "+L("¡Empate!","It's a tie!","Ничья!"))+'</h2>'+
      '<div class="rm-stats"><div><b>'+pts+'</b><small>⭐ '+L("Tus puntos","Your points","Твои очки")+'</small></div><div><b>'+rp+'</b><small>⭐ '+'<span data-no-ru>'+esc(g.riv.n)+'</span>'+'</small></div><div><b>'+g.hits+'</b><small>🎯 '+L("10,00 clavados","10.00 nailed","Ровно 10,00")+'</small></div></div>'+
      (g.hits?'<p class="rm-sub">🏆 '+L("¡Sumaste al ranking mundial!","You added to the world ranking!","Ты попал в мировой рейтинг!")+'</p>':"")+
      '<button type="button" class="rm-btn oro" data-rm="otra">🔄 '+L("Jugar otra vez","Play again","Ещё раз")+'</button>'+
      '<button type="button" class="rm-btn rosa" data-rm="duelo">👥 '+L("Jugar contra un amigo","Play against a friend","Играть против друга")+'</button>'+
      '<button type="button" class="rm-btn" data-rm="rk">🏆 '+L("Ranking mundial","World ranking","Мировой рейтинг")+'</button>'+
      '<button type="button" class="rm-btn" data-rm="menu">⟵ '+L("Menú","Menu","Меню")+'</button></div>';
    const modo=g.modo;g=null;
    raiz.querySelector('[data-rm="otra"]').onclick=()=>modo==="duelo"?iniciarDuelo():empezar("solo");
    raiz.querySelector('[data-rm="duelo"]').onclick=iniciarDuelo;raiz.querySelector('[data-rm="rk"]').onclick=ranking;raiz.querySelector('[data-rm="menu"]').onclick=menu;}
  /* ---------- Duelo con un amigo ---------- */
  function iniciarDuelo(){if(typeof Duelo==="undefined")return;parar();
    Duelo.mostrarLobby(L("Reloj Mental","Mental Clock","Часы в голове"),"reloj",{detalle:L("Pantalla partida: ves <b>tu reloj y el de tu amigo</b>. Las <b>5 rondas</b> arrancan a la vez y gana el que suma <b>más puntos</b>.","Split screen: you see <b>your clock and your friend's</b>. The <b>5 rounds</b> start at the same time and whoever scores <b>the most points</b> wins.","Экран пополам: видишь <b>свои часы и часы друга</b>. <b>5 раундов</b> стартуют одновременно, побеждает тот, у кого <b>больше очков</b>."),
      onListo:soyHost=>{const arrancar=()=>{Duelo.mostrarBadge();Duelo.actualizarBadge("0 ⭐");empezar("duelo");};
        Duelo.onProgresoRival(p=>{alRival(p);Duelo.actualizarBadge((Number(p&&p.puntos)||0)+" ⭐ · "+L("ronda ","round ","раунд ")+(Number(p&&p.ronda)||0)+"/5");});
        if(soyHost){window.__rmMetas=metasNuevas();Duelo.enviarRonda({meta:10000,metas:window.__rmMetas});arrancar();}else Duelo.onRondaRecibida(d=>{window.__rmMetas=d&&Array.isArray(d.metas)?d.metas.map(Number):null;arrancar();});}});}
  function salir(){parar();g=null;raiz=null;musStop();document.removeEventListener("visibilitychange",musVis);document.querySelectorAll(".rm-pop,.rm-conf").forEach(x=>x.remove());}
  return{abrir,salir,aciertos:()=>st.aciertos,mejor:()=>st.mejor,_filas:filasRanking,_festejo:festejo};
})();
window.RelojMental=RelojMental;
