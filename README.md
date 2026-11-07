# Quiz Dexter: você conhece o Código?

Um quiz de 10 perguntas sobre a série **Dexter**, feito de presente pelo marido. Quem acerta 80% ou mais (8 de 10) ganha um prêmio de verdade.

## Como funciona

- **10 perguntas, uma por vez.** A ordem das perguntas e das alternativas muda a cada tentativa.
- **Sem limite de tentativas.** Quando não passa, o quiz mostra as perguntas erradas, mas mantém a resposta certa em sigilo.
- **Prêmio para quem acerta 80% ou mais:** um doce 🍬 ou uma pizza 🍕, com confirmação antes de registrar. A tela final serve de prova para cobrar o prêmio.
- **Easter egg:** escolher os dois ao mesmo tempo vira uma **pizza doce** 🍕🍫, com estrelas cadentes e fogos de artifício.

O visual imita uma lâmina de vidro de laboratório, com respingos de sangue discretos no fundo. As animações não aparecem para quem configurou o sistema para reduzir movimento.

## Tecnologias

- [Next.js](https://nextjs.org) 16 (App Router) e React 19
- Animações desenhadas em `<canvas>`, sem bibliotecas externas
- Jest e React Testing Library nos testes

## Rodando localmente

Requer Node.js 20.9 ou mais recente.

```bash
npm install
npm run dev     # servidor de desenvolvimento em http://localhost:3000
npm test        # testes
npm run build   # build de produção
npm start       # serve o build de produção
```

## Estrutura

```
app/
  page.js       # telas do quiz: início, perguntas, resultado e prêmio
  questions.js  # perguntas (a primeira alternativa de cada uma é a correta)
  effects.js    # confetes, estrelas cadentes e fogos de artifício
  globals.css   # estilos
  layout.js     # fontes e metadados
tests/
  page.test.js     # fluxo do quiz e escolha do prêmio
  effects.test.js  # animações
```

Para trocar ou adicionar perguntas, edite `app/questions.js` e coloque a resposta certa como primeira alternativa. A ordem é embaralhada na hora de exibir.

## Origem

O repositório nasceu como um clone do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), feito com agentes de IA, e depois virou este quiz. Por isso o nome `clone-tabnews-ia` continua.
