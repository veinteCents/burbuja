// Dibuja una plantilla HTML con {{huecos}}, <sc-if> y <sc-for>. Solo toca lo que cambió.
const HUECO = /\{\{\s*([\w.]+)\s*\}\}/g;
const lee = (amb, ruta) => ruta.split('.').reduce((v, k) => (v == null ? undefined : v[k]), amb);
const SOLO = /^\{\{\s*([\w.]+)\s*\}\}$/;
const valor = (txt) => {
  const uno = SOLO.exec(txt);
  if (uno) return (amb) => lee(amb, uno[1]);
  return (amb) => txt.replace(HUECO, (_, r) => lee(amb, r) ?? '');
};
const SIN_PX = new Set(['opacity', 'zIndex', 'fontWeight', 'flex']);
const estilo = (o) => (typeof o !== 'object' || !o ? o : Object.entries(o).map(([k, v]) =>
  `${k.startsWith('--') ? k : k.replace(/[A-Z]/g, (l) => `-${l.toLowerCase()}`)}: ${typeof v === 'number' && !SIN_PX.has(k) ? `${v}px` : v}`).join('; '));

function poner(el, nombre, v) {
  if (nombre === 'style') { el.style.cssText = estilo(v) ?? ''; return; }
  if (nombre === 'value') { const t = v == null ? '' : String(v); if (el.value !== t) el.value = t; return; }
  if (nombre === 'disabled') { el.disabled = !!v; return; }
  if (v == null || (v === false && !nombre.startsWith('aria-')) || (nombre === 'src' && !v)) el.removeAttribute(nombre);
  else el.setAttribute(nombre, String(v));
}

function pieza(n) {
  if (n.nodeType === Node.TEXT_NODE) {
    if (!n.data.trim() && n.data.includes('\n')) return null;
    const v = valor(n.data), fijo = !n.data.includes('{{');
    return () => {
      const nodo = document.createTextNode(fijo ? n.data : '');
      return { montar: (p, antes) => p.insertBefore(nodo, antes), quitar: () => nodo.remove(), poner: (amb) => { if (fijo) return; const t = String(v(amb) ?? ''); if (nodo.data !== t) nodo.data = t; } };
    };
  }
  if (n.nodeType !== Node.ELEMENT_NODE) return null;
  const hijos = [...n.childNodes].map(pieza).filter(Boolean);
  if (n.localName === 'sc-if') {
    const v = valor(n.getAttribute('value'));
    return () => {
      const marca = document.createComment(''); let dentro = null;
      const fuera = () => { dentro?.forEach((h) => h.quitar()); dentro = null; };
      return {
        montar: (p, antes) => p.insertBefore(marca, antes), quitar: () => { fuera(); marca.remove(); },
        poner: (amb) => {
          if (!v(amb)) return fuera();
          if (!dentro) { dentro = hijos.map((h) => h()); dentro.forEach((h) => h.montar(marca.parentNode, marca)); }
          dentro.forEach((h) => h.poner(amb));
        },
      };
    };
  }
  if (n.localName === 'sc-for') {
    const v = valor(n.getAttribute('list')), como = n.getAttribute('as');
    return () => {
      const marca = document.createComment(''), filas = [];
      const saca = () => filas.pop().forEach((h) => h.quitar());
      return {
        montar: (p, antes) => p.insertBefore(marca, antes), quitar: () => { while (filas.length) saca(); marca.remove(); },
        poner: (amb) => {
          const lista = v(amb) || [];
          while (filas.length > lista.length) saca();
          lista.forEach((x, i) => {
            if (!filas[i]) { filas[i] = hijos.map((h) => h()); filas[i].forEach((h) => h.montar(marca.parentNode, marca)); }
            const a = Object.create(amb); a[como] = x; filas[i].forEach((h) => h.poner(a));
          });
        },
      };
    };
  }
  const fijos = [], vivos = [], eventos = [];
  for (const { name, value } of n.attributes) {
    if (name.startsWith('data-on')) eventos.push([name, valor(value)]);
    else if (value.includes('{{')) vivos.push([name, valor(value)]);
    else if (name !== 'style' && !name.startsWith('hint-')) fijos.push([name, value]);
  }
  const est = n.getAttribute('style'), estFijo = est && !est.includes('{{') ? est : null;
  vivos.sort((a, b) => (a[0] === 'value') - (b[0] === 'value')); // value va después de min y max
  return () => {
    const el = document.createElementNS(n.namespaceURI, n.localName), dichos = {}, oyen = {};
    fijos.forEach(([k, v]) => el.setAttribute(k, v));
    if (estFijo) el.style.cssText = estFijo;
    eventos.forEach(([k]) => {
      const tipo = k === 'data-onchange' && n.getAttribute('type') !== 'file' ? 'input' : k.slice(7);
      el.addEventListener(tipo, (e) => oyen[k]?.(e));
    });
    const dentro = hijos.map((h) => h()); dentro.forEach((h) => h.montar(el, null));
    return {
      montar: (p, antes) => p.insertBefore(el, antes), quitar: () => el.remove(),
      poner: (amb) => {
        for (const [k, v] of vivos) { let x = v(amb); if (k === 'style') x = estilo(x); if (k === 'value' || dichos[k] !== x || !(k in dichos)) { dichos[k] = x; poner(el, k, x); } }
        for (const [k, v] of eventos) { const f = v(amb); oyen[k] = typeof f === 'function' ? f : null; }
        dentro.forEach((h) => h.poner(amb));
      },
    };
  };
}

function plantilla(tpl, donde) {
  const partes = [...tpl.content.childNodes].map(pieza).filter(Boolean).map((h) => h());
  partes.forEach((h) => h.montar(donde, null));
  return (vals) => partes.forEach((h) => h.poner(vals));
}
