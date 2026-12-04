const {chromium}=require("playwright");
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,"..");
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  const ctx=await browser.newContext({serviceWorkers:"block",viewport:{width:393,height:852}});
  const page=await ctx.newPage();
  const origin="https://girayadivina.com";
  const mime={".html":"text/html",".js":"text/javascript",".css":"text/css",".json":"application/json",".webp":"image/webp",".png":"image/png"};
  await page.route("**/*",async r=>{
   const u=new URL(r.request().url());
   if(u.origin!==origin)return r.fulfill({status:200,body:""});
   const f=path.resolve(root,"."+(u.pathname==="/"?"/index.html":u.pathname));
   if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile())return r.fulfill({status:404,body:""});
   return r.fulfill({status:200,contentType:mime[path.extname(f)]||"application/octet-stream",body:fs.readFileSync(f)});
  });
  await page.addInitScript(()=>{
   localStorage.setItem("gya_nombre","PruebaBilling");localStorage.setItem("gya_avatar","mate");localStorage.setItem("gya_pais","uruguay");localStorage.setItem("gya_bienvenida_vista","1");
   window.mockBilling={details:[],consumed:[],purchases:[],completed:[],cancel:false};
   window.getDigitalGoodsService=async method=>{
    if(method!=="https://play.google.com/billing")throw Error("Unexpected method");
    return {getDetails:async ids=>{mockBilling.details.push(...ids);return ids.map(itemId=>({itemId,title:itemId,price:{currency:"USD",value:"0.99"}}));},listPurchases:async()=>mockBilling.purchases,consume:async token=>mockBilling.consumed.push(token)};
   };
   window.PaymentRequest=class{
    constructor(methods){this.sku=methods[0].data.sku;}
    async show(){if(mockBilling.cancel)throw new DOMException("cancel","AbortError");return {details:{token:"test-"+this.sku},complete:async value=>mockBilling.completed.push(value)};}
   };
  });
  await page.goto(origin+"/?app=20",{waitUntil:"load"});
  await page.waitForFunction(()=>typeof tnComprarReal==="function"&&!!tnDigitalGoods);
  const products=await page.evaluate(()=>Object.keys(TN_PRODUCTOS_REALES));
  assert.deepEqual(products.sort(),["monedas_500","monedas_1350","monedas_3500","monedas_8500","vidas_llenas","vidas_infinitas_30min","vidas_infinitas_24h","sin_publicidad","pase_extensiones","pase_extensiones_anual"].sort());
  await page.evaluate(async()=>{meta.vidas=0;meta.proxima=Date.now()+600000;mockBilling.cancel=true;await tnComprarReal("vidas_llenas");});
  assert.equal(await page.evaluate(()=>meta.vidas),0);assert.deepEqual(await page.evaluate(()=>mockBilling.consumed),[]);
  await page.evaluate(async()=>{mockBilling.cancel=false;await tnComprarReal("vidas_llenas");});
  assert.equal(await page.evaluate(()=>meta.vidas===VIDAS_MAX),true);
  assert.deepEqual(await page.evaluate(()=>mockBilling.consumed),["test-vidas_llenas"]);
  await page.evaluate(async()=>{meta.sinAnuncios=false;await tnComprarReal("sin_publicidad");});
  assert.equal(await page.evaluate(()=>meta.sinAnuncios),true);
  assert.deepEqual(await page.evaluate(()=>mockBilling.consumed),["test-vidas_llenas"]);
  await page.evaluate(async()=>{meta.sinAnuncios=false;mockBilling.purchases=[{itemId:"sin_publicidad"},{itemId:"pase_extensiones"}];await tnRestaurarCompras();});
  assert.equal(await page.evaluate(()=>meta.sinAnuncios),true);
  assert.equal(await page.evaluate(()=>paseExtActivo()),true);
  console.log("OK Billing mock: 10 productos, cancelación, consumible, sin publicidad y restauración de suscripción");
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
