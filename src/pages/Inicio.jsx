import { FiArrowRight, FiClock, FiMapPin, FiTruck } from 'react-icons/fi';
import { GiFire, GiCow, GiWheat } from 'react-icons/gi';
import { Link, Revelar, TituloSecao } from '../components/Basicos.jsx';
import CardProduto from '../components/CardProduto.jsx';
import StatusLoja from '../components/StatusLoja.jsx';
import { useCarrinho } from '../lib/carrinho.jsx';
import { useTitulo } from '../lib/hooks.js';
import { formatarPreco, FRETE_GRATIS_A_PARTIR, hora } from '../lib/pedido.js';
import { PRODUTOS, FOTOS, LOJA, DIAS } from '../data/cardapio.js';

const DESTAQUES = ['smash-duplo', 'costela-bbq', 'chicken-crispy', 'trufado'];

export function Horarios() {
  return (
    <ul className="horarios">
      {[2, 3, 4, 5, 6, 0, 1].map((d) => {
        const h = LOJA.horarios[d];
        return (
          <li key={d} className={new Date().getDay() === d ? 'hoje' : ''}>
            <span>{DIAS[d]}</span>
            <span>{h ? `${hora(h[0])} – ${hora(h[1])}` : 'Fechado'}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default function Inicio() {
  useTitulo('Brasa & Pão · Hambúrguer artesanal na brasa');
  const { setProdutoAberto } = useCarrinho();
  const destaques = DESTAQUES.map((id) => PRODUTOS.find((p) => p.id === id));
  const smash = PRODUTOS.find((p) => p.id === 'smash-duplo');

  return (
    <>
      <section className="hero">
        <img className="hero-fundo" src={FOTOS.hero} alt="" fetchpriority="high" />
        <div className="hero-veu" />
        <div className="container hero-conteudo">
          <StatusLoja />
          <h1>Hambúrguer <span>na brasa</span>, do jeito que tem que ser.</h1>
          <p>Blend moído todo dia, pão brioche de fermentação lenta e fogo de verdade. Peça pelo site e finalize no WhatsApp em menos de um minuto.</p>
          <div className="hero-botoes">
            <Link to="/cardapio" className="botao botao-brasa">Pedir agora <FiArrowRight /></Link>
            <Link to="/sobre" className="botao botao-fantasma">Conheça a casa</Link>
          </div>
          <ul className="hero-fatos">
            <li><FiTruck /> Entrega em {LOJA.tempoEntrega}</li>
            <li><FiMapPin /> {LOJA.cidade}</li>
            <li><GiFire /> Frete grátis acima de {formatarPreco(FRETE_GRATIS_A_PARTIR)}</li>
          </ul>
        </div>
        <button type="button" className="hero-cartao" onClick={() => setProdutoAberto(smash)}>
          <img src={smash.foto.replace('w=900', 'w=400')} alt="" />
          <span><small>O mais pedido</small><strong>{smash.nome}</strong><em>{formatarPreco(smash.preco)}</em></span>
        </button>
      </section>

      <section className="secao">
        <div className="container">
          <div className="cabecalho-linha">
            <TituloSecao sobre="Direto da chapa" titulo="Os queridinhos" destaque="da casa" />
            <Link to="/cardapio" className="link-seta">Cardápio completo <FiArrowRight /></Link>
          </div>
          <div className="grade-produtos">
            {destaques.map((p, i) => <CardProduto key={p.id} produto={p} aoAbrir={setProdutoAberto} atraso={i * 80} />)}
          </div>
        </div>
      </section>

      <section className="secao secao-escura pilares">
        <div className="container pilares-grade">
          <Revelar className="pilares-foto"><img src={FOTOS.grelha} alt="Hambúrgueres na grelha com chamas" loading="lazy" /></Revelar>
          <div>
            <TituloSecao sobre="Por que é diferente" titulo="Três coisas que" destaque="não negociamos" />
            <div className="pilares-lista">
              {[
                { icone: <GiCow />, t: 'Blend da casa', d: 'Acém, peito e costela moídos todo dia, sem conservantes. 160 g que chegam suculentos.' },
                { icone: <GiFire />, t: 'Fogo de verdade', d: 'Grelha a carvão para os clássicos e chapa bem quente para o smash ganhar crosta.' },
                { icone: <GiWheat />, t: 'Pão de fermentação lenta', d: 'Brioche e australiano assados por uma padaria parceira todas as manhãs.' },
              ].map((x, i) => (
                <Revelar key={x.t} atraso={i * 100} className="pilar">
                  <span className="pilar-icone">{x.icone}</span>
                  <div><h3>{x.t}</h3><p>{x.d}</p></div>
                </Revelar>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <TituloSecao sobre="Pedir é rápido" titulo="Do clique à" destaque="mordida" centro />
          <ol className="passos">
            {[
              { n: '01', t: 'Monte o pedido', d: 'Escolha os burgers, turbine com adicionais e deixe observações.' },
              { n: '02', t: 'Confira a sacola', d: 'Taxa por bairro, cupom e frete grátis calculados na hora.' },
              { n: '03', t: 'Envie no WhatsApp', d: 'O pedido chega pronto para a cozinha. É só confirmar.' },
            ].map((p, i) => (
              <Revelar como="li" key={p.n} atraso={i * 120}>
                <b>{p.n}</b><h3>{p.t}</h3><p>{p.d}</p>
              </Revelar>
            ))}
          </ol>
        </div>
      </section>

      <section className="secao faixa-cupom">
        <div className="container faixa-conteudo">
          <Revelar>
            <span className="sobretitulo">Primeiro pedido?</span>
            <h2>Use o cupom <em>BRASA10</em> e ganhe 10% off.</h2>
          </Revelar>
          <Link to="/cardapio" className="botao botao-claro">Ver cardápio <FiArrowRight /></Link>
        </div>
      </section>

      <section className="secao">
        <div className="container info-grade">
          <Revelar className="info-foto"><img src={FOTOS.servindo} alt="Bandeja com hambúrgueres e batatas" loading="lazy" /></Revelar>
          <Revelar className="info-cartao">
            <h2>Horários</h2>
            <Horarios />
            <p className="info-linha"><FiMapPin /> {LOJA.endereco} · {LOJA.cidade}</p>
            <p className="info-linha"><FiClock /> Retirada no balcão em cerca de 20 min</p>
          </Revelar>
        </div>
      </section>
    </>
  );
}
