import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Abertura, ChamadoFinal, DadosEstruturados, Faq, Topico } from '../../components/PaginaTopico';
import { Relacionados } from '../../components/Relacionados';
import { metadadosDaPagina } from '../site';
import { GRUPOS, grupoPorSlug, hrefAssunto, temPagina, type Fundo } from '../assuntos';

export const dynamicParams = false;
export const generateStaticParams = () => GRUPOS.map((g) => ({ grupo: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ grupo: string }> }): Promise<Metadata> {
  const g = grupoPorSlug((await params).grupo);
  if (!g) return {};
  return metadadosDaPagina(`/${g.slug}`, g.meta[0], g.meta[1]);
}

/** Página do grupo: abertura, os assuntos (em seções ou, em "Para quem é", em cartões), perguntas e lista de espera. */
export default async function PaginaGrupo({ params }: { params: Promise<{ grupo: string }> }) {
  const g = grupoPorSlug((await params).grupo);
  if (!g) notFound();

  // As faixas alternam o fundo, para duas seguidas nunca ficarem iguais (a abertura é hortelã).
  let branca = true;
  const proximo = (): Fundo => { const f: Fundo = branca ? 'branca' : undefined; branca = !branca; return f; };
  const fAntes = g.antes ? proximo() : undefined;
  // Menos em "Para quem é", a própria página traz o conteúdo completo de cada assunto, um depois do outro, no lugar dos cartões.
  const secoes = g.itens.filter((i) => !temPagina(g, i));
  const completo = secoes.length > 0;
  const numerado = g.layout === 'passos' || g.layout === 'dores'; // só onde há uma ordem de leitura
  const fPassos = secoes.map(() => proximo());
  const fCartoes = completo ? undefined : proximo();
  const fDepois = g.depois ? proximo() : undefined;
  const fLeia = proximo();
  const fFaq = proximo();
  const perguntas = completo ? [...secoes.flatMap((i) => i.perguntas), ...g.perguntas] : g.perguntas;

  return (
    <>
      <DadosEstruturados caminho={`/${g.slug}`} nome={g.nome} perguntas={perguntas} />
      <Abertura nome={g.nome} titulo={g.h1} apoio={g.apoio} />
      {g.antes?.(fAntes)}
      {completo ? secoes.map((i, n) => (
        <Topico key={i.slug} id={i.slug} fundo={fPassos[n]} cena={<i.Cena />} titulo={<>{numerado && <span className="passo-num" aria-hidden="true">{n + 1}</span>}{i.titulo}</>}>
          {g.layout === 'passos' && <p>{i.apoio}</p>}
          {i.corpo}
        </Topico>
      )) : (
      <section className={fCartoes ? 'faixa branca' : 'faixa'} id="assuntos">
        <div className="largura">
          <ul className="dores novos seis">
            {g.itens.map((i, n) => (
              <li key={i.slug} className={n === 0 ? 'maior' : undefined}>
                <i.Cena />
                <div className="dito">
                  <h3><a className="cartao-link" href={hrefAssunto(g, i)}>{i.titulo}</a></h3>
                  <p>{i.resumo}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      )}
      {g.depois?.(fDepois)}
      <Relacionados grupo={g} fundo={fLeia} />
      <Faq perguntas={perguntas} fundo={fFaq} />
      <ChamadoFinal />
    </>
  );
}
