// Decide qué avisos tocan ahora.

// Último momento que ya llegó de una nota (cada día del rango a su hora).
function llegada(nota, ahora) {
  if (!nota.fecha || !nota.hora || nota.hecho) return null;
  const hoy = iso(ahora), fin = nota.hasta || nota.fecha;
  const d = new Date(`${hoy < fin ? hoy : fin}T${nota.hora}`);
  if (d > ahora) d.setDate(d.getDate() - 1);
  if (iso(d) < nota.fecha || d.getTime() <= Number(nota.id)) return null; // esa hora pasó antes de crearla
  return d;
}

function notasQueTocan(notas, avisados, ahora) {
  return notas.filter((n) => { const d = llegada(n, ahora); return d && (avisados[n.id] || '') < iso(d); });
}

