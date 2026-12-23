# InstaPila — Proposta do Sistema

> Versão 1.16 · 20/12/2026 · Status: proposta de produto fechada (pendências listadas na seção 12)

---

## 1. Visão

O **InstaPila** é um sistema de finanças para casais (e, no futuro, grupos que dividem despesas), entregue como **PWA**, que registra **quem pagou** e **de quem era** cada gasto — até o nível do item da nota fiscal —, com divisões **negociadas entre as pessoas** por meio de confirmação, contestação e acordo.

Objetivos:

- **Visibilidade:** saber para onde o dinheiro foi — por categoria, estabelecimento, pessoa e produto.
- **Justiça:** tornar visível o esforço financeiro de cada um, inclusive o que é pago e não cobrado.
- **Acerto:** saber, a qualquer momento, quem deve a quem, e quitar isso de forma registrada.

O projeto nasce pensado para virar um **SaaS** e também serve como projeto de aprendizado do ciclo completo (front, back, banco, CI/CD, infraestrutura e observabilidade).

---

## 2. Problema

- Uma pessoa costuma pagar a maior parte das despesas, mas isso não é registrado e se perde; no fim do mês parece que ela não pagou nada.
- A fatura do cartão mistura gastos de cada um com gastos compartilhados, sem forma prática de separar.
- Os gastos aparecem como valores soltos ("R$ 800 no mercado"), sem detalhe de onde o dinheiro realmente foi.
- Registrar tudo manualmente é trabalhoso — se registrar for difícil, a ferramenta é abandonada.

---

## 3. Conceitos centrais

### 3.1 Lar (grupo)
Espaço compartilhado onde as despesas acontecem. É a unidade de isolamento do SaaS (inquilino). O modelo suporta N membros; o produto inicial é pensado para 2 (casal). **Cada usuário tem um espaço pessoal**, criado automaticamente no cadastro (só ele, sem convites; despesas nascem confirmadas), e pode participar de **quantos lares compartilhados quiser**. Cada lar tem seu próprio saldo e fechamento; saldos de lares diferentes não se compensam.

### 3.2 Fonte de pagamento
Meio pelo qual o dinheiro sai: cartão de crédito, débito, Pix, dinheiro, boleto. **Toda fonte tem um único dono** — não existem contas ou cartões conjuntos no modelo. **A fonte é da pessoa, não do lar:** a lista de fontes é visível só para o dono; os outros membros veem apenas qual fonte pagou cada despesa compartilhada (modelo de dados, Q10).

Cartões de crédito exigem **dia de fechamento** e **dia de vencimento**, usados para determinar em qual fatura (e portanto em qual mês) cada compra cai.

### 3.3 Despesa e itens
- **Despesa:** um gasto com data, estabelecimento, local, categoria, fonte de pagamento e quem pagou.
- **Item:** linha da despesa (ex.: produto da nota fiscal). Cada item tem dono, categoria e divisão próprios.

### 3.4 Os três valores de um item

| Valor | Significado | Exemplo |
|---|---|---|
| **Valor real** | Quanto o item custou | R$ 100 |
| **Parte do outro** | Quanto do consumo pertence à outra pessoa | R$ 100 |
| **Valor cobrado** | Quanto quem pagou decidiu cobrar | R$ 20 |

A diferença entre *parte do outro* e *valor cobrado* é a **cortesia** (R$ 80 no exemplo). A cortesia:

- **nunca desaparece** — fica registrada como valor assumido por quem pagou;
- **é visível para as duas pessoas** ("item R$ 100 · cobrado R$ 20 · cortesia R$ 80");
- compõe os relatórios ("você pagou R$ 4.200; R$ 1.350 eram dela; cobrou R$ 600; assumiu R$ 750 em cortesias").

### 3.5 Atribuição padrão
Ao lançar ou escanear uma nota, **todos os itens pertencem e são pagos por quem lançou**. O usuário só marca os itens que são do outro ou compartilhados.

### 3.6 Modos de divisão (configurável por lar)
- **Divisão livre (padrão):** quem paga decide, item a item, o que é de quem e quanto cobrar.
- **Divisão total:** tudo é dividido automaticamente por uma regra (50/50, proporcional à renda ou percentual fixo), com ajuste caso a caso. As partes atribuídas ao outro **seguem o fluxo de confirmação** normalmente (4.1).
- **Regras por categoria (opcional):** sugestões automáticas, ex.: "mercado = 50/50", "farmácia = de quem comprou". Sempre podem ser sobrescritas.

### 3.7 Competência (regime de caixa)
A despesa pertence ao **mês em que o dinheiro sai**:

- Débito, Pix, dinheiro: mês da data do pagamento.
- **Cartão de crédito: mês da fatura** em que a compra cai, calculado pelo dia de fechamento do cartão.
  - Ex.: cartão fecha dia 3 e vence dia 10; compra em 20/11 → fatura de 10/12 → conta em **dezembro**.

### 3.8 Saldo
- Soma dos valores cobrados **confirmados**, menos os acertos realizados.
- É **acumulado e compensável entre meses**: se ela deve R$ 200 de outubro e você deve R$ 50 de novembro, o saldo é "ela deve R$ 150".
- Valores pendentes ou em negociação **não entram** no saldo.

