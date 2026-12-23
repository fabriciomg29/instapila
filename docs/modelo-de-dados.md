# InstaPila — Modelo de Dados

> Versão 0.11 · 20/12/2026 · Status: questões Q1–Q11 respondidas (seção 12); Q1 revista — espaço pessoal + vários lares por usuário; fontes de pagamento e renda pertencem ao usuário, não ao lar (Q10); contas sem nota fiscal e taxa de serviço (`nota.tipo_documento`, `item.tipo = servico`); comprovante de maquininha e mesma compra fotografada duas vezes (`nota.mesma_compra_de`, Q11); ajustes do spike 2 de OCR; avaliação de qualidade da foto (`nota.qualidade_captura`); várias fotos por nota no MVP (Q5 revista); envio sem internet (`nota.id_cliente`, `capturada_em`, `despesa.id_cliente`, `criada_no_aparelho_em`); pronto para revisão final
> Complementa a [proposta do sistema](proposta.md) (regras de negócio) e a [arquitetura](arquitetura.md) (fila, serviços, observabilidade).

---

## 1. Convenções

| Tema | Decisão | Motivo |
|---|---|---|
| Banco | **PostgreSQL 18** | Tem `uuidv7()` nativo; fila com `SKIP LOCKED` e `LISTEN/NOTIFY` (arquitetura, 6) |
| Identificadores | **UUID v7** em todas as tabelas | Ordenado no tempo (bom para índices), não expõe volume nem sequência ao usuário |
| Dinheiro | **`bigint` em centavos** | Nunca `float`. Só BRL. Em TypeScript cabe com folga em `number` |
| Quantidade | `numeric(10,3)` | Itens por peso (1,235 kg) |
| Instantes | `timestamptz`, gravados em UTC | — |
| Datas de negócio | `date` (data da compra, vencimento) | Sem hora: evita "compra do dia 31 virou dia 1" |
| Mês de competência | `date` com **dia 1** (ex.: `2026-12-01`) | Ordena, compara e indexa melhor que texto |
| Fuso horário | **`America/Sao_Paulo`** por lar, usado para calcular datas e competência | O servidor fica na Europa (A4): "hoje" e "mês atual" **nunca** podem vir do relógio do servidor |
| Nomes | `snake_case`, singular, em português (`despesa`, `item`) | Igual ao vocabulário da proposta |
| Exclusão | **Nada financeiro é apagado** — estados `cancelada` / `recusada` | Auditoria e mês fechado imutável |
| Concorrência | Coluna **`versao`** (trava otimista) em `despesa` e `item` | Os dois membros podem editar a mesma nota ao mesmo tempo |

### 1.1 Isolamento entre lares no próprio banco
Além do filtro por lar nos services (arquitetura, 4.4), o banco **impede** referências cruzadas:

- toda tabela de dados do lar tem `lar_id`; **exceções:** `fonte_pagamento` e `renda`, que são **da pessoa** (`usuario_id`), não do lar (Q10);
- as tabelas-pai têm `unique (lar_id, id)`;
- as chaves estrangeiras são **compostas**: `foreign key (lar_id, despesa_id) references despesa (lar_id, id)`.

Assim, um bug no código não consegue ligar um item de um lar a uma despesa de outro — o banco recusa. **Row-Level Security** (RLS) fica como camada extra a avaliar depois (Q7).

### 1.2 O que o banco garante e o que fica no sistema
**Regra de negócio que pode mudar fica no sistema (services), não no banco.** O banco garante só o que é estrutural e não muda com o produto:

| No banco | No sistema (services) |
|---|---|
| Tipos, obrigatoriedade, chaves estrangeiras | Quem pode lançar o quê (ex.: autor = pagador, Q2) |
| Isolamento entre lares (FKs compostas, 1.1) | Um espaço pessoal por usuário; limite de lares por usuário, se houver (Q1) |
| Unicidades que garantem idempotência (job único por nota, conta prevista única por mês, chave de acesso única) | Pagador = dono da fonte |
| Invariantes matemáticas dos valores (centavos ≥ 0, `valor_cobrado ≤ valor_parte`, colunas calculadas) | Fluxo de estados, rodadas de contestação, aprovações |
| Imutabilidade de `evento` e de mês fechado (defesa extra) | Visibilidade de dados entre membros (ex.: renda, Q4) |

Assim, mudar uma regra de produto é mudar código e testes, sem migração de banco.

### 1.3 Estado + histórico (e não event sourcing)
- As tabelas guardam o **estado atual** (simples de consultar e de relatar).
- Toda mudança relevante grava também um registro **imutável** em `evento` (seção 9), na mesma transação.
- Event sourcing completo foi descartado: complexidade alta para o ganho deste projeto.

---

## 2. Visão geral

