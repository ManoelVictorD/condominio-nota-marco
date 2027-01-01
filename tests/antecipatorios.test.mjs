import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, prontidão } from "../src/core.js";
// Testes antecipatorios: metamorfico e diferencial sobre a prontidao.
test("metamorfico: dobrar carteira e prontos mantem o percentual", () => {
  const a = analisar({ feitos: 7, clientes: 40, prontos: 12 });
  const b = analisar({ feitos: 7, clientes: 80, prontos: 24 });
  assert.equal(a.itens[2].valor, b.itens[2].valor);
});
test("metamorfico: mais itens feitos nunca piora o nivel", () => {
  const ordem = { risco: 0, "atenção": 1, ok: 2 };
  let anterior = -1;
  for (let feitos = 0; feitos <= 7; feitos += 1) {
    const nivel = ordem[analisar({ feitos, clientes: 10, prontos: 5 }).nível];
    assert.ok(nivel >= anterior);
    anterior = nivel;
  }
});
test("diferencial: prontidao confere com calculo independente", () => {
  for (let feitos = 0; feitos <= 7; feitos += 1) {
    assert.equal(prontidão(feitos), Math.round((feitos / 7) * 100));
  }
});
test("estados da interface: carregando, vazio e erro nomeados", async () => {
  const { readFileSync } = await import("node:fs");
  const app = readFileSync("src/app.js", "utf8");
  const html = readFileSync("index.html", "utf8");
  assert.match(app, /carregando a análise/);
  assert.match(app, /erro ao analisar/);
  assert.match(html, /Nenhuma análise ainda/);
});
test("screenshot desktop tablet mobile no gate visual", async () => {
  const { readFileSync, existsSync } = await import("node:fs");
  const gate = readFileSync("scripts/gate-visual.mjs", "utf8");
  assert.match(gate, /desktop/); assert.match(gate, /tablet/); assert.match(gate, /celular/);
  assert.match(gate, /screenshot/);
  assert.ok(existsSync("tests/visual/baseline-desktop.png"));
});
