'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Só na home. Quando o botão da abertura sai da tela (passa sob o cabeçalho), este botão aparece aos poucos
 * na lateral direita, no centro da tela e fica ali; só some depois que a pessoa entra na lista. Leva ao formulário final.
 */
export default function BotaoLista() {
  const [visivel, setVisivel] = useState(false);
  const [aberto, setAberto] = useState(false); // rótulo à mostra
  const explicou = useRef(false); // o rótulo abre sozinho só na primeira vez; depois a pessoa já entendeu

  useEffect(() => {
    let apareceu = false; // depois da primeira vez, não some mais (só quando a pessoa entra na lista)
    const atualizar = () => {
      // ListaForm troca o formulário por .sucesso quando o cadastro é feito
      if (document.querySelector('.sucesso')) { setVisivel(false); return; }
      if (apareceu) return;
      const hero = document.getElementById('email-abertura')?.closest('form')?.querySelector('button');
      const cab = document.querySelector('.cabecalho');
      if (!hero || !cab) return;
      const saiu = hero.getBoundingClientRect().top < cab.getBoundingClientRect().bottom;
      const fim = document.getElementById('lista')?.getBoundingClientRect();
      const fimVisivel = !!fim && fim.top < window.innerHeight * 0.85 && fim.bottom > 0;
      if (saiu && !fimVisivel) { apareceu = true; setVisivel(true); }
    };
    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar);
    const observador = new MutationObserver(atualizar);
    observador.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener('scroll', atualizar);
      window.removeEventListener('resize', atualizar);
      observador.disconnect();
    };
  }, []);

  // Na primeira vez que aparece, mostra o rótulo por alguns segundos para explicar o que é; depois vira só a bolinha.
  useEffect(() => {
    if (!visivel) { setAberto(false); return; }
    if (explicou.current) return;
    explicou.current = true;
    setAberto(true);
    const t = window.setTimeout(() => setAberto(false), 4000);
    return () => window.clearTimeout(t);
  }, [visivel]);

  function ir() {
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('lista')?.scrollIntoView({ behavior: reduzir ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(() => document.getElementById('email-final')?.focus({ preventScroll: true }), reduzir ? 0 : 700);
  }

  return (
    <button
      type="button"
      className={`lista-flutuante${visivel ? ' visivel' : ''}${aberto ? ' aberto' : ''}`}
      tabIndex={visivel ? 0 : -1}
      aria-label="Entrar na lista de espera"
      onClick={ir}
      onMouseLeave={() => setAberto(false)} // tirou o mouse: fecha já, sem esperar o tempo inicial
      onBlur={() => setAberto(false)}
    >
      <span className="rotulo" aria-hidden="true">Entrar na lista de espera</span>
      <span className="icone" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="3" />
          <path d="m4 8 8 6 8-6" />
        </svg>
      </span>
    </button>
  );
}
