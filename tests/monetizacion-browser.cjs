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
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
