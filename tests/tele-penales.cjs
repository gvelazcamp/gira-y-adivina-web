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
  if(process.env.N==='Ana'){await g.locator('[data-j="rosco"]').waitFor();assert.equal(await g.locator('[data-j="penales"]').count(),0);console.log('ok oculto');return;}
  await g.locator('[data-j="penales"]').click();await tv.locator('[data-pen-canvas]').waitFor();await shot(tv,'pen-config');
  const dos=process.env.DOS==='1';let a;
  if(dos){a=await open('/index.html?telecel='+code+'&telered=local&n=Ana');await a.waitForTimeout(1500);}
  await g.locator('[data-pen-start]').click();
  const elegirPj=async(p,t,i)=>{await p.locator('[data-pen-pj="eq"][data-i="'+i+'"]').click();await p.locator('[data-pen-listo]:not([disabled])').click();};
  await g.locator('[data-pen-pj="eq"]').first().waitFor();await shot(g,'pen-cel-elegir');
  const rolG=process.env.ROL||'pat';await elegirPj(g,rolG,2);if(!dos)await g.waitForTimeout(10);if(dos){await shot(tv,'pen-elegir');await a.locator('[data-pen-pj][disabled]').first().waitFor();await shot(a,'pen-cel-bloq');await elegirPj(a,rolG==='pat'?'gol':'pat',1);}
  let vistos=0;
  for(let t=0;t<600&&vistos<80;t++){
    for(const p of dos?[g,a]:[g]){const z=p.locator('[data-pen-z]');if(await z.count()){if(vistos===0)await shot(p,'pen-cel-zona');await z.nth(process.env.SUBITA==='1'&&vistos<22?5:Math.floor(Math.random()*8)).click().catch(()=>{});vistos++;if(process.env.SUBITA==='1'&&vistos===22){await tv.waitForTimeout(2500);await shot(tv,'pen-subita');await shot(p,'pen-cel-subita');}}}
    if(vistos===2)await tv.waitForTimeout(200).then(()=>shot(tv,'pen-pick'));
    if(await g.locator('[data-pen-start]',{hasText:'Jugar otra vez'}).count())break;
    await tv.waitForTimeout(250);
    if(t===30)await shot(tv,'pen-anim');
  }
  await g.locator('[data-pen-start]',{hasText:'Jugar otra vez'}).waitFor({timeout:30000});
  await tv.waitForTimeout(400);await shot(tv,'pen-fin');
  const h=await tv.locator('[data-pen-overlay] h1').textContent();assert(/Ganó/.test(h),h);
  assert.deepEqual(errors,[]);console.log('ok tele-penales',h,'zonas',vistos);
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
