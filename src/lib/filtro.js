// Busca sem acento e filtro por categoria do cardápio.
const normalizar = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function filtrarProdutos(produtos, { categoria = 'todos', busca = '' } = {}) {
  const termo = normalizar(busca.trim());
  return produtos.filter((p) => {
    if (categoria !== 'todos' && p.categoria !== categoria) return false;
    if (!termo) return true;
    return normalizar(`${p.nome} ${p.descricao} ${p.tags.join(' ')}`).includes(termo);
  });
}
