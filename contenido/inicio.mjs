// Portada, en español y en inglés.
import { pagina, img, movil, clip, estado, boton, ext, ruta, visible, CORREO, ENLACES, DOMINIO } from '../herramientas/piezas.mjs';

export const persona = {
  '@type': 'Person', '@id': `${DOMINIO}/#vidal`, name: 'Vidal Domínguez', url: `${DOMINIO}/`,
  image: `${DOMINIO}/assets/web/img/retrato-900.webp`,
  jobTitle: ['Enfermero', 'Desarrollador de software'],
  alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Universidad de Alcalá' }],
  knowsLanguage: ['es', 'en', 'no'],
  sameAs: [ENLACES.linkedin, ENLACES.github, ENLACES.instagram],
};

export const RUMBO = `<svg class="rumbo" viewBox="-200 -200 400 400" aria-hidden="true">
<circle r="188" fill="none" stroke="#1c3a46" stroke-width="2"/><circle r="150" fill="none" stroke="#1c3a46" stroke-width="1"/>
<path d="M-133 133A188 188 0 0 1 -182 -47" fill="none" stroke="#38b59c" stroke-width="7" stroke-linecap="round"/>
<path d="M133 133A188 188 0 0 0 182 -47" fill="none" stroke="#f0836b" stroke-width="7" stroke-linecap="round"/>
<g fill="#7fa3a8">${Array.from({ length: 48 }, (_, i) => `<rect x="-1" y="-176" width="2" height="${i % 4 ? 8 : 16}" transform="rotate(${i * 7.5})"/>`).join('')}</g>
<text y="-122" text-anchor="middle">N</text><text y="138" text-anchor="middle">S</text><text x="130" y="8" text-anchor="middle">E</text><text x="-130" y="8" text-anchor="middle">O</text>
<g class="rumbo__aguja"><path d="M0 -128L17 0L0 12L-17 0Z" fill="#e59a3c"/><path d="M0 128L17 0L0 -12L-17 0Z" fill="#efe8da"/><circle r="9" fill="#0b1f27"/></g></svg>`;

/* El logo de Ego y el esquema de cómo se reparte el trabajo. Es genérico a propósito: no describe equipos concretos. */
const TRAZO_EGO = 'M13,35C23,35 38,31 47,24C54,18 50,10 41,10C26,10 13,23 13,36C13,48 21,54 33,54C41,54 49,50 54,44';
const LOGO_EGO = `<svg class="ego__logo" viewBox="0 0 108 108" aria-hidden="true"><defs><linearGradient id="ego-f" x2="0" y2="1"><stop stop-color="#33456b"/><stop offset="1" stop-color="#1d2740"/></linearGradient></defs><rect width="108" height="108" rx="26" fill="url(#ego-f)"/><path transform="translate(22 22)" d="${TRAZO_EGO}" fill="none" stroke="#e2b85c" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function esquema(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  const equipos = [[92, T('Móvil', 'Phone')], [280, T('Servidor', 'Server')], [468, T('Ordenador', 'Computer')]];
  return `<figure class="esquema">
