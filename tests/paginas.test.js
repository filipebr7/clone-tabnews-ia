import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /", () => {
  test("responde 200 e mostra Hello World!", async () => {
    const resposta = await fetch(urlBase);
    const html = await resposta.text();

    expect(resposta.status).toBe(200);
    expect(html).toContain("Hello World!");
  });
});

describe("GET de um endereço que não existe", () => {
  test("responde 404", async () => {
    const resposta = await fetch(`${urlBase}/pagina-que-nao-existe`);

    expect(resposta.status).toBe(404);
  });
});
