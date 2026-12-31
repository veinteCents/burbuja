// Deja la app lista para abrir sin internet. Con internet, siempre trae la versión nueva.
const CAJA = 'burbuja-2';
const TODO = ['./', 'app.css', 'plantilla.js', 'app.js', 'fotos.js', 'avisos.js', 'logica.js', 'arranca.js', 'manifest.json', 'icono-180.png', 'icono-192.png', 'fuente/figtree-latin-wght-normal.woff2'];
addEventListener('install', (e) => e.waitUntil(caches.open(CAJA).then((c) => c.addAll(TODO)).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith('burbuja-') && k !== CAJA).map((k) => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CAJA).then((c) => c.put(e.request, copia))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