| Grupo | Tabelas |
|---|---|
| Identidade e lar | `usuario`, `lar`, `membro`, `convite` |
| Configuração | `fonte_pagamento`, `categoria`, `regra_divisao`, `regra_divisao_parte` |
| Despesas | `estabelecimento`, `despesa`, `item`, `item_parte` |
| Importação por foto | `nota`, `nota_foto`, `job` |
| Confirmação e negociação | `negociacao`, `negociacao_proposta`, `negociacao_mensagem`, `negociacao_confirmacao` |
| Aprovações | `aprovacao`, `aprovacao_voto` |
| Saldo e mês | `acerto`, `perdao`, `mes` |
| Contas fixas e renda | `conta_fixa_catalogo`, `conta_fixa`, `conta_fixa_divisao`, `conta_prevista`, `renda` |
| Notificações | `push_inscricao`, `notificacao` |
| Auditoria | `evento` |
| Fase 2 (esboço) | `fatura`, `fatura_lancamento` |

```mermaid
erDiagram
    USUARIO ||--o{ MEMBRO : participa
    LAR ||--o{ MEMBRO : tem
    LAR ||--o{ CONVITE : envia
    USUARIO ||--o{ FONTE_PAGAMENTO : "é dono"
    LAR ||--o{ CATEGORIA : personaliza
    LAR ||--o{ DESPESA : registra
    FONTE_PAGAMENTO ||--o{ DESPESA : paga
    MEMBRO ||--o{ DESPESA : "pagou"
    ESTABELECIMENTO |o--o{ DESPESA : "onde"
    DESPESA ||--|{ ITEM : contém
    ITEM ||--o{ ITEM_PARTE : "dividido em"
    MEMBRO ||--o{ ITEM_PARTE : "deve"
    NOTA |o--o| DESPESA : origina
    NOTA ||--|{ NOTA_FOTO : tem
    NOTA ||--o{ JOB : processa
    ITEM_PARTE }o--o| NEGOCIACAO : "em disputa"
    NEGOCIACAO ||--o{ NEGOCIACAO_PROPOSTA : tem
    NEGOCIACAO ||--o{ NEGOCIACAO_MENSAGEM : tem
    LAR ||--o{ ACERTO : registra
    LAR ||--o{ PERDAO : registra
    LAR ||--o{ MES : fecha
    LAR ||--o{ CONTA_FIXA : configura
    CONTA_FIXA ||--o{ CONTA_PREVISTA : gera
    CONTA_PREVISTA |o--o| DESPESA : "paga por"
    USUARIO ||--o{ RENDA : recebe
    LAR ||--o{ EVENTO : audita
```

---

## 3. Identidade e lar

### `usuario`
Pessoa com login. **Não pertence a um lar** — a ligação é por `membro`. **Um usuário participa de vários lares** (Q1): o seu **espaço pessoal**, criado automaticamente no cadastro, e quantos lares compartilhados quiser. A estrutura N:N já existia; a regra fica no sistema.

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `email` | text | único; vem do Google |
| `nome` | text | |
| `avatar_url` | text | opcional |
| `criado_em` | timestamptz | |
| `anonimizado_em` | timestamptz | preenchido na exclusão de conta (seção 11) |

As tabelas de sessão e conta do OAuth (Google) são criadas pela biblioteca de autenticação escolhida (A7); `usuario` é a tabela dela ou ligada a ela 1:1.

### `lar`
| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `nome` | text | |
| `fuso_horario` | text | padrão `America/Sao_Paulo` |
| `modo_divisao` | enum | `livre` (padrão) · `total` (proposta, 3.6) |
| `pessoal` | boolean | `true` = **espaço pessoal** de um usuário: um único membro, não aceita convites. Um por usuário (regra do sistema, Q1) |
| `criado_em` | timestamptz | |

### `membro`
Ligação usuário ↔ lar. É o `membro` (e não o `usuario`) que aparece em despesas, partes e acertos.

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK; `unique (lar_id, id)` |
| `lar_id` | uuid | FK |
| `usuario_id` | uuid | FK; `unique (lar_id, usuario_id)` |
| `apelido` | text | nome exibido no lar |
| `status` | enum | `ativo` · `saiu` |
| `entrou_em`, `saiu_em` | timestamptz | |

Todos os membros têm os **mesmos poderes** (proposta, 4.3) — não há coluna de papel.

### `convite`
| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `lar_id` | uuid | FK |
| `email` | text | e-mail convidado |
| `convidado_por` | uuid | FK `membro` |
| `token_hash` | text | só o hash do link é guardado |
| `expira_em` | timestamptz | ex.: 7 dias |
| `aceito_em` | timestamptz | ao entrar com a conta Google desse e-mail (arquitetura, 4.6) |

---

## 4. Configuração

