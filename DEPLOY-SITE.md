# Publicar o site ChessStream Hub

O site estático é o arquivo `index.html` desta branch: `site/claude-design`.

## Netlify

1. Acesse https://app.netlify.com/ e entre ou crie sua conta.
2. Escolha **Add new project** → **Import an existing project**.
3. Conecte o GitHub e selecione `Lapllace/ChessStream-Release`.
4. Defina a branch de produção como `site/claude-design`.
5. Use a raiz do repositório como diretório de publicação (`.`). Não há comando de build; `netlify.toml` já define isso.
6. Revise a visibilidade do projeto. Em novas contas Netlify baseadas em créditos, projetos podem começar privados; torne-o público antes de divulgar o endereço aos streamers.
7. Publique e teste os dois botões de download em desktop e celular.

## Observações

- A branch `main` e a release pública `v1.1.1` não são modificadas.
- Os instaladores continuam hospedados nas GitHub Releases. O Netlify hospeda apenas a página HTML.
- O site consulta a API pública do GitHub para descobrir o nome e os arquivos da release estável mais recente. Se a consulta falhar, os links levam à página de Releases.
- A página informa que o download é gratuito, mas o uso requer licença válida.
- Na versão pública `v1.1.1`, a captura de mensagens e comandos do TikTok LIVE está em correção; a página não promete esse recurso como funcional nesta versão.
