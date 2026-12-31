// Mira la última versión publicada de cada proyecto con repositorio público y la apunta en contenido/.
// La novedad entra con "publicar": false: sale en la web cuando alguien la lee, la escribe bien y la pasa a true.
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';

const archivo = (n) => new URL(`../contenido/${n}`, import.meta.url);
let proyectos = readFileSync(archivo('proyectos.json'), 'utf8');
let parte = readFileSync(archivo('parte.json'), 'utf8');
const cambios = [];

for (const p of JSON.parse(proyectos).proyectos.filter((x) => x.repo)) {
  const r = await fetch(`https://api.github.com/repos/${p.repo}/releases/latest`, {
    headers: { accept: 'application/vnd.github+json', ...(process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}) },
  });
  if (!r.ok) throw new Error(`${p.repo}: ${r.status}`);
  const { tag_name, published_at } = await r.json();
  const version = tag_name.replace(/^v/, ''), fecha = published_at.slice(0, 10);
  if (!/^\d+(\.\d+)+$/.test(version) || version === p.version) continue;

  const linea = proyectos.split('\n').find((l) => l.includes(`"id": "${p.id}"`));
  proyectos = proyectos.replace(linea, linea.replace(`"version": "${p.version}"`, `"version": "${version}"`).replace(`"fecha": "${p.fecha}"`, `"fecha": "${fecha}"`));
  parte = parte.replace('"entradas": [\n', `"entradas": [\n    { "fecha": "${fecha}", "proyecto": "${p.id}", "publicar": false,\n      "es": { "hecho": "${p.nombre} ${version}." },\n      "en": { "hecho": "${p.nombre} ${version}." } },\n`);
  cambios.push(`${p.nombre} ${version}`);
}
JSON.parse(proyectos); JSON.parse(parte);
if (cambios.length) { writeFileSync(archivo('proyectos.json'), proyectos); writeFileSync(archivo('parte.json'), parte); }
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `cambios=${cambios.join(', ')}\n`);
console.log(cambios.length ? cambios.join('\n') : 'Todo al día');
