import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Página não encontrada · InstaPila' };

export default function NaoEncontrada() {
  return (
    <div className="largura estreita nao-achada">
      <div className="cartao-final">
        <div className="cena cta" aria-hidden="true">
          <div className="moedas"><u /><u /><u /></div>
        </div>
        <div className="dito">
          <h1>Essa conta não fechou</h1>
          <p>Procuramos em todos os cupons e essa página não apareceu. Ela pode ter mudado de lugar, ou o endereço veio com alguma letra trocada.</p>
          <div className="sucesso-acoes">
            <a className="botao" href="/">Voltar ao início</a>
            <a href="/como-funciona">Ver como funciona</a>
          </div>
        </div>
      </div>
    </div>
  );
}
