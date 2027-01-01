// Inventario de API (anti API sombra): toda rota do servidor precisa
// estar declarada no OpenAPI servido em /openapi.json, e vice-versa.
import { readFileSync } from "node:fs";
const servidor = readFileSync("src/server.mjs", "utf8");
const rotasCodigo = [...servidor.matchAll(/u\.pathname==="([^"]+)"/g)].map((m) => m[1]);
const bloco = servidor.match(/paths:\{(.+?)\}\};/s);
if (!bloco) { console.error("OpenAPI nao encontrado no servidor"); process.exit(1); }
const rotasDoc = [...bloco[1].matchAll(/"([^"]+)":\{/g)].map((m) => m[1]);
const sombra = rotasCodigo.filter((rota) => !rotasDoc.includes(rota));
const fantasma = rotasDoc.filter((rota) => !rotasCodigo.includes(rota));
if (sombra.length || fantasma.length) {
  console.error(`inventario de API divergente: sombra=${sombra} fantasma=${fantasma}`);
  process.exit(1);
}
console.log(`inventario de API OK: ${rotasCodigo.length} rotas declaradas, nenhuma sombra`);
