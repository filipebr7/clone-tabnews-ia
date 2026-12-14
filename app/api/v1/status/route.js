import { query } from "../../../../infra/database.js";

export async function GET() {
  const atualizadoEm = new Date().toISOString();

  const resultado = await query({
    text: `
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::int AS max_connections,
        (SELECT count(*)::int FROM pg_stat_activity WHERE datname = $1) AS opened_connections
    `,
    values: [process.env.POSTGRES_DB],
  });
  const banco = resultado.rows[0];

  return Response.json({
    updated_at: atualizadoEm,
    dependencies: {
      database: {
        // ERRO DE PROPÓSITO: versão fixa no lugar da que vem do banco.
        version: "18.0",
        max_connections: banco.max_connections,
        opened_connections: banco.opened_connections,
      },
    },
  });
}