<svg viewBox="0 0 560 640" role="img" aria-label="${T('Esquema de Ego: el móvil habla con un servidor central, y el servidor con los agentes de IA de cada equipo', 'Ego diagram: the phone talks to a central server, and the server talks to the AI agents on each machine')}">
<g class="esquema__hilos" fill="none" stroke-width="9" stroke-linecap="round">
<path pathLength="1" d="M277 112C283 140 275 164 281 196" stroke="#ff6a00"/>
<path pathLength="1" d="M206 372C160 408 108 418 94 476" stroke="#0f9ea8"/>
<path pathLength="1" d="M281 404C275 428 285 448 280 476" stroke="#ff6a00"/>
<path pathLength="1" d="M354 372C402 406 452 420 466 476" stroke="#0f9ea8"/>
</g>
<g class="esquema__caja"><rect x="130" y="8" width="300" height="100" rx="26"/><text x="280" y="52">${T('Mi móvil', 'My phone')}</text><text class="flojo" x="280" y="84">${T('encargos y avisos', 'jobs and alerts')}</text></g>
<g class="esquema__centro"><rect x="92" y="200" width="376" height="200" rx="46"/><path transform="translate(244 218) scale(1.12)" d="${TRAZO_EGO}" fill="none" stroke="#e2b85c" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"/><text x="280" y="332">${T('Servidor central', 'Central server')}</text><text class="flojo" x="280" y="366">${T('cola, contexto y permisos', 'queue, context, permissions')}</text></g>
${equipos.map(([x, t]) => `<g class="esquema__caja"><rect x="${x - 84}" y="480" width="168" height="100" rx="26"/><text x="${x}" y="524">${t}</text><text class="flojo" x="${x}" y="556">${T('agentes', 'agents')}</text></g>`).join('')}
</svg></figure>`;
}

export const NOTA_MASTER = (L) => (L === 'es'
  ? 'Trabajo en grupo del Máster en Salud Digital de la UOC, calificado con <strong>sobresaliente</strong>. La evaluación incluyó la app, que desarrollé yo.'
  : 'Group project for UOC’s Digital Health master’s, graded <strong>sobresaliente</strong> (outstanding). The assessment included the app, which I built.');

export function inicio(L) {
  const T = (es, en) => (L === 'es' ? es : en), s = L === 'en' ? '-en' : '';

  const portada = `<section class="portada">
<canvas class="portada__pintura" aria-hidden="true"></canvas>
<canvas class="portada__dedo" aria-hidden="true"></canvas>
<div class="portada__texto">
<h1>${T('Soy enfermero. <span>La app que me falta, la&nbsp;hago.</span>', 'I’m a nurse. <span>When an app is missing, I&nbsp;build&nbsp;it.</span>')}</h1>
<p>${T('Me llamo Vidal Domínguez y vivo en Madrid. Curso el Máster en Salud Digital de la UOC. Diseño y programo herramientas con IA, empezando por las que echo en falta en el trabajo.', 'My name is Vidal Domínguez and I live in Madrid. I’m taking the Digital Health master’s at UOC. I design and code tools with AI, starting with the ones I miss at work.')}</p>
<p class="portada__ir">${boton('#proyectos', T('Ver lo que hago', 'See what I make'), 'boton--tinta')}<a class="enlace" href="#contacto">${T('Contacto', 'Contact')}</a></p>
</div>
<figure class="portada__foto">
<ol class="notas">
<li class="nota nota--1">${T('Diez años de enfermero, en España y en Noruega', 'Ten years a nurse, in Spain and in Norway')}</li>
<li class="nota nota--2">${T('Seis apps en la cabeza a la vez', 'Six apps on my mind at once')}</li>
<li class="nota nota--3">${T('Dos premios por un corto hecho con IA', 'Two awards for a short film made with AI')}</li>
</ol>
<div class="portada__cara">
<img src="/assets/web/img/retrato-900.webp" srcset="/assets/web/img/retrato-560.webp 560w, /assets/web/img/retrato-900.webp 900w" sizes="(min-width: 60rem) 56vw, 110vw" width="900" height="845" alt="${T('Retrato de Vidal Domínguez en blanco y negro', 'Black and white portrait of Vidal Domínguez')}" fetchpriority="high">
</div>
</figure>
<i class="borde borde--1" aria-hidden="true"></i>
</section>`;

  const verbos = [
    ['tino', T('cubrir a un compañero', 'cover for a colleague'), 'tino-tres'],
    ['nexus', T('seguir un caso hasta el final', 'follow a case to the end'), 'nexus-cut-agente'],
    ['brujula', T('avisar a tiempo', 'call for help in time'), 'brujula-tour-6'],
    ['noteshot', T('dejarlo todo anotado', 'write everything down'), 'noteshot-nota' + s],
    ['apk-explorer', T('hacer la ronda', 'do the rounds'), 'apk-galeria' + s],
    ['ego', T('pasar el relevo', 'hand over'), null],
  ].filter(([id]) => visible(id));
  const enl = verbos.map(([id, t, f]) => `<a href="#${id}"${f ? ` data-foto="/assets/web/img/${f}.webp"` : ''}>${t}</a>`);
  const lista = enl.slice(0, -1).join(', ') + T(' y ', ' and ') + enl.at(-1);
  const hilo = `<section class="hilo" aria-label="${T('Lo que une mis proyectos', 'What ties my projects together')}">
