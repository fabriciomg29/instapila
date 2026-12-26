# Onde paramos

> Atualizado em 26/12/2026 · Arquivo de continuidade entre sessões: o que foi feito por último e o que vem a seguir. Atualizar ao fim de cada tarefa.

---

## 26/12/2026 — busca

- **Feito:** domínio verificado no Google Search Console (registro TXT no DNS, não apagar) e `sitemap.xml` enviado e processado; indexação da home solicitada; site importado no Bing Webmaster Tools. Regra de limite de envios criada e testada; `workers.dev` desligado no `wrangler.toml` (falta commit e push).

## 25/12/2026 — publicação

- **Feito:** `instapila.com.br` e `www` ligados ao Worker e abrindo com HTTPS; inscrição real testada pelo usuário. "Always Use HTTPS" e redirecionamento 301 do `www` ativos e conferidos. Email Routing ativo (MX, SPF, DKIM e DMARC conferidos). Recebimento em `contato@` conferido no registro da Cloudflare (encaminhado). Falta o limite de envios.

- **Feito:** depois de inscrever o e-mail, o campo some e o botão, desativado e na largura toda, mostra "Dados enviados para lista de espera" (no lugar do cartão "Pronto, você está na lista!"). Falta commit e push.

- **Feito:** página 404 refeita (cartão com as moedas, `site/app/not-found.tsx`), conferida no computador. Falta commit e push.

- **Feito:** site **publicado** em `instapila.fabriciomgoulart.workers.dev` (commit 55ba9ba); páginas, cabeçalhos e validação da lista conferidos. Falta testar uma inscrição real e ligar `instapila.com.br`.

- **Feito:** código adaptado do Pages para o **Workers** (`site/worker.ts`, `wrangler.toml`), porque o painel só criava Workers. Sem commit.

- **Feito:** verificação em duas etapas no Registro.br; conta na Cloudflare, domínio adicionado e DNS trocado para `newt` e `paityn.ns.cloudflare.com` (ainda propagando); banco D1 criado e `database_id` no `wrangler.toml`.
- **Falta:** tabela no banco remoto, ligar o domínio, e-mail e limite de envios.

## 24/12/2026 — títulos e perguntas frequentes

- **Testado pelo usuário no Android:** por ora, tudo certo. Falta testar no iPhone. Próximo: contas e domínio (`site/README.md`) e as pendências de `docs/seguranca.md`.

- **Feito:** `/diferenciais` e `/seus-dados` passaram a trazer os assuntos na própria página, sem repetições; 7 páginas removidas. Sem commit.

- **Feito:** `/cade-o-dinheiro` passou a trazer os 3 assuntos na própria página, sem repetições; as três páginas foram removidas, assim como as aberturas que não apareciam mais. Sem commit.

- **Feito:** `Relacionados` passou a montar a própria lista a partir do grupo e do assunto, com "Veja também" como título padrão; `app/leituras.tsx` removido. Sem mudança na tela. Sem commit.

- **Feito:** "Continue lendo" passou a se chamar "Veja também", como nas páginas de assunto. Sem commit.

- **Feito:** "Veja também" das páginas de assunto virou carrossel, no mesmo padrão do "Continue lendo" (`site/app/leituras.tsx`). Sem commit.

- **Feito:** no cartão de confirmação, o botão e o link ocupam a largura toda, e a tela rola suavemente até o cartão ficar no meio da tela. Sem commit.

- **Feito:** o cartão de confirmação da lista tem duas saídas, em todas as páginas: "Conhecer o InstaPila" (seção "O que é o InstaPila?" da home) e "Voltar ao início". Sem commit.

- **Feito:** no celular e no tablet o carrossel não mostra setas (só no computador). Sem commit.

- **Feito:** no carrossel, cartões sem sobra de altura (título menor e duas frases de cartão encurtadas) e setas pequenas, arredondadas, ao lado dos cartões. Sem commit.

- **Feito:** "Continue lendo" das páginas de grupo virou carrossel com o Swiper (`site/components/Carrossel.tsx`), automático, com setas altas fora dos cartões e mais cartões (grupos e assuntos). Falta conferir o visual. Sem commit.

