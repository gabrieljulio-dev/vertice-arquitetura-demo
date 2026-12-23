# Vértice Arquitetura — demonstração estática 2.1

**Demonstração fictícia para portfólio:** esta versão pública é uma exportação estática das páginas públicas de um projeto desenvolvido originalmente em WordPress, com tema personalizado. A instalação WordPress, banco de dados e administração permanecem locais; o repositório de desenvolvimento permanece privado.

## Conteúdo

- Página inicial e páginas institucionais.
- Arquivo de projetos com filtros e seis projetos com imagens e galerias.
- Seis serviços e três artigos.
- Navegação mobile e layouts responsivos.
- Formulários demonstrativos: mostram confirmação no próprio navegador. Não transmitem, encaminham nem armazenam dados.

O GitHub Pages publica somente `site/`, composto por HTML, CSS, JavaScript e mídia. Não há PHP, banco, painel ou backend.

## Testes da publicação 2.1

- Auditoria do pacote: 88 arquivos e 975 referências internas resolvidas; sem arquivos de servidor/banco ou caminhos locais/admin.
- Playwright público: 18/18 em desktop e mobile; rotas, projetos, galerias, filtros, menu, formulários locais, dimensões de campos, overflow, axe-core e console.
- GitHub Actions: auditoria, Playwright e deploy concluídos com sucesso no run [51417099418](https://github.com/gabrieljulio-dev/vertice-arquitetura-demo/actions/runs/51417099418).
- Lighthouse: três execuções por perfil; medianas e limitações em [hospedagem](HOSTING_GITHUB_PAGES.md).

## Execução local

Requer Node.js e Chromium do Playwright.

```text
npm ci
npx playwright install chromium
npm test
```

URL pública HTTPS: <https://gabrieljulio-dev.github.io/vertice-arquitetura-demo/>.

Consulte a [revisão de segurança](SECURITY_REVIEW.md) e a [configuração e validação do Pages](HOSTING_GITHUB_PAGES.md).
