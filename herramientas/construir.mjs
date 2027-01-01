// Escribe el HTML de la web a partir de contenido/. Sin dependencias: node herramientas/construir.mjs
import { mkdirSync, writeFileSync, readdirSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { RAIZ, RUTAS, ruta, visible, DOMINIO } from './piezas.mjs';

const paginas = {};
for (const f of readdirSync(new URL('contenido/', RAIZ)).filter((x) => x.endsWith('.mjs')).sort()) {
  const m = await import(new URL(`contenido/${f}`, RAIZ));
  Object.assign(paginas, m.paginas ?? {});
  if (m.inicio) paginas.inicio = m.inicio;
}
const guarda = (r, s) => { const u = new URL(r.replace(/^\//, ''), RAIZ); mkdirSync(new URL('.', u), { recursive: true }); writeFileSync(u, s); };
const publicas = Object.keys(RUTAS).filter((id) => id !== 'error' && paginas[id] && (visible(id) || ['inicio', 'cine', 'sobre', 'parte'].includes(id)));
// La fecha del mapa del sitio solo cambia en las páginas que cambian de verdad.
const hoy = new Date().toISOString().slice(0, 10);
const lee = (r) => { const u = new URL(r.replace(/^\//, ''), RAIZ); return existsSync(u) ? readFileSync(u, 'utf8') : ''; };
const mapa = lee('/sitemap.xml');
const fechas = {};
for (const id of publicas) for (const L of ['es', 'en']) {
  const r = ruta(id, L), nuevo = paginas[id](L);
  const antes = mapa.match(new RegExp(`<loc>${DOMINIO + r}</loc><lastmod>([^<]+)`))?.[1];
  fechas[r] = antes && lee(r + 'index.html') === nuevo ? antes : hoy;
  guarda(r + 'index.html', nuevo);
}
// Lo que deja de publicarse también se quita.
for (const id of Object.keys(RUTAS)) if (id !== 'error' && !publicas.includes(id)) for (const L of ['es', 'en']) rmSync(new URL((ruta(id, L) + 'index.html').slice(1), RAIZ), { force: true });
if (paginas.error) guarda('/404.html', paginas.error('es'));

const alternas = (id) => ['es', 'en'].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${DOMINIO + ruta(id, l)}"/>`).join('');
const fijas = [['/nexus-showcase/', '2027-01-01'], ['/noteshot/privacidad/', '2026-12-26'], ['/apk-explorer/privacidad/', '2026-12-26']];
guarda('/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${publicas.flatMap((id) => ['es', 'en'].map((L) => `<url><loc>${DOMINIO + ruta(id, L)}</loc><lastmod>${fechas[ruta(id, L)]}</lastmod>${alternas(id)}</url>`)).join('\n')}
${fijas.map(([r, f]) => `<url><loc>${DOMINIO + r}</loc><lastmod>${f}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log(publicas.length * 2, 'páginas');
