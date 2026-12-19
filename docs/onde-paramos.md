# Onde paramos

> Atualizado em 19/12/2026 · Arquivo de continuidade entre sessões: o que foi feito por último e o que vem a seguir. Atualizar ao fim de cada tarefa.

---

## Última tarefa (19/12/2026) — termos, título do Google e ordem do trabalho

- Rascunho dos **termos de uso** em `docs/termos.md` v0.1, a aprovar.
- **Título e descrição** das páginas registrados (página pública v0.17, 5.1).
- **Brevo descartada** (S6); alternativa a decidir. A política de privacidade (v1.1) está com a ferramenta em aberto.
- **Identidade visual:** a conversar. **Contas e domínio** (Cloudflare, DNS, e-mail de contato): último item.

- **Aprovados depois:** termos de uso (v1.0); lista de espera no **Cloudflare D1** (S6; privacidade v1.2, página pública v0.18, arquitetura v0.22); marca **leve e bem-humorada** (S11).

- **Identidade visual decidida:** Moeda amiga (verde e amarelo, Baloo 2 + Nunito) com logo de **moeda toda amarela com R$, sem borda** (`docs/marca/logo-moeda.svg`; página pública v0.19, 3.2). Favicon e ícones gerados em `docs/marca/` (v0.22). Imagem de prévia em `docs/marca/og-image.png` (v0.23).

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

## Próximo assunto: construir o site (precisa de aprovação)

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

1. Página pública do produto: construção do site, e-mail de contato — `docs/pagina-publica.md`.
2. **P5** — 3 fotos novas testadas em 17/12/2026 (conta e 2 comprovantes); faltam cupons fiscais de farmácia, padaria, posto e **uma foto em resolução original** (tirada pela câmera, não reenviada pelo WhatsApp) para testar o QR Code. Incluir **fotos ruins de propósito** (sombra, tremida, longe, escura) para calibrar os limites de qualidade (P11).
3. Planejamento do MVP (backlog).
4. Pastas vazias `api/` e `frontend/` do commit inicial: o usuário ainda não decidiu se remove (a arquitetura prevê um único app Next.js + serviço de OCR em Python).
5. Fazer commit das alterações de 17/12/2026 sobre a conta de restaurante (os documentos anteriores já estão versionados).
