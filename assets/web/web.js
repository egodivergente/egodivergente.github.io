// egodivergente.com: pintura de la portada, vídeos, cabecera y prueba de NoteShot. Sin dependencias.
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const raton = matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Brocha: un trazo es un haz de cerdas que se van secando ---------- */
const azar = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

function cerdas(ancho, tonos, r, seco = 0.12) {
  const n = Math.max(10, Math.round(ancho / 5));
  return Array.from({ length: n }, (_, i) => {
    const u = -1 + (2 * (i + 0.5)) / n;
    return { u, g: (ancho / n) * (1.25 + r() * 0.9), tono: tonos[(r() * tonos.length) | 0], ini: u * u * 0.012 + r() * 0.012, fin: 1 - r() ** 2 * seco - u * u * 0.012, fase: r() * 6.3 };
  });
}
/** Pinta el tramo [desde, hasta] de un trazo recto con algo de comba. */
function tramo(ctx, t, desde, hasta) {
  const dx = t.b[0] - t.a[0], dy = t.b[1] - t.a[1], l = Math.hypot(dx, dy), nx = -dy / l, ny = dx / l;
  const punto = (k, c) => {
    const o = c.u * t.ancho * 0.5 + Math.sin(k * 5 + c.fase) * t.ancho * 0.008 + Math.sin(k * Math.PI) * t.comba;
    return [t.a[0] + dx * k + nx * o, t.a[1] + dy * k + ny * o];
  };
  ctx.lineCap = 'round';
  for (const c of t.cerdas) {
    const k0 = Math.max(desde, c.ini), k1 = Math.min(hasta, c.fin);
    if (k1 <= k0) continue;
    ctx.strokeStyle = c.tono; ctx.lineWidth = c.g; ctx.beginPath();
    const pasos = Math.max(2, Math.ceil((k1 - k0) * 28));
    for (let i = 0; i <= pasos; i++) { const p = punto(k0 + ((k1 - k0) * i) / pasos, c); i ? ctx.lineTo(...p) : ctx.moveTo(...p); }
    ctx.stroke();
  }
}
const NARANJAS = ['#ff6a00', '#ff6a00', '#ff6a00', '#ff7210', '#fb6400'], TURQUESAS = ['#0f9ea8', '#0f9ea8', '#14a6b0', '#0c949e'];