---

## 4. Fluxo de confirmação

Princípio: **nada é cobrado de alguém sem que essa pessoa veja e concorde.**

### 4.1 Quando há fluxo
- Despesa com **alguma parte atribuída a outro membro** → precisa de confirmação.
- Despesa **100% de quem lançou** → nasce confirmada (exceto lançamento atrasado, ver 6).
- **Reduzir uma cobrança** (inclusive zerar, virando cortesia) **nunca precisa de acordo** — é aplicada na hora.

### 4.2 Estados

```mermaid
stateDiagram-v2
    state "Aguardando confirmação" as aguardando
    state "Em revisão" as revisao
    state "Em negociação 💬" as negociacao
    state "Confirmado ✅" as confirmado
    state "Acordado ✅" as acordado

    [*] --> aguardando: quem pagou atribui parte ao outro
    aguardando --> confirmado: devedor confirma
    aguardando --> revisao: devedor contesta (rodadas 1 e 2)
    revisao --> aguardando: autor ajusta e reenvia
    aguardando --> negociacao: contestado de novo após a 2ª rodada
    negociacao --> acordado: ambos registram o MESMO valor e confirmam

    aguardando --> confirmado: quem pagou reduz a cobrança
    revisao --> confirmado: quem pagou reduz a cobrança
    negociacao --> confirmado: quem pagou reduz até a proposta do outro
    confirmado --> aguardando: quem pagou aumenta a cobrança
```

O estado é **por item e por pessoa**. Reduzir a cobrança (inclusive zerar, virando cortesia) nunca precisa de acordo, então confirma o item na hora; aumentar uma cobrança já confirmada exige nova confirmação.

### 4.3 Regras
- **Contestação é por item**, não por nota: itens não contestados são confirmados normalmente; só o item em disputa fica pendente.
- A pessoa notificada vê **a nota inteira** (local, data, todos os itens), com seus itens em destaque, e pode confirmar tudo ou contestar itens específicos com comentário.
- Todo o histórico (quem alterou o quê, quando e por quê) fica registrado na despesa.
- **Simetria:** todos os membros têm os mesmos poderes — qualquer um lança, atribui, confirma e contesta.
- **Quem lança é quem pagou:** cada membro lança as despesas que pagou (regra do sistema, pode evoluir).

### 4.4 Negociação
Após **2 rodadas** de contestação sem acordo, abre-se um **chat interno ligado ao item** (ou à nota, se vários itens estiverem em disputa):

- Mensagens livres + um campo fixo **"minha proposta: R$ \_\_"** por pessoa, sempre visível no topo:
  > Fabrício propõe **R$ 30** · Esposa propõe **R$ 15**
- Quando as propostas ficam **iguais**, aparece **"Fechar acordo"** para ambos; o item só vira **Acordado** quando **todos confirmam**.
- Se alguém altera a proposta após concordar, a confirmação é desfeita.
- Itens em negociação há muitos dias geram **lembretes** para os envolvidos.
- O histórico do chat e das propostas é **imutável**, mesmo após o acordo.

### 4.5 O que um item pendente bloqueia
- **Uso diário: nunca bloqueado** — lançar, escanear e consultar sempre funcionam.
- **Relatórios do dia a dia:** disponíveis, mas marcados como **"Provisório — N itens em negociação"**, com os valores em disputa exibidos à parte (fora dos totais de qualquer pessoa).
- **Relatório oficial do mês:** só existe após o **fechamento** (seção 5), que exige zero pendências.

---

## 5. Fechamento do mês

### 5.1 Condições (em ordem)
1. **Nenhum item pendente** — tudo confirmado ou acordado.
2. **Saldo quitado** — o que um deve ao outro foi pago (acerto) ou perdoado (cortesia).
3. **Todos os membros confirmam** o fechamento.

```mermaid
stateDiagram-v2
    state "Aberto" as aberto
    state "Aguardando acerto" as acerto
    state "Aguardando confirmação" as confirmacao
    state "Fechado 🔒" as fechado

    [*] --> aberto
    aberto --> acerto: sem itens pendentes
    acerto --> confirmacao: saldo = 0 (acerto ou perdão)
    confirmacao --> fechado: todos os membros confirmam
    fechado --> [*]
```

### 5.2 Acerto
- Quem deve registra o pagamento ("paguei R$ 420 via Pix").
- **Quem recebe confirma** o recebimento — só então o saldo é baixado.
- Acertos podem ser parciais.

### 5.3 Perdão
O credor pode zerar total ou parcialmente o saldo. O valor perdoado vira **cortesia** e permanece no histórico e nos relatórios.

### 5.4 Mês fechado
- Valores **congelados** (imutáveis).
- Gera o **relatório oficial**: quem pagou o quê, quem consumiu o quê, cortesias, contas fixas (previsto × realizado), para onde foi o dinheiro.

### 5.5 Não trancar o usuário
- Um mês não fechado **não impede** o uso do mês seguinte; o app apenas avisa ("outubro ainda está em aberto").

---

## 6. Lançamento atrasado

Despesa cuja competência (seção 3.7) cai em um **mês já fechado**:

