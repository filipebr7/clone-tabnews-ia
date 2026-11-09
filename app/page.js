import { connection } from "next/server";
import Confete from "./confete";
import { buscarTotalDeConteudos } from "./tabnews";

export default async function Home() {
  await connection();
  const total = await buscarTotalDeConteudos();

  return (
    <main className="em-construcao">
      <Confete />
      <p className="selo">🚧 Em construção</p>
      <h1>Hello World!</h1>
      <p className="total">
        {total === null ? (
          "Não foi possível carregar o total de conteúdos do TabNews agora."
        ) : (
          <>
            <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos
            publicados no TabNews
          </>
        )}
      </p>
      <a className="link" href="https://www.tabnews.com.br">
        Acesse o TabNews oficial →
      </a>
    </main>
  );
}
