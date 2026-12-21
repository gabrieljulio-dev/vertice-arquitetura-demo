# GitHub Pages — Vértice

## Estado

A publicação é uma exportação HTML/CSS/JS das páginas públicas de uma demonstração criada originalmente em WordPress. O repositório é independente: `gabrieljulio-dev/vertice-arquitetura-demo`. Nenhum arquivo PHP, dado de banco ou acesso administrativo é publicado.

URL: <https://gabrieljulio-dev.github.io/vertice-arquitetura-demo/>.

## Verificações

| Verificação | Resultado |
| --- | --- |
| Exportação e auditoria local | aprovada: 67 arquivos, 809 referências internas resolvidas, sem arquivos de servidor/banco ou marcadores locais/admin |
| Playwright local desktop/mobile e axe-core | aprovado: 18/18, com Chromium desktop e mobile |
| GitHub Actions | aprovado: execução `50700854781`, qualidade e deploy passaram |
| HTTPS e rotas publicadas | aprovado: HTTPS forçado e HTTP 200 na home, arquivo, projeto individual e imagem principal |
| Playwright na URL pública | aprovado: 18/18 em desktop e mobile |
| Formulários sem transmissão/armazenamento | aprovado: interação local; testes não observaram requisição de envio nem armazenamento dos valores |

Não publicar esta versão como um WordPress administrável: ela é estática, não tem painel/backend e os dados dos formulários não chegam a lugar algum. A exportação está em `site/`; o workflow em `.github/workflows/pages.yml` testa a qualidade antes de publicar a branch `main`.

Na revisão visual de 2026-12-21, a rota `/contato/` foi corrigida para retirar espaçadores vazios da exportação; a regra de CSS compartilhada passou a limitar os controles simples a 48 px, mantendo a mensagem em 128 px. `/mensagem/` recebeu os mesmos ajustes de campo. Capturas de ambas as rotas foram inspecionadas a 1440×1000 e 390×844. A regressão Playwright verifica espaçamento, largura e altura em desktop e mobile.
