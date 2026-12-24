import { Fragment } from 'react';
import {
  CenaAcerto, CenaCortesia, CenaCpf, CenaEscuro, CenaFamilia, CenaItens, CenaLeitura, CenaLgpd, CenaMarca,
  CenaOffline, CenaPais, CenaPrazo, CenaRepublica, CenaVenda, CenaViagem,
} from './Cenas';

// Cartões com cena. As cenas são ilustrativas e decorativas: o título e a frase dizem tudo.
// Os cartões das quatro primeiras seções levam à página do assunto (o título é o link, e o cartão inteiro é clicável).

const ETIQUETAS = [
  ['Aluguel', 'Entra todo mês como conta fixa, já dividido do jeito que vocês combinaram.'],
  ['Mercado', 'Fotografe o cupom e marque o que é seu, da outra pessoa ou dos dois.'],
  ['Jantar', 'A conta do restaurante serve mesmo sem nota fiscal, com o serviço dividido pelo consumo.'],
  ['Presente', 'Se você pagou e não quer cobrar, o valor fica registrado como cortesia.'],
];

export function Diferenciais() {
  return (
    <ul className="dores novos cartoes2">
      <li>
        <CenaItens />
        <div className="dito">
          <h3><a className="cartao-link" href="/diferenciais/item-por-item">Item por item</a></h3>
          <p>Cada produto pode ser de um ou dividido.</p>
        </div>
      </li>
      <li>
        <CenaCortesia />
        <div className="dito">
          <h3><a className="cartao-link" href="/diferenciais/cortesia">Cortesia que aparece</a></h3>
          <p>O que você deixou de cobrar fica registrado.</p>
        </div>
      </li>
      <li>
        <CenaEscuro />
        <div className="dito">
          <h3><a className="cartao-link" href="/diferenciais/nada-cobrado-no-escuro">Nada é cobrado no escuro</a></h3>
          <p>Só entra no saldo depois que a pessoa concorda.</p>
        </div>
      </li>
      <li>
        <CenaOffline />
        <div className="dito">
          <h3><a className="cartao-link" href="/diferenciais/sem-internet">Sem internet?</a></h3>
          <p>Envie a imagem da nota mesmo sem internet.</p>
        </div>
      </li>
    </ul>
  );
}

export function Grupos() {
  return (
    <ul className="dores novos seis">
      <li className="maior">
        <div className="cena casais">
          <div className="moedas" aria-hidden="true"><u></u><u></u></div>
          <div className="fichas">
            {ETIQUETAS.map(([nome, dica]) => (
              <Fragment key={nome}>
                <button type="button" aria-describedby={`dica-${nome}`}><i>{nome}</i></button>
                <span className="dica" id={`dica-${nome}`} role="tooltip">{dica}</span>
              </Fragment>
            ))}
          </div>
        </div>
        <div className="dito">
          <h3><a className="cartao-link" href="/para-quem-e/casais">Casais</a></h3>
          <p>Cada um vê o que é de quem, mesmo quando só um passa o cartão.</p>
        </div>
      </li>
      <li>
        <CenaRepublica />
        <div className="dito">
          <h3><a className="cartao-link" href="/para-quem-e/republicas">Repúblicas</a></h3>
          <p>O mercado é de todos, o iogurte não.</p>
        </div>
      </li>
      <li>
        <CenaFamilia />
        <div className="dito">
          <h3><a className="cartao-link" href="/para-quem-e/familias">Famílias</a></h3>
          <p>As contas da casa divididas entre quem ajuda a pagar.</p>
        </div>
      </li>
      <li>
        <CenaPais />
        <div className="dito">
          <h3><a className="cartao-link" href="/para-quem-e/pais-separados">Pais separados</a></h3>
          <p>Cada gasto com os filhos registrado para os dois.</p>
        </div>
      </li>
      <li>
        <CenaViagem />
        <div className="dito">
          <h3><a className="cartao-link" href="/para-quem-e/viagens">Viagens</a></h3>
          <p>Um grupo só para a viagem, separado do resto.</p>
        </div>
      </li>
    </ul>
  );
}

