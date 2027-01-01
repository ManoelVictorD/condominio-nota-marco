import {createServer} from "node:http"; import {analisar} from "./core.js";
// SaaS executavel local: tenant vem do cabeçalho x-tenant e nunca cruza com outro.
const dados=new Map();
const OPENAPI={openapi:"3.1.0",info:{title:"Condomínio nota março",version:"1.0.0"},paths:{"/healthz":{get:{summary:"Saúde do servidor local"}},"/openapi.json":{get:{summary:"Inventário de rotas"}},"/api/prontidão":{get:{summary:"Última prontidão do tenant"},post:{summary:"Registrar análise de prontidão do tenant"}}}};
const porta=Number(process.env.PORT||3000);
createServer(async(req,res)=>{ const u=new URL(req.url,"http://127.0.0.1"); const tenant=String(req.headers["x-tenant"]||"").slice(0,64);
 const json=(code,obj)=>{res.writeHead(code,{"content-type":"application/json; charset=utf-8","x-content-type-options":"nosniff"});res.end(JSON.stringify(obj));};
 if(u.pathname==="/healthz") return json(200,{ok:true});
 if(u.pathname==="/openapi.json"&&req.method==="GET") return json(200,OPENAPI);
 if(!tenant) return json(401,{erro:"x-tenant obrigatorio"});
 if(u.pathname==="/api/prontidão"&&req.method==="GET") return json(200,dados.get(tenant)||{tenant,clientes:[]});
 if(u.pathname==="/api/prontidão"&&req.method==="POST"){ let corpo=""; for await(const parte of req){ corpo+=parte; if(corpo.length>65536) return json(413,{erro:"corpo grande demais"}); }
  try{ const v=JSON.parse(corpo); const registro={tenant,análise:analisar(v),quando:new Date().toISOString()}; dados.set(tenant,registro); return json(201,registro); }catch{ return json(400,{erro:"JSON invalido"}); } }
 return json(404,{erro:"rota não encontrada"});
}).listen(porta,"127.0.0.1",()=>console.log("SaaS local em http://127.0.0.1:"+porta));
