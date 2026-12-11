import { useEffect, useRef } from 'react';
import { FiX, FiMinus, FiPlus, FiTrash2, FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import { useCarrinho } from '../lib/carrinho.jsx';
import { PRODUTOS, ADICIONAIS } from '../data/cardapio.js';
import { formatarPreco, FRETE_GRATIS_A_PARTIR } from '../lib/pedido.js';
import { navegar } from '../lib/hooks.js';

export function LinhaItem({ item, editavel = true }) {
  const { despachar } = useCarrinho();
  const produto = PRODUTOS.find((p) => p.id === item.produtoId);
  if (!produto) return null;
  const extras = item.adicionais.map((id) => ADICIONAIS.find((a) => a.id === id)?.nome).filter(Boolean);
  return (
    <li className="linha-item">
      <img src={produto.foto.replace('w=900', 'w=200')} alt="" width="64" height="64" />
      <div className="linha-info">
        <strong>{produto.nome}</strong>
        {extras.length > 0 && <small>+ {extras.join(', ')}</small>}
        {item.observacao && <small className="obs">“{item.observacao}”</small>}
        {editavel ? (
          <div className="seletor pequeno">
            <button type="button" aria-label="Diminuir" onClick={() => despachar({ tipo: 'quantidade', chave: item.chave, quantidade: item.quantidade - 1 })}>
              {item.quantidade === 1 ? <FiTrash2 /> : <FiMinus />}
            </button>
            <output>{item.quantidade}</output>
            <button type="button" aria-label="Aumentar" onClick={() => despachar({ tipo: 'quantidade', chave: item.chave, quantidade: item.quantidade + 1 })}><FiPlus /></button>
          </div>
        ) : (
          <small>{item.quantidade}x {formatarPreco(item.unitario)}</small>
        )}
      </div>
      <span className="linha-preco">{formatarPreco(item.unitario * item.quantidade)}</span>
    </li>
  );
}

export default function Sacola() {
  const { itens, aberto, setAberto, despachar } = useCarrinho();
  const fecharRef = useRef(null);
  const subtotal = itens.reduce((s, i) => s + i.unitario * i.quantidade, 0);
  const falta = Math.max(0, FRETE_GRATIS_A_PARTIR - subtotal);
  const progresso = Math.min(100, (subtotal / FRETE_GRATIS_A_PARTIR) * 100);

  useEffect(() => {
    if (!aberto) return undefined;
    fecharRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const tecla = (e) => e.key === 'Escape' && setAberto(false);
    window.addEventListener('keydown', tecla);
    return () => {
      window.removeEventListener('keydown', tecla);
      document.body.style.overflow = '';
    };
  }, [aberto, setAberto]);

  return (
    <div className={`sacola-fundo ${aberto ? 'aberta' : ''}`} onMouseDown={(e) => e.target === e.currentTarget && setAberto(false)} aria-hidden={!aberto}>
      <aside className="sacola" role="dialog" aria-modal="true" aria-label="Sua sacola" inert={aberto ? undefined : ''}>
        <header>
          <h2>Sua sacola</h2>
          <button ref={fecharRef} type="button" className="icone" onClick={() => setAberto(false)} aria-label="Fechar sacola"><FiX /></button>
        </header>

        {itens.length === 0 ? (
          <div className="sacola-vazia">
            <FiShoppingBag />
            <p>Sua sacola está vazia.</p>
            <button type="button" className="botao botao-brasa" onClick={() => { setAberto(false); navegar('/cardapio'); }}>Ver cardápio</button>
          </div>
        ) : (
          <>
            <div className="frete-barra">
              <p>{falta > 0 ? <>Faltam <b>{formatarPreco(falta)}</b> para frete grátis</> : <b>Frete grátis liberado!</b>}</p>
              <div className="trilho"><span style={{ width: `${progresso}%` }} /></div>
            </div>
            <ul className="sacola-itens">
              {itens.map((item) => <LinhaItem key={item.chave} item={item} />)}
            </ul>
            <button type="button" className="limpar" onClick={() => despachar({ tipo: 'limpar' })}>Esvaziar sacola</button>
            <footer>
              <div className="sacola-subtotal"><span>Subtotal</span><strong>{formatarPreco(subtotal)}</strong></div>
              <button type="button" className="botao botao-brasa botao-largo" onClick={() => { setAberto(false); navegar('/pedido'); }}>
                Finalizar pedido <FiArrowRight />
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