<p>${T('En una planta de hospital se aprende a', 'On a hospital ward you learn to')} ${lista}. ${T('Mis proyectos hacen eso mismo, con software.', 'My projects do the same things, in software.')}</p>
</section>`;

  const tino = visible('tino') ? `<article class="pro pro--tino" id="tino">
<i class="borde borde--2" aria-hidden="true"></i>
<div class="pro__texto">
<p class="verbo">${T('Cubrir a un compañero', 'Cover for a colleague')}</p>
<h2 style="view-transition-name:t-tino">Tino</h2>
<p class="lema">${T('El asistente con IA que te organiza los turnos. Y de paso, la vida.', 'The AI assistant that sorts out your shifts. And, while it’s at it, your life.')}</p>
<p>${T('Le dices qué día necesitas librar y te busca quién te lo cubre, también con cambios entre tres. Le escribes como a un compañero; las cuentas salen de los calendarios del equipo y de reglas fijas. Nada es firme hasta que lo aceptan todos.', 'Tell him which day you need off and he finds who can cover it, even with three-way swaps. You write to him as you would to a colleague; the maths comes from the team’s calendars and fixed rules. Nothing is final until everyone says yes.')}</p>
${estado('tino', L)}
<p class="pro__ir">${boton(ruta('tino', L), T('Conocer a Tino', 'Meet Tino'), 'boton--tinta')}</p>
</div>
<div class="pro__escena">
${img('zorro-malote', T('Tino, el zorro de la app, con chaleco de enfermero', 'Tino, the app’s fox, in a nurse’s vest'), { clase: 'zorro' })}
<figure>${clip(L, { video: 'tino-charla.mp4', cartel: 'cartel-tino', w: 640, h: 1386, movil: true, alt: T('Conversación con Tino: pide librar el sábado 2 de enero y propone un cambio con Ivan y otro entre tres', 'A chat with Tino: asking for Saturday 2 January off, he proposes a swap with Ivan and another between three people') })}
<figcaption>${T('Grabación de la app con un equipo inventado.', 'Recorded in the app with a made-up team. The app is in Spanish.')}</figcaption></figure>
</div>
</article>` : '';

  const noteshot = visible('noteshot') ? `<article class="pro pro--noteshot" id="noteshot">
<i class="borde borde--3" aria-hidden="true"></i>
<div class="pro__texto">
<p class="verbo">${T('Dejarlo todo anotado', 'Write everything down')}</p>
<h2 style="view-transition-name:t-noteshot">NoteShot</h2>
<p class="lema">${T('Revisión visual de apps: cada cambio, señalado en su sitio.', 'Visual review for apps: every change, marked right where it goes.')}</p>
<p>${T('Capturas la pantalla, pones un número donde algo falla y escribes qué hay que cambiar. Sale una guía en PDF o un ZIP ordenado, listo para quien lo arregla. Pruébalo aquí mismo: toca la captura.', 'Capture the screen, drop a number where something is off and write what should change. Out comes a PDF guide or a tidy ZIP, ready for whoever fixes it. Try it right here: tap the capture.')}</p>
${estado('noteshot', L)}
<p class="pro__ir">${boton('https://github.com/egodivergente/noteshot-app/releases/latest', T('Descargar para Android', 'Download for Android'), 'boton--tinta')}<a class="enlace" href="${ruta('noteshot', L)}">${T('Cómo funciona', 'How it works')}</a></p>
</div>
${probador(L)}
</article>` : '';

  const ronda = ['explorar', 'resultados', 'galeria', 'comparar', 'exportar'];
  const altRonda = {
    explorar: T('Elegir qué app se recorre', 'Choosing which app to run through'), resultados: T('Resumen del recorrido', 'Summary of the run'),
    galeria: T('Todas las pantallas en orden', 'Every screen in order'), comparar: T('El antes y el después de cada pantalla', 'Before and after for each screen'),
    exportar: T('Revisión antes de compartir', 'Review before sharing'),
  };
  const apk = visible('apk-explorer') ? `<article class="pro pro--apk" id="apk-explorer">
