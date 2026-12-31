// Trazos de brocha en SVG, con el mismo gesto que el logo: entran gordos y salen afilados y secos.
// Todo sale de una semilla, así que cada compilación dibuja exactamente lo mismo.

export function azar(semilla) {
  let s = semilla >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n1 = (x) => Math.round(x * 10) / 10;
const suave = (t) => t * t * (3 - 2 * t);

/** Punto de una curva de Bézier cúbica. */
function bezier([a, b, c, d], t) {
  const u = 1 - t;
  return [0, 1].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]);
}

/**
 * Trazo de brocha a lo largo de una curva.
 * Devuelve { d, guia }: el contorno relleno de todas las cerdas y la línea central (para la máscara que lo pinta).
 */
export function brocha({ curva, ancho, semilla = 1, cerdas = 34, pasos = 22, entra = 0.1, afila = 0.72, seco = 0.3 }) {
  const r = azar(semilla);
  const centro = [];
  for (let i = 0; i <= pasos; i++) {
    const t = i / pasos;
    const p = bezier(curva, t);
    const q = bezier(curva, Math.min(1, t + 0.004));
    const o = bezier(curva, Math.max(0, t - 0.004));
    const dx = q[0] - o[0], dy = q[1] - o[1], l = Math.hypot(dx, dy) || 1;
    centro.push({ p, n: [-dy / l, dx / l], t });
  }
  // Grosor: sube enseguida y va cayendo hasta la punta.
  const perfil = (t) => (0.55 + 0.45 * suave(Math.min(1, t / entra))) * (1 - afila * suave(t));
  let d = '';
  const paso = 2 / cerdas;
  for (let c = 0; c < cerdas; c++) {
    const u = -1 + paso * (c + 0.5);
    const borde = Math.abs(u);
    const ini = (borde ** 2) * 0.035 * (0.4 + r()) + r() * 0.006;
    const fin = 1 - (r() ** 1.6) * seco - borde * 0.05 * r();
    const deriva = (r() - 0.5) * paso * 0.9;
    const media = paso * (0.78 + r() * 0.5);
    const arriba = [], abajo = [];
    const fase = r() * 6.28, amp = paso * 0.16;
    for (const { p, n, t } of centro) {
      if (t < ini - 1 / pasos || t > fin + 1 / pasos) continue;
      const tt = Math.min(fin, Math.max(ini, t));
      const f = (tt - ini) / (fin - ini);
      const w = (ancho / 2) * perfil(t);
      const punta = Math.min(1, f * 14) * Math.min(1, (1 - f) * 6);
      const o = u + deriva * f + amp * Math.sin(t * 9 + fase);
      const h = media * punta * 0.62;
      const base = tt === t ? p : bezier(curva, tt);
      arriba.push([base[0] + n[0] * w * (o - h), base[1] + n[1] * w * (o - h)]);
      abajo.push([base[0] + n[0] * w * (o + h), base[1] + n[1] * w * (o + h)]);
    }
    if (arriba.length < 3) continue;
    d += 'M' + [...arriba, ...abajo.reverse()].map((q) => `${n1(q[0])} ${n1(q[1])}`).join('L') + 'Z';
  }
  const [a, b, c, e] = curva.map((q) => q.map(n1).join(' '));
  return { d, guia: `M${a}C${b} ${c} ${e}` };
}

/** Borde pintado para el arranque de una sección: ocupa 1440 de ancho y se estira con ella. */
export function borde(semilla, alto = 60) {
  const r = azar(semilla);
  const pts = [];
  const f1 = r() * 6, f2 = r() * 6;
  for (let x = 0; x <= 1440; x += 16) {
    const t = x / 1440;
    const y = alto * (0.42 + 0.26 * Math.sin(t * 3.1 + f1) + 0.1 * Math.sin(t * 9 + f2)) + (r() - 0.5) * 3.2;
    pts.push(`${x} ${n1(y)}`);
  }
  let d = `M0 ${alto + 2}L${pts.join('L')}L1440 ${alto + 2}Z`;
  // Cerdas sueltas por encima del borde.
  for (let i = 0; i < 7; i++) {
    const x0 = r() * 1100, largo = 120 + r() * 420, g = 0.8 + r() * 1.8;
    const y0 = (x) => { const t = x / 1440; return alto * (0.42 + 0.26 * Math.sin(t * 3.1 + f1) + 0.1 * Math.sin(t * 9 + f2)); };
    const sep = 3 + r() * 9;
    const sube = [], baja = [];
    for (let k = 0; k <= 8; k++) {
      const x = Math.min(1440, x0 + (largo * k) / 8), h = g * Math.sin((Math.PI * k) / 8);
      sube.push(`${n1(x)} ${n1(y0(x) - sep - h)}`);
      baja.push(`${n1(x)} ${n1(y0(x) - sep + h)}`);
    }
    d += `M${sube.join('L')}L${baja.reverse().join('L')}Z`;
  }
  return d;
}
