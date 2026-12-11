// Roteamento por hash (#/estoque?marca=Porsche). Funciona no GitHub Pages sem configurar o servidor.

/** Separa "#/veiculo/abc?x=1" em { caminho: '/veiculo/abc', query: 'x=1' }. */
export function lerHash(hash) {
  const semCerquilha = String(hash ?? '').replace(/^#/, '') || '/';
  const [caminhoBruto, query = ''] = semCerquilha.split('?');
  const caminho = '/' + caminhoBruto.replace(/^\/+|\/+$/g, '');
  return { caminho, query };
}

/** Casa o caminho com um padrão como "/veiculo/:slug". Devolve os parâmetros ou null. */
export function casarRota(padrao, caminho) {
  const partesPadrao = padrao.split('/').filter(Boolean);
  const partesCaminho = caminho.split('/').filter(Boolean);
  if (partesPadrao.length !== partesCaminho.length) return null;

  const params = {};
  for (let i = 0; i < partesPadrao.length; i++) {
    const p = partesPadrao[i];
    if (p.startsWith(':')) params[p.slice(1)] = decodeURIComponent(partesCaminho[i]);
    else if (p !== partesCaminho[i]) return null;
  }
  return params;
}
