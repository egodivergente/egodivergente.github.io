// Portada, en español y en inglés.
import { pagina, img, movil, clip, estado, boton, ext, ruta, visible, pro, entradas, fecha, ENLACES, ESTADOS, DOMINIO } from '../herramientas/piezas.mjs';

export function parteCorto(L) {
  const vistos = new Set();
  return entradas.filter((e) => e.publicar && e.proyecto !== 'web' && visible(e.proyecto) && !vistos.has(e.proyecto) && vistos.add(e.proyecto));
}
export function filaParte(e, L, h = 'h3') {
  const T = (es, en) => (L === 'es' ? es : en), p = pro(e.proyecto), t = e[L];
  return `<li class="fila">
<${h}>${p ? p.nombre : T('Esta web', 'This website')}</${h}>
<time datetime="${e.fecha}">${fecha(e.fecha, L, true)}</time>
<p>${t.hecho}</p>
${t.falta ? `<p class="fila__falta"><span>${T('Falta', 'To do')}</span> ${t.falta}</p>` : ''}
</li>`;
}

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

export function inicio(L) {
  const T = (es, en) => (L === 'es' ? es : en), s = L === 'en' ? '-en' : '';
  const casa = ruta('inicio', L);

  const portada = `<section class="portada">
<canvas class="portada__pintura" aria-hidden="true"></canvas>
<canvas class="portada__dedo" aria-hidden="true"></canvas>
<div class="portada__texto">
<h1>${T('Soy enfermero. <span>Cuando algo me estorba, hago una&nbsp;app.</span>', 'I’m a nurse. <span>When something gets in my way, I build an&nbsp;app.</span>')}</h1>
<p>${T('Me llamo Vidal Domínguez y vivo en Madrid. Diseño y programo herramientas con IA, empezando por las que echo en falta en el trabajo.', 'My name is Vidal Domínguez and I live in Madrid. I design and code tools with AI, starting with the ones I miss at work.')}</p>
<p class="portada__ir">${boton('#proyectos', T('Ver lo que hago', 'See what I make'), 'boton--tinta')}<a class="enlace" href="#contacto">${T('Contacto', 'Contact')}</a></p>
</div>
<figure class="portada__foto">
<ol class="notas">
<li class="nota nota--1"><b>1</b> ${T('Diez años de enfermero, en España y en Noruega', 'Ten years a nurse, in Spain and in Norway')}</li>
<li class="nota nota--2"><b>2</b> ${T('Aquí dentro hay seis apps a la vez', 'Six apps going on in here')}</li>
<li class="nota nota--3"><b>3</b> ${T('Dos premios por un corto hecho con IA', 'Two awards for a short film made with AI')}</li>
</ol>
<div class="portada__cara">
<img src="/assets/web/img/retrato-900.webp" srcset="/assets/web/img/retrato-560.webp 560w, /assets/web/img/retrato-900.webp 900w" sizes="(min-width: 60rem) 56vw, 110vw" width="900" height="845" alt="${T('Retrato de Vidal Domínguez en blanco y negro', 'Black and white portrait of Vidal Domínguez')}" fetchpriority="high">
<span class="marca" style="left:59%;top:41%" aria-hidden="true">1</span><span class="marca" style="left:51%;top:20%" aria-hidden="true">2</span><span class="marca" style="left:28.5%;top:83.5%" aria-hidden="true">3</span>
</div>
</figure>
<i class="borde borde--1" aria-hidden="true"></i>
</section>`;

  const verbos = [
    ['tino', T('cubrir a un compañero', 'cover for a colleague'), 'tino-tres'],
    ['noteshot', T('dejarlo todo anotado', 'write everything down'), 'noteshot-nota' + s],
    ['apk-explorer', T('hacer la ronda', 'do the rounds'), 'apk-galeria' + s],
    ['brujula', T('avisar a tiempo', 'call for help in time'), 'brujula-tour-6'],
    ['nexus', T('seguir un caso hasta el final', 'follow a case to the end'), '/assets/img/m-lanzadera.webp'],
    ['ego', T('pasar el relevo', 'hand over'), null],
  ].filter(([id]) => visible(id));
  const enl = verbos.map(([id, t, f]) => `<a href="#${id}"${f ? ` data-foto="${f.startsWith('/') ? f : `/assets/web/img/${f}.webp`}"` : ''}>${t}</a>`);
  const lista = enl.slice(0, -1).join(', ') + T(' y ', ' and ') + enl.at(-1);
  const hilo = `<section class="hilo" aria-label="${T('Lo que une mis proyectos', 'What ties my projects together')}">
<p>${T('En una planta de hospital se aprende a', 'On a hospital ward you learn to')} ${lista}. ${T('Mis proyectos hacen eso mismo, con software.', 'My projects do the same things, in software.')}</p>
</section>`;

  const tino = visible('tino') ? `<article class="pro pro--tino" id="tino">
<i class="borde borde--2" aria-hidden="true"></i>
<div class="pro__texto">
<p class="verbo">${T('Cubrir a un compañero', 'Cover for a colleague')}</p>
<h2 style="view-transition-name:t-tino">Tino</h2>
<p class="lema">${T('Pides librar un día y te busca quién te lo cubre.', 'Ask for a day off and it finds someone to cover you.')}</p>
<p>${T('Cada persona del equipo marca qué días necesita librar y cuáles puede trabajar. Tino cruza los calendarios y propone el cambio, también entre tres. Nada es firme hasta que lo aceptan todos.', 'Everyone on the team marks the days they need off and the ones they can work. Tino compares the calendars and proposes the swap, even between three people. Nothing is final until everyone says yes.')}</p>
${estado('tino', L)}
<p class="pro__ir">${boton(ruta('tino', L), T('Conocer a Tino', 'Meet Tino'), 'boton--tinta')}</p>
</div>
<div class="pro__escena">
${img('zorro-malote', T('Tino, el zorro de la app, con chaleco de enfermero', 'Tino, the app’s fox, in a nurse’s vest'), { clase: 'zorro' })}
<figure>${clip(L, { video: 'tino-charla.mp4', cartel: 'cartel-tino', w: 640, h: 1386, movil: true, alt: T('Conversación con Tino: pide librar el sábado 2 de enero y propone un cambio con Ivan y otro entre tres', 'A chat with Tino: asking for Saturday 2 January off, it proposes a swap with Ivan and another between three people') })}
<figcaption>${T('Grabación de la app con un equipo inventado.', 'Recorded in the app with a made-up team. The app is in Spanish.')}</figcaption></figure>
</div>
</article>` : '';

  const noteshot = visible('noteshot') ? `<article class="pro pro--noteshot" id="noteshot">
<i class="borde borde--3" aria-hidden="true"></i>
<div class="pro__texto">
<p class="verbo">${T('Dejarlo todo anotado', 'Write everything down')}</p>
<h2 style="view-transition-name:t-noteshot">NoteShot</h2>
<p class="lema">${T('Señala en la pantalla qué hay que cambiar y pásaselo a quien lo arregla.', 'Point at the screen, say what should change and pass it to whoever fixes it.')}</p>
<p>${T('Capturas, pones números, escribes una nota en cada uno y lo exportas todo junto: a una persona o a una IA. Pruébalo aquí mismo: toca la captura.', 'Take a capture, drop numbers on it, write a note for each one and export the lot, for a person or an AI. Try it right here: tap the capture.')}</p>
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
<i class="borde borde--3" aria-hidden="true"></i>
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
<p class="lema">${T('Ofrece ayuda en el momento difícil y, si no basta, te pone delante a una persona.', 'It offers help at the hard moment and, if that is not enough, puts a person in front of you.')}</p>
<p>${T('Es una propuesta para quienes quieren dejar de consumir en contextos de chemsex. Nació de un trabajo en grupo del Máster en Salud Digital; la app es mía. Cada aviso enseña la regla que lo produjo y todo se queda en el teléfono.', 'A proposal for people who want to stop using drugs in chemsex settings. It grew out of a group assignment in my Digital Health master’s; the app is mine. Every alert shows the rule behind it, and everything stays on the phone.')}</p>
${estado('brujula', L)}
<p class="pro__ir">${boton(ruta('brujula', L), T('Ver cómo decide', 'See how it decides'), 'boton--claro')}</p>
</div>
</article>` : '';

  const nexus = visible('nexus') ? `<article class="pro pro--nexus" id="nexus">
<i class="borde borde--2" aria-hidden="true"></i>
<div class="pro__texto">
<p class="verbo">${T('Seguir un caso hasta el final', 'Follow a case to the end')}</p>
<h2 style="view-transition-name:t-nexus">Nexus</h2>
<p class="lema">${T('Del guion al montaje sin cambiar de programa.', 'From script to final cut without switching programs.')}</p>
<p>${T('Un estudio de vídeo con IA para Android y Windows. Guion, imagen, vídeo, audio y montaje comparten el mismo proyecto, y un agente trabaja dentro de él.', 'A video studio with AI for Android and Windows. Script, image, video, audio and editing share one project, and an agent works inside it.')}</p>
${estado('nexus', L)}
<p class="pro__ir">${boton(ruta('nexus', L), T('Verlo por dentro', 'Look inside'), 'boton--tinta')}</p>
</div>
<div class="pro__escena">
<div class="pantalla">${img('/assets/img/nexus-desktop.webp', T('Nexus en Windows, con el catálogo de modelos de imagen y vídeo', 'Nexus on Windows, showing the catalogue of image and video models'))}</div>
${movil('/assets/img/m-lanzadera.webp', T('Nexus en el móvil: un plano listo para generar, con su coste a la vista', 'Nexus on a phone: a shot ready to generate, with its cost in view'))}
</div>
</article>` : '';

  const ego = visible('ego') ? `<article class="ego" id="ego">
<div class="ego__texto">
<p class="verbo">${T('Pasar el relevo', 'Hand over')}</p>
<h2>Ego</h2>
<p class="lema">${T('Varios agentes de IA en varios equipos, pasándose el trabajo como en un cambio de turno.', 'Several AI agents on several machines, handing work over like a change of shift.')}</p>
<p>${T('Lo manejo desde un chat en el móvil. Es para mí, y con él coordino el resto de proyectos. Esta web, por ejemplo: la montó uno de mis agentes desde un teléfono; yo decido qué se publica.', 'I run it from a chat on my phone. It is for my own use, and I coordinate the other projects with it. This website, for instance: one of my agents built it from a phone, and I decide what gets published.')}</p>
${estado('ego', L)}
</div>
<ol class="relevo">
<li><b>${T('Móvil', 'Phone')}</b> ${T('recibe el encargo y lo reparte', 'takes the job and splits it up')}</li>
<li><b>${T('Servidor', 'Server')}</b> ${T('investiga y guarda el contexto', 'does the research and keeps the context')}</li>
<li><b>${T('Ordenador', 'Computer')}</b> ${T('hace el trabajo pesado', 'does the heavy lifting')}</li>
<li><b>${T('Otro móvil', 'Another phone')}</b> ${T('prueba el resultado', 'tests the result')}</li>
</ol>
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

  const filas = parteCorto(L);
  const parte = `<section class="parte" id="parte">
<header><h2>${T('Parte de relevo', 'Handover notes')}</h2><p>${T('Al cambiar de turno se deja escrito qué se ha hecho y qué falta. Aquí también.', 'At the end of a shift you write down what was done and what is still to do. Same here.')}</p></header>
<ul class="filas">${filas.map((e) => filaParte(e, L)).join('')}</ul>
<p><a class="enlace" href="${ruta('parte', L)}">${T('El parte completo', 'The full log')}</a></p>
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
    desc: T('Enfermero en Madrid. Diseño y programo apps con IA: Tino, NoteShot, APK Explorer, Brújula y Nexus. También hago cine de animación.', 'A nurse in Madrid. I design and code apps with AI: Tino, NoteShot, APK Explorer, Brújula and Nexus. I also make animated films.'),
    clase: 'p-inicio',
    ld: [{ '@graph': [persona, { '@type': 'WebSite', '@id': `${DOMINIO}/#web`, url: `${DOMINIO}/`, name: 'egodivergente', inLanguage: ['es', 'en'], publisher: { '@id': `${DOMINIO}/#vidal` } }] }],
    prisa: `<link rel="preload" as="image" href="/assets/web/img/retrato-900.webp" imagesrcset="/assets/web/img/retrato-560.webp 560w, /assets/web/img/retrato-900.webp 900w" imagesizes="(min-width: 60rem) 56vw, 110vw">\n`,
    cuerpo: `${portada}\n${hilo}\n<div class="proyectos" id="proyectos">\n${tino}\n${noteshot}\n${apk}\n${brujula}\n${nexus}\n${ego}\n</div>\n${cine}\n${parte}\n${sobre}\n${contacto(L)}`,
  });
}

