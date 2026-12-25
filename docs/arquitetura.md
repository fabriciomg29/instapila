# InstaPila — Arquitetura

> Versão 0.25 · 25/12/2026 · Status: stack definida (Next.js + TypeScript, Drizzle, login com Google); serviço de OCR desacoplado do Next (upload direto com token); serviço de voz previsto como serviço separado (pós-MVP); estilo arquitetural registrado (1.1); observabilidade com OpenTelemetry + Grafana Cloud gratuito, histórico local, Sentry gratuito e alertas pelo Telegram (11); fila no PostgreSQL; VPS na Europa; backup no Backblaze B2 com restic, sem fotos (7.4); limites e validação de upload (4.9); resultados do spike 2 de OCR refletidos (F1, 6.3, C21); custo de processamento e tempos máximos da cascata (F16, F18, 7.3); avaliação de qualidade da foto no PWA (5.1); fila de envio sem internet no PWA — fotos e lançamentos manuais (5.2, C22); contas sem nota fiscal e taxa de serviço (6.3, A14); comprovante de maquininha e aviso de mesma compra (6.3, A15); site público no Cloudflare Workers, separado do app (A16); nota longa em várias fotos (5.3, A17); decisões na seção 12
> Complementa a [proposta do sistema](proposta.md), em especial a seção 9.1 (importação de notas por foto + OCR).

---

## 1. Princípios

- **Simplicidade primeiro:** uma única VPS, poucos serviços, tudo em contêineres.
- **Processamento pesado fora do caminho da requisição:** o OCR leva de dezenas de segundos a mais de um minuto de CPU, então nunca roda dentro de uma requisição HTTP — roda em um **worker** alimentado por uma **fila**.
- **Pronto para crescer sem reescrever:** a fila e o worker são isolados; escalar é adicionar workers.
- **OCR desacoplado do app:** o serviço de OCR é independente do Next.js — recebe as fotos diretamente e pode ser movido para outra máquina sem mudar o app. As **regras de negócio ficam só no Next**; o OCR apenas recebe a foto, enfileira e devolve itens.
- **Um serviço por capacidade pesada:** cada processamento especializado (OCR, voz e os que vierem) é um **serviço próprio**, em contêineres próprios, seguindo o mesmo padrão do OCR. Assim cada um pode mudar de hospedagem, ser escalado ou substituído sem afetar os outros.
- **Aprendizado do ciclo completo:** front, back, banco, fila, CI/CD, infraestrutura e observabilidade.

### 1.1 Estilo arquitetural
O InstaPila é um **monólito modular com serviços de processamento assíncronos** (serviços satélites alimentados por fila):

- **Núcleo — monólito modular (Next.js + `jobs`):** um único código TypeScript com toda a regra de negócio, organizado em módulos (`domain`, `services`). Um deploy, uma fonte de verdade.
- **Serviços satélites (OCR, voz):** sem regra de negócio; recebem um arquivo, processam e devolvem um resultado estruturado. Cada um é implantado e escalado separadamente.
- **Integração assíncrona:** padrão **produtor/consumidor** com **fila no PostgreSQL**; o upload usa **URL pré-assinada** (token emitido pelo núcleo).

**Por que não "microsserviços":** em microsserviços cada serviço tem seu próprio domínio e seu próprio banco. Aqui o domínio é um só (no núcleo) e os satélites compartilham o banco apenas pela tabela da fila. É deliberado: menos peças para operar em uma VPS pequena, sem perder a portabilidade dos serviços pesados, que é o que importa.

**Requisito para mover um satélite de hospedagem de fato:** hoje ele depende de dois recursos locais da VPS:
1. **PostgreSQL** — acessível por rede com TLS e um usuário com permissão só nas tabelas da fila. Funciona entre máquinas sem mudança de código.
2. **Volume de arquivos compartilhado** — **não** funciona entre máquinas. Para a troca ser simples, os arquivos (fotos, áudios) devem ficar atrás de uma interface de armazenamento que hoje grava no disco e amanhã pode gravar em **object storage compatível com S3** (ex.: MinIO self-hosted ou o de outro provedor). Ver C17.

---

## 2. Visão geral

Tudo roda em uma VPS (Contabo Cloud VPS 4), orquestrado com **Docker Compose**.

> Os diagramas abaixo usam **Mermaid**. O GitHub e o VS Code (com a extensão *Markdown Preview Mermaid Support*) os renderizam com controles de **zoom e arraste**.

### 2.1 Componentes

```mermaid
flowchart LR
    subgraph CEL["Celular do usuário"]
        PWA["PWA no navegador"]
    end

    subgraph VPS["VPS Contabo · Cloud VPS 4 · Docker Compose"]
        CADDY["Caddy<br/>proxy reverso + HTTPS"]

        subgraph APP["App (TypeScript)"]
            NEXT["Next.js<br/>front PWA + API<br/>regras de negócio"]
            JOBS["jobs<br/>Node/TS · mesmo código"]
        end

        subgraph OCRSVC["Serviço de OCR (Python)"]
            OAPI["ocr-api<br/>FastAPI · recebe fotos"]
            OCR["worker-ocr<br/>PaddleOCR"]
        end

        subgraph VOZSVC["Serviço de voz (Python) · pós-MVP"]
            VAPI["voz-api<br/>FastAPI · recebe áudio"]
            VOZ["worker-voz<br/>faster-whisper"]
        end

        DB[("PostgreSQL<br/>dados + fila de jobs")]
        FS[("Volume<br/>fotos")]
    end

    PWA -->|"HTTPS"| CADDY
    CADDY -->|"/api/* e telas"| NEXT
    CADDY -->|"/ocr/*"| OAPI
    NEXT -->|"dados, cria nota"| DB
    NEXT -.->|"assina token de upload"| PWA
    NEXT -->|"lê foto (somente leitura)"| FS
    OAPI -->|"grava foto"| FS
    OAPI -->|"cria job"| DB
    OCR -->|"pega job e grava resultado"| DB
    OCR -->|"lê foto"| FS
    CADDY -.->|"/voz/*"| VAPI
    VAPI -.->|"cria job"| DB
    VOZ -.->|"pega job e grava texto"| DB
    JOBS <-->|"LISTEN / NOTIFY"| DB
    JOBS -.->|"web push"| PWA
```

### 2.2 Sequência: importação de uma nota por foto

O diagrama mostra o caso de uma foto; a nota longa está na 5.3.

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuário (PWA)
    participant C as Caddy
    participant N as Next.js (API)
    participant O as ocr-api
    participant FS as Volume de fotos
    participant DB as PostgreSQL
    participant W as worker-ocr
    participant J as jobs
    actor P as Parceiro(a) (PWA)

    rect rgba(120, 160, 255, 0.12)
    Note over U,N: Autorização (Next.js)
    U->>C: POST /api/notas (sessão Google)
    C->>N: encaminha
    N->>N: valida sessão e lar do usuário
    N->>DB: cria nota "aguardando foto"
    N-->>U: token de upload (assinado, 5 min, só para esta nota)
    end

    rect rgba(120, 220, 160, 0.12)
    Note over U,O: Upload direto (serviço de OCR)
    U->>C: PUT /ocr/upload (token no cabeçalho, corpo = foto)
    C->>O: encaminha
    O->>O: confere token ANTES de ler o corpo; depois tamanho, tipo e dimensões (4.9)
    O->>FS: salva a foto
    O->>DB: cria job "pendente" para a nota (único por nota)
    O-->>U: 202 Accepted
    end
    Note over U: usuário guarda o celular

    rect rgba(255, 200, 120, 0.12)
    Note over DB,W: Processamento (fila)
    DB-->>W: NOTIFY novo job
    W->>DB: pega o job (FOR UPDATE SKIP LOCKED) e marca "processando"
    W->>FS: lê a foto
    W->>W: pré-processa, lê QR Code, OCR, interpreta itens, autocorrige
    alt sucesso
        W->>DB: grava JSON do resultado, job "concluído"
        DB-->>J: NOTIFY job concluído
        J->>DB: nota passa a "pronta para revisão"
        J-->>U: web push "Nota do Rede Top pronta para revisar"
    else falha
        W->>DB: job volta para "pendente" (até 3 tentativas) ou "falhou"
    end
    end

    rect rgba(200, 140, 255, 0.12)
    Note over U,P: Revisão e confirmação (Next.js)
    U->>C: GET /api/notas/{id}
    C->>N: encaminha
    N->>DB: busca nota e resultado filtrando pelo lar do usuário
    N-->>U: nota com itens e conferência de totais
    U->>N: revisa, atribui itens ao parceiro e lança
    N->>DB: despesa "aguardando confirmação"
    DB-->>J: NOTIFY despesa pendente
    J-->>P: web push "Fabrício lançou uma compra com itens seus"
    end
