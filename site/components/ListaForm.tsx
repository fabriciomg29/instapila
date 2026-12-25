'use client';
import { useEffect, useRef, useState } from 'react';

export default function ListaForm({ id }: { id: string }) {
  const [estado, setEstado] = useState<'livre' | 'enviando' | 'ok' | 'email' | 'erro'>('livre');

  const cartao = useRef<HTMLDivElement>(null);

  // Depois de enviar, leva o cartão para o meio da tela. A espera é para o teclado do celular fechar.
  useEffect(() => {
    if (estado !== 'ok') return;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const t = window.setTimeout(() => cartao.current?.scrollIntoView({ behavior, block: 'center' }), 500);
    return () => window.clearTimeout(t);
  }, [estado]);

  async function enviar(evento: React.FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(evento.currentTarget));
    setEstado('enviando');
    try {
      const resposta = await fetch('/api/lista', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(dados),
      });
      setEstado(resposta.ok ? 'ok' : resposta.status === 400 ? 'email' : 'erro');
    } catch {
      setEstado('erro');
    }
  }

  if (estado === 'ok') {
    return (
      <div className="sucesso" role="status" ref={cartao}>
        <span className="sucesso-moeda" aria-hidden="true">✓</span>
        <div>
          <p className="sucesso-titulo">Pronto, você está na lista!</p>
          <p>Avisamos por e-mail quando o InstaPila abrir.</p>
        </div>
        <div className="sucesso-acoes">
          <a className="botao" href="/#o-que-e">Conhecer o InstaPila</a>
          <a href="/">Voltar ao início</a>
        </div>
      </div>
    );
  }

  return (
    <form className="lista" action="/api/lista" method="post" onSubmit={enviar}>
      <div className="lista-linha">
        <input id={id} name="email" type="email" required maxLength={254} autoComplete="email" aria-label="Seu e-mail" placeholder="Seu e-mail" />
        <button type="submit" disabled={estado === 'enviando'}>
          {estado === 'enviando' ? 'Entrando…' : 'Entrar na lista de espera'}
        </button>
      </div>
      <input className="armadilha" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="erro" role="alert">
        {estado === 'email' && 'Confira o e-mail: está incompleto ou tem um caractere que não aceitamos.'}
        {estado === 'erro' && 'Não deu para entrar na lista agora. Tente de novo em instantes.'}
      </p>
      <p className="aviso">
        Usamos seu e-mail só para falar do InstaPila. Você pode sair quando quiser. <a href="/privacidade">Privacidade</a>
      </p>
    </form>
  );
}
