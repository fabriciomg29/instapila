// Cenas ilustrativas, usadas nos cartões da home e nas páginas de cada assunto.
// São decorativas (aria-hidden): o texto ao lado diz tudo.

const FATURA = [
  ['Farmácia', '64,90'],
  ['Pet shop', '120,00'],
  ['Jantar', '148,00'],
  ['Mercado', '312,40'],
];

// "Fotografou, marcou, acertou"
export function CenaLeitura() {
  return (
    <div className="cena p-leitura" aria-hidden="true">
      <div className="p-mira">
        <i />
        <div className="p-mono">
          <p><span>PICANHA</span><span>120,00</span></p>
          <p><span>CERVEJA</span><span>84,00</span></p>
          <p><span>SORVETE</span><span>22,00</span></p>
        </div>
      </div>
      <span className="p-pilula">✓ 3 itens lidos</span>
    </div>
  );
}

export function CenaMarca() {
  return (
    <div className="cena p-marca" aria-hidden="true">
      <p className="p-mono"><span>PICANHA</span><i className="p-etq p-dois">dos dois</i></p>
      <p className="p-mono"><span>CERVEJA</span><i className="p-etq p-outro">do outro</i></p>
      <p className="p-mono"><span>SORVETE</span><i className="p-etq p-seu">seu</i></p>
    </div>
  );
}

export function CenaAcerto() {
  return (
    <div className="cena p-acerto" aria-hidden="true">
      <svg className="p-arco" viewBox="0 0 240 36" preserveAspectRatio="none" fill="none" stroke="#FFCB2E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 30 Q120 -14 206 26" />
        <path d="M193 27 L207 26 L202 14" />
      </svg>
      <div className="p-troca">
        <div className="p-fone p-sai">
          <div className="p-tela"><span className="p-hora">9:41</span><b className="p-ck">✓</b><small>Você</small><b>− 77,70</b></div>
        </div>
        <u />
        <div className="p-fone p-entra">
          <div className="p-tela"><span className="p-hora">9:41</span><b className="p-ck">✓</b><small>Pedro</small><b>+ 77,70</b></div>
        </div>
      </div>
    </div>
  );
}

// "Cadê o dinheiro?"
export function CenaSumiu() {
  return (
    <div className="cena sumiu" aria-hidden="true">
      <p><span>Você pagou</span><b>R$ 1.240</b></p>
      <p className="fantasma"><span>Parece que foi</span><b>R$ 0</b></p>
    </div>
  );
}

export function CenaMistura() {
  return (
    <div className="cena mistura" aria-hidden="true">
      {FATURA.map(([nome, valor]) => (
        <p key={nome}><span>{nome}</span><b>{valor}</b><i>de quem?</i></p>
      ))}
    </div>
  );
}

export function CenaMisterio() {
  return (
    <div className="cena misterio" aria-hidden="true">
      <b>R$ 800</b>
      <span>no mercado</span>
      <i>?</i><i>?</i><i>?</i>
    </div>
  );
}

// "O pulo do gato"
export function CenaItens() {
  return (
    <div className="cena itens" aria-hidden="true">
      <p><span>Arroz 5kg</span><i className="selo dois">dos dois</i></p><p><span>Iogurte</span><i className="selo seu">seu</i></p><p><span>Ração</span><i className="selo outro">da outra pessoa</i></p>
    </div>
  );
}

export function CenaCortesia() {
  return (
    <div className="cena cortesia" aria-hidden="true">
      <span>Você pagou R$ 100</span><div className="barra"><b>cobrou<br />R$ 20</b><em>você assumiu<br /><strong>R$ 80</strong></em></div>
    </div>
  );
}

export function CenaEscuro() {
  return (
    <div className="cena escuro" aria-hidden="true">
      <p><span>Jantar, sua parte</span><b>R$ 74,00</b></p><div><i className="sim">Concordo</i><i className="nao">Contestar</i></div>
    </div>
  );
}

export function CenaOffline() {
  return (
    <div className="cena offline" aria-hidden="true">
      <span className="sinal"><u></u><u></u><u></u><u></u></span><b>Sem sinal</b><p>Nota salva. Envia quando a conexão voltar.</p>
    </div>
  );
}

// "Quem divide com você?" (o cartão "Casais" da home tem a sua própria, interativa)
export function CenaCasais({ semMoedas = false }: { semMoedas?: boolean }) {
  return (
    <div className="cena casais semfichas" aria-hidden="true">
      {!semMoedas && <div className="moedas"><u></u><u></u></div>}
      <div className="fichas">
        {['Aluguel', 'Mercado', 'Jantar', 'Presente'].map((nome) => (
          <span key={nome}><i>{nome}</i></span>
        ))}
      </div>
    </div>
  );
}

export function CenaRepublica() {
  return (
    <div className="cena republica" aria-hidden="true">
      <p><span>Mercado</span><b>de todos</b></p><p className="meu"><span>Iogurte</span><b>meu!</b></p>
    </div>
  );
}

export function CenaFamilia() {
  return (
    <div className="cena familia" aria-hidden="true">
      <span>Conta de luz · R$ 210</span><div className="fatias"><i style={{ flex: 5 }}>R$ 105</i><i style={{ flex: 3 }}>R$ 63</i><i style={{ flex: 2 }}>R$ 42</i></div>
    </div>
  );
}

export function CenaPais() {
  return (
    <div className="cena pais" aria-hidden="true">
      <p><span>Material escolar</span><b>R$ 186,00</b></p><div><i>✓ você viu</i><i>✓ a outra pessoa viu</i></div>
    </div>
  );
}

export function CenaViagem() {
  return (
    <div className="cena viagem" aria-hidden="true">
      <div className="bilhete"><span>Grupo</span><b>Praia em janeiro</b><hr /><span>Saldo só desta viagem</span></div>
    </div>
  );
}

// "Seus dados são seus"
export function CenaVenda() {
  return (
    <div className="cena venda" aria-hidden="true">
      <div className="etiqueta">seus dados</div><b>não estão à venda</b>
    </div>
  );
}

export function CenaPrazo() {
  return (
    <div className="cena prazo" aria-hidden="true">
      <div className="folha"><span>foto da nota</span><b>90</b><span>dias</span></div>
    </div>
  );
}

export function CenaCpf() {
  return (
    <div className="cena cpf" aria-hidden="true">
      <p>itens <b className="ok">✓</b></p><p>valores <b className="ok">✓</b></p><p className="fora"><s>CPF do cupom</s> <b>✕</b></p>
    </div>
  );
}

export function CenaLgpd() {
  return (
    <div className="cena lgpd" aria-hidden="true">
      <i>Exportar meus dados</i><i className="apagar">Excluir meus dados</i>
    </div>
  );
}
