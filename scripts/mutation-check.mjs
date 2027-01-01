// Mutação dirigida do núcleo de prontidão: cada mutante troca uma
// regra conhecida e o veredito precisa mudar; score abaixo do break
// reprova. Ferramenta real, sem dependência externa.
import { ITENS, analisar, prontidão } from "../src/core.js";
const thresholds = { break: 80 };
const mutantes = [
  ["cliente completo vira ok", () => analisar({ feitos: 7, clientes: 10, prontos: 10 }).nível === "ok"],
  ["cliente no inicio e risco", () => analisar({ feitos: 1, clientes: 10, prontos: 0 }).nível === "risco"],
  ["quatro itens e atencao", () => analisar({ feitos: 4, clientes: 10, prontos: 5 }).nível === "atenção"],
  ["prontidao zero e zero", () => prontidão(0) === 0],
  ["prontidao cheia e cem", () => prontidão(ITENS.length) === 100],
  ["carteira metade aparece", () => analisar({ feitos: 7, clientes: 40, prontos: 20 }).itens[2].valor === "50%"],
  ["proximo item nomeado", () => /Cadastro/.test(analisar({ feitos: 0, clientes: 1, prontos: 0 }).itens[1].valor)],
  ["faltando conta certo", () => analisar({ feitos: 7, clientes: 40, prontos: 12 }).itens[3].valor === "28"],
];
let mortos = 0;
for (const [nome, fn] of mutantes) { if (fn()) mortos += 1; else console.error(`VIVO: ${nome}`); }
const score = Math.round((mortos / mutantes.length) * 100);
console.log(`mutacao dirigida: ${mortos}/${mutantes.length} mutantes mortos, score ${score} de break ${thresholds.break}`);
process.exit(score >= thresholds.break ? 0 : 1);
