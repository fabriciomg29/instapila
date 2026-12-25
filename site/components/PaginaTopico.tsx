import type { ReactNode } from 'react';
import ListaForm from './ListaForm';
import { SITE } from '../app/site';

export type Pergunta = [string, string];

export const PAGINAS = [
  { href: '/como-funciona', titulo: 'Fotografou, Marcou e Acertou', texto: 'O caminho de uma compra, da foto da nota ao acerto das contas.' },
  { href: '/cade-o-dinheiro', titulo: 'Cadê o dinheiro?', texto: 'Por que quem paga mais parece não pagar nada.' },
  { href: '/diferenciais', titulo: 'O pulo do gato', texto: 'O que o InstaPila faz de diferente de uma planilha.' },
  { href: '/para-quem-e', titulo: 'Quem divide com você?', texto: 'Casais, repúblicas, famílias, pais separados e viagens.' },
  { href: '/seus-dados', titulo: 'Seus dados são seus', texto: 'O que fazemos, e o que não fazemos, com os seus dados.' },
];

/** Dados estruturados da página: trilha de navegação e perguntas frequentes. */
export type Pai = { nome: string; href: string };

export function DadosEstruturados({ caminho, nome, perguntas, pai }: { caminho: string; nome: string; perguntas: Pergunta[]; pai?: Pai }) {
  const dados = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'InstaPila', item: SITE },
          ...(pai ? [{ '@type': 'ListItem', position: 2, name: pai.nome, item: `${SITE}${pai.href}` }] : []),
          { '@type': 'ListItem', position: pai ? 3 : 2, name: nome, item: `${SITE}${caminho}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: perguntas.map(([p, r]) => ({ '@type': 'Question', name: p, acceptedAnswer: { '@type': 'Answer', text: r } })),
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />;
}

/** Abertura da página: trilha, título, frase de apoio e botão para a lista de espera. */
export function Abertura({ nome, titulo, apoio, pai }: { nome: string; titulo: string; apoio: string; pai?: Pai }) {
  return (
    <section className="largura abertura-topico">
      <nav className="trilha" aria-label="Você está em">
        <a href="/">Início</a> <span aria-hidden="true">/</span>{' '}
        {pai && (<><a href={pai.href}>{pai.nome}</a> <span aria-hidden="true">/</span>{' '}</>)}
        <span>{nome}</span>
      </nav>
      <h1>{titulo}</h1>
      <p className="apoio">{apoio}</p>
      <a className="botao" href="#lista">Entrar na lista de espera</a>
    </section>
  );
}

/** Um assunto da página: texto de um lado, cena do outro. O id serve de âncora para os cartões da home. */
export function Topico({ id, titulo, cena, fundo, children }: { id: string; titulo?: ReactNode; cena: ReactNode; fundo?: 'branca'; children: ReactNode }) {
  return (
    <section className={fundo === 'branca' ? 'faixa branca' : 'faixa'} id={id}>
      <div className="largura topico">
        <div className="topico-texto">
          {titulo && <h2>{titulo}</h2>}
          {children}
        </div>
        <div className="topico-cena cartao-cena">{cena}</div>
      </div>
    </section>
  );
}

/** Exemplo hipotético, para mostrar o assunto em uma situação do dia a dia. */
export function Historia({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <aside className="historia">
      <h3>{titulo}</h3>
      {children}
    </aside>
  );
}

export function Faq({ perguntas, fundo }: { perguntas: Pergunta[]; fundo?: 'branca' }) {
  return (
    <section className={fundo === 'branca' ? 'faixa branca' : 'faixa'}>
      <div className="largura estreita">
        <h2>Perguntas frequentes</h2>
        {perguntas.map(([pergunta, resposta]) => (
          <details key={pergunta}>
            <summary>{pergunta}</summary>
            <p>{resposta}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function ChamadoFinal() {
  return (
    <section className="faixa branca separada" id="lista">
      <div className="largura estreita">
        <div className="cartao-final">
          <div className="cena cta" aria-hidden="true">
            <div className="moedas"><u /><u /><u /></div>
          </div>
          <div className="dito">
            <h2>Chega de fazer conta de cabeça</h2>
            <p>O InstaPila ainda está em desenvolvimento: estamos construindo um app para dividir despesas item por item, sem planilha e sem briga. Entre na lista de espera e avisamos por e-mail assim que ele abrir, com as novidades do caminho.</p>
            <ListaForm id="email-final" />
          </div>
        </div>
      </div>
    </section>
  );
}
