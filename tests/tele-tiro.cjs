const {chromium}=require('playwright');
const fs=require('fs'),http=require('http'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+new URL(req.url,'http://local').pathname);
 if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end();}
 res.setHeader('Content-Type',({'.js':'application/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.svg':'image/svg+xml'})[path.extname(f)]||'application/octet-stream');
 res.end(fs.readFileSync(f));
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE||undefined});
 const ctx=await browser.newContext({serviceWorkers:'block',viewport:{width:390,height:844}}),errors=[];
 const open=async url=>{const p=await ctx.newPage();/* Chromium nuevo trae requestPermission de los sensores (como iPhone) y en la prueba lo niega: se concede como en un celular que dio permiso. */await p.addInitScript(()=>{for(const E of [window.DeviceOrientationEvent,window.DeviceMotionEvent])if(E&&typeof E.requestPermission==='function')E.requestPermission=()=>Promise.resolve('granted');});p.on('pageerror',e=>errors.push(e.message));await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.fulfill({status:200,body:''}));await p.goto(base+url);return p;};
 try{
  const tv=await open('/index.html?tele=1&telered=local&cod=ABCDE');await tv.setViewportSize({width:1920,height:1080});
  const code=await tv.locator('.tl-codigo').textContent();
  assert.equal(await tv.locator('[data-j="tiro"]').count(),1,'Tiro al blanco es para todos (05/12/2026)');
  const disconnect=async page=>{await page.evaluate(code=>{const bc=new BroadcastChannel('gya/tele/'+code);bc.postMessage({t:'chau',pid:sessionStorage.getItem('gya_tele_pid')});bc.close()},code);await page.close();await tv.waitForFunction(()=>document.querySelectorAll('.tl-jugadores li.tl-mando').length===0);};
  const other=await open('/index.html?telecel='+code+'&telered=local&n=Ana');
  await other.locator('[data-j="rosco"]').waitFor();
  assert.equal(await other.locator('[data-j="tiro"]').count(),1,'cualquier usuario ve el juego');
  await other.evaluate(code=>{const bc=new BroadcastChannel('gya/tele/'+code);bc.postMessage({t:'accion',a:'elegir',juego:'tiro',pid:sessionStorage.getItem('gya_tele_pid')});bc.close()},code);
  await tv.locator('[data-tiro-canvas]').waitFor();await other.locator('[data-tiro-menu]').click();await tv.locator('[data-j="tiro"]').waitFor();
  await disconnect(other);
  const guest=await open('/index.html?telecel='+code+'&telered=local&n=Vale');
  await guest.locator('[data-j="tiro"]').waitFor();assert.equal(await tv.locator('[data-j="tiro"]').count(),1,'Vale con mando y cliente sin perfil guardado habilita');
  // No basta con encontrar el botón en el DOM: debe estar dentro de la pantalla y ser seleccionable.
  for(const [width,height] of [[1920,1080],[1280,720],[1366,768],[960,540],[1024,768]]){
    await tv.setViewportSize({width,height});
    const bounds=await tv.evaluate(()=>[...document.querySelectorAll('#teleTV .tl-tarjeta')].map(e=>{const r=e.getBoundingClientRect();return {id:e.dataset.j,visible:r.width>0&&r.height>0&&r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&e.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))}}));
    assert.equal(bounds.length,23,'23 juegos en TV');assert(bounds.every(b=>b.visible),'TV '+width+'x'+height+': '+JSON.stringify(bounds.filter(b=>!b.visible)));
  }
  await tv.setViewportSize({width:1920,height:1080});
  await tv.locator('[data-j="tiro"]').focus();await tv.evaluate(()=>window.gyaTVRemote('select'));
  await tv.locator('[data-tiro-canvas]').waitFor();await guest.locator('[data-tiro-menu]').click();await tv.locator('[data-j="tiro"]').waitFor();
  await disconnect(guest);
  await tv.evaluate(()=>localStorage.setItem('gya_nombre','Vale'));
  const a=await open('/index.html?telecel='+code+'&telered=local&n=Vale');
  await tv.waitForFunction(()=>document.querySelectorAll('.tl-jugadores li').length===1);
  await tv.evaluate(code=>{window.tiroTest={states:[],messages:[]};const bc=new BroadcastChannel('gya/tele/'+code);bc.onmessage=e=>{if(e.data.t==='estado')window.tiroTest.states.push(e.data);else window.tiroTest.messages.push(e.data)}},code);
  await a.locator('[data-j="tiro"]').click();
  const spectator=await open('/index.html?telecel='+code+'&telered=local&n=Ana');
  await spectator.locator('[data-tiro-tomar]').click();await tv.waitForTimeout(300);
  /* Desde el 05/12/2026 cualquiera puede tomar el control: Vale lo recupera. */
  await a.locator('[data-tiro-tomar]').click();await tv.waitForTimeout(300);
  await a.locator('[data-tiro-start]').click();
  await spectator.close();
  await a.locator('[data-tiro-ready]').waitFor();
  await tv.locator('[data-tiro-canvas]').waitFor();
  await a.locator('[data-tiro-tuto]').waitFor();
  /* Con o sin sensores (el navegador de pruebas a veces no los tiene): calibrar si se puede y después «Jugar». */
  /* El celular de prueba manda datos del sensor como uno real (al activar, el juego espera 1 s a que lleguen). */
  await a.evaluate(()=>{window.__oriTest=setInterval(()=>window.dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:90,beta:45,gamma:0})),50);});
  await a.evaluate(()=>document.querySelector('[data-tt-cal]').click());await a.waitForTimeout(1300);
  await a.evaluate(()=>window.dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:90,beta:45,gamma:0})));
  await a.evaluate(()=>clearInterval(window.__oriTest));
  await a.evaluate(()=>{const b=document.querySelector('[data-tt-cal]');if(b&&b.style.display!=='none')b.click();});await a.waitForTimeout(300);
  await a.evaluate(()=>document.querySelector('[data-tt-jugar]')?.click());
  await tv.waitForFunction(()=>window.tiroTest.states.some(m=>m.cel?.pantalla==='tiro'&&m.cel.fase==='juego'));
  await a.evaluate(()=>window.dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:105,beta:50,gamma:0})));
  await a.waitForTimeout(700); // la calibración cuenta como disparo: el arco recién se puede cargar 0,55 s después
  await a.evaluate(()=>window.dispatchEvent(new DeviceMotionEvent('devicemotion',{acceleration:{x:0,y:0,z:4}})));
  await a.waitForTimeout(350);
  await a.evaluate(()=>window.dispatchEvent(new DeviceMotionEvent('devicemotion',{acceleration:{x:0,y:0,z:-4}})));
  await tv.waitForFunction(()=>window.tiroTest.messages.some(m=>m.a==='tiro_fire'));
  await tv.waitForFunction(()=>window.tiroTest.states.some(m=>m.cel?.tiros===1));
  const hold=a.locator('[data-tiro-hold]');await hold.scrollIntoViewIfNeeded();const rect=await hold.boundingBox();
  await a.waitForTimeout(650);await a.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2);await a.mouse.down();await a.waitForTimeout(500);await a.mouse.up();
  await tv.waitForFunction(()=>window.tiroTest.states.some(m=>m.cel?.tiros===2));
  const assetNames=['arena-fondo','arquero-poses','dianas-sprites','nivel-02-bosque-encantado','nivel-03-montana-nevada','nivel-04-canon-atardecer'];
  const dims=await tv.evaluate(async names=>Promise.all(names.map(n=>new Promise((resolve,reject)=>{const i=new Image();i.onload=()=>resolve([n,i.naturalWidth,i.naturalHeight]);i.onerror=()=>reject(Error(n));i.src='assets/tiro-tv/'+n+'.webp';}))),assetNames);
  for(const [n,w,h] of dims)assert(n.includes('poses')||n.includes('sprites')?w===1024&&h===1024:w===1920&&h===1080,n);
  await tv.screenshot({path:'tiro-tv-prueba.png'});await a.screenshot({path:'tiro-cel-prueba.png'});
  await a.locator('[data-tiro-menu]').click();await tv.locator('.tl-codigo').waitFor();
  assert.equal(errors.length,0,errors.join('\n'));console.log('PASS: acceso de Vale con o sin perfil local guardado, rechazo de otros usuarios, entrada sala TV, calibración, gesto simulado, mando táctil, seis assets y retorno al menú.');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1});
