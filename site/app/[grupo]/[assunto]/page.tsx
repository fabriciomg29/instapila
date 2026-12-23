import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Abertura, ChamadoFinal, DadosEstruturados, Faq, Topico } from '../../../components/PaginaTopico';
import { Relacionados } from '../../../components/Relacionados';
import { metadadosDaPagina } from '../../site';
import { GRUPOS, grupoPorSlug } from '../../assuntos';

export const dynamicParams = false;
export const generateStaticParams = () => GRUPOS.flatMap((g) => g.itens.map((i) => ({ grupo: g.slug, assunto: i.slug })));

type Props = { params: Promise<{ grupo: string; assunto: string }> };

async function achar({ params }: Props) {
  const { grupo, assunto } = await params;
  const g = grupoPorSlug(grupo);
  const item = g?.itens.find((i) => i.slug === assunto);
  return g && item ? { g, item } : null;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const achado = await achar(props);
  if (!achado) return {};
  return metadadosDaPagina(`/${achado.g.slug}/${achado.item.slug}`, achado.item.meta[0], achado.item.meta[1]);
}

/** Página de um assunto: o texto e a cena, os outros assuntos do grupo, todas as perguntas e a lista de espera. */
export default async function PaginaAssunto(props: Props) {
  const achado = await achar(props);
  if (!achado) notFound();
  const { g, item } = achado;
  const caminho = `/${g.slug}/${item.slug}`;
  const perguntas = [...item.perguntas, ...g.perguntas];
  const pai = { nome: g.nome, href: `/${g.slug}` };

  return (
    <>
      <DadosEstruturados caminho={caminho} nome={item.titulo} perguntas={perguntas} pai={pai} />
      <Abertura nome={item.titulo} titulo={item.h1} apoio={item.apoio} pai={pai} />
      <Topico id="assunto" fundo="branca" cena={<item.Cena />}>
        {item.corpo}
        {(g.layout === 'passos' || g.layout === 'dores') && (() => {
          const i = g.itens.findIndex((x) => x.slug === item.slug);
          const antes = g.itens[i - 1];
          const depois = g.itens[i + 1];
          return (
            <nav className="passo-nav" aria-label="Passos">
              {antes ? <a className="anterior" href={`/${g.slug}/${antes.slug}`}><small>← {g.layout === 'passos' ? 'Passo anterior' : 'Anterior'}</small><span>{antes.titulo}</span></a> : <span />}
              {depois && <a className="proximo" href={`/${g.slug}/${depois.slug}`}><small>{g.layout === 'passos' ? 'Próximo passo' : 'Próximo'} →</small><span>{depois.titulo}</span></a>}
            </nav>
          );
        })()}
      </Topico>
      <Relacionados
        titulo="Veja também"
        itens={g.itens.filter((i) => i.slug !== item.slug).map((i) => ({ href: `/${g.slug}/${i.slug}`, titulo: i.titulo, texto: i.resumo, Cena: i.Cena }))}
      />
      <Faq perguntas={perguntas} fundo="branca" />
      <ChamadoFinal />
    </>
  );
}
