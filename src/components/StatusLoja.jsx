import { useEffect, useState } from 'react';
import { situacaoLoja, hora } from '../lib/pedido.js';
import { LOJA, DIAS } from '../data/cardapio.js';

export function useAgora(intervalo = 60000) {
  const [agora, setAgora] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setAgora(new Date()), intervalo);
    return () => clearInterval(t);
  }, [intervalo]);
  return agora;
}

export function textoSituacao(s) {
  if (s.aberto) return `Aberto até ${hora(s.fechaAs)}`;
  if (s.abreAs == null) return 'Fechado';
  return s.hoje ? `Abre hoje às ${hora(s.abreAs)}` : `Abre ${DIAS[s.proximoDia].toLowerCase()} às ${hora(s.abreAs)}`;
}

export default function StatusLoja({ compacto = false }) {
  const agora = useAgora();
  const s = situacaoLoja(agora, LOJA.horarios);
  return (
    <span className={`status-loja ${s.aberto ? 'aberto' : 'fechado'} ${compacto ? 'compacto' : ''}`}>
      <i aria-hidden="true" />
      {textoSituacao(s)}
    </span>
  );
}
