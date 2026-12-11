import { useMemo, useState } from 'react';
import { FiArrowLeft, FiCheckCircle, FiTag } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from '../components/Basicos.jsx';
import { LinhaItem } from '../components/Sacola.jsx';
import { useCarrinho } from '../lib/carrinho.jsx';
import { useTitulo } from '../lib/hooks.js';
import { calcularTotais, validarPedido, montarMensagem, linkWhatsApp, formatarPreco, calcularDesconto, CUPONS, situacaoLoja } from '../lib/pedido.js';
import { BAIRROS, LOJA, PRODUTOS, ADICIONAIS } from '../data/cardapio.js';
import { textoSituacao } from '../components/StatusLoja.jsx';

const VAZIO = { nome: '', telefone: '', modo: 'entrega', bairro: '', endereco: '', complemento: '', pagamento: 'pix', troco: '', cupom: '' };

export default function Pedido() {
  useTitulo('Finalizar pedido · Brasa & Pão');
  const { itens, despachar } = useCarrinho();
  const [dados, setDados] = useState(VAZIO);
  const [tocado, setTocado] = useState(false);
  const [cupomDigitado, setCupomDigitado] = useState('');
  const [enviado, setEnviado] = useState(null);

  const bairro = BAIRROS.find((b) => b.id === dados.bairro) ?? null;
  const totais = useMemo(() => calcularTotais(itens, { modo: dados.modo, bairro, cupom: dados.cupom }), [itens, dados.modo, bairro, dados.cupom]);
  const erros = validarPedido(dados, totais);
  const loja = situacaoLoja(new Date(), LOJA.horarios);
  const mudar = (campo) => (e) => setDados((d) => ({ ...d, [campo]: e.target.value }));
  const erro = (campo) => (tocado && erros[campo] ? <small className="erro" role="alert">{erros[campo]}</small> : null);

  const aplicarCupom = () => {
    const codigo = cupomDigitado.trim().toUpperCase();
    setDados((d) => ({ ...d, cupom: codigo }));
  };
  const cupomInfo = dados.cupom && CUPONS[dados.cupom];
  const cupomValido = cupomInfo && calcularDesconto(totais.subtotal, dados.cupom) > 0;

  const enviar = (e) => {
    e.preventDefault();
    setTocado(true);
    if (Object.keys(erros).length) {
      document.querySelector('.erro, [aria-invalid="true"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const texto = montarMensagem({ itens, produtos: PRODUTOS, adicionais: ADICIONAIS, dados, totais, bairroNome: bairro?.nome ?? '' });
    const url = linkWhatsApp(LOJA.whatsapp, texto);
    window.open(url, '_blank', 'noopener');
    setEnviado({ url, total: totais.total, nome: dados.nome.trim().split(' ')[0] });
    despachar({ tipo: 'limpar' });
  };

  if (enviado) {
    return (
      <section className="pagina-pedido confirmacao">
        <div className="container estreito">
          <FiCheckCircle className="confirmacao-icone" />
          <h1>Valeu, {enviado.nome}!</h1>
          <p>Abrimos o WhatsApp com o seu pedido de <b>{formatarPreco(enviado.total)}</b>. É só tocar em enviar por lá; a cozinha confirma em seguida.</p>
          <div className="confirmacao-botoes">
            <a className="botao botao-whats" href={enviado.url} target="_blank" rel="noreferrer"><FaWhatsapp /> Abrir o WhatsApp de novo</a>
            <Link to="/cardapio" className="botao botao-contorno">Voltar ao cardápio</Link>
          </div>
        </div>
      </section>
    );
  }

  if (itens.length === 0) {
    return (
      <section className="pagina-pedido confirmacao">
        <div className="container estreito">
          <h1>Sua sacola está vazia</h1>
          <p>Escolha seus burgers no cardápio e volte aqui para finalizar.</p>
          <Link to="/cardapio" className="botao botao-brasa">Ver cardápio</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="pagina-pedido">
      <div className="container">
        <Link to="/cardapio" className="voltar"><FiArrowLeft /> Continuar comprando</Link>
        <h1>Finalizar pedido</h1>
        {!loja.aberto && <p className="aviso-fechado">Estamos fechados agora ({textoSituacao(loja)}). Você pode enviar o pedido e ele será preparado na abertura.</p>}

        <form className="checkout" onSubmit={enviar} noValidate>
          <div className="checkout-form">
            <fieldset>
              <legend>1. Como você quer receber?</legend>
              <div className="opcoes-modo">
                {[{ v: 'entrega', t: 'Entrega', d: LOJA.tempoEntrega }, { v: 'retirada', t: 'Retirar no balcão', d: 'cerca de 20 min' }].map((o) => (
                  <label key={o.v} className={`opcao ${dados.modo === o.v ? 'marcada' : ''}`}>
                    <input type="radio" name="modo" value={o.v} checked={dados.modo === o.v} onChange={mudar('modo')} />
                    <strong>{o.t}</strong><small>{o.d}</small>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>2. Seus dados</legend>
              <div className="duas-colunas">
                <label className="campo"><span>Nome</span><input value={dados.nome} onChange={mudar('nome')} autoComplete="name" aria-invalid={tocado && !!erros.nome} />{erro('nome')}</label>
                <label className="campo"><span>WhatsApp</span><input value={dados.telefone} onChange={mudar('telefone')} inputMode="tel" autoComplete="tel" placeholder="(14) 99999-9999" aria-invalid={tocado && !!erros.telefone} />{erro('telefone')}</label>
              </div>
              {dados.modo === 'entrega' && (
                <>
                  <label className="campo"><span>Bairro</span>
                    <select value={dados.bairro} onChange={mudar('bairro')} aria-invalid={tocado && !!erros.bairro}>
                      <option value="">Selecione…</option>
                      {BAIRROS.map((b) => <option key={b.id} value={b.id}>{b.nome} – {formatarPreco(b.taxa)}</option>)}
                    </select>{erro('bairro')}
                  </label>
                  <div className="duas-colunas">
                    <label className="campo"><span>Rua e número</span><input value={dados.endereco} onChange={mudar('endereco')} autoComplete="street-address" aria-invalid={tocado && !!erros.endereco} />{erro('endereco')}</label>
                    <label className="campo"><span>Complemento <small>opcional</small></span><input value={dados.complemento} onChange={mudar('complemento')} placeholder="Apto, bloco, referência" /></label>
                  </div>
                </>
              )}
            </fieldset>

            <fieldset>
              <legend>3. Pagamento <small>na entrega ou retirada</small></legend>
              <div className="opcoes-pagamento">
                {[{ v: 'pix', t: 'Pix' }, { v: 'cartao', t: 'Cartão' }, { v: 'dinheiro', t: 'Dinheiro' }].map((o) => (
                  <label key={o.v} className={`opcao ${dados.pagamento === o.v ? 'marcada' : ''}`}>
                    <input type="radio" name="pagamento" value={o.v} checked={dados.pagamento === o.v} onChange={mudar('pagamento')} />
                    <strong>{o.t}</strong>
                  </label>
                ))}
              </div>
              {erro('pagamento')}
              {dados.pagamento === 'dinheiro' && (
                <label className="campo troco"><span>Troco para quanto? <small>opcional</small></span><input value={dados.troco} onChange={mudar('troco')} inputMode="decimal" placeholder="Ex.: 100" aria-invalid={tocado && !!erros.troco} />{erro('troco')}</label>
              )}
            </fieldset>
          </div>

          <aside className="resumo">
            <h2>Resumo</h2>
            <ul className="sacola-itens">{itens.map((item) => <LinhaItem key={item.chave} item={item} />)}</ul>
            <div className="cupom">
              <FiTag aria-hidden="true" />
              <input value={cupomDigitado} onChange={(e) => setCupomDigitado(e.target.value)} placeholder="Cupom" aria-label="Cupom de desconto" onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); aplicarCupom(); } }} />
              <button type="button" onClick={aplicarCupom}>Aplicar</button>
            </div>
            {dados.cupom && (
              <p className={`cupom-status ${cupomValido ? 'ok' : 'nao'}`}>
                {cupomValido ? cupomInfo.descricao : cupomInfo ? `${dados.cupom}: valor mínimo não atingido` : `Cupom ${dados.cupom} não encontrado`}
              </p>
            )}
            <dl className="totais">
              <div><dt>Subtotal</dt><dd>{formatarPreco(totais.subtotal)}</dd></div>
              {totais.desconto > 0 && <div className="desconto"><dt>Desconto</dt><dd>− {formatarPreco(totais.desconto)}</dd></div>}
              {dados.modo === 'entrega' && <div><dt>Entrega</dt><dd>{!bairro ? 'escolha o bairro' : totais.entrega ? formatarPreco(totais.entrega) : 'grátis'}</dd></div>}
              <div className="total"><dt>Total</dt><dd>{formatarPreco(totais.total)}</dd></div>
            </dl>
            {erro('itens')}
            {!tocado && totais.faltaMinimo > 0 && <small className="dica">Pedido mínimo para entrega: faltam {formatarPreco(totais.faltaMinimo)}.</small>}
            <button type="submit" className="botao botao-whats botao-largo"><FaWhatsapp /> Enviar pedido no WhatsApp</button>
            <small className="dica">Você revisa a mensagem antes de enviar. Nenhum pagamento é feito pelo site.</small>
          </aside>
        </form>
      </div>
    </section>
  );
}
