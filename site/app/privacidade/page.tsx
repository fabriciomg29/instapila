import type { Metadata } from 'next';
import { CONTATO, PUBLICADO_EM, metadadosDaPagina } from '../site';

export const metadata: Metadata = metadadosDaPagina(
  '/privacidade',
  'Política de privacidade · InstaPila',
  'Que dados o site do InstaPila trata, para quê, por quanto tempo e como exercer seus direitos pela LGPD.',
);

// Texto aprovado em docs/privacidade.md (v1.2).
const DADOS = [
  ['E-mail informado na lista de espera', 'Registrar a inscrição e enviar novidades sobre o InstaPila', 'Seu consentimento'],
  ['Dados técnicos do acesso (ex.: endereço IP, navegador)', 'Entregar o site e protegê-lo contra abuso', 'Legítimo interesse'],
  ['Estatísticas de visita, sem cookies', 'Saber quais páginas são úteis', 'Legítimo interesse'],
];

export default function Privacidade() {
  const contato = <a href={`mailto:${CONTATO}`}>{CONTATO}</a>;
  return (
    <article className="largura estreita documento">
      <h1>Política de privacidade</h1>
      <p><strong>Última atualização:</strong> <time dateTime={PUBLICADO_EM.iso}>{PUBLICADO_EM.texto}</time></p>
      <p>Esta política explica quais dados o site <code>instapila.com.br</code> trata e como você controla os seus.</p>

      <h2>Quem é o responsável</h2>
      <p>
        <strong>Fabrício M. Goulart</strong>, pessoa física, responsável pelo projeto InstaPila.
        <br />
        Contato para qualquer assunto sobre seus dados: {contato}.
      </p>

      <h2>Que dados tratamos</h2>
      <div className="rolagem" tabIndex={0} role="region" aria-label="Tabela de dados tratados">
        <table>
          <thead><tr><th>Dado</th><th>Para quê</th><th>Base legal (LGPD)</th></tr></thead>
          <tbody>
            {DADOS.map((linha) => (
              <tr key={linha[0]}>{linha.map((c) => <td key={c}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>Não usamos cookies de publicidade nem de rastreamento, e <strong>não vendemos dados</strong>.</p>

      <h2>Com quem compartilhamos</h2>
      <p>Só com os fornecedores que fazem o site funcionar:</p>
      <ul>
        <li><strong>Cloudflare:</strong> hospedagem do site, estatísticas de visita e armazenamento dos e-mails da lista de espera.</li>
      </ul>
      <p>Esses fornecedores podem tratar os dados fora do Brasil.</p>

      <h2>Por quanto tempo guardamos</h2>
      <p>O e-mail fica guardado até você sair da lista ou, no máximo, até 12 meses depois de o InstaPila abrir ao público. Se o projeto for encerrado, a lista é apagada.</p>

      <h2>Seus direitos</h2>
      <p>Você pode, a qualquer momento:</p>
      <ul>
        <li>saber se tratamos seus dados e receber uma cópia;</li>
        <li>corrigir ou apagar seus dados;</li>
        <li>retirar o consentimento, escrevendo para o contato abaixo ou pelo link dos e-mails que enviarmos;</li>
        <li>saber com quem os dados foram compartilhados;</li>
        <li>reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</li>
      </ul>
      <p>Para exercer qualquer um deles, escreva para {contato}.</p>

      <h2>Mudanças nesta política</h2>
      <p>Se a política mudar, a data acima é atualizada. Mudanças relevantes são avisadas por e-mail a quem está na lista.</p>
    </article>
  );
}
