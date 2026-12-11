import { createContext, useContext, useEffect, useMemo, useReducer, useState, useCallback } from 'react';
import { carrinhoReducer } from './pedido.js';

const Contexto = createContext(null);
const CHAVE = 'brasa-carrinho-v1';

function carregar() {
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE) ?? '[]');
    return Array.isArray(salvo) ? salvo.filter((i) => i && i.chave && i.quantidade > 0) : [];
  } catch {
    return [];
  }
}

export function CarrinhoProvider({ children }) {
  const [itens, despachar] = useReducer(carrinhoReducer, undefined, carregar);
  const [aberto, setAberto] = useState(false);
  const [aviso, setAviso] = useState(null);
  const [produtoAberto, setProdutoAberto] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(itens));
    } catch {
      /* navegação privada: o carrinho fica só na memória */
    }
  }, [itens]);

  useEffect(() => {
    if (!aviso) return undefined;
    const t = setTimeout(() => setAviso(null), 2600);
    return () => clearTimeout(t);
  }, [aviso]);

  const avisar = useCallback((texto) => setAviso({ texto, id: Date.now() }), []);

  const valor = useMemo(
    () => ({ itens, despachar, aberto, setAberto, aviso, avisar, produtoAberto, setProdutoAberto, quantidade: itens.reduce((s, i) => s + i.quantidade, 0) }),
    [itens, aberto, aviso, avisar, produtoAberto],
  );
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export const useCarrinho = () => useContext(Contexto);
