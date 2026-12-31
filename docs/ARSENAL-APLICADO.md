# Arsenal aplicado em condominio-nota-marco

Cadeia referência, decisão e evidência (A105 e reforço do Manoel em 31/12/2026 10:14). Arsenal é para aplicar, não para colecionar.

## apache/kafka (arsenal, APIs e Dados)
- Decisão sustentada: evento e estado por cliente, sem misturar carteira.
- Evidência no produto: src/server.mjs isola por x-tenant, cross-tenant não lê o registro do outro.

## thanos-io/thanos (A108, 31/12)
- Decisão sustentada: visão agregada com recorte declarado.
- Evidência no produto: prontidão do cliente e da carteira separadas em src/core.js.

## prowler-cloud/prowler (arsenal, Cybersecurity)
- Decisão sustentada: postura conferida item a item.
- Evidência no produto: checklist de 7 itens com próximo passo nomeado e trilha no retorno.
