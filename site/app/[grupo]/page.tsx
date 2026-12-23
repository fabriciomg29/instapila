import { CenaCasais } from '../../components/Cenas';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Abertura, ChamadoFinal, DadosEstruturados, Faq, PAGINAS } from '../../components/PaginaTopico';
import { Relacionados } from '../../components/Relacionados';
import { metadadosDaPagina } from '../site';
import { GRUPOS, grupoPorSlug, type Fundo } from '../assuntos';

// Cena do cartão "Quem divide com você?" em "Continue lendo": as etiquetas, sem as moedas.
const CasaisSemMoedas = () => <CenaCasais semMoedas />;

export const dynamicParams = false;
export const generateStaticParams = () => GRUPOS.map((g) => ({ grupo: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ grupo: string }> }): Promise<Metadata> {
  const g = grupoPorSlug((await params).grupo);
  if (!g) return {};
  return metadadosDaPagina(`/${g.slug}`, g.meta[0], g.meta[1]);
}

/** Página do grupo: abertura, um cartão para cada assunto (cada um com a sua página), perguntas e lista de espera. */
export default async function PaginaGrupo({ params }: { params: Promise<{ grupo: string }> }) {
  const g = grupoPorSlug((await params).grupo);
  if (!g) notFound();

  // As faixas alternam o fundo, para duas seguidas nunca ficarem iguais (a abertura é hortelã).
  let branca = true;
  const proximo = (): Fundo => { const f: Fundo = branca ? 'branca' : undefined; branca = !branca; return f; };
  const fAntes = g.antes ? proximo() : undefined;
  const fCartoes = proximo();
  const fDepois = g.depois ? proximo() : undefined;
  const fLeia = proximo();
  const fFaq = proximo();

  return (
    <>
      <DadosEstruturados caminho={`/${g.slug}`} nome={g.nome} perguntas={g.perguntas} />
      <Abertura nome={g.nome} titulo={g.h1} apoio={g.apoio} />
      {g.antes?.(fAntes)}
      <section className={fCartoes ? 'faixa branca' : 'faixa'} id="assuntos">
        <div className="largura">
          {(() => {
            const Lista = g.layout === 'passos' ? 'ol' : 'ul';
            const classe = { passos: 'dores novos passos', dores: 'dores', quatro: 'dores novos quatro', seis: 'dores novos seis' }[g.layout ?? 'passos'] ?? '';
            return (
              <Lista className={g.layout ? classe : 'dores novos cartoes2'}>
                {g.itens.filter((i) => !i.semCartao).map((i, n) => {
                  const Titulo = g.layout === 'passos' ? 'strong' : 'h3';
                  return (
                    <li key={i.slug} className={g.layout === 'seis' && n === 0 ? 'maior' : undefined}>
                      <i.Cena />
                      <div className="dito">
                        <Titulo><a className="cartao-link" href={`/${g.slug}/${i.slug}`}>{i.titulo}</a></Titulo>
                        <p>{i.resumo}</p>
                      </div>
                    </li>
                  );
                })}
              </Lista>
            );
          })()}
        </div>
      </section>
      {g.depois?.(fDepois)}
      <Relacionados
        titulo="Continue lendo"
        fundo={fLeia}
        itens={GRUPOS.filter((o) => o.slug !== g.slug).map((o) => {
          const pagina = PAGINAS.find((x) => x.href === `/${o.slug}`);
          return { href: `/${o.slug}`, titulo: pagina?.titulo ?? o.nome, texto: pagina?.texto ?? o.apoio, Cena: o.slug === 'para-quem-e' ? CasaisSemMoedas : o.itens[0].Cena };
        })}
      />
      <Faq perguntas={g.perguntas} fundo={fFaq} />
      <ChamadoFinal />
    </>
  );
}
