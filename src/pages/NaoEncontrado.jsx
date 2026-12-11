import { Link } from '../components/Basicos.jsx';
import { useTitulo } from '../lib/hooks.js';

export default function NaoEncontrado() {
  useTitulo('Página não encontrada · Brasa & Pão');
  return (
    <section className="pagina-pedido confirmacao">
      <div className="container estreito">
        <span className="codigo-404">404</span>
        <h1>Esse pedido saiu da chapa errada.</h1>
        <p>A página que você procura não existe. Que tal voltar ao cardápio?</p>
        <Link to="/cardapio" className="botao botao-brasa">Ver cardápio</Link>
      </div>
    </section>
  );
}