- **Feito:** `/como-funciona` passou a trazer o conteúdo completo dos 3 passos, numerados, no lugar dos 3 cartões, com as perguntas dos passos e do grupo (`site/app/[grupo]/page.tsx`). Depois, as três páginas dos passos foram removidas e os links levam à seção. Sem commit.

- **Feito:** a confirmação da lista de espera virou um cartão ("Pronto, você está na lista!", com moeda e link para "Como funciona"), no lugar da frase solta. Sem commit.

- **Feito:** em telas de toque, "Entrar na lista de espera" não foca mais o campo (não abre o teclado): o campo fica só destacado em amarelo até ser tocado. No computador, continua focando. Sem commit.

- **Feito:** painel do menu no celular cerca de 10% mais estreito (`min(18rem, 76vw)`, antes `min(20rem, 85vw)`). Sem commit.

- **Feito:** "Entrar na lista de espera" (botão e bolinha) agora foca o campo de e-mail; no celular, rola até o título do cartão, abaixo do cabeçalho (`site/components/IrParaLista.tsx`). Tipos e build passaram. **Falta testar no celular.** Sem commit.

- **Feito:** análise de segurança do site em `docs/seguranca.md` v0.1; corrigidos a validação do e-mail, a instrução de exclusão, os cabeçalhos da API e a Content-Security-Policy (aplicada por `npm run build`). Testes, tipos, build e navegador local conferidos. Sem commit.
- **Pendente (segurança):** limite de envios, verificação em duas etapas, confirmação de e-mail, SPF/DKIM/DMARC (`docs/seguranca.md`, V2, V3, V6, V7).

- **Feito:** frases de abertura encorpadas em `republicas` e nas outras 18 páginas de assunto (menos "Direitos e deveres"), com mais detalhe de como o InstaPila resolve cada caso. A revisar na leitura. Sem commit.

- **Feito:** em `/para-quem-e/republicas`, saiu o primeiro parágrafo depois do botão, que repetia a abertura. Depois, o mesmo em outras 13 páginas (passos, diferenciais, casais, famílias, pais separados, viagens, não vendemos dados e CPF); nos passos 2 e 3 ficou só a frase com informação nova. Sem commit.

- **Feito:** 10 títulos (h1) das páginas de assunto encurtados, sem ":", iguais ao nome do cartão (passos, cortesia, nada no escuro, sem internet, casais, repúblicas, famílias, viagens). Os títulos do Google não mudaram.

- **Feito:** nas perguntas frequentes, a seta preenchida à esquerda virou uma seta de traço, à direita e alinhada à pergunta, que gira ao abrir (`site/app/globals.css`). Falta conferir no navegador.

- **Feito:** o título (h1) de `/seus-dados/cpf` passou de "O CPF do cupom não vira registro" para "CPF não vira registro"; o de `/seus-dados/direitos-e-deveres`, para "Direitos e deveres". Sem commit. O próximo assunto e as pendências continuam os de baixo.

## Última tarefa (22 e 23/12/2026) — ajustes do site

- **Feito:** cabeçalho fixo com efeito vidro e menu da página atual marcado; volta ao mesmo ponto pelo `#id` da seção; passo anterior/próximo; textos longos com subtítulos em `/como-funciona`, `/cade-o-dinheiro`, `/diferenciais`, `/para-quem-e` e `/seus-dados`; novo título "Quem paga mais parece que não pagou nada"; nova página `/seus-dados/direitos-e-deveres`; cálculos ligados à altura do cabeçalho revistos (`--cab`, 63 px); bolinha da lista de espera na lateral da home. "Quem divide com você?" subiu para logo depois dos 3 passos na home. Nova seção "O que é o InstaPila?" (o que o app faz e não faz) logo depois da abertura. Títulos ajustados ("Quem pode usar?", "Pais separados", "Fotografou, Marcou e Acertou"); cupom da abertura com "TOTAL A RECEBER" e os nomes abaixo; bolinha da lista de espera fixa depois de aparecer (no celular, acima do botão de topo); fundos da home realternados e chamado final em branco. Registrado em página pública v0.55 (3, 4 e 4.1). Tipos passaram. Sem commit.
- **Pendente:** revisar o texto de "Direitos e deveres" (linguagem de promessa; os termos e a política do app virão antes de abrir); testar em celular de verdade (painel lateral com cabeçalho fixo, bolinha, volta pelo `#id`); `contato@instapila.com.br` ainda não existe.