export function Privacidade() {
  return (
    <ul className="dores novos quatro">
      <li>
        <CenaVenda />
        <div className="dito">
          <h3><a className="cartao-link" href="/seus-dados/nao-vendemos-dados">Dados protegidos</a></h3>
          <p>Não vendemos nem repassamos a anunciantes.</p>
        </div>
      </li>
      <li>
        <CenaPrazo />
        <div className="dito">
          <h3><a className="cartao-link" href="/seus-dados/fotos-apagadas-em-90-dias">Fotos apagadas em 90 dias</a></h3>
          <p>Os itens e valores continuam com você.</p>
        </div>
      </li>
      <li>
        <CenaCpf />
        <div className="dito">
          <h3><a className="cartao-link" href="/seus-dados/cpf">CPF não vira registro</a></h3>
          <p>Não extraímos nem salvamos.</p>
        </div>
      </li>
      <li>
        <CenaLgpd />
        <div className="dito">
          <h3><a className="cartao-link" href="/seus-dados/lgpd">Seguimos a LGPD</a></h3>
          <p>Você leva ou apaga quando quiser.</p>
        </div>
      </li>
    </ul>
  );
}

// "Fotografou, marcou, acertou": três cartões com cenas desenhadas (decorativas).
export function Passos() {
  return (
    <ol className="dores novos passos">
      <li>
        <CenaLeitura />
        <div className="dito">
          <strong><a className="cartao-link" href="/como-funciona/fotografe-a-nota">Fotografe a nota</a></strong>
          <p>O InstaPila lê os itens e os valores para você conferir. Sem nota, dá para lançar à mão.</p>
        </div>
      </li>
      <li>
        <CenaMarca />
        <div className="dito">
          <strong><a className="cartao-link" href="/como-funciona/marque-o-que-e-de-cada-um">Marque o que é de cada um</a></strong>
          <p>Seu, do outro ou dividido. Quem pagou decide quanto cobrar.</p>
        </div>
      </li>
      <li>
        <CenaAcerto />
        <div className="dito">
          <strong><a className="cartao-link" href="/como-funciona/confirmem-e-acertem">Confirmem e acertem</a></strong>
          <p>Cada um vê o que foi atribuído a si, confirma ou contesta, e o saldo mostra quem deve a quem.</p>
        </div>
      </li>
    </ol>
  );
}

const FAZ = [
  'Lê a foto da nota e monta a lista de itens, com os valores.',
  'Registra quem pagou e de quem era cada item.',
  'Pede a confirmação da outra pessoa antes de cobrar qualquer valor.',
  'Mostra o saldo entre vocês e registra os acertos.',
  'Guarda o que você deixou de cobrar, como cortesia.',
];
const NAO_FAZ = [
  'Não mexe no seu dinheiro: o acerto é um registro, o Pix você faz no seu banco.',
  'Não pede acesso à sua conta bancária.',
  'Não decide por você: quem pagou escolhe o que cobrar.',
  'Não é um app de orçamento nem de investimentos.',
];

/** Explicação direta do que o app é, para quem chega ao site sem contexto. */
export function OQueE() {
  return (
    <>
      <p className="explica">
        É um app para quem divide despesas. Ele guarda, item por item, <strong>quem pagou</strong> e <strong>de quem era</strong> cada coisa, para ninguém precisar lembrar de cabeça nem refazer conta em planilha. No fim, mostra o saldo entre vocês e registra o acerto.
      </p>
      <p className="explica exemplo">
        <strong>Na prática:</strong> você paga o mercado inteiro no seu cartão e fotografa a nota. Marca o que era do Pedro, e o InstaPila calcula a parte dele. O Pedro vê, concorda (ou contesta) e só então o valor entra no saldo.
      </p>
      <div className="faz-nao-faz">
        <div className="cartao-cena">
          <h3>O que ele faz</h3>
          <ul className="marcas sim">{FAZ.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="cartao-cena">
          <h3>O que ele não faz</h3>
          <ul className="marcas nao">{NAO_FAZ.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </>
  );
}
