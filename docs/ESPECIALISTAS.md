# Especialistas aplicados

Segurança de aplicação, acessibilidade, performance web, privacidade e domínio do produto revisados na construção: entrada validada, CSP, foco visível, orçamento de bytes, zero coleta e regra de negócio testável.

## Vereditos por especialista ESP-01 a ESP-21 (correção 2026-12-31)

Referência, decisão e evidência por departamento, amarrados ao HEAD
publicado e ao CI ao vivo. Não aplicável só por superfície inexistente,
com o motivo na própria linha.

| Especialista | Disciplina | Veredito | Evidência ou motivo |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor e recorte de prontidão por cliente para o documento fiscal eletrônico de condomínios a partir de março de 2027 no README, com fonte e data |
| ESP-02 | Arquitetura de software | PASSA | núcleo testável em src/core.js separado da interface src/app.js |
| ESP-03 | UX, UI e design system | PASSA | identidade própria: quadro de prontidão com barras cliente, carteira e meta, tokens versionados no CSS |
| ESP-04 | Front-end | PASSA | renderização sem HTML dinâmico inseguro, CSP declarada e estados completos |
| ESP-05 | Back-end e API | PASSA | servidor local com tenant isolado, inventário OpenAPI e contrato conferido em teste |
| ESP-06 | Dados e BI | PASSA | contrato dos dados (feitos, clientes e prontos por administradora, com fonte em data/fonte.json) com fonte, validade e frescor conferido |
| ESP-07 | Mobile e PWA | PASSA | responsivo conferido em celular, tablet e desktop no gate visual |
| ESP-08 | Desktop | N/A | sem aplicativo desktop empacotado: superfície inexistente |
| ESP-09 | IoT e embarcados | N/A | sem firmware nem hardware: superfície inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | workflows fixados por SHA, Pages, monitoramento e rollback exercitado |
| ESP-11 | Segurança ofensiva | PASSA | fuzz e casos hostis sobre src/core.js, canário A49 plantado sem acesso à URL |
| ESP-12 | Segurança defensiva e AppSec | PASSA | THREAT-MODEL vivo, SAST, DAST e varredura de segredos no CI |
| ESP-13 | Privacidade, LGPD e governança de IA Aplicada | PASSA | sem coleta e sem envio de dado pessoal, PRIVACY.md declara o recorte |
| ESP-14 | QA e testes | PASSA | unidade em tests/core.test.mjs, cobertura com limiar, mutação dirigida e regressão visual |
| ESP-15 | Performance | PASSA | orçamento de peso medido por script no CI, abaixo do teto declarado |
| ESP-16 | Acessibilidade | PASSA | axe sem critical nem serious, foco visível, alvo de toque e cores forçadas |
| ESP-17 | Código limpo e higiene | PASSA | lint e conferência de tipos no CI, sem TODO órfão nem monolito |
| ESP-18 | Documentação e DX | PASSA | README, arquitetura, ameaças, especialistas, runbook e incidente no repo |
| ESP-19 | Release e supply chain | PASSA | SBOM, Dependabot com cooldown e actions fixadas por SHA com lock |
| ESP-20 | Observabilidade e incidente | PASSA | monitoramento do Pages, security.txt, runbook específico e SLO declarado |
| ESP-21 | Dados, ML e IA Aplicada | N/A | sem modelo nem inferência: regras determinísticas, superfície de ML inexistente |
