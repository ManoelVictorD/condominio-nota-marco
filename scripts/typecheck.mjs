// Conferência de sintaxe e tipos do JavaScript do painel: node --check
// em cada arquivo executável, reprovando arquivo quebrado antes do CI.
import { execFileSync } from "node:child_process";
import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const arquivos = [];
function anda(dir) {
  for (const nome of readdirSync(dir)) {
    if (["node_modules", "dist", ".git", "tools-visual"].includes(nome)) continue;
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) anda(caminho);
    else if (/\.(js|mjs)$/.test(nome)) arquivos.push(caminho);
  }
}
anda("src"); anda("scripts"); anda("tests");
for (const arquivo of arquivos) execFileSync(process.execPath, ["--check", arquivo]);
console.log(`typecheck OK: ${arquivos.length} arquivos JavaScript conferidos`);
