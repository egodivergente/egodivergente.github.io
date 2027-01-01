import { abrirFuente, asignar } from "./fuente.js";
import { calcularPeriodos, comparar, leerArchivo, leerResumenes, MEDIDAS, motivoParaNoAnadir, OBJETIVO_DIAS } from "./resumen.js";

const $ = (s) => document.querySelector(s);
const principal = $("#principal");
const entrada = $("#archivo");

const estado = { fuente: null, pacientes: [], paciente: null, periodo: 0, pendiente: null, guardando: false, ejemplo: true };

/** El resumen que Óscar, un paciente inventado, comparte desde la app. */
const EJEMPLO = { archivo: "datos/ejemplo-del-telefono.json", paciente: "brj-demo-4" };

/* ---------- Texto ---------- */

const uno = new Intl.NumberFormat("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const corta = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "short" });
const larga = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long" });
const cuantos = (n, singular, plural) => `${n} ${n === 1 ? singular : plural}`;

function crear(etiqueta, atributos = {}, ...hijos) {
  const svg = ["svg", "g", "path", "circle", "line", "rect", "text"].includes(etiqueta);
  const nodo = svg ? document.createElementNS("http://www.w3.org/2000/svg", etiqueta) : document.createElement(etiqueta);
  for (const [nombre, valor] of Object.entries(atributos)) {
    if (valor === null || valor === false) continue;
    if (nombre.startsWith("on")) nodo.addEventListener(nombre.slice(2), valor);
    else if (nombre.startsWith("--")) nodo.style.setProperty(nombre, valor);
    else nodo.setAttribute(nombre, valor);
  }
  nodo.append(...hijos.flat().filter((h) => h !== null && h !== undefined && h !== false));
  return nodo;
}

/* ---------- Datos ---------- */

function preparar(paciente) {
  paciente.resumenes = leerResumenes(paciente.observaciones);
  paciente.periodos = calcularPeriodos(paciente.resumenes);
  return paciente;
}

function elegir(paciente, periodo = paciente.periodos.length - 1) {
  estado.paciente = paciente;
  estado.periodo = periodo;
  history.replaceState(null, "", `#${encodeURIComponent(paciente.id)}`);
  pintar();
}

async function iniciar() {
  principal.setAttribute("aria-busy", "true");
  try {
    estado.fuente ??= await abrirFuente();
    if (estado.fuente.salir) Object.assign($("#salir"), { action: estado.fuente.salir, hidden: false });
    estado.pacientes = (await estado.fuente.cargar()).map(preparar).sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    const pedido = decodeURIComponent(location.hash.slice(1));
    const inicial = estado.pacientes.find((p) => p.id === pedido) ?? estado.pacientes[0];
    if (inicial) elegir(inicial);
    else principal.replaceChildren(crear("p", { class: "nota" }, "Todavía no hay pacientes."));
  } catch (error) {
    console.error(error);
    principal.replaceChildren(
      crear("div", { class: "fallo", role: "alert" },
        crear("h1", {}, "No se han podido cargar los datos"),
        crear("button", { class: "boton lleno", onclick: iniciar }, "Reintentar")),
    );
  } finally {
    principal.removeAttribute("aria-busy");
  }
}

/* ---------- Pantalla ---------- */

function pintar() {
  const { paciente } = estado;
  $("#pacientes").replaceChildren(...estado.pacientes.map((p) => {
    const ultimo = p.resumenes.at(-1);
    return crear("li", {}, crear("button", { "aria-current": p === paciente && "true", onclick: () => elegir(p) },
      crear("span", { class: "inicial", "aria-hidden": "true" }, p.nombre.slice(0, 1)),
      crear("span", { class: "quien" }, p.nombre, crear("small", {}, ultimo ? corta.format(ultimo.fecha) : "Sin resúmenes"))));
  }));
  const nav = $("nav"), marcado = $("nav [aria-current]");
  nav.scrollLeft += marcado.getBoundingClientRect().left - nav.getBoundingClientRect().left - (nav.clientWidth - marcado.offsetWidth) / 2;
  document.title = `${paciente.nombre} · BRÚJULA`;

  const { periodos } = paciente;
  const elegido = periodos[estado.periodo];
  principal.replaceChildren(...[
    estado.pendiente ? formularioAnadir() : ofrecerEjemplo(),
    crear("div", { class: "cabecera" },
      crear("div", {}, crear("h1", {}, paciente.nombre), crear("p", {}, alcance(paciente.resumenes)), elegido && programa(elegido)),
      crear("button", { class: "boton", onclick: () => entrada.click() }, "Añadir resumen")),
    elegido && cifras(elegido),
    elegido && crear("section", { class: "tarjeta" }, crear("h2", {}, "Media de cada periodo, de 0 a 10"), crear("div", { class: "grafico" }), crear("div", { class: "fechas", role: "group", "aria-label": "Resúmenes" }),
      MEDIDAS.some((m) => periodos.some((p) => dudosa(p.medias[m.clave]))) && crear("p", { class: "nota hueco" }, "Media aproximada")),
    elegido && detalle(elegido),
  ].filter(Boolean));
  dibujar();
}

function alcance(resumenes) {
  if (resumenes.length === 0) return "Sin resúmenes";
  if (resumenes.length === 1) return `1 resumen, del ${larga.format(resumenes[0].fecha)}`;
  return `${resumenes.length} resúmenes, del ${larga.format(resumenes[0].fecha)} al ${larga.format(resumenes.at(-1).fecha)}`;
}

/** Semana y meta: las traen los resúmenes de la app desde la 1.7.0. */
function programa({ semana, meta }) {
  if (semana === null && meta === null) return null;
  return crear("ul", { class: "programa" },
    semana !== null && crear("li", {}, `Semana ${semana} de 12`),
    meta !== null && crear("li", {}, `Meta: ${meta}`));
}

/** Qué hay que saber del periodo antes de leer las cifras, si hay algo. */
function advertencia(i) {
  const p = estado.paciente.periodos[i];
  if (p.reinicio) return "Los registros empiezan de cero en este periodo.";
  if (p.registros <= 0) return "Sin registros nuevos en este periodo.";
  if (i === 0) return "Primer resumen: todavía no hay con qué comparar.";
  return comparar(estado.paciente.periodos, i) ? null : "Primeros registros: todavía no hay con qué comparar.";
}

function cifras(p) {
  const cambios = comparar(estado.paciente.periodos, estado.periodo);
  const mismoMes = p.desde?.getMonth() === p.hasta.getMonth() && p.desde?.getFullYear() === p.hasta.getFullYear();
  const titulo = p.desde && !p.reinicio ? `Del ${mismoMes ? p.desde.getDate() : larga.format(p.desde)} al ${larga.format(p.hasta)}` : `Hasta el ${larga.format(p.hasta)}`;
  const aviso = advertencia(estado.periodo);
  return crear("section", { class: "resumen", "aria-live": "polite" },
    crear("header", {}, crear("h2", {}, titulo), crear("p", { class: "nota" }, [cuantos(p.registros, "registro", "registros"), cuantos(p.pausas, "pausa de calma", "pausas de calma")].join(" · "))),
    crear("ul", { class: "cifras" }, MEDIDAS.map((m) => {
      const media = p.medias[m.clave];
      const cambio = cambios?.find((c) => c.clave === m.clave);
      return crear("li", { class: `tarjeta ${m.clave}` },
        crear("p", { class: "medida" }, m.nombre),
        crear("p", { class: "valor" }, media ? `${dudosa(media) ? "≈" : ""}${uno.format(media.valor)}` : "–"),
        cambio && crear("p", { class: "antes" }, cambio.sentido === "igual" ? "como antes" : `${cambio.sentido === "sube" ? "↑" : "↓"} desde ${uno.format(cambio.antes)}`));
    })),
    aviso && crear("p", { class: "nota" }, aviso));
}

/** Con pocos registros nuevos, el redondeo de la app pesa más de medio punto. */
const dudosa = (media) => media !== null && media.error > 0.5;

/** Sitúa cada fecha en proporción al tiempo, con hueco para poder tocarlas aunque sean seguidas. */
function repartir(tiempos, inicio, fin) {
  const [t0, t1] = [tiempos[0], tiempos.at(-1)];
  if (t0 === t1) return [(inicio + fin) / 2];
  const minimo = Math.min(44, (fin - inicio) / (tiempos.length - 1));
  const xs = tiempos.map((t) => inicio + ((t - t0) / (t1 - t0)) * (fin - inicio));
  for (let i = 1; i < xs.length; i++) xs[i] = Math.max(xs[i], xs[i - 1] + minimo);
  xs[xs.length - 1] = Math.min(xs.at(-1), fin);
  for (let i = xs.length - 2; i >= 0; i--) xs[i] = Math.min(xs[i], xs[i + 1] - minimo);
  return xs;
}

function dibujar() {
  const caja = $(".grafico");
  if (!caja) return;
  const { periodos } = estado.paciente;
  const ancho = Math.max(280, caja.clientWidth);
  const alto = ancho < 560 ? 220 : 280;
  const m = { izq: 24, der: 76, sup: 12, inf: 8 };
  const sangria = ancho < 560 ? 14 : 24;
  const xs = repartir(periodos.map((p) => +p.hasta), m.izq + sangria, ancho - m.der - sangria);
  const y = (v) => m.sup + (1 - v / 10) * (alto - m.sup - m.inf);

  const elegido = periodos[estado.periodo];
  const x1 = xs[estado.periodo];
  const x0 = xs[estado.periodo - 1] ?? Math.max(m.izq, x1 - sangria);
  const svg = crear("svg", { viewBox: `0 0 ${ancho} ${alto}`, role: "img", "aria-label": descripcion(periodos) },
    crear("rect", { class: "banda", x: x0, y: m.sup, width: x1 - x0, height: alto - m.sup - m.inf, rx: 8 }),
    [0, 5, 10].map((v) => crear("g", {},
      crear("line", { class: "rejilla", x1: m.izq, x2: ancho - m.der, y1: y(v), y2: y(v) }),
      crear("text", { x: m.izq - 8, y: y(v) + 4, "text-anchor": "end" }, String(v)))));

  const rotulos = [];
  for (const medida of MEDIDAS) {
    const puntos = periodos.map((p, i) => ({ x: xs[i], media: p.medias[medida.clave], corte: p.reinicio }));
    let trazo = "";
    let unido = false;
    for (const p of puntos) {
      if (!p.media) { unido = false; continue; }
      trazo += `${unido && !p.corte ? "L" : "M"}${p.x} ${y(p.media.valor)}`;
      unido = true;
    }
    const conValor = puntos.filter((p) => p.media);
    svg.append(crear("g", { class: medida.clave }, crear("path", { d: trazo }),
      conValor.map((p) => crear("circle", { cx: p.x, cy: y(p.media.valor), r: 5, class: dudosa(p.media) && "dudoso" }))));
    const ultimo = conValor.at(-1);
    if (ultimo) rotulos.push({ medida, y: y(ultimo.media.valor), valor: ultimo.media.valor });
  }
  // Los rótulos van junto al final de cada línea, sin pisarse ni salirse.
  rotulos.sort((a, b) => a.y - b.y);
  const hueco = 18;
  rotulos.forEach((r, i) => { if (i) r.y = Math.max(r.y, rotulos[i - 1].y + hueco); });
  const sobra = (rotulos.at(-1)?.y ?? 0) - (alto - m.inf);
  if (sobra > 0) {
    rotulos.at(-1).y -= sobra;
    for (let i = rotulos.length - 2; i >= 0; i--) rotulos[i].y = Math.min(rotulos[i].y, rotulos[i + 1].y - hueco);
  }
  const xRotulo = xs.at(-1) + 14;
  for (const r of rotulos) svg.append(crear("g", { class: r.medida.clave }, crear("text", { class: "rotulo", x: xRotulo, y: r.y + 5 }, `${r.medida.nombre} ${uno.format(r.valor)}`)));
  caja.replaceChildren(svg);

  // Si no caben en una línea, el día va encima del mes y cada botón se ajusta a su hueco.
  const separacion = Math.min(...xs.slice(1).map((v, i) => v - xs[i]));
  $(".fechas").classList.toggle("apretadas", separacion < 72);
  $(".fechas").replaceChildren(...periodos.map((p, i) => crear("button", {
    "aria-pressed": String(i === estado.periodo), "--x": `${(xs[i] / ancho) * 100}%`, "--hueco": `${Math.min(separacion, 72)}px`, onclick: () => cambiarPeriodo(i),
  }, corta.format(p.hasta))));
}

function cambiarPeriodo(i) {
  estado.periodo = i;
  pintar();
  document.querySelectorAll(".fechas button")[i]?.focus();
}

function descripcion(periodos) {
  return periodos.map((p) => `${larga.format(p.hasta)}: ` + MEDIDAS.map((m) => `${m.nombre.toLowerCase()} ${p.medias[m.clave] ? uno.format(p.medias[m.clave].valor) : "sin datos"}`).join(", ")).join(". ");
}

function detalle(p) {
  return crear("section", { class: "tarjeta detalle", "aria-live": "polite" }, intensos(p.intensos), avisos(p.avisos), dias(p));
}

function intensos({ total, bajo, cambio }) {
  if (total === 0) return crear("div", {}, crear("h3", {}, "Momentos intensos"), crear("p", { class: "nota" }, "Ninguno con reevaluación."));
  return crear("div", {}, crear("h3", {}, "Momentos intensos"),
    total <= 60 && crear("div", { class: "puntos", "aria-hidden": "true" }, Array.from({ length: total }, (_, i) => crear("i", { class: i < bajo && "si" }))),
    crear("p", {}, `A los 20 minutos, el impulso había bajado en ${bajo} de ${total}.`),
    cambio && crear("p", { class: "nota" }, `Cambio medio: ${signo(cambio.valor)} puntos`));
}

function signo(valor) {
  const texto = uno.format(Math.abs(valor));
  return texto === "0,0" ? texto : `${valor > 0 ? "+" : "−"}${texto}`;
}

function avisos({ total, ...partes }) {
  if (total === 0) return crear("div", {}, crear("h3", {}, "Avisos"), crear("p", { class: "nota" }, "No recibió ninguno."));
  const filas = [["utiles", partes.utiles === 1 ? "le vino bien" : "le vinieron bien", partes.utiles], ["inoportunos", "en mal momento", partes.inoportunos],
    ["repetidos", partes.repetidos === 1 ? "repetido" : "repetidos", partes.repetidos], ["sin-valorar", "sin valorar", partes.sinValorar]].filter(([, , n]) => n > 0);
  return crear("div", {}, crear("h3", {}, `Avisos: ${total}`),
    crear("div", { class: "barra", "aria-hidden": "true" }, filas.map(([clase, , n]) => crear("i", { class: clase, "--n": n }))),
    crear("ul", { class: "leyenda" }, filas.map(([clase, texto, n]) => crear("li", { class: clase }, `${n} ${texto}`))));
}

function dias({ diasPeriodo, dias7, diasInicio }) {
  const medidor = (texto, valor, meta) => valor === null ? [] : [
    crear("p", { class: "fila" }, texto, crear("b", {}, `${valor} %`)),
    crear("div", { class: `medidor${meta ? " meta" : ""}`, "aria-hidden": "true", "--n": `${valor}%`, "--meta": `${meta}%` }, crear("i"))];
  return crear("div", {}, crear("h3", {}, "Días con registro"),
    medidor("En este periodo", diasPeriodo, OBJETIVO_DIAS), medidor("Últimos 7 días", dias7), medidor("Desde el primero", diasInicio, OBJETIVO_DIAS),
    crear("p", { class: "nota" }, `Orientativo: ${OBJETIVO_DIAS} % o más`));
}

/* ---------- Añadir un resumen ---------- */

function formularioAnadir() {
  const { resumen } = estado.pendiente;
  const desdeElAnterior = resumen.periodo?.valores["registros-totales"];
  const lista = crear("select", { "aria-label": "Paciente" }, estado.pacientes.map((p) => crear("option", { value: p.id }, p.nombre)));
  lista.value = estado.pendiente.paciente;
  lista.addEventListener("change", () => { estado.pendiente.paciente = lista.value; });
  return crear("div", { class: "anadir" },
    crear("p", {}, `Resumen del ${larga.format(resumen.fecha)}, ${cuantos(resumen.valores["registros-totales"], "registro", "registros")}${desdeElAnterior === undefined ? "" : ` (${desdeElAnterior} desde el anterior)`}. ¿De quién es?`),
    lista,
    crear("button", { class: "boton lleno", onclick: guardar }, "Guardar"),
    crear("button", { class: "boton", onclick: () => { estado.pendiente = null; pintar(); } }, "Cancelar"));
}

function ofrecerEjemplo() {
  const paciente = estado.ejemplo && estado.pacientes.find((p) => p.id === EJEMPLO.paciente);
  return paciente && crear("div", { class: "anadir" },
    crear("p", {}, `${paciente.nombre} ha compartido su resumen desde el teléfono.`),
    crear("button", { class: "boton lleno", onclick: () => abrirEjemplo(paciente) }, "Abrir el resumen"));
}

async function abrirEjemplo(paciente) {
  try {
    const respuesta = await fetch(EJEMPLO.archivo);
    if (!respuesta.ok) throw new Error("No se ha podido abrir el resumen.");
    estado.pendiente = { ...leerArchivo(await respuesta.text()), paciente: paciente.id, ejemplo: true };
    elegir(paciente);
    $(".anadir .lleno").focus();
    scrollTo({ top: 0 });
  } catch (error) {
    avisar(error.message);
  }
}

async function recibir(archivo) {
  if (!archivo || !estado.paciente) return;
  try {
    estado.pendiente = { ...leerArchivo(await archivo.text()), paciente: estado.paciente.id };
    pintar();
    $(".anadir select").focus();
    scrollTo({ top: 0 });
  } catch (error) {
    avisar(error.message);
  }
}

async function guardar(evento) {
  if (estado.guardando) return;
  const { resumen, observaciones, paciente: id, ejemplo } = estado.pendiente;
  const paciente = estado.pacientes.find((p) => p.id === id);
  const motivo = motivoParaNoAnadir(resumen, paciente.resumenes);
  if (motivo) return avisar(motivo);
  estado.guardando = true;
  evento.currentTarget.disabled = true;
  try {
    const nuevas = asignar(observaciones, id);
    const queda = await estado.fuente.guardar(nuevas);
    paciente.observaciones.push(...nuevas);
    preparar(paciente);
    estado.pendiente = null;
    if (ejemplo) estado.ejemplo = false;
    elegir(paciente, paciente.resumenes.findIndex((r) => +r.fecha === +resumen.fecha));
    avisar(queda ? `Añadido a ${paciente.nombre}.` : `Añadido a ${paciente.nombre} hasta que cierres esta página.`);
  } catch (error) {
    console.error(error);
    pintar();
    avisar("No se ha podido guardar. Inténtalo otra vez.");
  } finally {
    estado.guardando = false;
  }
}

let relojAviso;
function avisar(texto) {
  const aviso = $("#aviso");
  aviso.textContent = texto;
  aviso.classList.add("visible");
  clearTimeout(relojAviso);
  relojAviso = setTimeout(() => aviso.classList.remove("visible"), 5000);
}

entrada.addEventListener("change", () => { recibir(entrada.files[0]); entrada.value = ""; });
addEventListener("dragover", (e) => { e.preventDefault(); document.body.classList.add("soltando"); });
addEventListener("dragleave", (e) => { if (!e.relatedTarget) document.body.classList.remove("soltando"); });
addEventListener("drop", (e) => { e.preventDefault(); document.body.classList.remove("soltando"); recibir(e.dataTransfer.files[0]); });

let anchoAnterior = innerWidth;
addEventListener("resize", () => { if (innerWidth !== anchoAnterior && estado.paciente) { anchoAnterior = innerWidth; dibujar(); } });

iniciar();
