import { Fragment, type ComponentType } from 'react';
import { GRUPOS, hrefAssunto, temPagina, type Assunto, type Grupo } from '../app/assuntos';
import Carrossel from './Carrossel';
import { CenaCasais } from './Cenas';
import { PAGINAS } from './PaginaTopico';

type Cartao = { href: string; titulo: string; texto: string; Cena: ComponentType };

// Cena do cartão "Quem divide com você?": as etiquetas, sem as moedas.
const CasaisSemMoedas = () => <CenaCasais semMoedas />;

const cartaoDoAssunto = (g: Grupo) => (i: Assunto): Cartao => ({ href: hrefAssunto(g, i), titulo: i.titulo, texto: i.resumo, Cena: i.Cena });

/** Numa página de assunto, os outros do mesmo grupo vêm primeiro; depois, os outros grupos e os assuntos deles. */
function cartoes(grupo: Grupo, assunto?: Assunto): Cartao[] {
  const irmaos = assunto ? grupo.itens.filter((i) => i.slug !== assunto.slug).map(cartaoDoAssunto(grupo)) : [];
  const outros = GRUPOS.filter((g) => g.slug !== grupo.slug);
  return [
    ...irmaos,
    ...outros.map((g) => {
      const pagina = PAGINAS.find((p) => p.href === `/${g.slug}`);
      return { href: `/${g.slug}`, titulo: pagina?.titulo ?? g.nome, texto: pagina?.texto ?? g.apoio, Cena: g.slug === 'para-quem-e' ? CasaisSemMoedas : g.itens[0].Cena };
    }),
    ...outros.flatMap((g) => g.itens.filter((i) => !i.semCartao && temPagina(g, i)).map(cartaoDoAssunto(g))),
  ];
}

type Props = { grupo: Grupo; assunto?: Assunto; titulo?: string; fundo?: 'branca' };

/** Cartões das páginas relacionadas, em carrossel: os mesmos da home, com a cena de cada assunto. */
export function Relacionados({ grupo, assunto, titulo = 'Veja também', fundo }: Props) {
  return (
    <section className={fundo === 'branca' ? 'faixa branca' : 'faixa'} id="relacionados">
      <div className="largura">
        <h2>{titulo}</h2>
        <Carrossel>
          {cartoes(grupo, assunto).map(({ href, titulo: nome, texto, Cena }) => (
            <Fragment key={href}>
              <Cena />
              <div className="dito">
                <h3><a className="cartao-link" href={href}>{nome}</a></h3>
                <p>{texto}</p>
              </div>
            </Fragment>
          ))}
        </Carrossel>
      </div>
    </section>
  );
}