function ajusta(lienzo) {
  const e = Math.min(devicePixelRatio || 1, 1.5), { width: w, height: h } = lienzo.getBoundingClientRect();
  lienzo.width = Math.round(w * e); lienzo.height = Math.round(h * e);
  const ctx = lienzo.getContext('2d'); ctx.setTransform(e, 0, 0, e, 0, 0);
  return { ctx, w, h, ancho: lienzo.clientWidth };
}
function plan(w, h, semilla, { turquesa = false } = {}) {
  const r = azar(semilla), n = Math.max(4, Math.min(7, Math.round(h / 170))), alto = h / n, t = [];
  for (let i = 0; i < n; i++) {
    const y = alto * (i + 0.5), va = i % 2 === 0, m = Math.min(60, w * 0.035);
    const x0 = -w * 0.04 + r() * m * 0.4, x1 = w * 1.015 - r() * m;
    const cae = (r() - 0.5) * alto * 0.12;
    const a = [x0, y - cae], b = [x1, y + cae], ancho = alto * 1.34;
    t.push({ a: va ? a : b, b: va ? b : a, ancho, comba: (r() - 0.5) * alto * 0.12, cerdas: cerdas(ancho, NARANJAS, r, 0.05), sale: i * 130, dura: 620 });
  }
  if (turquesa) {
    const movil = w < 960, ancho = movil ? 96 : Math.min(210, h * 0.23);
    const a = movil ? [w * 1.06, h - w * 0.78] : [w * 1.04, h * 0.3], b = movil ? [w * 0.02, h - w * 0.34] : [w * 0.5, h * 0.7];
    t.push({ a: b, b: a, ancho, comba: ancho * -0.24, cerdas: cerdas(ancho, TURQUESAS, r, 0.42), sale: n * 130 + 260, dura: 640 });
  }
  return t;
}
function pinta(lienzo, semilla, opciones, animado) {
  const { ctx, w, h } = ajusta(lienzo), trazos = plan(w, h, semilla, opciones);
  if (!animado || quieto) { trazos.forEach((t) => tramo(ctx, t, 0, 1)); return; }
  const t0 = performance.now(), hechos = trazos.map(() => 0);
  const suave = (x) => 1 - (1 - x) ** 3;
  (function paso(ahora) {
    let queda = false;
    trazos.forEach((t, i) => {
      const k = suave(Math.min(1, Math.max(0, (ahora - t0 - t.sale) / t.dura)));
      if (k > hechos[i]) { tramo(ctx, t, Math.max(0, hechos[i] - 0.01), k); hechos[i] = k; }
      if (k < 1) queda = true;
    });
    if (queda) requestAnimationFrame(paso);
  })(t0);
}
function lienzoVivo(lienzo, semilla, opciones, alVerlo) {
  if (!lienzo) return;
  let ancho = 0, alto = 0, listo = false;
  const va = (animado) => { ancho = lienzo.clientWidth; alto = lienzo.clientHeight; listo = true; pinta(lienzo, semilla, opciones, animado); };
  if (alVerlo && !quieto) {
    const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { o.disconnect(); va(true); } }, { threshold: 0.12 });
    o.observe(lienzo.parentElement);
  } else va(true);
  let espera;
  new ResizeObserver(() => {
    if (!listo || (lienzo.clientWidth === ancho && Math.abs(lienzo.clientHeight - alto) < 90)) return;
    clearTimeout(espera); espera = setTimeout(() => va(false), 120);
  }).observe(lienzo);
}
lienzoVivo(document.querySelector('.portada__pintura'), 12, { turquesa: true }, false);
lienzoVivo(document.querySelector('.contacto__pintura'), 27, {}, true);

/* Con ratón, la portada se puede pintar. El trazo se seca solo. */
const dedo = document.querySelector('.portada__dedo');
if (dedo && raton && !quieto) {
  const zona = dedo.parentElement, r = azar(5); let c, haz, ult, vivo = 0, bucle = 0, gasto = 0;
  const nueva = () => { haz = cerdas(74, TURQUESAS, r, 0.4); gasto = 0; };
  zona.addEventListener('pointermove', (e) => {
    // Entero con entero: con la pantalla al 125 % `w` lleva decimales y el lienzo se borraba en cada movimiento.
    if (!c || c.ancho !== dedo.clientWidth) c = ajusta(dedo);
    const q = dedo.getBoundingClientRect(), p = [e.clientX - q.left, e.clientY - q.top], ahora = performance.now();
    if (!ult || ahora - vivo > 160) { ult = p; nueva(); vivo = ahora; return; }
    const dx = p[0] - ult[0], dy = p[1] - ult[1], l = Math.hypot(dx, dy);
    if (l < 7) return;
    gasto += l;
    const nx = -dy / l, ny = dx / l, seca = Math.min(1, gasto / 900), a = 37 * (1 - seca * 0.45);
    c.ctx.globalCompositeOperation = 'source-over'; c.ctx.lineCap = 'round';
    for (const h of haz) {
      if (h.fin < seca * 0.75 + 0.25 * Math.abs(h.u)) continue;
      const o = h.u * a;
      c.ctx.strokeStyle = h.tono; c.ctx.lineWidth = h.g * (1 - seca * 0.5); c.ctx.beginPath();
      c.ctx.moveTo(ult[0] + (h.x ?? nx) * o, ult[1] + (h.y ?? ny) * o); c.ctx.lineTo(p[0] + nx * o, p[1] + ny * o); c.ctx.stroke();
      h.x = nx; h.y = ny;
    }
    ult = p; vivo = ahora;
    if (gasto > 1000) nueva();
    if (!bucle) bucle = requestAnimationFrame(seca2);
  }, { passive: true });
  function seca2(ahora) {
    const parado = ahora - vivo;
    c.ctx.globalCompositeOperation = 'destination-out';
    c.ctx.fillStyle = `rgba(0,0,0,${parado > 300 ? 0.09 : 0.028})`; c.ctx.fillRect(0, 0, c.w, c.h);
    if (parado > 1500) { c.ctx.clearRect(0, 0, c.w, c.h); bucle = 0; return; }
    bucle = requestAnimationFrame(seca2);
  }
}

