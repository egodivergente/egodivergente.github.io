// Demostraciones de las páginas de Tino y de Brújula. Sin dependencias.
const en = document.documentElement.lang === 'en';
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Tino: buscar quién cubre un turno, entre dos o entre tres ---------- */
function cambios(S, d) {
  const cabe = (s, q, i, t) => s[q][i] === '.' && !(i > 0 && s[q][i - 1] === 'N' && t !== 'N') && !(t === 'N' && i < 6 && /[MT]/.test(s[q][i + 1]));
  const sin = (...x) => { const s = S.map((f) => [...f]); x.forEach(([q, i]) => { s[q][i] = '.'; }); return s; };
  const mio = S[0][d], dos = [], tres = [], hay = (t) => /[MTN]/.test(t);
  for (let p = 1; p < S.length; p++) for (let e = 0; e < 7; e++) {
    if (!hay(S[p][e]) || e === d) continue;
    const s = sin([0, d], [p, e]);
    if (!cabe(s, p, d, mio)) continue;
    if (cabe(s, 0, e, S[p][e])) dos.push([[0, p, d], [p, 0, e]]);
    for (let q = 1; q < S.length; q++) for (let f = 0; f < 7; f++) {
      if (q === p || !hay(S[q][f]) || f === d) continue;
      const u = sin([0, d], [p, e], [q, f]);
      if (cabe(u, p, d, mio) && cabe(u, q, e, S[p][e]) && cabe(u, 0, f, S[q][f])) tres.push([[0, p, d], [p, q, e], [q, 0, f]]);
    }
  }
  const pareja = new Set();
  return [...dos, ...tres.filter((c) => { const k = `${c[0][1]}-${c[1][1]}`; return !pareja.has(k) && pareja.add(k); })].slice(0, 5);
}
document.querySelectorAll('[data-turnos]').forEach((caja) => {
  const { dias, turno, letra } = JSON.parse(caja.dataset.turnos);
  const filas = [...caja.querySelectorAll('tbody tr')], celda = filas.map((f) => [...f.querySelectorAll('td')]);
  const S = celda.map((f) => f.map((c) => c.dataset.t)), quien = filas.map((f) => f.dataset.quien);
  const sale = caja.querySelector('[data-sale]'), otra = caja.querySelector('[data-otra]'), botones = [...caja.querySelectorAll('[data-dia]')];
  let lista = [], cual = 0, elegido = null;
  const frase = ([de, a, i]) => {
    const t = turno[S[de][i]], dia = dias[i];
    if (en) return a === 0 ? `You take ${quien[de]}’s ${dia} ${t}.` : de === 0 ? `${quien[a]} takes your ${dia} ${t}.` : `${quien[a]} takes ${quien[de]}’s ${dia} ${t}.`;
    return a === 0 ? `Tú haces la ${t} de ${quien[de]} del ${dia}.` : de === 0 ? `${quien[a]} hace tu ${t} del ${dia}.` : `${quien[a]} hace la ${t} de ${quien[de]} del ${dia}.`;
  };
  const limpia = () => { caja.querySelectorAll('.pasa').forEach((n) => n.remove()); caja.querySelectorAll('.sale').forEach((n) => n.classList.remove('sale')); };
  const parrafo = (t, c) => { const p = document.createElement('p'); p.textContent = t; if (c) p.className = c; return p; };
  function ensena() {
    limpia(); sale.replaceChildren();
    if (!lista.length) {
      sale.append(parrafo(en ? 'No luck this week' : 'Esta semana no sale', 'turnos__titulo'), parrafo(en ? 'Nobody can cover it without breaking someone’s rest. Here Tino would ask the team which day suits them.' : 'Nadie puede cubrirla sin romperle el descanso a alguien. Aquí Tino preguntaría al equipo qué día prefiere.'));
      celda[0][elegido].classList.add('sale'); otra.hidden = true; return;
    }
    const c = lista[cual];
    sale.append(parrafo(c.length === 2 ? (en ? `Direct swap with ${quien[c[0][1]]}` : `Cambio directo con ${quien[c[0][1]]}`) : (en ? 'Three-way swap' : 'Cambio entre tres'), 'turnos__titulo'), ...c.map((x) => parrafo(frase(x))));
    c.forEach(([de, a, i], n) => {
      const o = celda[de][i], d = celda[a][i], b = document.createElement('b');
      o.classList.add('sale'); b.className = `pasa t-${S[de][i]}`; b.textContent = letra[S[de][i]]; b.setAttribute('aria-hidden', 'true'); d.append(b);
      if (!calma) b.animate([{ transform: `translateY(${o.getBoundingClientRect().top - d.getBoundingClientRect().top}px)` }, { transform: 'none' }], { duration: 620, delay: n * 260, fill: 'backwards', easing: 'cubic-bezier(.16, 1, .3, 1)' });
    });
    otra.hidden = lista.length < 2;
  }
  const pide = (i) => { elegido = i; botones.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.dia) === i))); lista = cambios(S, i); cual = 0; ensena(); };
  botones.forEach((b) => b.addEventListener('click', () => pide(Number(b.dataset.dia))));
  otra.addEventListener('click', () => { cual = (cual + 1) % lista.length; ensena(); });
});

