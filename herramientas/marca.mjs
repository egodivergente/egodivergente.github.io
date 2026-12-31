// Dibuja las piezas de marca que se guardan como archivo: logo, icono, subrayados y bordes de sección.
// Solo hace falta volver a ejecutarlo si cambia el dibujo: node herramientas/marca.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { brocha, borde } from './trazos.mjs';

const dir = new URL('../assets/web/img/', import.meta.url);
const guarda = (n, s) => { writeFileSync(new URL(n, dir), s); console.log(n, (s.length / 1024).toFixed(1) + ' KB'); };
const NARANJA = '#ff6a00', TURQUESA = '#0f9ea8', TINTA = '#17110d';

const origen = process.argv[2];
if (origen && existsSync(origen)) {
  const t = JSON.parse(readFileSync(origen, 'utf8'));
  const logo = (letras, alto) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1257 ${alto}"><path fill="${NARANJA}" d="${t.naranja}"/><path fill="${TURQUESA}" d="${t.turquesa}"/><path fill="${letras}" fill-rule="evenodd" d="${t.letras}"/></svg>`;
  guarda('logo.svg', logo(TINTA, 280));
  guarda('logo-claro.svg', logo('#fffefc', 280));
}

const raya = (color, semilla, curva, ancho, o = {}) => {
  const { d } = brocha({ curva, ancho, semilla, cerdas: 15, pasos: 16, afila: 0.6, seco: 0.28, ...o });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 60" preserveAspectRatio="none"><path fill="${color}" d="${d}"/></svg>`;
};
guarda('raya-naranja.svg', raya(NARANJA, 7, [[4, 40], [160, 22], [380, 24], [596, 20]], 34));
guarda('raya-turquesa.svg', raya(TURQUESA, 21, [[4, 30], [180, 44], [400, 20], [596, 32]], 32));
[4, 11, 29].forEach((s, i) => guarda(`borde-${i + 1}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 62" preserveAspectRatio="none"><path d="${borde(s, 60)}"/></svg>`));

// Icono: los dos trazos del logo sobre tinta.
const a = brocha({ curva: [[6, 44], [20, 28], [38, 20], [59, 15]], ancho: 21, semilla: 5, cerdas: 9, pasos: 12, afila: 0.5, seco: 0.16 }).d;
const b = brocha({ curva: [[21, 54], [32, 46], [44, 42], [58, 40]], ancho: 12, semilla: 9, cerdas: 6, pasos: 10, afila: 0.45, seco: 0.14 }).d;
const icono = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${TINTA}"/><path fill="${NARANJA}" d="${a}"/><path fill="${TURQUESA}" d="${b}"/></svg>`;
writeFileSync(new URL('../icon.svg', import.meta.url), icono); console.log('icon.svg', (icono.length / 1024).toFixed(1) + ' KB');