- Entra no **mês atual**, preservando a data original da compra.
- **Sempre exige aprovação dos demais membros**, mesmo que a despesa seja 100% de quem lançou — pois altera um mês que os outros já consideram em andamento.
  > "Fabrício quer incluir em dezembro uma nota de 28/10 (R$ 85). Aprovar?"
- Para cartão de crédito, o atraso é avaliado pelo **mês da fatura** da compra.

---

## 7. Contas fixas, renda e onboarding

### 7.1 Onboarding
Na primeira entrada:
1. O espaço pessoal já existe. Criar um lar compartilhado e convidar o(s) outro(s) membro(s) é **opcional** e pode ser feito depois.
2. Escolher o modo de divisão (3.6).
3. Cadastrar fontes de pagamento (cartões com fechamento e vencimento).
4. Marcar e preencher **contas fixas** a partir de uma lista pré-configurada.
5. Instalar o PWA na tela inicial (necessário para notificações no iPhone).

### 7.2 Contas fixas (contas a pagar)
Lista pronta para o usuário apenas marcar e preencher:

- **Moradia:** aluguel/financiamento, condomínio, IPTU
- **Consumo:** luz, água, gás
- **Serviços:** internet, celular, streaming
- **Outros:** plano de saúde, academia, escola, seguro do carro

Cada conta tem: valor (fixo ou estimado), dia de vencimento, quem paga normalmente e divisão padrão.

Mensalmente o sistema **gera as contas previstas**:
- **Fixas:** valor já preenchido; o usuário só marca como paga.
- **Variáveis:** o sistema pede o valor do mês (futuro: leitura do código de barras da conta/boleto).

Resultado: um **previsto × realizado** ("faltam R$ 1.200 em contas fixas até dia 10").

### 7.3 Renda
Cada pessoa registra sua renda (salário, extras) — a renda é **da pessoa, não do lar** (modelo de dados, Q10). Base para relatórios e para a divisão proporcional à renda. **O detalhe da renda é privado** de quem registrou; os outros membros veem só o resultado usado na divisão proporcional.

---

## 8. Casos de uso

| # | Caso de uso | Resumo |
|---|---|---|
| UC1 | Fotografar a nota (NFC-e) | Foto do cupom → OCR extrai itens e valores, QR Code dá a chave; usuário revisa, marca itens do outro e valores cobrados (ver 9.1). Aceita também contas sem nota fiscal, ex.: restaurante |
| UC2 | Lançamento manual rápido | Valor, descrição, categoria, fonte, divisão — em poucos toques; funciona sem internet (9.3) |
| UC3 | Classificar fatura do cartão | Importar fatura e marcar cada lançamento (meu / do outro / compartilhado) |
| UC4 | Conciliar nota × fatura | Ligar a nota escaneada ao lançamento da fatura, sem duplicar |
| UC5 | Confirmar / contestar / negociar | Fluxo da seção 4 |
| UC6 | Acertar ou perdoar saldo | Seções 5.2 e 5.3 |
| UC7 | Fechar o mês | Seção 5 |
| UC8 | Aprovar lançamento atrasado | Seção 6 |
| UC9 | Contas fixas | Configuração no onboarding e geração mensal |
| UC10 | Registrar renda | Seção 7.3 |
| UC11 | Relatórios | Por categoria, estabelecimento, pessoa, produto; pagou × consumiu; cortesias |
| UC12 | Onboarding | Seção 7.1 |

---

## 9. Viabilidade técnica

### 9.1 Importação de notas (NFC-e) — decisão: foto + OCR

**Decisão:** os itens da nota são importados a partir de uma **foto do cupom**, processada por **OCR gratuito e auto-hospedado** (PaddleOCR) no servidor. O **QR Code**, lido da mesma foto, complementa com a chave de acesso. Não há dependência de portal da SEFAZ, de API paga nem de loja de aplicativos, e funciona em **qualquer estado**.

#### Caminhos avaliados e descartados

| Caminho | Resultado | Motivo |
|---|---|---|
| Ler a página da SEF/SC pelo servidor | ❌ Descartado | O portal exige captcha (Cloudflare Turnstile) antes de mostrar a nota; contornar não é opção |
| API Serpro "Consulta NF-e" | ❌ Descartado | Paga, exige e-CNPJ e retorna **somente modelo 55** (não cobre NFC-e) |
| APIs comerciais de NFC-e | ❌ Descartado | Custo por consulta; decisão de não pagar API |
| App nativo com navegador interno | ❌ Descartado por ora | Exige publicação em lojas (Google Play, App Store) e Mac para iOS — investimento não desejado agora |
| Extensão de navegador | ❌ Descartado | Chrome Android e Safari iOS não suportam extensões (sem app nativo) |
| Bookmarklet "Enviar para o InstaPila" | ⏸️ Alternativa futura | Viável, mas exige configuração pelo usuário; pode complementar o OCR |

#### Spike de OCR (14/12/2026)
Teste com **1 cupom real** (Rede Top Supermercados, Ibirama/SC, 23 itens) em **condição de pior caso**: nota antiga com papel térmico desbotado, foto sem cuidado e sombra forte sobre metade do cupom — difícil de ler até a olho nu.

