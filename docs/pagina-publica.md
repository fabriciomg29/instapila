# InstaPila — Página pública

> Versão 0.66 · 25/12/2026 · Status: estrutura, textos, hospedagem, tecnologia, analytics, lista de espera e identidade visual definidos (seção 7)
> Complementa a [proposta do sistema](proposta.md) (produto e público) e a [arquitetura](arquitetura.md) (stack, 4.1–4.2).

---

## 1. Objetivo

Colocar o site no ar **antes do produto**, para que o Google descubra, indexe e passe a confiar no domínio enquanto o MVP é construído. Indexação, autoridade e links levam meses. Quando o app ficar pronto, o site já estará consolidado.

- **Domínio:** `instapila.com.br`.
- **Meta da primeira versão:** inscrições na lista de espera.
- **Princípio:** pouco conteúdo, mas bom. Nenhuma página rasa criada só por palavra-chave.

---

## 2. Público

**"Quem divide despesas"**: casais, repúblicas, famílias, pais separados e amigos em viagem.

- O diferencial do produto ("quem pagou × de quem era", cortesia visível, nada cobrado sem o outro concordar) serve a qualquer despesa dividida, não só ao casal.
- **Casais continuam como primeiro destaque**, por ser o maior público.
- **Pais separados** dividindo as despesas dos filhos: dor forte (desconfiança, disputa por valor, necessidade de registro) e pouco atendida em português.
- **Uso individual** funciona (espaço pessoal, modelo de dados Q1), mas **não é anunciado** no lançamento: como "finanças pessoais para todos", o InstaPila perderia o diferencial e disputaria buscas dominadas por bancos, Mobills e Organizze.
- **SEO:** termos como "dividir despesas em casal", "dividir contas da república", "despesas dos filhos com pais separados" e "dividir gastos da viagem" têm pouca concorrência e são alcançáveis por um domínio novo.

> A proposta (seção 1, Visão) ainda fala em "finanças para casais". A mudança de público precisa ser refletida nela (pendência, seção 7).

---

## 3. Home — estrutura

Uma página, nesta ordem:

| # | Seção | Conteúdo |
|---|---|---|
| 1 | **Abertura** | Título principal, uma frase com a proposta e o botão **"Entrar na lista de espera"** (ainda não há app para "começar grátis"). Título: **"Dividir despesas sem briga e sem planilha"**. Frase de apoio: **"Fotografe a nota, marque o que é de cada um e acertem no fechamento das contas. Nada é cobrado sem o outro concordar."** |
| 2 | **O que é o InstaPila?** | Explicação direta para quem chega sem contexto: o que o app é, um exemplo ("você paga o mercado, marca o que era do Pedro…") e dois cartões, **O que ele faz** (lê a nota, registra quem pagou e de quem era, pede confirmação, mostra o saldo, guarda a cortesia) e **O que ele não faz** (não mexe no dinheiro, não pede acesso ao banco, não decide por você, não é app de orçamento ou investimentos) |
| 3 | **Como funciona, em 3 passos** | Fotografe a nota → marque o que é de cada um → confirmem e acertem |
| 4 | **Para quem é** | Casais em destaque; repúblicas, famílias, pais separados e viagens. Cada um com link para a sua página, quando existir (seção 4) |
| 5 | **O problema** | Quem paga a maior parte some no fim do mês; a fatura mistura gastos de todos; os gastos viram valores soltos (proposta, 2) |
| 6 | **Diferenciais** | Cada item da nota; cortesia visível; nada é cobrado sem o outro concordar; funciona sem internet |
| 7 | **Privacidade** | LGPD, sem venda de dados, fotos apagadas em 90 dias, CPF do cupom não extraído nem salvo (a foto, que pode mostrá-lo, é apagada em 90 dias) |
| 8 | **Perguntas frequentes** | Com marcação FAQPage |
| 9 | **Chamado final e rodapé** | Botão da lista de espera; links para privacidade e termos |

**Fora por enquanto:** preços (até decidir a cobrança), telas do app (até existirem) e depoimentos (até haver usuários).

**Seção nova (23/12/2026):** "O que é o InstaPila?" entra logo depois da abertura, porque quem chega sem contexto não entendia o que o app faz só pelo título e pelo cupom.