/** Demostración de NoteShot: se marca una captura real y sale el mismo texto que comparte la app. */
export function probador(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  return `<div class="probador" data-probador data-nueva="${T('Escribe qué cambiarías aquí', 'Write what you would change here')}" data-quitar="${T('Quitar la marca', 'Remove mark')}" data-titulo="${T('Calendario de enero', 'January calendar')}" data-copiado="${T('Copiado', 'Copied')}">
<div class="probador__lienzo movil" data-lienzo>${img('tino-calendario', T('Calendario de enero en Tino, con las noches en azul y el sábado 16 marcado en rojo', 'January calendar in Tino, with night shifts in blue and Saturday 16 outlined in red'))}
<button class="marca" type="button" style="left:75%;top:51%" aria-label="${T('Marca 1. Muévela con las flechas', 'Mark 1. Move it with the arrow keys')}">1</button></div>
<div class="probador__notas">
<ol data-notas><li><b>1</b><input type="text" maxlength="90" value="${T('Que se vea mejor este día', 'Make this day easier to spot')}" aria-label="${T('Nota de la marca 1', 'Note for mark 1')}"></li></ol>
<button class="enlace" type="button" data-anade>${T('Añadir una marca', 'Add a mark')}</button>
<div class="probador__sale"><p>${T('Así le llega a quien lo arregla:', 'This is what the other side gets:')}</p>
<pre data-sale>1. ${T('Calendario de enero', 'January calendar')}
   ① ${T('Que se vea mejor este día', 'Make this day easier to spot')}</pre>
<button class="enlace" type="button" data-copia>${T('Copiar el texto', 'Copy the text')}</button></div>
</div>
</div>`;
}