| Motor | Linhas encontradas | Totais corretos | Unit. + total corretos (após autocorreção) | Tempo (CPU local) |
|---|---|---|---|---|
| Tesseract (português) | 0/23 | 0/23 | — | ~1–5 s |
| RapidOCR (PaddleOCR, modelo padrão) | 19/23 | 18/23 | — | ~7 s |
| **PaddleOCR (português, modelo médio)** | **22/23** | **22/23** | **22/23** | ~100 s |
| PaddleOCR (português, modelo leve) | 21/23 | 21/23 | 21/23 | ~38 s |
| RapidOCR (modelo padrão) + mesma autocorreção | 19/23 | 18/23 | 17/23 | ~8 s |

- **QR Code:** lido com zxing-cpp, mas **só após pré-processamento** (recorte, ampliação, contraste).
- **Item não encontrado** identificado pela conferência: soma dos itens R$ 295,03 × subtotal R$ 314,02 → falta **exatamente R$ 18,99** (o item ausente).
- **Motor × modelo:** a lentidão vem do motor (PaddleOCR sem aceleração no Windows), não do modelo; o RapidOCR é rápido por usar ONNX Runtime, mas seu modelo padrão (chinês + inglês) perde itens e gera descrições ilegíveis. Os acentos não influenciam: o cupom térmico já é impresso sem acentos (ver P8).
- **Descrições:** com ruído ("Pao eite 400g", "Que1jo T:re) 300g") — exigem tratamento adicional.
- **Conclusão:** viável como **importação assistida**. Em condição ruim, os valores ficaram praticamente 100% corretos após a conferência; em notas recentes e bem fotografadas, espera-se resultado melhor (a confirmar com mais amostras).

#### Spike 2 (16/12/2026) — segunda nota e novo parser
Segunda amostra: **cupom de outro supermercado de Ibirama/SC**, 6 itens, 4 deles com desconto ("DESCONTO -18,24% R$ -6,00" seguido do valor líquido), pago com cartão de crédito. Foto recente, papel em bom estado, mas a imagem chegou **comprimida (1204 × 1600 px, ~95 KB — típico de foto enviada pelo WhatsApp)**. As duas fotos foram processadas de novo com um **parser revisado** (descontos com valor líquido, valor a pagar, quantidade de itens, forma de pagamento, chave de acesso pelo texto impresso).

**Cupom 2 (bom estado, imagem comprimida):**

| Motor | Ampliação | Itens | Unit. + total + desconto | Descrição¹ | Fecha com "Valor a pagar" | Chave pelo texto | Tempo |
|---|---|---|---|---|---|---|---|
| RapidOCR (modelo padrão) | 1× | 6/6 | 6/6 | 94% | ✅² | ✅ | **~5 s** |
| RapidOCR (modelo padrão) | 2× | 6/6 | 6/6 | 94% | ✅ | ✅ | ~7 s |
| PaddleOCR português leve | 1× | 6/6 | 6/6 | 98% | ✅ | ✅ | ~33 s |
| PaddleOCR português médio | 1× | 6/6 | 6/6 | **100%** | ✅ | ✅ | ~71 s |
| PaddleOCR português médio | 2× | 6/6 | 6/6 | 100% | ✅ | ❌ 43/44 — **recusada pelo dígito verificador** | ~218 s |

¹ Semelhança média com o texto impresso, após correções simples (0→O, 1→I dentro de palavras). Erros restantes típicos da fonte do cupom: **U↔V** ("UINHO", "PRIUADAS").
² O valor a pagar não foi associado ao rótulo nessa execução (desalinhamento de linha); a soma dos itens bateu.

**Cupom 1 (spike 1, pior caso) com o parser novo:** resultados iguais aos do spike 1 — PaddleOCR português médio 2×: 22/23; leve 2×: 21/23; RapidOCR: 16–17/23. **Sem a ampliação 2×, o médio cai para 19/23 e o leve para 19–20/23.**

**Descobertas:**
- **Nota em bom estado não precisa de modelo pesado nem de ampliação:** até o motor rápido (~5 s) acertou tudo. A ampliação e o modelo médio só fazem diferença no papel degradado.
- **Conferências fecharam e validam a leitura sozinhas:** soma dos itens − descontos = valor a pagar; quantidade de itens impressa = itens lidos; "Você economizou" = soma dos descontos; cada desconto confere com bruto − líquido; EAN e CNPJ com dígito verificador válido.
- **QR Code ilegível nesta foto:** com ~110 px, cada módulo do QR ficou com ~2 px e borrado — nenhuma das 100+ combinações de pré-processamento leu. Causa: **resolução da imagem comprimida**, não o cupom.
- **Chave de acesso pelo texto impresso funciona como alternativa ao QR:** os 44 dígitos impressos foram lidos e validados pelo **dígito verificador** (módulo 11) e cruzados com CNPJ, série e número impressos. Quando o OCR errou um dígito, o DV **recusou** a chave — nenhuma chave errada passaria.
- **Forma de pagamento e final do cartão** aparecem no cupom ("Cartao Credito" e o número do cartão mascarado com os 4 últimos dígitos) → dá para **sugerir a fonte de pagamento** automaticamente e calcular a competência pela fatura.
- **CNPJ → nome da loja:** a consulta pública (BrasilAPI) devolveu razão social completa e nome fantasia — o cabeçalho do cupom vem cortado.
- **EAN → nome do produto (P6):** o Open Food Facts reconheceu **5 de 12** códigos testados (~40%) — ajuda, mas não resolve sozinho.
- **O cupom traz o CPF do consumidor e parte do número do cartão** — confirma as decisões de LGPD (fotos fora do backup, retenção de 90 dias) e exige que o **resultado do OCR nunca guarde o texto bruto** (ver arquitetura, C21).

