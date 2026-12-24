import type { Metadata } from 'next';
import BotaoLista from '../components/BotaoLista';
import Cupom from '../components/Cupom';
import ListaForm from '../components/ListaForm';
import Problemas from '../components/Problemas';
import { Diferenciais, Grupos, OQueE, Passos, Privacidade } from '../components/Secoes';
import { ChamadoFinal, Faq, type Pergunta } from '../components/PaginaTopico';
import { SITE, CONTATO, TITULO, DESCRICAO, metadadosDaPagina } from './site';

export const metadata: Metadata = metadadosDaPagina('/', TITULO, DESCRICAO);

// Textos aprovados em docs/pagina-publica.md, 3.1.
const PERGUNTAS: Pergunta[] = [
  ['O InstaPila já está disponível?', 'Ainda não. Estamos construindo. Entre na lista de espera e avisamos por e-mail quando abrir.'],
  ['Quanto vai custar?', 'Entrar na lista é gratuito. O preço do app ainda não foi definido.'],
  ['A outra pessoa precisa usar também?', 'Para confirmar ou contestar o que foi atribuído a ela, sim, com a própria conta.'],
  ['Precisa ser casal?', 'Não. Serve para qualquer grupo que divide despesas.'],
  ['E se não tiver nota fiscal?', 'A conta do restaurante e o comprovante da maquininha também servem, e dá para lançar à mão.'],
  ['Preciso conectar meu banco?', 'Não. Você fotografa a nota ou lança o gasto.'],
  ['Preciso baixar na loja de aplicativos?', 'Não. O InstaPila abre no navegador e pode ser instalado na tela inicial do celular.'],
];

const DADOS_ESTRUTURADOS = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': `${SITE}/#organizacao`, name: 'InstaPila', url: SITE, logo: `${SITE}/icon-512.png`, email: CONTATO },
    { '@type': 'WebSite', name: 'InstaPila', url: SITE, inLanguage: 'pt-BR', publisher: { '@id': `${SITE}/#organizacao` } },
    {
      '@type': 'FAQPage',
      mainEntity: PERGUNTAS.map(([p, r]) => ({ '@type': 'Question', name: p, acceptedAnswer: { '@type': 'Answer', text: r } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DADOS_ESTRUTURADOS) }} />

      <section className="largura abertura">
        <div>
          <h1>Dividir despesas sem briga e sem planilha</h1>
          <p className="apoio">
            Fotografe a nota, marque o que é de cada um e acertem no fechamento das contas. Nada é cobrado sem o outro concordar.
          </p>
          <ListaForm id="email-abertura" />
        </div>
        <Cupom />
      </section>

      <section className="faixa branca" id="o-que-e">
        <div className="largura">
          <h2>O que é o InstaPila?</h2>
          <OQueE />
        </div>
      </section>

      <section className="faixa" id="passos">
        <div className="largura">
          <h2>Fotografou, Marcou e Acertou</h2>
          <Passos />
        </div>
      </section>

      <section className="faixa branca" id="para-quem-e">
        <div className="largura">
          <h2>Quem divide com você?</h2>
          <Grupos />
        </div>
      </section>

      <section className="faixa" id="cade-o-dinheiro">
        <div className="largura">
          <h2>Cadê o dinheiro?</h2>
          <Problemas />
        </div>
      </section>

      <section className="faixa escura" id="pulo-do-gato">
        <div className="largura">
          <h2>O pulo do gato</h2>
          <Diferenciais />
        </div>
      </section>

      <section className="faixa branca" id="seus-dados">
        <div className="largura">
          <h2>Seus dados são seus</h2>
          <Privacidade />
        </div>
      </section>

      <Faq perguntas={PERGUNTAS} />

      <ChamadoFinal />
      <BotaoLista />
    </>
  );
}
