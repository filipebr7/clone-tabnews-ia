# AGENTS.md

## O projeto

Clone do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), construído com agentes de IA. O projeto cresce aos poucos, a partir de uma base mínima.

Todo o texto da interface, dos testes, da documentação e das mensagens de commit é em **português do Brasil**.

## Comandos

```bash
npm start    # servidor (porta em PORT, padrão 3000)
npm run dev  # servidor reiniciando a cada alteração
npm test     # testes (node:test)
```

## Convenções

- **Node.js puro, sem dependências.** Use os módulos nativos (`node:http`, `node:test`, `node:assert` etc.). Não adicione frameworks nem pacotes do npm sem o usuário pedir.
- O projeto usa ES modules (`"type": "module"`).
- `server.js` exporta o `server` e só chama `listen` quando é executado diretamente. Assim os testes sobem o servidor numa porta aleatória (`listen(0)`).
- Páginas usam HTML e CSS sem build. Defina cores como variáveis em `:root` e suporte tema claro e escuro.
- **Toda animação deve respeitar `prefers-reduced-motion`.**

## Testes

- Testes ficam em `tests/` e rodam com `node --test`.
- Teste o servidor por HTTP, com `fetch`, em vez de chamar funções internas.

## Verificação visual

- Para ver páginas e animações de verdade, use um navegador headless (por exemplo, Playwright) instalado **fora** do projeto, sem adicioná-lo ao `package.json`.
- Confira em viewport de celular e de desktop.
- Encerre o servidor antigo antes de subir outro. Não use `pkill -f` com um padrão que também apareça no comando atual, senão o próprio shell é encerrado.

## Fluxo de trabalho

- Só faça commit ou push quando o usuário pedir. Ele revisa antes.
- O trabalho é integrado na `main`. Branches de feature são apagadas depois do merge.