/* ---------- Brújula: las reglas del motor v1, en su orden ---------- */
document.querySelectorAll('[data-motor]').forEach((caja) => {
  const m = Object.fromEntries([...caja.querySelectorAll('[data-m]')].map((i) => [i.dataset.m, i])), c = Object.fromEntries([...caja.querySelectorAll('[data-c]')].map((i) => [i.dataset.c, i]));
  const aguja = caja.querySelector('.rumbo__aguja'), reglas = [...caja.querySelectorAll('[data-r]')];
  const pon = (s, t) => { const n = caja.querySelector(s); if (n.textContent !== t) n.textContent = t; };
  function decide() {
    const v = Object.fromEntries(Object.entries(m).map(([k, i]) => [k, Number(i.value)])), umbral = v.impulso >= 7 || v.margen <= 3;
    const r = umbral && c.conduce.checked ? 'conduce' : umbral && c.segunda.checked ? 'segunda' : umbral ? 'umbral' : v.impulso >= 4 || v.animo <= 4 ? 'gesto' : v.deseo >= 7 ? 'deseo' : 'calma';
    reglas.forEach((n) => { n.dataset.r === r ? n.setAttribute('aria-current', 'true') : n.removeAttribute('aria-current'); });
    const { t, x, k } = reglas.find((n) => n.dataset.r === r).dataset;
    pon('[data-tipo]', k); pon('[data-titulo]', t); pon('[data-texto]', x);
    pon('[data-por]', caja.dataset.motor.replace('{i}', v.impulso).replace('{m}', v.margen).replace('{a}', v.animo).replace('{d}', v.deseo));
    aguja.style.transform = `rotate(${((v.impulso - v.margen) / 10) * 60}deg)`;
    caja.dataset.r = r;
  }
  Object.values(m).forEach((i) => i.addEventListener('input', () => { i.previousElementSibling.textContent = i.value; i.style.setProperty('--v', i.value / 10); decide(); }));
  Object.values(c).forEach((i) => i.addEventListener('change', decide));
  Object.values(m).forEach((i) => i.style.setProperty('--v', i.value / 10)); decide();
});

/* ---------- APK Explorer: copiar la orden de instalación ---------- */
document.querySelectorAll('[data-orden]').forEach((caja) => {
  const b = caja.querySelector('button'), rotulo = b.textContent;
  b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(caja.querySelector('code').textContent); b.textContent = caja.dataset.orden; setTimeout(() => { b.textContent = rotulo; }, 2000); } catch { getSelection().selectAllChildren(caja.querySelector('code')); } });
});
