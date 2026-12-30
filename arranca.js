const luego = {}; // notas pospuestas: hasta cuándo callar

function arrancaApp() {
  const c = new Component();
  c.state = { ...c.state, ...leer() };
  const pinta = plantilla(document.getElementById('t-panel'), document.getElementById('aqui'));
  const pintaAviso = plantilla(document.getElementById('t-aviso'), document.getElementById('aviso'));
  c.dibuja = () => { const v = c.renderVals(); pinta(v); pintaAviso(v); document.getElementById('aviso').hidden = !v.avisoVisible; };
  c.pospone = () => { const id = c.state.llega; if (id) luego[id] = Date.now() + 10 * 60e3; c.setState({ llega: null, logro: null }); };

  const revisa = () => {
    const ahora = new Date(), hoy = iso(ahora), s = c.state;
    if (s.dia !== hoy) c.setState({ dia: hoy, habitos: s.habitos.map((h) => ({ ...h, hoy: 0 })) });
    if (s.foco && ahora >= s.foco.fin) c.setState({ foco: null, meta: '', duda: false, logro: { titulo: '¡Tiempo cumplido!', dice: s.foco.meta || `${s.foco.minutos} minutos` } });
    if (!c.state.logro && !c.state.llega) {
      const n = notasQueTocan(s.notas, s.avisados, ahora).find((x) => !(luego[x.id] > Date.now()));
      if (n) c.setState({ llega: n.id });
    }
    c.pide(); // "hoy" no se queda viejo
  };
  c.dibuja(); revisa();
  setInterval(revisa, 15000);
  setInterval(() => { if (c.state.foco) { c.setState({ ahora: Date.now() }); if (Date.now() >= c.state.foco.fin) revisa(); } }, 500);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) revisa(); });
  // Si está abierta en dos pestañas, las dos muestran lo mismo.
  addEventListener('storage', (e) => { if (e.key === CLAVE && e.newValue) { c.state = { ...c.state, ...leer() }; c.pide(); } });
  navigator.storage?.persist?.().catch(() => {});
}

// Instalada, o dentro de otra página: va directo a la app. En Safari enseña antes cómo instalarla.
const instalada = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || self !== top;
const abre = () => { document.getElementById('instala').hidden = true; document.getElementById('app').hidden = false; arrancaApp(); };
if (instalada) abre();
else {
  document.getElementById('instala').hidden = false;
  const esIphone = /iPhone|iPad/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  document.getElementById('desde').hidden = esIphone;
  document.getElementById('prueba').addEventListener('click', abre, { once: true });
}
if ('serviceWorker' in navigator && self === top) navigator.serviceWorker.register('sw.js').catch(() => {});
