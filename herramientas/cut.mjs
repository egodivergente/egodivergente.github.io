// El editor de Nexus (Cut) rehecho en la web, con un vídeo dentro. Medidas y colores, los de la app; `--u` es su unidad.
// Cada obra trae su montaje. Los cortes salen del propio vídeo: [nombre, segundo en que entra, duración, primera miniatura de la tira].
const OBRAS = {
  noche: {
    titulo: 'Madrid no duerme', arch: 'cut', cartel: 'cut-puente', dura: 11.4583, fps: 24, inicio: 6.35, tiras: 16,
    clips: [['Vela', 0, 0.9583, 0], ['Camisa', 0.9583, 1.3333, 1], ['Baile', 2.2917, 0.8333, 3], ['Puerta', 3.125, 0.75, 4], ['Uniforme', 3.875, 0.3333, 5], ['Mirada', 4.2083, 0.375, 6], ['Saludo', 4.5833, 0.3333, 7], ['Libro', 4.9167, 0.9583, 8], ['Puente', 5.875, 1.8333, 9], ['Lágrima', 7.7083, 1.5, 11], ['Título', 9.2083, 2.25, 13]],
    video: ['Fragmento de «Madrid no duerme», cortometraje de Vidal Domínguez', 'Excerpt from “Madrid no duerme”, a short film by Vidal Domínguez'],
    pie: ['Recreación de Cut, el editor de Nexus, con un fragmento de mi corto «Madrid no duerme». Arrastra la línea de tiempo; para oírlo, toca A1.', 'A recreation of Cut, the Nexus editor, with an excerpt from my short film “Madrid no duerme”. Drag the timeline; tap A1 to hear it.'],
  },
  madrid36: {
    titulo: 'Madrid, 1936', arch: 'cut-1936', cartel: 'cut-1936-cartel', dura: 12, fps: 25, inicio: 5.68, tiras: 16,
    clips: [['Puerto', 0, 1.28, 0], ['Barco', 1.28, 1.08, 2], ['Mercado', 2.36, 0.8, 4], ['Carta', 3.16, 0.72, 5], ['La Boca', 3.88, 0.88, 6], ['Cusco', 4.76, 0.88, 7], ['Valparaíso', 5.64, 1, 8], ['Oso', 6.64, 1.2, 9], ['Abrazo', 7.84, 2, 11], ['Título', 9.84, 2.16, 13]],
    audio: [['Música', 0, 12, 0]],
    video: ['Planos de «Madrid, 1936», cortometraje de animación de Vidal Domínguez', 'Shots from “Madrid, 1936”, an animated short film by Vidal Domínguez'],
    pie: ['Recreación de Cut, el editor de Nexus, con planos de mi corto «Madrid, 1936». Arrastra la línea de tiempo; para oírlo, toca A1.', 'A recreation of Cut, the Nexus editor, with shots from my short film “Madrid, 1936”. Drag the timeline; tap A1 to hear it.'],
  },
};

const TRAZOS = {
  volver: 'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z',
  deshacer: 'M12.5 8c-2.65 0-5.05.99-6.9 2.6L2 7v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78C21.08 11.03 17.15 8 12.5 8z',
  rehacer: 'M18.4 10.6C16.55 8.99 14.15 8 11.5 8c-4.65 0-8.58 3.03-9.96 7.22L3.9 16c1.05-3.19 4.05-5.5 7.6-5.5 1.95 0 3.73.72 5.12 1.88L13 16h9V7z',
  ajustes: 'M3 17v2h6v-2zM3 5v2h10V5zm10 16v-2h8v-2h-8v-2h-2v6zM7 9v2H3v2h4v2h2V9zm14 4v-2H11v2zm-6-4h2V7h4V5h-4V3h-2z',
  antes: 'M6 6h2v12H6zm3.5 6 8.5 6V6z',
  sigue: 'M8 5v14l11-7z',
  para: 'M6 19h4V5H6zm8-14v14h4V5z',
  despues: 'm6 18 8.5-6L6 6zM16 6v12h2V6z',
  todo: 'M17 4h3c1.1 0 2 .9 2 2v2h-2V6h-3zM4 8V6h3V4H4c-1.1 0-2 .9-2 2v2zm16 8v2h-3v2h3c1.1 0 2-.9 2-2v-2zM7 18H4v-2H2v2c0 1.1.9 2 2 2h3zM18 8H6v8h12z',
  grande: 'M7 14H5v5h5v-2H7zm-2-4h2V7h3V5H5zm12 7h-3v2h5v-5h-2zM14 5v2h3v3h2V5z',
  mudo: 'M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a9 9 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9zM12 4 9.91 6.09 12 8.18z',
  suena: 'M3 9v6h4l5 5V4L7 9zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05A4.5 4.5 0 0 0 16.5 12zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z',
};
export const icono = (n, clase = '') => `<svg viewBox="0 0 24 24" aria-hidden="true"${clase ? ` class="${clase}"` : ''}><path d="${TRAZOS[n]}"/></svg>`;
const mmss = (s) => `00:${String(Math.floor(s)).padStart(2, '0')}`;

