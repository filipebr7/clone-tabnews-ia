import { Client } from "pg";

// Na Vercel, a DATABASE_URL aponta para o Postgres do Neon, que exige SSL.
// Sem ela (no ambiente local), usa as credenciais separadas do .env.development.
function configuracaoDoBanco() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      // Exige SSL e confere o certificado do servidor.
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e a fecha no fim, mesmo quando a consulta falha.
export async function query(consulta) {
  const cliente = new Client(configuracaoDoBanco());

  await cliente.connect();
  try {
    return await cliente.query(consulta);
  } finally {
    await cliente.end();
  }
}