### `fonte_pagamento`
| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `usuario_id` | uuid | FK `usuario` — **um único dono** (proposta, 3.2). **Sem `lar_id`:** a fonte é da pessoa (Q10) |
| `tipo` | enum | `credito` · `debito` · `pix` · `dinheiro` · `boleto` |
| `nome` | text | ex.: "Caixa Elo" |
| `final_cartao` | char(4) | opcional |
| `dia_fechamento`, `dia_vencimento` | smallint | **obrigatórios se `tipo = credito`**, 1–31 (check) |
| `ativa` | boolean | desativar em vez de apagar |

Cada **usuário** recebe automaticamente uma fonte `dinheiro` e uma `pix` ao se cadastrar — assim **toda despesa tem fonte** e, portanto, um pagador.

**Por que da pessoa e não do lar (Q10):** o cartão é de quem o tem, não do grupo. Como o usuário pode participar de mais de um lar (Q1), o mesmo cartão paga o mercado da casa e o jantar da viagem — com fechamento e vencimento únicos, e uma fatura só (seção 13). Ligar a fonte ao lar obrigaria a duplicá-la por grupo ou a migrar dados depois.

- **Integridade:** `despesa.fonte_id` passa a ser FK simples (a fonte não tem `lar_id`, então não entra nas FKs compostas da 1.1). A regra **"o usuário do pagador é o dono da fonte"** já era do sistema (1.2) e continua nos services, com teste automatizado.
- **Visibilidade:** a lista de fontes é visível **só para o dono**. Os outros membros veem apenas o nome e o tipo da fonte usada em cada despesa do grupo ("pago no cartão Caixa"), nunca o final do cartão nem as demais fontes.
- **Desativar** uma fonte vale em todos os grupos; despesas antigas continuam apontando para ela.

### `categoria`
| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `lar_id` | uuid | **nulo = categoria padrão do sistema**; preenchido = criada pelo lar |
| `nome`, `icone` | text | |
| `pai_id` | uuid | opcional (ex.: Mercado › Hortifruti) |

### `regra_divisao` e `regra_divisao_parte`
Regra usada no modo `total` e, na Fase 2, nas regras por categoria.

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `lar_id` | uuid | FK |
| `categoria_id` | uuid | **nulo = regra padrão do lar**; preenchido = regra da categoria (Fase 2) |
| `tipo` | enum | `igual` · `proporcional_renda` · `percentual` · `quem_pagou` |

`regra_divisao_parte (regra_id, membro_id, percentual numeric(5,2))` — usado só no tipo `percentual`; soma = 100 (validado no service).

---

## 5. Despesas

### 5.1 Como os valores se encaixam (proposta, 3.4)

```
despesa  (quem pagou, fonte, competência, total)
 └── item  (valor real)
      └── item_parte — uma linha por OUTRO membro com parte no item
            valor_parte   = quanto do consumo é dele
            valor_cobrado = quanto o pagador decidiu cobrar
            cortesia      = valor_parte − valor_cobrado   (coluna calculada)
```

- **Parte do próprio pagador** = `valor_real − Σ valor_parte` — não é gravada, é derivada.
- **Item sem `item_parte`** = 100% de quem pagou (atribuição padrão, proposta 3.5) → nada a confirmar.
- Funciona para N membros: cada membro com parte tem sua própria linha e **seu próprio status de confirmação**.

### `estabelecimento`
**Global** (não pertence a um lar): os dados do CNPJ são públicos, e um catálogo único evita duplicar o mesmo mercado em cada lar.

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `cnpj` | char(14) | único, opcional |
| `nome`, `cidade`, `uf` | text | |

Despesa sem CNPJ (lançamento manual) usa só o texto livre `despesa.descricao`.

### `despesa`
| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK; `unique (lar_id, id)` |
| `lar_id` | uuid | FK |
| `autor_id` | uuid | FK `membro` — quem lançou; **regra do sistema: autor = pagador** (Q2). Coluna separada para a regra poder mudar sem migração |
| `pagador_id` | uuid | FK `membro` — **sempre o dono da fonte** (regra do sistema) |
| `fonte_id` | uuid | FK `fonte_pagamento` |
| `origem` | enum | `manual` · `nota_foto` · `conta_fixa` · `voz` (pós-MVP) · `fatura` (Fase 2) |
| `id_cliente` | uuid | gerado no celular para lançamentos manuais; **`unique (autor_id, id_cliente)`** — reenviar da fila offline devolve a mesma despesa (arquitetura, 5.2). Nulo quando criada pelo servidor |
| `criada_no_aparelho_em` | timestamptz | quando foi lançada no celular (pode ser antes de `criado_em`, se ficou na fila sem internet) |
| `descricao` | text | ex.: "Gasolina", ou nome da loja |
| `estabelecimento_id` | uuid | opcional |
| `categoria_id` | uuid | categoria padrão dos itens |
| `data_compra` | date | data real da compra |
| `competencia` | date | mês em que conta (dia 1) — **calculado e gravado na criação** |
| `competencia_natural` | date | mês que seria pela regra; **difere de `competencia` só em lançamento atrasado** |
| `valor_total` | bigint | centavos; = Σ `item.valor_real` (invariante) |
| `status` | enum | `ativa` · `aguardando_aprovacao` (atrasado) · `recusada` · `cancelada` |
| `versao` | int | trava otimista |
| `criado_em`, `atualizado_em` | timestamptz | |

