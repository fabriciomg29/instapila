'use client';
import { useEffect, useState } from 'react';

/** Botão fixo no canto inferior direito que leva ao topo; aparece e some suavemente conforme a rolagem. */
export default function BotaoTopo() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const atualizar = () => setVisivel(window.scrollY > 400);
    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
    return () => window.removeEventListener('scroll', atualizar);
  }, []);

  function subir() {
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduzir ? 'auto' : 'smooth' });
  }

  return (
    <button
      type="button"
      className={visivel ? 'topo-botao visivel' : 'topo-botao'}
      aria-label="Voltar ao topo"
      tabIndex={visivel ? 0 : -1}
      onClick={subir}
    >
      <span aria-hidden="true" />
    </button>
  );
}
