// Fondo claro u oscuro, recordado en este navegador. Se carga antes que los estilos para
// que no parpadee. Sin elección, manda el sistema.
const CLAVE = "brujula-fondo";
const raiz = document.documentElement;
const sistemaOscuro = matchMedia("(prefers-color-scheme: dark)");

try {
  const elegido = localStorage.getItem(CLAVE);
  if (elegido === "claro" || elegido === "oscuro") raiz.dataset.fondo = elegido;
} catch { /* Sin almacenamiento: se queda el del sistema. */ }

function marcar() {
  const actual = raiz.dataset.fondo ?? (sistemaOscuro.matches ? "oscuro" : "claro");
  for (const boton of document.querySelectorAll(".fondo button")) boton.setAttribute("aria-pressed", String(boton.value === actual));
}

addEventListener("click", (evento) => {
  const boton = evento.target.closest?.(".fondo button");
  if (!boton) return;
  raiz.dataset.fondo = boton.value;
  try { localStorage.setItem(CLAVE, boton.value); } catch { /* Vale para esta visita. */ }
  marcar();
});
addEventListener("DOMContentLoaded", marcar);
sistemaOscuro.addEventListener("change", marcar);
