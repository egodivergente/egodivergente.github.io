// Escribe una plantilla HTML de 1200x630 por página para sacar de ella la imagen que se ve al compartir el enlace.
// 1) node herramientas/social.mjs   (crea _social/*.html)
// 2) sirve la carpeta del repositorio y fotografía cada plantilla a 1200x630 en assets/web/og/<nombre>.jpg
import { mkdirSync, writeFileSync } from 'node:fs';
import { RAIZ } from './piezas.mjs';

const P = '/assets/web/img/';
const TARJETAS = {
  inicio: { f: '#ff6a00', t: ['Soy enfermero. Cuando algo me estorba, hago una app.', 'I’m a nurse. When something gets in my way, I build an app.'], p: ['Vidal Domínguez', 'Vidal Domínguez'], cara: P + 'retrato-900.webp' },
  tino: { f: '#070b26', c: '#fffefc', t: ['Pides librar un día y te busca quién te lo cubre.', 'Ask for a day off and it finds someone to cover you.'], fondo: P + 'tino-noche-1600.webp', bajo: true },
  noteshot: { f: '#f3eee9', h: 'NoteShot', p: ['Señala en la pantalla qué hay que cambiar y pásaselo a quien lo arregla.', 'Point at the screen, say what should change and pass it to whoever fixes it.'], m: [P + 'noteshot-captura', P + 'noteshot-nota'], ing: true },
  'apk-explorer': { f: '#0f9ea8', h: 'APK Explorer', p: ['Recorre una app pantalla a pantalla y guarda cada una.', 'Walks through an app screen by screen and saves each one.'], m: [P + 'apk-explorar', P + 'apk-galeria'], ing: true },
  brujula: { f: '#0b1f27', c: '#f1ece2', h: ['Brújula', 'Brújula'], p: ['Ayuda en el momento difícil, con reglas que se pueden leer.', 'Help at the hard moment, with rules anyone can read.'], m: [P + 'brujula-home', P + 'brujula-support'] },
  nexus: { f: '#0c1220', c: '#f4f6fb', h: 'Nexus', p: ['Del guion al vídeo montado, en el móvil y en el ordenador.', 'From script to finished video, on phone and computer.'], m: ['/assets/img/m-lanzadera', '/assets/img/m-storyboard'] },
  cine: { f: '#100c0a', c: '#fffefc', h: 'Madrid, 1936', p: ['Mejor película de animación. I Festival Sin Cámara, 2026.', 'Best animated film. 1st Sin Cámara Festival, 2026.'], fondo: P + 'cartel-madrid.webp', bajo: true },
  sobre: { f: '#0f9ea8', t: ['Diez años de enfermero. Ahora, además, hago las herramientas que me faltaban.', 'Ten years a nurse. Now I also build the tools I was missing.'], p: ['Vidal Domínguez', 'Vidal Domínguez'], cara: P + 'retrato-900.webp' },
  parte: { f: '#fffefc', h: ['Parte de relevo', 'Handover notes'], p: ['Qué ha cambiado en cada proyecto y qué queda pendiente.', 'What has changed in each project and what is still pending.'], raya: true },
};
const pon = (x, i) => (Array.isArray(x) ? x[i] : x);
const dir = new URL('_social/', RAIZ);
mkdirSync(dir, { recursive: true });
for (const [n, k] of Object.entries(TARJETAS)) ['es', 'en'].forEach((L, i) => {
  const claro = k.c ? '-claro' : '';
  const s = k.ing && L === 'en' ? '-en' : '';
  writeFileSync(new URL(`${n}-${L}.html`, dir), `<!doctype html><html lang="${L}"><meta charset="utf-8"><link rel="stylesheet" href="/assets/web/web.css"><style>
html,body{width:1200px;height:630px;overflow:hidden;background:${k.f};color:${k.c ?? '#17110d'}}
.o{position:relative;width:1200px;height:630px;overflow:hidden}
.o .fondo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:${n === 'tino' ? '50% 30%' : '50% 40%'}}
.o .velo{position:absolute;inset:0;background:linear-gradient(transparent 38%,rgba(9,7,14,.86))}
.o .t{position:absolute;left:64px;top:${k.bajo ? 'auto' : '64px'};bottom:${k.bajo ? '56px' : 'auto'};width:${k.bajo ? '1000px' : k.cara ? '650px' : '590px'}}
.o h1{font-size:${k.h ? (k.bajo ? 104 : 108) : k.bajo ? 60 : 76}px;letter-spacing:-.05em;line-height:.93}
.o p{font-size:34px;line-height:1.25;max-width:${k.m ? '490px' : 'none'};font-weight:600;letter-spacing:-.02em;margin-top:26px}
.o .l{position:absolute;left:64px;bottom:52px;width:250px}
.o .cara{position:absolute;right:-24px;bottom:-88px;height:650px;width:auto}
.o .m{position:absolute;width:264px;border:8px solid #0d0b0a;border-radius:42px;overflow:hidden;box-shadow:0 22px 50px rgba(0,0,0,.3);background:#0d0b0a}
.o .m img{width:100%}
.o .m1{right:350px;top:120px}.o .m2{right:64px;top:54px}
.o .r{position:absolute;left:50px;right:50px;top:392px;height:90px;width:1100px}
</style><body><div class="o">${k.fondo ? `<img class="fondo" src="${k.fondo}">${k.bajo ? '<i class="velo"></i>' : ''}` : ''}${k.cara ? `<img class="cara" src="${k.cara}">` : ''}${(k.m ?? []).map((m, j) => `<div class="m m${j + 1}"><img src="${m}${s}.webp"></div>`).join('')}<div class="t"><h1>${pon(k.h ?? k.t, i)}</h1>${k.p ? `<p>${pon(k.p, i)}</p>` : ''}</div>${k.raya ? `<img class="r" src="${P}raya-naranja.svg">` : ''}${k.bajo ? '' : `<img class="l" src="${P}logo${claro}.svg">`}</div>`);
});
console.log(Object.keys(TARJETAS).length * 2, 'plantillas en _social/');
