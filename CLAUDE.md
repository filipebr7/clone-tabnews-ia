# CLAUDE.md

## O projeto

Quiz sobre a série **Dexter**, feito pelo marido de presente para a esposa. Apesar do nome do repositório (`clone-tabnews-ia`), **não é um clone do TabNews**. O projeto começou assim e depois virou este quiz (ver a seção "Origem" do `README.md`).

São 10 perguntas, uma por vez. Quem acerta 80% ou mais (`PASS_RATIO`) escolhe um prêmio: doce ou pizza, com confirmação antes de registrar. Escolher os dois é um easter egg que vira **pizza doce**, com estrelas cadentes e fogos de artifício.

O público é uma pessoa só, então tom e conteúdo são pessoais e carinhosos. Todo o texto da interface, dos testes e das mensagens de commit é em **português do Brasil**.

## Comandos

```bash
npm run dev     # http://localhost:3000
npm test        # Jest (jsdom)
npm run build   # build de produção; rode antes de dar algo como pronto
npm start       # serve o build
```

Stack: Next.js 16 (App Router, JavaScript, sem TypeScript) e React 19. Exige Node.js 20.9 ou mais recente.

## Estrutura

- `app/page.js`: componente cliente com todas as telas (início, pergunta, resultado e prêmio) e o fundo de respingos (`Splatter`).
- `app/questions.js`: as perguntas. **A primeira alternativa (`a[0]`) é sempre a correta.** `newRound()` embaralha perguntas e alternativas na hora de exibir.
- `app/effects.js`: `launchConfetti` e `launchStarshow` (o easter egg), desenhados em canvas. Ambos retornam `true` quando a animação começa e `false` quando não há canvas, quando não há contexto 2D ou quando `prefers-reduced-motion` está ativo.
- `app/globals.css`: tokens de cor em `:root` (`--blood`, `--gold` etc.). O tema é só escuro.
- `tests/`: `setup.js` (dublês), `page.test.js` (fluxo) e `effects.test.js` (animações).

## Convenções e armadilhas

- **Não exporte nada além do componente padrão em `app/page.js`.** O Next restringe os exports de páginas. Constantes e funções que os testes precisam usar ficam em módulos separados, como `questions.js` e `effects.js`.
- **O easter egg não pode ter dica na interface.** A graça é ela descobrir sozinha que dá para marcar os dois.
- **Os dois botões de prêmio são toggles** (`aria-pressed`). A lista `selected` é sempre mantida na ordem `["doce", "pizza"]`, e `resolvePrize` transforma dois itens em `"pizza-doce"`.
- **A pizza doce usa um canvas próprio** (`starsRef`), separado do canvas de confetes. Assim as duas animações não apagam uma à outra quando acontecem perto. Ao confirmar a pizza doce, os confetes não disparam.
- **Toda animação nova deve respeitar `prefers-reduced-motion`** e terminar limpando o canvas.
- Depois de responder, há um atraso de 320 ms antes da próxima pergunta. Nos testes, use fake timers e `jest.advanceTimersByTime(400)`.

## Testes

- O jsdom não implementa canvas 2D, `matchMedia` nem `scrollTo`. `tests/setup.js` cria dublês para eles em cada teste e exporta `fakeContext()`.
- `page.test.js` mocka `../app/effects` e joga o quiz inteiro pela interface. A resposta certa de cada pergunta vem de `QUESTIONS` (`a[0]`).
- `effects.test.js` roda os quadros de `requestAnimationFrame` manualmente e confere as chamadas no contexto falso.

## Verificação visual

Para ver as animações de verdade, use Playwright fora do projeto, no diretório de rascunho, para não poluir o `package.json`. Rode `npm run build` e `npx next start -p 3123`, jogue o quiz numa viewport de celular (390×844) e tire screenshots durante a animação.

O processo do `next start` aparece como `next-server`. Mate o servidor antigo antes de subir outro, senão ele continua servindo o build anterior.

## Fluxo de trabalho com o usuário

- Só faça commit ou push quando o usuário pedir. Ele revisa antes.
- O trabalho é integrado direto na `main` (remoto: `github.com/filipebr7/clone-tabnews-ia`). Branches de feature são apagadas depois do merge.
- O `README.md` descreve o easter egg. Se o repositório for público, a surpresa fica exposta.
