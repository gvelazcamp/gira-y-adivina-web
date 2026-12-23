/* Sala TV test access. Same game/state engine; TV displays, phones answer. */
(() => {
  'use strict';
  const params = new URLSearchParams(location.search);
  const host = params.get('tvhost') === '1';
  const guest = !!params.get('tv');
  const puente = params.get('puente') === '1' && window.parent !== window;
  if (!host && !guest) return;
  document.body.classList.add(host ? 'tv-screen' : 'tv-phone');
  $('codigoInput').maxLength=6;
  // TV sessions do not enroll the display/guest in onboarding or shop promotions.
  tutChequearBienvenida = () => {};
  ptChequearAutoPopup = () => {};
  mostrarPromptIOS = () => {};
  const cleanText = (value, max) => String(value || '').replace(/[<>&"']/g, '').slice(0, max);
  let lastSeen = Date.now(), joined = false, rejected = false;
  const status = document.createElement('div');
  status.id = 'tvConnection'; status.setAttribute('role', 'status');
  document.body.appendChild(status);
  const oldHost = recibirTVHost;
  recibirTVHost = function (d) {
    if (!d || typeof d !== 'object' || typeof d.pid !== 'string' || !/^p[a-z0-9]{1,40}$/i.test(d.pid)) return;
    const known = familiaJugadores.some(j => j.id === d.pid);
    if (d.a === 'tv_hola') {
      if (!known && (tvPartidaIniciada || familiaJugadores.length >= 6)) {
        enviar({tipo:'tv_rechazo', pid:d.pid, mensaje:tvPartidaIniciada ? 'La partida ya empezó. Esperá una nueva sala.' : 'La sala está completa (6 jugadores).'});
        return;
      }
      d = {...d, n:cleanText(d.n, 12) || 'Jugador',
        av:/^[a-z0-9_-]+$/i.test(d.av || '') ? d.av : null,
        frame:/^[a-z0-9_-]+$/i.test(d.frame || '') ? d.frame : null};
      if (known) {
        // Recovery snapshot without re-rendering TV or restarting its clocks/animations.
        emitirTVLobby();
        if (S) enviar({tipo:'estado', v:V});
        return;
      }
    } else if (!known) return;
    if (d.a === 'resolver') {
      if (typeof d.txt !== 'string') return;
      d = {...d, txt:cleanText(d.txt, 160)};
      if (!d.txt.trim()) return;
    }
    if (d.a === 'letra' && (typeof d.l !== 'string' || !LETRAS.includes(d.l))) return;
    if (d.a === 'reaccion' && !['👏','😱','🤣','🔥'].includes(d.e)) return;
    oldHost(d);
  };
  // Ruleta abierta desde «Juegos en la tele» (29/11/2026, Vale): la tele puede volver a su menú de juegos
  // con el control y los celulares vuelven solos a la sala de la tele.
  const teleCod = String(params.get(host ? 'avisar' : 'telesala') || '').toUpperCase();
  const desdeTele = /^[A-Z0-9]{5}$/.test(teleCod);
  const urlTele = extra => { const u = new URL('index.html', location.href); Object.entries(extra).forEach(([k,v]) => u.searchParams.set(k, v)); if (params.get('telered') === 'local') u.searchParams.set('telered','local'); return u.href; };
  let volviendo = false;
  function volverMenuTele() {
    if (volviendo) return; volviendo = true;
    for (let k = 0; k < 4; k++) setTimeout(() => { try { enviar({tipo:'tv_volver_tele', tele:teleCod}); } catch (e) {} }, k * 250);
    setTimeout(() => { location.href = urlTele({tele:'1', cod:teleCod}); }, 1100);
  }
  if (host && desdeTele) window.gyaTVBack = () => { if (puente) { try { parent.postMessage({t:'gya-ruleta-puente', a:'menu'}, location.origin); } catch (e) {} return true; } volverMenuTele(); return true; };
  const oldGuest = recibirTVGuest;
  recibirTVGuest = function (d) {
    if (!d || typeof d !== 'object') return;
    if (d.tipo === 'tv_volver_tele') {
      if (guest && desdeTele && d.tele === teleCod && !volviendo) { volviendo = true; location.href = urlTele({telecel:teleCod, n:cleanText(params.get('tvname') || $('miNombre').value, 14)}); }
      return;
    }
    if (d.tipo === 'tv_rechazo' && d.pid === tvId) {
      rejected = true;
      clearInterval(holaTimer); holaTimer = null;
      $('estado').textContent = d.mensaje;
      status.textContent = d.mensaje;
      if(mq)mq.end(true);
      return;
    }
    if (d.tipo === 'estado' && (!d.v || !Array.isArray(d.v.jug) || !d.v.jug.some(j => j.id === tvId))) return;
    lastSeen = Date.now(); joined = true; status.textContent = '';
    oldGuest(d);
    if (d.tipo === 'estado') {
      const canAnswer = V.fase === 'bonus_resolver' ? !(V.bonusListos || [])[tvMiIndex]
        : V.fase === 'tossup' ? V.tossPausado && V.tossRespondedor === tvMiIndex
        : ['girar','consonante','vocal'].includes(V.fase) && V.turno === tvMiIndex;
      if (!canAnswer) $('tvcRespuestaWrap').classList.remove('ver');
      $('tvcEnviarResp').disabled = !canAnswer;
      if (V.fase === 'tv_resultado') {
        $('tvcEstado').textContent = 'Mirá el resultado en la tele…';
        $('tvcResolver').disabled = true;
      }
    }
  };
  window.gyaTVReconnect = () => {
    if (modo === 'tvguest') enviar({a:'tv_hola', n:$('miNombre').value.trim() || 'Jugador', av:perfil.avatar || null, frame:frameEquipado || null});
    else if(modo === 'tvhost') { emitirTVLobby(); if(S)enviar({tipo:'estado',v:V}); }
  };
  const oldLobby = renderTVLobby;
  renderTVLobby = function () {
    oldLobby();
    let link = document.getElementById('tvJoinAddress');
    if (!link) {
      link = document.createElement('p'); link.id = 'tvJoinAddress';
      $('tvCodigo').before(link);
    }
    link.textContent = 'En tu celular abrí: ' + new URL('sala-rueda.html', location.href).href;
  };
  // Keep navigation within the frontmost visible modal. Focus cannot escape behind it.
  function buttons() {
    const modal = [...document.querySelectorAll('.ver')].filter(e =>
      getComputedStyle(e).position === 'fixed' && e.getBoundingClientRect().width > 0)
      .sort((a,b) => (Number(getComputedStyle(b).zIndex)||0) - (Number(getComputedStyle(a).zIndex)||0))[0];
    const root = modal || document;
    return [...root.querySelectorAll('button, a[href], input')].filter(e => {
      const r = e.getBoundingClientRect();
      return !e.disabled && r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden';
    });
  }
  window.gyaTVRemote = direction => {
    if (!host) return;
    const all = buttons(); if (!all.length) return;
    const current = document.activeElement;
    if (!all.includes(current)) { all[0].focus(); return; }
    if (direction === 'select') { current.click(); return; }
    const r = current.getBoundingClientRect(), x = r.x+r.width/2, y = r.y+r.height/2;
    const candidates = all.filter(e=>e!==current).map(e=> {
      const t=e.getBoundingClientRect(), dx=t.x+t.width/2-x, dy=t.y+t.height/2-y;
      const primary=direction==='down'?dy:direction==='up'?-dy:direction==='right'?dx:-dx;
      const secondary=direction==='down'||direction==='up'?Math.abs(dx):Math.abs(dy);
      return {e,primary,score:primary+secondary*2};
    }).filter(t=>t.primary>2).sort((a,b)=>a.score-b.score);
    if(candidates.length)candidates[0].e.focus();
  };
  document.addEventListener('keydown', e => {
    if (!host) return;
    const dir = {ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'select'}[e.key];
    if (dir) { e.preventDefault(); window.gyaTVRemote(dir); }
  });
  window.addEventListener('DOMContentLoaded', () => {
    if (host) {
      $('bBienvenidaTVJugar').textContent = 'Mostrar código de sala';
      $('bBienvenidaTVNo').textContent = 'Volver';
      $('bAnuncioTVSortear').textContent = 'Sortear quién empieza';
      $('salioGiroTVBtn').textContent = 'Empezar partida';
      $('bTVSalir').textContent = 'Crear otra sala';
      $('bTVSalir').onclick = () => { if(confirm('¿Cerrar esta sala y crear otra?'))location.href='?tvhost=1'; };
      $('bBienvenidaTVNo').onclick = () => { $('capaBienvenidaTV').classList.remove('ver'); $('tvLobby').style.display='block'; renderTVLobby(); };
      $('rtvSalir').onclick = () => { location.href='?tvhost=1'; };
    } else {
      const name = cleanText(params.get('tvname') || $('miNombre').value, 12);
      if (name) { $('miNombre').value=name; unirseTV(params.get('tv').toUpperCase()); }
      else location.replace(new URL('sala-rueda.html?codigo='+encodeURIComponent(params.get('tv')),location.href).href);
    }
    // Leave query parameters intact on phone reload for recovery with the same session ID.
    if (host && desdeTele && !puente) {
      const menu=document.createElement('button'); menu.id='tvVolverTele'; menu.type='button';
      menu.textContent='⟵ Menú de juegos';
      menu.onclick=()=>{ if (menu.dataset.armado && Date.now()-Number(menu.dataset.armado) < 4000) { menu.textContent='Volviendo al menú…'; volverMenuTele(); return; }
        menu.dataset.armado=String(Date.now()); menu.textContent='OK otra vez para volver al menú';
        setTimeout(()=>{ if (!volviendo && Date.now()-Number(menu.dataset.armado) >= 3900) { delete menu.dataset.armado; menu.textContent='⟵ Menú de juegos'; } }, 4000); };
      document.body.appendChild(menu);
    }
    if (guest && desdeTele && !puente) {
      const back=document.createElement('button'); back.id='tvVolverTele'; back.type='button';
      back.textContent='⟵ Juegos de la tele';
      back.onclick=()=>{ if(confirm('¿Volver a los juegos de la tele? Salís de la Ruleta.')) location.href=urlTele({telecel:teleCod, n:cleanText(params.get('tvname') || $('miNombre').value, 14)}); };
      document.body.appendChild(back);
    }
    if (!puente) {
    const exit=document.createElement('button'); exit.id='tvTestExit';
    exit.textContent=host?'Nueva sala':'Salir de Sala TV';
    exit.onclick=()=>{if(confirm(host?'¿Cerrar la partida y crear una sala nueva?':'¿Salir de esta sala?'))location.href=host?'?tvhost=1':'sala-rueda.html';};
    document.body.appendChild(exit);
    }
    setInterval(()=>{
      if(rejected)return;
      if (!mq || !mq.connected) status.textContent='Sin conexión. Intentando reconectar…';
      else if (guest && Date.now()-lastSeen>14000) status.textContent=joined?'No responde la tele. Mantenela abierta o volvé a entrar con un código nuevo.':'No encontramos la sala. Revisá el código y que la tele esté conectada.';
      else status.textContent='';
      if(host && !buttons().includes(document.activeElement)) { const first=buttons()[0]; if(first)first.focus(); }
    },1000);
  });
})();