**Competência gravada, não recalculada:** se o banco mudar o dia de fechamento do cartão, as compras antigas **não mudam de mês**.

Regra de cálculo (proposta, 3.7), no fuso do lar:
- débito, Pix, dinheiro, boleto: mês de `data_compra`;
- crédito: mês do **vencimento da fatura** em que a compra cai, pelo `dia_fechamento` da fonte.

### `item`
| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK; `unique (lar_id, id)` |
| `lar_id`, `despesa_id` | uuid | FK composta |
| `ordem` | smallint | posição na nota |
| `descricao` | text | editável na revisão |
| `ean` | text | opcional (OCR) |
| `quantidade` | numeric(10,3) | padrão 1 |
| `unidade` | text | `UN`, `KG`… |
| `valor_unitario` | bigint | opcional |
| `valor_bruto` | bigint | total impresso na linha |
| `desconto` | bigint | descontos ligados ao item (ex.: "Desconto Clube"), ≥ 0 |
| `valor_real` | bigint | **calculada**: `valor_bruto − desconto` |
| `categoria_id` | uuid | herda da despesa se nulo |
| `tipo` | enum | `produto` · `servico` (taxa de serviço) · `ajuste` |
| `ocr_indice` | smallint | linha correspondente no resultado do OCR (nulo se manual) |
| `editado_na_revisao` | boolean | alimenta a métrica de qualidade do OCR (arquitetura, 11.4) |
| `versao` | int | trava otimista |

**Item `ajuste`:** quando a soma dos itens não bate com o total da nota (item que o OCR não leu), a diferença vira um item de ajuste explícito ("Item não identificado — R$ 18,99"), editável. Assim a invariante `valor_total = Σ valor_real` sempre vale.

**Item `servico`:** a taxa de serviço é um item próprio, incluído em `valor_total`; removê-la na revisão ajusta o total. Para cada devedor, o service calcula na revisão `valor_parte = taxa × (Σ valor_parte dele nos produtos ÷ Σ valor_real dos produtos)`, arredondado para baixo — o centavo restante fica com quem pagou. Por ter `item_parte` própria, pode ser contestada sozinha. O rateio é regra do sistema (1.2).

### `item_parte`
| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK; `unique (lar_id, id)` |
| `lar_id`, `item_id` | uuid | FK composta |
| `devedor_id` | uuid | FK `membro`; ≠ `despesa.pagador_id`; `unique (item_id, devedor_id)` |
| `valor_parte` | bigint | `0 ≤ valor_parte` e Σ por item `≤ item.valor_real` |
| `valor_cobrado` | bigint | `0 ≤ valor_cobrado ≤ valor_parte` (check) |
| `cortesia` | bigint | **calculada**: `valor_parte − valor_cobrado` |
| `status` | enum | ver 5.2 |
| `contestacoes` | smallint | quantas vezes foi contestada |
| `negociacao_id` | uuid | preenchido em negociação |
| `atualizado_em` | timestamptz | |

**Arredondamento:** dividir R$ 10,01 em 50/50 gera R$ 5,00 + R$ 5,01; o **centavo restante fica com quem pagou** (ele cobra o menor valor).

### 5.2 Estados de `item_parte` (proposta, 4.2)

```mermaid
stateDiagram-v2
    [*] --> aguardando: pagador atribui parte ao outro
    aguardando --> confirmado: devedor confirma
    aguardando --> em_revisao: devedor contesta (contestacoes 1 ou 2)
    em_revisao --> aguardando: autor ajusta e reenvia
    aguardando --> em_negociacao: 3ª contestação
    em_negociacao --> acordado: propostas iguais + todos confirmam
    aguardando --> confirmado: pagador REDUZ a cobrança
    em_revisao --> confirmado: pagador REDUZ a cobrança
    em_negociacao --> confirmado: pagador REDUZ ao valor proposto pelo devedor
    confirmado --> aguardando: pagador AUMENTA a cobrança
    confirmado --> cancelada: despesa cancelada
    acordado --> [*]
```

Regras derivadas da proposta:
- **Reduzir a cobrança nunca precisa de acordo** (proposta, 4.1) → a parte vai direto para `confirmado`: o devedor não tem do que discordar quando passa a pagar menos.
- **Aumentar** a cobrança de uma parte já confirmada volta para `aguardando`.
- Entram no saldo só `confirmado` e `acordado` (proposta, 3.8).
- O status da **despesa** para a interface ("2 itens aguardando") é **derivado** das partes, não gravado.

---

## 6. Importação por foto (OCR)