<i class="borde borde--2" aria-hidden="true"></i>
<div class="pro__texto">
<p class="verbo">${T('Hacer la ronda', 'Do the rounds')}</p>
<h2 style="view-transition-name:t-apk-explorer">APK Explorer</h2>
<p class="lema">${T('Recorre una app sola y vuelve con todas sus pantallas.', 'It walks through an app on its own and comes back with every screen.')}</p>
<p>${T('Las ordena, las compara con la versión anterior y prepara el paquete para revisarlo. También la manejan agentes de IA, que miran cada captura con sus botones y sus medidas.', 'It sorts them, compares them with the previous version and packs them for review. AI agents can drive it too, looking at each capture with its buttons and sizes.')}</p>
${estado('apk-explorer', L)}
<p class="pro__ir">${boton('https://github.com/egodivergente/apk-explorer/releases/latest', T('Descargar para Android', 'Download for Android'), 'boton--tinta')}<a class="enlace" href="${ruta('apk-explorer', L)}">${T('Cómo funciona', 'How it works')}</a></p>
</div>
<ol class="ronda" tabindex="0" aria-label="${T('Pantallas de APK Explorer', 'APK Explorer screens')}">${ronda.map((n) => `<li>${movil(`apk-${n}${s}`, '')}<p>${altRonda[n]}</p></li>`).join('')}</ol>
</article>` : '';

  const brujula = visible('brujula') ? `<article class="pro pro--brujula" id="brujula">
<i class="borde borde--1" aria-hidden="true"></i>
<div class="pro__escena">${RUMBO}${movil('brujula-tour-6', T('Pantalla de Brújula que propone hablar con la enfermera y deja a mano el 112 y el 024', 'Brújula screen suggesting a talk with the nurse, with emergency numbers within reach'))}</div>
<div class="pro__texto">
<p class="verbo">${T('Avisar a tiempo', 'Call for help in time')}</p>
<h2 style="view-transition-name:t-brujula">Brújula</h2>
<p class="lema">${T('Propuesta de intervención JITAI en salud digital.', 'A proposal for a JITAI, a <span class="junto">just-in-time</span> intervention in digital health.')}</p>
<p>${T('Una JITAI es una ayuda que se adapta a la persona y llega en el momento justo. Esta acompaña a quien quiere dejar de consumir en contextos de chemsex: cada aviso enseña la regla que lo produjo y, si no basta, propone hablar con alguien. Con su permiso, la enfermera sigue la evolución desde un panel de consulta.', 'A JITAI is support that adapts to the person and arrives at the right moment. This one is for people who want to stop using drugs in chemsex settings: every alert shows the rule behind it and, if that is not enough, it suggests talking to someone. With their permission, the nurse follows how things are going on a clinic dashboard.')}</p>
<p>${NOTA_MASTER(L)}</p>
${estado('brujula', L)}
<p class="pro__ir">${boton(ruta('brujula', L), T('Ver cómo decide', 'See how it decides'), 'boton--tinta')}<a class="enlace" href="/brujula/panel/">${T('Probar el panel', 'Try the dashboard (in Spanish)')}</a></p>
</div>
</article>` : '';

  const montaje = [
    ['agente-inicio', T('Le cuentas la idea al agente', 'Tell the agent your idea')],
    ['storyboard', T('Ordenas los planos de cada escena', 'Line up the shots in each scene')],
    ['lanzadera', T('Describes el plano y ves lo que cuesta antes de generarlo', 'Describe the shot and see its cost before generating')],
    ['biblioteca', T('Encuentras todo lo que has generado', 'Find everything you have generated')],
    ['cut-timeline', T('Montas en varias pistas', 'Edit across several tracks')],
    ['cut-agente', T('Pides cambios dentro del editor, y se pueden deshacer', 'Ask for changes inside the editor, and undo them')],
    ['exportar', T('Exportas en 1080p desde el teléfono', 'Export in 1080p from the phone')],
  ];
  const nexus = visible('nexus') ? `<article class="pro pro--nexus" id="nexus">
