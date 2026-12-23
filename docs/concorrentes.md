# InstaPila — Concorrentes

> Versão 0.1 · 21/12/2026 · Status: leitura das páginas públicas de 4 sites; apps ainda não testados (seção 5)
> Complementa a [proposta do sistema](proposta.md) (produto, fases) e a [página pública](pagina-publica.md) (público, textos).

---

## 1. Como foi feito

Leitura da página inicial (e, quando havia, de funcionalidades, preços e perguntas frequentes) de quatro sites indicados em 21/12/2026. É **texto de venda**: o que cada um afirma, não o que o produto faz na prática. Nada foi testado em uso.

## 2. Os quatro sites

| Site | O que é | Preço (lido na página) | Como entram os gastos | Divisão entre pessoas |
|---|---|---|---|---|
| **Valloin** (`/casal`) | Plano do casal: orçamento, contas e cartões, reserva, sonhos, simulador de compra, "mentor" de IA, "acordos do casal" | R$ 199 no 1º ano, depois R$ 398/ano | Não informado | Proporcional à renda; os acordos pedem a confirmação dos dois, mas não são despesas |
| **Snabber** | Controle financeiro pessoal e de casal/empresa, com Open Finance e IA | Grátis (150 transações/mês) até R$ 89,90/mês | Open Finance, planilha, foto de recibo e áudio (app e Telegram), IA | Não há; o espaço compartilhado só divide os dados e a assinatura |
| **FamilyFin** | Gestão financeira da família, com cartões, parcelas e orçamento | Grátis (2 pessoas, 1 banco por 30 dias); R$ 499 e R$ 899/ano | Open Finance, OFX/CSV, manual | Não há; cada pessoa escolhe o que compartilha (tudo, só totais ou nada) |
| **Casal Sem Dívidas** | Planilha no Google Planilhas para o casal sair das dívidas | R$ 29,90, pagamento único | À mão | Proporcional à renda |

## 3. O que concluímos

- **Ninguém faz o que é nosso:** quem pagou × de quem era, por item da nota, com confirmação, contestação, acerto e cortesia visível. Foto de nota fiscal também não aparece em nenhum.
- **A concorrência é por outro problema:** controle financeiro geral e, nos maiores, entrada automática pelo banco (Open Finance). Não vamos disputar isso (coerente com a página pública, S2).
- **Risco de esforço:** eles tiram o trabalho do usuário com o banco; nós pedimos uma foto por compra. Se virar obrigação, o app é abandonado.
- **Risco de preço:** casais já pagam de R$ 200 a R$ 500 por ano por ferramentas mais amplas; a nossa é mais estreita.
- **Não conferidos:** Splitwise e Tricount, que dividem despesas mas, pelo que se sabe, sem ler a nota item a item em português. Conferir antes de apostar no diferencial.

## 4. O que aproveitar e o que não

**Aproveitar (barato)**
- **Importar OFX/CSV:** os dois maiores têm. Já está na Fase 2, com a fatura da Caixa (proposta, P1).
- **Ritual mensal:** o Valloin vende um "encontro financeiro" e a planilha promete "20 minutos por mês". O nosso fechamento do mês é isso; falta só contar assim no site.
- **Plano grátis e teste sem cartão:** comuns a todos; considerar quando o preço for definido (proposta, 10).
- **Foto e áudio por Telegram** (Snabber): já usamos Telegram nos alertas; ideia para depois do MVP.
- **Aviso de lançamento duplicado:** uma avaliação do FamilyFin na loja de apps reclama de despesas duplicadas entre lançamento manual e extrato. Nosso aviso "é a mesma compra?" (proposta, 9.1) e a conciliação da Fase 2 (UC4) tratam isso.

**Não copiar**
- Open Finance (pago, contra a regra de não ter serviço pago), IA "mentor", investimentos, patrimônio, simulador de compra, plano de dívidas, API e conexão com assistentes de IA. É o caminho para virar mais um app genérico.

## 5. Próximos passos

1. **Testar os apps** até onde der sem criar conta com dados do usuário (em andamento).
2. Conferir Splitwise e Tricount.
3. **Validar com 2 ou 3 casais reais** se fotografar a nota é um hábito que se sustenta, antes de investir muito em código.
4. Usar a lista de espera do site para medir interesse.
