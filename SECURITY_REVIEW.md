# Revisão de segurança da publicação estática

Escopo revisado: somente `site/`, que é o artefato enviado ao GitHub Pages.

- Exportadas páginas públicas do WordPress local. Contas e rotas administrativas não foram exportadas.
- HTML, CSS, JS e mídia somente. Nenhum PHP, dump SQL, `wp-config.php`, credencial, cookie, sessão, log administrativo ou banco.
- Rotas de exemplo padrão “Hello world” e `category/uncategorized` removidas.
- Links internos e recursos usam o caminho de projeto `/vertice-arquitetura-demo/`.
- O código de formulário estático não lê valores digitados, não envia requisição e não usa armazenamento local. Os botões apenas exibem uma confirmação genérica e resetam os campos.
- A marca e o conteúdo são identificados como fictícios; a página indica que o site é uma demonstração estática exportada de WordPress.
- O repositório público contém o artefato estático e verificações do próprio artefato. A instalação e o repositório de desenvolvimento WordPress não são copiados.

Antes de publicar, `scripts/audit-public.mjs` percorre todos os arquivos de `site/` e rejeita extensões de servidor/banco, caminhos locais e referências a endpoints administrativos. O Playwright valida rotas, interações, console, responsividade e acessibilidade. Resultado da execução é registrado em `HOSTING_GITHUB_PAGES.md`.