**Ordem (23/12/2026):** "Para quem é" sobe para logo depois dos 3 passos, para o visitante ver cedo se a proposta é para ele; as demais seções seguem na ordem acima. A numeração dos textos aprovados (3.1) é a antiga e não indica a ordem na página.

### 3.1 Textos aprovados

Os títulos curtos de cada item (em negrito) não levam ponto final.

O cupom da abertura mostra um **churrasco de 4 pessoas**: carne e carvão de todos, cerveja de quem bebe, sorvete só seu; total R$ 278,00, você recebe R$ 185,00 no início. Os amigos são fictícios (Pedro, João e Juca, que não bebe). O visitante **toca na etiqueta** de um item e **escolhe quem divide** (Você, Pedro, João, Juca; dá para desmarcar todos, e então você paga sozinho), em botões que abrem e fecham suavemente (desmarcados ficam com texto e borda cinza); o rodapé tem a linha "TOTAL A RECEBER" (no mesmo formato do "TOTAL R$", sem destaque amarelo), com o nome e o valor de cada amigo logo abaixo, na hora, com um destaque em cada valor que muda (o número dá um pulinho de tamanho; sem efeito ao abrir a página nem para quem desativa animações); a sobra dos centavos fica com quem pagou. A imagem de compartilhamento é fixa.

**2. Como funciona**

> **Fotografou, Marcou e Acertou**
>
> 1. **Fotografe a nota**\
>    O InstaPila lê os itens e os valores para você conferir. Sem nota, dá para lançar à mão.
> 2. **Marque o que é de cada um**\
>    Seu, do outro ou dividido. Quem pagou decide quanto cobrar.
> 3. **Confirmem e acertem**\
>    Cada um vê o que foi atribuído a si, confirma ou contesta, e o saldo mostra quem deve a quem.

**3. O problema**

> **Cadê o dinheiro?**
>
> - **Quem paga mais parece que não pagou nada**\
>   Você passa o cartão o mês todo, mas ninguém soma o que saiu do seu bolso.
> - **A fatura mistura tudo**\
>   O seu, o do outro e o dos dois, tudo na mesma lista.
> - **"R$ 800" não diz nada**\
>   Sem os itens, não dá para dividir com justiça.

Cada item é um cartão com uma cena ilustrativa (quanto você pagou × quanto aparece; lançamentos da fatura com "de quem?"; "R$ 800 no mercado" com interrogações).

**4. Diferenciais**

> **O pulo do gato**
>
> - **Item por item**\
>   Cada produto pode ser de um ou dividido.
> - **Cortesia que aparece**\
>   O que você deixou de cobrar fica registrado.
> - **Nada é cobrado no escuro**\
>   Só entra no saldo depois que a pessoa concorda.
> - **Funciona sem internet**\
>   Fotografe na hora, até no fundo do mercado.

**5. Para quem é**

> **Quem divide com você?**
>
> **Casais** *(destaque)*
> Cada um vê o que é de quem, mesmo quando só um passa o cartão.
>
> - **Repúblicas**\
>   O mercado é de todos, o iogurte não.
> - **Famílias**\
>   As contas da casa divididas entre quem ajuda a pagar.
> - **Pais separados**\
>   Cada gasto com os filhos registrado para os dois.
> - **Viagens**\
>   Um grupo só para a viagem, separado do resto.

**6. Privacidade**

> **Seus dados são seus**
>
> - **Dados protegidos**\
>   Não vendemos nem repassamos a anunciantes.
> - **Fotos apagadas em 90 dias**\
>   Os itens e valores continuam com você.
> - **CPF não vira registro**\
>   Não extraímos nem salvamos.
> - **Seguimos a LGPD**\
>   Você leva ou apaga quando quiser.

Nas seções 4 a 6, cada item é um cartão com uma cena ilustrativa (não são telas do app). Testado um estilo retrô (anos 60 a 90) nos cartões e **descartado** por ficar chamativo demais.

No cartão **Casais**, ao passar o mouse (ou tocar), as moedas balançam e cada etiqueta gira no eixo X e mostra uma frase:

| Etiqueta | Frase |
|---|---|
| Aluguel | Entra todo mês como conta fixa, já dividido do jeito que vocês combinaram. |
| Mercado | Fotografe o cupom e marque o que é seu, da outra pessoa ou dos dois. |
| Jantar | A conta do restaurante serve mesmo sem nota fiscal, com o serviço dividido pelo consumo. |
| Presente | Se você pagou e não quer cobrar, o valor fica registrado como cortesia. |

