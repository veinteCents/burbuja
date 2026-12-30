import { chromium, devices } from 'playwright-core';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import assert from 'node:assert';
const R = process.argv[2] || '/root/ip', T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2' };
let vivo = true;
const s = http.createServer((q, r) => { if (!vivo) return q.socket.destroy(); let f = path.join(R, decodeURIComponent(q.url.split('?')[0].replace(/^\/burbuja/, ''))); if (f.endsWith('/')) f += 'index.html'; if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'text/plain', 'cache-control': 'no-store' }); r.end(fs.readFileSync(f)); }).listen(8123);
const U = 'http://localhost:8123/burbuja/', F = '/root/t/'; fs.mkdirSync(F, { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const { defaultBrowserType, ...tel } = devices['iPhone 15'];
const x = await b.newContext({ ...tel, locale: 'es-CO', timezoneId: 'America/Bogota' }), p = await x.newPage(), fallos = [];
p.on('pageerror', (e) => fallos.push(e.message)); p.on('console', (m) => m.type() === 'error' && fallos.push(m.text()));
await p.clock.install({ time: new Date('2026-12-30T19:00:00-05:00') });
const paso = async (n, f) => { await f(); console.log('ok', n); };
const foto = async (n) => { await p.clock.runFor(600); await p.screenshot({ path: `${F}${n}.png` }); };
const cabe = async (n) => { const m = await p.evaluate(() => [...document.querySelectorAll('#aqui *')].filter((e) => { const r = e.getBoundingClientRect(); return r.width && !e.closest('.tira') && (r.right > innerWidth + 1 || r.left < -1); }).length); assert.equal(m, 0, `${n} se sale`); };
const toca = async (n) => { await p.getByRole('button', { name: n, exact: true }).first().tap(); await p.clock.runFor(50); };
await p.goto(U);
await paso('enseña a instalar', async () => { await p.getByText('Pon Burbuja en tu iPhone').waitFor(); assert(!(await p.locator('#desde').isVisible())); await foto('1-instala'); });
await toca('Probar sin instalar'); await foto('2-vacia');
await paso('nota con fecha', async () => {
  await toca('Más'); await foto('3-mas'); await toca('Notas y recordatorios Anota algo y ponle fecha').catch(() => p.getByText('Notas y recordatorios').tap()); await p.clock.runFor(50);
  await p.getByLabel('Título').fill('Llamar al banco'); await p.getByLabel('¿Qué quieres recordar?').fill('Preguntar por la tarjeta');
  await foto('4-nueva'); await cabe('nueva');
  await p.locator('.tira button').nth(3).tap(); await p.clock.runFor(50); assert.match(await p.locator('#fechas').innerText(), /2 de enero/);
  await p.getByLabel('¿A qué hora?').fill('15:30'); await toca('Guardar'); await foto('5-notas'); await cabe('notas');
  const u = new URL(await p.locator('.avisame').getAttribute('href')); assert.equal(u.searchParams.get('dates'), '20270102T153000/20270102T160000'); assert.equal(u.searchParams.get('text'), 'Llamar al banco');
});
await paso('finanzas', async () => {
  await toca('Finanzas'); await toca('+ Anotar'); await p.locator('#valor').fill('25000'); await foto('6-anota'); await cabe('anota'); await toca('Guardar'); await foto('7-plata'); await cabe('plata'); assert(await p.getByText('$ 25.000').count());
});
await paso('hábitos y racha', async () => { await toca('Hábitos'); await toca('Ya lo hice: Toma agua'); await foto('8-habitos'); await cabe('habitos'); assert(await p.getByText('1 día seguido').isVisible()); await toca('+ Crear'); await p.locator('#habitoNombre').fill('Leer'); await foto('9-crea'); await toca('Guardar hábito'); await toca('Ver Leer'); await foto('10-habito'); });
await paso('concentrarme termina y avisa', async () => {
  await toca('Más'); await p.getByText('Concentrarme').tap(); await p.clock.runFor(50); await foto('11-foco'); await p.getByText('15 minutos').tap(); await p.clock.runFor(50); await toca('Empezar'); await foto('12-corre'); await p.clock.runFor(15 * 60e3 + 1000); assert(await p.getByText('¡Tiempo cumplido!').isVisible()); await foto('13-aviso'); await toca('Listo');
});
await paso('ajustes, menús y color', async () => { await toca('Ajustes'); await toca('Azul'); for (const m of ['Isla con luz', 'Vidrio con nombres', 'Nombre activo']) { await toca(m); await cabe(m); await foto(`14-${m.split(' ')[0]}`); } await toca('Botón al centro'); });
await paso('todo sigue tras cerrar', async () => { await p.reload(); await p.clock.runFor(50); await toca('Probar sin instalar'); assert(await p.getByText('Llamar al banco').isVisible()); });
await paso('avisa a la hora, una vez, y al día siguiente reinicia', async () => {
  await p.clock.setSystemTime(new Date('2027-01-02T15:31:00-05:00')); await p.clock.runFor(16000); assert(await p.locator('#aviso').getByText('Llamar al banco').isVisible());
  await toca('En 10 min'); await p.clock.runFor(60e3); assert(!(await p.locator('#aviso').isVisible())); await p.clock.runFor(10 * 60e3); assert(await p.locator('#aviso').isVisible()); await toca('Listo'); await p.clock.runFor(60e3); assert(!(await p.locator('#aviso').isVisible()));
  await toca('Hábitos'); assert.equal(await p.getByText('1 vez hoy').count(), 0);
});
await paso('abre sin internet', async () => { await p.evaluate(() => navigator.serviceWorker.ready.then(() => 1)); vivo = false; await p.reload(); await p.getByText('Pon Burbuja en tu iPhone').waitFor(); await toca('Probar sin instalar'); assert(await p.getByText('Llamar al banco').isVisible()); vivo = true; });
for (const [w, h] of [[320, 568], [440, 956]]) { await p.setViewportSize({ width: w, height: h }); for (const n of ['Notas', 'Finanzas', 'Más', 'Hábitos', 'Ajustes']) { await toca(n); await cabe(`${n} ${w}`); } await foto(`15-${w}`); } console.log('ok otros tamaños');
console.log('errores:', fallos.filter((e) => !/ERR_/.test(e)));
await b.close(); s.close();
