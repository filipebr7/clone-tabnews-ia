# AGENTS.md

## O projeto

Clone do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), construído com agentes de IA. O projeto cresce aos poucos, a partir de uma base mínima.

Todo o texto da interface, da documentação e das mensagens de commit é em **português do Brasil**.

## Comandos

```bash
npm run dev          # servidor de desenvolvimento
npm run build        # build de produção; rode antes de dar algo como pronto
npm start            # serve o build
npm run lint         # ESLint (eslint-config-next/core-web-vitals e, nos testes, @vitest/eslint-plugin)
npm run format       # formata os arquivos com o Prettier
npm run format:check # confere a formatação sem alterar (o mesmo que roda no CI)
npm test             # sobe o banco, faz o build, sobe o servidor, roda os testes do Vitest e desliga o servidor
npm run services:up   # sobe o Postgres local no Docker (infra/compose.yaml)
npm run services:stop # para o contêiner do Postgres, mantendo-o
npm run services:down # remove o contêiner do Postgres (os dados se perdem)
```

## Banco de dados

- Postgres 19.0 (`postgres:19.0-alpine`) roda no Docker, definido em `infra/compose.yaml`, com o contêiner `postgres-dev` na porta 5432.
- As credenciais locais ficam em `.env.development` (`POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`). O Compose lê esse arquivo e o Next o carrega no `npm run dev`. São credenciais só de desenvolvimento; nunca coloque nele segredos reais.
- O acesso ao banco fica em `infra/database.js`, com o driver `pg`. Quando a variável `DATABASE_URL` existe (na Vercel, apontando para o Postgres do Neon), ele a usa no lugar das credenciais separadas e conecta com SSL.
- Para abrir um console: `docker exec -it postgres-dev psql -U local_user -d local_db`.

## Convenções

- **Mantenha o projeto simples.** As únicas dependências são `next`, `react`, `react-dom`, `react-confetti` e `pg`; as de desenvolvimento, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `@vitest/eslint-plugin`, `prettier`, `husky`, `lint-staged` e `vitest`. Não adicione outros pacotes sem o usuário pedir.
- Next.js com App Router e JavaScript (sem TypeScript). As versões ficam fixas em `package.json`.
- **Em arquivos `page.js` e `layout.js`, exporte só o que o Next aceita** (o componente padrão, `metadata` etc.). O que precisar ser reaproveitado fica em outro módulo.
- Prefira Server Components. Use `"use client"` só quando houver estado, efeitos ou eventos do navegador.
- Estilos em CSS puro. Defina cores como variáveis em `:root` e suporte tema claro e escuro.
- **Toda animação deve respeitar `prefers-reduced-motion`.**

## Verificação

- Rode `npm test`. Ele sobe o Postgres (`npm run services:up`), faz o build de produção, espera o banco aceitar conexões, sobe o `next start` na porta 3100 (`tests/servidor.js`), roda os testes em `tests/**/*.test.js` e desliga o servidor no fim, mesmo quando algum teste falha. Os testes recebem o endereço do servidor com `inject("urlBase")`.
  - O `next start` roda em produção e não carrega o `.env.development`. Por isso, o `tests/servidor.js` lê esse arquivo e passa as variáveis ao servidor.
- **Toda rota precisa de um teste E2E** que acesse o servidor e o banco de verdade, sem mocks: faça a requisição HTTP com `fetch` ao endereço do `inject("urlBase")` e confira a resposta. O teste de uma rota fica num caminho que espelha o da rota (`app/api/v1/status/route.js` → `tests/api/v1/status.test.js`).
- Além dos testes, confira as mudanças abrindo a página no navegador.
- Para ver páginas e animações de verdade, use um navegador headless (por exemplo, Playwright) instalado **fora** do projeto, sem adicioná-lo ao `package.json`.
- Confira em viewport de celular e de desktop.
- Teste com o build de produção (`npm run build` e `npm start`). Encerre o servidor antigo antes de subir outro, senão ele continua servindo o build anterior e o `npm start` novo falha com `EADDRINUSE`.
  - O processo do `next start` se chama `next-server (v<versão>)`, então `pkill -x next-server` não o encontra. Use `kill $(pgrep next-server)` e confira com `pgrep next-server` (sem saída = encerrado).
  - Não use `pkill -f` com um padrão que também apareça no comando atual, senão o próprio shell é encerrado.
  - Depois de subir, confira no log do `npm start` se apareceu `✓ Ready`.

## Fluxo de trabalho

- Só faça commit ou push quando o usuário pedir. Ele revisa antes.
- Um hook de pre-commit (Husky + lint-staged, configurado no `package.json`) roda ESLint e Prettier nos arquivos em stage. Se ele falhar, corrija o problema em vez de pular o hook com `--no-verify`.
- Em todo pull request, o GitHub Actions (`.github/workflows/linting.yml`) roda dois jobs: **ESLint** (`npm run lint -- --max-warnings=0`, então avisos também reprovam) e **Prettier** (`npm run format:check`). O workflow `.github/workflows/tests.yml` roda também o job **Vitest** (`npm test`). Antes de abrir ou atualizar um PR, rode esses comandos na máquina. Se o CI falhar, corrija na branch e faça push de novo.
- **Mensagens de commit seguem o Conventional Commits**: `tipo(escopo opcional): descrição`, com corpo e, quando houver, rodapé `BREAKING CHANGE:`. Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- O trabalho é integrado na `main`. Branches de feature são apagadas depois do merge.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