/* ---------- Trazos que aparecen al llegar ---------- */
const alLlegar = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('pinta'); alLlegar.unobserve(e.target); } }), { threshold: 0.3 });
document.querySelectorAll('.hilo, .esquema, .rumbo').forEach((n) => alLlegar.observe(n.matches('.rumbo') ? n.parentElement : n));

/* ---------- Cabecera: se aparta al bajar y vuelve al subir ---------- */
const cab = document.querySelector('.cab'); let antes = scrollY;
addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - antes) < 8) return; cab.classList.toggle('fuera', y > antes && y > 240); antes = y; }, { passive: true });
document.querySelectorAll('.menu a').forEach((a) => a.addEventListener('click', () => document.getElementById('menu').hidePopover()));

/* ---------- Vídeos: se cargan y se mueven solo a la vista ---------- */
document.querySelectorAll('video[data-clip]').forEach((v) => {
  const b = v.closest('.clip').querySelector('.pausa'); let parado = quieto || navigator.connection?.saveData === true;
  const rotula = () => { b.textContent = v.paused ? b.dataset.sigue : b.dataset.pausa; };
  const arranca = () => { if (!v.src) v.src = v.dataset.movil && innerWidth / innerHeight < 0.9 ? v.dataset.movil : v.dataset.src; v.play().catch(() => {}); };
  v.addEventListener('play', rotula); v.addEventListener('pause', rotula);
  b.addEventListener('click', () => { parado = !v.paused; parado ? v.pause() : arranca(); });
  const s = v.closest('.clip').querySelector('.suena');
  if (s) {
    v.addEventListener('volumechange', () => { v.loop = v.muted; s.classList.toggle('puesto', !v.muted); s.lastElementChild.textContent = v.muted ? s.dataset.pon : s.dataset.quita; });
    // Con sonido se ve una vez, de principio a fin, y vuelve a su portada; solo suena uno.
    v.addEventListener('ended', () => { parado = true; v.load(); v.muted = true; }); // en este orden: load() borra los avisos pendientes
    s.addEventListener('click', () => {
      if (!v.muted) { v.muted = true; return; }
      calla(v); v.muted = false; v.currentTime = 0; parado = false; arranca();
    });
  }
  new IntersectionObserver((e) => { if (e[0].isIntersecting) { parado || arranca(); return; } v.muted = true; v.paused || v.pause(); }, { threshold: 0.25 }).observe(v);
});
function calla(menos) { document.querySelectorAll('video[data-clip]').forEach((v) => { if (v !== menos) v.muted = true; }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) calla(); });

