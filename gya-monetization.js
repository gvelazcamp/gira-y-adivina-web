/* GYA: telemetría comercial mínima. No decide ni valida ninguna compra. */
(function(){
  'use strict';
  const surface=location.pathname.endsWith('/agarrame-un-huevo.html')?'farm':'main';
  const endpoint='https://qfeubudlnoogwzozywph.supabase.co/rest/v1/gya_monetization_events';
  const key='sb_publishable_NHKQdADMpHSaSDW9WAlRGA_QLLJkeR7';
  const events=new Set(['session_open','game_start','store_open','store_ready','store_unavailable','product_select','auth_required','checkout_start','cancel','pending','error','checkout_result']);
  const skus=new Set(['store','monedas_500','monedas_1350','monedas_3500','monedas_8500','vidas_llenas','vidas_infinitas_30min','vidas_infinitas_24h','sin_publicidad','pase_extensiones','pase_extensiones_anual','egg_starter','egg_double_cash','egg_no_ads','egg_cash_400','egg_cash_1600','egg_cash_7000','egg_final_map','egg_card_gallina_dorada','egg_card_trabajador_extra','egg_card_capacidad_extra']);
  const once=new Set(['session_open','game_start','store_open','store_ready','store_unavailable']);
  const sent=new Set();
  const storageKey='gya_monetization_session_v1';
  let memory=null,requests=0;
  function excluded(){
    try{return navigator.doNotTrack==='1'||navigator.globalPrivacyControl===true||localStorage.getItem('gya_analytics_optout')==='1'||new URLSearchParams(location.search).get('tv')==='1';}catch(_){return true;}
  }
  function session(){
    let r=memory;
    try{r=JSON.parse(sessionStorage.getItem(storageKey)||'null')||r;}catch(_){}
    const t=Date.now();
    if(!r||!r.id||t-r.last>1800000||t<r.last){
      r={id:crypto.randomUUID(),last:t};sent.clear();requests=0;
    }
    r.last=t;memory=r;
    try{sessionStorage.setItem(storageKey,JSON.stringify(r));}catch(_){}
    return r.id;
  }
  function platform(){
    try{
      const origin=localStorage.getItem('gya_origen_app');
      if(origin==='playstore'||String(document.referrer||'').startsWith('android-app://')||Number(localStorage.getItem('gya_app_version'))>0)return 'google_play';
      if(origin==='instalada_web'||matchMedia('(display-mode: standalone)').matches||navigator.standalone===true)return 'pwa';
      return 'web';
    }catch(_){return 'unknown';}
  }
  function emit(event,sku='store'){
    try{
      if(excluded()||!events.has(event)||!skus.has(sku)||!crypto.randomUUID)return;
      if(event==='session_open'&&document.hidden)return;
      const id=session(),p=platform(),tag=event+'|'+sku+'|'+p;
      if(once.has(event)&&sent.has(tag))return;
      if(requests>=120)return;
      if(once.has(event))sent.add(tag);
      requests++;
      void fetch(endpoint,{method:'POST',keepalive:true,credentials:'omit',headers:{apikey:key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({session_id:id,event,surface,platform:p,sku})}).then(r=>{if(!r.ok&&once.has(event))sent.delete(tag);}).catch(()=>{if(once.has(event))sent.delete(tag);});
    }catch(_){}
  }
  window.GyaMonetization=Object.freeze({emit});
  const opened=()=>{if(!document.hidden)emit('session_open');};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',opened,{once:true});else opened();
  document.addEventListener('visibilitychange',opened);
})();
