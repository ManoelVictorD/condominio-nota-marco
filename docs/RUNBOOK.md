# Operação do painel Condomínio nota março

A administradora usa o painel para saber, cliente a cliente, quem já
está pronto para o documento fiscal eletrônico de março de 2027.
Este roteiro cobre a página publicada e o servidor local de
demonstração em `src/server.mjs`, que separa cada administradora pelo
cabeçalho de tenant.

## Subida da página e do servidor

A página sobe pelo Pages depois de `npm run build`, que monta a pasta
de distribuição com HTML, estilos, núcleo e a fonte de dados. O
servidor local sobe com `node src/server.mjs` e escuta só em
127.0.0.1; ele é demonstração do contrato, não hospedagem de cliente.
Antes de publicar qualquer um dos dois, `npm test`, a cobertura e o
gate visual precisam estar verdes.

## Como saber que está de pé

O monitoramento horário abre a página e confere título e
security.txt. No servidor, a rota de saúde responde sem tenant e as
rotas de prontidão exigem o cabeçalho da administradora; resposta sem
tenant é erro esperado, não queda. A fonte fiscal em
`data/fonte.json` tem validade e o gate de frescor reprova vencida,
porque prazo de março com fonte velha engana a carteira inteira.

## Diagnóstico de prontidão errada

Se um cliente aparece pronto sem estar, confira primeiro os sete
itens de `src/core.js`: cadastro, responsável, credencial, ambiente
de teste, primeira nota, moradores avisados e rotina mensal. Depois
confira se o tenant da chamada é o da administradora certa, pois dado
de outra carteira nunca pode aparecer. Corpo acima do limite e JSON
inválido voltam como erro nomeado, e o registro guardado é só o
último por tenant.

## Rollback sem perder a carteira

Rollback da página é republicar o commit anterior. Rollback do
servidor é voltar o arquivo e reiniciar o processo local; como o
estado é memória de demonstração, nada de cliente se perde. Regra de
prontidão errada não espera release: corrige, testa o extremo e
republica no mesmo dia, anotando qual cliente foi afetado.

## Quem aciona quem

O mantenedor recebe relato pelo canal privado quando houver nome de
condomínio ou dado de morador, e por issue quando for só conta
errada. A escalação registra tenant afetado sem expor a carteira,
horário, item de prontidão divergente e a correção aplicada, para a
administradora conferir a lista de clientes faltando depois do ajuste.
