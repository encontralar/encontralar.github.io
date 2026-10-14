# packages/ — pacotes compartilhados

Diretório para código compartilhado entre os apps (ex.: `tenant`, `ui`, `lib`).

- Cada subpasta deve ser um pacote com seu próprio `package.json`.
- A loja (Next.js, na raiz do repo) consome esses pacotes via `@/*` ou workspaces.
