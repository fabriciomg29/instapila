'use client';
import { useState } from 'react';

const ITENS = [
  { n: '001', nome: 'PICANHA', cod: '7890000000017', qtd: '1,5 KG x 80,00', centavos: 12000, inicial: [0, 1, 2, 3] },
  { n: '002', nome: 'LINGUICA', cod: '7890000000024', qtd: '1 KG x 24,00', centavos: 2400, inicial: [0, 1, 2, 3] },
  { n: '003', nome: 'CARVAO 4KG', cod: '7890000000031', qtd: '1 UN x 28,00', centavos: 2800, inicial: [0, 1, 2, 3] },
  { n: '004', nome: 'CERVEJA LATA', cod: '7890000000048', qtd: '24 UN x 3,50', centavos: 8400, inicial: [0, 1, 2] },
  { n: '005', nome: 'SORVETE', cod: '7890000000055', qtd: '1 UN x 22,00', centavos: 2200, inicial: [0] },
];

// Você pagou tudo; os outros são amigos fictícios.
const PESSOAS = ['Você', 'Pedro', 'João', 'Juca'];

const reais = (centavos: number) => (centavos / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2 });

function etiqueta(quem: number[]) {
  if (quem.length === 0) return { rotulo: 'só seu', tom: 'seu' };
  if (quem.length === PESSOAS.length) return { rotulo: 'de todos', tom: 'dois' };
  if (quem.length === 1) return quem[0] === 0 ? { rotulo: 'só seu', tom: 'seu' } : { rotulo: `só do ${PESSOAS[quem[0]]}`, tom: 'outro' };
  const nomes = quem.map((p) => (p === 0 ? 'você' : PESSOAS[p]));
  return { rotulo: `${nomes.slice(0, -1).join(', ')} e ${nomes[nomes.length - 1]}`, tom: 'outro' };
}

export default function Cupom() {
  const [quem, setQuem] = useState<number[][]>(ITENS.map((i) => i.inicial));
  const [aberto, setAberto] = useState<number | null>(null);
  // Linhas de valor que mudaram na última troca (0 = Total a receber) e um contador para reiniciar a onda.
  const [onda, setOnda] = useState<{ id: number; linhas: number[] }>({ id: 0, linhas: [] });

  // Parte de cada amigo, em centavos. A sobra da divisão fica com quem pagou.
  const deve = PESSOAS.map((_, pessoa) =>
    ITENS.reduce((soma, item, n) => (quem[n].includes(pessoa) ? soma + Math.floor(item.centavos / quem[n].length) : soma), 0),
  );
  const somar = (v: number[]) => v.slice(1).reduce((a, b) => a + b, 0);
  const teDevem = somar(deve);

  function calcular(q: number[][]) {
    return PESSOAS.map((_, pessoa) =>
      ITENS.reduce((soma, item, n) => (q[n].includes(pessoa) ? soma + Math.floor(item.centavos / q[n].length) : soma), 0),
    );
  }

  // Liga ou desliga uma pessoa no item; sem ninguém marcado, você paga sozinho.
  function alternar(n: number, pessoa: number) {
    const atual = quem[n];
    const nova = atual.includes(pessoa) ? atual.filter((p) => p !== pessoa) : [...atual, pessoa].sort();
    const depois = quem.map((q, m) => (m === n ? nova : q));
    const novoDeve = calcular(depois);
    const mudou = [1, 2, 3].filter((p) => novoDeve[p] !== deve[p]);
    if (somar(novoDeve) !== teDevem) mudou.push(0);
    setQuem(depois);
    setOnda({ id: onda.id + 1, linhas: mudou });
  }

  return (
    <figure className="cupom" aria-label="Exemplo de churrasco dividido entre 4 pessoas no InstaPila">
      <div className="papel">
        <p className="loja">
          <b>MERCADO EXEMPLO</b>
          <br />
          <small>Churrasco de sábado · 4 pessoas</small>
          <br />
          <small className="convite">Toque numa etiqueta para escolher quem paga</small>
        </p>
        <ul>
          {ITENS.map((i, n) => (
            <li key={i.n}>
              <div className="clicavel" onClick={() => setAberto(aberto === n ? null : n)}>
              <div className="linha">
                <b>{i.n} {i.nome}</b>
                <b>{reais(i.centavos)}</b>
              </div>
              <div className="linha detalhe">
                <span>{i.cod} · {i.qtd}</span>
                <button
                  type="button"
                  className={`selo troca ${etiqueta(quem[n]).tom}`}
                  aria-label={`${i.nome}: ${etiqueta(quem[n]).rotulo}. Escolher quem divide`}
                  aria-expanded={aberto === n}
                >
                  {etiqueta(quem[n]).rotulo}
                  <span className="seta" aria-hidden="true" />
                </button>
              </div>
              </div>
              <div className={aberto === n ? 'gaveta aberta' : 'gaveta'}>
                <div>
                  <div className="pessoas" role="group" aria-label={`Quem divide ${i.nome}`}>
                    {PESSOAS.map((nome, pessoa) => (
                      <button key={nome} type="button" aria-pressed={quem[n].includes(pessoa)} onClick={() => alternar(n, pessoa)}>
                        {nome}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="linha total"><span>TOTAL R$</span><span>278,00</span></div>
        <div className="linha"><span>Pago no seu cartão</span><span>278,00</span></div>
        <div className="acerto" aria-live="polite">
          <div className="linha total"><span>TOTAL A RECEBER</span><span key={onda.linhas.includes(0) ? onda.id : 0} className={onda.linhas.includes(0) ? 'muda' : undefined}>R$ {reais(teDevem)}</span></div>
          {PESSOAS.slice(1).map((nome, p) => (
            <div key={nome} className="linha detalhe"><span>{nome}</span><span key={onda.linhas.includes(p + 1) ? onda.id : 0} className={onda.linhas.includes(p + 1) ? 'muda' : undefined}>{reais(deve[p + 1])}</span></div>
          ))}
        </div>
      </div>
    </figure>
  );
}
