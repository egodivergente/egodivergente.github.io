// De dónde salen los datos: un servidor FHIR, o el archivo de muestra si no hay servidor.

export const PRUEBA = { system: "http://terminology.hl7.org/CodeSystem/v3-ActReason", code: "HTEST", display: "test health data" };

/** config.json: { "fhir": "<dirección del servidor>" } o { "fhir": null }. Con sesión, también "salir". */
export async function abrirFuente() {
  const config = await pedir("config.json");
  return { ...(config.fhir ? servidor(config.fhir) : muestra()), salir: config.salir };
}

async function pedir(url, opciones) {
  const respuesta = await fetch(url, opciones);
  if (respuesta.status === 401) location.assign("/entrar");
  if (!respuesta.ok) throw new Error(`${respuesta.status} en ${url}`);
  return respuesta.json();
}

function ordenar(recursos) {
  const pacientes = recursos
    .filter((r) => r.resourceType === "Patient")
    .map((p) => ({ id: p.id, nombre: p.name?.[0]?.text ?? p.id, observaciones: [] }));
  const porId = new Map(pacientes.map((p) => [`Patient/${p.id}`, p]));
  for (const r of recursos) {
    if (r.resourceType === "Observation") porId.get(r.subject?.reference)?.observaciones.push(r);
  }
  return pacientes;
}

function muestra() {
  return {
    cargar: async () => ordenar((await pedir("datos/pacientes.json")).entry.map((e) => e.resource)),
    guardar: async () => false,
  };
}

function servidor(direccion) {
  const raiz = new URL(direccion.replace(/\/?$/, "/"), location.href);
  const cabeceras = { Accept: "application/fhir+json" };

  async function buscar(consulta) {
    const recursos = [];
    let siguiente = new URL(consulta, raiz);
    while (siguiente) {
      const pagina = await pedir(siguiente, { headers: cabeceras });
      recursos.push(...(pagina.entry ?? []).map((e) => e.resource));
      const enlace = pagina.link?.find((l) => l.relation === "next")?.url;
      siguiente = enlace ? new URL(enlace, raiz) : null;
      // La página siguiente la dicta el servidor: nunca salir de él.
      if (siguiente && siguiente.origin !== raiz.origin) throw new Error("El servidor apunta a otro sitio.");
    }
    return recursos;
  }

  return {
    cargar: async () => {
      const [pacientes, observaciones] = await Promise.all([
        buscar("Patient?_tag=HTEST&_count=100"),
        buscar("Observation?_tag=HTEST&_count=100"),
      ]);
      return ordenar([...pacientes, ...observaciones]);
    },
    /** Todo o nada: un resumen a medias daría medias falsas. Devuelve si queda guardado. */
    guardar: async (observaciones) => {
      await pedir(raiz, {
        method: "POST",
        headers: { ...cabeceras, "Content-Type": "application/fhir+json" },
        body: JSON.stringify({
          resourceType: "Bundle",
          type: "transaction",
          entry: observaciones.map((o) => ({
            fullUrl: `urn:uuid:${crypto.randomUUID()}`,
            resource: o,
            request: { method: "POST", url: "Observation" },
          })),
        }),
      });
      return true;
    },
  };
}

/** El teléfono no sabe de quién es el resumen; la consulta sí. */
export function asignar(observaciones, idPaciente) {
  return observaciones.map(({ id, ...o }) => ({ ...o, meta: { tag: [PRUEBA] }, subject: { reference: `Patient/${idPaciente}` } }));
}
