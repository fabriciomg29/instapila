import { CenaMistura, CenaMisterio, CenaSumiu } from './Cenas';

// Três cartões com uma cena cada; cada um leva à sua própria página.
export default function Problemas() {
  return (
    <ul className="dores">
      <li>
        <CenaSumiu />
        <h3><a className="cartao-link" href="/cade-o-dinheiro/quem-paga-mais-some">Quem paga mais parece que não pagou nada</a></h3>
        <p>Você passa o cartão o mês todo, mas ninguém soma o que saiu do seu bolso.</p>
      </li>
      <li>
        <CenaMistura />
        <h3><a className="cartao-link" href="/cade-o-dinheiro/fatura-mistura-tudo">A fatura mistura tudo</a></h3>
        <p>O seu, o do outro e o dos dois, tudo na mesma lista.</p>
      </li>
      <li>
        <CenaMisterio />
        <h3><a className="cartao-link" href="/cade-o-dinheiro/valor-solto">“R$ 800” não diz nada</a></h3>
        <p>Sem os itens, não dá para dividir com justiça.</p>
      </li>
    </ul>
  );
}
