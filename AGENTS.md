# AGENTS.md

## O projeto

Clone do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), construído com agentes de IA. O projeto cresce aos poucos, a partir de uma base mínima.

Todo o texto da interface, da documentação e das mensagens de commit é em **português do Brasil**.

## Comandos

```bash
npm start    # servidor (porta em PORT, padrão 3000)
npm run dev  # servidor reiniciando a cada alteração
```

## Convenções

- **Mantenha o projeto simples.** Use Node.js puro, com os módulos nativos (`node:http`, `node:fs` etc.), e não adicione frameworks, pacotes do npm nem testes sem o usuário pedir.
- O projeto usa ES modules (`"type": "module"`).
- Páginas usam HTML e CSS sem build. Defina cores como variáveis em `:root` e suporte tema claro e escuro.
- **Toda animação deve respeitar `prefers-reduced-motion`.**

## Verificação

- Sem testes automatizados, confira as mudanças subindo o servidor e abrindo a página.
- Para ver páginas e animações de verdade, use um navegador headless (por exemplo, Playwright) instalado **fora** do projeto, sem adicioná-lo ao `package.json`.
- Confira em viewport de celular e de desktop.
- Encerre o servidor antigo antes de subir outro. Não use `pkill -f` com um padrão que também apareça no comando atual, senão o próprio shell é encerrado.

## Fluxo de trabalho

- Só faça commit ou push quando o usuário pedir. Ele revisa antes.
- **Mensagens de commit seguem o Conventional Commits**: `tipo(escopo opcional): descrição`, com corpo e, quando houver, rodapé `BREAKING CHANGE:`. Tipos: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- O trabalho é integrado na `main`. Branches de feature são apagadas depois do merge.