### `nota`
Representa o **processo de importação**; a despesa só nasce quando o usuário termina a revisão.

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `lar_id` | uuid | FK |
| `criado_por` | uuid | FK `membro` |
| `status` | enum | ver diagrama abaixo |
| `chave_acesso` | char(44) | do QR Code (lido ao vivo no PWA ou na foto) ou dos 44 dígitos impressos, **só com dígito verificador válido**; **`unique (lar_id, chave_acesso)`** — impede importar o mesmo cupom duas vezes. Lida no PWA, permite recusar a duplicata **antes do upload** |
| `tipo_documento` | enum | `nota_fiscal` · `conta` (sem valor fiscal, ex.: restaurante) · `comprovante` (via do cliente da maquininha, sem itens); preenchido com o resultado do OCR |
| `mesma_compra_de` | uuid | FK `nota`, opcional: preenchido quando o usuário responde "é a mesma compra" ao aviso; esta nota vai para `descartada` e completa a outra. Alimenta a métrica de quantas fotos repetidas chegam |
| `origem_chave` | enum | `qr_pwa` · `qr_foto` · `texto`; nulo se não houver chave |
| `id_cliente` | uuid | gerado no celular ao tirar a foto; **`unique (criado_por, id_cliente)`** — repetir o envio da fila offline devolve a mesma nota (arquitetura, 5.2) |
| `capturada_em` | timestamptz | quando a foto foi tirada (pode ser bem antes de `criado_em`, se ficou na fila sem internet) |
| `qualidade_captura` | jsonb | medidas da avaliação no PWA (resolução, sombra, exposição, enquadramento, QR lido) e se o usuário escolheu "usar mesmo assim" (arquitetura, 5.1). Só números — calibra os limites (proposta, P11) |
| `resultado` | jsonb | cópia do JSON do OCR (arquitetura, 6.3), gravada pelo `jobs`. **Só campos estruturados** — nunca texto bruto, CPF ou número de cartão (arquitetura, C21) |
| `despesa_id` | uuid | preenchido ao lançar |
| `criado_em` | timestamptz | |

```mermaid
stateDiagram-v2
    [*] --> aguardando_foto: Next cria e emite token
    aguardando_foto --> na_fila: ocr-api recebe a foto
    aguardando_foto --> descartada: sem upload em 1 h (C15)
    na_fila --> processando: worker pega o job
    processando --> pronta_revisao: OCR concluído
    processando --> na_fila: falha com tentativas restantes
    processando --> falhou: tentativas esgotadas
    pronta_revisao --> lancada: usuário revisa e lança
    pronta_revisao --> descartada: usuário desiste
    falhou --> [*]: usuário lança manualmente ou tenta outra foto
```

**Mesma compra fotografada duas vezes (sem chave):** o service compara o `resultado` com as notas e despesas do lar — **sinal forte:** mesmo valor no mesmo dia, com até 6 h de diferença; **apoio:** mesmo CNPJ, cidade ou itens; **o nome da loja não entra** (conta e maquininha usam nomes diferentes). Encontrou: **avisa, sem bloquear**. "É a mesma compra" → `mesma_compra_de` preenchido, nada lançado de novo; o que a nota nova traz e faltava (ex.: fonte de pagamento) completa a outra — se a despesa já foi lançada, como sugestão de alteração. Não há `unique` para isso: dois gastos iguais podem ser legítimos (proposta, 9.1).

**Comprovante sozinho:** vira despesa de **um item** (descrição = nome da loja), com a fonte sugerida pela forma de pagamento e final do cartão.

**Sugestão da fonte de pagamento:** derivada, não gravada — forma impressa no cupom → última fonte usada por quem lança no mesmo estabelecimento (ou mesma `descricao`, sem CNPJ) → fonte que essa pessoa mais usa (proposta, 9.1).

### `nota_foto`
| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `nota_id` | uuid | FK |
| `ordem` | smallint | cupons longos em várias fotos (proposta, 9.1, passo 1) |
| `caminho` | text | no volume de fotos (via interface de armazenamento, A10) |
| `bytes`, `largura`, `altura` | int | depois da normalização (arquitetura, 4.9) |
| `remover_em` | timestamptz | criação + 90 dias (C6) |
| `removida_em` | timestamptz | preenchido pelo `jobs` ao apagar o arquivo |

**Várias fotos por nota (Q5):** um token **por foto** e **um job por nota**, criado no "Concluir" (arquitetura, 5.3). As linhas de `nota_foto` são gravadas pelo `jobs` com os dados devolvidos pelo worker. `nota.qualidade_captura` guarda as medidas de cada foto.