## Antes (22/12/2026) — links na mesma aba

- **Feito:** regra revertida: todos os links do site abrem na mesma aba (página pública v0.50, 4). Tipos passaram. Sem commit.

## Antes (21/12/2026) — concorrentes

- **Feito:** leitura de 4 sites (Valloin, Snabber, FamilyFin, Casal Sem Dívidas), registrada em `docs/concorrentes.md` v0.1. Nenhum faz quem pagou × de quem era por item; concorrem por controle financeiro geral e entrada pelo banco. Riscos: esforço de fotografar e preço. Não copiar Open Finance, IA "mentor" etc.
- **Em andamento:** testar os apps até onde der, sem criar conta com dados do usuário. **Pendentes:** conferir Splitwise e Tricount; validar com 2–3 casais reais; usar a lista de espera para medir interesse.

## Antes (20/12/2026) — teste de nota longa em vídeo

- **Testado:** vídeo de 7,8 s (478 × 850, aparentemente comprimido) de uma compra do mês, cerca de 80 itens, R$ 1.196,86. Com os quadros mais nítidos (39), o OCR rápido não montou nenhum item; o pesado, em 2 quadros, leu só pedaços do início. QR Code não lido. Causas: resolução baixa e movimento rápido. **Este vídeo não serve; vídeo em resolução original e devagar ainda não foi testado.**
- **Decidido e registrado:** modo **"nota longa"** no MVP (várias fotos com a câmera dentro do app e botão manual; disparo automático depois; vídeo não adotado) — proposta v1.16 (9.1, P13), arquitetura v0.24 (5.3, A17, F19 com teto inicial de 10 fotos), modelo de dados v0.11 (Q5).
- **Pendente:** obter, da mesma nota e fora do WhatsApp, 4–5 fotos originais (e, se quiser, um vídeo lento em 1080p/4K) para comparar.
- **Casos novos a decidir:** despesa paga com **dois cartões** (810,00 + 386,86; hoje há uma fonte por despesa) e linhas **"Desconto:"** entre os itens, formato que o leitor de teste não trata.

## Antes (20/12/2026) — cartões em mais três seções

- **Aprovado e aplicado no site:** "O pulo do gato", "Quem divide com você?" e "Seus dados são seus" em cartões com cenas, com textos mais curtos (página pública v0.29, 3.1). Build, testes e visual conferidos. Sem commit.
- **Aprovado e aplicado:** efeitos no cartão "Casais" (moedas balançam, etiquetas giram e mostram uma frase; página pública v0.30).
- **Aprovado e aplicado:** campo de e-mail sem rótulo e foco em brilho amarelo em todos os formulários (o contorno verde foi testado e retirado).
- **Aprovado e aplicado:** cupom da abertura e imagem de compartilhamento com o exemplo do churrasco (página pública v0.32).
- **Aprovado e aplicado:** etiquetas do cupom da capa clicáveis, escolhendo quem divide cada item (Você, Pedro, João, Juca), com abertura suave, desmarcados em cinza e o valor de cada um na hora ; "TOTAL A RECEBER" com a soma, e os nomes abaixo (antes "Te devem") (v0.37); destaque (pulinho de tamanho e anel de luz) nos valores que mudam e possibilidade de desmarcar todos os nomes, pagando sozinho (v0.38).
- **Aprovado e aplicado:** os 3 passos "Fotografou, marcou, acertou" passaram de desenhos a lápis para cenas no estilo das outras seções, com os celulares redesenhados (v0.39). Os desenhos a lápis ficam em `docs/marca/passos/`.
- **Aprovado e aplicado:** o chamado final "Chega de fazer conta de cabeça" virou um cartão no padrão do site, com cena de moedas e texto maior que explica que o app está em desenvolvimento (v0.40).
- **Aprovado e aplicado:** rodapé refeito em faixa verde, com marca, frase, links em coluna e © separado por divisória (v0.41).
- **Feito:** espaçamento entre seções maior e proporcional à tela, com divisória entre as perguntas frequentes e o chamado final (v0.42).
- **Feito:** espaçamento interno dos cartões maior (v0.43).
- **Feito:** mais espaço entre título e texto nos cartões e na abertura (v0.44).
- **Feito:** respiro vertical das seções fixo em 60 px (v0.45).
- **Feito:** 5 páginas de grupo e **19 páginas de assunto** (uma por cartão da home, ex.: `/para-quem-e/casais`), com histórias de exemplo, perguntas frequentes (as do assunto mais as do grupo) e cartões da home levando à página do assunto; sitemap atualizado (v0.48). Falta revisar os textos com você (perguntas novas por assunto são minhas).
- **Descartado:** estilo retrô (anos 60 a 90) nos cartões; o visual atual fica.

