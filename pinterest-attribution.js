/* UTM Pinterest: first click on this browser, 7 days; no alias, email or fingerprint. */
(function(){
  "use strict";
  const KEY="gya_pinterest_attribution_v1", TTL=7*86400000, q=new URLSearchParams(location.search);
  if(navigator.globalPrivacyControl===true||navigator.doNotTrack==="1")return;
  try{if(window.parent!==window&&window.parent.GyaPinterest){window.GyaPinterest=window.parent.GyaPinterest;return;}}catch(_){}
  const slug=v=>String(v||"").toLowerCase().trim();
  const valid=v=>/^[a-z0-9][a-z0-9_-]{0,95}$/.test(v);
  const campaign=slug(q.get("utm_content")), source=slug(q.get("utm_source"));
  function read(){try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch{return null}}
  function save(p){try{localStorage.setItem(KEY,JSON.stringify(p));return true}catch{return false}}
  let p=read();
  if(p&&Date.now()-p.t>TTL)p=null;
  if(source==="pinterest"&&valid(campaign)&&!p){
    if(!globalThis.crypto?.randomUUID)return;
    let existing=false;try{existing=!!localStorage.getItem("gya_nombre")}catch{return}
    p={campaign,id:crypto.randomUUID(),t:Date.now(),fresh:!existing,events:{visit:""},sent:{}};
    if(!save(p))return;
  }
  if(!p||!valid(p.campaign))return;
  const active=()=>Date.now()-p.t<=TTL;
  const sending=new Set();
  const publishable="sb_publishable_NHKQdADMpHSaSDW9WAlRGA_QLLJkeR7";
  async function flush(){
    if(!active())return;
    for(const [stage,game] of Object.entries(p.events)){
      if(p.sent[stage]||sending.has(stage))continue;
      sending.add(stage);
      try{
        const r=await fetch("https://qfeubudlnoogwzozywph.supabase.co/rest/v1/gya_pinterest_attribution",{method:"POST",keepalive:true,headers:{apikey:publishable,"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({campaign:p.campaign,visitor_id:p.id,stage,game,new_browser:p.fresh})});
        if(r.ok||r.status===409){p.sent[stage]=true;save(p)}
      }catch{}finally{sending.delete(stage)}
    }
  }
  function event(stage,game=""){
    if(!active()||Object.hasOwn(p.events,stage))return;
    if(stage==="registration"&&!p.fresh)return;
    game=slug(game);if(!/^[a-z0-9_-]{0,64}$/.test(game))game="";
    p.events[stage]=game;save(p);void flush();
  }
  window.GyaPinterest=Object.freeze({registration:()=>event("registration"),played:game=>event("played",game)});
  if(document.visibilityState==="visible")void flush();
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")void flush()});
  window.addEventListener("online",flush);
})();
