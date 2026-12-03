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
 const open=async url=>{const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.fulfill({status:200,body:''}));await p.goto(base+url);return p;};
 try{
  const tv=await open('/index.html?tele=1&telered=local&cod=ABCDE');await tv.setViewportSize({width:1920,height:1080});
  const code=await tv.locator('.tl-codigo').textContent();
  const a=await open('/index.html?telecel='+code+'&telered=local&n=Ana');
  await tv.waitForFunction(()=>document.querySelectorAll('.tl-jugadores li').length===1);
  await tv.evaluate(code=>{window.tiroTest={states:[],messages:[]};const bc=new BroadcastChannel('gya/tele/'+code);bc.onmessage=e=>{if(e.data.t==='estado')window.tiroTest.states.push(e.data);else window.tiroTest.messages.push(e.data)}},code);
  await a.locator('[data-j="tiro"]').click();
  await a.locator('[data-tiro-start]').click();
  await a.locator('[data-tiro-ready]').waitFor();
  await tv.locator('[data-tiro-canvas]').waitFor();
  await a.locator('[data-tiro-enable]').click();
  await a.evaluate(()=>window.dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:90,beta:45,gamma:0})));
  await a.locator('[data-tiro-cal]').click();
  await a.locator('[data-tiro-ready]').click();
  await tv.waitForFunction(()=>window.tiroTest.states.some(m=>m.cel?.pantalla==='tiro'&&m.cel.fase==='juego'));
  await a.evaluate(()=>window.dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:105,beta:50,gamma:0})));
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
  assert.equal(errors.length,0,errors.join('\n'));console.log('PASS: entrada sala TV, calibración, gesto simulado, mando táctil, seis assets y retorno al menú.');
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1});