#### Pipeline proposto
1. **Captura (PWA):** câmera com guia de enquadramento e orientações ("sem sombra, cupom reto, luz uniforme"); cupons longos em várias fotos, pelo **modo "nota longa"** (abaixo). **Foto tirada pela câmera do app, na resolução original** — imagens reenviadas por aplicativos de mensagem chegam comprimidas e perdem o QR Code (spike 2). **Leitura do QR Code ao vivo no PWA** durante o enquadramento (P10): a chave já chega com a foto e permite avisar "esta nota já foi importada" antes do upload.
   - **Avaliação da qualidade da foto no celular, antes do envio (MVP — camada 1):** o app confere QR Code lido ao vivo (melhor sinal de resolução e foco), resolução mínima (F1), **sombra** sobre o papel, luz estourada ou escura demais e enquadramento. Abaixo do limite, mostra um aviso específico ("tem sombra sobre o cupom — tente outra posição") com as opções **tirar outra foto** ou **usar mesmo assim** — nunca bloqueia, porque um cupom desbotado não melhora com outra foto. É no momento da captura que refazer custa pouco: depois, o cupom pode já ter ido para o lixo. Detalhes em [arquitetura, 5.1](arquitetura.md).
   - **Camada 2 (depois do MVP):** o app espera alguns segundos pelo resultado do OCR rápido ("lendo a nota…"); se as conferências não fecharem, oferece tirar outra foto ou processar mesmo assim no modelo pesado. Avaliar depois de medir quantas notas caem no caminho pesado (P7).
   - **Funciona sem internet (MVP):** a foto é salva primeiro no próprio celular, numa **fila de envio**, e enviada quando houver conexão — no Android automaticamente, mesmo com o app fechado; no iPhone, ao abrir o app. A tela mostra "nota salva — será enviada quando houver conexão" e "N notas aguardando envio". A foto só sai do celular depois que o servidor confirma o recebimento. Detalhes em [arquitetura, 5.2](arquitetura.md).
2. **Pré-processamento (servidor):** correção de inclinação, remoção de sombra, contraste.
3. **Chave de acesso:** do QR Code (lido no PWA ou na foto) ou, como alternativa, dos **44 dígitos impressos**, aceitos só com **dígito verificador válido** e conferidos com CNPJ, série e número impressos. Chave → UF, CNPJ do emissor, mês/ano, número da nota; CNPJ → nome, endereço e cidade (consulta pública, ex.: BrasilAPI).
4. **OCR em cascata:** primeiro o motor **rápido** (RapidOCR, ~5–10 s); se as conferências do passo 6 fecharem, termina. Se não fecharem, roda o **PaddleOCR português médio com ampliação 2×** (~100–200 s). Notas em bom estado saem em segundos; só as difíceis pagam o custo do modelo pesado (P7). Cada etapa tem **tempo máximo** (QR no servidor 3 s, OCR pesado 3 min — arquitetura, F18): estourou, a nota vai para revisão com o melhor resultado e as linhas duvidosas marcadas.
5. **Interpretação:** agrupa o texto em linhas e extrai código (EAN), descrição, quantidade, unidade (Un/Kg), valor unitário e total; trata linhas de desconto (ex.: "Desconto Clube", "DESCONTO -18,24% R$ -6,00 26,90") associando-as ao item anterior; extrai valor a pagar, quantidade de itens, forma de pagamento e final do cartão. **O texto bruto é descartado** — só os campos estruturados são guardados, sem CPF.
6. **Conferência e autocorreção:**
   - o **total do item nunca é alterado** (campo mais confiável);
   - quantidade × unitário = total — corrige o unitário ou a quantidade trocando dígitos tipicamente confundidos pelo OCR (9↔5, 3↔8 etc.);
   - quantidade deduzida quando não lida (total ÷ unitário);
   - soma dos itens − descontos = total da nota; a diferença aponta itens faltantes ("falta 1 item de R$ 18,99");
   - quantidade de itens impressa = itens lidos; "Você economizou" = soma dos descontos; bruto − desconto = líquido em cada item;
   - EAN, CNPJ e chave de acesso validados pelos dígitos verificadores.
7. **Processamento assíncrono:** o usuário fotografa e segue; recebe notificação quando a nota estiver pronta para revisão.
8. **Revisão:** a tela de revisão é a mesma onde o usuário atribui itens ao outro membro; linhas duvidosas aparecem destacadas.

#### Nota longa: várias fotos (MVP)
A compra do mês gera um cupom que não cabe em uma foto. A **câmera fica dentro do app**: a pessoa não tira foto na galeria para depois anexar.

1. Toca em **"Nota longa"** e a câmera abre.
2. Enquadra o topo e fotografa; a câmera **continua aberta**.
3. O **final da foto anterior aparece transparente no alto da tela**; ela desce o celular até encaixar e fotografa de novo.
4. No fim, toca em **"Concluir"**: tudo é enviado junto, como **uma nota só**.