<i class="borde borde--2" aria-hidden="true"></i>
<div class="pro__texto">
<p class="verbo">${T('Seguir un caso hasta el final', 'Follow a case to the end')}</p>
<h2 style="view-transition-name:t-nexus">Nexus</h2>
<p class="lema">${T('De la idea al montaje, en un mismo estudio.', 'From the idea to the final cut, in one studio.')}</p>
<p>${T('Un estudio de vídeo con IA para Android y Windows. Escribes el guion, generas imagen, vídeo y audio con modelos de varias empresas y lo montas todo en el mismo proyecto. Un agente trabaja contigo de principio a fin.', 'A video studio with AI for Android and Windows. You write the script, generate images, video and audio with models from several companies, and edit it all in the same project. An agent works with you from start to finish.')}</p>
${estado('nexus', L)}
<p class="pro__ir">${boton(ruta('nexus', L), T('Verlo por dentro', 'Look inside'), 'boton--claro')}<a class="enlace" href="/nexus-showcase/">${T('Todas las pantallas', 'Every screen (in Spanish)')}</a></p>
</div>
<div class="pro__escena">
<div class="pantalla">${img('/assets/img/nexus-desktop.webp', T('Nexus en Windows, con el catálogo de modelos de imagen y vídeo', 'Nexus on Windows, showing the catalogue of image and video models'))}</div>
${movil('nexus-cut-clip', T('Editor de Nexus en el móvil, con un clip seleccionado en la línea de tiempo', 'The Nexus editor on a phone, with a clip selected on the timeline'))}
</div>
<ol class="ronda" tabindex="0" aria-label="${T('Un vídeo en Nexus, de principio a fin', 'A video in Nexus, start to finish')}">${montaje.map(([n, t]) => `<li>${movil(`nexus-${n}`, '')}<p>${t}</p></li>`).join('')}</ol>
</article>` : '';

  const ego = visible('ego') ? `<article class="ego" id="ego">
<i class="borde borde--3" aria-hidden="true"></i>
<div class="ego__texto">
<p class="verbo">${T('Pasar el relevo', 'Hand over')}</p>
<h2>${LOGO_EGO}Ego</h2>
<p class="lema">${T('Arquitectura de sistemas e interconectividad.', 'Systems architecture and interconnectivity.')}</p>
<p>${T('Mi propio sistema para que varios equipos y sus agentes de IA trabajen como uno solo. Encargo algo desde el móvil; el servidor lo reparte, guarda el contexto y me avisa cuando la decisión es mía.', 'My own system for making several machines and their AI agents work as one. I assign something from my phone; the server shares it out, keeps the context and tells me when the decision is mine.')}</p>
<p>${T('App nativa con Kotlin y Jetpack Compose, servidor en Python con SQLite y un nodo ligero en cada equipo.', 'Native app in Kotlin and Jetpack Compose, server in Python with SQLite, and a light node on each machine.')}</p>
${estado('ego', L)}
</div>
${esquema(L)}
</article>` : '';

  const cine = `<section class="cine" id="cine">
${clip(L, { video: 'madrid.mp4', videoMovil: 'madrid-movil.mp4', cartel: 'cartel-madrid', w: 1280, h: 712, clase: 'cine__video', alt: T('Fragmentos de Madrid, 1936', 'Clips from Madrid, 1936') })}
<div class="cine__texto">
<h2>Madrid, 1936</h2>
<p class="lema">${T('Una familia separada por la guerra y un oso de peluche que cruza el mar.', 'A family split by the war, and a teddy bear that crosses the sea.')}</p>
<p>${T('Corto de animación que hice con IA. Mejor película de animación y segundo premio del I Festival Sin Cámara, 2026.', 'An animated short I made with AI. Best animated film and second prize at the first Sin Cámara festival, 2026.')}</p>
<p class="pro__ir">${boton(ENLACES.madrid, T('Ver el corto', 'Watch the film'), 'boton--claro')}<a class="enlace" href="${ruta('cine', L)}">${T('Más vídeo', 'More film work')}</a></p>
</div>
</section>`;

  const sobre = `<section class="yo">
