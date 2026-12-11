import { useEffect, useRef, useState } from 'react';
import { FiX, FiMinus, FiPlus, FiCheck } from 'react-icons/fi';
import { ADICIONAIS } from '../data/cardapio.js';
import { formatarPreco, precoUnitario } from '../lib/pedido.js';
import { useCarrinho } from '../lib/carrinho.jsx';

export default function ModalProduto({ produto, aoFechar }) {
  const { despachar, avisar } = useCarrinho();
  const [escolhidos, setEscolhidos] = useState([]);
  const [observacao, setObservacao] = useState('');
  const [quantidade, setQuantidade] = useState(1);
  const fecharRef = useRef(null);

  useEffect(() => {
    const anterior = document.activeElement;
    fecharRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const tecla = (e) => e.key === 'Escape' && aoFechar();
    window.addEventListener('keydown', tecla);
    return () => {
      window.removeEventListener('keydown', tecla);
      document.body.style.overflow = '';
      anterior?.focus?.();
    };
  }, [aoFechar]);

  const opcoes = ADICIONAIS.filter((a) => produto.adicionais.includes(a.id));
  const unitario = precoUnitario(produto, escolhidos, ADICIONAIS);
  const alternar = (id) => setEscolhidos((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));

  const adicionar = () => {
    despachar({ tipo: 'adicionar', produtoId: produto.id, adicionais: escolhidos, observacao, quantidade, unitario });
    avisar(`${quantidade}x ${produto.nome} na sacola`);
    aoFechar();
  };

  return (
    <div className="modal-fundo" onMouseDown={(e) => e.target === e.currentTarget && aoFechar()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        <button ref={fecharRef} type="button" className="modal-fechar" onClick={aoFechar} aria-label="Fechar"><FiX /></button>
        <div className="modal-foto"><img src={produto.foto.replace('w=900', 'w=1200')} alt={produto.nome} /></div>
        <div className="modal-corpo">
          <h2 id="modal-titulo">{produto.nome}</h2>
          <p className="modal-descricao">{produto.descricao}</p>
          <strong className="modal-preco">{formatarPreco(produto.preco)}</strong>

          {opcoes.length > 0 && (
            <fieldset className="adicionais">
              <legend>Turbine seu pedido <small>opcional</small></legend>
              {opcoes.map((a) => {
                const marcado = escolhidos.includes(a.id);
                return (
                  <label key={a.id} className={marcado ? 'marcado' : ''}>
                    <input type="checkbox" checked={marcado} onChange={() => alternar(a.id)} />
                    <span className="caixa" aria-hidden="true">{marcado && <FiCheck />}</span>
                    <span className="nome">{a.nome}</span>
                    <span className="valor">+ {formatarPreco(a.preco)}</span>
                  </label>
                );
              })}
            </fieldset>
          )}

          <label className="campo">
            <span>Alguma observação?</span>
            <textarea rows="2" maxLength={140} placeholder="Ex.: sem cebola, ponto da carne bem passado…" value={observacao} onChange={(e) => setObservacao(e.target.value)} />
          </label>
        </div>
        <div className="modal-rodape">
          <div className="seletor" aria-label="Quantidade">
            <button type="button" onClick={() => setQuantidade((q) => Math.max(1, q - 1))} aria-label="Diminuir" disabled={quantidade <= 1}><FiMinus /></button>
            <output aria-live="polite">{quantidade}</output>
            <button type="button" onClick={() => setQuantidade((q) => Math.min(20, q + 1))} aria-label="Aumentar"><FiPlus /></button>
          </div>
          <button type="button" className="botao botao-brasa" onClick={adicionar}>
            Adicionar <span>{formatarPreco(unitario * quantidade)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