export function contacto(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  return `<section class="contacto" id="contacto">
<canvas class="contacto__pintura" aria-hidden="true"></canvas>
<div class="contacto__dentro">
<h2>${T('¿Qué te estorba?', 'What’s in your way?')}</h2>
<div class="contacto__caja" data-recado data-copiado="${T('Copiado. Pégalo en el mensaje de LinkedIn.', 'Copied. Paste it into your LinkedIn message.')}">
<label for="recado">${T('Cuéntamelo en una frase', 'Tell me in one sentence')}</label>
<textarea id="recado" rows="2" placeholder="${T('En mi servicio perdemos media hora al día con…', 'On my ward we lose half an hour a day to…')}"></textarea>
<p class="contacto__ir"><a class="boton boton--tinta" href="${ENLACES.linkedin}" target="_blank" rel="noopener" data-envia>${T('Copiar y abrir LinkedIn', 'Copy and open LinkedIn')}<svg class="fl" viewBox="0 0 28 18" aria-hidden="true"><path d="M1 10C8 8 17 8.500 25 8.200M17 2C19.500 5 22.500 7 26 8.200C22.500 10 19.500 13 18 16.500"/></svg></a></p>
<p class="contacto__nota" role="status" data-aviso>${T('El texto no sale de tu navegador: lo pegas tú en el mensaje.', 'The text never leaves your browser: you paste it into the message yourself.')}</p>
</div>
<ul class="contacto__para">
<li><b>${T('Salud digital', 'Digital health')}</b> ${T('Llevar un problema de planta a una herramienta que se use. O revisar la tuya con ojos de enfermero.', 'Turning a problem on the ward into a tool people use. Or reviewing yours with a nurse’s eye.')}</li>
<li><b>${T('Producto y software', 'Product and software')}</b> ${T('Apps Android, webs, automatizaciones y agentes de IA, del boceto a algo que se instala.', 'Android apps, websites, automation and AI agents, from sketch to something you can install.')}</li>
<li><b>${T('Vídeo', 'Film')}</b> ${T('Cortos, videoclips y piezas animadas con IA, con guion y montaje.', 'Shorts, music videos and animated pieces with AI, script and editing included.')}</li>
</ul>
<p class="contacto__donde">${T('Trabajo en Madrid o en remoto, en español e inglés. También estoy en', 'I work in Madrid or remotely, in Spanish and English. You can also find me on')} ${ext(ENLACES.github, 'GitHub')} ${T('y en', 'and')} ${ext(ENLACES.instagram, 'Instagram')}.</p>
</div>
</section>`;
}
