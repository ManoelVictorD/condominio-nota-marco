# SLO do Condomínio nota março

SLO da página publicada: disponibilidade de 99,5% ao mês medida pelo
monitoramento horário do Pages, com orçamento de erro de 0,5% e
alerta por issue quando o health-check falha. SLO do servidor local
de demonstração: rota de saúde respondendo em até 200 ms na máquina
de quem opera, sem tenant, e rotas de prontidão recusando chamada
sem tenant em 100% dos casos conferidos em teste.

## Rollback

Procedimento de rollback: republicar o commit anterior da página
pelo Pages e conferir título e security.txt; no servidor local,
voltar `src/server.mjs` à versão anterior e reiniciar o processo.
Versão anterior nunca carrega dado de cliente, porque o estado é
memória de demonstração por tenant.
