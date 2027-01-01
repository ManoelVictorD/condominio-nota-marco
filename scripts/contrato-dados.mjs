// Contrato de dados da fonte fiscal: qualidade de dado executavel.
// data/fonte.json precisa declarar projeto, tipo, dor, datas e recorte;
// campo ausente ou data invalida reprova, nunca vira zero inventado.
import { readFileSync } from "node:fs";
const fonte = JSON.parse(readFileSync("data/fonte.json", "utf8"));
const obrigatorios = ["projeto", "tipo", "dor", "atualizado_em", "valido_ate", "recorte"];
const faltam = obrigatorios.filter((campo) => !String(fonte[campo] ?? "").trim());
if (faltam.length) { console.error(`contrato de dados quebrado, faltam: ${faltam}`); process.exit(1); }
for (const campo of ["atualizado_em", "valido_ate"]) {
  if (Number.isNaN(Date.parse(fonte[campo]))) {
    console.error(`contrato de dados: ${campo} nao e data valida`); process.exit(1);
  }
}
if (fonte.valido_ate < fonte.atualizado_em) {
  console.error("contrato de dados: validade anterior a atualizacao"); process.exit(1);
}
console.log("contrato de dados OK: fonte fiscal completa, com validade declarada");
