// Piezas que comparten todas las páginas: cabecera, pie, marcos de móvil, vídeos y etiquetas de estado.
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

export const RAIZ = new URL('../', import.meta.url);
export const DOMINIO = 'https://egodivergente.com';
const lee = (r) => readFileSync(new URL(r, RAIZ));
export const json = (r) => JSON.parse(lee(r).toString('utf8'));

export const RUTAS = {
  inicio: ['/', '/en/'],
  tino: ['/tino/', '/en/tino/'],
  noteshot: ['/noteshot/', '/en/noteshot/'],
  'apk-explorer': ['/apk-explorer/', '/en/apk-explorer/'],
  brujula: ['/brujula/', '/en/brujula/'],
  nexus: ['/nexus/', '/en/nexus/'],
  cine: ['/cine/', '/en/film/'],
  sobre: ['/sobre-mi/', '/en/about/'],
  parte: ['/parte/', '/en/log/'],
  error: ['/', '/en/'],
};
export const ruta = (id, L) => RUTAS[id][L === 'en' ? 1 : 0];

export const CORREO = 'hola@egodivergente.com';
export const ENLACES = {
  linkedin: 'https://www.linkedin.com/in/vidal-dominguez-rodriguez/',
  github: 'https://github.com/egodivergente',
  instagram: 'https://www.instagram.com/vidal_dr/',
  madrid: 'https://www.sincamara.click/films/6a5a19d8-8fba-493f-92c1-15dd5e23ded2',
  palmares: 'https://www.sincamara.click/palmares',
  codigo: 'https://github.com/egodivergente/egodivergente.github.io',
};

export const huella = (r) => createHash('sha1').update(lee(r)).digest('hex').slice(0, 8);

