import { FiInstagram, FiMapPin, FiPhone } from 'react-icons/fi';
import { Link } from './Basicos.jsx';
import { Logo } from './Navbar.jsx';
import { LOJA } from '../data/cardapio.js';

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape-grade">
        <div>
          <Logo />
          <p>{LOJA.slogan}. Projeto de portfólio com marca fictícia.</p>
        </div>
        <nav aria-label="Rodapé">
          <Link to="/cardapio">Cardápio</Link>
          <Link to="/sobre">A casa</Link>
          <Link to="/pedido">Finalizar pedido</Link>
        </nav>
        <div className="rodape-contato">
          <span><FiMapPin /> {LOJA.endereco}</span>
          <span><FiPhone /> {LOJA.telefone}</span>
          <span><FiInstagram /> {LOJA.instagram}</span>
        </div>
      </div>
      <div className="container rodape-base">
        <span>© {new Date().getFullYear()} Brasa &amp; Pão</span>
        <span>Desenvolvido por <a href="https://github.com/AdryannSilvaa" target="_blank" rel="noreferrer">Adryan Silva</a> · fotos: Unsplash</span>
      </div>
    </footer>
  );
}
