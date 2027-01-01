# egodivergente.com

Web personal de Vidal Domínguez, en español y en inglés: [egodivergente.com](https://egodivergente.com/).

HTML, CSS y JavaScript sin frameworks ni dependencias. GitHub Pages publica lo que hay en `main`.

## Cambiar algo

1. Edita `contenido/`.
2. Ejecuta `node herramientas/construir.mjs` (Node 22 o posterior). Reescribe las páginas y el mapa del sitio.
3. Míralo en local con `python3 -m http.server 8000` y súbelo.

| Archivo | Para qué |
| --- | --- |
| `contenido/proyectos.json` | Qué proyectos se ven, su estado y su versión. Con `"publicar": false` desaparecen de la portada, del pie y del mapa del sitio |
| `contenido/inicio.mjs`, `contenido/paginas.mjs` | Los textos y la composición de cada página |
| `assets/web/` | Estilos, movimiento, demostraciones, fuentes, imágenes y vídeos |

Este repositorio es público: un proyecto oculto no sale en la web, pero aquí se puede leer. No escribas nada que no pueda leer cualquiera.

No edites los `index.html` a mano: se generan. Son excepción `noteshot/privacidad/`, `apk-explorer/privacidad/`, `portfolio/` y `brujula/panel/`, que es el panel de consulta de Brújula con pacientes inventados.

## Versiones

La acción `Versiones nuevas` mira cada lunes si NoteShot o APK Explorer han publicado versión. Si la hay, prepara la rama `propuesta/versiones` y abre un aviso; nunca escribe en `main`. Los proyectos privados no se consultan: su versión se cambia a mano en `contenido/proyectos.json`.

## La marca

`node herramientas/marca.mjs` dibuja los bordes y los subrayados. `node herramientas/social.mjs` prepara las imágenes que se ven al compartir un enlace.

Fuentes: [Schibsted Grotesk](https://fonts.google.com/specimen/Schibsted+Grotesk) y [Reenie Beanie](https://fonts.google.com/specimen/Reenie+Beanie), con licencia OFL.