Quem desativa animações no aparelho vê só a frase.

**7. Perguntas frequentes**

> **Perguntas frequentes**
>
> **O InstaPila já está disponível?**  
> Ainda não. Estamos construindo. Entre na lista de espera e avisamos por e-mail quando abrir.
>
> **Quanto vai custar?**  
> Entrar na lista é gratuito. O preço do app ainda não foi definido.
>
> **A outra pessoa precisa usar também?**  
> Para confirmar ou contestar o que foi atribuído a ela, sim, com a própria conta.
>
> **Precisa ser casal?**  
> Não. Serve para qualquer grupo que divide despesas.
>
> **E se não tiver nota fiscal?**  
> A conta do restaurante e o comprovante da maquininha também servem, e dá para lançar à mão.
>
> **Preciso conectar meu banco?**  
> Não. Você fotografa a nota ou lança o gasto.
>
> **Preciso baixar na loja de aplicativos?**  
> Não. O InstaPila abre no navegador e pode ser instalado na tela inicial do celular.

**8. Chamado final e rodapé**

O chamado final fica numa faixa de **fundo branco** (com divisória fina em cima), com um cartão no padrão das outras seções (branco, borda Mata, sombra deslocada), com uma cena de moedas amarelas no alto; não é mais uma faixa amarela. O rodapé é uma faixa verde Mata: marca com a frase "Dividir despesas sem briga e sem planilha" à esquerda, links (privacidade, termos e e-mail) em coluna à direita e, depois de uma divisória, o © 2026.

Espaçamento: cada seção tem 60 px de respiro vertical em cima e embaixo, em qualquer tela, o título fica a 2,25 rem do conteúdo e o chamado final tem uma divisória fina sobre as perguntas frequentes (mesmo fundo). Os cartões têm 1 rem de margem interna (antes .75 rem) e 1,25 a 1,5 rem entre a cena e o texto. Título e texto ficam mais afastados: 0,6 a 0,7 rem nos cartões e 1,5 rem entre o título da abertura e a frase de apoio.

> **Chega de fazer conta de cabeça**
> O InstaPila ainda está em desenvolvimento: estamos construindo um app para dividir despesas item por item, sem planilha e sem briga. Entre na lista de espera e avisamos por e-mail assim que ele abrir, com as novidades do caminho.
>
> **[Entrar na lista de espera]**
> Usamos seu e-mail só para falar do InstaPila. Você pode sair quando quiser.
>
> InstaPila · Privacidade · Termos de uso · contato@instapila.com.br
> © 2026 InstaPila

O endereço `contato@instapila.com.br` ainda precisa ser criado (ex.: Cloudflare Email Routing, que exige o DNS na Cloudflare).

Os textos serão revistos depois que o site estiver pronto e for usado na prática.

### 3.2 Identidade visual

