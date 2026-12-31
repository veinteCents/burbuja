// Guarda en el teléfono, avisa mientras está abierta y une la lógica con la pantalla.
const CLAVE = 'burbuja-iphone';
const SE_GUARDA = ['notas', 'movs', 'habitos', 'historia', 'dia', 'avisados', 'color', 'libre', 'tuvo', 'menu', 'per', 'minutos', 'otro', 'propio', 'foco', 'meta',
  'apps', 'copias', 'mios', 'wRacha', 'wPlata', 'wQue', 'wPer', 'img', 'foto', 'zoom', 'dx', 'dy'];
const LISTAS = ['notas', 'movs', 'habitos', 'apps', 'copias', 'mios'];

function leer() {
  let crudo = null;
  try {
    crudo = localStorage.getItem(CLAVE);
    const d = JSON.parse(crudo) || {}, r = {};
    for (const k of SE_GUARDA) if (k in d && (!LISTAS.includes(k) || Array.isArray(d[k]))) r[k] = d[k];
    return r;
  } catch {
    try { if (crudo) localStorage.setItem(`${CLAVE}-danado`, crudo); } catch { /* sin memoria */ }
    return {};
  }
}

class DCLogic {
  setState(o) {
    const dado = typeof o === 'function' ? o(this.state) : o, cambio = {};
    for (const [k, v] of Object.entries(dado)) if (this.state[k] !== v) cambio[k] = v;
    if (!Object.keys(cambio).length) return;
    this.state = { ...this.state, ...cambio };
    if (Object.keys(cambio).some((k) => SE_GUARDA.includes(k))) this.guardaTodo();
    this.pide();
  }
  guardaTodo() {
    try { localStorage.setItem(CLAVE, JSON.stringify(Object.fromEntries(SE_GUARDA.map((k) => [k, this.state[k]])))); this.fallo = false; } catch {
      if (!this.fallo) { this.fallo = true; setTimeout(() => this.di('No pude guardar en este teléfono'), 0); }
    }
  }
  pide() { if (!this.pedido) this.pedido = setTimeout(() => { this.pedido = 0; this.dibuja(); }, 0); }
}
