'use client';
import { useEffect } from 'react';

/** Leva ao formulário final e aponta o campo de e-mail: foco no computador, só destaque em telas de toque. */
export function irParaLista() {
  const secao = document.getElementById('lista');
  if (!secao) return;
  const campo = document.getElementById('email-final');
  // Em tela de toque, focar abriria o teclado sem a pessoa pedir: o campo só ganha o brilho até ser tocado.
  if (campo && window.matchMedia('(pointer: coarse)').matches) {
    campo.classList.add('destaque');
    campo.addEventListener('focus', () => campo.classList.remove('destaque'), { once: true });
  } else {
    campo?.focus({ preventScroll: true });
  }
  const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
  // No celular, para no título do cartão (a cena das moedas fica acima), logo abaixo do cabeçalho.
  const texto = window.matchMedia('(max-width: 40rem)').matches ? secao.querySelector('.dito') : null;
  if (!texto) { secao.scrollIntoView({ behavior, block: 'start' }); return; }
  const cabecalho = document.querySelector<HTMLElement>('.cabecalho')?.offsetHeight ?? 0;
  window.scrollTo({ behavior, top: texto.getBoundingClientRect().top + window.scrollY - cabecalho - 8 });
}

/** Aplica isso a todos os links "#lista". Sem JavaScript, o link continua funcionando como âncora. */
export default function IrParaLista() {
  useEffect(() => {
    const aoClicar = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target as Element).closest('a[href="#lista"]')) return;
      e.preventDefault();
      irParaLista();
    };
    document.addEventListener('click', aoClicar);
    return () => document.removeEventListener('click', aoClicar);
  }, []);
  return null;
}
