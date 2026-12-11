import { useEffect, useState } from 'react';
import { FiMenu, FiX, FiShoppingBag } from 'react-icons/fi';
import { Link } from './Basicos.jsx';
import { useRolou } from '../lib/hooks.js';
import { useCarrinho } from '../lib/carrinho.jsx';
import StatusLoja from './StatusLoja.jsx';

const ITENS = [
  { to: '/', rotulo: 'Início' },
  { to: '/cardapio', rotulo: 'Cardápio' },
  { to: '/sobre', rotulo: 'A casa' },
];

export function Logo() {
  return (
    <span className="logo" aria-label="Brasa & Pão">
      <svg viewBox="0 0 32 32" aria-hidden="true" className="logo-marca">
        <path d="M16 3c2 5 8 7 8 14a8 8 0 0 1-16 0c0-4 2-6 4-8 0 3 1 5 3 5-1-4 0-8 1-11z" fill="currentColor" />
      </svg>
      <span className="logo-texto">Brasa<span>&amp;</span>Pão</span>
    </span>
  );
}

export default function Navbar({ caminho, sobreImagem }) {
  const rolou = useRolou();
  const [aberto, setAberto] = useState(false);
  const { quantidade, setAberto: abrirCarrinho } = useCarrinho();
  const [pulo, setPulo] = useState(false);

  useEffect(() => setAberto(false), [caminho]);
  useEffect(() => {
    document.body.style.overflow = aberto ? 'hidden' : '';
  }, [aberto]);
  useEffect(() => {
    if (!quantidade) return undefined;
    setPulo(true);
    const t = setTimeout(() => setPulo(false), 450);
    return () => clearTimeout(t);
  }, [quantidade]);

  const ativo = (to) => (to === '/' ? caminho === '/' : caminho.startsWith(to));
  const transparente = sobreImagem && !rolou && !aberto;

  return (
    <header className={`navbar ${transparente ? 'transparente' : 'solida'}`}>
      <div className="container navbar-conteudo">
        <Link to="/" className="navbar-logo"><Logo /></Link>
        <nav className={`navbar-links ${aberto ? 'aberto' : ''}`} aria-label="Principal">
          {ITENS.map((item) => (
            <Link key={item.to} to={item.to} className={ativo(item.to) ? 'ativo' : ''} aria-current={ativo(item.to) ? 'page' : undefined}>
              {item.rotulo}
            </Link>
          ))}
          <StatusLoja compacto />
        </nav>
        <div className="navbar-acoes">
          <button type="button" className={`botao-carrinho ${pulo ? 'pulo' : ''}`} onClick={() => abrirCarrinho(true)} aria-label={`Abrir sacola, ${quantidade} itens`}>
            <FiShoppingBag />
            <span>Sacola</span>
            {quantidade > 0 && <b className="contador">{quantidade}</b>}
          </button>
          <button type="button" className="navbar-menu" aria-label={aberto ? 'Fechar menu' : 'Abrir menu'} aria-expanded={aberto} onClick={() => setAberto((a) => !a)}>
            {aberto ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
}