## Antes (20/12/2026) — ajustes do site e passos ilustrados

- **Feito no site:** foco do campo e do botão em azul claro com sombra; cupom sem bordas serrilhadas; títulos curtos sem ponto final (página pública v0.25). Build e testes passaram. Sem commit.
- **Aprovado e aplicado:** seção dos 3 passos com o título "Fotografou, marcou, acertou", ilustrações a lápis só com objetos e a moeda atrás dos números (página pública v0.26, 3.2). Depois, o 3º desenho foi refeito para mostrar a transferência (− 77,70 em vermelho, + 77,70 em verde; v0.27). Os passos passaram para logo após a abertura e a seção do problema virou "Cadê o dinheiro?", em cartões (v0.28); aprovado.

## Antes (19/12/2026) — termos, título do Google e ordem do trabalho

- Rascunho dos **termos de uso** em `docs/termos.md` v0.1, a aprovar.
- **Título e descrição** das páginas registrados (página pública v0.17, 5.1).
- **Brevo descartada** (S6); alternativa a decidir. A política de privacidade (v1.1) está com a ferramenta em aberto.
- **Identidade visual:** a conversar. **Contas e domínio** (Cloudflare, DNS, e-mail de contato): último item.

- **Aprovados depois:** termos de uso (v1.0); lista de espera no **Cloudflare D1** (S6; privacidade v1.2, página pública v0.18, arquitetura v0.22); marca **leve e bem-humorada** (S11).

- **Identidade visual decidida:** Moeda amiga (verde e amarelo, Baloo 2 + Nunito) com logo de **moeda toda amarela com R$, sem borda** (`docs/marca/logo-moeda.svg`; página pública v0.19, 3.2). Favicon e ícones gerados em `docs/marca/` (v0.22). Imagem de prévia em `docs/marca/og-image.png` (v0.23).

- **Site construído** em `site/` (com aprovação), ainda não publicado: home, privacidade, termos, lista de espera com D1. Testes, tipos, build e teste local de ponta a ponta passaram (página pública v0.24, 5.2; arquitetura v0.23).
- **Regra do usuário:** nunca fazer commit, a não ser que ele peça claramente.

## Antes (18/12/2026) — texto "Como funciona"

- **Aprovado:** texto da seção "Como funciona, em 3 passos" (página pública v0.9, 3.1). Não houve commit.
- **Aprovado:** texto dos "Diferenciais" (página pública v0.10, 3.1).
- **Aprovado:** texto de "Para quem é", com a frase contida para pais separados (página pública v0.11, 3.1).
- **Aprovado:** texto de "Privacidade", sem prometer que o CPF nunca é guardado, porque a foto o mostra por até 90 dias (página pública v0.12, 3.1).
- **Aprovado:** as 7 "Perguntas frequentes" (página pública v0.13, 3.1).
- **Aprovado:** chamado final e rodapé. **Textos da home concluídos (S4)**, a revisar com o site em uso (página pública v0.14). Falta criar `contato@instapila.com.br`.
- **Decidido:** o responsável pelos dados é pessoa física (S10). Rascunho em **Política de privacidade aprovada** (`docs/privacidade.md` v1.0), com o nome "Fabrício M. Goulart".