- **Tom:** leve e bem-humorado, sem exagero.
- **Logo:** moeda amarela em dois tons, divididos por uma linha branca, com **R$** em verde, sem borda, ao lado do nome "InstaPila" (I e P maiúsculos). Arquivo: [marca/logo-moeda.svg](marca/logo-moeda.svg).
- **Cores:** Mata `#0F4D31`, Folha `#2FB574`, Moeda `#FFCB2E` (tom escuro `#F5B800`), Hortelã `#EAF8EF`.
- **Formulários:** sem rótulo visível (o texto "Seu e-mail" fica dentro do campo); no foco, borda e brilho em `#F5B800`, em todos os campos e botões de formulário.
- **Fontes:** Baloo 2 (títulos e nome) e Nunito (texto).
- [Estudo visual](https://claude.ai/artifact/7WSyy3eGuznT2FiJmt3o1a).

Ícones em `marca/`: `favicon.svg`, `favicon.ico` (16, 32 e 48 px), `apple-touch-icon.png` (180 px), `icon-192.png` e `icon-512.png`. As letras já são curvas (não dependem da fonte); no favicon o R$ é um pouco maior.

Ilustrações dos 3 passos: cenas desenhadas em HTML e CSS, no mesmo estilo das demais seções (cartão com borda Mata e sombra deslocada, fundos lisos da marca): cupom na mira da câmera sobre fundo amarelo; itens com etiquetas "dos dois", "do outro" e "seu" sobre fundo laranja-claro; e dois celulares (Você − 77,70 em vermelho, Pedro + 77,70 em verde) com a moeda no meio sobre fundo verde. Substituem os desenhos a lápis, que destoavam do resto do site e ficam guardados em [marca/passos/](marca/passos/).

Imagem de prévia (Open Graph, 1200 × 630): [marca/og-image.png](marca/og-image.png), com logo, título, endereço e um cupom de exemplo.

---

## 4. Outras páginas

**Todos os links do site abrem na mesma aba** (22/12/2026, revoga a regra de nova aba do mesmo dia): cartões, links de texto, menu, logo e rodapé.

**Páginas de assunto (21/12/2026, no ar no site local):** cada seção da home com cartões leva a uma página de grupo (`/como-funciona`, `/cade-o-dinheiro`, `/diferenciais`, `/para-quem-e`, `/seus-dados`) e **cada cartão tem a sua própria página** (`/grupo/assunto`, 19 no total), para que cada assunto seja indexado e compartilhado sozinho. A página do grupo traz a apresentação, um cartão por assunto, perguntas frequentes e a lista de espera. A página do assunto traz o texto com cena e exemplo em forma de história (personagens fictícios), "Veja também" com os outros assuntos do grupo, **todas as perguntas** (as do assunto e as do grupo, com FAQPage e BreadcrumbList), a lista de espera e o rodapé. Clicar em um cartão da home abre a página do assunto. O conteúdo fica em `site/app/assuntos.tsx`; as rotas são `app/[grupo]` e `app/[grupo]/[assunto]`. Todas estão no sitemap.

| Grupo | Páginas de assunto |
|---|---|
| `/como-funciona` | sem páginas próprias: seções `#fotografe-a-nota`, `#marque-o-que-e-de-cada-um`, `#confirmem-e-acertem` |
| `/cade-o-dinheiro` (história de Ana e Bruno) | sem páginas próprias: seções `#quem-paga-mais-some`, `#fatura-mistura-tudo`, `#valor-solto` |
| `/diferenciais` (comparativo com a planilha) | sem páginas próprias: seções `#item-por-item`, `#cortesia`, `#nada-cobrado-no-escuro`, `#sem-internet` |
| `/para-quem-e` | `casais`, `republicas`, `familias`, `pais-separados`, `viagens` |
| `/seus-dados` | seções `#nao-vendemos-dados`, `#fotos-apagadas-em-90-dias`, `#cpf`, `#lgpd`; página própria só para `direitos-e-deveres` (só texto, sem cartão na página do grupo; **rascunho a revisar**: compromissos do InstaPila, direitos e deveres do usuário, regras entre as pessoas do grupo, o que o InstaPila não é; avisa que não vale como contrato) |

**Textos (22/12/2026):** cada grupo e cada assunto ganhou apresentação mais longa (3 a 4 frases) e o corpo dos assuntos passou a ter subtítulos (`h3`). O título de `/como-funciona` é "Fotografe, Marque e Acerte" e o de `/diferenciais`, "O pulo do gato"; na home e no rodapé, a seção dos passos se chama "Fotografou, Marcou e Acertou" (iniciais maiúsculas onde o usuário lê). O título (h1) de `/para-quem-e` é **"Quem pode usar?"** e o de `/para-quem-e/pais-separados`, **"Pais separados"** (menu, rodapé e título do Google não mudaram). Em `/cade-o-dinheiro`, o primeiro assunto passou a se chamar **"Quem paga mais parece que não pagou nada"** (título, h1, descrição e cartão da home).

**`/como-funciona` (24/12/2026):** a página do grupo traz o conteúdo completo dos 3 passos, um depois do outro, no lugar dos cartões. As páginas de cada passo foram removidas: os links (home e rodapé) levam à seção (`/como-funciona#fotografe-a-nota`, etc.). O mesmo vale para `/cade-o-dinheiro`: relato de Ana e Bruno, três seções numeradas (sem as aberturas longas) e um único quadro "com o InstaPila" no fim. O mesmo vale para `/diferenciais` e `/seus-dados` (seções sem número). Só `/para-quem-e` segue com cartões e páginas próprias; com `/seus-dados/direitos-e-deveres`, são 6 páginas de assunto.

**"Veja também" (24/12/2026):** nas páginas de grupo (antes "Continue lendo") e de assunto, é um carrossel (Swiper): passa sozinho a cada 4 s (para com o mouse ou o foco em cima e com "reduzir animações"), com arraste e bolinhas; as setas, ao lado dos cartões, aparecem só no computador. Mostra os outros grupos e os assuntos deles. O "Veja também" das páginas de assunto segue o mesmo padrão, com os outros assuntos do grupo primeiro.

**Títulos curtos (24/12/2026):** o título (h1) das páginas de assunto não usa ":" nem "InstaPila para…"; de preferência repete o nome do cartão (ex.: "Casais", "Cortesia que aparece", "Fotografe a nota"). Os títulos do Google (`title`) não mudaram.

Cada página precisa de texto de verdade (nenhuma página rasa, seção 1). Para pais separados, a página diz que o InstaPila só organiza o registro dos gastos e não substitui acordo nem decisão judicial.

### 4.1 Comportamento do site (22 e 23/12/2026)

- **Fundos da home** alternam entre verde-claro e branco: abertura (verde-claro), O que é o InstaPila? (branco), passos (verde-claro), Quem divide com você? (branco), Cadê o dinheiro? (verde-claro), O pulo do gato (escuro), Seus dados são seus (branco), perguntas frequentes (verde-claro) e chamado final (branco). Nas páginas de grupo e de assunto o chamado final também é branco; quando a seção anterior é branca, a divisória fina o separa.

- **Cabeçalho fixo** no topo ao rolar. No topo da página é transparente e sem borda; depois de rolar ganha fundo branco translúcido com desfoque (efeito vidro) e sombra suave. O item do menu da página atual fica marcado, com o mesmo estilo do hover. Altura de 63 px, guardada na variável `--cab`; ela alimenta o `scroll-padding-top` (âncoras, foco e volta do navegador não ficam sob o cabeçalho) e a posição da cena que acompanha o texto. **Se o tamanho do cabeçalho mudar, ajustar `--cab`.**
- **Voltar ao mesmo ponto:** ao clicar em um link para outra página, o endereço atual passa a guardar o `#id` da seção em que a pessoa estava (`passos`, `cade-o-dinheiro`, `pulo-do-gato`, `para-quem-e`, `seus-dados`, `assuntos`, `relacionados`); ao voltar pelo navegador, a página rola direto para essa seção, sem cálculo de posição.
- **Passo anterior / próximo passo** no fim de cada passo de `/como-funciona` (e "Anterior / Próximo" em `/cade-o-dinheiro`): texto simples, sem borda nem fundo. Não se aplica aos outros grupos, cujos assuntos são independentes.
- **Botão "Voltar ao topo"** (canto inferior direito), que aparece depois de rolar.
- **Bolinha da lista de espera (só na home):** quando o botão da abertura sai da tela, aparece aos poucos uma bolinha amarela com um envelope na lateral direita, no centro da tela (no celular, no canto inferior direito, logo acima do botão de voltar ao topo), com anel que pulsa e envelope que balança de leve. Na primeira vez abre um rótulo "Entrar na lista de espera" por 4 s; depois, só com o mouse ou o foco (e fecha ao sair). Leva ao formulário final e foca o campo de e-mail. Depois de aparecer, **fica na tela** (inclusive ao voltar ao topo) e só some quando a pessoa entra na lista. Com "reduzir animações", sem pulso nem balanço.
- **Cartões "Veja também" e "Continue lendo"** com cenas de mesma altura; o cartão "Quem divide com você?" aparece sem moedas.

| Página | Quando | Observação |
|---|---|---|
| `/privacidade` | **Primeira versão** | Exigida pela lista de espera (LGPD) e, depois, pela tela de consentimento do login com Google (arquitetura, 4.6) |
| `/termos` | Primeira versão ou antes do MVP | Também exigida pelo login com Google |
| `/casais`, `/republica`, `/pais-separados`, `/viagem` | Depois da home | Uma página por público, com as palavras-chave dele |
| Calculadora de divisão de contas (50/50 ou proporcional à renda) | Depois da home | Ferramenta gratuita no tema do produto: atrai buscas e links |
| Guias | 1 a 2 por mês | Ex.: "Como dividir as contas em casal", "Divisão proporcional à renda: como calcular", "Conta conjunta ou separada?". Seções em H2, fontes citadas, perguntas frequentes e chamado para o app no final |

---

## 5. SEO técnico

- Páginas **estáticas**, com o texto pronto no HTML (sem depender de JavaScript).
- Um endereço só: com ou sem `www`, o outro redireciona com 301; HTTPS obrigatório.
- Em cada página: `title` e `meta description` próprios, URL canônica, `lang="pt-BR"`.
- Imagem de prévia (Open Graph, 1200 × 630) para WhatsApp e redes sociais.
- `robots.txt` e `sitemap.xml` com **datas reais** de alteração, incluindo privacidade e termos.
- Dados estruturados (schema.org): `Organization` e `WebSite` na home; `FAQPage` nas perguntas; `Article` nos guias; `SoftwareApplication` quando o app existir.
- Desempenho (Core Web Vitals) e mobile primeiro.
- **Google Search Console** e **Bing Webmaster Tools** verificados desde o primeiro dia.

**Referência analisada (17/12/2026):** um site de finanças em Next.js com bom SEO técnico. Vale copiar: HTML pronto no servidor, redirecionamento para uma versão só, imagem de prévia, dados estruturados, conteúdo (guias e calculadoras) como principal fonte de visitas. Evitar: Google Analytics sem consentimento, termos e privacidade fora do sitemap, datas do sitemap todas iguais, muitas páginas rasas por palavra-chave, perguntas da home sem marcação FAQPage.

### 5.1 Título e descrição para o Google

| Página | `title` | `meta description` |
|---|---|---|
| Home | InstaPila: dividir despesas sem briga e sem planilha | Fotografe a nota, marque o que é de cada um e acertem no fechamento das contas. Para casais, repúblicas, famílias e viagens. Entre na lista de espera. |
| `/privacidade` | Política de privacidade · InstaPila | Que dados o site do InstaPila trata, para quê, por quanto tempo e como exercer seus direitos pela LGPD. |
| `/termos` | Termos de uso · InstaPila | As regras de uso do site do InstaPila e da lista de espera. |

A prévia de compartilhamento (Open Graph) usa o mesmo título e descrição da home.

### 5.2 Implementação

Construído em `site/` (19/12/2026), ainda **não publicado**: home, `/privacidade`, `/termos`, `/obrigado` (sem indexação), sitemap, robots e a função `POST /api/lista` (D1), com campo-armadilha contra robôs e resposta igual para e-mail repetido. Passos para publicar em [site/README.md](../site/README.md).

---

## 6. Medição

- **Cloudflare Web Analytics**: gratuito e sem cookies, então dispensa banner de consentimento.
- Meta: inscrições na lista de espera.

---

## 7. Decisões e pendências

| # | Decisão | Situação |
|---|---|---|
| S1 | Domínio | ✅ `instapila.com.br` |
| S2 | Público da página | ✅ **Quem divide despesas**, casais em destaque; uso individual não anunciado (seção 2). **Pendente:** refletir na proposta (1, Visão) |
| S3 | Estrutura da home | ✅ Seção 3 |
| S4 | Textos da home | ✅ Aprovados (seções 3 e 3.1); melhorias serão apontadas com o site em uso |
| S5 | Hospedagem | ✅ **Cloudflare Workers** (plano gratuito; em 25/12/2026, no lugar do Pages), site gerado como arquivos estáticos. O site público fica **separado do app para sempre**: site em `instapila.com.br` (Cloudflare), app em `app.instapila.com.br` (VPS). Não há migração e as URLs indexadas não mudam (arquitetura, A16) |
| S6 | Lista de espera: onde guardar os e-mails | ✅ **Cloudflare D1**, gravado pelo código do Worker (Brevo descartada). Sem e-mail de confirmação na primeira versão; como enviar o aviso de lançamento fica para depois |
| S7 | Nome do fundador na página | ✅ **Não aparece:** só a marca InstaPila. Dados estruturados sem `Person` |
| S8 | Tecnologia do site | ✅ **Next.js com páginas estáticas**, coerente com a stack (A1/A2) |
| S9 | Analytics | ✅ **Cloudflare Web Analytics** (seção 6); inscrições contadas na ferramenta da lista de espera |
| S10 | Responsável pelos dados (LGPD) | ✅ **Pessoa física** (sem CNPJ). Política aprovada em [privacidade.md](privacidade.md) |
| S11 | Tom e identidade da marca | ✅ **Leve e bem-humorada**; logo (moeda amarela com R$), cores e fontes na seção 3.2 |
