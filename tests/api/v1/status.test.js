import { describe, expect, inject, test } from "vitest";

const urlBase = inject("urlBase");

describe("GET /api/v1/status", () => {
  test("responde 200 com a data atual e os dados do banco", async () => {
    const antes = Date.now();
    const resposta = await fetch(`${urlBase}/api/v1/status`);
    const depois = Date.now();
    const corpo = await resposta.json();

    expect(resposta.status).toBe(200);

    const atualizadoEm = Date.parse(corpo.updated_at);
    expect(new Date(atualizadoEm).toISOString()).toBe(corpo.updated_at);
    expect(atualizadoEm).toBeGreaterThanOrEqual(antes - 1000);
    expect(atualizadoEm).toBeLessThanOrEqual(depois + 1000);

    expect(corpo.dependencies.database).toEqual({
      version: "19.0",
      max_connections: 100,
      // Só a conexão aberta pela própria rota.
      opened_connections: 1,
    });
  });

  // ERRO DE PROPÓSITO: teste sem expect.
  test("responde em JSON", async () => {
    await fetch(`${urlBase}/api/v1/status`);
  });

  test("não guarda a resposta em cache", async () => {
    const primeira = await (await fetch(`${urlBase}/api/v1/status`)).json();
    await new Promise((resolver) => setTimeout(resolver, 10));
    const segunda = await (await fetch(`${urlBase}/api/v1/status`)).json();

    expect(segunda.updated_at).not.toBe(primeira.updated_at);
  });
});
