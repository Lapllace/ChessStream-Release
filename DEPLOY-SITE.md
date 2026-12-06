# Publicar o site ChessStream

O site estático fica nesta branch: `site/landing-page`.

## Netlify (recomendado)

1. Entre em https://app.netlify.com/ e conecte sua conta GitHub.
2. Escolha **Add new project** → **Import an existing project**.
3. Selecione o repositório público `Lapllace/ChessStream-Release`.
4. Em configuração de deploy, selecione a branch de produção `site/landing-page`.
5. Deixe o comando de build vazio.
6. Defina o diretório de publicação como `.` (raiz do repositório).
7. Publique o site e teste os links dos dois instaladores em desktop e celular.

O arquivo `netlify.toml` já define o diretório publicado como a raiz.

## Importante

- Não selecione a branch `main`: ela preserva as Releases e o README de distribuição.
- Os instaladores são servidos diretamente por GitHub Releases; o Netlify hospeda apenas HTML, CSS, JavaScript e o favicon.
- O site consulta a API pública do GitHub para encontrar a release mais recente e os dois instaladores. Se essa consulta falhar, os botões levam à página oficial de Releases.
- A branch do site é independente e não publica, altera ou substitui a versão estável do aplicativo.
- O plano Free da Netlify tem limite mensal de créditos. Confira o painel de uso; ao esgotar o saldo, os sites do time podem ser pausados até o próximo ciclo.

## Arquivos

- `index.html`: landing page em português.
- `styles.css`: visual responsivo.
- `script.js`: navegação mobile e descoberta dos assets da última release.
- `assets/favicon.svg`: ícone da página.