### `job` — a fila (arquitetura, 6)
Única tabela em que ocr-api, worker-ocr e (pós-MVP) voz-api escrevem.

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `tipo` | enum | `ocr` · `voz` |
| `lar_id` | uuid | da claim do token — usado na cota de jobs pendentes por lar (arquitetura, F15) |
| `referencia_id` | uuid | `nota_id` (OCR) ou a entrada de voz; **`unique (tipo, referencia_id)`** = um job por nota; depois dele, nenhum token daquela nota é aceito |
| `status` | enum | `pendente` · `processando` · `concluido` · `falhou` |
| `tentativas` | smallint | máx. 3 |
| `disponivel_em` | timestamptz | intervalo crescente entre tentativas |
| `iniciado_em`, `concluido_em` | timestamptz | `iniciado_em` também detecta job travado (> 10 min) |
| `resultado` | jsonb | JSON do OCR ou texto transcrito |
| `erro` | text | última falha (sem dados pessoais) |
| `traceparent` | text | continuação do trace (arquitetura, 11.2) |
| `versao_contrato` | smallint | C16 |

Índice parcial para o worker: `(tipo, disponivel_em) where status = 'pendente'`.
**Retenção:** jobs concluídos são apagados após 90 dias (mesmo prazo das fotos); as métricas já foram para o banco `observabilidade`.

---

## 7. Negociação e aprovações

### `negociacao`
Aberta na 3ª contestação (5.2). Pode cobrir **um item ou vários itens da mesma despesa** (proposta, 4.4).

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `lar_id`, `despesa_id` | uuid | FK |
| `status` | enum | `aberta` · `acordada` |
| `versao_propostas` | int | incrementa a **cada nova proposta** |
| `aberta_em`, `fechada_em` | timestamptz | |
| `ultimo_lembrete_em` | timestamptz | lembretes do processo `jobs` |

### `negociacao_proposta` (imutável)
`(id, negociacao_id, item_parte_id, membro_id, valor, criado_em)` — a proposta vigente de cada pessoa é a **mais recente**. Nunca é atualizada nem apagada.

### `negociacao_mensagem` (imutável)
`(id, negociacao_id, autor_id, texto, criado_em)`.

### `negociacao_confirmacao`
`(negociacao_id, membro_id, versao_propostas, confirmado_em)`

- "Fechar acordo" só aparece quando as propostas vigentes são iguais.
- Uma confirmação vale **só se** `versao_propostas` = a versão atual da negociação → se alguém muda a proposta depois de concordar, a confirmação **perde a validade sozinha**, sem apagar nada (proposta, 4.4).
- Quando todos confirmaram a versão atual: `valor_cobrado` recebe o valor acordado, as partes vão para `acordado` e a negociação para `acordada`, na mesma transação.

### `aprovacao` e `aprovacao_voto`
Aprovação genérica por **todos os outros membros ativos**, usada em:
- **lançamento atrasado** (proposta, 6);
- **fechamento do mês** (proposta, 5.1, condição 3).

**Sem outros membros ativos** (espaço pessoal, ou lar em que só restou uma pessoa): a aprovação é **concedida automaticamente** — regra do sistema.

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `lar_id` | uuid | FK |
| `tipo` | enum | `lancamento_atrasado` · `fechamento_mes` |
| `referencia_id` | uuid | despesa ou mês |
| `solicitante_id` | uuid | FK `membro` |
| `status` | enum | `pendente` · `aprovada` · `recusada` |

`aprovacao_voto (aprovacao_id, membro_id, decisao, comentario, votado_em)` — `unique (aprovacao_id, membro_id)`.

**Lançamento atrasado:** a despesa nasce com `status = aguardando_aprovacao`, `competencia` = mês atual e `competencia_natural` = mês fechado. Enquanto não for aprovada, **não entra no saldo**. Aprovada, segue o fluxo normal de confirmação das partes.

---

## 8. Saldo, acerto, perdão e mês

### `acerto` (proposta, 5.2)
| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `lar_id` | uuid | FK |
| `pagador_id` | uuid | quem devia e pagou |
| `recebedor_id` | uuid | quem recebe e **confirma** |
| `valor` | bigint | > 0; parcial é permitido |
| `meio` | text | "Pix", "dinheiro"… |
| `data` | date | |
| `competencia` | date | mês em que foi registrado |
| `status` | enum | `aguardando_confirmacao` · `confirmado` · `recusado` |
| `confirmado_em` | timestamptz | |

### `perdao` (proposta, 5.3)
`(id, lar_id, credor_id, devedor_id, valor, competencia, motivo, criado_em)` — não precisa de confirmação (reduz a dívida de quem recebe). Aparece como **cortesia** nos relatórios.

### Saldo — calculado, não armazenado
Para cada par (A deve a B):

```
deve(A→B) = Σ item_parte.valor_cobrado   [devedor = A, despesa.pagador = B,
                                           status ∈ (confirmado, acordado),
                                           despesa.status = ativa]
          − Σ acerto.valor                [pagador = A, recebedor = B, status = confirmado]
          − Σ perdao.valor                [devedor = A, credor = B]

saldo do par = deve(A→B) − deve(B→A)      → positivo: A deve a B
```

