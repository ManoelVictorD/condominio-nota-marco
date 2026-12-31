# Condomínio nota março

Painel SaaS de prontidão por cliente para a emissão obrigatoria de documento fiscal eletronico de condomínios e locações a partir de março de 2027.

![CI](https://github.com/ManoelVictorD/condomínio-nota-março/actions/workflows/ci.yml/badge.svg)

## Dor que resolve

Ato Conjunto RFB e CGIBS 27, de 22/12/2026, empurra para 01/03/2027 a emissão obrigatoria de documento fiscal eletronico de condomínios e locações; administradora sem prontidão por cliente chega em março sem cadastro nem teste (nota do painel).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/condomínio-nota-março/ ou rode localmente:

```bash
npm test
npm run build
```

Tipo do programa diário: Nuvem/SaaS. Tudo roda localmente, sem conta e sem enviar dado pessoal para servidor. Ferramenta educativa: não substitui orientação profissional da área.

## Fonte, recorte e frescor

Fatos, fonte e data em `data/fonte.json`, atualizado em 31/12/2026 e válido até 30/01/2027. O script `npm run check:frescor` reprova depois do vencimento. O que a fonte não pública aparece como não publicado ou null, nunca como zero inventado.

## Segurança

Veja `SECURITY.md` e `THREAT-MODEL.md`. Canário de detecção A49 plantado neste repositório: https://canarytokens.com/static/about/yhhaxput7jic02ie201lll7xp/contact.php (não acesse; é tripwire de detecção de cópia indevida).

## Licença

MIT.
