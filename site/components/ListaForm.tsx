'use client';
import { useState } from 'react';

export default function ListaForm({ id }: { id: string }) {
  const [estado, setEstado] = useState<'livre' | 'enviando' | 'ok' | 'email' | 'erro'>('livre');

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

  const enviado = estado === 'ok';

  return (
    <form className="lista" action="/api/lista" method="post" onSubmit={enviar}>
      <div className="lista-linha">
        {/* Depois de enviar, o campo sai e o botão, desativado, ocupa a linha toda. */}
        {!enviado && <input id={id} name="email" type="email" required maxLength={254} autoComplete="email" aria-label="Seu e-mail" placeholder="Seu e-mail" />}
        <button type="submit" className={enviado ? 'enviado' : undefined} disabled={enviado || estado === 'enviando'}>
          <span role="status">{enviado ? 'Dados enviados para lista de espera' : estado === 'enviando' ? 'Entrando…' : 'Entrar na lista de espera'}</span>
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