## Antes (17/12/2026) — hospedagem e textos do site público

- **Decidido:** o site público vai para o **Cloudflare Pages** (gratuito). Registrado em `pagina-publica.md` v0.2 (S5) e arquitetura v0.20 (A16).
- **Decidido em seguida:** site **separado do app para sempre** (`instapila.com.br` no Cloudflare, app em `app.instapila.com.br` na VPS). S5 concluída: página pública v0.4, arquitetura v0.21 (4.1, 4.2, A16).
- **Decidido:** nome do fundador não aparece, só a marca (S7); site em Next.js com páginas estáticas (S8). Página pública v0.5. **A resolver:** como identificar o controlador na política de privacidade (LGPD).
- **Título da home decidido (S4):** "Dividir despesas sem briga e sem planilha" (página pública v0.6). Frase de apoio também decidida: "Fotografe a nota, marque o que é de cada um e acertem no fechamento das contas. Nada é cobrado sem o outro concordar."
- **Decidido:** analytics é o Cloudflare Web Analytics (S9). Página pública v0.7.
- **Aprovado:** texto da seção "O problema" (página pública v0.8, 3.1).
- **Lista de espera (S6):** grande chance de ser o plano gratuito da Brevo, ainda não fechado (`pagina-publica.md` v0.3). Limite de 300 e-mails/dia e selo da Brevo; falta conferir a confirmação dupla.

## Antes (17/12/2026) — documento da página pública

- A proposta da home, que só existia em conversa, foi registrada em **`docs/pagina-publica.md` (v0.1)**, já com o público **"quem divide despesas"** (casais em destaque; uso individual não anunciado). Estrutura da home em 8 seções, páginas futuras, SEO técnico, medição e decisões **S1–S9**.
- **Decidido:** domínio (S1), público da página (S2), estrutura da home (S3).
- **Em aberto:** textos da home, a começar pelo título (S4); hospedagem — Cloudflare Pages e site separado do app em `app.instapila.com.br` (S5); lista de espera — Brevo ou Cloudflare D1 (S6); nome do fundador na página (S7); tecnologia do site (S8); analytics (S9).
- **Pendente:** refletir a mudança de público na proposta (1, Visão, ainda fala em "finanças para casais"); "lar" → "grupo" na interface; simplificação de dívidas em grupos de 3+.
- `CLAUDE.md` passou a importar o documento novo.

## Antes (17/12/2026) — público, grupos e página pública (conversa)

- **Página pública:** analisado um site de referência (Next.js, SEO técnico bom; falhas: Google Analytics sem consentimento, páginas legais fora do sitemap). Proposta apresentada: home + páginas por público, calculadora de divisão de contas como conteúdo, Cloudflare Pages + Cloudflare Web Analytics, Search Console desde o 1º dia. **Domínio: `instapila.com.br`.** Nada registrado ainda.
- **Público (concordado em conversa, não registrado):** sair do "só casais" para **"quem divide despesas"** (casais, repúblicas, famílias, **pais separados**, viagens); uso individual suportado, mas não anunciado no lançamento; evitar posicionar como finanças pessoais genéricas. Consequências a registrar quando o usuário decidir: Q1 (vários grupos por usuário), "lar" → "grupo" na interface, simplificação de dívidas em grupos de 3+, páginas por público.
- **Fluxo do novo usuário (conversa):** espaço pessoal automático; uma pergunta no cadastro ("divide despesas com alguém?" / "agora não"); convite por link (WhatsApp) no cadastro, na hora de marcar um item como de outra pessoa ou pelo menu. **Pendentes de decisão:** atribuir item a convidado que ainda não entrou (recomendado: sim, `membro` com status `convidado`); escolher o grupo na revisão, sem mover dados entre grupos (recomendado).
- **Decidido e registrado:** fontes de pagamento e renda são **da pessoa, não do lar** (modelo de dados v0.8, **Q10**; proposta v1.13, 3.2 e 7.3). Fatura (Fase 2) também é da pessoa.
- **Decidido e registrado: Q1 revista** — cada usuário tem um **espaço pessoal** automático (`lar.pessoal`) e participa de quantos lares quiser; saldos não se compensam entre lares; aprovação sem outros membros ativos é automática; autorização verifica se o usuário é membro ativo do lar da requisição. Modelo de dados v0.9, proposta v1.14 (3.1, 7.1), arquitetura v0.18 (4.4).

