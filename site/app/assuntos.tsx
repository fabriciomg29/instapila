import type { ComponentType, ReactNode } from 'react';
import {
  CenaAcerto, CenaCasais, CenaCortesia, CenaCpf, CenaEscuro, CenaFamilia, CenaItens, CenaLeitura, CenaLgpd, CenaMarca, CenaMistura,
  CenaMisterio, CenaOffline, CenaPais, CenaPrazo, CenaRepublica, CenaSumiu, CenaVenda, CenaViagem,
} from '../components/Cenas';
import { Historia, type Pergunta } from '../components/PaginaTopico';

/**
 * Conteúdo das páginas de assunto. Cada grupo tem uma página própria (/grupo) e cada item do grupo
 * tem a sua (/grupo/item), para que cada assunto possa ser encontrado, indexado e compartilhado sozinho.
 */

export type Fundo = 'branca' | undefined;

export type Assunto = {
  slug: string;
  titulo: string; // nome curto: cartão, trilha e links
  h1: string;
  apoio: string;
  meta: [titulo: string, descricao: string];
  resumo: string; // frase do cartão
  Cena: ComponentType;
  corpo: ReactNode;
  perguntas: Pergunta[]; // perguntas só deste assunto; vêm antes das do grupo
  semCartao?: boolean; // não aparece como cartão na página do grupo (continua no menu, no rodapé e no "Veja também")
};

export type Grupo = {
  slug: string;
  nome: string;
  h1: string;
  apoio: string;
  meta: [titulo: string, descricao: string];
  perguntas: Pergunta[];
  /** Disposição dos cartões na página do grupo, a mesma da home; sem valor, cartões em duas colunas. */
  layout?: 'passos' | 'dores' | 'quatro' | 'seis';
  itens: Assunto[];
  antes?: (fundo: Fundo) => ReactNode; // seção entre a abertura e os cartões
  depois?: (fundo: Fundo) => ReactNode; // seção depois dos cartões
};

const COMPARACAO = [
  ['Divisão por item', 'Digitada à mão', 'Sim, a partir da foto da nota'],
  ['Quem pagou e de quem era', 'Depende de quem preenche', 'Registrado em cada compra'],
  ['O que você deixou de cobrar', 'Some na conta', 'Fica como cortesia, visível'],
  ['A outra pessoa concorda', 'Combinada de boca', 'Confirma ou contesta item por item'],
];

