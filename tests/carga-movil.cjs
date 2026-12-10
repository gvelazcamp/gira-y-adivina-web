const { chromium, webkit, devices } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const root = path.resolve(__dirname, '..');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.json':'application/json','.mp4':'video/mp4','.mp3':'audio/mpeg'};
const profiles = [{name:'3G',type:'3g',latency:250,bytesPerSec:180000},{name:'4G',type:'4g',latency:60,bytesPerSec:1500000}];
(async () => {
  for (const spec of [{name:'iPhone',engine:webkit,device:devices['iPhone 13']},{name:'Android',engine:chromium,device:devices['Pixel 7']}]) {
    const browser = await spec.engine.launch({headless:true});
    try {
      for (const network of profiles) {
        const seen = [], failures = {'tutti-frutti-datos.js':1,'sopa-fugaz-datos.js':2};
        const server = http.createServer(async (req,res) => {
          const p = new URL(req.url,'http://localhost').pathname;
          const file = path.resolve(root,'.'+(p==='/'?'/index.html':p));
          if (!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()) {res.writeHead(404);res.end();return;}
          const n=path.basename(file),ext=path.extname(file);
          seen.push(n);
          if(failures[n]>0){failures[n]--;await sleep(network.latency);res.writeHead(503);res.end('simulated temporary outage');return;}
          res.setHeader('Content-Type',mime[ext]||'application/octet-stream');
          res.setHeader('Cache-Control','no-store');
          await sleep(network.latency);
          const data=fs.readFileSync(file);
          // Server-side latency + pacing of HTML/JS/CSS, including WebKit.
          // Media has latency but is not globally bandwidth-throttled.
          if(!['.html','.js','.css'].includes(ext)){res.end(data);return;}
          const chunk=Math.max(4096,Math.floor(network.bytesPerSec/10));
          for(let offset=0;offset<data.length&&!res.destroyed;offset+=chunk){res.write(data.subarray(offset,offset+chunk));if(offset+chunk<data.length)await sleep(100);}
          if(!res.destroyed)res.end();
        });
        await new Promise(r=>server.listen(0,'127.0.0.1',r));
        const base='http://127.0.0.1:'+server.address().port;
        const context=await browser.newContext({...spec.device,locale:'es-UY',serviceWorkers:'block'});
        const page=await context.newPage();
        page.setDefaultTimeout(60000);
        let navigationCount=0;
        // Solo cargas reales de la página (un history.pushState de PantallaFija también dispara framenavigated).
        page.on('domcontentloaded',()=>navigationCount++);
        await page.addInitScript(type=>{
          // Only suppress the install/promotion prompts, not the real registration.
          localStorage.setItem('gya_ios_prompt_visto','1');
          localStorage.setItem('gya_aviso_play_web','cerrado');
          // El cartel de novedad del inicio (¡Agarrame un huevo! / la tele) tapa el menú: se marca como ya visto hoy.
          const d=new Date();localStorage.setItem('gya_popup_huevo_20261208_dia',d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'));
          localStorage.setItem('gya_popup_tele_dia',String(Math.floor((Date.now()-d.getTimezoneOffset()*60000)/86400000)));
          try{Object.defineProperty(navigator,'connection',{configurable:true,value:{effectiveType:type,saveData:false,addEventListener(){}}});}catch(e){}
        },network.type);
        // Never create real users or modify production rankings during the test.
        await page.route('**/*',route=>{
          const request=route.request(),url=request.url();
          if(url.startsWith(base))return route.continue();
          if(url.includes('.supabase.co'))return route.fulfill({status:request.method()==='GET'?200:201,contentType:'application/json',body:'[]',headers:{'Access-Control-Allow-Origin':'*'}});
          return route.abort();
        });
        try{
          await page.goto(base+'/?qa_carga=1',{waitUntil:'domcontentloaded',timeout:90000});
          await page.locator('#perfilNombre').waitFor({state:'visible'});
          await page.locator('#perfilNombre').fill('PruebaRed');
          await page.locator('#perfilPaisesPiloto [data-pais="UY"]').first().click();
          await page.locator('#perfilNombreOk').click();
          await page.locator('#avatarGrid button').first().click();
          await page.locator('#perfilContinuar').click();
          await page.waitForFunction(()=>localStorage.getItem('gya_nombre')==='PruebaRed');
          await page.locator('#bExtensiones').click();
          await page.locator('#extShell').waitFor({state:'visible'});
          const expected=await page.evaluate(()=>window.EXTENSIONES.filter(extensionVisible).length);
          const actual=await page.locator('#extSecciones .ext-tarjeta').count();
          assert.equal(actual,expected,'all eligible games are shown even before their scripts load');
          if(network.type==='3g')assert(!seen.includes('tutti-frutti.js'),'registration should not download all game scripts on 3G');
          await page.locator('.ext-tarjeta[data-ext="tutti-frutti"]').first().click();
          await page.locator('#tfBots').waitFor({state:'attached',timeout:45000});
          assert(seen.filter(n=>n==='tutti-frutti-datos.js').length>=2,'temporary failure automatically retried');
          // Tutti Frutti abre siempre con su cartel de bienvenida: se cierra antes de volver.
          const bienv=page.locator('#tfBienvX');if(await bienv.isVisible().catch(()=>false))await bienv.click();
          await page.locator('#extAtras').click();
          if(network.type==='3g'){
            await page.locator('.ext-tarjeta[data-ext="sopa-fugaz"]').first().click();
            await page.getByRole('button',{name:'Reintentar',exact:true}).waitFor({state:'visible',timeout:45000});
            await page.getByRole('button',{name:'Volver a juegos',exact:true}).click();
            await page.locator('.ext-tarjeta[data-ext="palabra-secreta"]').first().click();
            await page.waitForFunction(()=>typeof window.PalabraSecreta?.abrir==='function'&&document.querySelector('#extContenido').children.length>0&&!document.querySelector('#extContenido [role="status"]')?.textContent.includes('Preparando'));
            await page.locator('#extAtras').click();
            await page.locator('.ext-tarjeta[data-ext="sopa-fugaz"]').first().click();
            await page.waitForFunction(()=>typeof window.SopaFugaz?.abrir==='function'&&document.querySelector('#extContenido').children.length>0&&!document.querySelector('#extContenido [role="status"]')?.textContent.includes('Preparando'));
          }
          assert.equal(navigationCount,1,'no refresh or relaunch after registration');
          console.log('PASS '+spec.name+' '+network.name+' — new profile, complete catalog, recovery and no reload');
        }finally{
          await context.close();
          await new Promise(r=>server.close(r));
        }
      }
    }finally{await browser.close();}
  }
})().catch(e=>{console.error(e);process.exitCode=1;});
