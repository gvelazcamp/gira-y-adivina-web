/* Exporta el reel del Pool Bar: node tools/reel-pool.js <carpeta> [soloCuadros: "0,90,..."] (servidor en :8813) */
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const base='http://localhost:8813',out=process.argv[2]||'reel-pool-cuadros',solo=process.argv[3]?process.argv[3].split(',').map(Number):null;
(async()=>{fs.mkdirSync(out,{recursive:true});const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:540,height:960},deviceScaleFactor:2,serviceWorkers:'block'});
await ctx.addInitScript({content:fs.readFileSync(path.join(__dirname,'reel-pool-vt.js'),'utf8')});
await ctx.addInitScript(()=>{try{localStorage.setItem('gya_nombre','Gonzalo');localStorage.setItem('gya_avatar','avatar-07');localStorage.setItem('gya_idioma','es')}catch(e){}});
const p=await ctx.newPage();p.on('pageerror',e=>console.log('ERR',e.message.slice(0,200)));
await p.route('**/*',r=>{const u=r.request().url();(u.startsWith(base)||/fonts\.(googleapis|gstatic)\.com/.test(u))?r.continue():r.fulfill({status:200,body:''})});
await p.goto(base+'/pool.html');await p.evaluate(()=>__vt.avanzar(1500));
await p.addStyleTag({content:"@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Outfit:wght@500;700;800;900&display=block');"});
await p.addScriptTag({content:fs.readFileSync(path.join(__dirname,'reel-pool-guion.js'),'utf8')});
await p.evaluate(()=>Promise.all([document.fonts.load("40px 'Archivo Black'"),document.fonts.load("900 20px Outfit"),document.fonts.load("800 20px Outfit"),document.fonts.load("700 20px Outfit")]));await p.waitForTimeout(800);
const dur=await p.evaluate(()=>__reel.dur);const N=Math.round(dur*30);const evs=[];
for(let f=0;f<N;f++){const r=await p.evaluate(f=>__reel.cuadro(f),f);r.ev.forEach(e=>evs.push([r.t,e]));
  if(!solo||solo.includes(f))await p.screenshot({path:path.join(out,String(f).padStart(4,'0')+'.jpg'),type:'jpeg',quality:93});}
fs.writeFileSync(path.join(out,'eventos.json'),JSON.stringify(evs));console.log('cuadros',N,'eventos',evs.length);await b.close();})();
