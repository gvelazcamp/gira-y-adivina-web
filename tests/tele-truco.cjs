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
 const shot=(p,n)=>process.env.SHOT_DIR?p.screenshot({path:process.env.SHOT_DIR+'/'+n+'.png'}):null;
 try{
  const tv=await open('/index.html?tele=1&telered=local');await tv.setViewportSize({width:1920,height:1080});
  const code=(await tv.locator('.tl-codigo').textContent()).trim();
  const g=await open('/index.html?telecel='+code+'&telered=local&n='+(process.env.N||'Gonzalo'));
  if(process.env.N==='Ana'){await g.locator('[data-j="rosco"]').waitFor();assert.equal(await g.locator('[data-j="truco"]').count(),1);console.log('ok visible para todos');return;}
  await g.locator('[data-j="truco"]').click();await tv.locator('[data-tr-start], h1').first().waitFor().catch(()=>{});await tv.waitForTimeout(800);await shot(tv,'tr-config');
  const dos=process.env.DOS==='1';let a;
  if(dos){a=await open('/index.html?telecel='+code+'&telered=local&n=Ana');await a.waitForTimeout(1500);await a.locator('[data-tr-pj]').nth(4).click();await a.waitForTimeout(300);}
  await g.locator('[data-tr-pj]').nth(+(process.env.PJ||1)).click();await g.waitForTimeout(300);await shot(g,'tr-cel-elegir');
  if(process.env.MODO==='2v2'){await g.locator('[data-tr-modo="2v2"]').click();await g.waitForTimeout(200);}
  await g.locator('[data-tr-start="15"]').click();await g.locator('[data-tr-cel]').waitFor();
  let jugadas=0,cantos=0,fotos=0,flores=0,tantos=0;const t0=Date.now();
  while(Date.now()-t0<(+process.env.MAXT||330000)){
    for(const p of dos?[g,a]:[g]){
      const fl=p.locator('[data-tr-canto="flor"]:not([disabled])');if(await fl.count()){await fl.click().catch(()=>{});flores++;await p.waitForTimeout(150);continue;}
      const tn=p.locator('[data-tr-tantos]:not([disabled])');if(await tn.count()&&Math.random()<.25){await p.locator('[data-tr-n]').fill(String(1+Math.floor(Math.random()*9))).catch(()=>{});await tn.click().catch(()=>{});tantos++;if(fotos<6){await shot(p,'tr-cel-tantos');await shot(tv,'tr-tv-tantos');}await p.waitForTimeout(150);continue;}
      const r=p.locator('[data-tr-resp]:not([disabled])');if(await r.count()){await r.nth(Math.random()<.7?0:1).click().catch(()=>{});await p.waitForTimeout(150);continue;}
      const c=p.locator('[data-tr-carta]:not([disabled])');if(await c.count()){
        const k=p.locator('[data-tr-canto]:not([disabled])');if(await k.count()&&Math.random()<.3){await k.nth(Math.floor(Math.random()*await k.count())).click().catch(()=>{});cantos++;continue;}
        if(fotos<4&&jugadas>=2+fotos*2){await shot(p,'tr-cel-'+fotos);await shot(tv,'tr-tv-'+fotos);fotos++;}
        await c.nth(Math.floor(Math.random()*await c.count())).click().catch(()=>{});jugadas++;}
    }
    if(await g.locator('[data-tr-start]').count())break;
    await tv.waitForTimeout(300);
  }
  await g.locator('[data-tr-start]').first().waitFor({timeout:20000});await tv.waitForTimeout(500);await shot(tv,'tr-fin');
  const h=await tv.locator('h1',{hasText:'Gan'}).first().textContent();assert(/Gan(ó|aron)/.test(h),h);
  assert.deepEqual(errors,[]);console.log('ok tele-truco',h,'jugadas',jugadas,'cantos',cantos,'flores',flores,'tantos',tantos);
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