<h2>${T('Primero, la planta', 'The ward came first')}</h2>
<div class="yo__texto">
<p>${T('Estudié Enfermería en Alcalá. Luego fueron tres años en Noruega y después Madrid: geriatría, cirugía, consultas, salud laboral, pediatría. Sigo siendo enfermero.', 'I studied Nursing in Alcalá, near Madrid. Then came three years in Norway, and Madrid again: elderly care, surgery, outpatients, occupational health, paediatrics. I am still a nurse.')}</p>
<p>${T('Ahora curso el Máster Universitario en Salud Digital de la UOC y construyo lo que ves en esta página. Lo que una app complica lo noto enseguida, porque me ha tocado usarla con prisa y con alguien esperando.', 'I am now taking the Digital Health master’s at UOC and building what you see on this page. I notice quickly when an app makes things harder, because I have had to use one in a hurry with someone waiting.')}</p>
<p><a class="enlace" href="${ruta('sobre', L)}">${T('Mi recorrido completo', 'My full background')}</a></p>
</div>
</section>`;

  return pagina(L, 'inicio', {
    titulo: T('Vidal Domínguez, enfermero que hace software | egodivergente', 'Vidal Domínguez, a nurse who builds software | egodivergente'),
    desc: T('Enfermero en Madrid. Diseño y programo apps con IA: Tino, Nexus, Brújula, NoteShot y APK Explorer. También hago cine de animación.', 'A nurse in Madrid. I design and code apps with AI: Tino, Nexus, Brújula, NoteShot and APK Explorer. I also make animated films.'),
    clase: 'p-inicio',
    ld: [{ '@graph': [persona, { '@type': 'WebSite', '@id': `${DOMINIO}/#web`, url: `${DOMINIO}/`, name: 'egodivergente', inLanguage: ['es', 'en'], publisher: { '@id': `${DOMINIO}/#vidal` } }] }],
    prisa: `<link rel="preload" as="image" href="/assets/web/img/retrato-900.webp" imagesrcset="/assets/web/img/retrato-560.webp 560w, /assets/web/img/retrato-900.webp 900w" imagesizes="(min-width: 60rem) 56vw, 110vw">\n`,
    cuerpo: `${portada}\n${hilo}\n<div class="proyectos" id="proyectos">\n${tino}\n${nexus}\n${brujula}\n${noteshot}\n${apk}\n${ego}\n</div>\n${cine}\n${sobre}\n${contacto(L)}`,
  });
}

