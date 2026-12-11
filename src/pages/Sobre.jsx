import { FiArrowRight, FiMapPin, FiPhone, FiInstagram } from 'react-icons/fi';
import { Link, Revelar, TituloSecao } from '../components/Basicos.jsx';
import { useTitulo } from '../lib/hooks.js';
import { FOTOS, LOJA } from '../data/cardapio.js';
import { Horarios } from './Inicio.jsx';

export default function Sobre() {
  useTitulo('A casa · Brasa & Pão');
  return (
    <>
      <header className="cabecalho-pagina com-foto">
        <img src={FOTOS.chapa} alt="" />
        <div className="container">
          <span className="sobretitulo">A casa</span>
          <h1>Começou num <em>quintal</em>, com uma grelha e muita teimosia.</h1>
        </div>
      </header>
      <section className="secao">
        <div className="container sobre-grade">
          <div>
            <TituloSecao sobre="Nossa história" titulo="Fogo baixo," destaque="paciência alta" />
            <Revelar className="texto-longo">
              <p>A Brasa &amp; Pão nasceu de churrascos de domingo em que o hambúrguer sempre acabava primeiro. Depois de dezenas de testes de blend, ponto e pão, a receita foi parar numa portinha no centro.</p>
              <p>Até hoje a regra é a mesma: carne moída no dia, pão fresco e nada de atalho na chapa. O cardápio é curto de propósito, para cada item sair do mesmo jeito todas as vezes.</p>
              <p className="aviso-portfolio">Marca, endereço e telefone são fictícios: este site é um projeto de portfólio.</p>
            </Revelar>
            <Link to="/cardapio" className="botao botao-brasa">Fazer pedido <FiArrowRight /></Link>
          </div>
          <Revelar className="sobre-foto"><img src={FOTOS.maos} alt="Mãos segurando um hambúrguer" loading="lazy" /></Revelar>
        </div>
      </section>
      <section className="secao secao-escura">
        <div className="container contato-grade">
          <Revelar>
            <h2>Venha comer aqui</h2>
            <p className="info-linha"><FiMapPin /> {LOJA.endereco} · {LOJA.cidade}</p>
            <p className="info-linha"><FiPhone /> {LOJA.telefone}</p>
            <p className="info-linha"><FiInstagram /> {LOJA.instagram}</p>
          </Revelar>
          <Revelar className="info-cartao escuro"><h2>Horários</h2><Horarios /></Revelar>
        </div>
      </section>
    </>
  );
}