export function cut(L, obra) {
  const O = OBRAS[obra], T = (es, en) => (L === 'es' ? es : en), audio = O.audio || O.clips.map(([, ...c]) => ['', ...c]);
  const tramos = (clips) => clips.map(([nombre, i, d, s], n) => `<i class="cut__clip" style="--n:${n};--i:${i};--d:${d};--s:${s}"><b>${nombre}</b></i>`).join('');
  const regla = Array.from({ length: 21 }, (_, s) => `<b style="--i:${s}">${mmss(s)}</b>`).join('');
  return `<figure class="cut" data-cut data-dura="${O.dura}" data-fps="${O.fps}" data-t="${O.inicio}" style="--dura:${O.dura};--tiras:${O.tiras};--tira:url(/assets/web/img/${O.arch}-tira.webp);--onda:url(/assets/web/img/${O.arch}-onda.webp)">
<div class="cut__mesa">
<canvas class="cut__luz" width="32" height="18" aria-hidden="true"></canvas>
<div class="cut__visor">
<div class="cut__cab" aria-hidden="true">${icono('volver')}<p><b>${O.titulo}</b><small>16:9 · ${mmss(O.dura)} · ${O.clips.length + audio.length} clips</small></p><span>${icono('deshacer', 'flojo')}${icono('rehacer', 'flojo')}${icono('ajustes')}</span><em>Exportar</em></div>
<video muted loop playsinline preload="none" width="1280" height="720" poster="/assets/web/img/${O.cartel}.webp" data-src="/assets/web/video/${O.arch}.mp4" data-movil="/assets/web/video/${O.arch}-movil.mp4" aria-label="${T(...O.video)}"></video>
<div class="cut__mandos">
<p class="cut__reloj" aria-hidden="true"><b>${mmss(O.inicio)}</b><i>·${String(Math.floor(O.inicio * O.fps + 0.01) % O.fps).padStart(2, '0')}</i><s> / ${mmss(O.dura)}</s></p>
<div><button type="button" data-paso="-1" aria-label="${T('Fotograma anterior', 'Previous frame')}">${icono('antes')}</button><button type="button" class="cut__play" aria-label="${T('Reproducir', 'Play')}" data-sigue="${T('Reproducir', 'Play')}" data-pausa="${T('Pausar', 'Pause')}">${icono('sigue', 'si')}${icono('para', 'no')}</button><button type="button" data-paso="1" aria-label="${T('Fotograma siguiente', 'Next frame')}">${icono('despues')}</button></div>
<div><button type="button" data-todo aria-pressed="false" aria-label="${T('Ver todo el montaje', 'Fit the whole edit')}">${icono('todo')}</button><button type="button" data-grande aria-label="${T('Pantalla completa', 'Full screen')}">${icono('grande')}</button></div>
</div>
</div>
<div class="cut__pistas">
<div class="cut__nombres"><span>V2</span><span>V1</span><button type="button" data-suena aria-pressed="false" aria-label="${T('Oír la pista A1', 'Hear track A1')}">A1${icono('mudo', 'no')}${icono('suena', 'si')}</button><span>A2</span></div>
<div class="cut__linea" role="slider" tabindex="0" aria-label="${T('Cabezal de la línea de tiempo', 'Timeline playhead')}" aria-valuemin="0" aria-valuemax="${O.dura}" aria-valuenow="${O.inicio}" aria-valuetext="${mmss(O.inicio)}">
<div class="cut__pista" style="transform:translate3d(${(-O.inicio / O.dura * 100).toFixed(3)}%,0,0)" aria-hidden="true"><div class="cut__regla">${regla}</div><div class="cut__v1">${tramos(O.clips)}</div><div class="cut__a1">${tramos(audio)}</div></div>
<i class="cut__cabezal" aria-hidden="true"></i>
</div>
</div>
</div>
<figcaption>${T(...O.pie)}</figcaption>
</figure>`;
}
