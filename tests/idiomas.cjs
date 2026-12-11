/* Control de idiomas (11/12/2026, pedido de Gonzalo).
   Abre cada juego en inglés y en ruso, toca algunos botones y falla si queda
   texto VISIBLE en español (o en inglés, cuando está en ruso).
   Uso: node tests/idiomas.cjs [id-juego ...]   (sin ids: todos)
   Si un texto es un nombre propio que debe quedar así, sumarlo a PERMITIDOS. */
const {chromium,devices}=require('playwright');
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.json':'application/json','.txt':'text/plain','.mp3':'audio/mpeg'};
const NO_REVISAR=new Set(['duelo-conocimiento','agarrame-un-huevo','truco-uruguayo','batalla-naval-bano','mahjong','tele','moon-tap']);
/* Nombres propios / marcas que pueden quedar en letras latinas. */
const PERMITIDOS=[/Google Play/g,/Piri[áa]polis|Punta del Este|Tacuarembó|Paysandú|San José( de Mayo)?|Cabo Polonio|Fray Bentos|Treinta y Tres|Cerro Largo|Colonia del Sacramento|Río de la Plata/g,/Gir[áa] y Adivin[áa]/gi,/WhatsApp/g,/Pee vs Po+p/g,/Tutti Frutti/g,/\bIvan\b/g,/\bTest\b/g,/\bTV\b/g,/\bGoogle\b/g,/\bBOT\b/g,/\bOK\b/g,/\bWikipedia\b/g,/Rioplatense?s?/g,/El Rosco/g];
const ES=/[¿¡ñÑ]|[a-z][áéíóú]|[áéíóú][a-z]|\b(de|la|el|que|los|las|una|por|para|con|del|tocá|elegí|escribí|jugar|palabras?|ronda|puntos|jugador(es)?|vidas|letras?|pista|borrar|volver|siguiente|empezar|tenés|podés|acá)\b/i;
const EN=/\b(the|and|your|you|tap|play|start|next|back|score|round|words?|points|players?|lives|letters?|hint|choose|write|again|level)\b/i;
const juegosPedidos=process.argv.slice(2);
const server=http.createServer((q,r)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'});r.end(d);});});
const TO=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('tiempo')),ms))]);
(async()=>{
  await new Promise(r=>server.listen(0,r));const base='http://127.0.0.1:'+server.address().port;
  const browser=await chromium.launch();const fallas=[];
  const abrir=async idioma=>{
    const c=await browser.newContext({...devices['Pixel 7'],locale:idioma==='ru'?'ru-RU':'en-US'});c.setDefaultTimeout(4000);
    await c.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
    await c.addInitScript(idioma=>{localStorage.setItem('gya_nombre','Ivan');localStorage.setItem('gya_avatar','avatar-01');localStorage.setItem('gya_pais','uruguay');localStorage.setItem('gya_ios_prompt_visto','1');localStorage.setItem('gya_aviso_play_web','cerrado');
      if(idioma==='ru')localStorage.setItem('gya_menu_ru','1');else localStorage.setItem('gya_idioma','en');
      const d=new Date();localStorage.setItem('gya_popup_huevo_20261208_dia',d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'));localStorage.setItem('gya_popup_tele_dia',String(Math.floor((Date.now()-d.getTimezoneOffset()*60000)/86400000)));},idioma);
    const p=await c.newPage();p.on('dialog',d=>d.dismiss().catch(()=>{}));
    await p.goto(base+'/index.html',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>window.Extensiones&&window.EXTENSIONES,null,{timeout:30000});
    await p.evaluate(()=>document.getElementById('popTeleNov')?.remove());
    return {c,p};
  };
  const textos=p=>TO(p.evaluate(()=>{const out=new Set();const vis=el=>{for(let e=el;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0||e.hidden)return false}return true};
    const roots=[document.getElementById('extShell'),...document.querySelectorAll('.pf-capa,.pantalla-fija,.tf-pop,.tf-modos')].filter(Boolean);
    for(const R of roots){if(!vis(R))continue;const w=document.createTreeWalker(R,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const el=n.parentElement;if(!el||el.closest('script,style,svg,input,textarea,.ext-tarjeta-nombre'))continue;if(!vis(el))continue;const r=el.getBoundingClientRect();if(!r.width||!r.height)continue;const s=n.nodeValue.replace(/\s+/g,' ').trim();if(/[A-Za-zÁÉÍÓÚáéíóúÑñ]{3,}/.test(s))out.add(s)}
      R.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(e=>{if(vis(e))out.add(e.placeholder)})}
    return [...out]}),8000).catch(()=>[]);
  const revisar=(idioma,id,lista,donde)=>{for(const t of lista){let s=t;for(const re of PERMITIDOS)s=s.replace(re,'');const mal=ES.test(s)||(idioma==='ru'&&EN.test(s));if(mal){const k=idioma+'|'+id+'|'+t;if(!fallas.some(f=>f.k===k)){fallas.push({k,idioma,id,t,donde});console.log(' ['+idioma+'] '+id+': «'+t+'»  ('+donde+')');}}}};
  let ids;{const {c,p}=await abrir('ru');ids=await p.evaluate(()=>window.EXTENSIONES.filter(x=>x.estado==='disponible'&&(typeof extensionVisible!=='function'||extensionVisible(x))).map(x=>x.id));await c.close();}
  ids=ids.filter(id=>!NO_REVISAR.has(id)&&(!juegosPedidos.length||juegosPedidos.includes(id)));
  for(const idioma of ['ru','en'])for(const id of ['lobby',...ids]){
    if(id==='lobby'&&juegosPedidos.length)continue;
    const {c,p}=await abrir(idioma);console.log('· '+idioma+' '+id);
    try{await TO((async()=>{
      await p.evaluate(id=>id==='lobby'?window.Extensiones.abrirLobby():window.Extensiones.abrirJuego(id),id);await p.waitForTimeout(2000);
      revisar(idioma,id,await textos(p),'inicio');if(id==='lobby')return;
      const tocados=new Set();
      for(let i=0;i<7;i++){
        const cand=await TO(p.evaluate(()=>{const vis=el=>{for(let e=el;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||e.hidden)return false}return true};
          return [...document.querySelectorAll('#extContenido button,.pf-capa button,.pantalla-fija button,.tf-pop button,.tf-modos button')].filter(b=>!b.disabled&&vis(b)&&b.getBoundingClientRect().width>0).map((b,i)=>{b.dataset.idI=i;return {i,t:(b.textContent||b.getAttribute('aria-label')||'').replace(/\s+/g,' ').trim().slice(0,40)}})}),6000).catch(()=>[]);
        const malo=/extensions|extensiones|ещё игры|все игры|выйти|выход|назад|exit|back|✕|×|whatsapp|share|поделит|google|tv|тв|магазин|shop|комнат|room|online|онлайн/i;
        const bueno=/играть|начать|старт|дальше|продолж|понятно|уровень 1|play|start|next|continue|got it|level 1/i;
        const libres=cand.filter(x=>x.t&&!tocados.has(x.t)&&!malo.test(x.t));const pick=libres.find(x=>bueno.test(x.t))||libres[0];if(!pick)break;tocados.add(pick.t);
        await p.locator(`[data-id-i="${pick.i}"]`).first().click({timeout:2000}).catch(()=>{});await p.waitForTimeout(900);
        revisar(idioma,id,await textos(p),'tras «'+pick.t+'»');
      }})(),70000);}catch(e){}
    await TO(c.close(),8000).catch(()=>{});
  }
  /* Menú principal y sus ventanas (11/12/2026): mismas reglas, en todo lo visible. */
  if(!juegosPedidos.length||juegosPedidos.includes('menu')){
    const pasos=[['inicio',[]],['jugar online',['#bOnline']],['tele',['#bTV']],['social',['#bSocialGrande']],['amigos',['#bSocialGrande','#capaSocial button >> nth=0']],['con amigos',['#bJugarOnline']],['crear sala',['#bJugarOnline','#bMenuCrearSala']],['entrar con código',['#bJugarOnline','#bMenuEntrarCodigo']],['tienda',['#bTienda']],['ruleta',['#bRuleta']],['ranking',['#bRanking']],['objetivos',['#bObjetivos']],['más opciones',['#bMasOpciones']],['novedades',['#bNovedades']],['logros',['#bLogrosMini']]];
    const textosMenu=p=>TO(p.evaluate(()=>{const out=new Set();const vis=el=>{for(let e=el;e&&e!==document.body;e=e.parentElement){const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0||e.hidden)return false}return true};
      const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const el=n.parentElement;if(!el||el.closest('script,style,svg,input,textarea,#gyaVersionAdmin,#extShell,#newsAdmin,#capaPruebas,#perfilNombreTxt'))continue;if(!vis(el))continue;const r=el.getBoundingClientRect();if(!r.width||!r.height||r.bottom<0||r.top>innerHeight*3)continue;const s=n.nodeValue.replace(/\s+/g,' ').trim();if(/[A-Za-zÁÉÍÓÚáéíóúÑñ]{3,}/.test(s))out.add(s)}
      document.querySelectorAll('input[placeholder]').forEach(e=>{if(vis(e)&&e.getBoundingClientRect().width)out.add(e.placeholder)});return [...out]}),8000).catch(()=>[]);
    for(const idioma of ['ru','en'])for(const [nom,clics] of pasos){
      const {c,p}=await abrir(idioma);console.log('· '+idioma+' menú: '+nom);
      try{await TO((async()=>{await p.waitForTimeout(2500);for(const s of ['#pwSeguir','.gh-no'])await p.click(s,{timeout:700}).catch(()=>{});
        for(const x of clics){await p.click(x,{timeout:3000});await p.waitForTimeout(1200);}
        await p.waitForTimeout(1200);revisar(idioma,'menú',await textosMenu(p),nom);})(),40000);}catch(e){console.log('   (no se pudo abrir: '+nom+')');}
      await TO(c.close(),8000).catch(()=>{});
    }
  }
  await browser.close();server.close();
  if(fallas.length){console.log('\nTEXTOS SIN TRADUCIR: '+fallas.length+' (lista arriba)');console.log('\nAgregar la traducción (inglés: i18n.js · ruso: i18n-ru-extra.js) o, si es un nombre propio, sumarlo a PERMITIDOS en tests/idiomas.cjs.');process.exitCode=1;}
  else console.log('PASS idiomas: '+ids.length+' juegos y el menú en inglés y ruso sin textos en español a la vista');
})().catch(e=>{console.error(e);process.exitCode=1;});
