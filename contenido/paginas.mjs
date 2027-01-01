// Páginas interiores, en español y en inglés.
import { pagina, img, movil, clip, videoLargo, estado, boton, ext, ruta, visible, pro, entradas, ENLACES, DOMINIO } from '../herramientas/piezas.mjs';
import { probador, contacto, filaParte, persona, RUMBO } from './inicio.mjs';

const DESCARGA = (r) => `https://github.com/egodivergente/${r}/releases/latest`;
const ESPACIO = { noche: '--fondo:#0b1f27;--letra:#f1ece2', turquesa: '--fondo:#0f9ea8', menta: '--fondo:#def3ea', naranja: '--fondo:#ff6a00', blanco: '--fondo:#fffefc', arena: '--fondo:#f3eee9', carbon: '--fondo:#0c1220;--letra:#f4f6fb', negro: '--fondo:#100c0a;--letra:#fffefc', cielo: '--fondo:#070b26;--letra:#fffefc' };
const borde = (n) => `<i class="borde borde--${n}" aria-hidden="true"></i>`;

/** El siguiente proyecto, al pie de cada página. */
const SIGUE = {
  tino: ['noteshot', 'arena', ['Dejarlo todo anotado', 'Write everything down']],
  noteshot: ['apk-explorer', 'turquesa', ['Hacer la ronda', 'Do the rounds']],
  'apk-explorer': ['brujula', 'noche', ['Avisar a tiempo', 'Call for help in time']],
  brujula: ['nexus', 'carbon', ['Seguir un caso hasta el final', 'Follow a case to the end']],
  nexus: ['cine', 'naranja', ['Lo que sale de todo esto', 'What comes out of it all']],
  cine: ['tino', 'menta', ['Y además, cubrir a un compañero', 'And also, cover for a colleague']],
};
function sigue(id, L) {
  let [otro, color, verbo] = SIGUE[id];
  while (otro !== 'cine' && !visible(otro)) [otro, color, verbo] = SIGUE[otro];
  const nombre = otro === 'cine' ? 'Madrid, 1936' : pro(otro).nombre;
  return `<a class="sigue" href="${ruta(otro, L)}" style="${ESPACIO[color]}">${borde(2)}<small>${verbo[L === 'en' ? 1 : 0]}</small><strong${otro === 'cine' ? '' : ` style="view-transition-name:t-${otro}"`}>${nombre}</strong></a>`;
}
const app = (id, L, extra) => ({ '@type': 'SoftwareApplication', name: pro(id).nombre, url: DOMINIO + ruta(id, L), softwareVersion: pro(id).version, author: { '@id': `${DOMINIO}/#vidal` }, ...extra });
const ficha = (filas) => `<dl class="ficha">${filas.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>`;

