/* Visual confirmation only. No payment or reward logic. */
window.showEggPurchaseCelebration=function(sku){
 if(document.getElementById('eggPurchaseCelebration'))return;
 const items={
 egg_starter:['🎁','¡Pack inicial recibido!','Starter pack received!','Aspiradora doméstica + $250','Household vacuum + $250'],
 egg_double_cash:['💰','¡Ganancias dobles activadas!','Double earnings activated!','Dinero de lavado ×2','Washing earnings ×2'],
 egg_no_ads:['🛡️','¡Sin anuncios obligatorios!','No forced ads!','Los anuncios voluntarios siguen disponibles','Optional ads remain available'],
 egg_cash_400:['💵','+$400','+$400','Dinero virtual acreditado','Farm cash credited'],
 egg_cash_1600:['💵','+$1.600','+$1,600','Dinero virtual acreditado','Farm cash credited'],
 egg_cash_7000:['💵','+$7.000','+$7,000','Dinero virtual acreditado','Farm cash credited'],
 egg_final_map:['🏝️','¡Isla de los huevos desbloqueada!','Egg Island unlocked!','Tu aventura final te espera','Your final adventure awaits'],
 egg_card_gallina_dorada:['🐔','¡Gallina Dorada desbloqueada!','Golden Hen unlocked!','Una gallina dorada permanente','A permanent golden hen','gallina_dorada'],
 egg_card_trabajador_extra:['👨‍🌾','¡Trabajador Extra desbloqueado!','Extra Worker unlocked!','Un granjero permanente','A permanent farmer','trabajador_extra'],
 egg_card_capacidad_extra:['📦','¡Capacidad Extra desbloqueada!','Extra Capacity unlocked!','2.000 plazas adicionales','2,000 additional storage spaces','capacidad_extra']
 };
 const item=items[sku];if(!item)return;
 const en=window.GYA_IDIOMA==='en',permanent=!sku.startsWith('egg_cash_'),previous=document.activeElement;
 const make=(tag,css,text)=>{const el=document.createElement(tag);el.style.cssText=css;if(text)el.textContent=text;return el};
 const overlay=make('div','position:fixed;inset:0;z-index:2147483647;background:#09130de8;display:grid;place-items:center;padding:12px;box-sizing:border-box;overflow:auto;touch-action:pan-y');
 overlay.id='eggPurchaseCelebration';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-labelledby','eggPurchaseCelebrationTitle');
 const panel=make('div','position:relative;isolation:isolate;display:flex;flex-direction:column;align-items:center;gap:8px;width:min(100%,480px);max-height:calc(100dvh - 24px);overflow:auto;box-sizing:border-box;padding:clamp(12px,3vw,24px);text-align:center;border:3px solid '+(permanent?'#ffce59':'#72e6a7')+';border-radius:24px;background:radial-gradient(ellipse at 50% 20%,#66521c,#202d20 65%,#101b14);color:#fff;box-shadow:0 0 65px #ffcf5950;font:700 16px/1.3 system-ui');
 const label=make('div','color:#ffdf72;font-weight:900;font-size:clamp(17px,4vw,24px)',en?'✓ Purchase confirmed!':'✓ ¡Compra confirmada!');
 const visual=make('div','display:grid;place-items:center;width:100%;height:clamp(80px,35dvh,300px);position:relative;filter:drop-shadow(0 0 18px #ffdf72)');
 const icon=make('span','font-size:clamp(64px,20vmin,140px);line-height:1',item[0]);visual.append(icon);
 if(item[5]){const img=make('img','display:none;max-width:100%;height:100%;object-fit:contain;border-radius:12px');img.alt=item[en?2:1];img.onload=()=>{icon.style.display='none';img.style.display='block'};img.onerror=()=>img.remove();visual.append(img);img.src='assets/egg-cards/'+item[5]+'.png'}
 const title=make('h2','margin:0;color:#fff1a9;font-size:clamp(22px,5vw,36px);line-height:1.12',item[en?2:1]);title.id='eggPurchaseCelebrationTitle';
 const desc=make('p','margin:0;color:#f0f6ea;font-size:clamp(13px,3vw,17px)',item[en?4:3]);
 const badge=make('strong','padding:6px 12px;border-radius:999px;background:'+(permanent?'#ffce59':'#72e6a7')+';color:#17271c;font-size:12px',permanent?(en?'PERMANENT ON YOUR ACCOUNT':'PERMANENTE EN TU CUENTA'):(en?'CREDITED TO YOUR SAVE':'ACREDITADO EN TU PARTIDA'));
 const ok=make('button','margin-top:5px;width:min(100%,300px);min-height:48px;background:#ffce59;color:#30241a;border:0;border-radius:14px;padding:12px;font:900 20px system-ui;cursor:pointer',en?'Accept':'Aceptar');ok.type='button';ok.onclick=()=>{overlay.remove();if(previous?.isConnected)previous.focus?.({preventScroll:true});else document.getElementById('eggPremiumClose')?.focus()};
 panel.append(label,visual,title,desc,badge,ok);overlay.append(panel);document.body.append(overlay);ok.focus({preventScroll:true});
 if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches&&typeof panel.animate==='function'){
 panel.animate([{opacity:0,transform:'scale(.65)'},{opacity:1,transform:'scale(1.045)',offset:.75},{opacity:1,transform:'scale(1)'}],{duration:560,easing:'ease-out'});
 for(let i=0;i<24;i++){const a=i*Math.PI/12,p=make('span','position:absolute;left:50%;top:40%;width:8px;height:12px;border-radius:2px;background:'+['#ffdf72','#fff','#67d99c','#f8a24d'][i%4]+';pointer-events:none');panel.append(p);const anim=p.animate([{transform:'translate(0,0)',opacity:1},{transform:'translate('+Math.round(Math.cos(a)*210)+'px,'+Math.round(Math.sin(a)*210)+'px) rotate(280deg)',opacity:0}],{duration:1050,delay:i%4*45,fill:'both'});anim.onfinish=()=>p.remove()}
 }
};