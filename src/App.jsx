import { useCallback, useEffect } from 'react';
import { FiShoppingBag } from 'react-icons/fi';
import Navbar from './components/Navbar.jsx';
import Rodape from './components/Rodape.jsx';
import Sacola from './components/Sacola.jsx';
import ModalProduto from './components/ModalProduto.jsx';
import Inicio from './pages/Inicio.jsx';
import Cardapio from './pages/Cardapio.jsx';
import Pedido from './pages/Pedido.jsx';
import Sobre from './pages/Sobre.jsx';
import NaoEncontrado from './pages/NaoEncontrado.jsx';
import { useRota } from './lib/hooks.js';
import { casarRota } from './lib/rotas.js';
import { useCarrinho } from './lib/carrinho.jsx';
import { formatarPreco } from './lib/pedido.js';

const ROTAS = [
  { padrao: '/', pagina: () => <Inicio />, sobreImagem: true },
  { padrao: '/cardapio', pagina: (_, q) => <Cardapio query={q} /> },
  { padrao: '/pedido', pagina: () => <Pedido />, semBarra: true },
  { padrao: '/sobre', pagina: () => <Sobre />, sobreImagem: true },
];

export default function App() {
  const { caminho, query } = useRota();
  const { itens, quantidade, setAberto, aviso, produtoAberto, setProdutoAberto } = useCarrinho();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setProdutoAberto(null);
  }, [caminho, setProdutoAberto]);

  const fecharProduto = useCallback(() => setProdutoAberto(null), [setProdutoAberto]);

  let rota = null;
  let params = null;
  for (const r of ROTAS) {
    params = casarRota(r.padrao, caminho);
    if (params) { rota = r; break; }
  }
  const subtotal = itens.reduce((s, i) => s + i.unitario * i.quantidade, 0);

  return (
    <>
      <a className="pular" href="#conteudo" onClick={(e) => { e.preventDefault(); document.getElementById('conteudo')?.focus(); }}>Pular para o conteúdo</a>
      <Navbar caminho={caminho} sobreImagem={Boolean(rota?.sobreImagem)} />
      <main id="conteudo" tabIndex={-1} key={caminho} className="transicao">
        {rota ? rota.pagina(params, query) : <NaoEncontrado />}
      </main>
      <Rodape />
      {quantidade > 0 && !rota?.semBarra && (
        <button type="button" className="barra-sacola" onClick={() => setAberto(true)}>
          <span className="barra-qtd"><FiShoppingBag /> {quantidade} {quantidade === 1 ? 'item' : 'itens'}</span>
          <span>Ver sacola</span>
          <strong>{formatarPreco(subtotal)}</strong>
        </button>
      )}
      <Sacola />
      {produtoAberto && <ModalProduto key={produtoAberto.id} produto={produtoAberto} aoFechar={fecharProduto} />}
      <div className="toast-area" aria-live="polite">{aviso && <div key={aviso.id} className="toast">{aviso.texto}</div>}</div>
    </>
  );
}