/* ---------- Cut: el editor de Nexus, con el clip corriendo en su visor ---------- */
document.querySelectorAll('[data-cut]').forEach((c) => {
  const q = (s) => c.querySelector(s), v = q('video'), pista = q('.cut__pista'), linea = q('.cut__linea'), play = q('.cut__play'), [seg, cuadro] = q('.cut__reloj').children;
  const D = +c.dataset.dura, F = +c.dataset.fps, luz = q('canvas').getContext('2d'), dos = (n) => String(n).padStart(2, '0');
  let t = +c.dataset.t, parado = quieto || navigator.connection?.saveData === true, va = 0, n = 0, coge = null, pide = null;
  const ilumina = (de) => { try { luz.drawImage(de, 0, 0, 32, 18); } catch { /* aún sin imagen */ } };
  const pon = () => {
    pista.style.transform = `translate3d(${(-t / D) * 100}%, 0, 0)`;
    const f = Math.floor(t * F + 0.01), s = `00:${dos(Math.floor(f / F))}`; if (seg.textContent !== s) seg.textContent = s; cuadro.textContent = `·${dos(f % F)}`;
  };
  const dice = () => { linea.setAttribute('aria-valuenow', t.toFixed(2)); linea.setAttribute('aria-valuetext', seg.textContent); };
  const carga = () => { if (v.src) return; v.preload = 'auto'; v.src = v.dataset.movil && innerWidth < 768 ? v.dataset.movil : v.dataset.src; v.addEventListener('loadedmetadata', () => { v.currentTime = t; }, { once: true }); };
  const mira = () => { if (!v.seeking && v.readyState > 1 && !coge?.mueve) t = v.currentTime; pon(); };
  const centro = (x) => (Math.floor(x * F + 0.01) + 0.5) / F; // a mitad del fotograma, para que el navegador no enseñe el anterior
  const anda = () => { mira(); if (n++ % 6 === 0) ilumina(v); va = requestAnimationFrame(anda); };
  const arranca = () => { carga(); v.play().catch(() => {}); };
  const para = () => { parado = true; if (v.paused) return; v.pause(); mira(); };
  const estado = () => { const si = !v.paused; c.classList.toggle('marcha', si); play.setAttribute('aria-label', si ? play.dataset.pausa : play.dataset.sigue); cancelAnimationFrame(va); if (si) va = requestAnimationFrame(anda); else { mira(); dice(); } };
  const ve = (x) => { t = Math.max(0, Math.min(D - 1 / F, x)); pon(); carga(); if (v.seeking || v.readyState < 1) pide = centro(t); else v.currentTime = centro(t); };
  v.addEventListener('play', estado); v.addEventListener('pause', estado);
  v.addEventListener('seeked', () => { if (pide !== null) { v.currentTime = pide; pide = null; } else if (v.paused) ilumina(v); });
  const cartel = new Image(); cartel.onload = () => { if (v.readyState < 2) ilumina(cartel); }; cartel.src = v.poster;
  play.addEventListener('click', () => { parado = !v.paused; parado ? v.pause() : arranca(); });
  c.querySelectorAll('[data-paso]').forEach((b) => b.addEventListener('click', () => { para(); ve(t + b.dataset.paso / F); dice(); }));
  q('[data-suena]').addEventListener('click', (e) => { v.muted = !v.muted; c.classList.toggle('suena', !v.muted); e.currentTarget.setAttribute('aria-pressed', String(!v.muted)); if (!v.muted && v.paused) { parado = false; arranca(); } });
  q('[data-todo]').addEventListener('click', (e) => { const si = c.classList.toggle('cut--todo'); e.currentTarget.setAttribute('aria-pressed', String(si)); c.style.removeProperty('--pps'); if (si) c.style.setProperty('--pps', 86 * Math.min(1, (linea.clientWidth * 0.47 * D) / (pista.offsetWidth * Math.max(t, D - t)))); });
  q('[data-grande]').addEventListener('click', () => {
    carga(); if (v.requestFullscreen) { v.requestFullscreen().catch(() => {}); return; }
    const abre = () => { try { v.webkitEnterFullscreen(); } catch { /* el iPhone aún no lo permite */ } };
    v.readyState ? abre() : v.addEventListener('loadedmetadata', abre, { once: true });
  });
  linea.addEventListener('pointerdown', (e) => { if (e.button) return; coge = { x: e.clientX, t, sigue: !v.paused, mueve: false, en: e.target.closest('.cut__clip') }; });
  linea.addEventListener('pointermove', (e) => { if (!coge) return; if (!e.buttons && !coge.mueve) { coge = null; return; } const dx = e.clientX - coge.x; if (!coge.mueve) { if (Math.abs(dx) < 5) return; coge.mueve = true; linea.setPointerCapture(e.pointerId); v.pause(); } ve(coge.t - (dx / pista.offsetWidth) * D); });
  const suelta = (e) => {
    if (!coge) return; const g = coge; coge = null;
    if (g.mueve) { if (g.sigue) arranca(); else dice(); return; }
    if (e.type !== 'pointerup') return;
    const filas = [...c.querySelectorAll('.cut__v1, .cut__a1')].map((f) => [...f.children]), k = g.en && !g.en.classList.contains('elegido') ? [...g.en.parentNode.children].indexOf(g.en) : -1;
    const juntos = filas[0].length === filas[1].length; // vídeo y sonido enlazados, como en la app
    filas.forEach((f) => f.forEach((x, i) => x.classList.toggle('elegido', i === k && (juntos || x === g.en))));
  };
  linea.addEventListener('pointerup', suelta); linea.addEventListener('pointercancel', suelta);
  linea.addEventListener('keydown', (e) => { if (e.altKey || e.ctrlKey || e.metaKey) return; const d = { ArrowLeft: t - 1 / F, ArrowRight: t + 1 / F, ArrowDown: t - 1, ArrowUp: t + 1, PageDown: t - 1, PageUp: t + 1, Home: 0, End: D }[e.key]; if (d === undefined) return; e.preventDefault(); para(); ve(d); dice(); });
  if (!quieto) {
    c.classList.add('espera');
    new IntersectionObserver((e, o) => { if (!e[0].isIntersecting) return; o.disconnect(); c.classList.replace('espera', 'llega'); setTimeout(() => c.classList.remove('llega'), 2600); }, { threshold: 0.6 }).observe(linea);
  }
  new IntersectionObserver((e) => { e[0].isIntersecting ? parado || coge || arranca() : v.paused || v.pause(); }, { threshold: 0.3 }).observe(v);
});

