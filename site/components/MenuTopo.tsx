'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const LINKS = [
  ['/como-funciona', 'Como funciona'],
  ['/cade-o-dinheiro', 'Cadê o dinheiro?'],
  ['/diferenciais', 'O pulo do gato'],
  ['/para-quem-e', 'Para quem é'],
  ['/seus-dados', 'Seus dados'],
];

/** Menu do cabeçalho: alinhado à direita; em telas estreitas vira um botão de menu (hambúrguer). */
export default function MenuTopo() {
  const atual = (usePathname() || '').replace(/\/+$/, '');
  const [aberto, setAberto] = useState(false);
  // As transições só valem quando a pessoa abre ou fecha o menu; ao redimensionar a janela, o painel troca de lugar sem animar.
  const [anima, setAnima] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const fechar = useRef<HTMLButtonElement>(null); // botão "Fechar" do fim do painel

  useEffect(() => {
    const largura = window.matchMedia('(max-width: 56rem)');
    const parar = () => setAnima(false);
    // Ao passar para a tela larga, o painel deixa de existir: fecha, para a rolagem da página não ficar travada.
    const largo = (e: MediaQueryListEvent) => { if (!e.matches) setAberto(false); };
    largura.addEventListener('change', largo);
    largura.addEventListener('change', parar);
    window.addEventListener('resize', parar);
    return () => {
      largura.removeEventListener('change', largo);
      largura.removeEventListener('change', parar);
      window.removeEventListener('resize', parar);
    };
  }, []);

  function alternar(novo: boolean) {
    setAnima(true);
    setAberto(novo);
  }

  // Menu aberto fecha ao tocar ou clicar fora dele e ao apertar Esc.
  useEffect(() => {
    if (!aberto) return;
    fechar.current?.focus();
    const rolagem = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // a página atrás do menu não rola
    const fora = (e: PointerEvent) => {
      const alvo = e.target as Node;
      if (!menu.current?.contains(alvo) && !botao.current?.contains(alvo)) alternar(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        alternar(false);
        botao.current?.focus();
      }
    };
    document.addEventListener('pointerdown', fora);
    document.addEventListener('keydown', tecla);
    return () => {
      document.body.style.overflow = rolagem;
      document.removeEventListener('pointerdown', fora);
      document.removeEventListener('keydown', tecla);
    };
  }, [aberto]);

  return (
    <>
      <button
        ref={botao}
        type="button"
        className="menu-botao"
        aria-expanded={aberto}
        aria-controls="menu-principal"
        aria-label={aberto ? 'Fechar menu' : 'Abrir menu'}
        onClick={() => alternar(!aberto)}
      >
        <span aria-hidden="true" />
      </button>
      <div className={`menu-fundo${aberto ? ' aberto' : ''}${anima ? ' anima' : ''}`} aria-hidden="true" />
      <div ref={menu} className={`menu-caixa${aberto ? ' aberto' : ''}${anima ? ' anima' : ''}`}>
        <button type="button" className="menu-fechar" aria-label="Fechar menu" tabIndex={-1} onClick={() => alternar(false)}>
          <span aria-hidden="true" />
        </button>
        <nav id="menu-principal" className="menu" aria-label="Principal">
          {LINKS.map(([href, nome]) => (
            <a key={href} href={href} aria-current={atual === href || atual.startsWith(href + '/') ? 'page' : undefined}>{nome}</a>
          ))}
          <button ref={fechar} type="button" className="menu-fechar-base" onClick={() => alternar(false)}>Fechar</button>
        </nav>
      </div>
    </>
  );
}
