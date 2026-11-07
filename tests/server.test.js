import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { server } from "../server.js";

let baseUrl;

before(async () => {
  await new Promise((resolve) => server.listen(0, resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

test("GET / responde 200 com HTML", async () => {
  const res = await fetch(`${baseUrl}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /^text\/html; charset=utf-8/);
});

test("a página mostra Hello World! com o globo girando no final", async () => {
  const html = await (await fetch(`${baseUrl}/`)).text();
  assert.match(html, /<html lang="pt-BR">/);
  assert.match(html, /Hello World!<span class="globe"/);
  for (const face of ["🌍", "🌎", "🌏"]) assert.ok(html.includes(face), face);
  assert.match(html, /@keyframes spin/);
  assert.match(html, /prefers-reduced-motion: reduce/);
});

test("HEAD / responde sem corpo", async () => {
  const res = await fetch(`${baseUrl}/`, { method: "HEAD" });
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "");
});

test("rota desconhecida responde 404", async () => {
  const res = await fetch(`${baseUrl}/nao-existe`);
  assert.equal(res.status, 404);
});