/** Demostración de NoteShot: se marca una captura y sale el mismo texto que comparte la app. La app de plantas es inventada. */
export function probador(L) {
  const T = (es, en) => (L === 'es' ? es : en), s = L === 'en' ? '-en' : '';
  const titulo = T('Mis plantas', 'My plants');
  const notas = [
    [88, 18.7, T('Pone 3 y son 2', 'It says 3, it’s 2')],
    [86, 39.5, T('Alinear este botón', 'Line this button up')],
    [66, 60, T('Falta la fecha', 'The date is missing')],
  ];
  const quitar = T('Quitar la marca', 'Remove mark');
  return `<div class="probador" data-probador data-nueva="${T('Escribe qué cambiarías aquí', 'Write what you would change here')}" data-quitar="${quitar}" data-titulo="${titulo}" data-copiado="${T('Copiado', 'Copied')}">
<div class="probador__lienzo movil" data-lienzo>${img('noteshot-plantas' + s, T('App inventada para regar plantas, con tres fallos: un número que no cuadra, un botón descolocado y una fecha que falta', 'A made-up plant watering app with three faults: a number that doesn’t add up, a misplaced button and a missing date'))}
${notas.map(([x, y], i) => `<button class="marca" type="button" style="left:${x}%;top:${y}%" aria-label="${T(`Marca ${i + 1}. Muévela con las flechas`, `Mark ${i + 1}. Move it with the arrow keys`)}">${i + 1}</button>`).join('')}</div>
<div class="probador__notas">
<ol data-notas>${notas.map(([, , n], i) => `<li><b>${i + 1}</b><input type="text" maxlength="90" value="${n}" aria-label="${T(`Nota de la marca ${i + 1}`, `Note for mark ${i + 1}`)}"><button class="quita" type="button" aria-label="${quitar}">×</button></li>`).join('')}</ol>
<button class="enlace" type="button" data-anade>${T('Añadir una marca', 'Add a mark')}</button>
<div class="probador__sale"><p>${T('Así le llega a quien lo arregla:', 'This is what the other side gets:')}</p>
<pre data-sale>1. ${titulo}
${notas.map(([, , n], i) => `   ${'①②③'[i]} ${n}`).join('\n')}</pre>
<button class="enlace" type="button" data-copia>${T('Copiar el texto', 'Copy the text')}</button></div>
</div>
</div>`;
}

export function contacto(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  return `<section class="contacto" id="contacto">
<canvas class="contacto__pintura" aria-hidden="true"></canvas>
<div class="contacto__dentro">
<h2>${T('¿Qué te falta?', 'What are you missing?')}</h2>
<div class="contacto__caja" data-recado data-copiado="${T('Copiado. Pégalo en el mensaje de LinkedIn.', 'Copied. Paste it into your LinkedIn message.')}">
<label for="recado">${T('Cuéntamelo en una frase', 'Tell me in one sentence')}</label>
<textarea id="recado" rows="2" placeholder="${T('En mi servicio perdemos media hora al día con…', 'On my ward we lose half an hour a day to…')}"></textarea>
<p class="contacto__ir"><a class="boton boton--tinta" href="mailto:${CORREO}" data-correo>${T('Enviar por correo', 'Send it by email')}<svg class="fl" viewBox="0 0 28 18" aria-hidden="true"><path d="M1 10C8 8 17 8.500 25 8.200M17 2C19.500 5 22.500 7 26 8.200C22.500 10 19.500 13 18 16.500"/></svg></a><a class="enlace" href="${ENLACES.linkedin}" target="_blank" rel="noopener" data-envia>${T('Copiar y abrir LinkedIn', 'Copy and open LinkedIn')}</a></p>
<p class="contacto__nota" role="status" data-aviso>${T('El texto no sale de tu navegador hasta que envías tú el mensaje.', 'The text stays in your browser until you send the message yourself.')}</p>
</div>
<p class="contacto__correo"><a href="mailto:${CORREO}">${CORREO}</a></p>
<ul class="contacto__para">
<li><b>${T('Salud digital', 'Digital health')}</b> ${T('Llevar un problema de planta a una herramienta que se use. O revisar la tuya con ojos de enfermero.', 'Turning a problem on the ward into a tool people use. Or reviewing yours with a nurse’s eye.')}</li>
<li><b>${T('Producto y software', 'Product and software')}</b> ${T('Apps Android, webs, automatizaciones y agentes de IA, del boceto a algo que se instala.', 'Android apps, websites, automation and AI agents, from sketch to something you can install.')}</li>
<li><b>${T('Vídeo', 'Film')}</b> ${T('Cortos, videoclips y piezas animadas con IA, con guion y montaje.', 'Shorts, music videos and animated pieces with AI, script and editing included.')}</li>
</ul>
<p class="contacto__donde">${T('Trabajo en Madrid o en remoto, en español e inglés. También estoy en', 'I work in Madrid or remotely, in Spanish and English. You can also find me on')} ${ext(ENLACES.github, 'GitHub')} ${T('y en', 'and')} ${ext(ENLACES.instagram, 'Instagram')}.</p>
</div>
</section>`;
}