/* ---------- Tino ---------- */
// Semana de muestra. M mañana, T tarde, N noche; el punto es un día libre y la x, uno libre que no puede trabajar.
export const SEMANA = [
  ['yo', 'M . T . N N .'],
  ['Ivan', '. M N . . T N'],
  ['Marta', 'x N . . T T M'],
  ['Nerea', 'T M . M M x .'],
  ['Hugo', 'N N N . . N .'],
];
function cuadrante(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  const dias = T(['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'], ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']);
  const cortos = T(['L', 'M', 'X', 'J', 'V', 'S', 'D'], ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']);
  const turno = { M: T('mañana', 'morning'), T: T('tarde', 'evening'), N: T('noche', 'night'), '.': T('libra', 'off'), x: T('libra y no puede', 'off and not available') };
  const letra = L === 'es' ? { M: 'M', T: 'T', N: 'N' } : { M: 'D', T: 'E', N: 'N' };
  if (L === 'en') turno.M = 'day';
  const datos = JSON.stringify({ dias, turno, letra }).replace(/"/g, '&quot;');
  return `<div class="turnos" data-turnos="${datos}">
<table>
<caption class="oculto">${T('Turnos de una semana de un equipo inventado', 'One week of shifts for a made-up team')}</caption>
<thead><tr><td></td>${cortos.map((c, i) => `<th scope="col"><abbr title="${dias[i]}">${c}</abbr></th>`).join('')}</tr></thead>
<tbody>${SEMANA.map(([n, s]) => `<tr data-quien="${n}"><th scope="row">${n === 'yo' ? T('Tú', 'You') : n}</th>${s.split(' ').map((t, i) => `<td data-t="${t}" class="t-${t === '.' ? 'libre' : t}">${n === 'yo' && t !== '.' ? `<button type="button" data-dia="${i}" aria-pressed="false" aria-label="${T(`Librar el ${dias[i]}, ${turno[t]}`, `Take ${dias[i]} ${turno[t]} off`)}">${letra[t]}</button>` : `<span><i class="oculto">${turno[t]}</i><b aria-hidden="true">${letra[t] ?? (t === 'x' ? '×' : '')}</b></span>`}</td>`).join('')}</tr>`).join('')}</tbody>
</table>
<p class="turnos__clave">${T('M mañana, T tarde, N noche, × no puede', 'D day, E evening, N night, × not available')}</p>
<div class="turnos__sale" role="status" data-sale><p class="turnos__pide">${T('Toca uno de tus turnos para pedir librarlo.', 'Tap one of your shifts to ask for it off.')}</p></div>
<p class="turnos__mas"><button class="enlace" type="button" data-otra hidden>${T('Otra opción', 'Another option')}</button></p>
</div>`;
}
function tino(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  const cuerpo = `<section class="alto cielo" style="${ESPACIO.cielo}">
<picture class="cielo__foto"><source media="(min-width: 60rem)" srcset="/assets/web/img/tino-noche-1600.webp" width="1600" height="900"><img src="/assets/web/img/tino-noche-720.webp" width="720" height="787" alt="${T('Tino, un zorro con chaleco de enfermero y fonendo, de guardia al anochecer con una porra luminosa', 'Tino, a fox in a nurse’s vest with a stethoscope, on night duty at dusk with a light baton')}" fetchpriority="high"></picture>
<div class="cielo__texto">
<h1 class="oculto">Tino</h1>
<p class="lema">${T('Pides librar un día y te busca quién te lo cubre.', 'Ask for a day off and it finds someone to cover you.')}</p>
<p>${T('Es una app de turnos para equipos que trabajan mañanas, tardes y noches. Cambiar una guardia por el grupo del trabajo acaba en un lío de mensajes en el que siempre se pierde alguien; aquí lo ve todo el mundo.', 'A shift app for teams that work days, evenings and nights. Swapping a shift in the work group chat ends in a mess of messages where someone always gets lost; here everyone can see it.')}</p>
${estado('tino', L)}
</div>
</section>

<section class="bloque bloque--dos" style="${ESPACIO.menta}">
${borde(1)}
<div class="prosa"><h2>${T('Pide tú un día', 'Ask for a day yourself')}</h2>
<p class="grande">${T('Esto es lo que hace Tino por dentro, en pequeño. Mira quién libra ese día, descarta a quien sale de noche y busca un turno que puedas devolver. Si entre dos no cuadra, prueba con tres.', 'This is what Tino does inside, in miniature. It checks who is off that day, rules out anyone coming off a night and looks for a shift you can give back. If two people don’t fit, it tries three.')}</p>
<p>${T('Semana inventada, y versión reducida hecha para esta página.', 'A made-up week, and a cut-down version built for this page.')}</p></div>
${cuadrante(L)}
</section>

<section class="bloque" style="${ESPACIO.menta};padding-top:0">
<div class="trio">
${movil('tino-dia', T('Un sábado en Tino: puedes decir que lo trabajas, que necesitas cambiarlo o que te vendría bien', 'A Saturday in Tino: you can say you will work it, that you need to swap it or that a swap would help'))}
${movil('tino-propuesta', T('Tino responde a «El sábado 2 de enero»: libran cuatro personas y propone cambiarlo con Ivan', 'Tino answers “Saturday 2 January”: four people are off, and it suggests a swap with Ivan'))}
${movil('tino-tres', T('Tino propone un cambio entre tres: Nerea hace tu turno, Hugo el de Nerea y tú el de Hugo', 'Tino proposes a three-way swap: Nerea takes your shift, Hugo takes hers and you take Hugo’s'))}
</div>
<ol class="pasos pasos--tres">
<li><b>${T('Dices qué te pasa', 'Say what you need')}</b> ${T('Lo trabajo, necesito cambiarlo o me vendría bien. También puedes escribirle, como a cualquiera.', 'I’ll work it, I need to swap it, or a swap would help. You can also just write to him.')}</li>
<li><b>${T('Te propone cambios', 'Get proposals')}</b> ${T('Directos, con alguien que dobla o en cadena entre tres personas.', 'Direct ones, with someone doing a double, or a chain between three people.')}</li>
<li><b>${T('Decidís vosotros', 'You all decide')}</b> ${T('Nada es firme hasta que lo aceptan todos los que cambian algo.', 'Nothing is final until everyone whose shift changes has said yes.')}</li>
</ol>
</section>

<section class="bloque" style="${ESPACIO.naranja}">
${borde(3)}
<div class="prosa"><h2>${T('Un zorro con algo de mala idea', 'A fox with a bit of an attitude')}</h2>
<p class="grande">${T('Una app de turnos se abre con sueño y a deshora. Por eso contesta alguien con chaleco, café y cara de llevar tres noches seguidas.', 'People open a shift app tired and at odd hours. So the one who answers wears a vest, carries a coffee and looks three nights in.')}</p></div>
<div class="poses">
<figure>${img('zorro-saliente-cafe', T('Tino bosteza con un café en la mano', 'Tino yawning with a coffee in hand'))}<figcaption>${T('saliente de noche', 'coming off a night')}</figcaption></figure>
<figure>${img('zorro-tramando', T('Tino se frota las manos, tramando algo', 'Tino rubbing his hands, up to something'))}<figcaption>${T('buscándote un cambio', 'finding you a swap')}</figcaption></figure>
<figure>${img('zorro-trato-cerrado', T('Tino celebra un trato cerrado', 'Tino celebrating a done deal'))}<figcaption>${T('trato cerrado', 'done deal')}</figcaption></figure>
<figure>${img('zorro-siesta', T('Tino duerme la siesta', 'Tino taking a nap'))}<figcaption>${T('hoy libra', 'off today')}</figcaption></figure>
</div>
</section>

<section class="bloque bloque--dos" style="${ESPACIO.blanco}">
${borde(1)}
<div class="prosa"><h2>${T('Cómo está hecho', 'How it’s built')}</h2>
<p>${T('Hay app para Android y web que se instala en cualquier móvil. Las propuestas salen de reglas y calendarios, así que siempre se puede ver de dónde viene cada una.', 'There is an Android app and a website you can install on any phone. Proposals come from rules and calendars, so you can always see where each one comes from.')}</p>
${ficha([[T('Estado', 'Status'), T('Funcionando. Se entra con la invitación de un equipo', 'Up and running. You join with a team’s invitation')], [T('Versión', 'Version'), pro('tino').version], [T('Hecho con', 'Built with'), T('TypeScript y servidor propio', 'TypeScript and my own server')], [T('Código', 'Source'), T('Privado', 'Private')]])}
<p class="pro__ir">${boton(ENLACES.linkedin, T('Me interesa para mi equipo', 'Ask about it for my team'), 'boton--tinta')}</p></div>
<div>${movil('tino-calendario', T('Calendario de enero con las noches en azul y un día pendiente de cambiar en rojo', 'January calendar with night shifts in blue and a day waiting for a swap in red'))}</div>
</section>
${sigue('tino', L)}`;
  return pagina(L, 'tino', { titulo: T('Tino, cambios de turno sin líos | Vidal Domínguez', 'Tino, shift swaps without the mess | Vidal Domínguez'), desc: T('App de turnos para equipos de mañana, tarde y noche. Pides librar un día y Tino busca quién te cubre, también con cambios entre tres.', 'A shift app for teams working days, evenings and nights. Ask for a day off and Tino finds who can cover you, even with three-way swaps.'), cuerpo, clase: 'p-tino', claro: true, demos: true, ld: [app('tino', L, { applicationCategory: 'BusinessApplication', operatingSystem: 'Android, Web' })] });
}

/* ---------- NoteShot ---------- */
function noteshot(L) {
  const T = (es, en) => (L === 'es' ? es : en), s = L === 'en' ? '-en' : '';
  const cuerpo = `<section class="alto alto--dos" style="${ESPACIO.arena}">
<div>
<h1 style="view-transition-name:t-noteshot">NoteShot</h1>
<p class="lema">${T('Señala en la pantalla qué hay que cambiar y pásaselo a quien lo arregla.', 'Point at the screen, say what should change and pass it to whoever fixes it.')}</p>
<p>${T('Explicar por escrito un fallo de una app cuesta más que verlo. Con NoteShot capturas, marcas, escribes dos palabras y mandas el paquete.', 'Describing a fault in an app takes longer than seeing it. With NoteShot you capture, mark, write two words and send the package.')}</p>
${estado('noteshot', L)}
<p class="pro__ir">${boton(DESCARGA('noteshot-app'), T('Descargar para Android', 'Download for Android'), 'boton--tinta')}${ext('https://github.com/egodivergente/noteshot-app', T('Ver el código', 'Source code'), 'enlace')}</p>
</div>
<figure class="conmarca">${videoLargo('/noteshot/play/captura.mp4', 'cartel-captura', T('Grabación de NoteShot: una sesión de captura de principio a fin', 'NoteShot recording: a capture session from start to finish'), 640, 1339)}
<figcaption>${T('Grabación real de la app, un minuto.', 'A real recording of the app, one minute long. It is in Spanish.')}</figcaption></figure>
</section>

<section class="bloque pro--noteshot" style="${ESPACIO.naranja}">
${borde(1)}
<div class="prosa"><h2>${T('Pruébalo aquí', 'Try it here')}</h2>
<p class="grande">${T('Toca la captura para añadir un número, arrástralo y escribe qué cambiarías. Verás el mismo texto que recibe la otra persona.', 'Tap the capture to add a number, drag it and write what you would change. You will see the same text the other person gets.')}</p></div>
${probador(L)}
</section>

<section class="bloque" style="${ESPACIO.blanco}">
${borde(3)}
<div class="trio">
${movil('noteshot-captura' + s, T('Sesión de captura con el tirador en el borde de la pantalla', 'Capture session with the handle on the edge of the screen'))}
${movil('noteshot-nota' + s, T('Escribiendo la nota del número 2', 'Writing the note for number 2'))}
${movil('noteshot-exportar' + s, T('Exportar como ZIP o como guía en PDF', 'Export as a ZIP or as a PDF guide'))}
</div>
<ol class="pasos pasos--tres">
<li><b>${T('Capturas sin salir de la app', 'Capture without leaving the app')}</b> ${T('Con un tirador en el borde, un botón en los ajustes rápidos o compartiendo una imagen.', 'With a handle on the edge, a quick settings tile or by sharing an image.')}</li>
<li><b>${T('Marcas y escribes', 'Mark it and write')}</b> ${T('Números con su nota, flechas, marcos, texto, lápiz y un mosaico para tapar lo que no debe verse.', 'Numbers with their notes, arrows, frames, text, pencil, and a mosaic to hide what shouldn’t be seen.')}</li>
<li><b>${T('Sale todo junto', 'It all goes out together')}</b> ${T('Una guía en PDF para leer o un ZIP ordenado para trabajar.', 'A PDF guide to read or a tidy ZIP to work with.')}</li>
</ol>
</section>

<section class="bloque bloque--dos bloque--giro" style="${ESPACIO.arena}">
${borde(2)}
<div class="prosa"><h2>${T('Una IA también lo entiende', 'An AI can follow it too')}</h2>
<p class="grande">${T('Un número rojo en una foto le dice poco a una máquina. Por eso el ZIP lleva las marcas como datos, con su posición, su nota y un recorte de cada una.', 'A red number on a picture says little to a machine. So the ZIP carries the marks as data, with their position, their note and a crop of each one.')}</p>
<ul class="paquete">
<li><code>001.png</code> ${T('la captura con sus números', 'the capture with its numbers')}</li>
<li><code>001-marca2.png</code> ${T('el recorte de una marca', 'a close-up of one mark')}</li>
<li><code>marcas.json</code> ${T('dónde está cada una y qué dice', 'where each one is and what it says')}</li>
<li><code>index.txt</code> ${T('las notas, en orden', 'the notes, in order')}</li>
<li><code>LEEME-PARA-IA.md</code> ${T('cómo leer el resto', 'how to read the rest')}</li>
</ul></div>
<figure class="papel">${img('noteshot-pdf' + s, T('Página de la guía en PDF, con dos notas y la captura marcada', 'A page of the PDF guide, with two notes and the marked capture'))}<figcaption>${T('La guía en PDF, con una app de plantas inventada.', 'The PDF guide, using a made-up plant app.')}</figcaption></figure>
</section>

<section class="bloque bloque--dos" style="${ESPACIO.blanco}">
${borde(1)}
<div class="prosa"><h2>${T('Lo que capturas es tuyo', 'What you capture is yours')}</h2>
<p class="grande">${T('NoteShot no pide el permiso de Internet, así que no puede mandar nada a ningún sitio. Tampoco tiene cuentas ni anuncios.', 'NoteShot doesn’t ask for the Internet permission, so it cannot send anything anywhere. It has no accounts and no ads.')}</p>
<p><a class="enlace" href="/noteshot/privacidad/${L === 'en' ? '#en' : ''}">${T('Política de privacidad', 'Privacy policy')}</a></p></div>
<div>${ficha([[T('Necesita', 'Needs'), T('Android 10 o posterior', 'Android 10 or later')], [T('Ocupa', 'Size'), T('2,8 MB', '2.8 MB')], [T('Versión', 'Version'), pro('noteshot').version], [T('Precio', 'Price'), T('Gratis', 'Free')], [T('Licencia', 'Licence'), T('MIT, código abierto', 'MIT, open source')], ['Google Play', T('Próximamente', 'Coming soon')]])}
<p class="pro__ir">${boton(DESCARGA('noteshot-app'), T('Descargar para Android', 'Download for Android'), 'boton--tinta')}</p></div>
</section>
${sigue('noteshot', L)}`;
  return pagina(L, 'noteshot', { titulo: T('NoteShot, capturas con notas para arreglar apps | Vidal Domínguez', 'NoteShot, annotated captures for fixing apps | Vidal Domínguez'), desc: T('App gratuita y de código abierto para Android. Captura la pantalla, numera lo que hay que cambiar, escribe una nota y expórtalo para una persona o una IA.', 'Free, open-source Android app. Capture the screen, number what should change, write a note and export it for a person or an AI.'), cuerpo, clase: 'p-noteshot', ld: [app('noteshot', L, { applicationCategory: 'DeveloperApplication', operatingSystem: 'Android 10+', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, downloadUrl: DESCARGA('noteshot-app'), license: 'https://opensource.org/license/mit' })] });
}

/* ---------- APK Explorer ---------- */
function apk(L) {
  const T = (es, en) => (L === 'es' ? es : en), s = L === 'en' ? '-en' : '';
  const orden = '/plugin install apk-explorer --marketplace egodivergente/apk-explorer';
  const cuerpo = `<section class="alto alto--dos" style="${ESPACIO.turquesa}">
<div>
<h1 style="view-transition-name:t-apk-explorer">APK Explorer</h1>
<p class="lema">${T('Recorre una app sola y vuelve con todas sus pantallas.', 'It walks through an app on its own and comes back with every screen.')}</p>
<p>${T('Para revisar una app hay que abrirla entera, pantalla a pantalla, cada vez que cambia. Esto lo hace por ti y te deja lo que importa, que es mirar.', 'Reviewing an app means opening all of it, screen by screen, every time it changes. This does it for you and leaves you the part that matters, which is looking.')}</p>
${estado('apk-explorer', L)}
<p class="pro__ir">${boton(DESCARGA('apk-explorer'), T('Descargar para Android', 'Download for Android'), 'boton--tinta')}${ext('https://github.com/egodivergente/apk-explorer', T('Ver el código', 'Source code'), 'enlace')}</p>
</div>
<div>${movil('apk-galeria' + s, T('Las 9 pantallas que APK Explorer ha capturado de una app, en orden', 'The 9 screens APK Explorer captured from an app, in order'), { prisa: true })}</div>
</section>

<section class="bloque" style="${ESPACIO.blanco}">
${borde(2)}
<div class="prosa"><h2>${T('La ronda, de principio a fin', 'The round, start to finish')}</h2></div>
<ol class="tira" tabindex="0" aria-label="${T('Pasos de un recorrido', 'Steps of a run')}">
<li>${movil('apk-explorar' + s, T('Elegir la app y cuántas pantallas recorrer', 'Choosing the app and how many screens to visit'))}<h3>${T('Eliges la app', 'Pick the app')}</h3><p>${T('Y hasta dónde llega: 6, 12 o 20 pantallas. El camino lo busca ella.', 'And how far it goes: 6, 12 or 20 screens. It finds its own way.')}</p></li>
<li>${movil('apk-resultados' + s, T('Resultado: 9 capturas y 18 acciones', 'Result: 9 captures and 18 actions'))}<h3>${T('Toca, desliza y vuelve', 'It taps, scrolls and returns')}</h3><p>${T('Apunta cada paso que da. En este recorrido, 9 pantallas y 18 acciones.', 'It logs every step. In this run, 9 screens and 18 actions.')}</p></li>
<li>${movil('apk-galeria' + s, T('Las pantallas capturadas, en orden', 'The captured screens, in order'))}<h3>${T('Las tienes todas delante', 'You see them all at once')}</h3><p>${T('En orden y sin repetidas.', 'In order and without repeats.')}</p></li>
<li>${movil('apk-comparar' + s, T('Comparación del antes y el después de una pantalla', 'Before and after comparison of one screen'))}<h3>${T('Compara con la de ayer', 'Compare with yesterday’s')}</h3><p>${T('El antes y el después de cada pantalla, uno junto al otro.', 'Before and after for each screen, side by side.')}</p></li>
<li>${movil('apk-exportar' + s, T('Aviso antes de exportar: cuatro capturas con posibles datos personales', 'Warning before exporting: four captures with possible personal data'))}<h3>${T('Avisa antes de compartir', 'It warns you before sharing')}</h3><p>${T('Señala las capturas que podrían llevar datos personales para que decidas qué sale.', 'It flags captures that may contain personal data so you decide what goes out.')}</p></li>
</ol>
</section>

<section class="bloque bloque--dos bloque--giro" style="${ESPACIO.arena}">
${borde(3)}
<div class="prosa"><h2>${T('O vas tú delante', 'Or you lead the way')}</h2>
<p class="grande">${T('Hay pantallas a las que solo llegas tú. En ese modo te mueves por la app como siempre y pulsas Capturar en la notificación cuando una te interesa. No toca nada por ti.', 'Some screens only you can reach. In this mode you move around the app as usual and tap Capture in the notification whenever a screen matters. It touches nothing for you.')}</p></div>
<figure>${videoLargo('/apk-explorer/play/controles.mp4', 'cartel-controles', T('Grabación de APK Explorer: captura guiada de la app NoteShot', 'APK Explorer recording: guided capture of the NoteShot app'), 640, 1424)}
<figcaption>${T('Grabación real en un Android, 38 segundos. Aquí la app sale en inglés; también está en español.', 'A real recording on an Android phone, 38 seconds long.')}</figcaption></figure>
</section>

<section class="bloque bloque--dos" style="${ESPACIO.naranja}">
${borde(1)}
<div class="prosa"><h2>${T('También la manejan agentes de IA', 'AI agents can drive it too')}</h2>
<p class="grande">${T('Una IA que programa no suele ver lo que ha hecho. Con esto lanza el recorrido, abre cada captura y lee qué botones hay, cuánto miden y dónde están.', 'An AI that writes code rarely sees the result. With this it starts a run, opens each capture and reads which buttons are there, how big they are and where.')}</p>
<p>${T('Se instala como complemento de Claude Code o se conecta a cualquier programa que hable MCP, el idioma común con el que los agentes usan herramientas.', 'It installs as a Claude Code plugin or connects to anything that speaks MCP, the common language agents use to work with tools.')}</p></div>
<div class="orden" data-orden="${T('Copiado', 'Copied')}"><pre><code>${orden.replace(/--marketplace|apk-explorer|egodivergente\//g, '<span>$&</span>')}</code></pre><button class="enlace" type="button">${T('Copiar', 'Copy')}</button></div>
</section>

<section class="bloque bloque--dos" style="${ESPACIO.blanco}">
${borde(3)}
<div class="prosa"><h2>${T('Lo que necesitas', 'What you need')}</h2>
<p class="grande">${T('Para tocar la pantalla por ti usa Shizuku, una app gratuita que presta ese permiso sin rootear el móvil. APK Explorer no tiene permiso de Internet.', 'To tap the screen for you it relies on Shizuku, a free app that lends that permission without rooting the phone. APK Explorer has no Internet permission.')}</p>
<p><a class="enlace" href="/apk-explorer/privacidad/${L === 'en' ? '#en' : ''}">${T('Política de privacidad', 'Privacy policy')}</a></p></div>
<div>${ficha([[T('Necesita', 'Needs'), T('Android 14 o posterior y Shizuku', 'Android 14 or later, and Shizuku')], [T('Ocupa', 'Size'), '378 KB'], [T('Versión', 'Version'), pro('apk-explorer').version], [T('Precio', 'Price'), T('Gratis', 'Free')], [T('Licencia', 'Licence'), T('MIT, código abierto', 'MIT, open source')], ['Google Play', T('Próximamente', 'Coming soon')]])}
<p class="pro__ir">${boton(DESCARGA('apk-explorer'), T('Descargar para Android', 'Download for Android'), 'boton--tinta')}</p></div>
</section>
${sigue('apk-explorer', L)}`;
  return pagina(L, 'apk-explorer', { titulo: T('APK Explorer, recorre y captura cualquier app Android | Vidal Domínguez', 'APK Explorer, walk through and capture any Android app | Vidal Domínguez'), desc: T('Herramienta gratuita y de código abierto que recorre una app Android, guarda todas sus pantallas y las compara. La usan personas y agentes de IA.', 'Free, open-source tool that walks through an Android app, saves every screen and compares them. For people and AI agents.'), cuerpo, clase: 'p-apk', demos: true, ld: [app('apk-explorer', L, { applicationCategory: 'DeveloperApplication', operatingSystem: 'Android 14+', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, downloadUrl: DESCARGA('apk-explorer'), license: 'https://opensource.org/license/mit' })] });
}

/* ---------- Brújula ---------- */
function motor(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  // Reglas y mensajes de la app (motor v1). El inglés es traducción para esta página.
  const reglas = [
    ['conduce', T('Umbral cruzado y vas conduciendo', 'Threshold crossed and you are driving'), T('Respetamos tu espacio', 'We’ll leave you be'), T('Conduce con calma; cuando pares tendrás tus recursos a mano.', 'Drive calmly; your resources will be there when you stop.'), T('Silencio', 'Silent')],
    ['segunda', T('Umbral cruzado otra vez, 20 minutos después', 'Threshold crossed again, 20 minutes later'), T('Sigue siendo intenso', 'Still intense'), T('Lleva un rato sin aflojar. Contárselo a alguien suele ayudar más que aguantarlo a solas.', 'It hasn’t let up for a while. Telling someone usually helps more than riding it out alone.'), T('Primero, una persona', 'A person first')],
    ['umbral', T('Impulso 7 o más, o margen 3 o menos', 'Urge 7 or more, or room 3 or less'), T('No tienes que decidir deprisa', 'You don’t have to decide in a hurry'), T('¿Te apetece una pausa guiada de un minuto o hablar con tu enfermera?', 'Would you like a guided one-minute pause, or to talk to your nurse?'), T('Vuelve a preguntar en 20 minutos', 'Asks again in 20 minutes')],
    ['gesto', T('Impulso 4 o más, o ánimo 4 o menos', 'Urge 4 or more, or mood 4 or less'), T('Un gesto amable para ahora', 'Something kind for right now'), T('Un minuto de respiración suave o cambiar de aire.', 'A minute of slow breathing, or a change of air.'), T('Tu propia alternativa', 'Your own alternative')],
    ['deseo', T('Deseo 7 o más, sin nada de lo anterior', 'Desire 7 or more, and none of the above'), T('Tu pulso vital está en calma', 'All calm'), T('El deseo es natural y no activa alertas.', 'Desire is natural and triggers no alerts.'), T('Sin aviso', 'No alert')],
    ['calma', T('Todo lo demás', 'Everything else'), T('Rumbo en calma', 'Steady course'), T('Guardado suavemente en tu brújula.', 'Saved in your compass.'), T('Sin aviso', 'No alert')],
  ];
  const mando = (id, n, v, bajo, alto) => `<div class="mando"><label for="m-${id}">${n}</label><output for="m-${id}">${v}</output><input type="range" id="m-${id}" data-m="${id}" min="0" max="10" step="1" value="${v}"><span aria-hidden="true">${bajo}</span><span aria-hidden="true">${alto}</span></div>`;
  return `<div class="motor" data-motor="${T('impulso {i}/10, margen {m}/10, ánimo {a}/10, deseo {d}/10', 'urge {i}/10, room {m}/10, mood {a}/10, desire {d}/10')}">
<div class="motor__mandos">
${RUMBO}
${mando('animo', T('Ánimo', 'Mood'), 5, T('bajo', 'low'), T('alto', 'high'))}
${mando('impulso', T('Impulso de consumir', 'Urge to use'), 8, T('suave', 'mild'), T('fuerte', 'strong'))}
${mando('margen', T('Margen para decidir', 'Room to decide'), 3, T('poco', 'little'), T('mucho', 'plenty'))}
${mando('deseo', T('Deseo sexual', 'Sexual desire'), 6, T('bajo', 'low'), T('alto', 'high'))}
<div class="motor__casos"><label><input type="checkbox" data-c="conduce"> ${T('Voy conduciendo', 'I’m driving')}</label><label><input type="checkbox" data-c="segunda"> ${T('Ya preguntó hace 20 minutos', 'It already asked 20 minutes ago')}</label></div>
</div>
<div class="motor__sale">
<div role="status" class="motor__dice"><p class="motor__tipo" data-tipo>${reglas[2][4]}</p><p class="motor__titulo" data-titulo>${reglas[2][2]}</p><p data-texto>${reglas[2][3]}</p></div>
<p class="motor__por">${T('Por qué:', 'Why:')} <span data-por>${T('impulso 8/10, margen 3/10, ánimo 5/10, deseo 6/10', 'urge 8/10, room 3/10, mood 5/10, desire 6/10')}</span></p>
<ol class="reglas">${reglas.map(([id, r, t, x, k]) => `<li data-r="${id}" data-t="${t}" data-x="${x}" data-k="${k}"${id === 'umbral' ? ' aria-current="true"' : ''}>${r}</li>`).join('')}</ol>
</div>
</div>`;
}
function brujula(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  const cuerpo = `<section class="alto alto--dos" style="${ESPACIO.noche}">
<div>
<h1 style="view-transition-name:t-brujula">Brújula</h1>
<p class="lema">${T('Ofrece ayuda en el momento difícil y, si no basta, te pone delante a una persona.', 'It offers help at the hard moment and, if that is not enough, puts a person in front of you.')}</p>
<p>${T('El chemsex es el uso de drogas en contextos sexuales. Brújula está pensada para quien quiere dejarlo y sabe que lo difícil son veinte minutos concretos, un viernes por la noche, lejos de la consulta.', 'Chemsex is drug use in sexual settings. Brújula is for people who want to stop and know that the hard part is twenty specific minutes on a Friday night, far from any clinic.')}</p>
${estado('brujula', L)}
</div>
<div class="trio">${movil('brujula-home', T('Pantalla principal de Brújula, con una aguja que se inclina según el momento', 'Brújula’s main screen, with a needle that leans with the moment'), { prisa: true })}${movil('brujula-tour-6', T('Pantalla que propone hablar con la enfermera y deja a mano el 112 y el 024', 'Screen suggesting a talk with the nurse, with emergency numbers within reach'))}</div>
</section>

<section class="bloque" style="--fondo:#efe8da">
${borde(1)}
<div class="prosa"><h2>${T('Mueve los mandos y mira qué decide', 'Move the sliders and see what it decides')}</h2>
<p class="grande">${T('Son las reglas de la app, las mismas y en el mismo orden. Están escritas para que cualquiera las lea: un aviso de salud que no sabe explicarse no merece confianza.', 'These are the app’s own rules, in the same order. They are written so anyone can read them: a health alert that can’t explain itself doesn’t deserve trust.')}</p></div>
${motor(L)}
</section>

<section class="bloque bloque--dos" style="${ESPACIO.noche}">
${borde(2)}
<div class="prosa"><h2>${T('El deseo no es el problema', 'Desire is not the problem')}</h2>
<p class="grande">${T('Sube el deseo a diez: no pasa nada. Brújula mira el impulso de consumir y nunca el sexo. Una prueba automática lo comprueba en 58.564 combinaciones.', 'Push desire up to ten: nothing happens. Brújula looks at the urge to use and never at sex. An automated test checks this across 58,564 combinations.')}</p>
<ul class="lista">
<li>${T('Como mucho, dos avisos al día. De once de la noche a ocho de la mañana, ninguno.', 'Two alerts a day at most. From eleven at night to eight in the morning, none.')}</li>
<li>${T('«Ahora no» la calla cuatro horas.', '“Not now” keeps it quiet for four hours.')}</li>
<li>${T('Un sitio marcado como sensible nunca da por hecho que vayas a consumir.', 'A place marked as sensitive never assumes you are going to use.')}</li>
<li>${T('No pide permiso de Internet. Lo que escribes se queda en el teléfono.', 'It asks for no Internet permission. What you write stays on the phone.')}</li>
</ul></div>
<div class="trio">${movil('brujula-why', T('Las reglas en vigor y el diario de decisiones del motor', 'The rules in force and the engine’s decision log'))}${movil('brujula-summary', T('Resumen para enfermería, con datos inventados', 'Summary for the nurse, with made-up data'))}</div>
</section>

<section class="bloque" style="${ESPACIO.menta}">
${borde(1)}
<div class="prosa"><h2>${T('La otra mitad está en Azure', 'The other half runs on Azure')}</h2>
<p class="grande">${T('Si la persona quiere, comparte su resumen en un archivo. La enfermera lo añade a su ficha y ve qué ha pasado desde la última consulta.', 'If the person wants to, they share their summary as a file. The nurse adds it to their record and sees what has happened since the last visit.')}</p>
<ul class="lista">
<li>${T('Los datos viven en un servidor FHIR R4 de Azure Health Data Services, el formato con el que se entienden los sistemas sanitarios.', 'The data lives in a FHIR R4 server in Azure Health Data Services, the format health systems use to talk to each other.')}</li>
<li>${T('La web entra con una identidad administrada de Azure: no hay ninguna contraseña de ese servidor guardada.', 'The site signs in with an Azure managed identity: no password for that server is stored anywhere.')}</li>
<li>${T('Solo puede leer y añadir datos de prueba. No puede borrar ni cambiar nada.', 'It can only read and add test data. It cannot delete or change anything.')}</li>
</ul></div>
<figure>${img('brujula-panel', T('Panel de consulta con la evolución del impulso, el margen y el ánimo de un paciente inventado', 'Clinic dashboard showing how urge, control and mood change for a made-up patient'), { estilo: 'width:100%;max-width:72rem;border-radius:1.1rem;box-shadow:0 0 0 1px #0b1f2722' })}</figure>
</section>

<section class="bloque bloque--dos" style="${ESPACIO.blanco}">
${borde(3)}
<div class="prosa"><h2>${T('Hasta dónde llega', 'How far it goes')}</h2>
<p class="grande">${T('Es una demostración. No es un producto sanitario, no la usa ningún paciente y nadie ha medido todavía si ayuda.', 'It is a demo. It is not a medical device, no patient uses it, and nobody has measured yet whether it helps.')}</p>
<p>${T('La pensé y la hice yo, dentro del Máster Universitario en Salud Digital de la UOC. El siguiente paso sería evaluarla con profesionales y con personas que han pasado por ahí.', 'I designed and built it myself, as part of UOC’s Digital Health master’s. The next step would be testing it with professionals and with people who have been there.')}</p></div>
<div>${ficha([[T('Estado', 'Status'), T('Demostración con datos inventados', 'Demo with made-up data')], [T('Versión', 'Version'), pro('brujula').version], [T('App', 'App'), T('Kotlin, para Android', 'Kotlin, for Android')], [T('Panel', 'Dashboard'), T('Azure App Service con Node y un servidor FHIR R4', 'Azure App Service with Node and a FHIR R4 server')], [T('Código', 'Source'), ext('https://github.com/egodivergente/brujula', T('En GitHub, licencia MIT', 'On GitHub, MIT license'))]])}
<p class="ayuda">${T('Si lo estás pasando mal ahora, en España: <a href="tel:112">112</a> para una urgencia y <a href="tel:024">024</a> si piensas en hacerte daño. Los dos son gratuitos y atienden a cualquier hora.', 'If you are struggling right now, in Spain: <a href="tel:112">112</a> for an emergency and <a href="tel:024">024</a> if you are thinking about harming yourself. Both are free and open at any hour.')}</p></div>
</section>
${sigue('brujula', L)}`;
  return pagina(L, 'brujula', { titulo: T('Brújula, ayuda en el momento difícil | Vidal Domínguez', 'Brújula, help at the hard moment | Vidal Domínguez'), desc: T('Demostración de salud digital sobre chemsex: avisos con reglas que se pueden leer, sin Internet y con una persona al final. Prueba el motor en la página.', 'A digital health demo about chemsex: alerts with rules you can read, no Internet and a person at the end. Try the engine on the page.'), cuerpo, clase: 'p-brujula', claro: true, demos: true });
}

/* ---------- Nexus ---------- */
function nexus(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  const cuerpo = `<section class="alto nexo" style="${ESPACIO.carbon}">
<div class="nexo__texto">
<h1 style="view-transition-name:t-nexus">Nexus</h1>
<div><p class="lema">${T('Del guion al montaje sin cambiar de programa.', 'From script to final cut without switching programs.')}</p>
<p>${T('Hacer un vídeo con IA suele ser bajar archivos de una web para subirlos a otra. Nexus reúne esas herramientas en un solo proyecto, en el móvil y en el ordenador.', 'Making a video with AI usually means downloading files from one website to upload them to another. Nexus brings those tools into one project, on the phone and on the computer.')}</p>
${estado('nexus', L)}</div>
</div>
<div class="nexo__pc">${img('/assets/img/nexus-desktop.webp', T('Nexus en Windows, con 34 familias y 182 modelos de imagen en el catálogo', 'Nexus on Windows, listing 34 families and 182 image models'), { prisa: true })}</div>
</section>

<section class="bloque" style="${ESPACIO.blanco}">
${borde(1)}
<div class="prosa"><h2>${T('Todo el corto en un sitio', 'The whole film in one place')}</h2></div>
<ul class="tira" tabindex="0" aria-label="${T('Espacios de Nexus', 'Nexus spaces')}">
<li>${movil('/assets/img/m-agente.webp', T('Agente de Nexus en el móvil', 'The Nexus agent on a phone'))}<h3>${T('Agente', 'Agent')}</h3><p>${T('Un ayudante que ve el proyecto entero y trabaja en él. Lo que cambia en el montaje se puede deshacer.', 'A helper that sees the whole project and works in it. Whatever it changes in the edit can be undone.')}</p></li>
<li>${movil('/assets/img/m-storyboard.webp', T('Storyboard de una escena', 'Storyboard for a scene'))}<h3>${T('Guion', 'Script')}</h3><p>${T('Escenas, planos y storyboard. Cada plano guarda sus pruebas y la toma elegida.', 'Scenes, shots and storyboard. Each shot keeps its attempts and the chosen take.')}</p></li>
<li>${movil('/assets/img/m-artbox-imagenes.webp', T('Catálogo de modelos de imagen', 'Catalogue of image models'))}<h3>ArtBox</h3><p>${T('Los modelos de imagen, vídeo y audio de varias empresas, ordenados por lo que quieres conseguir.', 'Image, video and audio models from several companies, sorted by what you want to get done.')}</p></li>
<li>${movil('/assets/img/m-lanzadera.webp', T('Un plano listo para generar, con su coste estimado', 'A shot ready to generate, with its estimated cost'))}<h3>${T('Lanzadera', 'Launchpad')}</h3><p>${T('Escribes, eliges referencias y ves lo que va a costar antes de darle.', 'Write, pick references and see what it will cost before you press.')}</p></li>
</ul>
</section>

<section class="bloque bloque--dos" style="${ESPACIO.carbon}">
${borde(3)}
<div class="prosa"><h2>${T('Y un editor de verdad al final', 'And a proper editor at the end')}</h2>
<p class="grande">${T('Varias pistas de vídeo y audio, transiciones, texto y exportación en 1080p, en el propio teléfono. En Windows funciona el mismo motor, con una pantalla ancha para trabajar sentado.', 'Several video and audio tracks, transitions, text and 1080p export, on the phone itself. Windows runs the same engine, with a wide screen for sitting down to work.')}</p></div>
<figure class="recorte">${img('/assets/img/z-timeline.webp', T('Línea de tiempo de Nexus con dos pistas de vídeo y una de audio de Luces Altas', 'Nexus timeline with two video tracks and one audio track from Luces Altas'))}<figcaption>${T('Montaje de mi videoclip «Luces Altas» en el móvil.', 'Editing my music video “Luces Altas” on a phone.')}</figcaption></figure>
</section>

<section class="bloque bloque--dos" style="${ESPACIO.blanco}">
${borde(2)}
<div class="prosa"><h2>${T('En qué punto está', 'Where it stands')}</h2>
<p class="grande">${T('Cambia casi cada semana y todavía no se puede descargar. Mientras tanto, cada avance sale en el parte.', 'It changes almost every week and you can’t download it yet. Until then, every step forward goes in the log.')}</p>
<p class="pro__ir">${boton('/nexus-showcase/', T('El recorrido con todas las pantallas', 'The tour, screen by screen (in Spanish)'), 'boton--tinta')}</p></div>
<div>${ficha([['Android', T(`En desarrollo, ${pro('nexus').version}. Kotlin`, `In development, ${pro('nexus').version}. Kotlin`)], ['Windows', T('En desarrollo, versión de prueba de diciembre de 2026', 'In development, December 2026 test build')], [T('Espacios', 'Spaces'), T('Agente, Guion, ArtBox, Cut, Flow y Biblioteca', 'Agent, Script, ArtBox, Cut, Flow and Library')], [T('Código', 'Source'), T('Privado', 'Private')]])}
<p class="nota-pie">${T('Los nombres y logotipos de los modelos pertenecen a sus empresas. La interfaz está en español.', 'Model names and logos belong to their companies. The interface is in Spanish.')}</p></div>
</section>
${sigue('nexus', L)}`;
  return pagina(L, 'nexus', { titulo: T('Nexus, estudio de vídeo con IA | Vidal Domínguez', 'Nexus, a video studio with AI | Vidal Domínguez'), desc: T('Guion, imagen, vídeo, audio y montaje en un mismo proyecto, con un agente de IA dentro. Para Android y Windows, en desarrollo.', 'Script, image, video, audio and editing in one project, with an AI agent inside. For Android and Windows, in development.'), cuerpo, clase: 'p-nexus', claro: true });
}

/* ---------- Cine ---------- */
function cine(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  const foto = (n, alt, c = '') => `<li${c ? ` class="${c}"` : ''}>${img(`${n}-1600`, alt, { set: [`${n}-800`], sizes: '(min-width: 60rem) 60vw, 100vw' })}</li>`;
  const luz = (n, alt, c = '') => `<li${c ? ` class="${c}"` : ''}>${img(`/assets/img/luces-altas-${n}.webp`, alt)}</li>`;
  const cuerpo = `<section class="cine">
${clip(L, { video: 'madrid.mp4', videoMovil: 'madrid-movil.mp4', cartel: 'cartel-madrid', w: 1280, h: 712, clase: 'cine__video', alt: T('Fragmentos de Madrid, 1936', 'Clips from Madrid, 1936') })}
<div class="cine__texto">
<h1>Madrid, 1936</h1>
<p class="lema">${T('Una familia separada por la guerra y un oso de peluche que cruza el mar.', 'A family split by the war, and a teddy bear that crosses the sea.')}</p>
<p class="pro__ir">${boton(ENLACES.madrid, T('Ver el corto', 'Watch the film'), 'boton--claro')}${ext(ENLACES.palmares, T('Palmarés del festival', 'Festival awards'), 'enlace')}</p>
</div>
</section>

<section class="bloque bloque--dos" style="${ESPACIO.negro}">
<div class="prosa"><h2>${T('Dos premios en el primer festival de cine sin cámara', 'Two awards at the first festival for films without a camera')}</h2></div>
<div class="prosa"><p class="grande">${T('«Madrid, 1936» ganó el premio a la mejor película de animación y el segundo premio general del I Festival Sin Cámara, en 2026.', '“Madrid, 1936” won best animated film and second prize overall at the first Sin Cámara festival, in 2026.')}</p>
<p>${T('No hay un solo plano rodado. Las imágenes y el movimiento están generados con IA; la dirección es mía.', 'Not a single shot was filmed. The images and the movement were generated with AI; I directed it.')}</p></div>
<ul class="fotos">
${foto('madrid-osito', T('Un hombre y una mujer sostienen un oso de peluche remendado; ella lleva un fajo de cartas', 'A man and a woman hold a mended teddy bear; she carries a bundle of letters'))}
${foto('madrid-carta', T('Un hombre escribe una carta de noche junto a la ventana', 'A man writes a letter at night by the window'))}
${foto('madrid-puerto', T('Un hombre mira el puerto desde la cubierta de un barco', 'A man looks at the harbour from the deck of a ship'))}
${foto('madrid-oso', T('El oso de peluche caído sobre los adoquines', 'The teddy bear lying on the cobbles'), 'medio')}
${foto('madrid-cartero', T('Puesto de fruta en una calle colonial llena de color', 'A fruit stall on a colourful colonial street'), 'medio')}
</ul>
</section>

<section class="bloque" style="${ESPACIO.naranja}">
${borde(1)}
<div class="prosa"><h2>Luces Altas</h2>
<p class="grande">${T('Videoclip propio de casi cuatro minutos, ambientado en el Orgullo de Madrid. Es también el material con el que pongo a prueba el editor de Nexus.', 'My own music video, almost four minutes long, set during Pride in Madrid. It is also the footage I use to test the Nexus editor.')}</p></div>
<ul class="fotos fotos--luces">
${luz(0, T('Un hombre mira una calle de Madrid desde su balcón al anochecer', 'A man looks at a Madrid street from his balcony at dusk'), 'medio')}
${luz(4, T('Un hombre con uniforme de piloto lleva una maleta con un lazo arcoíris entre la gente del Orgullo, en Cibeles', 'A man in a pilot’s uniform wheels a suitcase with a rainbow bow through the Pride crowd at Cibeles'), 'medio')}
</ul>
</section>
${sigue('cine', L)}`;
  return pagina(L, 'cine', { titulo: T('Cine con IA: Madrid, 1936 | Vidal Domínguez', 'Film with AI: Madrid, 1936 | Vidal Domínguez'), desc: T('Corto de animación hecho con IA por Vidal Domínguez. Mejor película de animación y segundo premio del I Festival Sin Cámara, 2026.', 'An animated short made with AI by Vidal Domínguez. Best animated film and second prize at the first Sin Cámara festival, 2026.'), cuerpo, clase: 'p-cine', claro: true, ld: [{ '@type': 'Movie', name: 'Madrid, 1936', url: ENLACES.madrid, image: `${DOMINIO}/assets/web/og/cine-${L}.jpg`, genre: 'Animation', dateCreated: '2026', director: persona, award: ['Mejor película de animación, I Festival Sin Cámara 2026', 'Segundo premio, I Festival Sin Cámara 2026'] }] });
}

/* ---------- Sobre mí ---------- */
function sobre(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  const anos = [
    [T('2026, ahora', '2026, now'), T('Pediatría y oncohematología, de noche', 'Paediatrics and haemato-oncology, on nights'), T('En un hospital de Madrid. Lo compagino con salud laboral.', 'In a Madrid hospital, alongside occupational health.')],
    ['2026', T('Cirugía', 'Surgery'), T('Planta de hospitalización, en el Hospital Vithas La Milagrosa.', 'Inpatient ward at Hospital Vithas La Milagrosa, Madrid.')],
    ['2023 - 2026', T('Consultas', 'Outpatients'), T('En el Hospital Quirónsalud San José. Entre 2024 y 2025, además, geriatría en otro centro.', 'At Hospital Quirónsalud San José, Madrid. Between 2024 and 2025 I also did elderly care elsewhere.')],
    ['2021 - 2023', T('Coordinación de trasplante capilar', 'Hair transplant coordination'), T('Coordinador en la clínica IMEMA.', 'Coordinator at the IMEMA clinic.')],
    ['2018 - 2021', T('Noruega', 'Norway'), T('Tres años de enfermero en residencias y ayuntamientos de Balsfjord, Oslo y Nesodden. En noruego, claro.', 'Three years as a nurse in care homes and municipal services in Balsfjord, Oslo and Nesodden. In Norwegian, of course.')],
    ['2012 - 2016', T('Grado en Enfermería', 'Nursing degree'), T('Universidad de Alcalá. Segundo mejor expediente de la promoción.', 'University of Alcalá, near Madrid. Second best record of my year.')],
  ];
  const cuerpo = `<section class="alto alto--dos yo-alto" style="${ESPACIO.turquesa}">
<div>
<h1>Vidal Domínguez</h1>
<p class="lema">${T('Diez años de enfermero. Ahora, además, hago las herramientas que me faltaban.', 'Ten years a nurse. Now I also build the tools I was missing.')}</p>
</div>
<div class="yo-alto__foto">${img('retrato-900', T('Retrato de Vidal Domínguez en blanco y negro', 'Black and white portrait of Vidal Domínguez'), { set: ['retrato-560'], sizes: '(min-width: 60rem) 44vw, 100vw', prisa: true })}</div>
</section>

<section class="bloque bloque--dos bloque--arriba" style="${ESPACIO.blanco}">
${borde(2)}
<h2>${T('Lo que se aprende en un turno', 'What a shift teaches you')}</h2>
<div class="prosa">
<p class="grande">${T('En un turno de noche no te lees un manual. Si algo pide cinco pasos, haces tres. Si un aviso suena por todo, dejas de oírlo. Y si una herramienta estorba, vuelves al papel.', 'On a night shift nobody reads the manual. If something takes five steps, you do three. If an alarm goes off for everything, you stop hearing it. And if a tool gets in the way, you go back to paper.')}</p>
<p class="grande">${T('Diseño con eso en la cabeza. Yo lo llamo la ley del mínimo esfuerzo: que lo correcto sea también lo más fácil de hacer.', 'I design with that in mind. I call it the law of least effort: the right thing should also be the easiest one to do.')}</p>
<p class="grande">${T('Programo con agentes de IA. Ellos escriben mucho código; yo decido qué se hace, lo pruebo en mis teléfonos y lo tiro si no convence.', 'I code with AI agents. They write a lot of the code; I decide what gets built, try it on my own phones and throw it out if it isn’t good enough.')}</p>
</div>
</section>

<section class="bloque" style="${ESPACIO.arena}">
${borde(1)}
<h2>${T('De dónde vengo', 'Where I come from')}</h2>
<ol class="anos">${anos.map(([a, b, c]) => `<li><i>${a}</i><b>${b}</b><p>${c}</p></li>`).join('')}</ol>
</section>

<section class="bloque bloque--dos bloque--arriba" style="${ESPACIO.blanco}">
${borde(3)}
<h2>${T('En qué ando', 'What I’m up to')}</h2>
<div class="prosa">
<p class="grande">${T('Curso el Máster Universitario en Salud Digital de la UOC, que empecé en septiembre de 2026. De ahí salió', 'I am taking the Digital Health master’s at UOC, which I started in September 2026. That is where')} <a href="${ruta('brujula', L)}">Brújula</a>${T('.', ' came from.')}</p>
${ficha([[T('Titulación', 'Degree'), T('Grado en Enfermería, Universidad de Alcalá', 'BSc Nursing, University of Alcalá')], [T('En curso', 'In progress'), T('Máster Universitario en Salud Digital, UOC', 'MSc Digital Health, UOC')], [T('También', 'Also'), T('Varios años de Psicología en la UNED, sin terminar la carrera', 'Several years of Psychology at UNED, degree not completed')], [T('Idiomas', 'Languages'), T('Español, inglés y noruego', 'Spanish, English and Norwegian')], [T('Vivo en', 'Based in'), 'Madrid']])}
</div>
</section>
${contacto(L)}`;
  return pagina(L, 'sobre', { titulo: T('Sobre mí: Vidal Domínguez, enfermero y desarrollador', 'About Vidal Domínguez, nurse and developer'), desc: T('Diez años de enfermero en España y Noruega. Máster en Salud Digital en curso. Diseño y programo apps con IA desde Madrid.', 'Ten years as a nurse in Spain and Norway. Currently taking a Digital Health master’s. I design and code apps with AI in Madrid.'), cuerpo, clase: 'p-sobre', ld: [{ '@type': 'ProfilePage', url: DOMINIO + ruta('sobre', L), mainEntity: persona }] });
}

/* ---------- Parte ---------- */
function parte(L) {
  const T = (es, en) => (L === 'es' ? es : en);
  const lista = entradas.filter((e) => e.publicar && (e.proyecto === 'web' || visible(e.proyecto)));
  const cuerpo = `<section class="parte parte--larga">
<header><h1>${T('Parte de relevo', 'Handover notes')}</h1><p>${T('Al cambiar de turno se deja escrito qué se ha hecho y qué falta. Aquí también.', 'At the end of a shift you write down what was done and what is still to do. Same here.')}</p></header>
<ul class="filas">${lista.map((e) => filaParte(e, L, 'h2')).join('')}</ul>
<p>${T('Mis agentes de IA proponen las entradas; yo elijo cuáles se publican.', 'My AI agents suggest the entries; I choose which ones get published.')}</p>
</section>`;
  return pagina(L, 'parte', { titulo: T('Parte de relevo: lo último de cada proyecto | Vidal Domínguez', 'Handover notes: the latest on each project | Vidal Domínguez'), desc: T('Qué ha cambiado y qué falta en Nexus, Tino, NoteShot, APK Explorer, Brújula y Ego.', 'What changed and what is still to do in Nexus, Tino, NoteShot, APK Explorer, Brújula and Ego.'), cuerpo, clase: 'p-parte' });
}

/* ---------- 404 ---------- */
function error() {
  const cuerpo = `<section class="alto alto--dos" style="${ESPACIO.menta}">
<div>
<h1>404</h1>
<p class="lema">Por aquí no hay nada, y Tino está de guardia.</p>
<p lang="en">There is nothing here, and Tino is on duty.</p>
<p class="pro__ir">${boton('/', 'Volver al inicio', 'boton--tinta')}<a class="enlace" href="/en/" lang="en">Home in English</a></p>
</div>
<div class="perdido">${img('zorro-pose6', 'Tino, el zorro, se esconde detrás de su porra luminosa con cara de no saber nada', { prisa: true })}</div>
</section>`;
  return pagina('es', 'error', { titulo: 'Página no encontrada | egodivergente', desc: 'Esta página no existe.', cuerpo, clase: 'p-error' });
}

export const paginas = { tino, noteshot, 'apk-explorer': apk, brujula, nexus, cine, sobre, parte, error };
