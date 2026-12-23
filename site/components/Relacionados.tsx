import type { ComponentType } from 'react';

export type Relacionado = { href: string; titulo: string; texto: string; Cena: ComponentType };

/** Cartões das páginas relacionadas: os mesmos da home, com a cena de cada assunto, em vez de links de texto. */
export function Relacionados({ titulo, itens, fundo }: { titulo: string; itens: Relacionado[]; fundo?: 'branca' }) {
  return (
    <section className={fundo === 'branca' ? 'faixa branca' : 'faixa'} id="relacionados">
      <div className="largura">
        <h2>{titulo}</h2>
        <ul className={itens.length === 4 ? 'dores novos quatro de-quatro' : 'dores novos quatro'}>
          {itens.map(({ href, titulo: nome, texto, Cena }) => (
            <li key={href}>
              <Cena />
              <div className="dito">
                <h3><a className="cartao-link" href={href}>{nome}</a></h3>
                <p>{texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
