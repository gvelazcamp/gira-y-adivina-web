const {chromium}=require('playwright');
const fs=require('fs'),http=require('http'),path=require('path'),assert=require('assert');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
 const f=path.resolve(root,'.'+new URL(req.url,'http://local').pathname);
 if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end();}
 res.setHeader('Content-Type',({'.js':'application/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.svg':'image/svg+xml'})[path.extname(f)]||'application/octet-stream');
 res.end(fs.readFileSync(f));
});
/* JUEGO=reloj|barril, DOS=1 dos celulares, N=Ana comprueba que está oculto, SHOT_DIR capturas. */
(async()=>{
 const J=process.env.JUEGO||'reloj';
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({headless:true});
 const ctx=await browser.newContext({serviceWorkers:'block',viewport:{width:390,height:844}}),errors=[];
 const open=async url=>{const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));await p.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.fulfill({status:200,body:''}));await p.goto(base+url);return p;};
 const shot=(p,n)=>process.env.SHOT_DIR?p.screenshot({path:process.env.SHOT_DIR+'/'+J+'-'+n+'.png'}):null;
 try{
  const tv=await open('/index.html?tele=1&telered=local');await tv.setViewportSize({width:1920,height:1080});
  const code=(await tv.locator('.tl-codigo').textContent()).trim();
  const g=await open('/index.html?telecel='+code+'&telered=local&n='+(process.env.N||'Gonzalo'));
  if(process.env.N==='Ana'){await g.locator('[data-j="rosco"]').waitFor();assert.equal(await g.locator('[data-j="'+J+'"]').count(),0);console.log('ok oculto');return;}
  let a=null;if(process.env.DOS==='1'){a=await open('/index.html?telecel='+code+'&telered=local&n=Ana');await a.waitForTimeout(1500);}
  await g.locator('[data-j="'+J+'"]').click();await tv.locator('[data-bt-canvas]').waitFor();await shot(tv,'config');
  await g.locator('[data-bt-start]').click();
  let toques=0,fotos=0;
  for(let t=0;t<600;t++){
    for(const p of a?[g,a]:[g]){const b=p.locator('[data-bt-ya]:not([disabled])');if(await b.count()){
      const espera=J==='reloj'?9700+Math.random()*600:0;
      if(J==='reloj'){await p.waitForTimeout(espera-1000);}
      else{await tv.waitForFunction(()=>{const c=document.querySelector('[data-bt-canvas]');return true;});await p.waitForTimeout(3000+Math.random()*3000);}
      if(fotos===0){await shot(p,'cel-boton');await shot(tv,'corre');}
      await b.dispatchEvent('pointerdown').catch(()=>{});toques++;}}
    if(toques&&fotos===0){await tv.waitForTimeout(1600);await shot(tv,'res');fotos=1;}
    if(await g.locator('[data-bt-start]',{hasText:'Jugar otra vez'}).count())break;
    await tv.waitForTimeout(200);
  }
  await g.locator('[data-bt-start]',{hasText:'Jugar otra vez'}).waitFor({timeout:30000});
  await tv.waitForTimeout(400);await shot(tv,'fin');await shot(g,'cel-fin');
  const h=await tv.locator('[data-bt-overlay] h1').textContent();assert(/Ganó/.test(h),h);
  assert.deepEqual(errors,[]);console.log('ok tele-'+J,h,'toques',toques);
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
