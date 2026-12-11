import { FiPlus } from 'react-icons/fi';
import { formatarPreco } from '../lib/pedido.js';

export default function CardProduto({ produto, aoAbrir, atraso = 0 }) {
  return (
    <article className="card-produto" style={{ animationDelay: `${atraso}ms` }}>
      <button type="button" className="card-produto-botao" onClick={() => aoAbrir(produto)} aria-label={`Ver ${produto.nome}, ${formatarPreco(produto.preco)}`}>
        <div className="card-produto-foto">
          <img src={produto.foto} alt="" loading="lazy" width="600" height="450" />
          {produto.tags[0] && <span className="selo">{produto.tags[0]}</span>}
        </div>
        <div className="card-produto-corpo">
          <h3>{produto.nome}</h3>
          <p>{produto.descricao}</p>
          <div className="card-produto-rodape">
            <strong>{formatarPreco(produto.preco)}</strong>
            <span className="mais" aria-hidden="true"><FiPlus /></span>
          </div>
        </div>
      </button>
    </article>
  );
}
