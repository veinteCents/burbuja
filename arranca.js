const luego = {}; // notas pospuestas: hasta cuándo callar

async function arrancaApp() {
  const c = new Component();
  c.state = { ...c.state, ...leer() };
  await abreFotos(c.state);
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
  setInterval(() => { // el carrusel pasa solo mientras se ve
    if (c.state.vista === 'widgets' && !document.hidden && c.state.mios.some((w) => w.tipo === 'carrusel')) c.setState({ paso: c.state.paso + 1 });
  }, 1500);
  addEventListener('resize', () => c.pide());
  document.addEventListener('visibilitychange', () => { if (!document.hidden) revisa(); });
  // Si está abierta en dos pestañas, las dos muestran lo mismo.
  addEventListener('storage', (e) => { if (e.key === CLAVE && e.newValue) { c.state = { ...c.state, ...leer() }; c.pide(); } });
  navigator.storage?.persist?.().catch(() => {});
}

// Instalada, o dentro de otra página: va directo a la app. En Safari enseña antes cómo instalarla.
const INSTALADA = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches || self !== top;
let arrancada = false;
function ensena(si) {
  document.getElementById('instala').hidden = !si; document.getElementById('app').hidden = si;
  if (!si && !arrancada) { arrancada = true; arrancaApp(); }
}
if (!INSTALADA) {
  const ua = navigator.userAgent, esIphone = /iPhone|iPad/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1);
  document.getElementById('desde').hidden = esIphone;
  document.getElementById('otra').hidden = !esIphone || /Safari\//.test(ua); // los navegadores de dentro de otras apps no dicen Safari
  document.getElementById('prueba').addEventListener('click', () => ensena(false));
  document.getElementById('enlace').addEventListener('click', (e) => {
    const dice = (t) => { e.target.textContent = t; };
    navigator.clipboard.writeText(location.href).then(() => dice('Copiado'), () => dice(location.href));
  });
}
ensena(!INSTALADA);
if ('serviceWorker' in navigator && self === top) navigator.serviceWorker.register('sw.js').catch(() => {});