- **Acumulado entre meses** por construção — basta não filtrar por competência (proposta, 3.8).
- **Por lar:** se as mesmas duas pessoas estão em dois lares (ex.: o casal e uma viagem com amigos), cada lar tem seu próprio saldo e fechamento; saldos de lares diferentes **não se compensam**.
- Com o volume previsto, calcular na hora é barato. Se ficar lento: tabela de saldo mantida na mesma transação, ou "foto" do saldo em cada mês fechado.

### `mes` (proposta, 5)
Uma linha por lar e competência, criada quando o mês tem o primeiro lançamento.

| Coluna | Tipo | Regras |
|---|---|---|
| `lar_id`, `competencia` | | PK composta |
| `status` | enum | `aberto` · `aguardando_acerto` · `aguardando_confirmacao` · `fechado` |
| `fechado_em` | timestamptz | |
| `relatorio` | jsonb | **relatório oficial congelado** no fechamento (proposta, 5.4) |

**Mês fechado é imutável** em duas camadas: o service recusa, e um **gatilho no banco** bloqueia `insert/update` em `despesa`, `item`, `item_parte`, `acerto` e `perdao` com competência de mês fechado.

---

## 9. Contas fixas, renda e notificações

### `conta_fixa_catalogo` (global)
Lista pronta do onboarding (proposta, 7.2): `(id, grupo, nome, categoria_padrao_id, tipo_valor_sugerido)`.

### `conta_fixa`
| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `lar_id` | uuid | FK |
| `catalogo_id` | uuid | opcional (conta criada do zero) |
| `nome`, `categoria_id` | | |
| `tipo_valor` | enum | `fixo` · `variavel` |
| `valor_previsto` | bigint | valor fixo ou estimativa |
| `dia_vencimento` | smallint | 1–31 |
| `pagador_padrao_id`, `fonte_padrao_id` | uuid | quem paga normalmente |
| `ativa` | boolean | |

`conta_fixa_divisao (conta_fixa_id, membro_id, percentual)` — divisão padrão da conta.

### `conta_prevista`
Gerada todo mês pelo processo `jobs`.

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK |
| `lar_id`, `conta_fixa_id` | uuid | FK; **`unique (conta_fixa_id, competencia)`** — gerar duas vezes não duplica |
| `competencia` | date | |
| `vencimento` | date | |
| `valor_previsto` | bigint | nulo se variável e ainda não informado |
| `status` | enum | `prevista` · `paga` · `ignorada` |
| `despesa_id` | uuid | a despesa criada ao marcar como paga |

Previsto × realizado = `conta_prevista.valor_previsto` × `despesa.valor_total`.

### `renda`
`(id, usuario_id, descricao, tipo [salario · extra], valor, data, competencia, recorrente boolean)` — base para relatórios e para a divisão proporcional à renda. **Sem `lar_id`:** a renda é da pessoa (Q10); a divisão proporcional de um grupo usa a renda dos usuários dos seus membros ativos.

**Privacidade (Q4):** os lançamentos de renda são visíveis **só para quem os registrou**. Os outros membros veem apenas o necessário para a divisão proporcional (o percentual resultante de cada um), nunca o detalhe. Regra do sistema, aplicada nos services.

### `push_inscricao`
`(id, usuario_id, endpoint unique, chave_p256dh, chave_auth, user_agent, criado_em, ultimo_erro_em)` — por **usuário** (não por lar); um usuário pode ter vários aparelhos. Inscrições que o serviço de push recusa como expiradas são apagadas.

### `notificacao`
`(id, lar_id, usuario_id, tipo, referencia_id, titulo, lida_em, criado_em)` — central de avisos dentro do app (fallback do push, arquitetura C10).

---

## 10. Auditoria — `evento`

Registro **imutável** de tudo que muda dinheiro ou status (proposta, 4.3: "todo o histórico fica registrado na despesa").

| Coluna | Tipo | Regras |
|---|---|---|
| `id` | uuid | PK (v7 — já ordena no tempo) |
| `lar_id` | uuid | FK |
| `entidade` | enum | `despesa` · `item` · `item_parte` · `negociacao` · `acerto` · `perdao` · `mes` · `aprovacao` · `conta_fixa` · `membro` |
| `entidade_id` | uuid | |
| `despesa_id` | uuid | atalho para montar o histórico de uma despesa com uma consulta |
| `tipo` | text | `criada`, `parte_atribuida`, `cobranca_reduzida`, `cobranca_aumentada`, `contestada`, `confirmada`, `negociacao_aberta`, `acordo_fechado`, `acerto_confirmado`, `mes_fechado`… |
| `autor_id` | uuid | FK `membro`; nulo = sistema (`jobs`) |
| `dados` | jsonb | valores **antes/depois** e comentário |
| `criado_em` | timestamptz | |

