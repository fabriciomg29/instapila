import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Você está na lista · InstaPila', robots: { index: false } };

export default function Obrigado() {
  return (
    <div className="largura estreita documento">
      <h1>Você está na lista</h1>
      <p>Avisamos por e-mail quando o InstaPila abrir.</p>
      <p><a href="/">Voltar ao início</a></p>
    </div>
  );
}
