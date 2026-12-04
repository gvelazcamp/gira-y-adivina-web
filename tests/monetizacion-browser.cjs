const {chromium}=require("playwright");
const assert=require("node:assert/strict"),fs=require("node:fs"),http=require("node:http"),path=require("node:path");
const root=path.resolve(__dirname,"..");
const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".webp":"image/webp",".png":"image/png"};
(async()=>{
 const server=http.createServer((req,res)=>{
  const p=new URL(req.url,"http://local").pathname;
  const f=path.resolve(root,"."+ (p==="/" ? "/index.html":p));
  if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){res.writeHead(404);return res.end();}
  res.setHeader("Content-Type",mime[path.extname(f)]||"application/octet-stream");fs.createReadStream(f).pipe(res);
 });
 await new Promise(r=>server.listen(0,"127.0.0.1",r));
 const base="http://127.0.0.1:"+server.address().port;
 let browser;
 try{
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({viewport:{width:393,height:852},serviceWorkers:"block"});
  const page=await context.newPage();page.setDefaultTimeout(15000);
  await page.route("**/*",r=>r.request().url().startsWith(base)?r.continue():r.fulfill({status:200,body:""}));
  await page.addInitScript(()=>{localStorage.setItem("gya_nombre","Prueba");localStorage.setItem("gya_avatar","mate");localStorage.setItem("gya_pais","UY");localStorage.setItem("gya_bienvenida_vista","1");const d=new Date();localStorage.setItem("gya_dia_alta",d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"));});
  await page.goto(base,{waitUntil:"load"});
  assert.equal(await page.locator("#svAnuncioVida").count(),0,"disabled by default");
  await page.goto(base+"/?gyaAdsTest=1",{waitUntil:"load"});
  const prepare=()=>page.evaluate(()=>{
   document.querySelector("#splash")?.remove();document.querySelectorAll(".capa.ver").forEach(el=>el.classList.remove("ver"));
   modo="local";S=null;enTutorial=false;meta.vidas=0;meta.proxima=Date.now()+600000;meta.vidasInfinitasHasta=0;
   document.documentElement.classList.remove("tele-modo");
   if($("extShell"))$("extShell").hidden=true;
   abrirPopupSinVidas();
  });
  await prepare();
  const button=page.locator("#svAnuncioVida");
  await page.evaluate(()=>{meta.sinAnuncios=true;abrirPopupSinVidas();});
  assert.equal(await button.isVisible(),false,"purchase without ads respected");
  await page.evaluate(()=>{meta.sinAnuncios=false;abrirPopupSinVidas();});
  await button.click();
  await page.getByRole("button",{name:"Cerrar sin recompensa"}).click();
  assert.equal(await page.evaluate(()=>meta.vidas),0);
  await button.click();
  await page.getByRole("button",{name:"Completar simulación"}).click();
  await page.waitForFunction(()=>meta.vidas===1);
  assert.equal(await page.evaluate(()=>$("capaSinVidas").classList.contains("ver")),false);
  await prepare();await page.evaluate(()=>{modo="tvguest";abrirPopupSinVidas();});
  assert.equal(await button.isVisible(),false,"no anuncios en sala TV");
  await page.goto(base+"/?tele=1&gyaAdsTest=1",{waitUntil:"load"});
  await prepare();assert.equal(await button.isVisible(),false,"URL nativa TV v19");
  console.log("OK: desactivación predeterminada, cancelación, entrega de vida, exclusión TV");

  // Real game popup + native-provider contract, using a simulated Android MessagePort.
  // Entire origin served from checkout; no external traffic or real Google SDK.
  const c2=await browser.newContext({viewport:{width:393,height:852},serviceWorkers:"block",userAgent:"Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/140.0.0.0 Mobile Safari/537.36"});
  const p2=await c2.newPage();p2.setDefaultTimeout(15000);
  const origin="https://girayadivina.com";
  await p2.route("**/*",async r=>{
   const u=new URL(r.request().url());
   if(u.origin!==origin)return r.fulfill({status:200,body:""});
   const f=path.resolve(root,"."+(u.pathname==="/"?"/index.html":u.pathname));
   if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404,body:""});
   return r.fulfill({status:200,contentType:mime[path.extname(f)]||"application/octet-stream",body:fs.readFileSync(f)});
  });
  await p2.addInitScript(()=>{localStorage.setItem("gya_nombre","PruebaNative");localStorage.setItem("gya_avatar","mate");localStorage.setItem("gya_pais","UY");localStorage.setItem("gya_bienvenida_vista","1");});
  await p2.goto(origin+"/?gyaAdsNativeTest=1",{waitUntil:"load"});
  await p2.evaluate(()=>{
   const ch=new MessageChannel();window.testNativePort=ch.port1;window.nativeRequests=[];
   ch.port1.onmessage=e=>{const m=JSON.parse(e.data);if(m.type==='gya-admob-request')window.nativeRequests.push(m);};
   window.dispatchEvent(new MessageEvent("message",{origin:"android-app://girayadivina.com/io.github.gvelazcamp.twa",source:null,ports:[ch.port2],data:""}));
   ch.port1.postMessage(JSON.stringify({v:1,type:"gya-admob-hello",session:"bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb"}));
   document.querySelector("#splash")?.remove();document.querySelectorAll(".capa.ver").forEach(el=>el.classList.remove("ver"));
   modo="local";S=null;enTutorial=false;meta.vidas=0;meta.proxima=Date.now()+600000;meta.vidasInfinitasHasta=0;
   document.documentElement.classList.remove("tele-modo");if($("extShell"))$("extShell").hidden=true;
  });
  await p2.waitForFunction(()=>window.GYAAdsNativeProvider?.ready());
  await p2.evaluate(()=>abrirPopupSinVidas());
  const nativeButton=p2.locator("#svAnuncioVida");await nativeButton.click();
  await p2.waitForFunction(()=>window.nativeRequests.length===1);
  await p2.evaluate(()=>{const r=window.nativeRequests[0];window.testNativePort.postMessage(JSON.stringify({...r,type:"gya-admob-result",earned:false}));});
  await p2.waitForFunction(()=>!$("svAnuncioVida").disabled);
  assert.equal(await p2.evaluate(()=>meta.vidas),0);
  await nativeButton.click();await p2.waitForFunction(()=>window.nativeRequests.length===2);
  await p2.evaluate(()=>{const r=window.nativeRequests[1];const msg=JSON.stringify({...r,type:"gya-admob-result",earned:true});window.testNativePort.postMessage(msg);window.testNativePort.postMessage(msg);});
  await p2.waitForFunction(()=>meta.vidas===1);
  await p2.waitForFunction(()=>!$("capaSinVidas").classList.contains("ver"));
  assert.equal(await p2.evaluate(()=>meta.vidas),1);
  await c2.close();
  console.log("OK native port mock linked to actual game: cancel, one life, duplicate ignored");

 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
