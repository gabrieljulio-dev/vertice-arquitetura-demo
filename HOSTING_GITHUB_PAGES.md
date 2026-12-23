# GitHub Pages — Vértice 2.1

## Publicação

- URL: <https://gabrieljulio-dev.github.io/vertice-arquitetura-demo/>
- Repositório independente: `gabrieljulio-dev/vertice-arquitetura-demo`
- Checkpoint WordPress exportado: `0e99de4da2ae430fcfaa3ae51b18b3050825e3c5`
- Commit público de conteúdo: `6fd39c23fb2f3074ac9127d3a9edd29d64c56742` (filho de `5ae3d0d`; histórico preservado)
- GitHub Actions: run [51417099418](https://github.com/gabrieljulio-dev/vertice-arquitetura-demo/actions/runs/51417099418), quality e deploy concluídos com sucesso.
- HTTPS respondendo; a URL e a configuração Pages existentes foram mantidas.

É uma demonstração estática, exportada de um projeto originalmente desenvolvido em WordPress. Não possui WordPress ativo, painel ou backend. Formulários mostram confirmação local e não transmitem nem armazenam dados.

## Verificações realizadas

| Verificação | Resultado |
| --- | --- |
| Auditoria pública | Passou: 88 arquivos publicados, 975 referências internas resolvidas; nenhum PHP, banco, configuração privada, credencial, caminho local ou rota administrativa |
| Playwright público | 18/18 em desktop e mobile; 31 rotas, navegação, filtros e seis projetos/galerias, menu, formulários sem envio/armazenamento, campos, overflow, axe-core e console |
| GitHub Actions | Qualidade e deploy passaram; run 51417099418 |
| HTTPS / carregamento | Home pública HTTP 200 por HTTPS; suíte navegou todas as rotas exportadas |
| Console Playwright | Sem erros JavaScript nas páginas cobertas |

## Lighthouse público — três execuções por perfil

Medições feitas em 2026-12-23, contra a URL HTTPS publicada. A tabela mostra os valores individuais; não foram alterados os critérios.

| Categoria | Mobile (3 runs) | Mediana | Desktop (3 runs) | Mediana |
| --- | --- | ---: | --- | ---: |
| Performance | 98, 100, 99 | **99** | 88, 86, 88 | **88** |
| Acessibilidade | 100, 100, 100 | **100** | 100, 100, 100 | **100** |
| Boas práticas | 96, 96, 96 | **96** | 96, 96, 96 | **96** |
| SEO | 92, 92, 92 | **92** | 92, 92, 92 | **92** |

Medianas das métricas de laboratório:

| Métrica | Mobile | Desktop |
| --- | ---: | ---: |
| FCP | 1,1 s | 1,0 s |
| LCP | 1,4 s | 2,1 s |
| TBT | 90 ms | 20 ms |
| CLS | 0 | 0 |
| Speed Index | 1,5 s | 1,2 s |

Performance desktop fica abaixo do gate 90. Os relatórios mostram LCP em torno de 2,0–2,1 s, baixa atividade de bloqueio (TBT mediano 20 ms), CLS zero, CSS bloqueante residual estimado em 40–110 ms e indicação de entrega de imagens/cache. O GitHub Pages respondeu ao cache audit com validade curta (~10 min); cabeçalhos dessa hospedagem não são ajustáveis pelo projeto. Algumas imagens responsivas são maiores que a área renderizada. Não foi encontrado defeito de experiência evidente que justifique mexer na composição aprovada.

Os scores fixos abaixo de 100 são: Best Practices 96, com diagnóstico Lighthouse de solicitação padrão `/favicon.ico` dando 404; SEO 92, pois alguns links canonical exportados são relativos/não absolutos. Playwright não encontrou erros JavaScript, mas a auditoria Lighthouse identificou esse erro de rede. Registrar como limitações técnicas conhecidas, sem ocultar os resultados.

Lighthouse não é um gate comercial bloqueante para esta demonstração estática. Não foram manipuladas condições de teste nem removidas verificações.

## Implantação

O workflow em `.github/workflows/pages.yml` valida a exportação antes de enviar `site/` ao Pages. Ele publica apenas o conteúdo estático; WordPress, banco e administração local continuam preservados e privados.
