# Revisão de segurança — demonstração estática Vértice 2.1

Publicação revisada e feita a partir da exportação do checkpoint WordPress `0e99de4da2ae430fcfaa3ae51b18b3050825e3c5`. O commit público de conteúdo é `6fd39c23fb2f3074ac9127d3a9edd29d64c56742`; o histórico anterior foi preservado.

- O commit publicado contém somente `site/`: 88 arquivos e 975 referências internas verificadas.
- Inclui somente HTML, CSS, JavaScript e mídia. Não inclui PHP, banco/dump, `wp-config.php`, credenciais, sessões/cookies, conteúdo administrativo ou backups.
- Rotas, recursos e links usam o prefixo de projeto do GitHub Pages.
- Os formulários têm comportamento exclusivamente local: exibem confirmação, sem transmissão, encaminhamento ou armazenamento.
- Marca, conteúdo e projetos identificam-se como fictícios; o rodapé informa que é uma demonstração estática de projeto originalmente desenvolvido em WordPress.
- O workflow validou o artefato antes do deploy; Actions run `51417099418` terminou com qualidade e publicação aprovadas.
- A suíte Playwright pública passou 18/18 em desktop e mobile, incluindo axe-core nas páginas principais, navegação, formulários, imagens de projetos/galerias e console.

Este escopo cobre o conteúdo implantado, não certifica segurança de uma futura instalação WordPress de produção. A demonstração não tem administração nem backend.