- Gravado **na mesma transação** da mudança, pelo service.
- O usuário do banco usado pela aplicação tem **apenas `INSERT` e `SELECT`** nesta tabela — nem um bug consegue alterar o histórico.
- É daqui que sai a tela "histórico da despesa" e a resposta a "quem mudou isso?" depois que os logs expiram (arquitetura, 11.1).

---

## 11. LGPD — exclusão de dados

| Pedido | O que acontece |
|---|---|
| **Excluir o lar** | Apaga tudo do lar (despesas, eventos, fotos, contas), depois de confirmação de **todos** os membros ativos e de um período de carência (ex.: 30 dias) |
| **Usuário sai do lar / exclui a conta** | O histórico financeiro pertence também ao outro membro e **não pode sumir** do lado dele. O `usuario` é **anonimizado** (nome → "Ex-membro", e-mail e avatar apagados, `anonimizado_em` preenchido); `membro` fica com `status = saiu`; inscrições de push e sessões são apagadas. **Renda** é apagada. **Fontes** citadas em despesas do lar são mantidas (o histórico do outro membro aponta para elas), com `final_cartao` apagado e `ativa = false`; as não usadas são apagadas |
| **Exportar meus dados** | Arquivo com tudo em que o usuário aparece (despesas, partes, acertos, fontes, renda, eventos), em todos os lares de que participou |

Dados sensíveis guardados: valores, itens comprados, renda. Nenhuma foto vai para o backup (arquitetura, 7.4) e nenhum desses dados vai para a telemetria (C18).

---

## 12. Questões em aberto

| # | Questão | Recomendação |
|---|---|---|
| Q1 | Um usuário pode participar de **mais de um lar**? | ✅ **Sim (revista em 17/12/2026; antes: não).** Cada usuário tem um **espaço pessoal** automático (`lar.pessoal`) e pode participar de quantos lares compartilhados quiser. Sem migração: `membro` já era N:N. Saldos não se compensam entre lares (seção 8) |
| Q2 | Alguém pode lançar uma despesa **que o outro pagou**? | ✅ **Não: quem lança é quem pagou.** Regra do **sistema, não do banco**, porque pode mudar (1.2). Contas fixas geradas pelo sistema são atribuídas ao pagador padrão |
| Q3 | No modo **divisão total**, cada despesa precisa da confirmação do outro? | ✅ **Sim — mantém a proposta, 4.1:** qualquer parte atribuída a outro membro nasce `aguardando`, também na divisão total |
| Q4 | A **renda** de um membro é visível para o outro? | ✅ **Detalhe privado** de quem registrou; os outros veem só o necessário para a divisão proporcional (seção 9) |
| Q5 | **Várias fotos por nota** (cupom longo) | ✅ **Revista em 20/12/2026: entra no MVP** (antes: uma foto por nota). Câmera dentro do app, token **por foto** (claims `nota_id` e `ordem`) e job criado no "Concluir" (arquitetura, 5.3). `nota_foto` já suporta |
| Q6 | Interpretação das **rodadas** de contestação | ✅ **Confirmado:** as duas primeiras contestações voltam ao autor; a **3ª** abre a negociação |
| Q7 | **Row-Level Security** no PostgreSQL | ⏸️ **Depois do MVP** — as FKs compostas e o filtro nos services cobrem o MVP |
| Q8 | Condição "saldo quitado" do fechamento | ✅ **Recomendação adotada:** saldo **acumulado** = 0 no momento do fechamento |
| Q9 | Como guardar a **taxa de serviço** e tratar contas sem nota fiscal? | ✅ **Item próprio** (`tipo = servico`), rateado pelo consumo; `nota.tipo_documento` distingue a conta; sem campo "pago" — despesa lançada é despesa paga (seções 5 e 6) |
| Q10 | Fontes de pagamento e renda pertencem **ao lar ou à pessoa**? | ✅ **À pessoa** (`usuario_id`, sem `lar_id`). Necessário para o uso em vários lares (Q1). Pagador = dono da fonte segue como regra do sistema (seção 4) |
| Q11 | Como tratar a **mesma compra fotografada duas vezes** (conta + comprovante)? | ✅ **Aviso na revisão, sem bloquear:** mesmo valor no mesmo dia (até 6 h), nome da loja ignorado; "é a mesma compra" grava `nota.mesma_compra_de`; `comprovante` como terceiro `tipo_documento` (seção 6) |

---

## 13. Fase 2 — esboço (fatura do cartão)

- `fatura (id, usuario_id, fonte_id, competencia, vencimento, valor_total, arquivo_origem)` — `unique (fonte_id, competencia)`. Da pessoa, como a fonte (Q10): uma fatura pode conter despesas de mais de um grupo.
- `fatura_lancamento (id, fatura_id, data, descricao, valor, despesa_id)` — `despesa_id` preenchido na **conciliação** nota × fatura (UC4), para não duplicar.
- Depende do formato de exportação da Caixa (proposta, P1).

Pós-MVP: produto por EAN (catálogo global) para relatórios por produto e histórico de preços (Fase 3).
