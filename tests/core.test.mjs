import {test} from "node:test"; import assert from "node:assert/strict";

import {ITENS,prontidão,analisar} from "../src/core.js";
test("sete itens",()=>assert.equal(ITENS.length,7));
test("prontidão extremos",()=>{assert.equal(prontidão(0),0); assert.equal(prontidão(7),100); assert.equal(prontidão(99),100);});
test("cliente pronto ok",()=>assert.equal(analisar({feitos:7,clientes:10,prontos:10}).nível,"ok"));
test("cliente no início e risco",()=>assert.equal(analisar({feitos:1,clientes:10,prontos:0}).nível,"risco"));
test("próximo item nomeado",()=>assert.match(analisar({feitos:0,clientes:1,prontos:0}).itens[1].valor,/Cadastro/));
test("extremo não quebra",()=>assert.ok(analisar({feitos:-3,clientes:0,prontos:99}).título));
