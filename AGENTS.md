# AGENTS.md

## O projeto

Clone do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), construído com agentes de IA. O projeto cresce aos poucos, a partir de uma base mínima.

Todo o texto da interface, da documentação e das mensagens de commit é em **português do Brasil**.

## Comandos

```bash
npm run dev          # servidor de desenvolvimento
npm run build        # build de produção; rode antes de dar algo como pronto
npm start            # serve o build
npm run lint         # ESLint (eslint-config-next/core-web-vitals)
npm run format       # formata os arquivos com o Prettier
npm run format:check # confere a formatação sem alterar (o mesmo que roda no CI)
npm test             # faz o build, sobe o servidor, roda os testes do Vitest e desliga o servidor
```

## Convenções

- **Mantenha o projeto simples.** As únicas dependências são `next`, `react`, `react-dom` e `react-confetti`; as de desenvolvimento, `eslint`, `eslint-config-next`, `eslint-config-prettier`, `prettier`, `husky`, `lint-staged` e `vitest`. Não adicione outros pacotes sem o usuário pedir.
- Next.js com App Router e JavaScript (sem TypeScript). As versões ficam fixas em `package.json`.
- **Em arquivos `page.js` e `layout.js`, exporte só o que o Next aceita** (o componente padrão, `metadata` etc.). O que precisar ser reaproveitado fica em outro módulo.
- Prefira Server Components. Use `"use client"` só quando houver estado, efeitos ou eventos do navegador.
- Estilos em CSS puro. Defina cores como variáveis em `:root` e suporte tema claro e escuro.
- **Toda animação deve respeitar `prefers-reduced-motion`.**

## Verificação

- Rode `npm test`. Ele faz o build de produção, sobe o `next start` na porta 3100 (`tests/servidor.js`), roda os testes em `tests/**/*.test.js` e desliga o servidor no fim, mesmo quando algum teste falha. Os testes recebem o endereço do servidor com `inject("urlBase")`.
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
