// Mide la BÚSQUEDA de tu chatbot con las preguntas de preguntas.json. Uso: npm run evaluar
// Dentro: la página esperada debe aparecer entre los 4 primeros resultados. Fuera: no debe salir ningún resultado.
import { readFileSync } from "node:fs";
import { cargarTrozos } from "./lib/cargar.js";
import { crearIndice, buscar } from "./lib/buscar.js";

const { dentro, fuera } = JSON.parse(readFileSync("preguntas.json", "utf8"));
const indice = crearIndice(cargarTrozos());
let kDentro = 0, kFuera = 0;
for (const { pregunta, debe_aparecer } of dentro) {
  const r = buscar(indice, pregunta, 4).map((x) => x.t.url);
  const ok = r.includes(debe_aparecer); if (ok) kDentro++;
  console.log(`${ok ? "SÍ" : "NO"}  ${pregunta}${ok ? "" : "  -> salió: " + (r.join(", ") || "nada")}`);
}
for (const pregunta of fuera) {
  const r = buscar(indice, pregunta, 4); const ok = r.length === 0; if (ok) kFuera++;
  console.log(`${ok ? "SÍ" : "NO"}  (fuera de alcance) ${pregunta}${ok ? "" : "  -> salió: " + r[0].t.url}`);
}
console.log(`\nDentro: ${kDentro} de ${dentro.length}. Fuera de alcance bien rechazadas: ${kFuera} de ${fuera.length}.`);
