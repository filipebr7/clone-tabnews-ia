# clone-tabnews-ia

Implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), feita com agentes de IA.

## Estado atual

O projeto está no começo. Por enquanto é só um servidor em Node.js puro, sem dependências, que mostra um "Hello World!" no centro da tela com um globo terrestre girando no final da linha. As funcionalidades do TabNews vão ser construídas a partir daqui.

## Rodando localmente

Requer Node.js 22 ou mais recente.

```bash
npm start    # http://localhost:3000 (a porta pode ser trocada com PORT=4000)
npm run dev  # reinicia o servidor a cada alteração
npm test     # testes com o runner nativo do Node (node:test)
```

## Estrutura

```
server.js          # servidor HTTP (node:http)
public/index.html  # página inicial
tests/             # testes
```
