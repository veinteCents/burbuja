const N = 'M0 0';
const AV = [
  { nombre: 'Robot', bg: '#1f6f8b', a: 'M28 36h44a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8V44a8 8 0 0 1 8-8z', ac: '#f3efe6', b: 'M36 48a6 6 0 1 0 .01 0zM64 48a6 6 0 1 0 .01 0z', bc: '#17343f', c: 'M50 14a6 6 0 1 0 .01 0z', cc: '#ffb347', d: 'M50 28v7', dc: '#ffb347', e: 'M40 68h20', ec: '#17343f' },
  { nombre: 'Planeta', bg: '#1d2a5c', a: 'M50 27a23 23 0 1 0 .01 0z', ac: '#ff8a5c', b: 'M28.500 42h43a23 23 0 0 1 1 11h-45a23 23 0 0 1 1-11z', bc: '#ffc08a', c: 'M20 20a2 2 0 1 0 .01 0zM78 72a2.500 2.500 0 1 0 .01 0zM80 18a2 2 0 1 0 .01 0z', cc: '#fff', d: 'M27 58C12 66 9 72 14 75C22 79 50 69 70 57C86 47 93 38 88 33C85 30 78 32 70 36', dc: '#ffe9c9', e: N, ec: 'none' },
  { nombre: 'Montaña', bg: '#f6a35c', a: 'M68 18a12 12 0 1 0 .01 0z', ac: '#fff1c9', b: 'M-4 82L34 34L74 82V100H-4z', bc: '#b5484f', c: 'M24 100L68 54L104 90V100z', cc: '#6d2740', d: N, dc: 'none', e: 'M28 44l6-7 6 7', ec: '#fff' },
  { nombre: 'Taza', bg: '#cfe6ea', a: 'M27 42h40v22a15 15 0 0 1-15 15H42a15 15 0 0 1-15-15z', ac: '#c2453d', b: 'M20 82h54v5H20z', bc: '#7b4a3a', c: 'M27 42h40v6H27z', cc: '#8f2c2a', d: 'M68 50h5a7 7 0 0 1 0 15h-7', dc: '#c2453d', e: 'M39 34c-5-6 5-9 0-16M54 34c-5-6 5-9 0-16', ec: '#7b4a3a' },
];
const COL = [['Rojo', '163,32,58', '74,14,28'], ['Azul', '30,96,190', '12,36,78'], ['Verde', '20,120,92', '8,52,42'], ['Violeta', '112,62,190', '42,22,80'], ['Gris', '96,104,118', '32,36,44']];
// Apps que se abren desde aquí. El iPhone no deja ver cuáles hay instaladas: cada una tiene su propio enlace.
const APPS = [['WhatsApp', '#1c8a4b', 'whatsapp://'], ['Instagram', '#b8327e', 'instagram://'], ['YouTube', '#c4302b', 'youtube://'], ['TikTok', '#1f1f2b', 'snssdk1233://'], ['Facebook', '#2f5fc0', 'fb://'], ['Spotify', '#1d7a3e', 'spotify://'], ['Netflix', '#8f1018', 'nflx://'], ['Gmail', '#b83a32', 'googlegmail://'], ['Google Maps', '#2467c9', 'comgooglemaps://'], ['Telegram', '#1b7f9e', 'tg://'], ['Mensajes', '#1c8a4b', 'sms:'], ['Correo', '#2b4f9e', 'mailto:'], ['Mapas', '#4c5666', 'maps://'], ['Música', '#b83a32', 'music://']];
// Medidas del tablero: la app de escritorio dibuja a 332 de ancho; aquí se estira al ancho del teléfono.
const anchoTabla = () => Math.min(innerWidth, 520) - 36;
// Cada función nueva se suma aquí y aparece sola al tocar +.
const SECCIONES = [
  { va: 'nueva', nombre: 'Notas y recordatorios', dice: 'Anota algo y ponle fecha', dibujo: 'M6 3h9l4 4v14H6zM9 11h7M9 15h5' },
  { va: 'apps', nombre: 'Mis apps', dice: 'Abre las que más usas', dibujo: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  { va: 'copias', nombre: 'Lo que copias', dice: 'Halla y pega lo que copiaste antes', dibujo: 'M9 8h11v12H9zM15 8V4H4v12h5' },
  { va: 'foco', nombre: 'Concentrarme', dice: 'Un reloj para una sola cosa', dibujo: 'M12 6a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15M12 10v4l3 2M9.500 2.500h5' },
  { va: 'habitos', nombre: 'Hábitos', dice: 'Pausas que cuidan tu cuerpo', dibujo: 'M12 20C5 15.500 3.500 11.500 3.500 8.800A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8.500 1.800c0 2.700-1.500 6.700-8.500 11.200' },
  { va: 'plata', nombre: 'Finanzas', dice: 'Lo que entra, sale y te queda', dibujo: 'M4 7.500h14a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 7.500a2 2 0 0 1 2-2h10v2M15.500 13.800h.01' },
];
// Widgets que arma el usuario.
const CLASES = [['imagen', 'Imagen'], ['carrusel', 'Carrusel'], ['notas', 'Mis notas'], ['texto', 'Un texto'], ['consejos', 'Consejos']];
const PAPEL = [['Vidrio', '', '#fff'], ['Crema', '#fff0d6', '#451227'], ['Naranja', '#ffc27a', '#451227'], ['Verde', '#bfe8c5', '#123b1c'], ['Azul', '#bcdcff', '#10294a'], ['Rosa', '#ffc9d6', '#5a1428']];
const CONSEJOS = ['Empieza por la tarea más corta.', 'Cierra las pestañas que no usas.', 'Anota la idea y sigue con lo tuyo.', 'Mira lejos un momento y parpadea.', 'Haz una sola cosa a la vez.', 'Ponte de pie y estira la espalda.', 'Guarda tu trabajo antes de una pausa.', 'Escribe hoy lo primero de mañana.'];
const MAX_FOTOS = 10;
const W0 = { tipo: 'imagen', texto: '', foto: '', fotos: [], tam: [161, 138], color: 0, prop: 1, an: 240, z: 1, px: 0, py: 0 };
// El widget de imagen guarda la forma de la imagen (prop = ancho / alto), así se ve completa.
const enCuadro = (lado, prop) => Math.round(Math.min(lado, lado * prop));
const altoIm = (w) => Math.max(48, Math.round(w.an / w.prop));
const quieta = (z, v) => Math.max(-50 * (z - 1), Math.min(50 * (z - 1), v));
const fotoW = (w) => ({ display: 'block', width: '100%', height: '100%', objectFit: 'contain', transform: `translate(${w.px}%, ${w.py}%) scale(${w.z})` });
// Montos en pesos, sin centavos. Los grupos cambian si es gasto o ingreso.
const GRUPOS = { gasto: ['Comida', 'Transporte', 'Casa', 'Compras', 'Salud', 'Diversión', 'Estudio', 'Otro gasto'], ingreso: ['Sueldo', 'Ventas', 'Regalo', 'Otro ingreso'] };
const puntos = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const plata = (n) => `${n < 0 ? '−' : ''}$ ${puntos(Math.abs(n))}`;
const corto = (d) => MESES[d.getMonth()].slice(0, 3);
// Un tramo de tiempo: k es dia, semana, mes o ano; n dice cuántos hacia atrás.
const PASOS = [['dia', 'Día', 7], ['semana', 'Semana', 7], ['mes', 'Mes', 7], ['ano', 'Año', 4]];
const tramo = (k, n) => {
  const a = new Date(); a.setHours(12, 0, 0, 0);
  if (k === 'dia') { a.setDate(a.getDate() - n); const f = iso(a); return { a: f, b: f, nombre: DIAS[a.getDay()].slice(0, 3), largo: n === 1 ? 'Ayer' : mayus(nombreDia(f)) }; }
  if (k === 'semana') {
    a.setDate(a.getDate() - ((a.getDay() + 6) % 7) - 7 * n); const b = new Date(a); b.setDate(b.getDate() + 6);
    return { a: iso(a), b: iso(b), nombre: `${a.getDate()}/${a.getMonth() + 1}`, largo: ['Esta semana', 'La semana pasada'][n] || `Del ${a.getDate()} ${corto(a)} al ${b.getDate()} ${corto(b)}` };
  }
  a.setDate(1);
  if (k === 'mes') { a.setMonth(a.getMonth() - n); const b = new Date(a); b.setMonth(b.getMonth() + 1); b.setDate(0); return { a: iso(a), b: iso(b), nombre: corto(a), largo: `${mayus(MESES[a.getMonth()])} ${a.getFullYear()}` }; }
  const y = a.getFullYear() - n; return { a: `${y}-01-01`, b: `${y}-12-31`, nombre: String(y), largo: String(y) };
};
// El primero es el general: viene marcado y sirve para cualquier hábito.
const ICONOS = [
  ['General', 'M12 3l2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17.200l-5.600 3.100 1.200-6.300L3 9.600l6.300-.8z'],
  ['Libro', 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1zM12 6v13'], ['Pesas', 'M3 10v4M6 7v10M18 7v10M21 10v4M6 12h12'],
  ['Taza', 'M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 10h2a2.500 2.500 0 0 1 0 5h-2M8 3v3M12 3v3'], ['Manzana', 'M12 8c-2-1.500-7-1.500-7 4 0 5 3.500 8.500 5 8.500 1 0 1-.5 2-.5s1 .5 2 .5c1.500 0 5-3.500 5-8.500 0-5.500-5-5.500-7-4M12 8c0-2 1-4 3-4.500'],
  ['Sol', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500L19 19M19 5l-1.500 1.500M6.500 17.500L5 19'], ['Luna', 'M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500'],
  ['Música', 'M9 18V6l10-2v12M9 18a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0M19 16a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0'], ['Teléfono', 'M8 3h8v18H8zM11 18h2'],
  ['Pastilla', 'M5 12l7-7a4.950 4.950 0 0 1 7 7l-7 7a4.950 4.950 0 0 1-7-7M8.500 8.500l7 7'], ['Cara feliz', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M8.500 14.500c2 2.500 5 2.500 7 0M9 9.500v.5M15 9.500v.5'],
  ['Lápiz', 'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3'],
];
// cada: minutos entre recordatorios. 0 es una vez al día.
const SEMANA = [['Lun', 'Lunes'], ['Mar', 'Martes'], ['Mié', 'Miércoles'], ['Jue', 'Jueves'], ['Vie', 'Viernes'], ['Sáb', 'Sábado'], ['Dom', 'Domingo']];
const RITMO = { libre: false, min: '90', hora: '09:00', dias: [0, 1, 2, 3, 4, 5, 6] };
const vale = (n) => n >= 1 && n <= 480;
const HABITOS = [
  { id: 'vista', nombre: 'Descansa la vista', cada: 20, si: true, hoy: 3, haz: 'Mira algo a unos 6 metros por 20 segundos. Parpadea.', porque: 'Frente a la pantalla parpadeas menos y el ojo se seca.', fuente: 'Academia Americana de Oftalmología', dibujo: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6' },
  { id: 'camina', nombre: 'Levántate y camina', cada: 30, si: true, hoy: 2, haz: 'Camina 5 minutos. Si no puedes, al menos ponte de pie.', porque: 'En un estudio pequeño, caminar 5 minutos cada media hora bajó el azúcar, la presión y el cansancio.', fuente: 'Universidad de Columbia', dibujo: 'M13 3.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3M8 12l1.500-3.500L13 8l2 3 3 1M12 8.500L11 14l3 3 1 4M11 14l-1.500 4L7 21' },
  { id: 'agua', nombre: 'Toma agua', cada: 60, si: true, hoy: 1, haz: 'Toma unos tragos. Ten una botella cerca.', porque: 'La falta de agua puede nublar la mente y cambiar el ánimo.', fuente: 'CDC, Estados Unidos', dibujo: 'M12 3s6.500 7 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10 12 3 12 3' },
  { id: 'postura', nombre: 'Revisa tu postura', cada: 45, si: false, hoy: 0, haz: 'Espalda apoyada, hombros sueltos, pies en el piso. Luego cambia un poco de posición.', porque: 'Menos carga en músculos y tendones. Ni la mejor postura es buena si no te mueves.', fuente: 'OSHA, Estados Unidos', dibujo: 'M9 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4M9 9v7h6v5M9 12h5M5 9v12M5 16h4' },
  { id: 'manos', nombre: 'Estira las manos', cada: 60, si: false, hoy: 0, haz: 'Estira dedos, manos, brazos y torso. Despacio y sin dolor.', porque: 'Estirarte y cambiar de posición alivia la carga de teclear mucho rato.', fuente: 'OSHA, Estados Unidos', dibujo: 'M8 12V6a1.500 1.500 0 0 1 3 0v5V4a1.500 1.500 0 0 1 3 0v7V6a1.500 1.500 0 0 1 3 0v8c0 4-2 7-5.500 7S7 19 5 15l-1-2a1.500 1.500 0 0 1 2.500-1.500L8 14' },
  { id: 'respira', nombre: 'Respira lento', cada: 0, si: false, hoy: 0, haz: 'Toma aire por la nariz, toma un poco más, y suelta lento por la boca. Repite 5 minutos.', porque: 'Un mes con 5 minutos al día mejoró el ánimo y bajó la ansiedad en 111 personas sanas.', fuente: 'Universidad de Stanford', dibujo: 'M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2 2 0 1 1-2 2' },
];
const MENU = [['centro', 'Botón al centro'], ['isla', 'Isla con luz'], ['dock', 'Vidrio con nombres'], ['nombre', 'Nombre activo']];
// Color libre: h 0-359, s y v 0-1.
const aRgb = ({ h, s, v }) => [5, 3, 1].map((n) => { const k = (n + h / 60) % 6; return Math.round(255 * v * (1 - s * Math.max(0, Math.min(k, 4 - k, 1)))); });
const aHex = (p) => `#${aRgb(p).map((n) => n.toString(16).padStart(2, '0')).join('')}`;
const deHex = (t) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(t.trim());
  if (!m) return null;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255), v = Math.max(r, g, b), d = v - Math.min(r, g, b);
  const h = !d ? 0 : v === r ? ((g - b) / d + 6) % 6 : v === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: Math.round(h * 60) % 360, s: v ? d / v : 0, v };
};
// La ventana oscurece los colores claros para que el texto blanco se lea.
const oscuro = (rgb, tope) => { const l = (rgb[0] * 0.3 + rgb[1] * 0.59 + rgb[2] * 0.11) || 1, k = Math.min(1, tope / l); return rgb.map((n) => Math.round(n * k)).join(','); };
const tonoLibre = (p) => { const x = aRgb(p); return ['Tu color', x.join(','), oscuro(x.map((n) => n * 0.6), 70)]; };
const bola = (c) => `radial-gradient(circle at 50% 45%, rgba(${c[1]},.55) 30%, rgba(${c[2]},.9) 100%)`;
const hora = (h) => { const [a, b] = h.split(':').map(Number); return `${a % 12 || 12}:${String(b).padStart(2, '0')} ${a < 12 ? 'a. m.' : 'p. m.'}`; };
const mayus = (s) => s[0].toUpperCase() + s.slice(1);
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const enDias = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const nombreDia = (f) => {
  if (f === enDias(0)) return 'hoy';
  if (f === enDias(1)) return 'mañana';
  const d = new Date(`${f}T00:00`);
  return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}${d - Date.now() < 180 * 864e5 ? '' : ` de ${d.getFullYear()}`}`;
};
const diaMes = (f) => { const d = new Date(`${f}T12:00`); return `${d.getDate()} ${corto(d)}`; };
const entre = (a, b) => Math.round((new Date(`${b}T12:00`) - new Date(`${a}T12:00`)) / 864e5) + 1;
const fechas = (a, b) => (b ? `del ${diaMes(a)} al ${diaMes(b)}` : nombreDia(a));
const cuando = (n) => (n.fecha ? `${mayus(fechas(n.fecha, n.hasta))}, ${hora(n.hora)}` : '');
// Enlace que abre Google Calendar con la nota ya escrita. Solo se usa si la persona lo toca.
const enCalendario = (n) => {
  const junto = (f, h) => `${f.replace(/-/g, '')}T${h.replace(':', '')}00`, fin = new Date(new Date(`${n.fecha}T${n.hora}`).getTime() + 30 * 60e3);
  const q = new URLSearchParams({ action: 'TEMPLATE', text: n.titulo, details: n.texto, dates: `${junto(n.fecha, n.hora)}/${junto(iso(fin), `${String(fin.getHours()).padStart(2, '0')}:${String(fin.getMinutes()).padStart(2, '0')}`)}` });
  if (n.hasta) q.set('recur', `RRULE:FREQ=DAILY;COUNT=${entre(n.fecha, n.hasta)}`);
  return `https://calendar.google.com/calendar/render?${q}`;
};
const proxima = () => { const d = new Date(Date.now() + 3600e3); return { fecha: iso(d), hora: `${String(d.getHours()).padStart(2, '0')}:00` }; };
const haceDice = (t) => { const m = Math.floor((Date.now() - t) / 60e3); return m < 1 ? 'Ahora' : m < 60 ? `Hace ${m} min` : `A las ${hora(`${new Date(t).getHours()}:${new Date(t).getMinutes()}`)}`; };
class Component extends DCLogic {
  state = {
    vista: 'notas', color: 0, apps: ['WhatsApp', 'Instagram'], listaApps: false, busca: '', copias: [],
    wRacha: true, wPlata: true, mios: [], fw: W0, consejo: new Date().getDate() % 8, wQue: 'queda', wPer: 'mes', wN: 0, wMira: null, tic: 0, cuenta: 99, aviva: '', paso: 0,
    img: 'vidrio', foto: '', zoom: 1, dx: 0, dy: 0, historia: {}, dia: '', avisados: {},
    meta: '', minutos: 25, otro: false, propio: '35', foco: null, ahora: 0, duda: false, logro: null,
    habitos: HABITOS.map((x) => ({ ...RITMO, ...x, hoy: 0 })), habito: 'vista', nuevoH: { nombre: '', icono: 0 },
    libre: { h: 265, s: 0.7, v: 0.85 }, hex: '', paleta: false, tuvo: false, per: 'mes', atras: 0, cal: null, verM: 'todo', mov: null,
    movs: [],
    menu: 'centro',
    titulo: '', texto: '', avisar: true, hasta: '', ...proxima(), mensaje: '', borra: null, chispa: null, llega: null,
    notas: [],
  };
  t = {};
  luego(k, ms, s) { clearTimeout(this.t[k]); this.t[k] = setTimeout(() => this.setState(s), ms); }
  componentWillUnmount() { Object.values(this.t).forEach(clearTimeout); }
  di(m) { this.setState({ mensaje: m }); this.luego('msj', 3200, { mensaje: '' }); }
  marcar(id) {
    const n = this.state.notas.find((x) => x.id === id);
    this.setState((s) => ({ notas: s.notas.map((x) => (x.id === id ? { ...x, hecho: !x.hecho } : x)), chispa: n.hecho ? null : id }));
    this.luego('chispa', 800, { chispa: null });
  }
  // El número del widget corre hasta el valor nuevo.
  rueda(n) {
    if (this.meta === undefined || (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches)) { this.meta = n; this.va = n; }
    if (this.meta !== n) {
      const de = this.va, t0 = Date.now(); this.meta = n; clearTimeout(this.t.num);
      const paso = () => { const k = Math.min(1, (Date.now() - t0) / 420); this.va = Math.round(de + (n - de) * (1 - (1 - k) ** 3)); this.setState({ tic: Date.now() }); if (k < 1) this.t.num = setTimeout(paso, 30); };
      this.t.num = setTimeout(paso, 0);
    }
    return this.va;
  }
  guardar() {
    const s = this.state, titulo = s.titulo.trim(), texto = s.texto.trim();
    if (!titulo) return this.di('Ponle un título primero');
    if (s.avisar && !(s.fecha && s.hora)) return this.di('Pon fecha y hora');
    if (s.avisar && new Date(`${s.hasta || s.fecha}T${s.hora}`) <= new Date()) return this.di('Esa hora ya pasó');
    const n = { id: Date.now(), titulo, texto, ...(s.avisar ? { fecha: s.fecha, hora: s.hora, ...(s.hasta ? { hasta: s.hasta } : {}) } : {}) };
    this.setState({ notas: [n, ...s.notas], titulo: '', texto: '', avisar: true, hasta: '', ...proxima(), vista: 'notas' });
    this.di(s.avisar ? 'Guardada. Toca «Avisarme» si quieres que suene' : 'Nota guardada');
  }
  copia(q) {
    navigator.clipboard.writeText(q.texto).then(() => this.di('Copiado. Ya puedes pegarlo'), () => this.di('No pude copiarlo'));
  }
  empieza() {
    const s = this.state, n = s.otro ? Number(s.propio) : s.minutos;
    if (!(n >= 1 && n <= 480)) return this.di('Pon entre 1 y 480 minutos');
    this.arranca(n);
  }
  arranca(cuanto) {
    const s = this.state, ahora = Date.now();
    this.setState({ foco: { fin: ahora + cuanto * 60e3, minutos: cuanto, meta: s.meta.trim() }, ahora, duda: false, mensaje: '', logro: null });
  }
  hecho(id) { this.setState((s) => ({ habitos: s.habitos.map((x) => (x.id === id ? { ...x, hoy: x.hoy + 1 } : x)), historia: { ...s.historia, [enDias(0)]: (s.historia[enDias(0)] || 0) + 1 } })); this.di('¡Bien! Uno más hoy'); }
  para() { this.setState({ foco: null, duda: false, meta: '' }); }
  pinta(o) { const libre = { ...this.state.libre, ...o }; this.setState({ libre, hex: aHex(libre), color: 'libre' }); }
  apunta(e) {
    const r = e.currentTarget.getBoundingClientRect(), u = (n) => Math.max(0, Math.min(1, n));
    this.pinta({ s: u((e.clientX - r.left) / r.width), v: 1 - u((e.clientY - r.top) / r.height) });
  }
  renderVals() {
    const s = this.state, c = s.color === 'libre' ? tonoLibre(s.libre) : COL[s.color], set = (o) => () => this.setState(o);
    const ir = (v) => () => this.setState({ vista: v, borra: null, mensaje: '', ...(v === 'nueva' && !this.state.titulo ? { hasta: '', ...proxima() } : {}) });
    const vistas = ['notas', 'nueva', 'imagen', 'ajustes', 'apps', 'mas', 'copias', 'foco', 'habitos', 'habito', 'creaH', 'plata', 'anota', 'widgets', 'creaW'];
    const av = typeof s.img === 'number' ? AV[s.img] : AV[0];
    const aro = (si) => (si ? '0 0 0 3px #fff' : 'none');
    // Primero lo pendiente con fecha, luego lo que no tiene fecha, al final lo hecho.
    const orden = (n) => `${n.hecho ? 1 : 0}${n.fecha ? 0 : 1}${n.fecha || ''}${n.hora || ''}`;
    const items = [...s.notas].sort((a, b) => orden(a).localeCompare(orden(b)));
    const pend = s.notas.filter((n) => n.fecha && !n.hecho).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
    const llega = s.notas.find((n) => n.id === s.llega), borra = s.notas.find((n) => n.id === s.borra);
    const falta = s.foco ? Math.max(0, Math.ceil((s.foco.fin - Date.now()) / 1000)) : 0, minutos = Math.ceil(falta / 60);
    const hechosHoy = s.historia[enDias(0)] || 0; let racha = hechosHoy ? 1 : 0; while (s.historia[enDias(-racha - (hechosHoy ? 0 : 1))]) racha++;
    const ponH = (o) => this.setState((p) => ({ nuevoH: { ...p.nuevoH, ...o } }));
    const pinta = (si) => ({ si, bg: si ? '#fff' : 'rgba(0,0,0,.3)', fg: si ? '#5a1428' : '#fff' });
    const ahi = tramo(s.per, s.atras);
    const delMes = s.movs.filter((x) => x.dia >= ahi.a && x.dia <= ahi.b).sort((a, b) => b.dia.localeCompare(a.dia) || b.id - a.id);
    const suma = (tipo) => delMes.reduce((n, x) => n + (x.tipo === tipo ? x.valor : 0), 0), entro = suma('ingreso'), salio = suma('gasto');
    const verG = s.verM === 'ingreso' ? 'ingreso' : 'gasto', vistos = delMes.filter((x) => s.verM === 'todo' || x.tipo === s.verM);
    const grupos = GRUPOS[verG].map((k) => [k, delMes.reduce((n, x) => n + (x.tipo === verG && x.grupo === k ? x.valor : 0), 0)]).filter((x) => x[1]).sort((a, b) => b[1] - a[1]);
    const m = s.mov || { tipo: 'gasto', valor: '', grupo: 'Comida', detalle: '', dia: enDias(0) }, ponM = (o) => this.setState((q) => ({ mov: { ...(q.mov || m), ...o, seguro: false } }));
    const nBarras = PASOS.find((x) => x[0] === s.per)[2], base = Math.max(0, s.atras - nBarras + 1);
    const tiras = Array.from({ length: nBarras }, (_, i) => { const n = base + nBarras - 1 - i, t = tramo(s.per, n), q = (tipo) => s.movs.reduce((k, x) => k + (x.tipo === tipo && x.dia >= t.a && x.dia <= t.b ? x.valor : 0), 0); return { n, ...t, e: q('ingreso'), g: q('gasto') }; });
    const tope = Math.max(1, ...tiras.flatMap((t) => [t.e, t.g])), alza = (n) => `${n ? Math.max(3, Math.round(n / tope * 52)) : 0}px`;
    // Widget de finanzas: pasar el cursor o tocar una barra cambia el número.
    const wVal = (t) => (s.wQue === 'entra' ? t.e : s.wQue === 'sale' ? t.g : t.e - t.g), wCuantas = PASOS.find((x) => x[0] === s.wPer)[2];
    const wTiras = Array.from({ length: wCuantas + 1 }, (_, i) => { const n = wCuantas - i, t = tramo(s.wPer, n), q = (tipo) => s.movs.reduce((k, x) => k + (x.tipo === tipo && x.dia >= t.a && x.dia <= t.b ? x.valor : 0), 0), v = { ...t, n, e: q('ingreso'), g: q('gasto') }; return { ...v, v: wVal(v) }; });
    const wVe = s.wMira ?? s.wN, wEl = wTiras.find((t) => t.n === wVe) || wTiras[wCuantas], wAntes = wTiras.find((t) => t.n === wEl.n + 1), wTope = Math.max(1, ...wTiras.slice(1).map((t) => Math.abs(t.v)));
    const wLargo = wEl.n === 0 ? { dia: 'hoy', semana: 'esta semana', mes: 'este mes', ano: 'este año' }[s.wPer] : `${s.wPer === 'mes' || s.wPer === 'ano' ? 'en ' : s.wPer === 'dia' && wEl.n > 1 ? 'el ' : ''}${wEl.largo.charAt(0).toLowerCase()}${wEl.largo.slice(1)}`;
    const wPct = wAntes && wAntes.v > 0 && wEl.v >= 0 ? Math.round((wEl.v / wAntes.v - 1) * 100) : null, wBien = s.wQue === 'sale' ? wPct <= 0 : wPct >= 0;
    const wp = {
      ques: [['queda', 'Queda'], ['entra', 'Entra'], ['sale', 'Sale']].map(([k, nombre]) => ({ nombre, si: s.wQue === k, peso: s.wQue === k ? 700 : 500, raya: s.wQue === k ? 'none' : 'scaleX(0)', usar: set({ wQue: k }) })),
      pasos: PASOS.map(([k, nombre]) => ({ nombre, si: s.wPer === k, fg: s.wPer === k ? '#5a1428' : '#fff', usar: set({ wPer: k, wN: 0, wMira: null }) })), corre: `translateX(${PASOS.findIndex((x) => x[0] === s.wPer) * 100}%)`,
      dice: `${s.wQue === 'entra' ? 'Entró' : s.wQue === 'sale' ? 'Salió' : wEl.v < 0 ? 'Gastaste de más' : wEl.n ? 'Te quedó' : 'Te queda'} ${wLargo}`, valor: plata(s.wPlata ? this.rueda(wEl.v) : wEl.v),
      compara: wPct === null ? '' : wPct === 0 ? `Igual que ${wAntes.largo}` : `${Math.abs(wPct)} % ${wPct > 0 ? 'más' : 'menos'} que antes: ${wAntes.largo}`, chip: wPct === null ? '' : wPct === 0 ? 'Igual' : `${wPct > 0 ? '▲' : '▼'} ${Math.abs(wPct)} %`,
      chipBg: wBien ? '#bfe8c5' : '#ffd0d0', chipFg: wBien ? '#123b1c' : '#7a0f1c', sale: () => s.wMira !== null && this.setState({ wMira: null }), abre: set({ vista: 'plata', mensaje: '' }),
      barras: wTiras.slice(1).map((t) => ({ nombre: t.nombre, si: t.n === s.wN, peso: t.n === wEl.n ? 700 : 500, ver: `${t.largo}: ${plata(t.v)}`, alto: `${t.v ? Math.max(4, Math.round(Math.abs(t.v) / wTope * 78)) : 2}px`, bg: t.n === wEl.n ? (t.v < 0 ? '#ff9a9a' : '#ffc27a') : t.v < 0 ? 'rgba(255,154,154,.42)' : 'rgba(255,255,255,.34)', mira: () => this.setState({ wMira: t.n }), usar: set({ wN: t.n, wMira: null }) })),
    };
    const fin = {
      mes: ahi.largo, antes: set({ atras: s.atras + 1 }), despues: () => s.atras > 0 && this.setState({ atras: s.atras - 1 }), puedeSeguir: s.atras > 0 ? '1' : '.35',
      pasos: PASOS.map(([k, nombre]) => ({ nombre, si: s.per === k, fg: s.per === k ? '#5a1428' : '#fff', usar: set({ per: k, atras: 0 }) })), corre: `translateX(${PASOS.findIndex((x) => x[0] === s.per) * 100}%)`, cuantas: nBarras,
      barras: tiras.map((t) => ({ nombre: t.nombre, si: t.n === s.atras, bg: t.n === s.atras ? 'rgba(69,18,39,.16)' : 'none', peso: t.n === s.atras ? 700 : 500, entro: alza(t.e), salio: alza(t.g), ver: `${t.largo}: entró ${plata(t.e)}, salió ${plata(t.g)}`, usar: set({ atras: t.n }) })),
      quedaDice: entro < salio ? 'Salió más de lo que entró' : s.atras ? 'Te quedó' : 'Te queda', queda: plata(Math.abs(entro - salio)), entro: plata(entro), salio: plata(salio),
      filtros: [['todo', 'Todo'], ['gasto', 'Gastos'], ['ingreso', 'Ingresos']].map(([k, nombre]) => { const si = s.verM === k; return { nombre, si, n: k === 'todo' ? delMes.length : delMes.filter((x) => x.tipo === k).length, usar: set({ verM: k }), luz: si ? 1 : 0.85 }; }),
      raya: `translateX(${['todo', 'gasto', 'ingreso'].indexOf(s.verM) * 100}%)`, gruposDice: verG === 'ingreso' ? 'De dónde viene' : 'En qué se va',
      vacioDice: `No hay ${{ todo: 'nada anotado', gasto: 'gastos', ingreso: 'ingresos' }[s.verM]} aquí. Toca "+ Anotar" para empezar.`,
      vacio: !vistos.length, hay: vistos.length > 0, hayGasto: grupos.length > 0, grupos: grupos.map(([nombre, n]) => ({ nombre, valor: plata(n), ancho: `${Math.max(2, Math.round(n / grupos[0][1] * 100))}%` })),
      lista: vistos.map((x) => ({ nombre: x.detalle || x.grupo, dice: `${x.detalle ? `${x.grupo}, ` : ''}${x.dia === enDias(-1) ? 'ayer' : nombreDia(x.dia)}`.replace(/^./, (l) => l.toUpperCase()), valor: `${x.tipo === 'gasto' ? '−' : '+'}${plata(x.valor)}`, tinta: x.tipo === 'gasto' ? '#fff' : '#ffd9a0', ver: `Cambiar ${x.detalle || x.grupo}, ${x.tipo} de ${plata(x.valor)}`, abre: set({ vista: 'anota', mensaje: '', mov: { ...x, valor: String(x.valor) } }) })),
      nuevo: set({ vista: 'anota', mensaje: '', mov: { tipo: 'gasto', valor: '', grupo: 'Comida', detalle: '', dia: enDias(0) } }),
      cambia: !!m.id, formDice: m.id ? 'Cambiar' : 'Anotar', borraDice: m.seguro ? '¿Seguro? Sí, borrar' : 'Borrar',
      borrar: () => { if (!m.seguro) return this.setState({ mov: { ...m, seguro: true } }); this.setState({ movs: s.movs.filter((x) => x.id !== m.id), mov: null, vista: 'plata' }); this.di('Borrado'); },
      tipos: [['gasto', 'Gasto'], ['ingreso', 'Ingreso']].map(([k, nombre]) => ({ nombre, ...pinta(m.tipo === k), usar: () => m.tipo !== k && ponM({ tipo: k, grupo: GRUPOS[k][0] }) })),
      clases: GRUPOS[m.tipo].map((k) => ({ nombre: k, ...pinta(m.grupo === k), usar: () => ponM({ grupo: k }) })),
      valor: m.valor ? `$ ${puntos(m.valor)}` : '', escribeValor: (e) => ponM({ valor: e.target.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 11) }),
      detalle: m.detalle, escribeDetalle: (e) => ponM({ detalle: e.target.value }),
      guardar: () => {
        if (!m.valor) return this.di('Pon cuánto fue');
        if (!m.dia) return this.di('Pon el día');
        if (m.dia > enDias(0)) return this.di('Ese día aún no llega');
        const x = { id: m.id || Date.now(), tipo: m.tipo, valor: Number(m.valor), grupo: m.grupo, detalle: m.detalle.trim(), dia: m.dia };
        let atras = 0; while (tramo(s.per, atras).a > x.dia) atras++;
        this.setState({ movs: m.id ? s.movs.map((y) => (y.id === m.id ? x : y)) : [...s.movs, x], mov: null, vista: 'plata', verM: s.verM === x.tipo ? x.tipo : 'todo', atras, wN: 0 });
        this.di(m.id ? 'Cambio guardado' : x.tipo === 'gasto' ? 'Gasto anotado' : 'Ingreso anotado');
      },
    };
    const vidrio = `linear-gradient(150deg, rgba(${s.color === 'libre' ? oscuro(aRgb(s.libre), 105) : c[1]},${s.color === 'libre' ? 0.7 : 0.5}), rgba(${c[2]},${s.color === 'libre' ? 0.82 : 0.74}) 70%)`;
    // Sobre el escritorio no hay desenfoque: el fondo va casi lleno para que se lea.
    const macizo = vidrio.replace(/,0\.5\)/, ',0.9)').replace(/,0\.7\)/, ',0.92)').replace(/,0\.74\)/, ',0.94)').replace(/,0\.82\)/, ',0.95)');
    // Lo de adentro crece con la caja. Si queda chica, muestra solo lo principal.
    const dentro = ([a, b], k) => ({ an: `${a}px`, al: `${b}px`, k, iw: `${(a - 2) / k}px`, ih: `${(b - 2) / k}px` });
    const q = anchoTabla() / 332, tR = [332 * q, 138 * q], tF = [332 * q, 286 * q];
    const kR = Math.min(tR[0] / 332, tR[1] / 138), todoR = kR >= 0.9 && tR[1] < 190, kRp = todoR ? kR : Math.min(tR[0] / 161, tR[1] / 138);
    const rz = { ...dentro(tR, kRp), todo: todoR, lw: todoR ? '88px' : '62px', lh: todoR ? '108px' : '76px', pad: todoR ? '10px 14px 10px 8px' : '26px 8px 4px 8px' };
    const kF = Math.min(tF[0] / 332, tF[1] / 286), todoF = kF >= 0.82, kFp = todoF ? kF : Math.min(tF[0] / 161, tF[1] / 138);
    const pz = { ...dentro(tF, kFp), todo: todoF, poco: !todoF };
    const wf = s.fw, ponW = (o) => this.setState((q) => ({ fw: { ...q.fw, ...o } })), claseDe = (k) => CLASES.find((x) => x[0] === k)[1];
    const mios = s.mios.map((w0) => {
      const w = { ...w0, tam: w0.tam.map((n) => n * q), an: w0.an * q };
      const [, bg, fg] = PAPEL[w.color], edita = set({ vista: 'creaW', mensaje: '', fw: { ...W0, ...w0 } }), clase = claseDe(w.tipo), nombre = w.tipo === 'texto' ? w.texto : clase;
      const kW = Math.max(0.8, Math.min(w.tipo === 'notas' ? 1.3 : 2.4, w.tam[0] / 161, w.tam[1] / 138)), nNotas = Math.max(1, Math.floor((w.tam[1] / kW - 36) / 46));
      const renglon = (t, letra, peso, corte) => ({ t, letra, peso, corte });
      const lineas = w.tipo === 'texto' ? [renglon(w.texto, w.texto.length < 40 ? '18px' : '15px', 600, 'normal')] : w.tipo === 'consejos' ? [renglon(CONSEJOS[s.consejo], '17px', 600, 'normal')]
        : w.tipo === 'notas' ? (pend.length ? pend.slice(0, nNotas).flatMap((n) => [renglon(n.titulo, '15px', 700, 'nowrap'), renglon(cuando(n), '13px', 500, 'nowrap')]) : [renglon('Nada pendiente', '16px', 600, 'normal')]) : [];
      return { nombre, clase: w.tipo === 'imagen' ? (w.z > 1 ? 'Con zoom' : 'Se ve completa') : { notas: 'Tus próximos avisos', texto: 'Un texto', consejos: 'Uno cada día', carrusel: `${(w.fotos || []).length} fotos` }[w.tipo], imagen: w.tipo === 'imagen', carrusel: w.tipo === 'carrusel', letras: w.tipo !== 'imagen' && w.tipo !== 'carrusel',
        fotos: (w.fotos || []).map((src, i, l) => { const p = s.paso || 0, va = p % l.length, fue = p > 0 && l.length > 1 ? (p - 1) % l.length : -1; return { src: verFoto(src), e: { position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'contain', visibility: i === va ? 'visible' : 'hidden', animation: i === va ? (p ? 'llega .45s ease-out' : 'none') : i === fue ? 'seva .45s ease-out' : 'none' } }; }), foto: verFoto(w.foto), titulo: { notas: 'Mis notas', texto: 'Mi texto', consejos: 'Consejo' }[w.tipo] || '', lineas, ancho: w.tipo === 'imagen' ? `${Math.round(w.an)}px` : `${w.tam[0]}px`, alto: w.tipo === 'imagen' ? `${altoIm(w)}px` : `${w.tam[1]}px`, fotoE: fotoW(w),
        k: kW, iw: `${(w.tam[0] - 2) / kW}px`, ih: `${(w.tam[1] - 2) / kW}px`, aire: `${66 / kW}px`,
        bg: bg || 'rgba(20,0,8,.42)', fg, edita, cambiaDice: `Cambiar widget: ${nombre}`,
        ver: w.tipo === 'notas' ? 'Abrir mis notas' : w.tipo === 'consejos' ? `${CONSEJOS[s.consejo]} Toca para ver otro` : `Cambiar widget: ${nombre}`,
        toca: w.tipo === 'notas' ? set({ vista: 'notas', mensaje: '' }) : w.tipo === 'consejos' ? set({ consejo: (s.consejo + 1) % CONSEJOS.length }) : edita };
    });
    const vistaE = Math.min(270 / wf.prop, 150), ponZ = (z) => ponW({ z, px: quieta(z, wf.px), py: quieta(z, wf.py) });
    const fw = {
      dice: wf.id ? 'Cambiar widget' : 'Nuevo widget', cambia: !!wf.id, guardaDice: wf.id ? 'Guardar' : 'Guardar widget',
      tipos: CLASES.map(([k, nombre], i) => ({ nombre, ancho: i === CLASES.length - 1 && i % 2 === 0 ? '1 / -1' : 'auto', ...pinta(wf.tipo === k), usar: () => ponW({ tipo: k, ...(k === 'carrusel' && wf.tipo !== k && !wf.fotos.length ? { tam: [240, 180] } : {}) }) })), esTexto: wf.tipo === 'texto', esImagen: wf.tipo === 'imagen', esCarrusel: wf.tipo === 'carrusel',
      fotos: wf.fotos.map((src, i) => ({ src: verFoto(src), dice: `Quitar foto ${i + 1}`, quita: () => ponW({ fotos: wf.fotos.filter((_, j) => j !== i) }) })), hayFotos: wf.fotos.length > 0, cuantas: wf.fotos.length ? `${wf.fotos.length} de ${MAX_FOTOS} fotos` : '', caben: wf.fotos.length < MAX_FOTOS, agregaDice: wf.fotos.length ? 'Agregar más fotos' : 'Elegir fotos', altoAgrega: wf.fotos.length ? '44px' : '74px',
      agrega: async () => {
        const r = await buscaImagen(MAX_FOTOS - wf.fotos.length); if (!r) return; if (!r.fotos.length) return this.di('No pude abrir esas fotos');
        this.setState((q) => ({ fw: { ...q.fw, fotos: [...q.fw.fotos, ...r.fotos].slice(0, MAX_FOTOS) } })); if (r.sobran) this.di(`Caben ${MAX_FOTOS} fotos. Dejé las primeras.`);
      }, conColor: wf.tipo !== 'imagen',
      texto: wf.texto, escribe: (e) => ponW({ texto: e.target.value }), hayFoto: wf.tipo === 'imagen' && !!wf.foto, foto: verFoto(wf.foto), fotoE: fotoW(wf), alto: `${Math.round(vistaE)}px`, ancho: `${Math.round(vistaE * wf.prop)}px`, altoBusca: wf.foto ? '44px' : '74px', columnas: `repeat(${wf.tipo === 'imagen' || wf.tipo === 'carrusel' ? 3 : 2}, minmax(0, 1fr))`,
      z: wf.z, cambiaZ: (e) => ponZ(Number(e.target.value)), zoomDice: wf.z > 1 ? 'Arrastra la imagen para moverla.' : 'La imagen se ve completa.', cursor: wf.z > 1 ? 'grab' : 'default',
      toma: (e) => { if (wf.z === 1) return; e.currentTarget.setPointerCapture(e.pointerId); const c2 = e.currentTarget.getBoundingClientRect(); this.gw = { x: e.clientX, y: e.clientY, px: wf.px, py: wf.py, w: c2.width, h: c2.height }; },
      mueve: (e) => { const g = this.gw; if (g) ponW({ px: quieta(wf.z, g.px + (e.clientX - g.x) / g.w * 100), py: quieta(wf.z, g.py + (e.clientY - g.y) / g.h * 100) }); }, suelta: () => { this.gw = null; },
      imagenDice: wf.foto ? 'Cambiar imagen' : 'Buscar imagen',
      busca: async () => {
        const r = await buscaImagen(); if (!r) return; if (!r.foto) return this.di('No pude abrir esa imagen');
        const im = new Image(); im.onerror = () => this.di('No pude abrir esa imagen');
        im.onload = () => { const prop = (im.naturalWidth || 1) / (im.naturalHeight || 1); ponW({ foto: r.foto, prop, an: enCuadro(240, prop), z: 1, px: 0, py: 0 }); };
        im.src = verFoto(r.foto);
      },
      ayuda: { notas: 'Muestra los avisos que vienen primero. Más grande, más avisos.', consejos: 'Un consejo corto cada día. Lo tocas y sale otro.', carrusel: 'Elige de 2 a 10 fotos. Pasan solas, una cada segundo y medio.' }[wf.tipo] || '',
      tamanos: wf.tipo === 'imagen' ? [['Pequeña', 161], ['Mediana', 240], ['Grande', 332]].map(([nombre, l]) => ({ nombre, ...pinta(wf.an === enCuadro(l, wf.prop)), usar: () => ponW({ an: enCuadro(l, wf.prop) }) })) : wf.tipo === 'carrusel' ? [['Pequeño', 161, 121], ['Mediano', 240, 180], ['Grande', 332, 249]].map(([nombre, a, b]) => ({ nombre, ...pinta(wf.tam[0] === a && wf.tam[1] === b), usar: () => ponW({ tam: [a, b] }) })) : [['Pequeño', 161], ['Grande', 332]].map(([nombre, g]) => ({ nombre, ...pinta(wf.tam[0] === g && wf.tam[1] === 138), usar: () => ponW({ tam: [g, 138] }) })),
      colores: PAPEL.map(([nombre, bg], i) => ({ nombre, si: wf.color === i, bg: bg || vidrio, aro: wf.color === i ? '0 0 0 4px #fff' : '0 0 0 1px rgba(255,255,255,.7)', usar: () => ponW({ color: i }) })),
      borrar: () => { this.setState({ mios: s.mios.filter((x) => x.id !== wf.id), vista: 'widgets', fw: W0 }); this.di('Widget quitado'); },
      guardar: () => {
        if (wf.tipo === 'imagen' && !wf.foto) return this.di('Busca una imagen primero');
        if (wf.tipo === 'carrusel' && wf.fotos.length < 2) return this.di('Elige 2 fotos o más');
        if (wf.tipo === 'texto' && !wf.texto.trim()) return this.di('Escribe algo primero');
        const w0 = { ...wf, texto: wf.texto.trim(), id: wf.id || Date.now() }, w = w0, otros = wf.id ? s.mios.map((x) => (x.id === wf.id ? w : x)) : [...s.mios, w];
        this.setState({ mios: otros, vista: 'widgets', fw: W0 }); this.di(wf.id ? 'Cambio guardado' : 'Ya está en Widgets');
      },
    };
    // Calendario de rango. Sirve a la nota (un día o varios, de hoy en adelante) y a Finanzas (un día ya pasado).
    const cl = s.cal || { y: 2026, m: 0, a: enDias(0), b: '', uno: false }, hoyF = enDias(0), mesF = `${cl.y}-${String(cl.m + 1).padStart(2, '0')}`;
    const abreCal = (uno, a, b) => () => { const d = new Date(`${a || hoyF}T12:00`); this.setState({ mensaje: '', cal: { y: d.getFullYear(), m: d.getMonth(), a: a || hoyF, b: b || '', uno, nuevo: true } }); };
    const ponC = (o) => this.setState((q) => ({ cal: { ...q.cal, ...o } })), pasaC = (k) => { const d = new Date(cl.y, cl.m + k, 1, 12); ponC({ y: d.getFullYear(), m: d.getMonth() }); };
    const tocaC = (x) => ponC(cl.uno || cl.nuevo || cl.b || x < cl.a ? { a: x, b: '', nuevo: false } : x > cl.a ? { b: x } : {});
    const antesC = cl.uno || mesF > hoyF.slice(0, 7), luegoC = !cl.uno || mesF < hoyF.slice(0, 7), huecos = (new Date(cl.y, cl.m, 1, 12).getDay() + 6) % 7;
    const cal = {
      titulo: cl.uno ? 'Elige el día' : 'Elige tus fechas', mes: `${mayus(MESES[cl.m])} ${cl.y}`, sem: ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'],
      noAntes: !antesC, noLuego: !luegoC, opAntes: antesC ? 1 : 0.35, opLuego: luegoC ? 1 : 0.35, antes: () => antesC && pasaC(-1), luego: () => luegoC && pasaC(1), cierra: set({ cal: null }),
      dias: Array.from({ length: huecos + new Date(cl.y, cl.m + 1, 0).getDate() }, (_, i) => {
        const n = i - huecos + 1; if (n < 1) return { n: '', no: true, ve: 'hidden' };
        const x = `${mesF}-${String(n).padStart(2, '0')}`, no = cl.uno ? x > hoyF : x < hoyF, punta = x === cl.a || x === cl.b, dentro = !!cl.b && x >= cl.a && x <= cl.b, T = 'rgba(255,194,122,.34)';
        return { n, no, ve: 'visible', si: punta || dentro, ver: mayus(new Date(`${x}T12:00`).toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' })), toca: () => !no && tocaC(x), op: no ? 0.42 : 1,
          banda: !dentro ? 'none' : x === cl.a ? `linear-gradient(90deg, transparent 50%, ${T} 50%)` : x === cl.b ? `linear-gradient(90deg, ${T} 50%, transparent 50%)` : `linear-gradient(${T}, ${T})`,
          radio: `${i % 7 === 0 ? '18px 0 0 18px' : i % 7 === 6 ? '0 18px 18px 0' : '0'}`, bola: punta ? '#fff' : 'transparent', fg: punta ? '#5a1428' : '#fff', peso: punta ? 700 : 500, aro: x === hoyF && !punta ? 'inset 0 0 0 1.5px #ffc27a' : 'none' };
      }),
      dice: cl.b ? `${diaMes(cl.a)} – ${diaMes(cl.b)}` : mayus(nombreDia(cl.a)), cuantos: cl.b ? `${entre(cl.a, cl.b)} días` : cl.uno ? '' : 'Toca otro día si son varios',
      aplica: () => (cl.uno ? this.setState((q) => ({ cal: null, mov: { ...(q.mov || m), dia: cl.a, seguro: false } })) : this.setState({ cal: null, fecha: cl.a, hasta: cl.b })),
    };
    const veces = (n) => (n === 1 ? '1 vez' : `${n} veces`);
    const vestir = (x) => ({
      ...x, propio: !!x.propio, quitar: () => { this.setState({ vista: 'habitos', habito: 'vista', habitos: s.habitos.filter((y) => y.id !== x.id) }); this.di('Hábito borrado'); }, ver: `Ver ${x.nombre}`, sumar: `Ya lo hice: ${x.nombre}`, abre: set({ vista: 'habito', habito: x.id, mensaje: '' }), hazlo: () => this.hecho(x.id),
      resumen: x.hoy ? `${mayus(veces(x.hoy))} hoy` : 'Aún no hoy',
      bola: x.hoy ? '#ffc27a' : 'rgba(255,255,255,.18)', tinta: x.hoy ? '#451227' : '#fff',
    });
    const ponPropio = (n) => () => this.setState({ propio: String(Math.max(5, Math.min(480, n))) });
    const plano = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(), halladas = APPS.filter(([k]) => plano(k).includes(plano(s.busca.trim())));
    const lim = (v) => Math.max(-50 * s.zoom, Math.min(50 * s.zoom, v));
    return {
      go: Object.fromEntries(vistas.map((v) => [v, ir(v)])),
      on: Object.fromEntries(vistas.map((v) => [v, s.vista === v || (v === 'mas' && ['nueva', 'apps', 'copias', 'foco', 'habitos', 'habito', 'creaH', 'plata', 'anota'].includes(s.vista)) || (v === 'widgets' && s.vista === 'creaW')
        ? { si: true, pad: '14px', bg: '#fff', fg: '#5a1428', dock: 'rgba(255,255,255,.32)', foco: '#ffd9a0', luzFg: '#ffd9a0', luz: 'linear-gradient(rgba(255,217,160,.5), transparent 85%)' }
        : { si: false, pad: '0', bg: 'transparent', fg: '#fff', dock: 'transparent', foco: 'transparent', luzFg: '#fff', luz: 'transparent' }])),
      es: { lista: s.vista === 'notas', nueva: s.vista === 'nueva', imagen: s.vista === 'imagen', ajustes: s.vista === 'ajustes', apps: s.vista === 'apps', mas: s.vista === 'mas', copias: s.vista === 'copias', prepara: s.vista === 'foco' && !s.foco, corre: s.vista === 'foco' && !!s.foco, habitos: s.vista === 'habitos', habito: s.vista === 'habito', creaH: s.vista === 'creaH', plata: s.vista === 'plata', anota: s.vista === 'anota', widgets: s.vista === 'widgets', creaW: s.vista === 'creaW' }, fin, fw, mios, sinMios: !mios.length, creaW: set({ vista: 'creaW', mensaje: '', fw: W0 }),
      nuevoH: s.nuevoH, creaHabito: set({ vista: 'creaH', mensaje: '', nuevoH: { nombre: '', icono: 0 } }), escribeH: (e) => ponH({ nombre: e.target.value }),
      iconos: ICONOS.map(([nombre, dibujo], i) => ({ nombre, dibujo, si: s.nuevoH.icono === i, usar: () => ponH({ icono: i }), bg: s.nuevoH.icono === i ? '#ffc27a' : 'rgba(0,0,0,.3)', fg: s.nuevoH.icono === i ? '#451227' : '#fff' })),
      iconoDice: s.nuevoH.icono ? ICONOS[s.nuevoH.icono][0] : 'La estrella va con todo', 
      guardaH: () => { const n = s.nuevoH, nombre = n.nombre.trim(); if (!nombre) return this.di('Ponle un nombre primero'); this.setState({ habitos: [{ id: `mio${Date.now()}`, nombre, ...RITMO, cada: 0, si: true, hoy: 0, haz: 'Hábito creado por ti.', porque: '', fuente: '', propio: true, dibujo: ICONOS[n.icono][1] }, ...s.habitos], vista: 'habitos' }); this.di('Hábito guardado'); },
      habitos: s.habitos.map(vestir), h: vestir(s.habitos.find((x) => x.id === s.habito)), diasDice: racha === 1 ? 'día seguido' : 'días seguidos', rachaDice: `${racha} ${racha === 1 ? 'día seguido' : 'días seguidos'}`, rachaVer: `Abrir Hábitos. ${racha} días seguidos`, rachaCuenta: Math.min(s.cuenta, racha), animLlama: s.aviva,
      rachaDias: Array.from({ length: 7 }, (_, i) => { const si = i >= 7 - racha - (hechosHoy ? 0 : 1) && (i < 6 || hechosHoy > 0); return { dia: mayus(DIAS[(new Date().getDay() + 1 + i) % 7].slice(0, 2)), bg: si ? '#ffa63d' : 'transparent', borde: si ? '#ffa63d' : 'rgba(255,255,255,.7)', ve: si ? 1 : 0 }; }),
      wRacha: s.wRacha, wPlata: s.wPlata, wp, rz, pz,
      rielRacha: s.wRacha ? '#d9822b' : 'rgba(255,255,255,.3)', mueveRacha: s.wRacha ? 'translateX(20px)' : 'none', rielPlata: s.wPlata ? '#d9822b' : 'rgba(255,255,255,.3)', muevePlata: s.wPlata ? 'translateX(20px)' : 'none',
      abreRacha: set({ vista: 'habitos', mensaje: '' }),
      ponRacha: () => { if (s.wRacha) return this.setState({ wRacha: false }); this.setState({ wRacha: true, cuenta: 0, aviva: 'prende .9s ease-out' }); const sube = (n) => { this.t.cuenta = setTimeout(() => { this.setState({ cuenta: n }); if (n < racha) sube(n + 1); }, 130); }; clearTimeout(this.t.cuenta); sube(1); },
      ponPlata: () => this.setState({ wPlata: !s.wPlata }), rachaHoy: hechosHoy ? `Hoy los hiciste ${veces(hechosHoy)}` : 'Haz uno hoy para seguir',
      dias: Array.from({ length: 7 }, (_, i) => ({ bg: i >= 7 - racha - (hechosHoy ? 0 : 1) && (i < 6 || hechosHoy) ? '#451227' : 'transparent' })),
      
      sinCopias: !s.copias.length, copias: s.copias.map((q) => ({ ...q, cuando: haceDice(q.t), copiar: `Copiar: ${q.texto}`, quitar: `Borrar: ${q.texto}`, usar: () => this.copia(q), borrar: () => this.setState({ copias: s.copias.filter((x) => x.id !== q.id) }) })),
      borraCopias: () => { this.setState({ copias: [] }); this.di('Todo borrado'); },
      pegaCopia: async () => {
        let texto = ''; try { texto = (await navigator.clipboard.readText()).trim(); } catch { return this.di('El iPhone no me dejó leerlo. Toca «Pegar» cuando salga'); }
        if (!texto) return this.di('No hay texto copiado');
        this.setState({ copias: [{ id: Date.now(), t: Date.now(), texto: texto.slice(0, 5000) }, ...this.state.copias.filter((x) => x.texto !== texto)].slice(0, 30) }); this.di('Guardado');
      },
      meta: s.meta, escribeMeta: (e) => this.setState({ meta: e.target.value }),
      otro: s.otro, propio: s.propio, cambiaPropio: (e) => this.setState({ propio: e.target.value.replace(/\D/g, '') }), propioDice: Number(s.propio) === 1 ? 'minuto' : 'minutos', menos: ponPropio(Number(s.propio) - 5), mas5: ponPropio(Number(s.propio) + 5), 
      tiempos: [15, 25, 45, 60, 0].map((n) => { const si = n ? !s.otro && s.minutos === n : s.otro; return { nombre: !n ? 'Elegir mi tiempo' : n === 60 ? '1 hora' : `${n} minutos`, ancho: n ? 'auto' : '1 / -1', si, usar: set(n ? { minutos: n, otro: false } : { otro: true }), bg: si ? '#fff' : 'rgba(0,0,0,.3)', fg: si ? '#5a1428' : '#fff' }; }),
      empieza: () => this.empieza(), enFoco: !!s.foco, reloj: `${Math.floor(falta / 60)}:${String(falta % 60).padStart(2, '0')}`, avance: s.foco ? `${(282.7 * falta) / (s.foco.minutos * 60)} 283` : '0 283',
      metaActual: s.foco ? s.foco.meta || 'A lo tuyo' : '',
      dudaNo: !s.duda, dudaSi: s.duda, duda: set({ duda: true }), sigue: set({ duda: false }), dejaFoco: () => { this.para(); this.di('Terminaste antes'); },
      secciones: SECCIONES.map((x) => ({ ...x, ir: ir(x.va) })),
      sinApps: !s.apps.length, misApps: APPS.filter(([k]) => s.apps.includes(k)).map(([k, fondo, enlace]) => ({ nombre: k, cara: k[0], fondo, abrir: `Abrir ${k}`, usar: () => { this.di(`Abriendo ${k}. Si no pasa nada, no está instalada`); location.href = enlace; } })),
      listaApps: s.listaApps, listaTitulo: 'Elige tus apps', eligeApps: set({ listaApps: true, busca: '', mensaje: '' }), cierraApps: set({ listaApps: false }), busca: s.busca, cambiaBusca: (e) => this.setState({ busca: e.target.value }),
      nadaApps: !halladas.length, todasApps: halladas.map(([k, bg]) => { const esta = s.apps.includes(k); return { nombre: k, letra: k[0], bg, esta, chk: esta ? '#7d1c35' : '#fff', chkFg: esta ? '#fff' : '#7d1c35', signo: esta ? 'M6 12.500l4 4 8-9' : 'M12 5v14M5 12h14', cambia: set({ apps: esta ? s.apps.filter((x) => x !== k) : [...s.apps, k] }) }; }),
      titulo: 'Notas', vacia: !items.length,
      items: items.map((n) => ({
        titulo: n.titulo, desc: n.texto, cuando: cuando(n), aviso: n.fecha && !n.hecho ? enCalendario(n) : '', avisoVer: `Avisarme: ${n.titulo}. Abre Google Calendar`, raya: n.hecho ? 'line-through' : 'none', chkBg: n.hecho ? '#fff' : 'transparent', chkFg: n.hecho ? '#5a1428' : 'transparent',
        marcar: `${n.hecho ? 'Desmarcar' : 'Completar'}: ${n.titulo}`, quitar: `Borrar: ${n.titulo}`, chispas: s.chispa === n.id, hecho: () => this.marcar(n.id), borrar: set({ borra: n.id }),
      })),
      puntos: Array.from({ length: 12 }, (_, i) => ({ style: { '--g': `${i * 30}deg`, position: 'absolute', left: 18, top: 18, width: 8, height: 8, borderRadius: '50%', opacity: 0, pointerEvents: 'none', background: i % 2 ? '#ffc27a' : '#fff', animation: 'chispa .75s ease-out' } })),
      preguntando: !!borra, aBorrar: borra ? borra.titulo : '', cancela: set({ borra: null }), confirma: () => { this.setState({ notas: s.notas.filter((n) => n.id !== s.borra), borra: null }); this.di('Nota borrada'); },
      nuevoTitulo: s.titulo, escribeTitulo: (e) => this.setState({ titulo: e.target.value }),
      texto: s.texto, escribe: (e) => this.setState({ texto: e.target.value }), avisar: s.avisar, cambiaAvisar: () => this.setState({ avisar: !s.avisar, suena: !s.avisar }),
      campana: s.avisar
        ? { dice: 'Con fecha y hora', anim: s.suena ? 'campana .8s ease-out' : 'none', relleno: '#ffc27a', borde: '#ffe3bd', texto: '#451227', fondo: 'linear-gradient(180deg, #ffd9a0, #ffb45f)', brillo: '0 0 22px rgba(255,194,122,.55), inset 0 1px 0 rgba(255,255,255,.7)', bola: '#5a1428', icono: '#ffc27a', riel: '#5a1428', mueve: 'translateX(22px)' }
        : { dice: 'Ponerle fecha', anim: 'none', relleno: 'none', borde: 'rgba(255,255,255,.5)', texto: '#fff', fondo: 'rgba(255,255,255,.14)', brillo: 'inset 0 1px 0 rgba(255,255,255,.35)', bola: 'rgba(0,0,0,.35)', icono: '#fff', riel: 'rgba(0,0,0,.45)', mueve: 'none' },
      tira: Array.from({ length: 30 }, (_, i) => { const f = enDias(i), d = new Date(`${f}T12:00`), si = s.hasta ? f >= s.fecha && f <= s.hasta : f === s.fecha; return { n: d.getDate(), dia: i ? mayus(DIAS[d.getDay()].slice(0, 3)) : 'Hoy', mes: corto(d), ver: mayus(nombreDia(f)), ...pinta(si), usar: set({ fecha: f, hasta: '' }) }; }),
      cal, verCal: !!s.cal, abreFechas: abreCal(false, s.fecha, s.hasta), abreDiaPlata: abreCal(true, m.dia), diaPlata: m.dia === enDias(-1) ? 'Ayer' : mayus(nombreDia(m.dia)), fechaDice: s.hasta ? `${mayus(fechas(s.fecha, s.hasta))}` : mayus(nombreDia(s.fecha)), varios: s.hasta ? `${entre(s.fecha, s.hasta)} días.` : '',
      hora: s.hora, cambiaHora: (e) => this.setState({ hora: e.target.value }), guardar: () => this.guardar(),
      hayMensaje: !!s.mensaje, mensaje: s.mensaje,
      isAv: typeof s.img === 'number', isFoto: s.img === 'foto', av, foto: verFoto(s.foto), zoom: s.zoom, cambiaZoom: (e) => this.setState({ zoom: Number(e.target.value) }),
      fotoStyle: { display: 'block', width: '100%', height: '100%', objectFit: 'cover', transform: `translate(${s.dx}%, ${s.dy}%) scale(${s.zoom})` },
      cursorAro: s.img === 'foto' ? 'grab' : 'default',
      buscaFoto: async () => { const r = await buscaImagen(); if (!r) return; if (!r.foto) return this.di('No pude abrir esa imagen'); this.setState({ foto: r.foto, img: 'foto', zoom: 1, dx: 0, dy: 0 }); },
      agarra: (e) => { if (s.img !== 'foto') return; e.currentTarget.setPointerCapture(e.pointerId); this.g = { x: e.clientX, y: e.clientY, dx: s.dx, dy: s.dy, w: e.currentTarget.getBoundingClientRect().width }; },
      mueve: (e) => { const g = this.g; if (g) this.setState({ dx: lim(g.dx + ((e.clientX - g.x) / g.w) * 100), dy: lim(g.dy + ((e.clientY - g.y) / g.w) * 100) }); }, deja: () => { this.g = null; },
      sinImagen: set({ img: 'vidrio' }), aroVidrio: aro(s.img === 'vidrio'), avatares: AV.map((a, i) => ({ ...a, usar: set({ img: i }), aro: aro(s.img === i) })),
      menu: Object.fromEntries(MENU.map(([k]) => [k, s.menu === k])),
      menus: MENU.map(([k, nombre]) => ({ nombre, usar: set({ menu: k }), bg: s.menu === k ? '#fff' : 'rgba(0,0,0,.3)', fg: s.menu === k ? '#5a1428' : '#fff' })),
      colores: COL.map((x, i) => ({ nombre: x[0], bg: `rgb(${x[1]})`, usar: set({ color: i }), aro: s.color === i ? '0 0 0 4px #fff' : '0 0 0 1px rgba(255,255,255,.6)' })),
      paleta: s.paleta, sinLibre: !s.tuvo, centroLibre: s.tuvo ? aHex(s.libre) : '#fff', aroLibre: s.color === 'libre' ? '0 0 0 4px #fff' : '0 0 0 1px rgba(255,255,255,.6)',
      abrePaleta: () => { this.antes = { color: s.color, libre: s.libre }; this.setState({ paleta: true, mensaje: '' }); const p = s.tuvo ? s.libre : deHex(`#${COL[s.color][1].split(',').map((n) => Number(n).toString(16).padStart(2, '0')).join('')}`); this.setState({ libre: p, hex: aHex(p), color: 'libre' }); },
      cancelaColor: () => this.setState({ ...this.antes, paleta: false }), usaColor: () => this.setState({ paleta: false, tuvo: true }),
      pal: { h: s.libre.h, s: Math.round(s.libre.s * 100), dice: `Intensidad ${Math.round(s.libre.s * 100)}, brillo ${Math.round(s.libre.v * 100)}`, x: `${s.libre.s * 100}%`, y: `${100 - s.libre.v * 100}%`, puro: aHex({ h: s.libre.h, s: 1, v: 1 }), hex: aHex(s.libre), texto: s.hex },
      cuadroBaja: (e) => { e.currentTarget.setPointerCapture(e.pointerId); this.pal = true; this.apunta(e); }, cuadroMueve: (e) => { if (this.pal) this.apunta(e); }, cuadroDeja: () => { this.pal = false; },
      cuadroTecla: (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); const u = (n) => Math.max(0, Math.min(1, n)); this.pinta({ s: u(s.libre.s + d[0] * 0.03), v: u(s.libre.v + d[1] * 0.03) }); },
      cambiaTono: (e) => this.pinta({ h: Number(e.target.value) }),
      cambiaHex: (e) => { const p = deHex(e.target.value); this.setState(p ? { hex: e.target.value, libre: p, color: 'libre' } : { hex: e.target.value }); },
      vidrio: macizo, bola: bola(c), sinInstalar: !INSTALADA, verInstala: () => ensena(true),
      avisoVisible: !!(llega || s.logro), avisoTexto: s.logro ? s.logro.titulo : llega ? llega.titulo : '', avisoCuando: s.logro ? s.logro.dice : llega ? cuando(llega) : '',
      avisoListo: () => { if (s.logro) { if (s.logro.habito) this.hecho(s.logro.habito); return this.setState({ logro: null }); } this.setState({ llega: null, vista: 'notas', avisados: { ...s.avisados, [llega.id]: enDias(0) } }); if (llega && !llega.hecho && (!llega.hasta || enDias(0) >= llega.hasta)) this.marcar(llega.id); },
      avisoLuego: !!llega || !!(s.logro && s.logro.habito), luegoAviso: () => this.pospone(),
    };
  }
}
