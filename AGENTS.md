# AGENTS.md

## O projeto

Quiz sobre a série **Dexter**, feito pelo marido de presente para a esposa. Apesar do nome do repositório (`clone-tabnews-ia`), **não é um clone do TabNews**.

O público é uma pessoa só, então tom e conteúdo são pessoais e carinhosos. Todo o texto da interface, dos testes e das mensagens de commit é em **português do Brasil**.

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm test        # testes (Jest + jsdom)
npm run build   # build de produção; rode antes de dar algo como pronto
npm start       # serve o build
```

## Convenções

- Projeto em Next.js com App Router e JavaScript (sem TypeScript). Versões em `package.json`.
- **Não exporte nada além do componente padrão em `app/page.js`.** O Next restringe os exports de páginas. O que os testes precisam importar fica em módulos separados dentro de `app/`.
- **Em `app/questions.js`, a primeira alternativa (`a[0]`) é sempre a correta.** A ordem é embaralhada só na exibição.
- Cores são tokens em `:root` no `app/globals.css`. O tema é só escuro.
- **Easter eggs não têm dica na interface.** A graça é ela descobrir sozinha.
- **Toda animação deve respeitar `prefers-reduced-motion`** e terminar limpando o canvas.

## Testes

- O jsdom não implementa canvas 2D, `matchMedia` nem `scrollTo`. Os dublês ficam em `tests/setup.js` (inclui `fakeContext()`).
- Testes de página jogam o quiz pela interface e mockam os efeitos visuais. A resposta certa vem de `QUESTIONS` (`a[0]`).
- Para atrasos com `setTimeout`, use fake timers do Jest.
- Para animações, controle `requestAnimationFrame` manualmente e confira as chamadas no contexto falso.

## Verificação visual

- Para ver animações de verdade, use um navegador headless (por exemplo, Playwright) instalado **fora** do projeto, sem adicioná-lo ao `package.json`.
- Teste com um build de produção numa viewport de celular, além da de desktop.
- O processo do `next start` aparece como `next-server`. Encerre o servidor antigo antes de subir outro, senão ele continua servindo o build anterior.

## Fluxo de trabalho

- Só faça commit ou push quando o usuário pedir. Ele revisa antes.
- O trabalho é integrado na `main`. Branches de feature são apagadas depois do merge.
