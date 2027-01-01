// Lee los resúmenes de BRÚJULA en FHIR y calcula qué pasó entre uno y el siguiente.
// Sin pantalla ni red, para poder probarlo.

export const SISTEMA = "http://example.org/fhir/brujula/CodeSystem/resumen-pactado";

/** Medias de 0 a 10 que se dibujan. El orden es el de la leyenda. */
export const MEDIDAS = [
  { codigo: "impulso-medio", clave: "impulso", nombre: "Impulso" },
  { codigo: "margen-medio", clave: "margen", nombre: "Margen" },
  { codigo: "animo-medio", clave: "animo", nombre: "Ánimo" },
];

/** Objetivo exploratorio de días con registro (Adherence.kt). Orienta, no puntúa. */
export const OBJETIVO_DIAS = 70;

const OBLIGATORIOS = ["registros-totales", ...MEDIDAS.map((m) => m.codigo)];
/** La app redondea sus medias a una décima: cada una puede desviarse hasta media décima. */
const REDONDEO = 0.05;
/** Por debajo de medio punto no se habla de cambio. */
const CAMBIO_MINIMO = 0.5;

function codigoDe(observacion) {
  const codigos = observacion.code?.coding;
  return (Array.isArray(codigos) ? codigos : []).find((c) => c?.system === SISTEMA)?.code ?? null;
}

const mismoDia = (a, b) => a.toDateString() === b.toDateString();

/** Una cuenta o una media creíble: fuera de aquí, el archivo está dañado. */
export const esValor = (valor) => Number.isFinite(valor) && Math.abs(valor) <= 100_000;

function valorDe(observacion) {
  const valor = observacion.valueInteger ?? observacion.valueQuantity?.value;
  return esValor(valor) ? valor : null;
}

/**
 * Agrupa las observaciones por fecha: todas las de un mismo resumen comparten la suya. Las que
 * cuentan solo desde el resumen anterior traen un periodo, que acaba en esa misma fecha.
 */
export function leerResumenes(observaciones) {
  const porFecha = new Map();
  for (const o of observaciones) {
    const codigo = codigoDe(o);
    if (codigo === null) continue;
    const delPeriodo = o.effectivePeriod !== undefined;
    const instante = Date.parse(delPeriodo ? o.effectivePeriod?.end : o.effectiveDateTime);
    const desde = delPeriodo ? Date.parse(o.effectivePeriod?.start) : null;
    const meta = codigo === "meta" && !delPeriodo && typeof o.valueString === "string" ? o.valueString : null;
    const primero = codigo === "primer-registro" && !delPeriodo ? Date.parse(o.valueDateTime) : NaN;
    const valor = valorDe(o);
    if (valor === null && meta === null && Number.isNaN(primero)) continue;
    if (Number.isNaN(instante) || (delPeriodo && !(desde <= instante))) continue;
    if (!porFecha.has(instante)) porFecha.set(instante, { fecha: new Date(instante), valores: {} });
    const resumen = porFecha.get(instante);
    if (meta !== null) resumen.meta = meta;
    else if (!Number.isNaN(primero)) resumen.primero = new Date(primero);
    else if (delPeriodo) (resumen.periodo ??= { desde: new Date(desde), valores: {} }).valores[codigo] = valor;
    else resumen.valores[codigo] = valor;
  }
  const completos = [...porFecha.values()]
    .filter((r) => OBLIGATORIOS.every((c) => c in r.valores))
    .sort((a, b) => a.fecha - b.fecha);
  // Compartir dos veces el mismo día es la misma consulta: vale el último.
  return completos.filter((r, i) => !(completos[i + 1] && mismoDia(r.fecha, completos[i + 1].fecha)));
}

/** Comprueba un archivo compartido desde el teléfono y devuelve sus observaciones. */
export function leerArchivo(texto) {
  let bundle;
  try {
    bundle = JSON.parse(texto);
  } catch {
    throw new Error("El archivo no es un resumen de BRÚJULA en FHIR.");
  }
  const observaciones = (Array.isArray(bundle?.entry) ? bundle.entry : [])
    .map((e) => e?.resource)
    .filter((r) => r?.resourceType === "Observation");
  const resumenes = leerResumenes(observaciones);
  if (bundle?.resourceType !== "Bundle" || resumenes.length === 0) {
    throw new Error("El archivo no es un resumen de BRÚJULA en FHIR.");
  }
  if (resumenes.length > 1) throw new Error("El archivo trae varios resúmenes. Añádelos de uno en uno.");
  return { resumen: resumenes[0], observaciones: observaciones.filter((o) => codigoDe(o) !== null) };
}

/** Por qué un resumen no puede ser de esta persona, o null si encaja. */
export function motivoParaNoAnadir(resumen, anteriores) {
  if (anteriores.some((r) => +r.fecha === +resumen.fecha)) return "Ese resumen ya está guardado.";
  if (anteriores.some((r) => r.fecha > resumen.fecha && mismoDia(r.fecha, resumen.fecha))) return "Ya hay un resumen posterior de ese día.";
  return null;
}

const SUMAS = [
  "registros-totales", "pausas-de-calma", "reevaluaciones", "reevaluaciones-con-menos-impulso",
  "avisos-recibidos", "avisos-utiles", "avisos-inoportunos", "avisos-repetidos",
];

/**
 * Desde la 1.7.0 la app cuenta ella lo ocurrido desde el resumen anterior. Vale si ese resumen
 * es el que aquí va justo antes (o no hay ninguno): si falta uno por medio, sus cifras solo
 * cubren una parte y hay que restar.
 */
