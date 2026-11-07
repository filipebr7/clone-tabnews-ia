# clone-tabnews-ia

Implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), feita com agentes de IA.

## Estado atual

O projeto está no começo. Por enquanto é só uma página em Next.js que mostra um "Hello World!" no centro da tela com um globo terrestre girando no final da linha. As funcionalidades do TabNews vão ser construídas a partir daqui.

## Rodando localmente

Requer Node.js 20.9 ou mais recente.

```bash
npm install
npm run dev    # servidor de desenvolvimento em http://localhost:3000
npm run build  # build de produção
npm start      # serve o build de produção
```

## Estrutura

```
app/
  layout.js    # HTML base e metadados
  page.js      # página inicial
  globals.css  # estilos
```
