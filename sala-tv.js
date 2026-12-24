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
  /* 24/12/2026 (Gonzalo: «siempre tengo que jugar contra un bot online»): en la Ruleta de «Juegos en la tele»
     (?puente=1&bot=<nombre>) se suma un rival online (pid "pbot") que juega solo: gira, elige letras, compra vocales,
     resuelve cuando ya casi se ve la frase, intenta la Prueba de Velocidad y la Ronda Bonus, limpia el lodo y rompe el hielo.
     Usa el mismo camino que un celular (recibirTVHost) y las mismas ideas que el bot del juego (letraHumana, candidatos). */
  const botNombre = host && puente ? cleanText(params.get('bot'), 12) : '';
  if (botNombre) {
    const BID = 'pbot';
    const mandarBot = o => { try { recibirTVHost({ ...o, pid: BID }); } catch (e) {} };
    const AVS = ['avatar-02','avatar-05','avatar-07','avatar-09','avatar-12','avatar-14','avatar-17','avatar-19'];
    const av = AVS[Math.floor(Math.random() * AVS.length)];
    let unido = false, proximo = 0, tossClave = '', tossPlan = null, bonusClave = '', esperaResolver = null;
    const unir = () => { if (unido || tvPartidaIniciada) return; unido = true; mandarBot({ a: 'tv_hola', n: botNombre, av }); };
    setTimeout(() => { const esp = setInterval(() => { if (unido || tvPartidaIniciada) { clearInterval(esp); return; } if (familiaJugadores.length || Date.now() - t0 > 6000) { unir(); clearInterval(esp); } }, 300); }, 400);
    const t0 = Date.now();
    const erronea = () => { try { const c = candidatos().map(x => x.t).filter(x => norm(x) !== norm(S.frase)); if (c.length) return c[Math.floor(Math.random() * c.length)]; } catch (e) {}
      const p = S.frase.split(''); const i = p.findIndex((c, k) => c !== ' ' && k > 1); if (i >= 0) p[i] = p[i] === 'A' ? 'E' : 'A'; return p.join(''); };
    const ratio = () => { const l = [...S.frase].filter(c => c !== ' '); return l.length ? l.filter(c => S.abiertas.has(c)).length / l.length : 0; };
    setInterval(() => {
      if (!S || !unido || typeof S.frase !== 'string') return;
      const idx = S.jug.findIndex(j => j.id === BID); if (idx < 0) return;
      const ahora = Date.now(), f = S.fase, j = S.jug[idx];
      /* Prueba de Velocidad: un plan por frase (a veces no la sabe), reacciona una sola vez */
      if (f === 'tossup') {
        if (tossClave !== S.frase) { tossClave = S.frase; const r = Math.random();
          tossPlan = r < .3 ? null : { umbral: .55 + Math.random() * .35, prec: .5 + Math.random() * .35, hecho: false }; }
        if (!tossPlan || tossPlan.hecho || S.tossPausado || animando) return;
        const tot = [...S.frase].filter(c => c !== ' ').length, rev = S.tossPos ? S.tossPos.size : 0;
        if (tot && rev / tot >= tossPlan.umbral) { tossPlan.hecho = true; mandarBot({ a: 'toss_pausa' });
          const ok = Math.random() < tossPlan.prec; setTimeout(() => { if (S && S.fase === 'tossup' && S.tossPausado) mandarBot({ a: 'resolver', txt: ok ? S.frase : erronea() }); }, 1400 + Math.random() * 1400); }
        return;
      }
      /* Ronda Bonus en Sala TV: todos responden a la vez */
      if (f === 'bonus_resolver') {
        if (bonusClave !== S.frase) { bonusClave = S.frase; const ok = Math.random() < .45;
          setTimeout(() => { if (S && S.fase === 'bonus_resolver' && !(S.bonusListos || [])[idx]) mandarBot({ a: 'resolver', txt: ok ? S.frase : erronea() }); }, 5000 + Math.random() * 9000); }
        return;
      }
      if (S.turno !== idx || animando || ahora < proximo) return;
      const pausa = () => { proximo = ahora + 1300 + Math.random() * 1500; };
      if (f === 'lodo') { pausa(); setTimeout(() => mandarBot({ a: 'lodo_limpio' }), 900); return; }
      const hielo = Object.keys(j.hielo || {}); if (hielo.length) { proximo = ahora + 350; mandarBot({ a: 'hielo_tap', l: hielo[0] }); return; }
      if (f === 'consonante') { const c = letraHumana('cons'); pausa(); if (c) mandarBot({ a: 'letra', l: c }); return; }
      if (f === 'vocal') { const v = letraHumana('voc'); pausa(); if (v) mandarBot({ a: 'letra', l: v }); return; }
      if (f !== 'girar') return;
      if (!esperaResolver) { esperaResolver = ahora + 900 + Math.random() * 1300; return; }
      if (ahora < esperaResolver) return; esperaResolver = null; pausa();
      const r = ratio(), plata = j.ronda || 0;
      let chance = Math.pow(Math.max(0, (r - .5) / .5), 1.7) * .8; if (plata >= 800) chance *= 1.35; if (plata === 0) chance *= .45;
      if (r > .5 && Math.random() < chance) { const c = candidatos(); mandarBot({ a: 'resolver', txt: c.length ? c[Math.floor(Math.random() * c.length)].t : S.frase }); return; }
      const vocLibres = [...VOCALES].filter(x => !S.usadas.has(x));
      if (vocLibres.length && plata >= 250 && (consRestantes() === 0 || (plata >= 700 && r < .6 && Math.random() < .3))) { mandarBot({ a: 'vocal' }); return; }
      if (consRestantes() === 0) { const c = candidatos(); mandarBot({ a: 'resolver', txt: c.length ? c[0].t : S.frase }); return; }
      mandarBot({ a: 'girar' });
    }, 400);
  }
})();
