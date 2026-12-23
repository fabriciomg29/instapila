import type { Metadata } from 'next';
import { CONTATO, PUBLICADO_EM, metadadosDaPagina } from '../site';

export const metadata: Metadata = metadadosDaPagina(
  '/termos',
  'Termos de uso · InstaPila',
  'As regras de uso do site do InstaPila e da lista de espera.',
);

// Texto aprovado em docs/termos.md (v1.0).
export default function Termos() {
  return (
    <article className="largura estreita documento">
      <h1>Termos de uso</h1>
      <p><strong>Última atualização:</strong> <time dateTime={PUBLICADO_EM.iso}>{PUBLICADO_EM.texto}</time></p>
      <p>Estes termos valem para o site <code>instapila.com.br</code>. Ao usar o site, você concorda com eles.</p>

      <h2>Quem mantém o site</h2>
      <p>
        <strong>Fabrício M. Goulart</strong>, pessoa física, responsável pelo projeto InstaPila.
        <br />
        Contato: <a href={`mailto:${CONTATO}`}>{CONTATO}</a>.
      </p>

      <h2>O que é o site</h2>
      <p>O site apresenta o InstaPila, um aplicativo para dividir despesas que <strong>ainda está em construção</strong>, e recebe inscrições na lista de espera.</p>

      <h2>Lista de espera</h2>
      <ul>
        <li>A inscrição é gratuita e não obriga você a nada.</li>
        <li>Ela não garante acesso, data de lançamento, preço ou funcionalidade. O que o site descreve pode mudar até o app abrir.</li>
        <li>Você pode sair da lista quando quiser.</li>
        <li>Informe apenas um e-mail que seja seu.</li>
      </ul>

      <h2>Uso permitido</h2>
      <p>Não é permitido usar o site para atacá-lo, sobrecarregá-lo, inscrever e-mails de terceiros ou coletar dados por meios automatizados. Buscadores podem indexar as páginas normalmente.</p>

      <h2>Marca e conteúdo</h2>
      <p>O nome InstaPila, os textos e o visual do site pertencem ao projeto. Você pode citar trechos e compartilhar links, indicando a origem.</p>

      <h2>Informações e responsabilidade</h2>
      <p>O conteúdo é informativo e não é orientação financeira ou jurídica. O site pode ficar fora do ar ou mudar sem aviso. Nada nestes termos limita direitos que a lei garante a você.</p>

      <h2>Privacidade</h2>
      <p>O tratamento dos seus dados está descrito na <a href="/privacidade">política de privacidade</a>.</p>

      <h2>Mudanças e lei aplicável</h2>
      <p>Se estes termos mudarem, a data acima é atualizada. Vale a lei brasileira, e eventuais disputas podem ser levadas ao foro do seu domicílio.</p>
    </article>
  );
}