/** Medidas de un WebP leídas del propio archivo, para que la página no salte al cargar. */
const medidas = new Map();
export function mide(r) {
  if (medidas.has(r)) return medidas.get(r);
  const b = lee(r.replace(/^\//, ''));
  const tipo = b.toString('ascii', 12, 16);
  let m;
  if (tipo === 'VP8X') m = [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  else if (tipo === 'VP8L') { const n = b.readUInt32LE(21); m = [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
  else m = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  medidas.set(r, m);
  return m;
}
const src = (n) => (n.startsWith('/') ? n : `/assets/web/img/${n}.webp`);

export function img(n, alt, { clase = '', prisa = false, set = [], sizes = '100vw', estilo = '' } = {}) {
  const s = src(n), [w, h] = mide(s);
  const srcset = set.length ? ` srcset="${[...set, n].map((x) => `${src(x)} ${mide(src(x))[0]}w`).join(', ')}" sizes="${sizes}"` : '';
  return `<img src="${s}"${srcset} width="${w}" height="${h}" alt="${alt}"${clase ? ` class="${clase}"` : ''}${estilo ? ` style="${estilo}"` : ''}${prisa ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

export const movil = (n, alt, { clase = '', prisa = false } = {}) =>
  `<div class="movil${clase ? ' ' + clase : ''}">${img(n, alt, { prisa })}</div>`;

/** Vídeo sin sonido que se mueve solo cuando está a la vista, con su botón de pausa. */
export function clip(L, { video, videoMovil, cartel, alt, w, h, clase = '', movil: enMovil = false }) {
  const v = `<video muted loop playsinline preload="none" width="${w}" height="${h}" poster="${src(cartel)}" aria-label="${alt}" data-clip${videoMovil ? ` data-movil="/assets/web/video/${videoMovil}"` : ''} data-src="/assets/web/video/${video}"></video>`;
  return `<div class="clip${enMovil ? ' clip--movil' : ''}${clase ? ' ' + clase : ''}">
${enMovil ? `<div class="movil">${v}</div>` : v}
<button class="pausa" type="button" data-pausa="${L === 'es' ? 'Pausar' : 'Pause'}" data-sigue="${L === 'es' ? 'Reproducir' : 'Play'}">${L === 'es' ? 'Reproducir' : 'Play'}</button>
</div>`;
}

export const videoLargo = (srcVideo, cartel, alt, w, h) =>
  `<video class="largo" controls playsinline preload="none" width="${w}" height="${h}" poster="${src(cartel)}" aria-label="${alt}"><source src="${srcVideo}" type="video/mp4"></video>`;

export const ESTADOS = {
  funciona: ['Funcionando', 'Up and running'],
  descarga: ['Descarga gratuita', 'Free download'],
  desarrollo: ['En desarrollo', 'In development'],
  propio: ['Uso propio', 'For my own use'],
  demo: ['Demostración', 'Demo'],
};
export const { proyectos } = json('contenido/proyectos.json');
export const { entradas } = json('contenido/parte.json');
export const pro = (id) => proyectos.find((p) => p.id === id);
export const visible = (id) => pro(id)?.publicar === true;

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export function fecha(f, L, corta = false) {
  const [a, m, d] = f.split('-').map(Number);
  if (L === 'en') return corta ? `${d} ${MONTHS[m - 1].slice(0, 3)}` : `${d} ${MONTHS[m - 1]} ${a}`;
  return corta ? `${d} ${MESES[m - 1].slice(0, 3)}` : `${d} de ${MESES[m - 1]} de ${a}`;
}

export function estado(id, L) {
  const p = pro(id);
  return `<p class="estado estado--${p.estado}"><b>${ESTADOS[p.estado][L === 'en' ? 1 : 0]}</b> <span>${L === 'es' ? 'versión' : 'version'} ${p.version}</span></p>`;
}

export const ext = (url, texto, clase = '') => `<a href="${url}"${clase ? ` class="${clase}"` : ''} rel="noopener">${texto}</a>`;

const FLECHA = '<svg class="fl" viewBox="0 0 28 18" aria-hidden="true"><path d="M1 10C8 8 17 8.500 25 8.200M17 2C19.500 5 22.500 7 26 8.200C22.500 10 19.500 13 18 16.500"/></svg>';
export const boton = (url, texto, clase = '') => `<a class="boton${clase ? ' ' + clase : ''}" href="${url}"${/^https?:/.test(url) ? ' rel="noopener"' : ''}>${texto}${FLECHA}</a>`;

export function pagina(L, id, { titulo, desc, cuerpo, clase = '', ld = [], og = id === 'error' ? 'inicio' : id, claro = false, demos = false, prisa = '' }) {
  const T = (es, en) => (L === 'es' ? es : en);
  const [es, en] = RUTAS[id];
  const url = DOMINIO + (L === 'es' ? es : en);
  const casa = ruta('inicio', L);
  const imagen = `${DOMINIO}/assets/web/og/${og}-${L}.jpg`;
  const menu = [
    [`${casa}#proyectos`, T('Proyectos', 'Projects'), ''],
    [ruta('cine', L), T('Cine', 'Film'), id === 'cine' ? ' aria-current="page"' : ''],
    [ruta('sobre', L), T('Sobre mí', 'About'), id === 'sobre' ? ' aria-current="page"' : ''],
    [ruta('parte', L), T('Parte', 'Log'), id === 'parte' ? ' aria-current="page"' : ''],
    [`${casa}#contacto`, T('Contacto', 'Contact'), ''],
  ];
  const otro = `<a class="idioma" href="${L === 'es' ? en : es}" lang="${L === 'es' ? 'en' : 'es'}" hreflang="${L === 'es' ? 'en' : 'es'}" aria-label="${L === 'es' ? 'English version' : 'Versión en español'}">${L === 'es' ? 'EN' : 'ES'}</a>`;
  const css = `/assets/web/web.css?v=${huella('assets/web/web.css')}`, js = `/assets/web/web.js?v=${huella('assets/web/web.js')}`;
  return `<!doctype html>
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>${titulo}</title>
<meta name="description" content="${desc}">
${id === 'error' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${DOMINIO + es}">
<link rel="alternate" hreflang="en" href="${DOMINIO + en}">
<link rel="alternate" hreflang="x-default" href="${DOMINIO + es}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="egodivergente">
<meta property="og:locale" content="${T('es_ES', 'en_GB')}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${titulo}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${imagen}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#fffefc">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/web/fuentes/schibsted.woff2" as="font" type="font/woff2" crossorigin>
${prisa}<link rel="stylesheet" href="${css}">
<script src="${js}" type="module"></script>
${demos ? `<script src="/assets/web/demos.js?v=${huella('assets/web/demos.js')}" type="module"></script>\n` : ''}${ld.map((o) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...o })}</script>`).join('\n')}
</head>
<body class="${clase}">
<a class="saltar" href="#contenido">${T('Ir al contenido', 'Skip to content')}</a>
<header class="cab${claro ? ' cab--claro' : ''}">
<a class="cab__logo" href="${casa}" aria-label="${T('egodivergente, inicio', 'egodivergente, home')}"><img src="/assets/web/img/${claro ? 'logo-claro' : 'logo'}.svg" width="1257" height="280" alt="egodivergente"></a>
<nav class="cab__nav" aria-label="${T('Principal', 'Main')}">${menu.map(([h, t, a]) => `<a href="${h}"${a}>${t}</a>`).join('')}</nav>
${otro}
<button class="cab__menu" type="button" popovertarget="menu">${T('Menú', 'Menu')}</button>
</header>
<div class="menu" id="menu" popover>
<button class="menu__cerrar" type="button" popovertarget="menu" popovertargetaction="hide">${T('Cerrar', 'Close')}</button>
<nav aria-label="${T('Menú', 'Menu')}">${menu.map(([h, t, a]) => `<a href="${h}"${a}>${t}</a>`).join('')}</nav>
</div>
<main id="contenido">
${cuerpo}
</main>
<footer class="pie">
<a class="pie__logo" href="${casa}" aria-label="${T('egodivergente, inicio', 'egodivergente, home')}"><img src="/assets/web/img/logo-claro.svg" width="1257" height="280" alt="" loading="lazy"></a>
<div class="pie__cols">
<ul>${['tino', 'noteshot', 'apk-explorer', 'brujula', 'nexus'].filter(visible).map((p) => `<li><a href="${ruta(p, L)}">${pro(p).nombre}</a></li>`).join('')}</ul>
<ul>${menu.slice(1, 4).map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="${L === 'es' ? en : es}" lang="${L === 'es' ? 'en' : 'es'}" hreflang="${L === 'es' ? 'en' : 'es'}">${L === 'es' ? 'English' : 'Español'}</a></li></ul>
<ul><li>${ext(ENLACES.linkedin, 'LinkedIn')}</li><li>${ext(ENLACES.github, 'GitHub')}</li><li>${ext(ENLACES.instagram, 'Instagram')}</li><li>${ext(ENLACES.codigo, T('Código de esta web', 'Source of this website'))}</li></ul>
</div>
<p class="pie__fin">© 2026 Vidal Domínguez, Madrid. ${T('Esta web no usa cookies ni te sigue.', 'This website uses no cookies and does not track you.')}</p>
</footer>
</body>
</html>
`;
}

export function existe(r) { return existsSync(new URL(r.replace(/^\//, ''), RAIZ)); }