export const GRUPOS: Grupo[] = [
  /* ───────────── Como funciona ───────────── */
  {
    slug: 'como-funciona',
    layout: 'passos',
    nome: 'Como funciona',
    h1: 'Fotografe, Marque e Acerte',
    apoio: 'O InstaPila transforma a foto de uma nota fiscal em contas divididas. Você fotografa a compra, marca o que é de cada um e a outra pessoa confirma o que é dela. No fim, o saldo mostra quem deve a quem, sem planilha e sem conta de cabeça. Veja, passo a passo, o caminho de uma compra.',
    meta: ['Como funciona o InstaPila: fotografe, marque e acerte', 'Veja como o InstaPila transforma a foto de uma nota em contas divididas: leitura dos itens, quem paga o quê e acerto com confirmação.'],
    perguntas: [
      ['Preciso fotografar a nota na hora?', 'Não é obrigatório, mas ajuda: o papel térmico do cupom desbota com o tempo, e a foto tirada logo depois da compra é lida com mais precisão. Cupons muito longos podem ser fotografados em partes.'],
      ['E se o InstaPila errar a leitura de um item?', 'Antes de lançar, você revisa tudo. As linhas em que a conferência dos valores não fechou aparecem destacadas, e dá para corrigir descrição, quantidade e valor.'],
      ['A outra pessoa precisa ter conta?', 'Para confirmar ou contestar o que foi atribuído a ela, sim, com a própria conta. Quem lança convida as outras pessoas por um link.'],
      ['O que acontece se a outra pessoa não concordar com um item?', 'Só aquele item fica pendente; os demais seguem normalmente. Vocês ajustam o valor ou conversam em uma negociação até chegarem a um acordo.'],
      ['Funciona sem internet?', 'Fotografar e lançar gastos funciona, e eles são enviados quando a conexão volta. Confirmar, contestar e acertar precisam de internet, porque dependem da outra pessoa.'],
    ],
    itens: [
      {
        slug: 'fotografe-a-nota',
        titulo: 'Fotografe a nota',
        h1: 'Passo 1: fotografe a nota',
        apoio: 'Tire a foto do cupom fiscal, da conta do restaurante ou do comprovante da maquininha, e o InstaPila faz o trabalho de digitar. Ele lê cada item, a quantidade e o valor, soma tudo e confere se bate com o total impresso. Se alguma linha não fechar, ela aparece destacada para você corrigir antes de lançar. Funciona até sem internet: a foto fica guardada no celular e segue sozinha quando o sinal voltar.',
        meta: ['Fotografe a nota: como o InstaPila lê o cupom fiscal', 'Fotografe o cupom fiscal, a conta do restaurante ou o comprovante da maquininha, e o InstaPila lê os itens e confere os valores para você revisar.'],
        resumo: 'O InstaPila lê os itens e os valores para você conferir.',
        Cena: CenaLeitura,
        corpo: (
          <>
            <p>Abra o app, aponte a câmera para o cupom e tire a foto. Você não digita nada: o InstaPila lê os itens, as quantidades e os valores, e confere se a soma bate com o total da nota. Se alguma linha não fechar, ela aparece destacada para você corrigir antes de lançar.</p>
            <h3>Que tipo de nota serve</h3>
            <p>Funciona com o cupom fiscal de supermercado, farmácia, padaria e outras lojas, com a conta do restaurante e com o comprovante da maquininha. A conta do restaurante vale mesmo sem nota fiscal: se a taxa de serviço estiver impressa, ela entra na conta e é dividida na proporção do que cada um consumiu. E, sem nota nenhuma, dá para lançar o gasto à mão, em poucos toques.</p>
            <h3>O que o InstaPila lê</h3>
            <ul>
              <li>Itens, quantidades e valores de cada linha</li>
              <li>Descontos e total da compra</li>
              <li>Forma de pagamento, para sugerir a fonte certa (cartão, Pix, dinheiro)</li>
              <li>Nome e cidade da loja</li>
            </ul>
            <h3>Conferência antes de lançar</h3>
            <p>A leitura não é aceita no escuro. O InstaPila soma os itens, desconta os descontos e compara com o total impresso. Se faltar um item, ele avisa quanto falta, por exemplo “falta 1 item de R$ 18,99”, para você completar. Você revisa tudo na mesma tela em que depois marca o que é de cada um.</p>
            <h3>Compras grandes e fotos repetidas</h3>
            <p>O cupom da compra do mês não cabe em uma foto? Fotografe em partes, dentro do app: o final da foto anterior aparece transparente no alto da tela para você encaixar a próxima. No fim, tudo vira uma nota só. Se você fotografar a conta e depois o comprovante da maquininha da mesma compra, o app avisa “parece a mesma compra” e não lança duas vezes.</p>
            <h3>Sem internet, sem medo</h3>
            <p>No fundo do mercado o sinal costuma falhar. A foto fica guardada no celular e é enviada sozinha quando a conexão volta. O CPF que aparece no cupom não é extraído nem salvo, e a foto é apagada em até 90 dias.</p>
            <p><strong>Dica:</strong> fotografe logo depois da compra, com o cupom reto e sem sombra. O papel térmico desbota com o tempo, e é na hora que a leitura é melhor.</p>
          </>
        ),
        perguntas: [
          ['Que tipos de nota o InstaPila lê?', 'O cupom fiscal de supermercado, farmácia e outras lojas, a conta do restaurante e o comprovante da maquininha. Quando não há nota, dá para lançar o gasto à mão.'],
          ['O que fazer com um cupom muito longo?', 'Fotografe em partes, dentro do app: o final da foto anterior aparece transparente no alto da tela para você encaixar a próxima. No fim, tudo vira uma nota só.'],
        ],
      },
      {
        slug: 'marque-o-que-e-de-cada-um',
        titulo: 'Marque o que é de cada um',
        h1: 'Passo 2: marque o que é de cada um',
        apoio: 'Todo item da nota nasce como seu, porque foi você que pagou. Você só marca o que é de outra pessoa ou o que é dos dois, e o InstaPila calcula a parte de cada um na hora. Quem pagou decide quanto cobrar: pode dividir meio a meio, cobrar só uma parte ou não cobrar nada. O que você deixa de cobrar fica registrado como cortesia, visível para as duas pessoas.',
        meta: ['Marque o que é de cada um: dividir a compra item por item', 'Todo item nasce como seu; você marca o que é do outro ou dos dois e decide quanto cobrar. O que não for cobrado fica como cortesia.'],
        resumo: 'Seu, do outro ou dividido. Quem pagou decide quanto cobrar.',
        Cena: CenaMarca,
        corpo: (
          <>
            <p>Todo item da nota nasce como seu, porque foi você que pagou. Você só marca o que é de outra pessoa ou o que é dos dois. Se a compra inteira é sua, não há nada a marcar e nada a confirmar.</p>
            <h3>De quem é cada item</h3>
            <p>Para cada item, você escolhe: é seu, é de uma pessoa, é de várias ou é de todo o grupo. A parte de cada um é calculada na hora, e dá para mudar de ideia quantas vezes quiser antes de lançar. Para compras com muitos itens, marque só as exceções: o resto continua sendo seu.</p>
            <h3>Quanto cobrar de cada um</h3>
            <p>Quem pagou decide quanto cobrar. Pode dividir meio a meio, cobrar só uma parte ou não cobrar nada. A diferença entre o que era da outra pessoa e o que você cobrou não desaparece: fica registrada como cortesia, visível para as duas, no mesmo item. Assim, quem pagou um presente ou uma rodada de cerveja não precisa fingir que não gastou, e quem recebeu sabe o que ganhou.</p>
            <h3>Regras prontas, se vocês preferirem</h3>
            <p>Se o casal ou o grupo quiser, dá para usar uma regra pronta: dividir tudo meio a meio, dividir proporcionalmente à renda de cada um ou usar percentuais fixos. Mesmo assim, qualquer item pode ser ajustado caso a caso. O detalhe da renda de cada pessoa continua privado: os outros veem só o resultado usado na divisão.</p>
            <h3>Os centavos</h3>
            <p>Quando a divisão não é exata, o centavo que sobra fica com quem pagou. Dividir R$ 10,01 em dois dá R$ 5,00 para quem deve e R$ 5,01 para quem pagou, sem discussão.</p>
            <Historia titulo="Exemplo: o churrasco de sábado">
              <p>Quatro amigos, uma compra de R$ 278,00 no cartão de quem organizou. A picanha, a linguiça e o carvão são de todos. A cerveja é só de quem bebe, e o Juca não bebe. O sorvete é só de quem pagou.</p>
              <p>Ao marcar cada item, o InstaPila calcula: Pedro deve R$ 71,00, João deve R$ 71,00 e Juca deve R$ 43,00, ou seja, R$ 185,00 no total. Se a cerveja mudar de dono, os valores se ajustam na hora.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['Dá para dividir um item entre mais de duas pessoas?', 'Dá. Um item pode ser de uma pessoa, de várias ou de todo o grupo, e cada uma tem a sua parte calculada.'],
          ['Quando sobra um centavo na divisão, quem fica com ele?', 'Quem pagou. Dividir R$ 10,01 em dois dá R$ 5,00 para quem deve e R$ 5,01 para quem pagou.'],
        ],
      },
      {
        slug: 'confirmem-e-acertem',
        titulo: 'Confirmem e acertem',
        h1: 'Passo 3: confirmem e acertem',
        apoio: 'Nada é cobrado no escuro: a outra pessoa vê a nota inteira, com os itens dela em destaque, e confirma ou contesta cada um. Só o que ela confirma entra no saldo, que se acumula entre os meses e mostra quem deve a quem. Quem deve registra o pagamento, quem recebe confirma, e no fim do mês os dois fecham as contas com o relatório do que cada um pagou e consumiu.',
        meta: ['Confirmem e acertem: saldo, acerto e fechamento do mês', 'A outra pessoa confirma ou contesta cada item, o saldo acumula entre os meses e o acerto só vale quando quem recebe confirma.'],
        resumo: 'Cada um vê o que é seu, confirma ou contesta, e o saldo mostra quem deve a quem.',
        Cena: CenaAcerto,
        corpo: (
          <>
            <p>Nada é cobrado no escuro. Só entra no saldo o que a outra pessoa viu e concordou. É por isso que esse passo existe: ele troca a conversa de memória por números que os dois conferiram.</p>
            <h3>Confirmar ou contestar</h3>
            <p>A outra pessoa recebe o aviso, vê a nota inteira, com loja, data e todos os itens, e os itens dela aparecem em destaque. Ela pode confirmar tudo de uma vez ou contestar só os itens de que discorda, com um comentário. Os itens que ela confirma entram no saldo; só o item em disputa fica pendente, e o resto segue normalmente.</p>
            <h3>Se houver discordância</h3>
            <p>A conversa é por item: quem pagou ajusta o valor e reenvia. Se a cobrança for reduzida, vale na hora, porque ninguém precisa concordar em pagar menos. Depois de duas rodadas sem acordo, abre-se uma negociação, com mensagens e uma proposta de valor de cada lado, sempre visíveis. Quando as duas propostas ficam iguais, os dois confirmam e o item é fechado. O histórico fica guardado, sem poder ser apagado.</p>
            <h3>O saldo e o acerto</h3>
            <p>O saldo é acumulado: se Ana deve R$ 200 de outubro e Bruno deve R$ 50 de novembro, o saldo é “Ana deve R$ 150”. O dinheiro passa pelo meio que vocês preferirem, Pix ou dinheiro. No app, quem deve registra que pagou e quem recebe confirma, e só então o saldo baixa. Acertos parciais são aceitos, e quem recebe pode perdoar parte da dívida, que fica registrada como cortesia.</p>
            <h3>Fechando o mês</h3>
            <p>Com tudo confirmado e o saldo zerado, os dois fecham o mês. Os valores ficam congelados e vocês ficam com o relatório do que cada um pagou, do que cada um consumiu e do que foi assumido como cortesia. Se esquecerem uma compra, ela entra no mês atual, com a data original da compra, e a outra pessoa precisa aprovar, porque mexe em um mês que já estava fechado.</p>
            <p><strong>Importante:</strong> confirmar, contestar e acertar precisam de internet, porque dependem da outra pessoa. Fotografar e lançar gastos, não.</p>
          </>
        ),
        perguntas: [
          ['O acerto precisa ser feito pelo app?', 'O dinheiro passa pelo meio que vocês preferirem, como Pix ou dinheiro. No app, quem deve registra que pagou e quem recebe confirma, e só então o saldo é baixado.'],
          ['Dá para perdoar uma dívida?', 'Dá. Quem recebe pode zerar o saldo, no todo ou em parte, e o valor perdoado fica registrado como cortesia.'],
        ],
      },
    ],
  },

  /* ───────────── Cadê o dinheiro? ───────────── */
  {
    slug: 'cade-o-dinheiro',
    layout: 'dores',
    nome: 'Cadê o dinheiro?',
    h1: 'Cadê o dinheiro?',
    apoio: 'Em casais, repúblicas e famílias, as contas são pagas todo mês, mas quase ninguém sabe dizer quanto foi de cada um. Quem passa o cartão parece que não pagou nada, a fatura mistura o que é seu, do outro e dos dois, e valores soltos como “R$ 800 no mercado” não explicam nada. Veja como isso acontece em um mês comum e por que gera tanta discussão.',
    meta: ['Cadê o dinheiro? Quem paga mais parece que não pagou nada · InstaPila', 'Quem passa o cartão o mês todo parece não ter pago nada. Entenda por que a fatura mistura tudo e como saber de quem é cada gasto.'],
    perguntas: [
      ['Por que dividir as contas gera tanta briga?', 'Quase sempre porque falta registro: cada um lembra do que pagou e esquece do que o outro pagou. Quando o gasto aparece junto com quem pagou e de quem era, a conversa deixa de ser sobre memória e passa a ser sobre números.'],
      ['Como saber de quem era cada gasto da fatura do cartão?', 'Só com o detalhe da compra. Por isso o InstaPila trabalha com o item da nota: cada produto tem dono, e o valor de cada pessoa vem da soma dos itens dela.'],
      ['Dividir tudo meio a meio resolve?', 'Resolve quando todos consomem igual. Quando um consome mais, ou ganha menos, o meio a meio vira injustiça. Por isso o InstaPila deixa a divisão livre, item a item, e aceita regras prontas como 50/50 ou proporcional à renda.'],
      ['Preciso mudar a forma como pago as coisas?', 'Não. Cada um continua pagando do jeito de sempre, no cartão, no Pix ou em dinheiro. O InstaPila só registra quem pagou e de quem era.'],
    ],
    antes: (fundo) => (
      <section className={fundo ? 'faixa branca' : 'faixa'}>
        <div className="largura estreita">
          <Historia titulo="Um mês na vida de Ana e Bruno">
            <p>Ana e Bruno moram juntos. Quase tudo passa no cartão da Ana, porque é o que rende mais pontos. O Bruno paga o aluguel e a internet por Pix.</p>
            <p>No dia 4, mercado: R$ 312,40. No dia 9, farmácia: R$ 64,90. No dia 14, pet shop: R$ 120,00. No dia 21, um jantar com amigos: R$ 148,00, e mais uma dúzia de compras menores. A fatura fecha em R$ 1.240,00.</p>
            <p>Na hora de acertar, os dois se olham. Foi tudo dividido? Foi tudo da Ana? O Bruno lembra do aluguel, a Ana lembra do cartão, e nenhum dos dois consegue provar nada.</p>
          </Historia>
        </div>
      </section>
    ),
    itens: [
      {
        slug: 'quem-paga-mais-some',
        titulo: 'Quem paga mais parece que não pagou nada',
        h1: 'Quem paga mais parece que não pagou nada',
        apoio: 'Quem passa o cartão o mês todo paga muita coisa pequena: o mercado, a farmácia, a gasolina, o lanche. Cada compra sozinha parece pouco, e ninguém soma de cabeça. No fim do mês, o esforço de quem paga no dia a dia fica invisível, e os dois acabam dizendo “eu paguei quase tudo” sem conseguir provar. Veja por que isso acontece e como a sensação de injustiça nasce sem que ninguém esteja errado.',
        meta: ['Quem paga mais parece que não pagou nada: por que o esforço de quem passa o cartão fica invisível', 'Quando só um passa o cartão, o esforço dele fica invisível no fim do mês. Entenda de onde vem a sensação de injustiça e como registrar quem pagou.'],
        resumo: 'Você passa o cartão o mês todo, mas ninguém soma o que saiu do seu bolso.',
        Cena: CenaSumiu,
        corpo: (
          <>
            <p>No fim do mês, a fatura da Ana é de R$ 1.240,00. No extrato do Bruno aparecem poucas contas grandes. Ninguém soma os dois, e o resumo vira uma frase: “eu paguei quase tudo”, “eu também paguei bastante”.</p>
            <h3>Por que o esforço some</h3>
            <p>Quem passa o cartão o mês todo paga muita coisa pequena: o mercado, a farmácia, a gasolina, o lanche. Cada compra, sozinha, parece pouca coisa, e ninguém guarda o total de cabeça. Já quem paga uma conta grande, como o aluguel, deixa uma marca fácil de lembrar. O resultado é que o esforço de quem paga no dia a dia fica invisível, mesmo sendo, muitas vezes, o maior.</p>
            <h3>De onde vem a sensação de injustiça</h3>
            <p>Sem registro de quem pagou o quê, os dois têm razão e nenhum consegue provar. Quem paga sente que carrega a casa sozinho. Quem não passa o cartão sente que está sendo cobrado sem entender a conta. Nenhum dos dois está mentindo: cada um enxerga só a própria parte do mês, e é aí que nasce a discussão.</p>
            <h3>Pagar muito não é o mesmo que ter a receber</h3>
            <p>Para saber se alguém pagou a mais, não basta olhar quanto saiu do bolso dele. É preciso saber quanto daquilo era dele e quanto era do outro. Se a Ana pagou R$ 1.240,00, mas R$ 900,00 eram gastos só dela, o que o Bruno deve é a diferença, e não metade da fatura. Essa conta só fecha quando cada gasto tem registrado quem pagou e de quem era.</p>
            <h3>O que também fica escondido</h3>
            <p>Quando você paga por alguém e decide não cobrar, como um presente ou uma rodada de cerveja, isso também some. Sem registro, a generosidade não aparece, e a outra pessoa nem sabe que ganhou.</p>
            <Historia titulo="Com o InstaPila">
              <p>Cada compra fica registrada com quem pagou. No fim do mês, o relatório mostra quanto cada um pagou, quanto era de cada um e o que foi assumido como cortesia, e a conversa passa a ser sobre números, não sobre memória.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['Quem paga mais deve receber mais?', 'Não necessariamente. O que importa é a diferença entre o que cada um pagou e o que era dele. Quem pagou muito, mas pagou principalmente o que era seu, não tem nada a receber.'],
        ],
      },
      {
        slug: 'fatura-mistura-tudo',
        titulo: 'A fatura mistura tudo',
        h1: 'A fatura do cartão mistura tudo',
        apoio: 'Na fatura do cartão, cada linha é um valor com o nome de uma loja, não de uma pessoa. O que é seu, o que é do outro e o que é dos dois aparecem misturados na mesma lista, e duas semanas depois ninguém lembra de quem era cada coisa. Separar depois vira trabalho de detetive, cheio de palpites e de motivos para discordar. Veja por que isso acontece e como evitar.',
        meta: ['A fatura do cartão mistura tudo: como separar o que é de cada um', 'Na fatura, cada linha é um valor com o nome de uma loja, não de uma pessoa. Veja por que separar o que é de cada um é tão difícil e como evitar.'],
        resumo: 'O seu, o do outro e o dos dois, tudo na mesma lista.',
        Cena: CenaMistura,
        corpo: (
          <>
            <p>Na fatura da Ana há a farmácia (R$ 64,90), o pet shop (R$ 120,00), o jantar (R$ 148,00) e o mercado (R$ 312,40). Cada linha é um valor com o nome de uma loja, não de uma pessoa.</p>
            <h3>O que a fatura não conta</h3>
            <p>A fatura diz onde e quanto, mas não diz de quem. Qual remédio era do Bruno? O jantar foi só dos dois ou teve convidado? O mercado tinha a ração do cachorro da Ana e o vinho que só o Bruno bebe? Nada disso aparece, e duas semanas depois ninguém mais lembra.</p>
            <h3>O trabalho de detetive</h3>
            <p>Separar depois exige cruzar a fatura com a memória, o WhatsApp e o que sobrou de papel na gaveta. É demorado, chato e, no fim, sempre sobra um palpite. E cada palpite é um motivo para discordar: o que um lembra como “era nosso”, o outro lembra como “era seu”.</p>
            <h3>Quanto mais compras, pior</h3>
            <p>Uma fatura de poucas linhas ainda dá para destrinchar. Mas num mês comum são dezenas de compras, algumas parceladas, algumas feitas por impulso, outras por conta de terceiros. O tempo gasto para separar cresce rápido, e a vontade de fazer a conta cai na mesma proporção. Muita gente desiste e divide tudo ao meio, mesmo sabendo que não é justo.</p>
            <h3>Cartão de um, conta de todos</h3>
            <p>Quando só um tem o cartão com mais pontos, ou o que tem mais limite, quase tudo passa por ele. A fatura de uma pessoa vira, na prática, a fatura da casa, e a pessoa vira uma espécie de banco informal dos outros, sem extrato do que emprestou.</p>
            <Historia titulo="Com o InstaPila">
              <p>A separação acontece na hora da compra, quando todo mundo ainda lembra de tudo: fotografou a nota, marcou o que é de cada um. Na fatura, só sobra conferir o total.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['Dá para importar a fatura do cartão?', 'Ainda não. Hoje o caminho é a foto da nota ou o lançamento à mão.'],
        ],
      },
      {
        slug: 'valor-solto',
        titulo: '“R$ 800” não diz nada',
        h1: '“R$ 800 no mercado” não diz nada',
        apoio: '“R$ 800 no mercado” cabe em uma frase, mas não diz de quem era cada coisa: a comida da casa, a ração do cachorro, o vinho que só um bebe. Sem os itens, só resta dividir ao meio ou no chute, e a divisão no chute costuma terminar em discussão, mesmo quando todos estavam de boa-fé. Veja o que muda quando a nota é lida item por item e cada um paga só pelo que é seu.',
        meta: ['“R$ 800 no mercado” não diz nada: dividir com justiça exige os itens', 'Dividir o total de uma compra no chute costuma terminar em discussão. Veja como saber de quem é cada item de uma compra de mercado.'],
        resumo: 'Sem os itens, não dá para dividir com justiça.',
        Cena: CenaMisterio,
        corpo: (
          <>
            <p>No mercado foram R$ 800. Dentro das sacolas havia comida da casa, a ração do cachorro da Ana, o vinho que só o Bruno bebe e produtos de limpeza.</p>
            <h3>O que o total esconde</h3>
            <p>“R$ 800 no mercado” cabe em uma frase, mas não responde nada que importe na hora de dividir: o que era de quem? O que foi para a casa? O que foi presente? O valor sozinho não tem dono, e quem tenta dividir só com ele acaba inventando regras no improviso.</p>
            <h3>Por que dividir ao meio não resolve</h3>
            <p>Dividir os R$ 800 ao meio parece justo, mas não é: a ração é só da Ana e o vinho é só do Bruno. Cada um acaba pagando pelo que o outro consome, e o mais provável é que um deles perceba, não diga nada e vá guardando. A divisão no chute costuma terminar em discussão, mesmo quando todos estavam de boa-fé.</p>
            <h3>Itens pequenos, diferença grande</h3>
            <p>Num mercado, o que pesa não é um item só: é a soma de dezenas de itens que são de uma pessoa só ou de outra. Um vinho aqui, uma ração ali, um produto de cuidado pessoal, uma encomenda para a mãe de alguém. No total, o que parecia detalhe vira boa parte da compra.</p>
            <h3>Dá para ser justo sem ficar contando centavos</h3>
            <p>Com os itens, a divisão deixa de ser uma discussão e vira uma lista: o que não é seu fica de fora da sua conta. E o que é dos dois pode ser dividido da forma que vocês combinaram, meio a meio ou proporcional à renda.</p>
            <Historia titulo="Como esse mês seria com o InstaPila">
              <p>Ana fotografa cada nota logo depois da compra. O InstaPila lê os itens, e ela marca só o que não é dela: a ração fica com a Ana, o vinho vai para o Bruno e o resto do mercado é dos dois.</p>
              <p>Bruno recebe o aviso, vê a nota e confirma. No fim do mês, o saldo mostra quanto ele deve a ela, sem somar fatura no caderno. E se Ana decidir não cobrar o presente que comprou para a mãe do Bruno, esse valor fica registrado como cortesia, e ele sabe disso.</p>
              <p>Quer ver o passo a passo? Leia <a href="/como-funciona">como o InstaPila funciona</a>.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['E se eu só tiver o total da compra?', 'Dá para lançar só o total, à mão. Mas, com os itens, cada um paga só pelo que é seu, e é aí que o InstaPila faz mais diferença.'],
        ],
      },
    ],
  },

  /* ───────────── Diferenciais ───────────── */
  {
    slug: 'diferenciais',
    nome: 'O que o InstaPila faz de diferente',
    h1: 'O pulo do gato',
    apoio: 'Quatro ideias separam o InstaPila de uma planilha ou de um app que só divide o total ao meio. Ele vai até o item da nota, para cada um pagar só pelo que é seu. Mostra o que você deixou de cobrar, como cortesia, para ninguém pagar mais e ficar invisível. Não cobra nada sem a outra pessoa ver e concordar. E deixa você fotografar a nota mesmo sem internet. Veja cada uma, com exemplos do dia a dia.',
    meta: ['Dividir despesas item por item, com cortesia e confirmação · InstaPila', 'Item por item, cortesia visível, nada cobrado sem o outro concordar e funcionamento sem internet: o que torna o InstaPila diferente de planilhas e de apps que só dividem o total.'],
    perguntas: [
      ['Qual é a diferença para uma planilha?', 'Na planilha você digita cada item e faz as contas. No InstaPila, a foto da nota vira a lista de itens, a divisão é marcada com um toque e o saldo se atualiza sozinho. Além disso, a outra pessoa confirma o que foi atribuído a ela.'],
      ['O que é cortesia?', 'É o valor que você deixou de cobrar. Fica registrado como assumido por quem pagou, visível para as duas pessoas e nos relatórios, e não desaparece.'],
      ['O que acontece quando a outra pessoa contesta um valor?', 'Só o item contestado fica pendente. Quem pagou pode ajustar e reenviar; se não houver acordo depois de duas rodadas, abre-se uma conversa com a proposta de cada um, até chegarem ao mesmo valor.'],
      ['Dá para usar sem internet?', 'Fotografar a nota e lançar um gasto funcionam sem conexão, e tudo é enviado quando ela volta. Confirmar, contestar e acertar precisam de internet.'],
    ],
    depois: (fundo) => (
      <section className={fundo ? 'faixa branca' : 'faixa'}>
        <div className="largura">
          <h2>InstaPila e planilha, lado a lado</h2>
          <div className="tabela-rolagem">
            <table className="comparacao">
              <thead>
                <tr><th scope="col"><span className="so-leitor">Característica</span></th><th scope="col">Planilha</th><th scope="col">InstaPila</th></tr>
              </thead>
              <tbody>
                {COMPARACAO.map(([item, planilha, insta]) => (
                  <tr key={item}><th scope="row">{item}</th><td>{planilha}</td><td>{insta}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    ),
    itens: [
      {
        slug: 'item-por-item',
        titulo: 'Item por item',
        h1: 'Dividir despesas item por item',
        apoio: 'A maioria dos apps divide o total da compra, e o total mistura o que é de todos com o que é de uma pessoa só. O InstaPila vai até a linha da nota: cada produto pode ser seu, do outro ou dos dois. Você fotografa, o app lê os itens e você marca só as exceções. No fim, cada um paga apenas pelo que consumiu, sem discussão e sem planilha.',
        meta: ['Dividir despesas item por item, e não só o total · InstaPila', 'Cada produto da nota pode ser seu, do outro ou dos dois. Veja como dividir item por item faz cada um pagar só pelo que é seu.'],
        resumo: 'Cada produto pode ser de um ou dividido.',
        Cena: CenaItens,
        corpo: (
          <>
            <p>A maioria dos apps divide o total da compra. O InstaPila vai até a linha da nota: cada produto pode ser seu, do outro ou dos dois.</p>
            <h3>O problema de dividir o total</h3>
            <p>Dividir o total ao meio só é justo quando todo mundo consome igual. Na prática, a ração é de um, o vinho é de outro e o arroz é dos dois. No total, esses itens se misturam, e quem consome menos acaba pagando pelo que não usou.</p>
            <h3>Como funciona na prática</h3>
            <p>Você fotografa a nota e o InstaPila lê os itens. Todo item nasce como seu, porque foi você que pagou. Você marca só o que é de outra pessoa ou dos dois, e o app calcula a parte de cada um na hora. Em uma compra de 30 itens, normalmente são poucas marcações.</p>
            <h3>Um item pode ser de várias pessoas</h3>
            <p>Um item pode ser de uma pessoa, de várias ou de todo o grupo, e cada uma tem a sua parte calculada. Quando a divisão não fecha no centavo, o que sobra fica com quem pagou.</p>
            <h3>Quando vale mais a pena</h3>
            <p>Item por item faz mais diferença em compras com produtos de uso pessoal, em repúblicas e em viagens, onde cada um consome de um jeito. Para compras que são de todos, é só deixar tudo dividido, sem marcar nada.</p>
            <Historia titulo="Exemplo: Marina e Paulo no mercado">
              <p>Marina e Paulo dividem apartamento. No mercado há o arroz de R$ 28,00 (dos dois), o iogurte de R$ 12,00 (só do Paulo) e a ração da gata de R$ 46,00 (só da Marina).</p>
              <p>Dividir os R$ 86,00 ao meio daria R$ 43,00 para cada um. Item por item, Marina fica com R$ 60,00 e Paulo com R$ 26,00, e cada um paga só pelo que é seu.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['Preciso marcar todos os itens da nota?', 'Não. Todo item nasce como seu, e você só marca o que é de outra pessoa ou dos dois. Numa compra de 30 itens, geralmente são poucos.'],
        ],
      },
      {
        slug: 'cortesia',
        titulo: 'Cortesia que aparece',
        h1: 'Cortesia que aparece: o que você deixou de cobrar fica registrado',
        apoio: 'Pagar mais do que a sua parte é comum: um presente, uma rodada, um favor. Quase sempre isso fica invisível, e quem pagou vira o único a saber. No InstaPila, se você decide cobrar só uma parte do que seria do outro, o restante vira cortesia. Ela não some: fica registrada, visível para as duas pessoas e nos relatórios do mês.',
        meta: ['Cortesia que aparece: o valor que você não cobrou fica registrado · InstaPila', 'Se você decide cobrar só uma parte do que seria do outro, o restante vira cortesia: visível para os dois e nos relatórios do mês.'],
        resumo: 'O que você deixou de cobrar fica registrado.',
        Cena: CenaCortesia,
        corpo: (
          <>
            <p>Pagar mais do que a sua parte é comum e quase sempre fica invisível. No InstaPila, se você decide cobrar só uma parte do que seria do outro, o restante vira cortesia: não some, fica registrado para os dois.</p>
            <h3>Os três valores de um item</h3>
            <p>Cada item tem o valor real (quanto custou), a parte do outro (quanto do consumo era dele) e o valor cobrado (quanto você decidiu cobrar). A diferença entre os dois últimos é a cortesia. Num item de R$ 100,00 que era todo do outro, cobrar R$ 20,00 significa uma cortesia de R$ 80,00.</p>
            <h3>Visível para os dois</h3>
            <p>A cortesia aparece no item, na tela de quem pagou e na de quem recebeu: “cobrado R$ 20,00 · cortesia R$ 80,00”. Quem recebeu sabe o que ganhou, e quem pagou não precisa lembrar nem avisar.</p>
            <h3>Nos relatórios do mês</h3>
            <p>No relatório, a cortesia entra como valor assumido por quem pagou: “você pagou R$ 4.200,00; R$ 1.350,00 eram do outro; cobrou R$ 600,00; assumiu R$ 750,00 em cortesias”. Assim o esforço de quem paga mais fica à vista, sem cobrança e sem cara feia.</p>
            <h3>Quando o saldo é perdoado</h3>
            <p>Quem tem a receber também pode perdoar parte da dívida no acerto. O valor perdoado vira cortesia do mesmo jeito: fica no histórico e nos relatórios.</p>
            <Historia titulo="Exemplo: o presente da sogra">
              <p>Ana pagou um presente de R$ 100,00 para a mãe do Bruno. A parte dele seria os R$ 100,00, mas ela decide cobrar só R$ 20,00 e assumir R$ 80,00.</p>
              <p>Bruno vê “cobrado R$ 20,00 · cortesia R$ 80,00”. No relatório do mês, Ana vê quanto assumiu, e o gesto não passa despercebido.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['A cortesia pode ser desfeita?', 'Sim. Quem pagou pode voltar a cobrar o valor, mas aumentar uma cobrança já confirmada exige que a outra pessoa concorde de novo.'],
        ],
      },
      {
        slug: 'nada-cobrado-no-escuro',
        titulo: 'Nada é cobrado no escuro',
        h1: 'Nada é cobrado no escuro: só entra no saldo o que a pessoa confirmou',
        apoio: 'Ninguém é surpreendido com uma cobrança. Quando alguém marca um item como seu, a outra pessoa recebe o aviso, vê a nota inteira com os itens dela em destaque e confirma ou contesta, item por item. Só o que ela concorda entra no saldo. O que está em disputa fica à parte, sem travar o resto, e o histórico de tudo fica guardado para os dois.',
        meta: ['Nada é cobrado no escuro: confirmação item por item · InstaPila', 'Um valor só entra no saldo depois que a pessoa vê e concorda. Ela confirma ou contesta item por item, e só o item contestado fica pendente.'],
        resumo: 'Só entra no saldo depois que a pessoa concorda.',
        Cena: CenaEscuro,
        corpo: (
          <>
            <p>Um valor só entra no saldo depois que a pessoa vê e concorda. Ela recebe a nota inteira, com os itens dela em destaque, e confirma ou contesta item por item.</p>
            <h3>Confirmar ou contestar</h3>
            <p>A pessoa pode confirmar tudo de uma vez ou contestar só o que não concorda, com um comentário. Os itens confirmados entram no saldo na hora. Só o item contestado fica pendente, e o resto da nota segue normalmente.</p>
            <h3>Quando há discordância</h3>
            <p>Quem pagou ajusta o valor e reenvia. Depois de duas rodadas sem acordo, abre-se uma conversa ligada ao item, com mensagens livres e uma proposta de valor de cada lado, sempre visíveis. Quando as duas propostas ficam iguais, os dois confirmam e o item fecha. Tudo o que foi dito e proposto fica guardado, sem poder ser apagado.</p>
            <h3>Reduzir nunca precisa de acordo</h3>
            <p>Se quem pagou quer cobrar menos, vale na hora, porque ninguém precisa concordar em pagar menos. Já aumentar uma cobrança que já foi confirmada exige uma nova confirmação.</p>
            <h3>O que fica pendente não trava o uso</h3>
            <p>Um item em disputa não impede ninguém de lançar, fotografar ou consultar. Os relatórios do dia a dia aparecem marcados como provisórios, com os valores em disputa à parte, e o fechamento do mês só acontece quando não há mais pendências.</p>
            <Historia titulo="Exemplo: o jantar">
              <p>Paulo recebe a conta do jantar com a parte dele, R$ 74,00. Concorda com tudo, mas contesta a sobremesa que não pediu. Só a sobremesa fica em disputa; o resto já está confirmado e entra no saldo.</p>
              <p>Reduzir uma cobrança nunca precisa de acordo: Marina pode baixar o valor na hora, e o item é confirmado.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['E se a outra pessoa nunca responder?', 'O valor continua pendente e não entra no saldo. Nada é cobrado sem a confirmação.'],
        ],
      },
      {
        slug: 'sem-internet',
        titulo: 'Sem internet?',
        h1: 'Sem internet? Envie a imagem da nota mesmo assim',
        apoio: 'Mercado grande, estacionamento, restaurante no interior: nem sempre tem sinal. No InstaPila, fotografar a nota e lançar um gasto à mão funcionam sem internet. A foto fica guardada no próprio celular e é sincronizada sozinha quando a conexão voltar, sem você precisar lembrar. O que depende da outra pessoa, como confirmar e acertar, espera a internet.',
        meta: ['Sem internet? Envie a imagem da nota mesmo assim · InstaPila', 'Fotografe a nota ou lance um gasto sem conexão. Tudo fica guardado no celular e é sincronizado quando a internet voltar.'],
        resumo: 'Envie a imagem da nota mesmo sem internet.',
        Cena: CenaOffline,
        corpo: (
          <>
            <p>Mercado grande, estacionamento, restaurante no interior: nem sempre tem sinal. Algumas funções do InstaPila continuam funcionando sem internet, e o que você registra não se perde.</p>
            <h3>Como o app guarda a nota</h3>
            <p>Sem conexão, a foto da nota ou o gasto lançado à mão é guardado no próprio celular, numa fila de envio. A tela mostra “nota salva, será enviada quando houver conexão” e quantas notas estão aguardando. A foto só sai do aparelho depois que o servidor confirma o recebimento.</p>
            <h3>Quando a internet volta</h3>
            <p>Quando a internet voltar ao normal, o InstaPila sincroniza os dados e envia tudo para o grupo, na ordem em que foram criados. Repetir o envio não duplica a nota. Em alguns aparelhos, como o iPhone, o envio acontece quando você abre o app de novo.</p>
            <h3>O que muda no lançamento atrasado</h3>
            <p>O gasto vale pela data da compra, não pela data do envio. Se o mês já tiver sido fechado enquanto a nota esperava, ela entra como lançamento atrasado, que a outra pessoa precisa aprovar. Se algo mudou nesse meio-tempo, como um cartão desativado, o lançamento fica em “precisa da sua atenção” para você corrigir e reenviar.</p>
            <h3>O que funciona e o que não funciona</h3>
            <ul>
              <li><strong>Funciona sem internet:</strong> fotografar a nota, lançar um gasto à mão e consultar o que já foi sincronizado</li>
              <li><strong>Precisa de internet:</strong> confirmar, contestar, negociar, acertar e fechar o mês, porque dependem da outra pessoa</li>
            </ul>
            <Historia titulo="Exemplo: no fundo do mercado">
              <p>Paulo fotografa a nota no caixa, sem sinal. A tela mostra “nota salva, será enviada quando houver conexão”. No estacionamento o celular pega sinal e a nota é enviada para o grupo.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['Preciso instalar o app para usar sem internet?', 'No iPhone, o InstaPila precisa estar instalado na tela inicial para guardar as notas com segurança. Ele abre no navegador e a instalação leva poucos toques.'],
        ],
      },
    ],
  },

  /* ───────────── Para quem é ───────────── */
  {
    slug: 'para-quem-e',
    layout: 'seis',
    nome: 'Para quem é',
    h1: 'Para quem é o InstaPila',
    apoio: 'O InstaPila é para qualquer pessoa que divide despesas com alguém, more junto ou não. Casais, moradores de república, famílias, pais separados e amigos em viagem têm em comum o mesmo problema: um paga, o outro consome, e ninguém lembra de tudo no fim do mês. Veja como o InstaPila ajuda em cinco situações comuns, cada uma com um exemplo do dia a dia.',
    meta: ['Para quem é o InstaPila: casais, repúblicas, famílias e viagens', 'O InstaPila serve a qualquer grupo que divide despesas: casais, repúblicas, famílias, pais separados e amigos em viagem. Veja como funciona em cada caso.'],
    perguntas: [
      ['Precisa ser casal?', 'Não. Serve para qualquer grupo que divide despesas: casais, repúblicas, famílias, pais separados e amigos em viagem.'],
      ['Posso participar de mais de um grupo?', 'Sim. Você pode ter um grupo com seu par, outro com a república e outro para uma viagem. Cada grupo tem o próprio saldo, e os saldos de grupos diferentes não se misturam.'],
      ['Todos do grupo precisam usar o InstaPila?', 'Para confirmar ou contestar o que é atribuído a si, sim, com a própria conta. Quem lança convida as outras pessoas por um link.'],
      ['Os outros veem minha renda ou meus cartões?', 'Não. Cartões e outras fontes de pagamento são de cada pessoa, e o detalhe da renda é privado. O grupo vê só o nome da fonte usada em cada despesa e, na divisão proporcional à renda, o percentual de cada um.'],
    ],
    itens: [
      {
        slug: 'casais',
        titulo: 'Casais',
        h1: 'InstaPila para casais: cada um vê o que é de quem',
        apoio: 'Em casal, quase sempre um passa mais o cartão enquanto o outro cuida de outras contas, e no fim do mês cada um acha que carregou mais peso. Com o InstaPila, os dois veem o que cada um pagou e de quem era cada gasto, inclusive o que foi assumido como cortesia. O acerto vira um número só, que os dois conferiram, sem briga e sem planilha.',
        meta: ['Dividir despesas em casal: quem pagou e de quem era · InstaPila', 'Como casais dividem despesas sem briga: contas fixas, mercado item por item, jantar sem nota e cortesia registrada. Entre na lista de espera.'],
        resumo: 'Cada um vê o que é de quem, mesmo quando só um passa o cartão.',
        Cena: CenaCasais,
        corpo: (
          <>
            <p>Em casal, quase sempre um paga mais coisas no cartão enquanto o outro cuida de outras contas. No fim do mês, cada um acha que carregou mais peso.</p>
            <h3>O que muda no dia a dia</h3>
            <p>Cada compra fica registrada com quem pagou e de quem era. Quem passa o cartão deixa de “sumir” na conta, e quem paga o aluguel também aparece. Ninguém precisa lembrar de nada: o saldo mostra, a qualquer momento, quem deve a quem.</p>
            <h3>Contas fixas, mercado e jantares</h3>
            <ul>
              <li>Aluguel e contas fixas entram todo mês, já divididas do jeito combinado</li>
              <li>Mercado por item, fotografando o cupom</li>
              <li>Jantar sem nota fiscal, com o serviço dividido pelo consumo</li>
              <li>Presente que você não quer cobrar fica registrado como cortesia</li>
            </ul>
            <h3>Quando um ganha mais que o outro</h3>
            <p>Vocês podem dividir tudo meio a meio, dividir proporcionalmente à renda ou usar um percentual fixo, e ajustar qualquer item caso a caso. O detalhe da renda de cada um continua privado: o casal vê só o percentual usado.</p>
            <h3>Nada é cobrado no escuro</h3>
            <p>O que for atribuído ao outro só entra no saldo depois que ele vê e concorda. Se discordar de um item, só aquele item fica pendente, e a conversa é por ali, com números na mesa.</p>
            <Historia titulo="Exemplo: Lia e Davi">
              <p>Lia paga o mercado e a farmácia no cartão. Davi paga o aluguel e o condomínio por Pix. Com o InstaPila, os dois veem o que cada um pagou e o que era de quem, inclusive as cortesias, e o acerto vira um número só.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['Como dividir despesas em casal quando um ganha mais?', 'Dá para usar a divisão proporcional à renda: cada um paga um percentual conforme o que ganha. O detalhe da renda de cada um continua privado; o casal vê só o percentual usado.'],
          ['Casal que mora junto e casal que não mora usam do mesmo jeito?', 'Sim. O grupo é de quem divide despesas, more junto ou não.'],
        ],
      },
      {
        slug: 'republicas',
        titulo: 'Repúblicas',
        h1: 'InstaPila para repúblicas: o mercado é de todos, o iogurte não',
        apoio: 'Em república, o mercado é de todos, mas o iogurte de um morador não é do outro. Dividir tudo igual deixa quem consome menos pagando pelo que não usou, e cobrar item por item no grupo do WhatsApp cansa todo mundo. No InstaPila, cada morador marca na foto do cupom o que é só seu, o resto é dividido entre todos, e cada um vê o próprio saldo.',
        meta: ['Dividir as contas da república sem confusão · InstaPila', 'Na república, o mercado é de todos e o iogurte não. Veja como cada morador marca o que é seu e como luz, água e internet entram todo mês.'],
        resumo: 'O mercado é de todos, o iogurte não.',
        Cena: CenaRepublica,
        corpo: (
          <>
            <p>Em uma república, o mercado é de todos, mas o iogurte da Bia não. Na foto do cupom, cada um marca o que é seu, e o resto é dividido entre todos.</p>
            <h3>O problema do “racha tudo”</h3>
            <p>Dividir tudo igualmente é o jeito mais simples, e também o que mais gera ressentimento. Quem não bebe paga pela cerveja, quem come fora paga pela comida de casa. O InstaPila deixa a exceção ser registrada na hora, sem virar cobrança.</p>
            <h3>Como a compra coletiva funciona</h3>
            <p>Quem fez a compra fotografa o cupom. Os itens de todos são divididos igualmente entre os moradores, e os itens pessoais são marcados para quem consome. Cada morador recebe o aviso, vê a parte dele e confirma ou contesta.</p>
            <ul>
              <li>Cada morador vê o próprio saldo</li>
              <li>Luz, água e internet entram todo mês como contas fixas</li>
              <li>Itens individuais dentro da compra coletiva, sem confusão</li>
            </ul>
            <h3>Quando alguém entra ou sai</h3>
            <p>Cada pessoa participa do grupo com a própria conta. Quem sai do grupo mantém o histórico das despesas que dividiu com os outros, que continua valendo para quem ficou, e o saldo registrado até ali não se perde.</p>
            <Historia titulo="Exemplo: quatro moradores">
              <p>Num mercado de R$ 400,00, R$ 60,00 são itens pessoais da Bia e R$ 40,00 do Caio. Os outros R$ 300,00 são dos quatro, R$ 75,00 para cada um. Ninguém precisa cobrar ninguém no grupo do WhatsApp.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['Cada morador precisa ter conta?', 'Para confirmar ou contestar o que é atribuído a si, sim, com a própria conta. Quem lança convida os outros moradores por um link.'],
        ],
      },
      {
        slug: 'familias',
        titulo: 'Famílias',
        h1: 'InstaPila para famílias: as contas da casa divididas',
        apoio: 'Em casas com pais e filhos adultos, quem ajuda a pagar as contas costuma contribuir em proporções diferentes, e o combinado quase sempre fica só na palavra. No InstaPila, a família registra a divisão de cada conta do jeito que combinou, e ela volta pronta todo mês. Cada um confirma a própria parte, e o que cada um colocou na casa fica visível, sem constrangimento.',
        meta: ['Dividir as contas da casa entre a família · InstaPila', 'Quando pais e filhos adultos contribuem em proporções diferentes, dá para dividir cada conta do jeito que a família combinou, todo mês.'],
        resumo: 'As contas da casa divididas entre quem ajuda a pagar.',
        Cena: CenaFamilia,
        corpo: (
          <>
            <p>Em casa com pais e filhos adultos, quem ajuda a pagar as contas costuma contribuir em proporções diferentes. Dá para dividir cada conta do jeito que a família combinou.</p>
            <h3>O combinado vira a regra da conta</h3>
            <p>Luz, água, internet, gás e condomínio são contas que se repetem todo mês. A família define uma vez quanto cada um paga de cada conta, e o InstaPila gera a conta do mês já dividida. Quando o valor varia, como na conta de luz, só falta informar o valor do mês.</p>
            <h3>Proporcional à renda, se vocês preferirem</h3>
            <p>Quando a divisão é proporcional à renda, o detalhe da renda de cada um fica privado: os outros veem só o percentual usado na divisão. Dá para ajustar uma conta específica sem mudar as demais.</p>
            <h3>Cada um confirma a sua parte</h3>
            <p>Cada pessoa vê o que foi atribuído a ela e confirma ou contesta. O que não for confirmado não entra no saldo, o que dá a cada um voz sobre o que paga.</p>
            <h3>O que fica visível</h3>
            <p>No fim do mês, a família vê quanto cada um pagou e quanto era de cada um, inclusive o que foi assumido por generosidade, como cortesia. Quem ajuda mais não precisa pedir reconhecimento: o registro mostra.</p>
            <Historia titulo="Exemplo: a conta de luz">
              <p>A conta de luz veio R$ 210,00. A família combinou que a mãe cobre metade, R$ 105,00, e os dois filhos ficam com R$ 63,00 e R$ 42,00. O combinado fica registrado, e todo mês a conta aparece já dividida.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['Os filhos precisam concordar com a divisão?', 'Cada um confirma a própria parte, como em qualquer grupo. O combinado da família vira a divisão padrão da conta, e cada mês ela já aparece pronta.'],
        ],
      },
      {
        slug: 'pais-separados',
        titulo: 'Pais separados',
        h1: 'InstaPila para pais separados: os gastos dos filhos registrados para os dois',
        apoio: 'Depois da separação, os gastos com os filhos continuam, e é comum um pagar e o outro duvidar do valor ou da parte que lhe cabe. O InstaPila deixa cada gasto registrado para os dois, com valor, data e a parte de cada um, sem depender de memória nem de mensagem antiga. O InstaPila só organiza o registro: não substitui acordo entre os pais nem decisão judicial.',
        meta: ['Dividir as despesas dos filhos entre pais separados · InstaPila', 'Pais separados podem registrar cada gasto com os filhos, com valor, data e a parte de cada um, e confirmar ou contestar no app. Não substitui acordo nem decisão judicial.'],
        resumo: 'Cada gasto com os filhos registrado para os dois.',
        Cena: CenaPais,
        corpo: (
          <>
            <p>Depois da separação, os gastos com os filhos continuam. O InstaPila deixa cada gasto registrado para os dois, com o valor, a data e a parte de cada um, sem depender de memória nem de mensagem antiga.</p>
            <h3>Cada gasto à vista dos dois</h3>
            <p>Escola, saúde, uniforme, atividades, roupas. Quem paga lança o gasto, fotografando a nota ou à mão, e marca a parte do outro. O outro recebe o aviso, vê os itens e confirma ou contesta, e só o que ele confirma entra no saldo.</p>
            <h3>Discordar sem brigar</h3>
            <p>Se um item gera dúvida, só aquele item fica pendente, e a conversa fica ali, por escrito, com proposta de valor de cada lado. Nada de discutir tudo de novo: o que já foi confirmado segue valendo.</p>
            <h3>Histórico que não se perde</h3>
            <p>Cada alteração fica registrada, com quem mudou o quê e quando, e não pode ser apagada. Ninguém precisa se lembrar de uma mensagem antiga para saber o que ficou combinado.</p>
            <h3>Um grupo só para os filhos</h3>
            <p>Os gastos dos filhos ficam em um grupo próprio, separado de qualquer outro. Cada um tem o próprio saldo no grupo, e os saldos de grupos diferentes não se misturam.</p>
            <Historia titulo="Exemplo: o material escolar">
              <p>Um dos pais paga R$ 186,00 de material escolar. O outro recebe o aviso, vê os itens e a parte dele, e confirma ou contesta no próprio app. Cada alteração fica no histórico, com quem mudou o quê e quando.</p>
            </Historia>
            <p>O InstaPila só organiza o registro dos gastos. Ele não substitui um acordo entre os pais nem uma decisão judicial.</p>
          </>
        ),
        perguntas: [
          ['O registro do InstaPila vale como prova na Justiça?', 'O InstaPila não oferece valor jurídico. Ele organiza o registro dos gastos, com histórico de quem alterou o quê e quando, mas o que vale entre os pais é o acordo ou a decisão judicial.'],
        ],
      },
      {
        slug: 'viagens',
        titulo: 'Viagens',
        h1: 'InstaPila para viagens: um grupo só para a viagem',
        apoio: 'Em viagem com amigos, todo mundo paga alguma coisa: a casa, o mercado, o combustível, o jantar. No fim, ninguém sabe quanto gastou nem quanto deve. No InstaPila, a viagem ganha um grupo só dela, com saldo próprio e separado do resto da sua vida financeira. Cada um fotografa o que paga, e o saldo mostra quanto cada um deve ou tem a receber.',
        meta: ['Dividir os gastos da viagem entre amigos · InstaPila', 'Um grupo só para a viagem mantém o aluguel da casa, o mercado e o combustível separados do resto. Cada um vê quanto deve ou tem a receber.'],
        resumo: 'Um grupo só para a viagem, separado do resto.',
        Cena: CenaViagem,
        corpo: (
          <>
            <p>Em viagem com amigos, todo mundo paga alguma coisa: o aluguel da casa, o mercado, o combustível, o jantar. Um grupo só para a viagem mantém tudo separado do resto.</p>
            <h3>Um grupo para cada viagem</h3>
            <p>Você cria um grupo para a viagem e convida os amigos por um link. Cada grupo tem o próprio saldo e o próprio fechamento, então os gastos da viagem não se misturam com os do seu casal ou da sua república.</p>
            <h3>Cada um registra o que paga</h3>
            <p>Quem paga fotografa a nota ou lança à mão e marca de quem é. Nem todo mundo participa de tudo: o passeio que só três fizeram fica só com os três, e o resto é dividido entre todos. Sem sinal na estrada, a nota fica guardada no celular e é enviada quando a conexão voltar.</p>
            <h3>No fim, um acerto só</h3>
            <p>O saldo do grupo mostra quanto cada um deve ou tem a receber. Quem deve registra o pagamento, quem recebe confirma, e o acerto pode ser feito em partes.</p>
            <h3>Os centavos e a generosidade</h3>
            <p>Quando a divisão não é exata, o centavo que sobra fica com quem pagou. E quem pagou algo de presente para o grupo pode registrar como cortesia, sem cobrar.</p>
            <Historia titulo="Exemplo: praia em janeiro">
              <p>Seis amigos alugam uma casa. Cada um fotografa as notas que paga, e o saldo do grupo “Praia em janeiro” mostra quanto cada um deve ou tem a receber. Ele não se mistura com o saldo do seu grupo de casal.</p>
            </Historia>
            <p>Você pode participar de quantos grupos quiser, e cada grupo tem o próprio saldo e o próprio fechamento.</p>
          </>
        ),
        perguntas: [
          ['E quando a viagem acaba?', 'O grupo continua guardado com o histórico. Vocês acertam o saldo e, se quiserem, fecham o mês; depois não precisa mais abrir o grupo.'],
        ],
      },
    ],
  },

  /* ───────────── Seus dados ───────────── */
  {
    slug: 'seus-dados',
    layout: 'quatro',
    nome: 'Seus dados são seus',
    depois: (fundo) => (
      <section className={fundo ? 'faixa branca' : 'faixa'}>
        <div className="largura estreita">
          <Historia titulo="Direitos e deveres">
            <p>Quer ver, em um só lugar, o que o InstaPila se compromete a fazer, o que você pode exigir e o que vale entre as pessoas de um grupo? Leia <a href="/seus-dados/direitos-e-deveres">direitos e deveres</a>.</p>
          </Historia>
        </div>
      </section>
    ),
    h1: 'Seus dados são seus',
    apoio: 'Despesas, notas fiscais e renda são informações sensíveis, e tratamos como tal. O InstaPila não vende seus dados, apaga as fotos das notas em 90 dias, não extrai nem salva o CPF do cupom e deixa você levar ou apagar o que registrou. Veja, em quatro pontos, o que o InstaPila faz e o que não faz com os seus dados.',
    meta: ['Seus dados são seus: privacidade e LGPD no InstaPila', 'Não vendemos dados, as fotos das notas são apagadas em 90 dias, o CPF do cupom não é salvo e você leva ou apaga seus dados quando quiser.'],
    perguntas: [
      ['O InstaPila vende meus dados?', 'Não. Não vendemos nem repassamos dados a anunciantes, e o site não usa cookies de publicidade nem de rastreamento.'],
      ['Quem vê as minhas despesas?', 'Só as pessoas do grupo em que a despesa foi lançada. Despesas de um grupo não aparecem em outro, e cada pessoa tem também um espaço pessoal só dela.'],
      ['O que acontece com meus dados se eu sair?', 'Seu nome, e-mail e foto são anonimizados e a sua renda é apagada. O histórico das despesas que você dividiu continua para as outras pessoas do grupo, porque também é dado delas, mas sem identificar você.'],
      ['Onde meus dados ficam guardados?', 'O site e a lista de espera ficam na Cloudflare, que pode tratar dados fora do Brasil, como informa a política de privacidade. Os detalhes do app serão acrescentados à política antes de ele abrir.'],
      ['Como peço a cópia ou a exclusão dos meus dados?', 'Escreva para o e-mail de contato que aparece no rodapé. Hoje, o único dado do site é o e-mail da lista de espera, e você pode sair dela quando quiser.'],
    ],
    itens: [
      {
        slug: 'nao-vendemos-dados',
        titulo: 'Não vendemos dados',
        h1: 'Não vendemos dados',
        apoio: 'O InstaPila não vende seus dados nem os repassa a anunciantes. O que você registra serve para uma coisa só: dividir as despesas do seu grupo. Dentro do grupo, cada pessoa vê apenas o que precisa para dividir as contas. Cartões e outras fontes de pagamento são de cada pessoa, e o detalhe da renda é privado, mesmo para quem divide despesas com você.',
        meta: ['Não vendemos dados: o que o grupo vê e o que é privado · InstaPila', 'O InstaPila não vende nem repassa dados a anunciantes. Cartões e renda são de cada pessoa; o grupo vê só o que precisa para dividir as despesas.'],
        resumo: 'Nem para anunciantes.',
        Cena: CenaVenda,
        corpo: (
          <>
            <p>O InstaPila não vende seus dados nem os repassa a anunciantes. O que você registra serve para uma coisa só: dividir as despesas do seu grupo.</p>
            <h3>O que o grupo vê</h3>
            <p>Dentro do grupo, cada pessoa vê o que precisa: os itens e os valores das despesas compartilhadas, e quem pagou. Despesas de um grupo não aparecem em outro, e cada pessoa tem também um espaço pessoal só dela.</p>
            <h3>O que é só seu</h3>
            <p>Cartões e outras fontes de pagamento são de cada pessoa. O grupo vê só o nome e o tipo da fonte usada em cada despesa, nunca o final do cartão nem as outras fontes. O detalhe da renda também é privado: na divisão proporcional, o grupo vê só o percentual de cada um.</p>
            <h3>Sem rastreamento de publicidade</h3>
            <p>O site não usa cookies de publicidade nem de rastreamento. A medição de visitas é feita por uma ferramenta que não usa cookies. E os registros técnicos do sistema, como os de erro, não guardam valores, descrições de itens nem e-mails.</p>
            <Historia titulo="Exemplo: o cartão da Lia">
              <p>Davi vê que a compra da Lia foi paga no “cartão Caixa”. Ele não vê o final do cartão, nem as outras fontes de pagamento dela, nem quanto ela ganha.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['E o e-mail da lista de espera, para que serve?', 'Só para avisar sobre o InstaPila, como a abertura do app e as novidades do caminho. Entrar na lista é gratuito, e você pode sair quando quiser.'],
        ],
      },
      {
        slug: 'fotos-apagadas-em-90-dias',
        titulo: 'Fotos apagadas em 90 dias',
        h1: 'Fotos das notas apagadas em 90 dias',
        apoio: 'A foto da nota é o dado mais sensível que o InstaPila recebe, porque o cupom pode mostrar o seu CPF. Por isso ela fica guardada por no máximo 90 dias e depois é apagada automaticamente. Os itens e os valores que você revisou continuam no seu histórico, porque são eles que sustentam o saldo e os relatórios. Só a foto vai embora.',
        meta: ['Fotos das notas apagadas em 90 dias · InstaPila', 'A foto da nota fica guardada por até 90 dias e depois é apagada automaticamente. Os itens e os valores que você revisou continuam no seu histórico.'],
        resumo: 'Os itens e valores continuam com você.',
        Cena: CenaPrazo,
        corpo: (
          <>
            <p>A foto da nota fica guardada por até 90 dias, para o caso de precisarmos ler a nota de novo quando o leitor melhorar. Depois disso, é apagada automaticamente. As fotos também não entram nas cópias de segurança.</p>
            <h3>Por que guardar a foto por um tempo</h3>
            <p>A leitura da nota melhora com o tempo. Guardar a foto por 90 dias permite ler de novo uma nota que saiu com erro, e mostrar a foto original na revisão, sem pedir que você fotografe outra vez. Passado o prazo, a foto não é mais necessária.</p>
            <h3>O que continua com você</h3>
            <p>Os itens, os valores e a divisão que você revisou continuam no seu histórico, porque são eles que sustentam o saldo e os relatórios. A foto é só o ponto de partida.</p>
            <h3>No celular, também sai</h3>
            <p>Se estiver sem internet, a foto fica guardada no seu celular até ser enviada. Assim que o servidor confirma o recebimento, ela é apagada do aparelho. Se você sair da conta, a fila de envio é apagada também, e o app avisa antes.</p>
            <Historia titulo="Exemplo: uma nota de março">
              <p>Você fotografa a nota no dia 3 de março. Em 1º de junho, 90 dias depois, a foto é apagada. A lista de itens, os valores e a divisão entre vocês continuam lá.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['As fotos entram nas cópias de segurança?', 'Não. As fotos ficam fora das cópias de segurança de propósito, porque podem mostrar dados pessoais, como o CPF impresso no cupom.'],
        ],
      },
      {
        slug: 'cpf',
        titulo: 'CPF não vira registro',
        h1: 'O CPF do cupom não vira registro',
        apoio: 'O cupom fiscal costuma trazer o CPF de quem comprou e parte do número do cartão. O InstaPila lê os itens, os valores, a loja e a forma de pagamento, e descarta o resto: o CPF não é extraído nem salvo, e do cartão guardamos só os quatro últimos dígitos. O texto bruto da leitura também não é guardado, e a foto, que pode mostrar o CPF, é apagada em até 90 dias.',
        meta: ['O CPF do cupom fiscal não vira registro · InstaPila', 'O cupom traz o CPF de quem comprou e parte do número do cartão. O InstaPila não extrai nem salva o CPF e guarda só os quatro últimos dígitos do cartão.'],
        resumo: 'Não extraímos nem salvamos.',
        Cena: CenaCpf,
        corpo: (
          <>
            <p>O cupom fiscal costuma trazer o CPF de quem comprou e parte do número do cartão. O InstaPila lê os itens, os valores, a loja e a forma de pagamento, e descarta o resto.</p>
            <h3>O que fica e o que não fica</h3>
            <ul>
              <li>O CPF não é extraído nem salvo</li>
              <li>Do cartão, guardamos só os quatro últimos dígitos</li>
              <li>O texto bruto da leitura também não é guardado</li>
            </ul>
            <h3>Como a leitura trata o que está impresso</h3>
            <p>Depois de ler a foto, o InstaPila guarda apenas os campos de que precisa: itens, quantidades, valores, descontos, nome e cidade da loja e a forma de pagamento. O restante do texto lido é descartado na hora, sem passar para o seu histórico.</p>
            <h3>E a foto?</h3>
            <p>Como a foto pode mostrar o CPF, ela é apagada em até 90 dias, como explicado em <a href="/seus-dados/fotos-apagadas-em-90-dias">fotos apagadas em 90 dias</a>, e não entra nas cópias de segurança.</p>
            <h3>Nos registros técnicos</h3>
            <p>Os registros técnicos do sistema, usados para achar erros, não guardam CPF, valores, descrições de itens nem e-mails. Só números e identificadores internos.</p>
          </>
        ),
        perguntas: [
          ['Por que guardar os quatro últimos dígitos do cartão?', 'Para sugerir a fonte de pagamento certa e calcular em que mês a compra cai na fatura. Os quatro dígitos sozinhos não permitem usar o cartão.'],
        ],
      },
      {
        slug: 'lgpd',
        titulo: 'Feito conforme a LGPD',
        h1: 'Feito conforme a LGPD',
        apoio: 'A Lei Geral de Proteção de Dados dá a você controle sobre o que registra. No InstaPila, você pode pedir uma cópia de tudo em que aparece, em todos os grupos de que participou, e apagar sua conta quando quiser. Ao sair, seu nome, e-mail e foto são anonimizados e a sua renda é apagada. O histórico das despesas que você dividiu continua para as outras pessoas, porque também é dado delas.',
        meta: ['Feito conforme a LGPD: leve ou apague seus dados · InstaPila', 'Você pode pedir uma cópia dos seus dados e apagar a conta quando quiser. Ao sair, seu nome, e-mail e foto são anonimizados e a renda é apagada.'],
        resumo: 'Você leva ou apaga quando quiser.',
        Cena: CenaLgpd,
        corpo: (
          <>
            <p>Você pode pedir uma cópia de tudo em que aparece (despesas, partes, acertos e fontes de pagamento), em todos os grupos de que participou, e pode apagar sua conta quando quiser.</p>
            <h3>Levar seus dados</h3>
            <p>A cópia traz tudo em que você aparece: despesas, partes de cada item, acertos, fontes de pagamento e renda, de todos os grupos de que participou. É o jeito de levar o seu histórico para onde quiser.</p>
            <h3>O que acontece ao sair</h3>
            <p>Ao sair, seu nome, e-mail e foto são anonimizados e a sua renda é apagada. O histórico das despesas que você dividiu continua para as outras pessoas, porque também é dado delas, mas sem identificar você.</p>
            <h3>Excluir um grupo</h3>
            <p>Para apagar um grupo inteiro, todos os membros ativos precisam confirmar, e há um período de espera antes da exclusão definitiva, para evitar arrependimentos.</p>
            <h3>Cópias de segurança</h3>
            <p>As cópias de segurança dos dados são guardadas fora do servidor, de forma criptografada, e não incluem as fotos das notas.</p>
            <Historia titulo="O que o site já faz hoje">
              <p>Hoje o site guarda só o e-mail da lista de espera, na Cloudflare, até você sair da lista. Leia a <a href="/privacidade">política de privacidade</a> e os <a href="/termos">termos de uso</a>, ou escreva para o contato no rodapé.</p>
            </Historia>
          </>
        ),
        perguntas: [
          ['Quais são os meus direitos pela LGPD?', 'Entre outros, saber que dados tratamos, pedir uma cópia, corrigir, pedir a exclusão e retirar o consentimento. A política de privacidade explica cada um e como exercê-los.'],
        ],
      },
      {
        slug: 'direitos-e-deveres',
        semCartao: true,
        titulo: 'Direitos e deveres',
        h1: 'Direitos e deveres: o que cada lado se compromete a fazer',
        apoio: 'Dividir despesas com alguém envolve confiança, e confiança funciona melhor com regras claras. Esta página reúne, em linguagem simples, o que o InstaPila se compromete a fazer com os seus dados, o que você pode exigir dele, o que esperamos de você e o que vale entre as pessoas de um mesmo grupo. É um resumo do que está previsto: os termos de uso e a política de privacidade do app, quando ele abrir, serão o texto completo.',
        meta: ['Direitos e deveres: o que o InstaPila e você se comprometem a fazer · InstaPila', 'O que o InstaPila se compromete a fazer com os seus dados, quais são os seus direitos e deveres e como as pessoas de um mesmo grupo devem se tratar ao dividir despesas.'],
        resumo: 'O que o InstaPila, você e o seu grupo se comprometem a fazer.',
        Cena: CenaLgpd,
        corpo: (
          <>
            <p>Tudo o que está aqui descreve como o InstaPila foi pensado. Ele ainda está em construção, e o texto definitivo estará nos termos de uso e na política de privacidade do app, que serão publicados antes de ele abrir.</p>
            <h3>O que o InstaPila se compromete a fazer</h3>
            <ul>
              <li>Não vender nem repassar seus dados a anunciantes, e não usar cookies de publicidade nem de rastreamento</li>
              <li>Usar o que você registra só para dividir as despesas do seu grupo</li>
              <li>Pedir a confirmação da outra pessoa antes de cobrar qualquer valor: nada entra no saldo no escuro</li>
              <li>Apagar a foto da nota em até 90 dias e não incluí-la nas cópias de segurança</li>
              <li>Não extrair nem salvar o CPF do cupom, guardar só os quatro últimos dígitos do cartão e descartar o texto bruto da leitura</li>
              <li>Manter as despesas de um grupo invisíveis para os outros grupos e para quem não faz parte deles</li>
              <li>Manter cartões e renda privados: o grupo vê só o nome da fonte de pagamento e o percentual usado na divisão</li>
              <li>Guardar as cópias de segurança de forma criptografada e não colocar dados pessoais nos registros técnicos do sistema</li>
              <li>Avisar por e-mail quando as regras de privacidade mudarem de forma relevante</li>
            </ul>
            <h3>O que você pode exigir</h3>
            <ul>
              <li>Saber quais dados tratamos e receber uma cópia deles</li>
              <li>Corrigir dados incorretos</li>
              <li>Apagar sua conta e seus dados, respeitando o histórico que também é das outras pessoas do grupo</li>
              <li>Retirar um consentimento que tenha dado</li>
              <li>Saber com quem seus dados são compartilhados</li>
              <li>Reclamar à Autoridade Nacional de Proteção de Dados (ANPD), se achar que seus direitos não foram respeitados</li>
            </ul>
            <h3>O que esperamos de você</h3>
            <ul>
              <li>Informar um e-mail e uma conta que sejam seus, e cuidar do acesso a ela</li>
              <li>Lançar apenas despesas que você pagou: quem lança é quem pagou</li>
              <li>Registrar valores e itens com boa-fé, sem inventar gastos nem esconder cortesias</li>
              <li>Convidar para o grupo só quem concorda em participar</li>
              <li>Não usar o InstaPila para atacar, sobrecarregar ou tentar acessar dados de outros grupos</li>
              <li>Não enviar fotos que não sejam de notas, contas e comprovantes de compra</li>
            </ul>
            <h3>Entre as pessoas de um grupo</h3>
            <ul>
              <li><strong>Todos têm os mesmos poderes:</strong> qualquer um lança, atribui, confirma e contesta</li>
              <li><strong>Confirmar ou contestar de boa-fé:</strong> contestar é um direito, e quem contesta explica o motivo, para a conversa ser sobre números</li>
              <li><strong>Reduzir a cobrança é sempre livre;</strong> aumentar uma cobrança já confirmada exige que a outra pessoa concorde de novo</li>
              <li><strong>O histórico é de todos:</strong> cada alteração fica registrada, com quem mudou o quê e quando, e ninguém pode apagá-la</li>
              <li><strong>Cada um acerta o que deve:</strong> quem deve registra o pagamento e quem recebe confirma</li>
              <li><strong>O que o grupo registra fica entre o grupo:</strong> não compartilhe fora dele o que outra pessoa lançou ou pagou</li>
            </ul>
            <h3>O que o InstaPila não é</h3>
            <p>O InstaPila organiza o registro das despesas. Ele não é orientação financeira nem jurídica, não substitui acordo entre as pessoas nem decisão judicial, e não movimenta dinheiro: o pagamento acontece por fora, pelo meio que vocês preferirem.</p>
            <Historia titulo="Em uma frase">
              <p>O InstaPila cuida do registro e da privacidade; você cuida de lançar o que é verdade; e o grupo cuida de conversar com números na mesa.</p>
            </Historia>
            <p>Para saber como os dados do site são tratados hoje, leia a <a href="/privacidade">política de privacidade</a> e os <a href="/termos">termos de uso</a>.</p>
          </>
        ),
        perguntas: [
          ['Esta página vale como contrato?', 'Não. Ela resume, em linguagem simples, o que está previsto. O que vale são os termos de uso e a política de privacidade, que cobrem hoje só o site e a lista de espera e serão ampliados antes de o app abrir.'],
          ['Posso sair de um grupo?', 'Cada pessoa pode sair do grupo quando quiser. Ao sair, o nome, o e-mail e a foto são anonimizados e a renda é apagada, e o histórico das despesas continua para quem ficou.'],
          ['E se alguém do grupo lançar uma despesa errada ou falsa?', 'Ninguém é cobrado sem confirmar. A pessoa pode contestar o item, e só o item contestado fica pendente. Se não houver acordo, a conversa e as propostas de cada um ficam registradas.'],
        ],
      },
    ],
  },
];

export const grupoPorSlug = (slug: string) => GRUPOS.find((g) => g.slug === slug);
