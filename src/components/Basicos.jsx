import { useVisivel } from '../lib/hooks.js';

export function Link({ to, children, ...resto }) {
  return <a href={`#${to}`} {...resto}>{children}</a>;
}

export function Revelar({ children, atraso = 0, como: Tag = 'div', className = '', ...resto }) {
  const [ref, visivel] = useVisivel();
  return (
    <Tag ref={ref} className={`revelar ${visivel ? 'visivel' : ''} ${className}`} style={{ transitionDelay: `${atraso}ms` }} {...resto}>
      {children}
    </Tag>
  );
}

export function TituloSecao({ sobre, titulo, destaque, texto, centro = false }) {
  return (
    <Revelar className={`titulo-secao ${centro ? 'centro' : ''}`}>
      {sobre && <span className="sobretitulo">{sobre}</span>}
      <h2>{titulo} {destaque && <em>{destaque}</em>}</h2>
      {texto && <p>{texto}</p>}
    </Revelar>
  );
}
