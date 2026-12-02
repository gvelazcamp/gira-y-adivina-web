/* Girá y Adiviná — H5 Games Ads. Inactivo hasta aprobación y consentimiento. */
(function (w) {
  "use strict";
  let ready = false, initializing = false, busy = false, count = 0, last = 0;
  const MIN_INTERVAL = 180000;
  const isTV = () => /^\/tele(?:\/|$)/i.test(w.location.pathname) ||
    /Android TV|GoogleTV|Smart-TV|SMART-TV|HbbTV|Tizen|Web0S|webOS|BRAVIA|AFT[A-Z0-9]/i.test(w.navigator.userAgent || "");
  function init(options = {}) {
    const { publisherId, approved = false, consentGranted = false, test = true } = options;
    if (ready || initializing || !approved || !consentGranted || isTV() ||
        !/^ca-pub-\d{16}$/.test(publisherId || "")) return false;
    initializing = true;
    w.adsbygoogle = w.adsbygoogle || [];
    const script = w.document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + publisherId;
    if (test) script.setAttribute("data-adbreak-test", "on");
    script.setAttribute("data-ad-frequency-hint", "180s");
    script.onerror = () => { ready = false; initializing = false; script.remove(); };
    try {
      w.adsbygoogle.push({preloadAdBreaks: "on", sound: "off",
        onReady: () => { ready = true; initializing = false; }});
      w.document.head.appendChild(script);
      return true;
    } catch (_) { initializing = false; return false; }
  }
  // Llamar únicamente tras guardar una partida individual finalizada,
  // por acción del jugador al avanzar desde la pantalla de resultados.
  function afterRound({ solo = false, onContinue, pause, resume } = {}) {
    if (typeof onContinue !== "function") return;
    if (!ready || !solo || isTV() || busy ||
        typeof pause !== "function" || typeof resume !== "function") {
      onContinue(); return;
    }
    count++;
    if (count % 3 !== 0 || Date.now() - last < MIN_INTERVAL) { onContinue(); return; }
    busy = true;
    let finished = false, started = false, watchdog;
    const finish = () => {
      if (finished) return;
      finished = true;
      w.clearTimeout(watchdog);
      busy = false;
      try { if (started) resume(); } finally { onContinue(); }
    };
    // No bloquear el juego si el proveedor no responde antes de mostrar un anuncio.
    watchdog = w.setTimeout(() => { if (!started) { ready = false; finish(); } }, 5000);
    try {
      w.adsbygoogle.push({
        type: "next", name: "solo-round-completed",
        beforeAd: () => { if (finished) return; started = true; last = Date.now(); w.clearTimeout(watchdog); pause(); },
        afterAd: finish,
        adBreakDone: finish
      });
    } catch (_) { finish(); }
  }
  w.GYAAds = Object.freeze({init, afterRound});
})(window);