- A avaliação de qualidade roda em cada foto; dá para **refazer só a que saiu ruim**, antes de concluir.
- Sem internet, as fotos esperam na fila do celular (passo 1 do pipeline).
- Os trechos são unidos pelo **número do item impresso no cupom** (ou, sem numeração, pelas linhas repetidas). Se faltar um trecho, a revisão avisa ("faltam os itens 31 a 34").
- **Depois do MVP — disparo automático:** a pessoa só desliza o celular e o app fotografa quando a imagem está parada e nítida.
- **A validar (P13):** a resolução que a câmera dentro do PWA entrega, principalmente no iPhone.

**Vídeo do cupom — não adotado.** Teste em 20/12/2026: vídeo de 7,8 s (478 × 850), cerca de 80 itens. O OCR rápido, nos 39 quadros mais nítidos, não montou nenhum item; o pesado, em 2 quadros, leu só pedaços do início. Causas: resolução baixa e movimento rápido. Vídeo em resolução original e gravado devagar não foi testado.

#### Contas sem nota fiscal (restaurante, bar, lanchonete)
Motivadas por uma conta de restaurante real (6 itens, subtotal R$ 131,00, serviço R$ 13,10, total R$ 144,10), sem CNPJ, chave de acesso nem QR Code.

- **São aceitas normalmente:** a falta de CNPJ, chave ou QR Code não é erro. O nome da loja vem do cabeçalho; as conferências possíveis são soma dos itens = subtotal e subtotal + serviço = total.
- **Conta paga:** o app sempre assume que sim e não pergunta — despesa lançada é despesa paga.
- **Taxa de serviço:** se estiver impressa, entra **incluída por padrão**, em linha própria, removível com um toque na revisão (o total se ajusta). Se não estiver impressa, o app não a inventa, mas permite adicionar. É **rateada na proporção do consumo de cada um** (quem consumiu R$ 50,00 assume R$ 5,00 de uma taxa de 10%); a parte do outro segue o fluxo de confirmação (4) e pode ser contestada sozinha.
- **Mesma compra fotografada duas vezes:** a conta e o comprovante da maquininha, ou duas fotos do mesmo cupom. Caso real: conta de R$ 144,10 às 19:46 ("Meu Dog Favorito") e comprovante de débito de R$ 144,10 às 20:25 ("Hot Dog Prensado") — mesmo valor, horário e nome diferentes. Por isso:
  - **sinal forte:** mesmo valor, no mesmo dia, com até **6 horas** de diferença (valor em configuração);
  - **sinais de apoio:** mesmo CNPJ, mesma cidade, mesmos itens, quando os dois documentos os tiverem;
  - **o nome da loja não conta** — conta e maquininha usam nomes diferentes;
  - compara com as notas e despesas do lar; com chave de acesso, a duplicata continua sendo recusada pelo banco (e já no PWA, se o QR foi lido).

  Na **revisão**, depois do OCR, o app avisa — "Parece a mesma compra de Meu Dog Favorito, 16/12, R$ 144,10" — e o usuário escolhe: **"É a mesma compra"** (nada é lançado de novo; o que a foto nova traz e faltava, como a forma de pagamento, completa a outra) ou **"São compras diferentes"** (lança normalmente). **Nunca bloqueia:** dois gastos iguais no mesmo dia podem ser legítimos. Não dá para avisar antes do envio: sem o OCR, o celular não sabe o valor.
- **Comprovante da maquininha** (via do cliente): terceiro tipo de documento. Não tem itens, mas traz loja, CNPJ, valor, data/hora, forma de pagamento e final do cartão. **Sozinho**, vira uma despesa de um item, com a fonte já sugerida; **junto de uma conta**, cai no aviso acima e só completa a forma de pagamento. Teste com 2 comprovantes (17/12/2026): todos os campos certos em todos os motores, ~3–5 s no motor rápido.
- **Leitura:** linhas sem preço fora da lista de itens (ex.: quadro "LEVAR BEBIDA", que repete as bebidas) são ignoradas; observações ("** sem ervilha") não são itens; a descrição pode ocupar duas linhas.

**Forma de pagamento (vale para qualquer nota):** vem pré-selecionada e **em destaque** na revisão, com o efeito à vista ("Débito Caixa · conta em dezembro"), porque trocar débito por crédito pode mudar o mês da despesa (3.7). Ordem da sugestão: a impressa no cupom → a última usada por quem lança naquele estabelecimento → a que essa pessoa mais usa.

#### Recomendação de uso
Fotografar **logo após a compra** (no caixa ou no carro), antes de o papel térmico desbotar.

### 9.2 Fatura do cartão (Caixa)
- **Pendente:** verificar quais formatos a Caixa disponibiliza (PDF, CSV, OFX).
- CSV/OFX: importação simples. PDF: viável, porém frágil (depende do layout).
- Médio prazo: **Open Finance** via agregador, cobrindo qualquer banco.

