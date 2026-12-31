import { chromium, devices } from 'playwright-core';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert';
const R = process.argv[2] || '/root/ip', T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2' };
let vivo = true;
const s = http.createServer((q, r) => { if (!vivo) return q.socket.destroy(); let f = path.join(R, decodeURIComponent(q.url.split('?')[0].replace(/^\/burbuja/, ''))); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain', 'cache-control': 'no-store' }); r.end(fs.readFileSync(f)); }).listen(8123);
const U = 'http://localhost:8123/burbuja/', F = '/root/t/'; fs.mkdirSync(F, { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const { defaultBrowserType, ...tel } = devices['iPhone 15'];
const x = await b.newContext({ ...tel, permissions: ['clipboard-read', 'clipboard-write'], locale: 'es-CO', timezoneId: 'America/Bogota' }), p = await x.newPage(), fallos = [];
p.on('pageerror', (e) => fallos.push(e.message)); p.on('console', (m) => m.type() === 'error' && fallos.push(m.text()));
await p.clock.install({ time: new Date('2026-12-30T19:00:00-05:00') });
x.setDefaultTimeout(4000);
const paso = async (n, f) => { try { await f(); console.log('ok', n); } catch (e) { console.log('FALLA', n, fallos); await p.screenshot({ path: `${F}falla.png` }); await b.close(); s.close(); throw e; } };
const foto = async (n) => { await p.clock.runFor(600); await p.waitForTimeout(450); await p.screenshot({ path: `${F}${n}.png` }); };
const cabe = async (n) => { const m = await p.evaluate(() => [...document.querySelectorAll('#aqui *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && !e.closest('.tira') && !e.matches('.tablero img') && (r.right > innerWidth + 1 || r.left < -1); }).length); assert.equal(m, 0, `${n} se sale`); };
const toca = async (n) => { await p.getByRole('button', { name: n, exact: true }).first().tap(); await p.clock.runFor(50); };
await p.goto(U);
await paso('enseña a instalar', async () => { await p.getByText('Pon Burbuja en tu iPhone').waitFor(); assert(!(await p.locator('#desde').isVisible())); await foto('1-instala'); });
await toca('Probar sin instalar'); await p.waitForTimeout(300); await foto('2-vacia');
await paso('nota con fecha', async () => {
  await toca('Más'); await foto('3-mas'); await toca('Notas y recordatorios Anota algo y ponle fecha').catch(() => p.getByText('Notas y recordatorios').tap()); await p.clock.runFor(50);
  await p.getByLabel('Título').fill('Llamar al banco'); await p.getByLabel('¿Qué quieres recordar?').fill('Preguntar por la tarjeta');
  await foto('4-nueva'); await cabe('nueva');
  await p.locator('.tira button').nth(3).tap(); await p.clock.runFor(50); assert.match(await p.locator('#fechas').innerText(), /2 de enero/);
  await p.getByLabel('¿A qué hora?').fill('15:30'); await toca('Guardar'); await foto('5-notas'); await cabe('notas');
  const u = new URL(await p.locator('.avisame').getAttribute('href')); assert.equal(u.searchParams.get('dates'), '20270102T153000/20270102T160000'); assert.equal(u.searchParams.get('text'), 'Llamar al banco');
});
await paso('finanzas', async () => {
  await toca('Más'); await p.getByText('Finanzas').tap(); await p.clock.runFor(50); await toca('+ Anotar'); await p.locator('#valor').fill('25000'); await foto('6-anota'); await cabe('anota'); await toca('Guardar'); await foto('7-plata'); await cabe('plata'); assert(await p.getByText('$ 25.000').count());
});
await paso('hábitos y racha', async () => { await toca('Más'); await p.getByText('Hábitos').tap(); await p.clock.runFor(50); await toca('Ya lo hice: Toma agua'); await foto('8-habitos'); await cabe('habitos'); assert(await p.getByText('1 día seguido').isVisible()); await toca('+ Crear'); await p.locator('#habitoNombre').fill('Leer'); await foto('9-crea'); await toca('Guardar hábito'); await toca('Ver Leer'); await foto('10-habito'); });
await paso('concentrarme termina y avisa', async () => {
  await toca('Más'); await p.getByText('Concentrarme').tap(); await p.clock.runFor(50); await foto('11-foco'); await p.getByText('15 minutos').tap(); await p.clock.runFor(50); await toca('Empezar'); await foto('12-corre'); await p.clock.runFor(15 * 60e3 + 1000); assert(await p.getByText('¡Tiempo cumplido!').isVisible()); await foto('13-aviso'); await toca('Listo');
});
const elige = async (n, fotos) => { const [e] = await Promise.all([p.waitForEvent('filechooser'), p.getByRole('button', { name: n, exact: true }).tap()]); await e.setFiles(fotos); await p.waitForTimeout(700); await p.clock.runFor(100); };
const I = `${R}/icono-512.png`, J = `${R}/icono-192.png`;
await paso('mi burbuja con foto', async () => { await toca('Mi burbuja'); await elige('Buscar imagen', I); await foto('16-burbuja'); await cabe('mi burbuja'); assert.match(await p.locator('#aqui img').first().getAttribute('src'), /^blob:/); });
await paso('widgets: racha, finanzas y los propios', async () => {
  await toca('Widgets'); await foto('17-widgets'); await cabe('widgets'); assert(await p.getByText('Gastaste de más este mes').isVisible());
  await toca('Semana'); assert(await p.getByText('Gastaste de más esta semana').isVisible());
  await toca('+ Crear'); await foto('18-crea'); await cabe('crea'); await toca('Carrusel'); await elige('Elegir fotos', [I, J]); await toca('Guardar widget');
  await toca('+ Crear'); await toca('Consejos'); await toca('Guardar widget'); await toca('+ Crear'); await toca('Mis notas'); await toca('Guardar widget');
  const paso1 = await p.locator('.tablero img').evaluateAll((l) => l.findIndex((x) => x.style.visibility === 'visible')); await p.clock.runFor(1600);
  assert.notEqual(await p.locator('.tablero img').evaluateAll((l) => l.findIndex((x) => x.style.visibility === 'visible')), paso1);
  await p.locator('.tablero').evaluate((e) => { e.parentElement.scrollTop = 420; }); await foto('19-propios'); await cabe('propios');
});
await paso('mis apps y lo que copias', async () => {
  await toca('Más'); await foto('20-mas'); await p.getByText('Mis apps').tap(); await p.clock.runFor(50); await toca('Agregar o quitar'); await p.getByRole('button', { name: 'Spotify' }).tap(); await p.clock.runFor(50); await foto('21-elige'); await toca('Listo'); assert(await p.getByRole('button', { name: 'Abrir Spotify' }).isVisible()); await foto('22-apps');
  await p.evaluate(() => navigator.clipboard.writeText('texto de prueba')); await toca('Más'); await p.getByText('Lo que copias', { exact: true }).tap(); await p.clock.runFor(50); await toca('Guardar lo copiado'); await p.waitForTimeout(200); await p.clock.runFor(50); assert(await p.getByText('texto de prueba').isVisible()); await foto('23-copias');
});
await paso('ajustes, menús y color', async () => { await toca('Ajustes'); await toca('Azul'); for (const m of ['Isla con luz', 'Vidrio con nombres', 'Nombre activo']) { await toca(m); await cabe(m); await foto(`14-${m.split(' ')[0]}`); } await toca('Botón al centro'); });
await paso('todo sigue tras cerrar', async () => { await p.reload(); await p.clock.runFor(50); await toca('Probar sin instalar'); await p.waitForTimeout(400); await p.clock.runFor(50); assert(await p.getByText('Llamar al banco').first().isVisible()); await toca('Widgets'); assert.equal(await p.locator('.tablero img').count(), 2); assert.match(await p.locator('.miburbuja img').getAttribute('src'), /^blob:/); assert(await p.locator('.miburbuja img').evaluate((i) => i.naturalWidth > 0)); await toca('Ajustes'); await toca('Cómo instalarla en el iPhone'); assert(await p.locator('#instala').isVisible()); await toca('Probar sin instalar'); await toca('Notas'); });
await paso('avisa a la hora, una vez, y al día siguiente reinicia', async () => {
  await p.clock.setSystemTime(new Date('2027-01-02T15:31:00-05:00')); await p.clock.runFor(16000); assert(await p.locator('#aviso').getByText('Llamar al banco').isVisible());
  await toca('En 10 min'); await p.clock.runFor(60e3); assert(!(await p.locator('#aviso').isVisible())); await p.clock.runFor(10 * 60e3); assert(await p.locator('#aviso').isVisible()); await toca('Listo'); await p.clock.runFor(60e3); assert(!(await p.locator('#aviso').isVisible()));
  await toca('Más'); await p.getByText('Hábitos').tap(); await p.clock.runFor(50); assert.equal(await p.getByText('1 vez hoy').count(), 0);
});
await paso('abre sin internet', async () => { await p.evaluate(() => navigator.serviceWorker.ready.then(() => 1)); vivo = false; await p.reload(); await p.getByText('Pon Burbuja en tu iPhone').waitFor(); await toca('Probar sin instalar'); await p.waitForTimeout(400); await p.clock.runFor(50); assert(await p.getByText('Llamar al banco').isVisible()); vivo = true; });
for (const [w, h] of [[320, 568], [440, 956]]) { await p.setViewportSize({ width: w, height: h }); for (const n of ['Notas', 'Widgets', 'Más', 'Mi burbuja', 'Ajustes']) { await toca(n); await cabe(`${n} ${w}`); } await foto(`15-${w}`); } console.log('ok otros tamaños');
await paso('dentro de otra app pide abrir Safari', async () => { const y = await b.newContext({ ...tel, userAgent: tel.userAgent.replace(/ Safari\/.*/, '') }), z = await y.newPage(); await z.goto(U); assert(await z.locator('#otra').isVisible()); await z.screenshot({ path: `${F}24-otra.png` }); });
console.log('errores:', fallos.filter((e) => !/ERR_/.test(e)));
await b.close(); s.close();
