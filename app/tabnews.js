const URL_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

// O total de publicações vem no cabeçalho de paginação da API pública.
// Retorna null se a API estiver fora do ar ou responder algo inesperado.
// A resposta fica em cache por um minuto: o total não precisa ser em tempo
// real, e assim a página é servida pronta em vez de esperar a API a cada visita.
export async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(URL_CONTEUDOS, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) && total >= 0 ? total : null;
  } catch {
    return null;
  }
}
