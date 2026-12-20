# Vértice Arquitetura — demonstração estática

**Demonstração fictícia para portfólio.** Esta versão pública é uma exportação estática das páginas públicas de um projeto desenvolvido originalmente em WordPress, com tema de blocos personalizado. A instalação WordPress e o banco de dados permanecem locais e o repositório de desenvolvimento permanece privado.

## Conteúdo

- Página inicial e páginas institucionais.
- Arquivo de projetos com filtros e seis páginas de projetos com imagens e galerias.
- Seis serviços e três artigos.
- Navegação mobile e responsividade preservadas do tema.
- Formulários apenas cenográficos: o botão mostra uma confirmação local; nada é transmitido, salvo ou encaminhado. Use somente texto fictício.

Arquivos publicados pelo Pages ficam em `site/`. A pasta contém apenas HTML, CSS, JavaScript e mídia; não há PHP, banco ou arquivos de configuração do WordPress.

## QA

Requer Node.js e Chromium do Playwright.

```text
npm ci
npx playwright install chromium
npm test
```

Playwright cobre desktop e mobile, links/rotas, menu, projetos, galeria, formulários, armazenamento local, console e axe-core. Lighthouse não faz parte da publicação para evitar otimizações de pontuação fora do escopo.

## Hospedagem

URL pretendida: <https://gabrieljulio-dev.github.io/vertice-arquitetura-demo/>. O projeto usa um repositório GitHub separado e Pages por Actions. O endereço só deve ser considerado válido quando a página publicada e os testes remotos forem confirmados.

Ver [auditoria de segurança](SECURITY_REVIEW.md) e [configuração Pages](HOSTING_GITHUB_PAGES.md).