/* ---------- El hilo: al pasar por un verbo asoma su proyecto ---------- */
if (raton && !quieto) {
  const f = new Image(); f.className = 'asoma'; f.alt = ''; let x = 0, y = 0, px = 0, py = 0, va = 0;
  const mueve = () => { px += (x - px) * 0.16; py += (y - py) * 0.16; f.style.transform = `translate(${px}px, ${py}px) rotate(${Math.max(-8, Math.min(8, (x - px) * 0.05))}deg)`; va = f.classList.contains('ve') ? requestAnimationFrame(mueve) : 0; };
  document.querySelectorAll('.hilo a[data-foto]').forEach((a) => {
    a.addEventListener('pointerenter', (e) => { if (!f.isConnected) document.body.append(f); f.src = a.dataset.foto; px = x = e.clientX + 28; py = y = Math.min(e.clientY - 60, innerHeight - 440); f.classList.add('ve'); if (!va) va = requestAnimationFrame(mueve); });
    a.addEventListener('pointermove', (e) => { x = Math.min(e.clientX + 28, innerWidth - 230); y = Math.min(e.clientY - 60, innerHeight - 440); });
    a.addEventListener('pointerleave', () => f.classList.remove('ve'));
  });
}

/* ---------- Prueba de NoteShot ---------- */
const CIRCULOS = '①②③④⑤⑥';
document.querySelectorAll('[data-probador]').forEach((caja) => {
  const lienzo = caja.querySelector('[data-lienzo]'), notas = caja.querySelector('[data-notas]'), sale = caja.querySelector('[data-sale]'), anade = caja.querySelector('[data-anade]');
  const en = document.documentElement.lang === 'en';
  const marcas = () => [...lienzo.querySelectorAll('.marca')], filas = () => [...notas.children];
  const escribe = () => {
    marcas().forEach((m, i) => { m.textContent = i + 1; m.setAttribute('aria-label', en ? `Mark ${i + 1}. Move it with the arrow keys` : `Marca ${i + 1}. Muévela con las flechas`); });
    filas().forEach((f, i) => { f.querySelector('b').textContent = i + 1; f.querySelector('input').setAttribute('aria-label', en ? `Note for mark ${i + 1}` : `Nota de la marca ${i + 1}`); });
    sale.textContent = [`1. ${caja.dataset.titulo}`, ...filas().map((f, i) => { const t = f.querySelector('input').value.trim(); return t ? `   ${CIRCULOS[i]} ${t}` : ''; }).filter(Boolean)].join('\n');
    anade.hidden = marcas().length >= 6;
  };
  const pon = (m, x, y) => { m.style.left = `${Math.min(97, Math.max(3, x))}%`; m.style.top = `${Math.min(98, Math.max(2, y))}%`; };
  const donde = (e) => { const q = lienzo.getBoundingClientRect(); return [((e.clientX - q.left) / q.width) * 100, ((e.clientY - q.top) / q.height) * 100]; };
  function prepara(m) {
    let mueve = false;
    m.addEventListener('pointerdown', (e) => { mueve = true; m.setPointerCapture(e.pointerId); });
    m.addEventListener('pointermove', (e) => { if (mueve) pon(m, ...donde(e)); });
    m.addEventListener('pointerup', () => { mueve = false; });
    m.addEventListener('click', (e) => { e.stopPropagation(); if (e.detail) filas()[marcas().indexOf(m)].querySelector('input').focus({ preventScroll: true }); });
    m.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -1.5], ArrowDown: [0, 1.5] }[e.key]; if (d) { e.preventDefault(); pon(m, parseFloat(m.style.left) + d[0], parseFloat(m.style.top) + d[1]); } });
  }
  const quita = (q, m, f) => q.addEventListener('click', () => { m.remove(); f.remove(); escribe(); anade.focus({ preventScroll: true }); });
  function nueva(x, y) {
    if (marcas().length >= 6) return;
    const m = document.createElement('button'); m.type = 'button'; m.className = 'marca'; pon(m, x, y); prepara(m); lienzo.append(m);
    const f = document.createElement('li'), b = document.createElement('b'), i = document.createElement('input'), q = document.createElement('button');
    i.type = 'text'; i.maxLength = 90; i.placeholder = caja.dataset.nueva; i.addEventListener('input', escribe);
    q.type = 'button'; q.className = 'quita'; q.textContent = '×'; q.setAttribute('aria-label', caja.dataset.quitar); quita(q, m, f);
    f.append(b, i, q); notas.append(f); escribe(); i.focus({ preventScroll: true });
  }
  marcas().forEach((m, i) => { prepara(m); quita(filas()[i].querySelector('.quita'), m, filas()[i]); }); notas.querySelectorAll('input').forEach((i) => i.addEventListener('input', escribe));
  lienzo.addEventListener('click', (e) => { if (!e.target.closest('.marca')) nueva(...donde(e)); });
  anade.addEventListener('click', () => nueva(30 + marcas().length * 9, 24 + marcas().length * 8));
  const copia = caja.querySelector('[data-copia]'), rotulo = copia.textContent;
  copia.addEventListener('click', async () => { try { await navigator.clipboard.writeText(sale.textContent); copia.textContent = caja.dataset.copiado; setTimeout(() => { copia.textContent = rotulo; }, 2000); } catch { getSelection().selectAllChildren(sale); } });
});

/* ---------- Contacto: lleva la frase al correo, o la copia antes de abrir LinkedIn ---------- */
document.querySelectorAll('[data-recado]').forEach((c) => {
  const t = c.querySelector('textarea'), aviso = c.querySelector('[data-aviso]');
  const correo = c.querySelector('[data-correo]'), destino = correo.href;
  correo.addEventListener('click', () => { const x = t.value.trim(); correo.href = x ? `${destino}?body=${encodeURIComponent(x)}` : destino; });
  c.querySelector('[data-envia]').addEventListener('click', () => { if (t.value.trim()) navigator.clipboard?.writeText(t.value.trim()).then(() => { aviso.textContent = c.dataset.copiado; }, () => {}); });
});
