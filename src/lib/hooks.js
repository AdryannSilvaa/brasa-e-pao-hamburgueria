import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { lerHash } from './rotas.js';

const assinarHash = (callback) => {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
};

/** Rota atual a partir do hash da URL. */
export function useRota() {
  const hash = useSyncExternalStore(assinarHash, () => window.location.hash, () => '');
  return lerHash(hash);
}

export function navegar(destino) {
  window.location.hash = destino;
}

/** true depois que a página rola além do limite (navbar sólida). */
export function useRolou(limite = 40) {
  const [rolou, setRolou] = useState(false);
  useEffect(() => {
    const aoRolar = () => setRolou(window.scrollY > limite);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => window.removeEventListener('scroll', aoRolar);
  }, [limite]);
  return rolou;
}

const reduzMovimento = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/** Marca o elemento como visível quando entra na tela (uma vez só). */
export function useVisivel(opcoes = { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduzMovimento() || !('IntersectionObserver' in window)) {
      setVisivel(true);
      return undefined;
    }
    const obs = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        setVisivel(true);
        obs.disconnect();
      }
    }, opcoes);
    obs.observe(el);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, visivel];
}

/** Conta de 0 até `alvo` quando `ativo` vira true. */
export function useContador(alvo, ativo, duracao = 1600) {
  const [valor, setValor] = useState(0);
  useEffect(() => {
    if (!ativo) return undefined;
    if (reduzMovimento()) {
      setValor(alvo);
      return undefined;
    }
    let quadro;
    const inicio = performance.now();
    const passo = (agora) => {
      const t = Math.min(1, (agora - inicio) / duracao);
      const suave = 1 - (1 - t) ** 3;
      setValor(Math.round(alvo * suave));
      if (t < 1) quadro = requestAnimationFrame(passo);
    };
    quadro = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(quadro);
  }, [alvo, ativo, duracao]);
  return valor;
}

/** Atualiza o título da aba. */
export function useTitulo(titulo) {
  useEffect(() => {
    document.title = titulo;
  }, [titulo]);
}
