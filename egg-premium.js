/* Farm premium: optional rewards and verified purchase receipts. */
window.createEggPremium=function(ctx){
 const $=id=>document.getElementById(id),s=ctx.state,T=(es,en)=>window.GYA_IDIOMA==='en'?en:es;
 const bonus=s.eggAdBonus={collectSeconds:0,nextWash:false,lastReward:0,lastInterstitial:0,shipCount:0,...s.eggAdBonus};
 const products=[
 ['egg_starter','Pack inicial','Starter pack','Aspiradora doméstica + $250 virtuales','Household vacuum + $250 farm cash',99],
 ['egg_double_cash','Ganancias dobles para siempre','Double earnings forever','Dinero de lavado ×2','Washing earnings ×2',299],
 ['egg_no_ads','Sin anuncios obligatorios','No forced ads','Los anuncios voluntarios siguen disponibles','Optional rewarded ads remain available',199],
 ['egg_cash_400','$400 virtuales','$400 farm cash','Para herramientas y mejoras','For tools and upgrades',99],
 ['egg_cash_1600','$1.600 virtuales','$1,600 farm cash','Para herramientas y mejoras','For tools and upgrades',199],
 ['egg_cash_7000','$7.000 virtuales','$7,000 farm cash','Para herramientas y mejoras','For tools and upgrades',499],
 ['egg_auto_24h','Recolector automático · 24 h','Auto collector · 24 h','Recolecta mientras jugás durante las próximas 24 horas.','Collects while you play over the next 24 hours.',199]];
 const rewards=[
 ['collect','Recolección ×2','Double collection','Hasta el doble por acción durante 3 minutos de juego.','Up to twice per action for 3 minutes of play.'],
 ['cash','$150 virtuales','$150 farm cash','Dinero para la tienda de la granja.','Cash for the farm shop.'],
 ['wash','Próximo lavado ×2','Double next wash','Duplicá el dinero del próximo lavado.','Double cash from the next completed wash.'],
 ['gift','Regalo sorpresa','Surprise gift','Entre $30 y $100 virtuales.','Between $30 and $100 farm cash.']];
 let open=false,busy=false,syncing=false,db=null,uid=null,receipts=[],catalog=[],autoElapsed=0,liveReady=false;
 const endpoint='https://xyiztozlalyuadllbglr.supabase.co/functions/v1/gya-paypal';
 const client=()=>db||(db=window.supabase?.createClient('https://qfeubudlnoogwzozywph.supabase.co','sb_publishable_NHKQdADMpHSaSDW9WAlRGA_QLLJkeR7'));
 const native=()=>{try{return localStorage.getItem('gya_origen_app')==='playstore'||document.referrer.startsWith('android-app://')||!!window.getDigitalGoodsService||Number(localStorage.getItem('gya_app_version'))>0}catch{return true}};
 const has=sku=>!!uid&&(!s.eggPremiumAccount||s.eggPremiumAccount===uid)&&receipts.some(r=>r.sku===sku);
 const canAd=()=>!ctx.tv&&ctx.active()&&!document.hidden&&window.GYAAdsNativeProvider?.ready()===true;
 const status=msg=>{$('eggPremiumStatus').textContent=msg};
 function noAds(){try{return has('egg_no_ads')||JSON.parse(localStorage.getItem('gya_mundo_meta')||'{}').sinAnuncios===true}catch{return has('egg_no_ads')}}
 function card(root,title,desc,label,disabled,fn,free){const el=document.createElement('div');el.className='eggPremiumCard'+(free?' free':'');const b=document.createElement('b'),d=document.createElement('small'),bt=document.createElement('button');b.textContent=title;d.textContent=desc;bt.type='button';bt.textContent=label;bt.disabled=disabled;bt.onclick=fn;el.append(b,d,bt);root.append(el)}
 function render(){if(!open)return;
 $('eggPremiumTitle').textContent=T('🎁 Extras de la granja','🎁 Farm extras');
 $('eggPremiumInfo').textContent=T('Jugá gratis. Las recompensas y las compras son opcionales.','Play for free. Rewards and purchases are optional.');
 $('eggFreeTitle').textContent=T('Recompensas por anuncios','Ad rewards');$('eggPaidTitle').textContent=T('Tienda premium · dinero real','Premium store · real money');
 $('eggPaidInfo').textContent=native()?T('Compras Android: pendientes de Google Play Billing.','Android purchases: pending Google Play Billing.'):T('Pago único con PayPal Live en USD. El dinero virtual se acredita en esta partida; los beneficios permanentes se recuperan con tu cuenta.','One-time PayPal Live payment in USD. Farm cash is delivered to this save; permanent benefits are restored with your account.');
 $('eggRestore').textContent=T('Revisar / recuperar compras','Review / restore purchases');$('eggRestore').disabled=busy;
 const free=$('eggRewardCards');free.replaceChildren();
 for(const [id,es,en,de,den] of rewards){const wait=Math.max(0,Math.ceil((60000-(Date.now()-bonus.lastReward))/1000)),active=id==='collect'&&bonus.collectSeconds>0||id==='wash'&&bonus.nextWash;
 card(free,T(es,en),T(de,den),active?T('Activo','Active'):wait?wait+' s':T('▶ Ver anuncio','▶ Watch ad'),busy||active||wait>0||!canAd(),()=>watch(id),true)}
 const paid=$('eggPaidCards');paid.replaceChildren();for(const [sku,es,en,de,den,cents] of products){const p=catalog.find(x=>x.sku===sku),enabled=p?.enabled===true&&p.usd_cents===cents&&!native()&&liveReady,owned=p&&!p.consumable&&has(sku);card(paid,T(es,en),T(de,den),owned?T('✓ Comprado','✓ Purchased'):'US$'+(cents/100).toFixed(2)+(enabled?' · PayPal':' · '+T('Próximamente','Coming soon')),busy||owned||!enabled,()=>purchase(sku,cents))}
 }
 async function call(body){const session=(await client()?.auth.getSession())?.data?.session;if(!session||session.user.id!==uid)throw Error('auth');const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify(body)});const j=await r.json();if(!r.ok)throw Error(j.error||String(r.status));return j}
 function device(){let d=localStorage.getItem('gya_egg_purchase_device');if(!d){d=crypto.randomUUID();localStorage.setItem('gya_egg_purchase_device',d)}return d}
 async function sync(){if(ctx.tv||syncing)return;syncing=true;try{const c=client();if(!c)return;const cat=await c.from('gya_egg_products').select('sku,enabled,usd_cents,consumable');if(!cat.error)catalog=cat.data||[];const session=(await c.auth.getSession()).data?.session;const u=session?.user?.id||null;if(uid!==u){uid=u;receipts=[]}if(!native()){try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({accion:'salud'})});const health=await r.json();liveReady=r.ok&&health.paypal===true&&health.base===true&&health.modo==='live'}catch{liveReady=false}}else liveReady=false;if(!uid)return;
 const p=new URLSearchParams(location.search),returned=p.get('pago'),token=p.get('token');let pending=null;try{pending=JSON.parse(localStorage.getItem('gya_egg_paypal_pending')||'null')}catch{}
 if(returned){for(const k of ['pago','token','PayerID'])p.delete(k);history.replaceState(history.state,'',location.pathname+(p.toString()?'?'+p.toString():'')+location.hash)}
 if(!native()&&returned==='cancelado'){localStorage.removeItem('gya_egg_paypal_pending');status(T('Pago cancelado.','Payment canceled.'))}else if(!native()){const order=returned==='ok'&&token?token:pending?.id;if(order)try{const j=await call({accion:'capturar',orderId:order});if(j.ok){localStorage.removeItem('gya_egg_paypal_pending');status(T('Pago confirmado.','Payment confirmed.'))}}catch{}}
 const list=await call({accion:'egg_mis_compras'});if(uid!==u)return;receipts=list.compras||[];
 if(ctx.active()&&(!s.eggPremiumAccount||s.eggPremiumAccount===uid)){s.eggAppliedReceipts=Array.isArray(s.eggAppliedReceipts)?s.eggAppliedReceipts:[];
 for(const r of receipts){if(!r.benefit?.cash||r.delivery_ack_at)continue;if(s.eggAppliedReceipts.includes(r.id)){await call({accion:'egg_ack',id:r.id,device:device()});continue}
 const claim=await call({accion:'egg_claim',id:r.id,device:device()});if(!claim.acreditar||claim.fila?.id!==r.id)continue;
 const amount=Number(claim.fila.benefit.cash);if(!Number.isSafeInteger(amount)||amount<=0)continue;
 s.eggPremiumAccount=uid;s.cash+=amount;s.eggAppliedReceipts.push(r.id);if(!ctx.save()){s.cash-=amount;s.eggAppliedReceipts.pop();throw Error('save')}await call({accion:'egg_ack',id:r.id,device:device()});
 }ctx.hud()}
 }catch(e){if(open)status(T('No se pudieron sincronizar las compras.','Could not sync purchases.'))}finally{syncing=false;render()}}
 async function purchase(sku,cents){if(busy||native()||!liveReady||!catalog.some(x=>x.sku===sku&&x.enabled===true&&x.usd_cents===cents))return;busy=true;render();try{if(!uid){if(confirm(T('Para comprar necesitás entrar con Google. ¿Continuar?','Sign in with Google to buy. Continue?')))await client().auth.signInWithOAuth({provider:'google',options:{redirectTo:location.origin+'/agarrame-un-huevo.html'}});return}if(s.eggPremiumAccount&&s.eggPremiumAccount!==uid)throw Error('profile');if(!confirm(T('¿Confirmás abrir PayPal por US$','Open PayPal for US$')+(cents/100).toFixed(2)+'?'))return;if(!ctx.save())throw Error('save');const j=await call({accion:'crear',sku,ruta:'/agarrame-un-huevo.html'});const url=new URL(j.aprobar);if(url.protocol!=='https:'||!/(^|\.)paypal\.com$/.test(url.hostname))throw Error('approval');localStorage.setItem('gya_egg_paypal_pending',JSON.stringify({id:j.orderId,sku}));location.href=url.href}catch{status(T('No se pudo abrir PayPal. Revisá tus compras.','Could not open PayPal. Review your purchases.'))}finally{busy=false;render()}}
 async function watch(id){if(busy||!canAd()||Date.now()-bonus.lastReward<60000||id==='collect'&&bonus.collectSeconds>0||id==='wash'&&bonus.nextWash)return;busy=true;render();status(T('Preparando anuncio…','Preparing ad…'));ctx.mute();try{if(await window.GYAAdsNativeProvider.show('rewarded')===true){bonus.lastReward=Date.now();if(id==='collect')bonus.collectSeconds=180;else if(id==='wash')bonus.nextWash=true;else s.cash+=id==='cash'?150:30+Math.floor(Math.random()*71);ctx.hud();status(T('¡Recompensa recibida!','Reward received!'))}else status(T('No hubo confirmación. No se entregó recompensa.','Ad not confirmed. No reward granted.'))}catch{status(T('Anuncio no disponible.','Ad unavailable.'))}finally{busy=false;ctx.unmute();render()}}
 function show(){if(ctx.tv||!ctx.active()||open)return;open=true;ctx.pause();$('eggPremium').hidden=false;status(T('Consultando disponibilidad…','Checking availability…'));render();void sync().finally(()=>{if(open){render();if(!native()&&!liveReady)status(T('No se pudo verificar PayPal Live. No se puede cobrar en este momento.','PayPal Live could not be verified. Payments are currently unavailable.'));else if(!canAd()&&native())status(T('Los anuncios se habilitan cuando Android confirma su conexión.','Ads become available when Android confirms its connection.'));else status('')}})}
 function close(){if(busy||!open)return;open=false;$('eggPremium').hidden=true;ctx.resume()}
 function tick(dt){if(bonus.collectSeconds>0)bonus.collectSeconds=Math.max(0,bonus.collectSeconds-dt);if(!uid||s.eggPremiumAccount&&s.eggPremiumAccount!==uid)return;const until=receipts.filter(r=>r.sku==='egg_auto_24h').reduce((n,r)=>Math.max(n,Date.parse(r.verified_at)+86400000),0);if(Date.now()>=until)return;autoElapsed+=dt;if(autoElapsed>=5){autoElapsed=0;ctx.autoCollect()}}
 function cash(earned){if(has('egg_double_cash'))earned*=2;if(bonus.nextWash){earned*=2;bonus.nextWash=false}return earned}
 function ship(){bonus.shipCount=Math.min(3,bonus.shipCount+1);if(bonus.shipCount<3||Date.now()-bonus.lastInterstitial<300000||noAds()||!canAd()||ctx.shop())return;queueMicrotask(async()=>{if(ctx.shop()||busy||noAds()||!canAd())return;busy=true;ctx.pause();ctx.mute();bonus.lastInterstitial=Date.now();try{if(await window.GYAAdsNativeProvider.show('interstitial'))bonus.shipCount=0}catch{}finally{busy=false;ctx.save();ctx.unmute();ctx.resume()}})}
 $('eggOffersBtn').onclick=$('eggPremiumBtn').onclick=show;$('eggPremiumClose').onclick=close;$('eggRestore').onclick=()=>void sync();addEventListener('keydown',e=>{if(open){e.stopImmediatePropagation();if(e.code==='Escape')close()}},true);
 setInterval(()=>{if(open&&!busy)render()},1000);
 return{has,sync,tick,cash,ship,collectMultiplier:()=>bonus.collectSeconds>0?2:1,busy:()=>busy};
};