```

---

## 3. Componentes

| # | Componente | Responsabilidade | Tecnologia |
|---|---|---|---|
| 1 | **Proxy reverso** | HTTPS automático (Let's Encrypt); roteia por caminho no **mesmo domínio**: `/ocr/*` → ocr-api, todo o resto → Next.js (sem CORS); limite de tamanho de upload | Caddy |
| 2 | **App Next.js (front + API)** | Front: interface PWA, câmera, push, instalável na tela inicial, **fila de envio sem internet** para fotos e lançamentos manuais (IndexedDB, 5.2). API (Route Handlers): toda a regra de negócio — autenticação, lares, despesas, fluxo de confirmação, saldo, fechamento; cria a nota e **assina o token de upload**. **Não recebe fotos nem faz OCR** | Next.js (App Router) + TypeScript, modo `standalone`; Drizzle ORM; Auth com Google; Serwist (service worker/PWA) |
| 3 | **Processo `jobs`** | Tarefas contínuas e agendadas: escutar "job concluído", atualizar a nota e enviar push; gerar contas fixas do mês; lembretes de negociação; recuperar jobs de OCR travados | Node + TypeScript, **mesmo repositório e mesmos services** do Next |
| 4 | **PostgreSQL** | Dados do sistema **e** fila de jobs de OCR. Schema e migrações gerenciados pelo Drizzle | PostgreSQL |
| 5 | **ocr-api** | Recebe a foto **diretamente do PWA**; valida o token de upload (só a assinatura, sem consultar sessão), tipo e tamanho do arquivo; salva a foto; cria o job na fila; responde `202`. **Não contém regra de negócio** | Python + FastAPI; acessa o banco com SQL puro, escrevendo **apenas na tabela da fila** |
| 6 | **Worker de OCR** | Consome a fila; pré-processa a imagem, lê o QR Code, roda OCR, interpreta itens, aplica autocorreção; grava o resultado em JSON | Python + PaddleOCR (modelo pt) + OpenCV + zxing-cpp; acessa o banco com SQL puro (não usa o Drizzle) |
| 7 | **Volume de fotos** | Armazena as imagens enviadas. Escrita: ocr-api. Leitura: worker-ocr e Next.js (para exibir a foto a quem tem acesso) | Volume Docker no disco da VPS |
| 8 | **Agente de telemetria** | Recebe logs, métricas e traces (OpenTelemetry) de todos os serviços e envia ao Grafana Cloud (ver 11) | Grafana Alloy |
| 9 | **Banco de observabilidade** | Histórico de longo prazo: agregados diários de métricas e qualidade (ver 11.6) | Banco `observabilidade` separado, na mesma instância PostgreSQL |

---

## 4. Stack e organização do código

### 4.1 Decisões
| Item | Escolha | Motivo |
|---|---|---|
| Front + API | **Next.js (App Router) + TypeScript** | Tipos compartilhados entre tela e API; um repositório e um deploy; rotas organizadas; SSR |
| ORM | **Drizzle** | Próximo do SQL (bom para a fila com `SKIP LOCKED` e `LISTEN/NOTIFY`); schema em TypeScript; migrações versionadas |
| Autenticação | **Login com Google** (OAuth) | Menos atrito para convidar o parceiro; sem senha para guardar. Biblioteca a definir na implementação (ex.: Auth.js ou Better Auth) |
| PWA | Service worker com **Serwist** | Instalação na tela inicial e web push |
| Deploy do Next | Modo **`standalone`** em Docker | Self-hosted na VPS, sem dependência de recursos específicos da Vercel |
| OCR | **Serviço Python separado**: ocr-api (FastAPI) + worker-ocr | O PaddleOCR só existe em Python; serviço independente do Next (ver 4.7) |

### 4.2 Expectativas sobre o Next.js
- **SEO** não é papel do app: ele fica atrás de login, em `app.instapila.com.br`. As páginas públicas são um site estático separado, no Cloudflare Workers (A16).
- **Segurança:** o Next dá boa base (renderização no servidor, proteção de CSRF em Server Actions), mas **não traz autorização** — as regras de acesso são nossas (ver 4.4).
- **Tarefas em segundo plano** não são papel do Next — ficam no processo `jobs` (ver 4.5).
- **Uploads de fotos** não passam pelo Next — vão direto ao serviço de OCR (ver 4.7).

### 4.3 Regras de negócio fora das rotas
O coração do produto (saldo, cortesia, máquina de estados da despesa, negociação, fechamento do mês) fica em uma **camada de domínio** em TypeScript puro, sem dependência do Next:

```
src/
  domain/        ← regras puras (saldo, cortesia, compensação, máquina de estados) — sem I/O, 100% testável
  services/      ← casos de uso (lançar nota, confirmar, negociar, fechar mês) + acesso ao banco (Drizzle)
  db/            ← schema Drizzle, migrações, fila de jobs
  app/           ← Next.js: telas e Route Handlers — apenas validam entrada e chamam services
  jobs/          ← processo de segundo plano — também chama services
ocr/             ← Python: serviço de OCR (independente)
  api/           ← ocr-api (FastAPI): recebe foto, valida token, cria job
  worker/        ← worker-ocr: PaddleOCR, leitor de itens, autocorreção
```

Benefícios: testes rápidos do que mais importa; regras reaproveitadas pelo Next e pelo `jobs`; independência do framework se um dia surgir app nativo ou outro back.

O **site público** fica fora dessa estrutura, em `site/` (A16): projeto Next.js próprio, exportado como arquivos estáticos, com a lista de espera em `site/functions/`, chamada por `site/worker.ts`.

### 4.4 Autorização no acesso aos dados
- O maior risco de um SaaS multi-inquilino é um usuário ver dados de **outro lar**.
- **Toda** consulta ao banco filtra pelo lar da requisição, **dentro dos services**, depois de verificar que o usuário autenticado é **membro ativo** desse lar — nunca confiando só no middleware do Next. Como um usuário participa de vários lares (modelo de dados, Q1), o lar vem da requisição e nunca é deduzido só do usuário.
- Motivo: em 2025 o Next.js teve uma vulnerabilidade (CVE-2025-29927) que permitia contornar o middleware. O middleware é uma camada extra, nunca a única.
- Testes automatizados de isolamento entre lares (ver 9).

### 4.5 Processo `jobs`
Processo Node/TS de vida longa, no mesmo repositório, em seu próprio contêiner:
- escuta `NOTIFY` de "job concluído", passa a nota para "pronta para revisão" e envia o web push;
- descarta notas em "aguardando foto" sem upload há mais de 1 hora (C15);
- gera mensalmente as contas fixas previstas;
- envia lembretes de negociações paradas;
- recupera jobs de OCR travados (> 10 min em "processando").

### 4.6 Login com Google
- Escopos mínimos (e-mail e perfil básico).
- O convite ao parceiro é feito por e-mail; ao entrar com a conta Google desse e-mail, ele é associado ao lar.
- Configurar a tela de consentimento OAuth no Google Cloud com nome, logo, política de privacidade e termos de uso (exigidos para produção).

### 4.7 Serviço de OCR desacoplado e token de upload
O upload segue o padrão de **URL pré-assinada**: o Next **autoriza**, o serviço de OCR **recebe**.

**Motivação**
- Fotos de alguns MB não ocupam o servidor do app.
- O serviço de OCR pode ser movido para outra VPS (ex.: com mais CPU) sem mudar o Next.
- Reaproveitável no futuro (bookmarklet, API própria).

**Token de upload**
- Emitido pelo Next em `POST /api/notas`, depois de validar sessão e lar.
- **JWT assinado com par de chaves** (ex.: ES256/EdDSA): o Next assina com a **chave privada**; o ocr-api tem só a **chave pública** — mesmo que o serviço de OCR seja comprometido, ele não consegue emitir tokens.
- Conteúdo (claims): `nota_id`, `lar_id`, `user_id`, expiração de **5 minutos**.
- **Uma autorização por foto:** em nota com várias fotos, cada uma tem seu token (claims com `ordem`); o ocr-api não sobrescreve uma foto já recebida (5.3).
- **Uso único:** a tabela da fila tem restrição de unicidade por `nota_id` — depois do job criado, nenhum upload é aceito para a nota.

**Fronteira de responsabilidades**
| Next.js | Serviço de OCR |
|---|---|
| Autenticação, autorização, lares | Validar assinatura e validade do token |
| Criar e atualizar a nota e a despesa | Validar tipo e tamanho da foto; salvar a foto |
| Interpretar o resultado na revisão | Criar o job; processar; gravar o JSON do resultado |
| Toda regra de negócio | **Nenhuma** regra de negócio |

**Comunicação:** os dois só conversam pelo **token** (Next → PWA → ocr-api) e pelo **banco** (tabela da fila e resultado). Não há chamada HTTP entre eles.

**Dois processos no serviço de OCR:** ocr-api (leve, responde rápido) e worker-ocr (pesado, consome CPU) ficam em contêineres separados, para que o upload não fique lento enquanto uma nota é processada.

### 4.8 Serviço de voz (pós-MVP)
Recurso descrito na [proposta, 9.4](proposta.md). Quando entrar, será um **serviço separado** do OCR e do Next, seguindo o mesmo padrão do 4.7:

| Parte | Responsabilidade | Tecnologia |
|---|---|---|
| **voz-api** | Recebe o áudio **diretamente do PWA** com token de upload assinado pelo Next; valida token, tipo, tamanho e duração; salva o áudio; cria o job; responde `202` | Python + FastAPI |
| **worker-voz** | Consome a fila e transcreve o áudio em texto; grava a transcrição | Python + faster-whisper (modelo `small` ou `medium`, a medir — proposta, P9) |

- **Rota no Caddy:** `/voz/*` → voz-api.
- **Fila:** mesmo mecanismo do OCR, com **tipo de job** próprio (ou tabela própria), consumido só pelo worker-voz.
- **Fronteira:** o serviço de voz entrega **apenas o texto**. Interpretar a frase ("87 e 50 de gasolina no cartão Caixa, meio a meio") usa as fontes de pagamento e as regras de divisão do lar, então é **regra de negócio e fica no Next** (`src/domain`). Se um dia for usado um LLM local para essa interpretação, ele também será um serviço satélite, recebendo texto e devolvendo JSON, sem regra de negócio.
- **Primeiro passo não precisa do serviço:** o lançamento rápido por texto livre, ditado pelo microfone do teclado do celular, usa só o parser no Next. O serviço de voz entra quando houver botão de gravar no app.
- **Retenção:** o áudio é descartado após a transcrição (não há motivo para reprocessá-lo como as fotos).
- **CPU:** disputa núcleos com o worker-ocr na mesma VPS (C1); por ser um serviço separado, pode ir para outra máquina se necessário.
- **Limites de upload:** ver 4.9.3.

### 4.9 Limites e validação de upload
Defesa em camadas para os pontos que recebem arquivos da internet (ocr-api e, no pós-MVP, voz-api). Detalha o C9.

**Os valores abaixo são iniciais:** ficam em **variáveis de ambiente** (nada fixo no código) e serão recalibrados com medições reais — em especial a resolução que o OCR precisa (proposta, P7) e o volume de uso.

#### 4.9.1 Ordem de validação no ocr-api
A ordem é o que impede que um arquivo enorme ou sem autorização chegue ao disco:

1. **Recusa por disco** — se o disco tiver menos de 10% livre, `503` sem ler nada (protege o PostgreSQL).
2. **Token** — lido do cabeçalho `Authorization: Bearer`, validado **antes de ler o corpo**. Inválido/expirado → `401`.
3. **Cotas e concorrência** — limite por IP e de uploads simultâneos → `429` / `503` com `Retry-After`.
4. **`Content-Length`** — obrigatório; ausente → `411`; acima do limite → `413`.
5. **Leitura em fluxo** — o corpo é gravado em arquivo temporário **contando os bytes**; passou do limite (`Content-Length` falso) → aborta, apaga o temporário, `413`.
6. **Tipo real** — pelos primeiros bytes (assinatura do arquivo), não pela extensão nem pelo `Content-Type` → `415`.
7. **Dimensões** — lidas do **cabeçalho da imagem, sem decodificar**; fora dos limites → `422`.
8. **Normalização** — decodifica com limite de pixels, redimensiona se preciso, recodifica em JPEG e **descarta o original e os metadados** (EXIF, inclusive GPS).
9. **Gravação e job** — grava a foto normalizada no volume (foto já recebida ou nota já com job → `409`) e responde `202`. Com uma foto, cria o job aqui; na nota longa, o job é criado no "Concluir" (5.3). O job é único por nota.

#### 4.9.2 Foto da nota (MVP)

| # | Ponto | Limite inicial | Motivo |
|---|---|---|---|
| F1 | **PWA — antes de enviar** | Redimensiona para **lado maior ≤ 4.000 px**, JPEG qualidade **0,85**, sem EXIF; resultado típico de **1–3 MB**. **Não reduzir abaixo de ~3.000 px** no lado maior | Usuário normal nunca chega perto do limite; economiza dados móveis. 4.000 px mantém o texto de cupons longos legível. No spike 2 uma imagem de 1.600 px (comprimida por app de mensagem) manteve o texto, mas **perdeu o QR Code** (proposta, 9.1) |
| F2 | **Caddy — `/ocr/*`** | `request_body max_size` **15 MB** | Corta cedo, antes do Python. Folga de ~5× sobre o tamanho típico |
| F3 | **Caddy — `/api/*` (Next)** | `request_body max_size` **1 MB** | A API do Next só recebe JSON |
| F4 | **Caddy — tempos (servidor)** | Cabeçalhos: **10 s**; corpo: **60 s**; resposta: **60 s**; conexão ociosa: **120 s** | Evita conexões presas por envio lento (slowloris). 60 s cobre 3 MB em rede móvel ruim |
| F5 | **ocr-api — tamanho** | **15 MB**, contados durante a leitura | Segunda barreira se o Caddy estiver mal configurado |
| F6 | **ocr-api — tipos aceitos** | **JPEG, PNG, WebP** | O PWA sempre envia JPEG; HEIC e outros são recusados (o PWA converte) |
| F7 | **ocr-api — dimensões** | Lado menor **≥ 600 px**; total **≤ 50 megapixels**; proporção **≤ 1:12** | Abaixo disso o OCR não lê; acima, risco de bomba de descompressão. 1:12 cobre cupons longos |
| F8 | **Bibliotecas de imagem** | Pillow `MAX_IMAGE_PIXELS` = **50.000.000**; OpenCV `CV_IO_MAX_IMAGE_PIXELS` = **50.000.000** | Barreira final na decodificação, no ocr-api e no worker |
| F9 | **Normalização** | JPEG qualidade **90**, lado maior **≤ 4.000 px**, sem metadados | Formato único para o worker; remove dados pessoais da foto |
| F10 | **Uploads simultâneos (ocr-api)** | **10** | Pior caso de temporários: 10 × 15 MB = 150 MB |
| F11 | **Temporários** | `tmpfs` de **256 MB** no contêiner do ocr-api | Mesmo no pior caso, não consome o disco do banco |
| F12 | **Recusa por disco** | Disco com **< 10% livre** → uploads recusados (`503`) | O banco nunca fica sem espaço por causa de fotos. Alerta já em 80% (11.5) |
| F13 | **Por IP (ocr-api)** | **30 uploads/min**; **10 tokens inválidos/min** → IP bloqueado por **15 min** | Rate limit no próprio ocr-api (o Caddy padrão não tem; evita plugin) |
| F14 | **Por usuário (Next, ao criar a nota)** | **30 notas/hora** e **100 notas/dia** | Cada nota gera um único token; limitar notas limita uploads de contas válidas |
| F15 | **Por lar (Next)** | **20 jobs pendentes** na fila; **300 notas/mês** | Um lar não monopoliza a fila; teto de segurança até existir o limite do plano freemium |
| F16 | **Worker — tempo por job** | **5 min**; estourou → falha e retentativa (6.2). **Provisório:** fixar só depois de medir na VPS os dois caminhos da cascata (proposta, P7) | Caminho rápido leva ~10–15 s; o pesado com ampliação 2× levou 218 s em CPU local e pode passar de 5 min na VPS. Recuperação de travados (> 10 min) continua como rede de segurança |
| F18 | **Worker — tempo por etapa da cascata** | QR Code no servidor: **3 s**; OCR pesado: **3 min**. Estourou o OCR pesado → a nota vai para revisão com o melhor resultado obtido e as linhas duvidosas marcadas (`revisar`), **sem retentativa** | No spike 2 foram tentadas 100+ combinações para ler o QR — em produção seria CPU desperdiçada. Repetir um OCR que estourou o tempo só repete o custo; retentativa fica para falhas reais (erro, queda do worker) |
| F17 | **Token de upload** | **5 min**, uso único (já definido em 4.7) | — |
| F19 | **Fotos por nota** | **10** | Teto da nota longa (5.3); valor inicial, a calibrar (proposta, P13) |

#### 4.9.3 Áudio (pós-MVP, voz-api)

| # | Ponto | Limite inicial | Motivo |
|---|---|---|---|
| V1 | **PWA — gravação** | Para sozinha em **60 s**; mínimo **1 s** | Um lançamento falado leva ~5–15 s |
| V2 | **Caddy — `/voz/*`** | `request_body max_size` **2 MB** | 60 s em Opus/AAC ficam entre ~0,25 e ~1 MB |
| V3 | **voz-api — tamanho** | **2 MB**, contados durante a leitura | Segunda barreira |
| V4 | **voz-api — formatos** | **WebM/Opus** (Chrome/Android) e **MP4/AAC** (Safari/iPhone) | Os formatos que o `MediaRecorder` gera nesses navegadores |
| V5 | **voz-api — duração** | **1–60 s**, lida com `ffprobe` com tempo máximo de **10 s** | Fora disso → `422`; o tempo máximo evita travar com arquivo malformado |
| V6 | **Por usuário (Next)** | **20 áudios/hora** e **100/dia** | Mesmo padrão das notas |
| V7 | **Worker — tempo por job** | **2 min** | Transcrição de 60 s com Whisper `small` deve levar bem menos (medir na P9) |

As demais regras (ordem de validação, token no cabeçalho, recusa por disco, `tmpfs`, limite por IP) são as mesmas da foto.

#### 4.9.4 Respostas e mensagens no PWA

| Código | Quando | Mensagem ao usuário |
|---|---|---|
| `401` | Token inválido ou expirado | Pede novo token automaticamente e reenvia uma vez; depois: "Não foi possível enviar. Tente de novo." |
| `409` | Token já usado | "Esta nota já foi enviada." |
| `411` / `413` | Sem tamanho / grande demais | "A foto é grande demais." (não deve ocorrer com o F1) |
| `415` | Tipo não aceito | "Formato de imagem não suportado." |
| `422` | Dimensões ou duração fora do limite | "Foto pequena demais para leitura — aproxime a câmera." / "Áudio muito curto ou muito longo." |
| `429` | Cota atingida | "Muitos envios seguidos. Tente em alguns minutos." (usa `Retry-After`) |
| `503` | Disco cheio ou serviço ocupado | "Serviço temporariamente indisponível. Tente em instantes." |

#### 4.9.5 Testes e observabilidade
- **pytest (ocr-api e voz-api):** um teste para cada linha da ordem de validação — sem token, token expirado, token reusado, sem `Content-Length`, `Content-Length` falso (corpo maior que o declarado), arquivo acima do limite, tipo falso (extensão `.jpg` com outro conteúdo), bomba de descompressão (imagem pequena em bytes com dimensões gigantes), dimensões abaixo do mínimo, disco "cheio" simulado, cota excedida, envio lento cortado pelo tempo máximo.
- **Métricas:** uploads recusados **por motivo** (código de resposta) — um pico de `401`/`413`/`415` indica abuso e entra nos alertas de pico de erros (11.5).

---

## 5. Fluxo de importação de uma nota

1. **Autorização** — com a foto já salva na fila do celular (5.2), o PWA pede ao Next para enviar uma nota (`POST /api/notas`, com o `id_cliente` da foto). O Next valida sessão e lar, cria a nota com status **"aguardando foto"** e devolve o **token de upload** (ver 4.7).
2. **Upload direto** — o PWA envia a foto para o serviço de OCR (`PUT /ocr/upload`, token no cabeçalho `Authorization`, foto no corpo). O ocr-api, na ordem definida em 4.9:
   - confere assinatura e validade do token, tipo e tamanho do arquivo;
   - salva a imagem no volume de fotos;
   - cria o job na fila (único por nota);
   - responde imediatamente `202 Accepted`. O usuário pode guardar o celular.
3. **Fila** — o worker pega o próximo job pendente. Requisições simultâneas aguardam na fila, em ordem; nada se perde.
4. **Processamento** — pré-processamento → QR Code → OCR → interpretação → autocorreção/conferência (ver proposta, 9.1) → grava o JSON do resultado.
5. **Aviso** — o worker sinaliza a conclusão (`NOTIFY`); o processo `jobs` recebe o sinal, passa a nota para **"pronta para revisão"** e envia **web push**: *"Nota do Rede Top pronta para revisar"*. O PWA também pode consultar o status da nota (fallback).
6. **Revisão** — o usuário revisa, atribui itens ao outro membro e segue o fluxo de confirmação. Sugestão da fonte de pagamento, rateio da taxa de serviço e aviso de mesma compra fotografada duas vezes são **regra de negócio do Next** (proposta, 9.1); o OCR só informa o que está impresso.

### 5.1 Avaliação de qualidade da foto
Objetivo: pedir outra foto **enquanto o usuário ainda está com o cupom na mão**, em vez de descobrir minutos depois que a leitura falhou (proposta, 9.1, passo 1).

**Camada 1 — no PWA, antes do envio (MVP):**

| Verificação | Como | Observação |
|---|---|---|
| QR Code legível | Leitura ao vivo na câmera (P10) | Melhor sinal único: se o QR foi lido, resolução e foco bastam |
| Resolução | Lado maior ≥ ~3.000 px (F1) | Fotos reenviadas por app de mensagem perdem o QR (spike 2) |
| Sombra | Variação de brilho do fundo do papel, em blocos, numa prévia reduzida — **só depois de recortar o papel** (o mesmo recorte do enquadramento) | Separou bem as amostras do spike (85 × 23), mas deu **alarme falso** em 2 comprovantes com fundo escuro (137 e 151) quando mediu a foto inteira |
| Exposição | % de pixels estourados ou escuros demais | — |
| Enquadramento | Área ocupada pelo cupom na foto | Cupom pequeno demais no quadro = letras pequenas |
| Nitidez | Variância do Laplaciano | **Não usar sozinha:** nas amostras, as bordas da sombra elevaram a nota da foto pior |

- Roda no navegador, sobre uma prévia reduzida (~1.000 px), em canvas — sem enviar nada ao servidor.
- Abaixo do limite: aviso específico + **"tirar outra foto"** ou **"usar mesmo assim"**. Nunca bloqueia.
- **Limites em configuração** (não fixos no código), calibrados com as amostras da P5 e com os dados reais (proposta, P11).
- As medidas e a escolha do usuário são gravadas em `nota.qualidade_captura` (modelo de dados, 6) — só números, sem imagem — para calibrar os limites comparando com o resultado do OCR.
- O servidor **não confia** nessa avaliação: a validação de upload (4.9) e as conferências do OCR continuam valendo.

**Camada 2 — resultado rápido antes de liberar o usuário (depois do MVP):** o PWA aguarda o resultado do OCR rápido (~10–15 s, 7.3) consultando o status da nota; se as conferências não fecharem, oferece tirar outra foto ou processar mesmo assim no modelo pesado. Pré-requisitos: medir quantas notas caem no caminho pesado (P7) e garantir que o OCR rápido não espere atrás de jobs pesados na fila (ex.: worker dedicado ao caminho rápido). Se a espera passar de um limite, o fluxo volta a ser assíncrono como hoje.

### 5.2 Envio sem conexão (fila no PWA)
No supermercado, no carro ou no restaurante o sinal costuma ser fraco ou inexistente. **Criar** um registro (foto de nota ou lançamento manual) **nunca** pode depender da conexão. A fila é uma só, para os dois tipos, enviada na ordem de criação.

| Ação | Sem internet |
|---|---|
| Fotografar nota | ✅ entra na fila |
| Lançamento manual | ✅ entra na fila |
| Consultar lançamentos e saldo | 👁️ somente leitura, última versão salva, com "atualizado às …" |
| Confirmar, contestar, negociar, editar, acertar, fechar o mês | ❌ exige conexão — altera registros que o outro membro também pode alterar (trava otimista, `versao`) |

**Fotos de nota:**

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuário
    participant P as PWA (IndexedDB)
    participant N as Next.js
    participant O as ocr-api

    U->>P: tira a foto (QR ao vivo, avaliação 5.1)
    P->>P: salva foto + id_cliente + chave + qualidade na fila
    P-->>U: "nota salva — será enviada quando houver conexão"
    Note over P: sem internet: espera
    P->>N: POST /api/notas (id_cliente)
    N-->>P: nota + token (mesma nota se o id_cliente já existir)
    P->>O: PUT /ocr/upload (token)
    O-->>P: 202 Accepted
    P->>P: apaga a foto da fila
```

1. **Foto salva no celular primeiro, sempre** — mesmo com internet: foto, `id_cliente`, chave do QR (se lida), medidas de qualidade e instante da captura vão para o **IndexedDB**. O envio é um passo separado.
2. **Token pedido só na hora de enviar** — ele vale 5 min (4.7); não há token guardado na fila.
3. **Idempotência:** cada foto ganha um **`id_cliente`** (UUID gerado no celular), enviado no `POST /api/notas`. Repetir a chamada devolve **a mesma nota** e um token novo, sem duplicar (`unique (criado_por, id_cliente)`, modelo de dados, 6). Resolve a queda entre criar a nota e enviar a foto.
4. **Quando envia:** no Android, **Background Sync** do service worker (envia mesmo com o app fechado, quando a conexão volta); no iPhone (sem Background Sync), ao abrir o app ou voltar a ele. Também tenta ao detectar o evento `online`.
5. **Apagar só após confirmação:** a foto sai da fila com `202`, ou com recusa definitiva (`409` já enviada, `415`, `422`) — nesse caso avisa o usuário. Recusas temporárias (`429`, `503`, rede) mantêm a foto e tentam de novo com intervalo crescente. `401` pede token novo (4.9.4).
6. **Duplicidade:** a chave lida pelo QR ao vivo é conferida no envio; `unique (lar_id, chave_acesso)` continua sendo a garantia final.
7. **Sessão expirada** enquanto offline: a fila aguarda, o app pede login e envia depois.
8. **Telas offline:** o service worker (Serwist) guarda o app shell, a câmera e a tela da fila, para abrir sem conexão.

**Limites e avisos:**
- Até **20 notas** na fila (1–3 MB cada, F1); perto do limite, avisa. Ao esvaziar a fila de uma vez, os envios respeitam as cotas por usuário (F14) — 20 notas cabem em 30/hora.
- Nota parada na fila há mais de **3 dias**: aviso no app ("você tem notas não enviadas").
- **Sair da conta** apaga a fila, com aviso antes ("2 notas não enviadas serão perdidas").
- O `jobs` continua descartando notas em "aguardando foto" sem upload em 1 h (C15): como a nota só é criada no envio, isso não afeta a fila; se descartada, o `id_cliente` recria a nota.

**Lançamentos manuais:**
1. **Formulário com dados do lar guardados no celular:** membros, fontes de pagamento, categorias, regra de divisão e contas fixas, atualizados a cada abertura do app com internet e apagados ao sair da conta.
2. **Na fila:** os dados do formulário, `id_cliente`, data da compra e instante de criação no aparelho. Envio por `POST /api/despesas` com o `id_cliente`; repetir devolve a **mesma despesa** (`unique (autor_id, id_cliente)`, modelo de dados, 5).
3. **O servidor decide tudo:** o PWA só valida o formulário (campos obrigatórios, valores). No envio, os services aplicam as regras de sempre — competência calculada pela **data da compra**, autor = pagador, fluxo de confirmação. Nenhuma regra de negócio é duplicada no celular.
4. **Mês fechado durante a espera:** a despesa vira **lançamento atrasado** (proposta, 6) — regra já existente.
5. **Recusa por dado desatualizado** (fonte desativada, membro que saiu, categoria removida): `422` com o motivo; o lançamento fica na lista **"precisa da sua atenção"** para corrigir e reenviar. Nunca é descartado em silêncio.
6. **Notificação ao outro membro** só quando a despesa chega ao servidor.
7. **Limite:** lançamentos manuais ocupam poucos KB; mesmo assim, aviso de item parado na fila há mais de 3 dias.

---

### 5.3 Nota longa (várias fotos)
Cupons que não cabem em uma foto (proposta, 9.1). A câmera fica **dentro do PWA** (`getUserMedia`), com o final da foto anterior transparente no alto para alinhar. As fotos ficam no celular até o **"Concluir"**; refazer uma foto acontece só no aparelho.

```mermaid
sequenceDiagram
    autonumber
    actor U as Usuário
    participant P as PWA
    participant N as Next.js
    participant O as ocr-api
    participant W as worker-ocr

    U->>P: fotografa os trechos em sequência
    U->>P: "Concluir"
    loop cada foto
        P->>N: pede token (nota, ordem)
        N-->>P: token
        P->>O: PUT /ocr/upload
        O-->>P: 202 Accepted
    end
    P->>N: pede token de conclusão (nota, quantidade de fotos)
    N-->>P: token
    P->>O: POST /ocr/concluir
    O->>O: confere se todas as fotos chegaram e cria o job
    O-->>P: 202 Accepted
    W->>W: lê cada foto e une os trechos
```

- O ocr-api continua escrevendo **apenas na fila**: as fotos ficam em um caminho por nota e ordem, e o worker devolve os dados de cada uma no resultado, para o `jobs` gravar `nota_foto`.
- **União dos trechos** (worker, sem regra de negócio): pelo número do item impresso; sem numeração, pelas linhas repetidas. Trecho ausente vira aviso na conferência.
- **Reenvio:** `409` em foto já recebida conta como enviada; o PWA segue para a próxima.
- **A medir** (proposta, P13): os tempos F16 e F18 e a meta de 3 min (11.5) foram pensados para uma foto.
- A câmera do PWA pode entregar resolução menor que a do app de câmera, principalmente no iPhone (P13).

---

## 6. Fila de jobs

### 6.1 Decisão: fila no próprio PostgreSQL
- **Um serviço a menos** para manter em uma VPS pequena.
- **Garantias no banco:** job único por nota (restrição de unicidade), o que também impede reuso do token de upload. Notas que ficam em "aguardando foto" sem upload são descartadas automaticamente pelo processo `jobs` (ver C15).
- **Independente de linguagem:** o serviço de OCR (Python) e o app (TypeScript) só conversam pelo banco.
- Recursos do PostgreSQL usados:
  - `SELECT … FOR UPDATE SKIP LOCKED` — dois workers nunca pegam o mesmo job;
  - `LISTEN/NOTIFY` — aviso instantâneo de job novo e de job concluído.
- **Saída futura:** a fila fica isolada atrás de uma interface simples; trocar por Redis/RabbitMQ, se necessário, é uma mudança localizada.

### 6.2 Estados do job

```
[pendente] ──worker pega──> [processando] ──sucesso──> [concluído]
     ▲                            │
     │                          falha
     └──── nova tentativa ────────┤  (até 3 tentativas)
                                  └── esgotou ──> [falhou]
```

- **Retentativas:** até 3, com intervalo crescente.
- **Recuperação de travamento:** job em "processando" há mais de 10 minutos volta para "pendente".
- **Idempotência:** reprocessar um job sobrescreve o resultado da mesma nota, sem duplicar itens.
- **Nota com job falho:** o usuário é avisado e pode lançar os itens manualmente ou tentar outra foto.

### 6.3 Exemplo do JSON de resultado

```json
{
  "nota_id": "8f3c…",
  "status": "concluido",
  "tipo_documento": "nota_fiscal",
  "chave_acesso": "42261172377864000138651070003524541134169013",
  "emitente": { "cnpj": "72377864000138", "nome": "Rede Top Supermercados", "cidade": "Ibirama", "uf": "SC" },
  "data_emissao": "2026-11-15T09:26:35",
  "itens": [
    { "ean": "7898949126010", "descricao": "Morango", "qtde": 2, "unidade": "UN",
      "valor_unit": 7.99, "valor_total": 15.98, "status": "ok" },
    { "ean": "7896279600538", "descricao": "Oleo Soja Coamo 900ml", "qtde": 2, "unidade": "UN",
      "valor_unit": 7.49, "valor_total": 14.98, "status": "corrigido" }
  ],
  "descontos": [ { "apos_item": 14, "valor": -4.00 } ],
  "servico": null,
  "pagamento": { "tipo": "credito", "final_cartao": "1234" },
  "origem_chave": "qr_foto",
  "motor": "paddleocr_pt_medio_2x",
  "conferencia": { "soma_itens": 295.03, "subtotal_impresso": 314.02, "diferenca": 18.99,
                   "valor_a_pagar": null, "qtde_itens_impressa": 23, "qtde_itens_lidos": 22,
                   "aviso": "Falta 1 item de R$ 18,99" }
}
```

- `tipo_documento`: `nota_fiscal`, `conta` (ex.: restaurante, sem valor fiscal) ou `comprovante` (via do cliente da maquininha: sem itens; `emitente`, `data_emissao`, `pagamento` e o valor em `conferencia.valor_a_pagar`). Em `conta` e `comprovante`, `chave_acesso`, `origem_chave` e `emitente.cnpj` podem ser nulos sem que isso seja falha.
- `servico`: taxa de serviço impressa, ex.: `{ "percentual": 10, "valor": 13.10 }`; nulo se não houver. Fica **fora** de `itens`; a conferência passa a ser soma dos itens − descontos + serviço = total.
- `pagamento`: nulo quando a forma de pagamento não está impressa.
- `origem_chave`: `qr_pwa` (lido ao vivo no app), `qr_foto` ou `texto` (44 dígitos impressos, aceitos só com dígito verificador válido).
- `motor`: qual etapa da cascata produziu o resultado (proposta, 9.1, passo 4) — alimenta a métrica de quantas notas precisam do modelo pesado.
- **Nunca** contém o texto bruto do OCR: o cupom traz CPF do consumidor e parte do número do cartão (C21). Do cartão, só os **4 últimos dígitos**.

`status` de cada item: `ok` (conferência fechou), `corrigido` (autocorreção aplicada) ou `revisar` (destacar para o usuário).

---

## 7. Infraestrutura

### 7.1 VPS
**Contabo Cloud VPS 4** — 4 vCPU, 8 GB RAM, 100 GB SSD, tráfego ilimitado; a partir de **€5,76/mês** (preço promocional dos primeiros 24 meses, conforme a página do fornecedor em 14/12/2026 — confirmar no checkout: preço após promoção, taxa de setup e IVA).

### 7.2 Estimativa de memória

| Componente | Memória aproximada |
|---|---|
| Worker OCR (modelo carregado) | 1,5–2,5 GB |
| ocr-api (FastAPI) | 0,1–0,2 GB |
| PostgreSQL | 0,5–1 GB |
| Next.js + processo `jobs` + Caddy | 0,4–0,8 GB |
| Sistema operacional | 0,5 GB |
| Agente de telemetria (Alloy) | 0,1–0,2 GB |
| **Total** | **~3,2–5,4 GB de 8 GB** |

### 7.3 Capacidade
- **Caminho rápido da cascata** (nota legível, spike 2): ~10–15 s por nota na VPS (estimativa: ~5 s medidos em CPU local × 1–2) → **~250–400 notas/hora** com 1 worker.
- **Caminho pesado** (papel degradado): ~70–100 s sem ampliação, ~200–300 s com ampliação 2× → **~12–50 notas/hora**.
- **CPU por mês para 300 notas:** ~1 h se todas forem legíveis; ~4 h com 10% no caminho pesado; ~9 h com 30%. O custo marginal por nota é praticamente zero — o custo é o da VPS, fixo. O que limita é o **tempo de cada nota pesada** (SLO de 3 min, 11.5; F16/F18), não a capacidade.
- Meta de 10 lares × ~30 notas/mês ≈ **300 notas/mês** — folga muito grande.
- Para escalar: subir mais workers (na mesma VPS ou em outra) apontando para a mesma fila.

### 7.4 Backup
**Destino: Backblaze B2**, plano gratuito (10 GB), **região da Europa (Amsterdã)** — junto com a A4. Compatível com S3.

**Ferramenta: restic**
- **Criptografia na VPS** antes do envio: o provedor nunca vê dados legíveis (C4). A senha do repositório fica fora da VPS também (ex.: gerenciador de senhas) — sem ela o backup não restaura.
- **Deduplicação** e **política de retenção:** 7 diários, 4 semanais, 12 mensais.

**O que entra (diário):**
- `pg_dump` do banco do sistema e do banco `observabilidade`;
- configuração necessária para reconstruir a VPS (Compose, Caddyfile) — segredos ficam fora, no gerenciador de senhas.

**Proteções:**
- **Chave de aplicação restrita** ao bucket de backup.
- **Bloqueio de objetos (Object Lock)** com prazo mínimo: um invasor na VPS não consegue apagar os backups. A limpeza da retenção (`restic forget/prune`) respeita esse prazo.
- Ao terminar, a rotina avisa o **Healthchecks.io**; sem aviso, alerta no Telegram (C20).
- **Teste de restauração mensal** em ambiente separado (banco temporário em contêiner), com o resultado registrado.

**Fotos (e áudios) ficam fora do backup — decisão consciente:**
- Os **dados** extraídos (itens, valores, divisão, JSON do resultado do OCR) estão no banco, que tem backup.
- A foto é o dado mais sensível do sistema (o cupom pode trazer **CPF do consumidor**); não mandar cópia para fora atende à minimização da LGPD.
- **Risco aceito:** se a VPS for perdida, perdem-se as fotos dos últimos 90 dias — ou seja, a possibilidade de reprocessá-las (P8) e de exibi-las em notas antigas — e as notas que ainda estavam na fila precisam ser fotografadas de novo. Nenhum lançamento é perdido.
- O gabarito para medir melhorias do OCR são **fotos de teste próprias** (como as do spike), guardadas como casos de teste — não fotos de clientes.

**Capacidade:** sem as fotos, o backup fica na casa de **dezenas de MB** — muito abaixo dos 10 GB do plano gratuito. Monitorar o uso do bucket mesmo assim.

**Reaproveitamento:** por ser compatível com S3, o B2 é candidato natural ao armazenamento de fotos/áudios quando algum serviço sair da VPS (A10, C17).

---

## 8. Pontos de cuidado

| # | Ponto | Risco | Mitigação |
|---|---|---|---|
| C1 | **OCR disputando CPU com o app e com o ocr-api** | Enquanto uma nota é processada, o OCR ocupa todos os núcleos; o Next e o recebimento de fotos ficam lentos | Limitar a CPU do worker no Docker Compose (ex.: `cpus: 3`); rodar 1 worker por vez; prioridade de processo menor; ocr-api em contêiner separado do worker |
| C2 | **CPU compartilhada da VPS** | O plano barato provavelmente compartilha CPU com outros clientes (a página não declara); o tempo de OCR pode variar | Medir o tempo real na VPS (proposta, P7); monitorar tempo por job; avaliar plano superior ou modelo ONNX (proposta, P8) |
| C3 | **Localização do data center** | A Contabo não lista data center no Brasil (UE, EUA, Ásia, entre outros); latência ~150–200 ms | Aceitável para o tipo de app. **Decidido: região na Europa** (A4) — confirmar no checkout quais países a Contabo oferece; latência um pouco maior que a costa leste dos EUA, sem impacto relevante para este app |
| C4 | **LGPD — dados fora do país** | Dados financeiros armazenados no exterior | Permitido, desde que informado na política de privacidade, com base legal adequada; criptografia em trânsito (HTTPS) e em repouso (disco/backups) |
| C5 | **Ponto único de falha** | Uma única VPS: se cair ou corromper, tudo para e dados podem se perder | Backup diário dos bancos **enviado para fora da VPS** (Backblaze B2, ver 7.4; fotos ficam fora por decisão); teste mensal de restauração; snapshots da VPS |
| C6 | **Retenção das fotos** | Fotos ocupam disco e são dados pessoais | Guardar por prazo definido (ex.: 90 dias) **apenas na VPS** para permitir reprocessar quando o leitor melhorar; depois apagar automaticamente. **Sem cópia em backup** (ver 7.4) |
| C7 | **Tempo de carregamento do modelo** | Carregar o PaddleOCR leva segundos; carregar a cada job seria desperdício | Worker de vida longa: carrega o modelo **uma vez** na inicialização |
| C8 | **Jobs travados ou com falha** | Worker cai no meio de um job; nota fica "processando" para sempre | Retentativas (até 3), recuperação de jobs travados (> 10 min), status "falhou" com caminho alternativo para o usuário |
| C9 | **Segurança do upload** | O ocr-api fica exposto à internet e recebe arquivos: maliciosos, enormes ou em excesso | Defesa em camadas com limites definidos em **4.9**: token validado antes de ler o corpo; limite de tamanho no Caddy e no ocr-api; tipo real e dimensões; proteção contra bomba de descompressão; recodificação; cotas por usuário, lar e IP; `tmpfs` e recusa por disco cheio; nunca servir o arquivo original publicamente |
| C10 | **Notificações no iPhone** | Push só funciona com o PWA instalado na tela inicial (iOS 16.4+) | Onboarding guiado para instalar; fallback por status na tela e e-mail |
| C11 | **Preço promocional** | O valor anunciado vale para os primeiros 24 meses | Confirmar no checkout o preço cheio, taxa de setup e IVA |
| C12 | **Vazamento de dados entre lares** | Falha de autorização expõe dados financeiros de outro lar | Filtro por lar em todos os services (4.4); testes de isolamento; nunca depender só do middleware |
| C13 | **Dependência exclusiva do Google para login** | Usuário sem conta Google, ou indisponibilidade/bloqueio da conta, impede o acesso | Aceitável no MVP (público-alvo quase sempre tem conta Google); avaliar login por e-mail (link mágico) no futuro |
| C14 | **Chave de assinatura do token de upload** | Vazamento da chave privada permite enviar fotos em nome de qualquer nota | Par de chaves (privada só no Next, pública no ocr-api); chaves fora do repositório (variáveis de ambiente/segredos); rotação suportada com identificador de chave (`kid`); token com validade curta e uso único |
| C15 | **Notas abandonadas em "aguardando foto"** | O usuário pede o token e não envia a foto; acumulam notas vazias | Processo `jobs` descarta notas "aguardando foto" com mais de 1 hora |
| C16 | **Contrato entre app e serviço de OCR** | Mudança no formato do JSON de resultado ou nas claims do token quebra a integração entre duas linguagens | Contrato versionado (campo `versao` no JSON e no token); testes de contrato nos dois lados |
| C18 | **Dados pessoais na telemetria (LGPD)** | Logs, traces e erros vão para serviços externos (Grafana Cloud, Sentry); vazamento de valores, itens, e-mails ou tokens | Regra: só IDs internos e números técnicos na telemetria; filtro de campos sensíveis no Alloy; teste automatizado que falha se um log contiver campos proibidos |
| C19 | **Limites e retenção do plano gratuito** | Retenção curta e limites de volume/consulta; mudança nas condições do plano | Histórico próprio no banco `observabilidade` (11.6); OpenTelemetry permite trocar de destino só com configuração (ex.: Grafana self-hosted) |
| C21 | **Dados pessoais impressos no cupom** | O cupom traz **CPF do consumidor** e parte do número do cartão; o texto bruto do OCR os contém | O worker descarta o texto bruto e grava só campos estruturados (6.3); CPF nunca é extraído; do cartão, só os 4 últimos dígitos; teste automatizado que falha se o JSON de resultado ou os logs contiverem um CPF |
| C22 | **Dados guardados no celular (fila offline e cópia para consulta)** | O Safari pode apagar dados de sites sem uso por ~7 dias; a foto (com CPF) e dados financeiros do lar ficam no aparelho; fila pode encher; lançamento offline pode ficar desatualizado | PWA instalado na tela inicial (onboarding, C10) não sofre essa limpeza; aviso de nota parada há mais de 3 dias; foto apagada logo após o `202`; fila e cópia local apagadas ao sair da conta; limite de 20 notas; recusa por dado desatualizado vai para "precisa da sua atenção" (5.2). Validar em aparelhos reais (proposta, P12) |
| C20 | **Monitorar a VPS de dentro dela** | Se a VPS cair, nada do que roda nela consegue avisar | Verificação de disponibilidade e aviso de backup **externos** (ex.: Healthchecks.io, UptimeRobot — planos gratuitos) |
| C17 | **Volume de arquivos compartilhado prende os serviços à mesma máquina** | Mover o OCR (ou a voz) para outra VPS exige que ele acesse as fotos/áudios; um volume Docker local não é visível de outra máquina | Acesso a arquivos por uma interface de armazenamento desde o MVP (implementação inicial em disco); migrar para object storage compatível com S3 quando algum serviço mudar de máquina (A10) |

---

## 9. Estratégia de testes

| Camada | Ferramenta | O que testar |
|---|---|---|
| Domínio (`src/domain`) | **Vitest** | Saldo, cortesia, compensação entre meses, máquina de estados da despesa, negociação, fechamento — **onde fica a maior parte dos testes** |
| Services + banco | **Vitest + Testcontainers** (PostgreSQL real em contêiner) | Casos de uso, **isolamento entre lares**, fila de jobs (`SKIP LOCKED`, retentativas, recuperação) |
| Componentes | **Testing Library** | Telas críticas: revisão da nota, atribuição de itens, negociação |
| Ponta a ponta | **Playwright** | Fluxos completos: lançar nota → outro membro confirma → saldo → acerto → fechamento |
| Worker OCR | **pytest** | Leitor de itens e autocorreção, usando **fotos reais como gabarito** (as fotos do spike viram casos de teste) |
| ocr-api | **pytest** | Token: assinatura inválida, expirado, reuso (uso único), nota de outro lar; toda a ordem de validação de upload e os limites de 4.9 (ver 4.9.5) |
| Contrato app ↔ OCR | **Vitest + pytest** | Mesmo exemplo de token e de JSON de resultado validado nos dois lados (C16) |

---

## 10. CI/CD

1. **GitHub Actions** — a cada push/PR: lint, checagem de tipos, testes (Vitest, Testcontainers, Playwright, pytest); na `main`, build das imagens Docker (Next.js, `jobs`, ocr-api, worker-ocr).
2. **GitHub Container Registry** — publicação das imagens versionadas.
3. **Deploy** — via SSH na VPS: `docker compose pull && docker compose up -d`.
4. **Migrações de banco** — migrações do Drizzle executadas automaticamente no deploy, antes de subir a nova versão do app.

---

## 11. Observabilidade

### 11.1 Decisão
- **Padrão de instrumentação: OpenTelemetry** em todos os serviços (Next.js via `instrumentation.ts`; FastAPI e workers Python com instrumentação automática). Padrão aberto: trocar o destino dos dados é configuração, não código.
- **Destino: Grafana Cloud, plano gratuito**, recebendo os dados pelo agente **Grafana Alloy** na VPS. Fica fora da VPS (continua acessível se ela cair) e não consome RAM com armazenamento.
- **Retenção dos dados brutos (logs e traces): só a do Grafana Cloud (~14 dias, confirmar no plano).** Não há cópia local: dado bruto serve para investigar o que está acontecendo agora, e guardar menos atende à minimização da LGPD.
- **Histórico de longo prazo: apenas agregados**, no banco `observabilidade` local (ver 11.6), mantidos por tempo indeterminado.
- **Auditoria não é observabilidade:** o histórico de quem lançou, confirmou, contestou ou fechou cada despesa/mês fica **no banco do sistema**, como parte do domínio — nunca dependente de logs que expiram.

### 11.2 Rastreamento do fluxo assíncrono
Uma nota passa por PWA → Next → ocr-api → fila → worker → `jobs` → push. Para segui-la de ponta a ponta:
- o Next abre o trace e o `traceparent` vai no **token de upload**;
- o ocr-api grava o `traceparent` **na linha do job**;
- o worker e o `jobs` continuam o **mesmo trace** a partir do job.

Resultado: uma nota vira uma linha do tempo única (upload, espera na fila, OCR, aviso, push). O mesmo vale para o serviço de voz.

### 11.3 Pilares

| Pilar | Como | Regras |
|---|---|---|
| **Logs** | JSON estruturado (pino no Node, structlog no Python) | Sempre com `trace_id`, `job_id`, `nota_id`, `lar_id`. **Nunca** valores, descrições de itens, e-mails, tokens ou fotos (C18) |
| **Métricas** | OpenTelemetry → Grafana Cloud | Ver 11.4 |
| **Traces** | OpenTelemetry → Grafana Cloud | Amostragem total no início (volume baixo); reduzir se passar dos limites |
| **Erros** | **Sentry, plano gratuito** (A12): SDK no Next (servidor e PWA) e nos serviços Python | Captura também os erros do **PWA no celular**. Configuração obrigatória: `sendDefaultPii: false`; `beforeSend` removendo corpo de requisição, cookies, cabeçalhos de autorização e tokens; Session Replay **desligado** (ou com mascaramento total); envio de *source maps* no CI. Cota mensal do plano gratuito limitada (confirmar): amostrar erros repetidos se necessário |
| **Health checks** | `/health` (vivo) e `/ready` (banco responde) em cada serviço; workers gravam **batimento** no banco | Docker reinicia o que travar |

### 11.4 O que medir
- **API (sinais de ouro):** volume, taxa de erro e latência p95 por rota.
- **Fila (por tipo de job: OCR, voz):** tamanho, **idade do job mais antigo**, tempo de processamento (p50/p95), retentativas, falhas, jobs travados recuperados.
- **Qualidade da captura:** % de fotos com aviso de qualidade, % de "usar mesmo assim", e quantas dessas caíram no caminho pesado ou tiveram conferência sem fechar (valida os limites da 5.1).
- **Qualidade do OCR:** % de itens `ok` / `corrigido` / `revisar`; % de notas com total conferido; taxa de leitura do QR Code; **edições feitas pelo usuário na revisão** (a melhor medida real de qualidade — vale também para a voz).
- **Push:** envios com falha, inscrições expiradas.
- **Infraestrutura:** CPU e memória por contêiner (C1), disco, sucesso do backup.
- **Uploads (ocr-api):** recebidos, recusados (token inválido/expirado, arquivo inválido), tamanho médio.

### 11.5 Alertas e metas
**Metas de serviço (SLOs):** 95% das notas processadas em até 3 min; API com p95 < 500 ms; 99,5% de disponibilidade mensal.

**Canal: Telegram** (A13) — um **bot** enviando para um grupo/canal privado:
- **Grafana Cloud:** alertas de métricas e logs pelo *contact point* nativo de Telegram.
- **Verificações externas** (C20): Healthchecks.io e o serviço de disponibilidade escolhido, ambos com integração com Telegram (confirmar no plano gratuito).
- **Sentry:** alertas de erros novos — se o plano gratuito não oferecer integração com Telegram/webhook, ficam por **e-mail** (confirmar).
- **Regras:** a mensagem traz só o tipo do alerta, números e IDs internos — nunca dados pessoais (C18); o token do bot é segredo, fora do repositório.

**Alertas** (poucos e só os que exigem ação):
- site fora do ar — **verificação externa** (C20);
- backup sem rodar há mais de 26 h — **aviso externo** do tipo "dead man's switch" (C20);
- job mais antigo na fila há mais de 10 min;
- taxa de falha do OCR acima do limite;
- pico de erros;
- disco acima de 80%.

### 11.6 Histórico de longo prazo (banco `observabilidade`)
Objetivo: manter dados além da retenção do Grafana Cloud para gráficos e telas de consulta personalizadas.

**Onde:** banco `observabilidade` **separado** do banco do sistema, na **mesma instância PostgreSQL** da VPS — isolamento lógico, usuário próprio, sem custo extra de memória. Pode virar instância própria depois, se necessário.

**Por que guardar:** são poucos KB por dia e respondem perguntas que só surgem meses depois — se a P8 (modelo ONNX) melhorou o OCR em relação ao MVP, quando trocar de VPS, picos de uso (fechamentos de mês, datas comemorativas) e uso real por lar para definir planos do SaaS.

**O que guardar — só agregados:** coletados **diariamente pelo processo `jobs`**:

| Fonte | O que vira histórico | Como |
|---|---|---|
| **Banco do sistema** (fonte principal) | Por dia e por tipo de job: volume, tempos p50/p95, falhas, retentativas; qualidade do OCR (% ok/corrigido/revisar, total conferido, QR lido, edições na revisão) | Consulta direta às tabelas de jobs e notas — **sem depender do Grafana Cloud** |
| **Grafana Cloud** (o que só existe na telemetria) — **opcional, pode entrar depois do MVP** | Por hora: latência p50/p95 e taxa de erro da API, CPU/memória por contêiner | Consulta diária à API de métricas (PromQL) pedindo o dia anterior já agregado — poucas séries |

**Regras da coleta:**
- **Idempotente** (upsert por data): rodar de novo o mesmo dia não duplica. Se um dia falhar, é recoletado nos dias seguintes, dentro da janela de retenção do Grafana Cloud.
- Sem dados pessoais (mesma regra do C18).
- Logs e traces brutos não são guardados no histórico.

**Telas de consulta:** área administrativa no próprio Next lendo o banco `observabilidade` com usuário **somente leitura**. Alternativa futura: Grafana self-hosted leve apontando para esse banco.

**Backup:** incluído no backup diário, com prioridade menor que o banco do sistema.

---

## 12. Decisões

| # | Decisão | Observação |
|---|---|---|
| A1 | Linguagem e framework da **API** | ✅ **Decidido:** Next.js (Route Handlers) + TypeScript |
| A2 | Framework do **front (PWA)** | ✅ **Decidido:** Next.js (App Router) + TypeScript + Serwist |
| A6 | ORM | ✅ **Decidido:** Drizzle |
| A7 | Autenticação | ✅ **Decidido:** login com Google. Biblioteca (Auth.js, Better Auth…) a definir na implementação |
| A8 | Upload de fotos | ✅ **Decidido:** desacoplado do Next — upload direto ao serviço de OCR (ocr-api) com token assinado pelo Next (ver 4.7) |
| A3 | Fila de jobs | ✅ **Decidido:** fila no PostgreSQL (`SKIP LOCKED` + `LISTEN/NOTIFY`), isolada atrás de uma interface (ver 6.1) |
| A4 | Região do data center na Contabo | ✅ **Decidido:** Europa — país a escolher entre os disponíveis no checkout (ver C3) |
| A5 | Destino dos backups fora da VPS | ✅ **Decidido:** Backblaze B2 (gratuito, 10 GB, região Europa) com restic criptografado e Object Lock (ver 7.4) |
| A9 | Serviço de voz | ✅ **Decidido (pós-MVP):** serviço separado (voz-api + worker-voz), mesmo padrão do OCR, sem regra de negócio (ver 4.8) |
| A10 | Armazenamento de arquivos portável | Interface de armazenamento desde o MVP (disco); object storage S3 compatível quando um serviço sair da VPS (ver C17) |
| A11 | Observabilidade | ✅ **Decidido:** OpenTelemetry + Grafana Cloud (plano gratuito) via Alloy; histórico só de agregados no banco `observabilidade` local; dados brutos apenas nos ~14 dias do Grafana Cloud (ver 11) |
| A12 | Rastreamento de erros (inclui PWA) | ✅ **Decidido:** Sentry, plano gratuito, sem dados pessoais (ver 11.3) |
| A13 | Canal de alertas | ✅ **Decidido:** Telegram (bot em grupo privado); e-mail como reserva para o que não integrar (ver 11.5) |
| A14 | Contas sem nota fiscal | ✅ **Decidido (MVP):** aceitas no mesmo fluxo de OCR, com `tipo_documento` e `servico` no resultado (6.3); conta sempre considerada paga; taxa de serviço incluída se impressa e rateada pelo consumo; duplicata provável só gera aviso (proposta, 9.1; modelo de dados, Q9) |
| A15 | Comprovante de maquininha e mesma compra fotografada duas vezes | ✅ **Decidido (MVP):** `comprovante` como terceiro `tipo_documento` (6.3); na revisão, mesmo valor no mesmo dia com até 6 h de diferença gera o aviso "é a mesma compra?" — o nome da loja não entra na comparação; nunca bloqueia (proposta, 9.1; modelo de dados, Q11) |
| A16 | Hospedagem do site público | ✅ **Decidido:** Cloudflare Workers (plano gratuito), arquivos estáticos mais um código pequeno com banco D1 para a lista de espera (em 25/12/2026, no lugar do Pages: o painel passou a criar projetos novos como Workers), **separado do app para sempre**: site em `instapila.com.br`, app (PWA e API) em `app.instapila.com.br` na VPS. São dois deploys; o site continua no ar se a VPS cair ([página pública](pagina-publica.md), S5) |
| A17 | Nota longa (várias fotos) | ✅ **Decidido (MVP):** câmera dentro do app, botão manual, uma autorização por foto e job criado no "Concluir" (5.3). Disparo automático depois do MVP; vídeo não adotado (proposta, 9.1) |