## Última tarefa (17/12/2026) — mesma compra fotografada duas vezes e comprovantes

- O usuário confirmou que as notas 03 (conta) e 05 (comprovante) são **a mesma compra**. **Decidido e registrado:** aviso na revisão "é a mesma compra?" por mesmo valor no mesmo dia, até 6 h de diferença, **ignorando o nome da loja**; nunca bloqueia; "é a mesma compra" não lança de novo e completa a outra. `comprovante` vira terceiro tipo de documento (sozinho = despesa de um item). Métrica de sombra só depois de recortar o papel.
- **Registrado:** proposta v1.15 (9.1, MVP, P11), arquitetura v0.19 (5.1, 5, 6.3, A15) e modelo de dados v0.10 (`nota.tipo_documento = comprovante`, `nota.mesma_compra_de`, Q11).

## Antes (17/12/2026) — teste de OCR em conta e comprovantes de cartão

- Testadas 3 fotos (1204 × 1600): a conta de restaurante (nota 03) e **2 comprovantes de maquininha** (notas 04 e 05), com RapidOCR 1× e 2×, PaddleOCR leve 1× e médio 1×.
- **Resultado:** os campos essenciais (itens, valores, data/hora, CNPJ com DV, forma de pagamento, final do cartão) saíram certos em **todos** os motores; o rápido levou ~3–5 s. O parser do spike 2 só entende cupom fiscal (0 itens nas três); um **protótipo** novo, escrito e ajustado sobre estas mesmas fotos, extraiu tudo — falta validar com fotos inéditas.
- **A nota 05 parece ser o pagamento da nota 03** (mesmo total, 39 min depois), mas o **nome da loja difere**: o aviso de duplicata aprovado (loja + data/hora + total) não pegaria, e a despesa seria lançada duas vezes.
- **Métrica de sombra (P11) deu alarme falso** nos 2 comprovantes (137 e 151, contra 85 da foto ruim do spike 1), com OCR perfeito: ela mede o fundo da mesa junto. Precisa recortar o papel antes.
- Decisões tomadas e registradas na tarefa seguinte (acima).
- Scripts e cache na pasta temporária da sessão (não versionados).

## Mesma data, antes (17/12/2026) — conta de restaurante (sem nota fiscal)

- Analisada **visualmente** (sem rodar o OCR) a foto de uma conta de restaurante: 6 itens, subtotal R$ 131,00 + serviço de 10% R$ 13,10 = R$ 144,10; valores conferem. Sem CNPJ, chave, QR Code nem forma de pagamento.
- **Decidido:** conta sempre considerada paga, sem perguntar; taxa de serviço incluída se impressa, removível e rateada pelo consumo; fonte de pagamento sugerida em destaque na revisão; contas sem nota fiscal aceitas normalmente; possível duplicata gera aviso, sem bloquear.
- **Registrado:** proposta v1.12 (9.1 "Contas sem nota fiscal", UC1, MVP, P5), arquitetura v0.17 (5, 6.3, A14) e modelo de dados v0.7 (`item.tipo = servico`, `nota.tipo_documento`, Q9).

## Mesma data, antes (17/12/2026) — custo de processamento do OCR