### 9.3 PWA
- Câmera, captura de foto e leitura de QR Code funcionam no navegador.
- **Notificações push:** Android e iPhone (iOS 16.4+), sendo que no iPhone o PWA precisa estar **instalado na tela inicial**.
- Fallback: notificações dentro do app e por e-mail.
- **Sem internet:** o app abre e fotografa sem conexão (telas guardadas pelo service worker); as fotos esperam numa fila no celular (9.1, passo 1).
- **Lançamento manual sem internet (MVP):** ex.: restaurante sem nota, sem sinal. O lançamento vai para a mesma fila de envio ("salvo — será enviado quando houver conexão") e aparece na lista como "aguardando envio". O formulário usa os dados do lar guardados no celular (membros, fontes, categorias, divisão). No envio, o servidor aplica as regras de sempre — competência pela **data da compra**, fluxo de confirmação; se o mês já tiver fechado, vira **lançamento atrasado** (6). Se algo mudou nesse meio-tempo (ex.: cartão desativado), o lançamento vai para **"precisa da sua atenção"** para corrigir e reenviar. O outro membro só é avisado quando o lançamento chega ao servidor.
- **O que funciona sem internet:** só **criar** (fotografar, lançar manualmente) e **consultar** a última versão salva ("atualizado às 14:32"). Confirmar, contestar, negociar, editar, acertar e fechar o mês **exigem conexão**, porque alteram registros que o outro membro também pode estar alterando — criar um registro novo não conflita com ninguém.

### 9.4 Lançamento por voz — pós-MVP
**Ideia:** lançar uma despesa falando, ex.: *"paguei 87 e 50 de gasolina no cartão Caixa, divide meio a meio"*. A frase é interpretada e vira uma **tela de confirmação pré-preenchida** (valor, descrição, fonte de pagamento, divisão), nunca um lançamento direto.

**Uso indicado:** despesas sem cupom ou de um item só (combustível, feira, Pix, almoço). Para cupons longos, a **foto + OCR (9.1) continua sendo o caminho**: ditar dezenas de itens é lento e propenso a erro. Voz e foto se complementam.

**Viabilidade sem serviço pago:**

| Etapa | Opção | Observações |
|---|---|---|
| Voz → texto | Microfone do teclado do celular (Gboard / iOS) | Zero custo e zero código: o usuário dita em um campo de texto |
| Voz → texto | Whisper self-hosted (faster-whisper / whisper.cpp) | Bom em pt-BR; roda como worker na mesma fila do OCR; disputa CPU com ele — medir |
| Voz → texto | Web Speech API do navegador | Descartada como base: envia o áudio ao Google/Apple, ausente no Firefox, instável em PWA no iOS |
| Voz → texto | Whisper no próprio celular (transformers.js/WebGPU) | Descartada por ora: download pesado do modelo e lento em celulares médios |
| Texto → despesa | Parser por regras (valores, fontes de pagamento cadastradas, expressões como "meio a meio", "é tudo dela", "cortesia") | Resolve frases curtas, custo zero |
| Texto → despesa | LLM pequeno self-hosted (ex.: Qwen 3B–7B via llama.cpp/Ollama) gerando JSON | Entende frases livres; consome RAM/CPU do servidor — só se as regras ficarem limitadas |

**Evolução proposta:**
1. Campo de **lançamento rápido** em texto livre + parser por regras; o usuário usa o ditado do teclado.
2. Botão de gravar no app com **faster-whisper** no worker.
3. LLM pequeno local para interpretar a frase, se necessário.

**Arquitetura:** a transcrição será um **serviço separado** (voz-api + worker-voz), independente do OCR e do app, para poder trocar de hospedagem ou escalar sozinho. A interpretação da frase é regra de negócio e fica no app. Detalhes em [arquitetura, 4.8](arquitetura.md).

---

## 10. SaaS — cuidados desde o início
- **Multi-inquilino:** todo dado pertence a um lar, com isolamento rígido.
- **LGPD:** dados financeiros são sensíveis — consentimento, exportação e exclusão de dados, criptografia em trânsito e em repouso.
- **Monetização (futuro):** freemium (ex.: limite de notas escaneadas/mês) e plano pago (Open Finance, relatórios avançados, histórico ilimitado).

---

## 11. Fases

### Fase 0 — spike de viabilidade
- ✅ Consulta na SEF/SC: inviável (captcha) — ver 9.1.
- ✅ Foto + OCR: viável com 1 nota em pior caso — ver 9.1.
- ✅ Segunda amostra (nota recente, com descontos): 100% dos valores e conferências — ver 9.1, spike 2.
- ⏳ Validar o OCR com mais amostras (outros tipos de estabelecimento: farmácia, padaria, posto).

### MVP — resolver a dor principal
- Lar, convite, autenticação
- **Importação de notas por foto + OCR, com QR Code e conferência de totais (UC1)** — principal diferencial do produto; fotografar funciona **sem internet** (fila de envio no celular)
- **Nota longa** em várias fotos, com a câmera dentro do app e botão manual (9.1)
- Contas sem nota fiscal e comprovantes de maquininha, com taxa de serviço rateada e aviso de mesma compra fotografada duas vezes (9.1)
- Fontes de pagamento (com fechamento/vencimento de cartão), sugeridas na revisão da nota
- Lançamento manual com quem pagou, de quem é e valor cobrado — também **sem internet** (fila de envio, 9.3)
- Consulta sem internet (somente leitura, última versão salva)
- Fluxo de confirmação, contestação e negociação, com notificações
- Saldo acumulado, acerto (com confirmação), perdão e cortesia
- Fechamento do mês e lançamento atrasado
- Contas fixas com onboarding pré-configurado; renda
- Relatórios mensais simples (provisório × oficial)

