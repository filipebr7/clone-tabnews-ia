const URL_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

// O total de publicações vem no cabeçalho de paginação da API pública.
// Retorna null se a API estiver fora do ar ou responder algo inesperado.
export async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(URL_CONTEUDOS, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) && total >= 0 ? total : null;
  } catch {
    return null;
  }
}
