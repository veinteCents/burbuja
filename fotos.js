// Las fotos se guardan achicadas en el teléfono, aparte de las notas. El estado solo lleva su nombre.
const FOTOS = new Map();
const verFoto = (n) => FOTOS.get(n) || '';
let caja = null;
const pide = (r) => new Promise((si, no) => { r.onsuccess = () => si(r.result); r.onerror = () => no(r.error); });
const cajon = (modo) => caja.transaction('fotos', modo).objectStore('fotos');

async function abreFotos(estado) {
  try {
    const r = indexedDB.open('burbuja-fotos', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('fotos');
    caja = await pide(r);
    const usadas = new Set([estado.foto, ...estado.mios.flatMap((w) => [w.foto, ...(w.fotos || [])])]);
    for (const n of await pide(cajon('readonly').getAllKeys())) {
      if (usadas.has(n)) FOTOS.set(n, URL.createObjectURL(new Blob([await pide(cajon('readonly').get(n))])));
      else await pide(cajon('readwrite').delete(n)); // ya nadie la usa
    }
  } catch { /* sin sitio para fotos: lo demás sigue */ }
}

async function achica(archivo) {
  const url = URL.createObjectURL(archivo);
  try {
    const im = new Image(); im.src = url; await im.decode();
    const k = Math.min(1, 1200 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
    c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    return await new Promise((si) => c.toBlob(si, archivo.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.85));
  } finally { URL.revokeObjectURL(url); }
}

async function guardaFoto(archivo) {
  try {
    const b = await achica(archivo), n = `foto-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const datos = await b.arrayBuffer(); // antes de abrir la caja: si no, se cierra sola
    await pide(cajon('readwrite').put(datos, n));
    FOTOS.set(n, URL.createObjectURL(b));
    return n;
  } catch { return null; }
}

// Abre el carrete. Devuelve null si la persona no elige nada.
function buscaImagen(cuantas = 1) {
  return new Promise((listo) => {
    const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.multiple = cuantas > 1;
    i.addEventListener('cancel', () => listo(null));
    i.addEventListener('change', async () => {
      const todas = [...i.files], fotos = [];
      for (const f of todas.slice(0, cuantas)) { const n = await guardaFoto(f); if (n) fotos.push(n); }
      listo(todas.length ? { foto: fotos[0] || null, fotos, sobran: Math.max(0, todas.length - cuantas) } : null);
    });
    i.click();
  });
}
