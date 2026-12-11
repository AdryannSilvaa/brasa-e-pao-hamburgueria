import { useMemo, useState } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import CardProduto from '../components/CardProduto.jsx';
import { useCarrinho } from '../lib/carrinho.jsx';
import { useTitulo } from '../lib/hooks.js';
import { CATEGORIAS, PRODUTOS } from '../data/cardapio.js';
import { filtrarProdutos } from '../lib/filtro.js';


export default function Cardapio({ query }) {
  useTitulo('Cardápio · Brasa & Pão');
  const { setProdutoAberto } = useCarrinho();
  const inicial = new URLSearchParams(query).get('cat');
  const [categoria, setCategoria] = useState(CATEGORIAS.some((c) => c.id === inicial) ? inicial : 'todos');
  const [busca, setBusca] = useState('');

  const lista = useMemo(() => filtrarProdutos(PRODUTOS, { categoria, busca }), [categoria, busca]);
  const grupos = CATEGORIAS.map((c) => ({ ...c, itens: lista.filter((p) => p.categoria === c.id) })).filter((g) => g.itens.length);

  return (
    <div className="pagina-cardapio">
      <header className="cabecalho-pagina">
        <div className="container">
          <span className="sobretitulo">Cardápio</span>
          <h1>Escolha, <em>turbine</em> e peça.</h1>
          <p>Toque em um item para adicionar extras e observações. Os preços já incluem o molho da casa.</p>
        </div>
      </header>

      <div className="filtros-barra">
        <div className="container filtros-conteudo">
          <div className="abas" role="tablist" aria-label="Categorias">
            {[{ id: 'todos', nome: 'Tudo' }, ...CATEGORIAS].map((c) => (
              <button key={c.id} type="button" role="tab" aria-selected={categoria === c.id} className={categoria === c.id ? 'ativa' : ''} onClick={() => setCategoria(c.id)}>
                {c.nome}
              </button>
            ))}
          </div>
          <label className="busca">
            <FiSearch aria-hidden="true" />
            <input type="search" placeholder="Buscar: bacon, frango, shake…" value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar no cardápio" />
            {busca && <button type="button" onClick={() => setBusca('')} aria-label="Limpar busca"><FiX /></button>}
          </label>
        </div>
      </div>

      <div className="container secao-curta">
        {grupos.length === 0 && (
          <div className="vazio">
            <p>Nada encontrado para “{busca}”.</p>
            <button type="button" className="botao botao-contorno" onClick={() => { setBusca(''); setCategoria('todos'); }}>Limpar filtros</button>
          </div>
        )}
        {grupos.map((g) => (
          <section key={g.id} className="grupo" aria-labelledby={`g-${g.id}`}>
            <h2 id={`g-${g.id}`}>{g.nome} <small>{g.itens.length}</small></h2>
            <div className="grade-produtos">
              {g.itens.map((p, i) => <CardProduto key={p.id} produto={p} aoAbrir={setProdutoAberto} atraso={i * 50} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