### Fase 2 — automação
- Importação da fatura Caixa
- Conciliação nota × fatura
- Regras por categoria e sugestões automáticas
- Lançamento por voz / texto livre (9.4)

### Fase 3 — SaaS
- Open Finance
- Bookmarklet como forma alternativa de importação (se fizer sentido)
- Planos e cobrança
- Relatórios por produto e histórico de preços
- Orçamentos e metas por categoria

### Fora do escopo (por enquanto)
- **Compras parceladas**
- Investimentos
- Contas ou cartões conjuntos
- NF-e modelo 55

---

## 12. Pendências

| # | Pendência | Quando |
|---|---|---|
| P1 | Formatos de exportação da fatura do cartão Caixa | Antes da Fase 2 |
| P2 | ~~Spike de viabilidade da NFC-e na SEF/SC~~ — concluído: portal com captcha; decisão por foto + OCR (9.1) | ✅ Concluído |
| P5 | Validar o OCR com mais amostras — **2 de ~5 feitas** (supermercado degradado e supermercado recente com descontos); a 3ª, uma **conta de restaurante** sem nota fiscal, foi analisada só visualmente — falta rodar o OCR; faltam também farmácia, padaria, posto e uma foto em resolução original (para o QR Code) | Fase 0 — antes do MVP |
| P6 | Melhorar descrições dos itens: correção de trocas típicas (0→O, 1→I, U↔V) e busca do nome pelo EAN. Open Food Facts cobriu **~40%** dos EANs testados (spike 2) → complementar com um **catálogo próprio por EAN**, alimentado pelas descrições revisadas pelos usuários (dado de produto, não pessoal) | MVP |
| P7 | Tempo de processamento do OCR (~100 s em CPU local): medir no servidor Linux. **Spike 2:** nota em bom estado sai certa em ~5 s com o motor rápido e sem ampliação → adotar **OCR em cascata** (9.1, passo 4) e medir quantas notas caem no modelo pesado. **Custo estimado** (arquitetura, 7.3): ~10–15 s por nota legível na VPS, ~1 h de CPU/mês para 300 notas; o risco é o caminho pesado com ampliação 2× (218 s local) estourar o tempo máximo do job — medir os dois caminhos na VPS antes de fixar F16/F18 | Antes da escolha de infraestrutura |
| P8 | **Melhoria importante:** converter o modelo português do PaddleOCR para ONNX (paddle2onnx) e rodá-lo no RapidOCR/ONNX Runtime, buscando a precisão do modelo português (22/23) com tempo próximo do modelo rápido (~8 s). Comparativo de referência no item 9.1 | Após o MVP estar rodando |
| P11 | Calibrar os limites da **avaliação de qualidade da foto** (9.1, passo 1) com as amostras da P5 e, depois, com os dados reais (`nota.qualidade_captura`). Teste inicial com 2 fotos: a medida de nitidez sozinha engana (a foto com sombra pontuou mais); a de sombra separou bem as duas. **Teste com 2 comprovantes (17/12/2026): a medida de sombra deu alarme falso** (137 e 151, acima da foto ruim do spike 1) com OCR perfeito, porque incluiu o fundo escuro da mesa → medir só depois de recortar o papel | Antes do MVP (calibração inicial); revisar com uso real |
| P12 | Validar a **fila de envio sem internet** em aparelhos reais: envio automático no Android (Background Sync), envio ao abrir no iPhone, limpeza de dados do Safari com o PWA instalado e não instalado, queda no meio do envio; lançamento manual offline com fonte desativada e mês fechado durante a espera | Antes do MVP |
| P13 | Validar o **modo "nota longa"** (9.1): resolução da câmera dentro do PWA em Android e iPhone; união dos trechos com 4–5 fotos originais de uma mesma compra do mês; tempo de processamento com várias fotos. A nota testada também trouxe dois casos **a decidir**: pagamento com **dois cartões** (hoje há uma fonte por despesa) e linhas **"Desconto:"** entre os itens | Antes do MVP |
| P10 | Leitura do QR Code **ao vivo no PWA** (BarcodeDetector no Chrome/Android; biblioteca zxing em WebAssembly no iPhone): validar em aparelhos reais e com cupons longos | Antes do MVP |
| P9 | Spike de lançamento por voz (9.4): 5–10 áudios reais, faster-whisper `small` × `medium` no servidor — tempo, precisão da transcrição e da extração (valor, fonte, divisão) | Após o MVP estar rodando |
| P3 | Comportamento de compras parceladas | Quando o recurso entrar no escopo |
| P4 | Definir o "algo importante" bloqueado por pendências além dos relatórios, se surgir ideia melhor | Aberto |

---

## 13. Próximos passos
1. Concluir a Fase 0: validar o OCR com mais fotos (P5) — 2 amostras feitas.
2. Modelo de dados — em andamento: [modelo-de-dados.md](modelo-de-dados.md).
3. Arquitetura e escolha de stack.
4. Planejamento do MVP (backlog).
