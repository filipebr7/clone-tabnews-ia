import { createServer } from "node:http";
import { readFileSync } from "node:fs";

const port = Number(process.env.PORT) || 3000;

createServer((req, res) => {
  const html = readFileSync(new URL("./public/index.html", import.meta.url));
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
}).listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
