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
  const tv=await open('/index.html?tele=1&telered=local&cod=SAPOS');await tv.setViewportSize({width:1920,height:1080});
  const code=await tv.locator('.tl-codigo').textContent();
  const ana=await open('/index.html?telecel='+code+'&telered=local&n=Ana');
  await ana.locator('[data-j="rosco"]').waitFor();
  assert.equal(await ana.locator('[data-j="sapo"]').count(),0,'sin Vale no aparece');
  const vale=await open('/index.html?telecel='+code+'&telered=local&n='+(process.env.N||'Vale'));
  await tv.evaluate(()=>0);
  // Vale toma el mando
  await vale.evaluate(code=>{const bc=new BroadcastChannel('gya/tele/'+code);bc.postMessage({t:'tomar',pid:sessionStorage.getItem('gya_tele_pid')});bc.close()},code);
  await vale.locator('[data-j="sapo"]').waitFor();
  await vale.locator('[data-j="sapo"]').click();
  await tv.locator('[data-sapo-canvas]').waitFor();
  await vale.locator('[data-sapo-start]').click();
  await vale.locator('[data-sapo-ready]').waitFor();await ana.locator('[data-sapo-ready]').waitFor();
  await tv.screenshot({path:process.env.SHOT_DIR?process.env.SHOT_DIR+'/sapo-calibrar.png':'/dev/null'}).catch(()=>{});
  await vale.locator('[data-sapo-cal]').click();await vale.locator('[data-sapo-ready]').click();
  await ana.locator('[data-sapo-cal]').click();await ana.locator('[data-sapo-ready]').click();
  const toca=async()=>{for(let k=0;k<100;k++){for(const p of [ana,vale])if((await p.locator('[data-sapo-tit]').textContent().catch(()=>''))?.includes('Te toca'))return p;await tv.waitForTimeout(100);}throw Error('nadie tiene turno');};
  const tirar=async(p,yy)=>{const pad=p.locator('[data-sapo-pad]'),b=await pad.boundingBox();await p.mouse.click(b.x+b.width/2,b.y+b.height*yy);const h=p.locator('[data-sapo-hold]'),hb=await h.boundingBox();await p.mouse.move(hb.x+hb.width/2,hb.y+hb.height/2);await p.mouse.down();await p.waitForTimeout(600);await p.mouse.up();};
  const primero=await toca();const otro=primero===ana?vale:ana;
  assert(!(await otro.locator('[data-sapo-tit]').textContent()).includes('Te toca'),'el otro espera');
  await tirar(primero,.5);assert.equal(await primero.locator('[data-sapo-ready]').isVisible(),false,'listo oculto');
  await otro.locator('[data-sapo-tit]',{hasText:'Te toca'}).waitFor({timeout:5000});
  await tv.waitForTimeout(300);await tv.screenshot({path:process.env.SHOT_DIR?process.env.SHOT_DIR+'/sapo-juego.png':'/dev/null'}).catch(()=>{});
  for(let i=0;i<11;i++){const quien=await toca();await tirar(quien,.2+.06*i);await quien.waitForFunction(()=>!document.querySelector('[data-sapo-tit]')?.textContent.includes('Te toca'),null,{timeout:5000}).catch(()=>{});}
  await vale.locator('[data-sapo-start]',{hasText:'Jugar otra vez'}).waitFor({timeout:6000});
  const fin=await tv.locator('[data-sapo-overlay] h1').textContent();assert(/Ganó|Empate/.test(fin),fin);
  await tv.screenshot({path:process.env.SHOT_DIR?process.env.SHOT_DIR+'/sapo-fin.png':'/dev/null'}).catch(()=>{});
  assert.deepEqual(errors,[]);console.log('ok tele-sapo',fin);
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