function periodoDeLaApp(actual, previo) {
  const periodo = actual.periodo;
  const registros = periodo?.valores["registros-totales"];
  if (registros === undefined || (registros > 0 && !MEDIDAS.every((m) => m.codigo in periodo.valores))) return null;
  return previo === null || mismoDia(periodo.desde, previo.fecha) ? periodo : null;
}

/**
 * ¿Borró sus datos entre un resumen y el otro? Restarlos daría cifras falsas. Lo dicen una
 * cuenta que baja, otra fecha de primer registro y, en archivos antiguos que no la traen,
 * una resta imposible: mismos registros con otra media, o una media fuera de la escala.
 */
function empezoDeNuevo(actual, previo) {
  if (SUMAS.some((c) => (actual.valores[c] ?? 0) < (previo.valores[c] ?? 0))) return true;
  if (!(previo.valores["registros-totales"] > 0)) return false;
  if (actual.primero) return previo.primero ? +actual.primero !== +previo.primero : actual.primero > previo.fecha;
  const [n, antes] = [actual.valores["registros-totales"], previo.valores["registros-totales"]];
  return MEDIDAS.some(({ codigo }) => {
    const suma = actual.valores[codigo] * n - previo.valores[codigo] * antes;
    const margen = REDONDEO * (n + antes) + 1e-9;
    return suma < -margen || suma > 10 * (n - antes) + margen;
  });
}

/**
 * Lo demás que exporta la app va acumulado desde el primer día. Si no trae las cifras del
 * periodo, aquí se resta el resumen anterior: la media del periodo es
 * (media₂ × registros₂ − media₁ × registros₁) ÷ (registros₂ − registros₁).
 *
 * Si la persona borró sus datos y empezó de nuevo, no se resta nada.
 */
export function calcularPeriodos(resumenes) {
  return resumenes.map((actual, i) => {
    const previo = resumenes[i - 1] ?? null;
    const reinicio = previo !== null && empezoDeNuevo(actual, previo);
    const contado = reinicio ? null : periodoDeLaApp(actual, previo);
    const valores = contado ? contado.valores : actual.valores;
    const base = contado || previo === null || reinicio ? {} : previo.valores;
    const cuenta = (codigo) => (valores[codigo] ?? 0) - (base[codigo] ?? 0);

    const periodo = {
      desde: contado ? contado.desde : previo?.fecha ?? null,
      hasta: actual.fecha,
      reinicio,
      registros: cuenta("registros-totales"),
      pausas: cuenta("pausas-de-calma"),
      diasPeriodo: contado?.valores["dias-con-registro"] ?? null,
      dias7: actual.valores["dias-con-registro-7d"] ?? null,
      diasInicio: actual.valores["dias-con-registro-desde-inicio"] ?? null,
      semana: actual.valores["semana-programa"] ?? null,
      meta: actual.meta ?? null,
      medias: {},
      intensos: {
        total: cuenta("reevaluaciones"),
        bajo: cuenta("reevaluaciones-con-menos-impulso"),
        cambio: mediaDelPeriodo("cambio-impulso-tras-momento-intenso", "reevaluaciones", valores, base, -10),
      },
      avisos: {
        total: cuenta("avisos-recibidos"),
        utiles: cuenta("avisos-utiles"),
        inoportunos: cuenta("avisos-inoportunos"),
        repetidos: cuenta("avisos-repetidos"),
      },
    };
    const { total, utiles, inoportunos, repetidos } = periodo.avisos;
    periodo.avisos.sinValorar = Math.max(0, total - utiles - inoportunos - repetidos);
    for (const m of MEDIDAS) {
      periodo.medias[m.clave] = mediaDelPeriodo(m.codigo, "registros-totales", valores, base, 0);
    }
    return periodo;
  });
}

/** { valor, error } del periodo, o null si no hubo nada que promediar. */
function mediaDelPeriodo(codigo, codigoCuenta, actual, base, minimo) {
  if (!(codigo in actual)) return null;
  const n = actual[codigoCuenta] ?? 0;
  const antes = codigo in base ? base[codigoCuenta] ?? 0 : 0;
  if (n - antes <= 0) return null;
  const valor = (actual[codigo] * n - (base[codigo] ?? 0) * antes) / (n - antes);
  return {
    valor: Math.min(10, Math.max(minimo, valor)),
    error: (REDONDEO * (n + antes)) / (n - antes),
  };
}

/**
 * Qué cambió respecto al último periodo con registros, que casi siempre es el anterior.
 * Nulo si no hay registros ahora o no hay con qué comparar.
 */
export function comparar(periodos, i) {
  if (periodos[i].registros <= 0 || periodos[i].reinicio) return null;
  let previo = i - 1;
  while (previo >= 0 && periodos[previo].registros <= 0 && !periodos[previo].reinicio) previo--;
  if (previo < 0 || periodos[previo].registros <= 0) return null;
  return MEDIDAS.filter((m) => periodos[previo].medias[m.clave] && periodos[i].medias[m.clave]).map((m) => {
    const antes = periodos[previo].medias[m.clave];
    const ahora = periodos[i].medias[m.clave];
    const diferencia = ahora.valor - antes.valor;
    const claro = Math.abs(diferencia) >= Math.max(CAMBIO_MINIMO, antes.error + ahora.error);
    return { ...m, antes: antes.valor, ahora: ahora.valor, sentido: !claro ? "igual" : diferencia > 0 ? "sube" : "baja" };
  });
}