- Estimado o custo se todas as fotos tivessem a qualidade da nota 2: ~10–15 s por nota na VPS (só o OCR rápido), ~1 h de CPU/mês para 300 notas; custo marginal praticamente zero (a VPS é custo fixo). Risco: o caminho pesado com ampliação 2× (218 s local) pode estourar o tempo máximo do job.
- **Registrado:** arquitetura v0.13 (F16 provisório, novo F18 com tempos máximos por etapa da cascata — QR 3 s, OCR pesado 3 min, sem retentativa —, 7.3 capacidade); proposta v1.8 (passo 4 do pipeline, P7).
- **Avaliação de qualidade da foto (ideia do usuário, aprovada):** camada 1 no PWA antes do envio, no **MVP** (QR ao vivo, resolução, sombra, exposição, enquadramento; aviso com "tirar outra foto" ou "usar mesmo assim", nunca bloqueia); camada 2 (esperar o OCR rápido e oferecer nova foto) **depois do MVP**. Teste nas 2 fotos: nitidez sozinha engana (a pior pontuou mais); **sombra** separou bem (85 × 23). Registrado em proposta v1.9 (9.1 passo 1, nova **P11** de calibração), arquitetura v0.14 (5.1, métrica em 11.4) e modelo de dados v0.4 (`nota.qualidade_captura`).
- **Fila de envio sem internet no PWA (aprovada, MVP):** a foto é salva primeiro no celular (IndexedDB) e enviada quando houver conexão (Background Sync no Android; ao abrir o app no iPhone); token pedido só no envio; `id_cliente` gerado no celular garante que repetir o envio não duplica a nota; foto apagada só após o `202`; limite de 20 notas; aviso de nota parada há 3 dias. Registrado em proposta v1.10 (9.1 passo 1, 9.3, MVP, nova **P12**), arquitetura v0.15 (5.2 com diagrama, C22) e modelo de dados v0.5 (`nota.id_cliente`, `nota.capturada_em`).
- **Lançamento manual sem internet (aprovado, MVP):** mesma fila; formulário com dados do lar guardados no celular; servidor aplica as regras no envio (competência pela data da compra; mês fechado → lançamento atrasado; dado desatualizado → "precisa da sua atenção"). Sem internet só se **cria** e **consulta** (somente leitura); confirmar, contestar, editar, acertar e fechar exigem conexão. Registrado em proposta v1.11 (9.3, UC2, MVP, P12), arquitetura v0.16 (5.2, C22) e modelo de dados v0.6 (`despesa.id_cliente`, `criada_no_aparelho_em`).

## Sessão anterior (16/12/2026) — spike 2 de OCR

- Segunda foto de cupom (outro supermercado de Ibirama/SC, 6 itens com descontos, imagem comprimida 1204×1600) processada com todos os motores e um **parser revisado**; a foto do spike 1 foi reprocessada para comparação.
- **Resultado:** na nota em bom estado, **todos os motores acertaram 100%** dos valores, descontos e conferências — até o rápido (~5 s, sem ampliação). Na nota degradada do spike 1, os números se repetiram (PaddleOCR médio 2×: 22/23).
- **QR Code não foi lido** (imagem comprimida demais); a **chave pelo texto impresso + dígito verificador** funcionou como alternativa.
- **Registrado na proposta (v1.7, 9.1 "Spike 2"):** OCR em cascata (rápido primeiro, pesado só se as conferências não fecharem), chave pelo texto com DV, leitura do QR ao vivo no PWA (nova **P10**), forma de pagamento → sugestão da fonte, CNPJ → nome da loja (BrasilAPI), Open Food Facts cobre ~40% dos EANs → catálogo próprio (P6). P5: 2 de ~5 amostras.
- **Arquitetura (v0.12):** F1 não reduzir abaixo de ~3.000 px; JSON de resultado com `pagamento`, `origem_chave`, `motor`; novo **C21** (cupom traz CPF e parte do cartão → resultado do OCR nunca guarda texto bruto).
- **Modelo de dados (v0.3):** `nota.origem_chave`; `resultado` só com campos estruturados.
- Scripts e cache do spike ficam na pasta temporária da sessão (não versionados — a foto tem CPF).

## Sessões anteriores (14–15/12/2026)

- **Proposta (v1.6):** lançamento por voz registrado como pós-MVP (9.4); diagramas de estados da confirmação (4.2) e do fechamento do mês (5.1) convertidos para Mermaid; respostas do modelo de dados refletidas (um lar por usuário, quem lança é quem pagou, renda privada, divisão total também exige confirmação).
- **Arquitetura (v0.11):** estilo arquitetural (monólito modular + serviços satélites); serviço de voz separado (4.8); limites e validação de upload (4.9); observabilidade (11: OpenTelemetry + Grafana Cloud gratuito, histórico agregado local, Sentry gratuito, alertas pelo Telegram); fila no PostgreSQL; VPS na Europa; backup no Backblaze B2 com restic, sem fotos (7.4).
- **Modelo de dados (v0.2):** primeiro modelo completo; questões Q1–Q8 respondidas; princípio registrado: regra de negócio que pode mudar fica no sistema, não no banco (1.2).
- **`CLAUDE.md`** criado, importando os documentos de `docs/`.

