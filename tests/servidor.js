import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { parseEnv } from "node:util";
import { Client } from "pg";

// Porta diferente da 3000 para não esbarrar num `npm run dev` ou `npm start`
// que esteja rodando ao mesmo tempo.
const PORTA = 3100;
const URL_BASE = `http://localhost:${PORTA}`;
const TEMPO_LIMITE = 30_000;

// O `next start` roda em produção e não carrega o `.env.development`, então as
// credenciais do banco local são passadas a ele aqui.
const ENV_DESENVOLVIMENTO = parseEnv(readFileSync(".env.development", "utf8"));

// Sobe o build de produção (feito antes pelo `npm test`) uma vez para todos os
// testes e devolve a função que o desliga no fim.
export default async function setup(projeto) {
  await esperarBanco();

  const servidor = spawn("npx", ["next", "start", "--port", String(PORTA)], {
    stdio: ["ignore", "inherit", "inherit"],
    env: { ...process.env, ...ENV_DESENVOLVIMENTO },
    // Num grupo de processos próprio, para encerrar o servidor e os filhos dele.
    detached: true,
  });

  const desligar = () => {
    try {
      process.kill(-servidor.pid, "SIGTERM");
    } catch {
      // O servidor já tinha encerrado.
    }
  };

  try {
    await esperarServidor(servidor);
  } catch (erro) {
    desligar();
    throw erro;
  }

  projeto.provide("urlBase", URL_BASE);
  return desligar;
}

async function esperarServidor(servidor) {
  let encerrou = false;
  servidor.once("exit", () => (encerrou = true));
  const limite = Date.now() + TEMPO_LIMITE;

  while (Date.now() < limite) {
    if (encerrou) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }
    try {
      await fetch(URL_BASE);
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${TEMPO_LIMITE / 1000}s.`);
}

// O contêiner do Postgres aceita conexões alguns segundos depois de subir.
async function esperarBanco() {
  const limite = Date.now() + TEMPO_LIMITE;

  while (Date.now() < limite) {
    const cliente = new Client({
      host: ENV_DESENVOLVIMENTO.POSTGRES_HOST,
      port: ENV_DESENVOLVIMENTO.POSTGRES_PORT,
      user: ENV_DESENVOLVIMENTO.POSTGRES_USER,
      password: ENV_DESENVOLVIMENTO.POSTGRES_PASSWORD,
      database: ENV_DESENVOLVIMENTO.POSTGRES_DB,
    });
    try {
      await cliente.connect();
      await cliente.query("SELECT 1");
      return;
    } catch {
      await new Promise((resolver) => setTimeout(resolver, 250));
    } finally {
      await cliente.end().catch(() => {});
    }
  }

  throw new Error(
    `O banco não respondeu em ${TEMPO_LIMITE / 1000}s. Ele está rodando (npm run services:up)?`,
  );
}