---

## Próximo assunto: revisar o site localmente; depois contas e domínio (`site/README.md`)

Estrutura e decisões em `docs/pagina-publica.md`. Textos da home concluídos. O roteiro abaixo é o levantamento original, já incorporado ao documento.

## Roteiro original: página pública do produto (site no ar o quanto antes)

**Por quê agora:** o domínio já está registrado. Colocar uma página no ar cedo dá tempo para o Google descobrir, indexar e começar a confiar no site, e para acumular conteúdo e links — tudo isso leva meses. Quando o MVP ficar pronto, o site já estará consolidado e a entrada será mais orgânica.

**Decisões a tomar:**

1. **O que publicar primeiro**
   - Landing page da proposta: problema, como funciona, diferenciais (foto da nota, quem pagou × de quem era, cortesia, acerto).
   - Lista de espera (e-mail) — exige consentimento e política de privacidade (LGPD).
   - Política de privacidade e termos de uso — também exigidos pela tela de consentimento do login com Google (arquitetura, 4.6).

2. **Onde hospedar agora**
   - A VPS ainda não existe. Opções: hospedagem estática gratuita já (ex.: Cloudflare Pages, Vercel, GitHub Pages) e migrar para a VPS depois, ou já subir a VPS.
   - Regra: **as URLs não podem mudar** na migração (preserva a indexação).
   - Tecnologia: Next.js com páginas estáticas, coerente com a stack (A1/A2) — as páginas públicas são o único lugar onde SEO importa (arquitetura, 4.2).

3. **SEO técnico**
   - Domínio principal: com ou sem `www` (redirecionar o outro com 301); HTTPS obrigatório.
   - `robots.txt`, `sitemap.xml`, URL canônica em todas as páginas.
   - `title` e `meta description` únicos por página; `lang="pt-BR"`.
   - Open Graph e cartão de compartilhamento (WhatsApp, redes sociais).
   - Dados estruturados (schema.org: `SoftwareApplication`, `Organization`, `FAQPage`).
   - Desempenho (Core Web Vitals) e mobile primeiro.
   - **Google Search Console** e Bing Webmaster Tools verificados desde o primeiro dia.

4. **Conteúdo e palavras-chave**
   - Pesquisar os termos que o público busca (ex.: "dividir despesas casal", "app de finanças para casal", "controle de gastos a dois") e escolher o foco de cada página.
   - Avaliar um blog/central de conteúdo com artigos úteis (ex.: como dividir contas em casal, divisão proporcional à renda) — é o que mais gera tráfego orgânico com o tempo.
   - Nome e marca consistentes em todas as páginas e perfis.

5. **Medição**
   - Analytics que respeite a LGPD: self-hosted sem cookies (ex.: Umami, Plausible) ou Google Analytics com banner de consentimento.
   - Metas: inscrições na lista de espera.

**Confirmado:** domínio `instapila.com.br`; nome InstaPila.

---

## Pendências gerais (em ordem sugerida)

1. Página pública do produto: publicação do site, e-mail de contato — `docs/pagina-publica.md`.
2. **P5** — 3 fotos novas testadas em 17/12/2026 (conta e 2 comprovantes); faltam cupons fiscais de farmácia, padaria, posto e **uma foto em resolução original** (tirada pela câmera, não reenviada pelo WhatsApp) para testar o QR Code. Incluir **fotos ruins de propósito** (sombra, tremida, longe, escura) para calibrar os limites de qualidade (P11).
3. Planejamento do MVP (backlog).
4. Pastas vazias `api/` e `frontend/` do commit inicial: o usuário ainda não decidiu se remove (a arquitetura prevê um único app Next.js + serviço de OCR em Python).
5. Alterações sem commit (o commit é feito só pelo usuário).
