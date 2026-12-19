# InstaPila — Página pública

> Versão 0.16 · 18/12/2026 · Status: estrutura, textos da home, hospedagem, tecnologia e analytics definidos; lista de espera a fechar (seção 7)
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
| 1 | **Abertura** | Título principal, uma frase com a proposta e o botão **"Entrar na lista de espera"** (ainda não há app para "começar grátis"). Título: **"Dividir despesas sem briga e sem planilha"**. Frase de apoio: **"Fotografe a nota, marque o que é de cada um e acertem no fim do mês. Nada é cobrado sem o outro concordar."** |
| 2 | **O problema** | Quem paga a maior parte some no fim do mês; a fatura mistura gastos de todos; os gastos viram valores soltos (proposta, 2) |
| 3 | **Como funciona, em 3 passos** | Fotografe a nota → marque o que é de cada um → confirmem e acertem |
| 4 | **Diferenciais** | Cada item da nota; cortesia visível; nada é cobrado sem o outro concordar; funciona sem internet |
| 5 | **Para quem é** | Casais em destaque; repúblicas, famílias, pais separados e viagens. Cada um com link para a sua página, quando existir (seção 4) |
| 6 | **Privacidade** | LGPD, sem venda de dados, fotos apagadas em 90 dias, CPF do cupom não extraído nem salvo (a foto, que pode mostrá-lo, é apagada em 90 dias) |
| 7 | **Perguntas frequentes** | Com marcação FAQPage |
| 8 | **Chamado final e rodapé** | Botão da lista de espera; links para privacidade e termos |

**Fora por enquanto:** preços (até decidir a cobrança), telas do app (até existirem) e depoimentos (até haver usuários).

### 3.1 Textos aprovados

**2. O problema**

> **No fim do mês, a conta não fecha na cabeça de ninguém**
>
> - **Quem paga mais some.** Você passa o cartão o mês inteiro e, no fim, parece que não pagou nada.
> - **A fatura mistura tudo.** O que é seu, o que é do outro e o que é dos dois aparecem na mesma lista.
> - **"R$ 800 no mercado" não diz nada.** Sem os itens, não dá para saber para onde o dinheiro foi nem dividir com justiça.

**3. Como funciona**

> **Da nota ao acerto, em 3 passos**
>
> 1. **Fotografe a nota.** O InstaPila lê os itens e os valores para você conferir. Sem nota, dá para lançar à mão.
> 2. **Marque o que é de cada um.** Seu, do outro ou dividido. Quem pagou decide quanto cobrar.
> 3. **Confirmem e acertem.** Cada um vê o que foi atribuído a si, confirma ou contesta, e o saldo mostra quem deve a quem.

**4. Diferenciais**

> **O que o InstaPila faz de diferente**
>
> - **Item por item.** O mercado deixa de ser um valor único: cada produto pode ser de uma pessoa ou dividido.
> - **Cortesia que aparece.** Pagou R$ 100 pelo outro e quis cobrar só R$ 20? Os R$ 80 ficam registrados como o que você assumiu.
> - **Nada é cobrado no escuro.** Quem vai pagar vê a nota inteira e concorda ou contesta antes de entrar no saldo.
> - **Funciona sem internet.** Fotografe ou lance na hora; o envio acontece quando a conexão voltar.

**5. Para quem é**

> **Para quem divide despesas**
>
> **Casais** *(destaque)*
> Aluguel, mercado, jantar e presente: cada um vê o que é de quem, mesmo quando só um passa o cartão.
>
> - **Repúblicas.** O mercado é de todos, o iogurte não.
> - **Famílias.** As contas da casa divididas entre quem ajuda a pagar.
> - **Pais separados.** Cada gasto com os filhos registrado, para os dois acompanharem.
> - **Viagens.** Um grupo só para a viagem, com saldo separado do resto.

**6. Privacidade**

> **Seus dados são seus**
>
> - **Não vendemos dados.**
> - **Fotos apagadas em 90 dias.** Os itens e valores continuam nos seus lançamentos.
> - **CPF não vira registro.** O InstaPila não extrai nem salva o CPF impresso no cupom.
> - **Feito conforme a LGPD.** Você pode exportar ou excluir seus dados.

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

> **Chega de fazer conta de cabeça**
> Entre na lista de espera e avisamos quando o InstaPila abrir.
>
> **[Entrar na lista de espera]**
> Usamos seu e-mail só para falar do InstaPila. Você pode sair quando quiser.
>
> InstaPila · Privacidade · Termos de uso · contato@instapila.com.br
> © 2026 InstaPila

O endereço `contato@instapila.com.br` ainda precisa ser criado (ex.: Cloudflare Email Routing, que exige o DNS na Cloudflare).

Os textos serão revistos depois que o site estiver pronto e for usado na prática.

---

## 4. Outras páginas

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
| S5 | Hospedagem | ✅ **Cloudflare Pages** (gratuito), site gerado como arquivos estáticos. O site público fica **separado do app para sempre**: site em `instapila.com.br` (Cloudflare), app em `app.instapila.com.br` (VPS). Não há migração e as URLs indexadas não mudam (arquitetura, A16) |
| S6 | Lista de espera: onde guardar os e-mails | ⏳ **Tendência: (a)**, ainda não fechada. (a) Brevo, com confirmação dupla e envio para a lista (plano gratuito, consulta em 17/12/2026: 300 e-mails/dia e selo da Brevo nos e-mails; falta conferir a confirmação dupla); (b) função da Cloudflare com banco D1, sem terceiros, com envio de e-mails por nossa conta |
| S7 | Nome do fundador na página | ✅ **Não aparece:** só a marca InstaPila. Dados estruturados sem `Person` |
| S8 | Tecnologia do site | ✅ **Next.js com páginas estáticas**, coerente com a stack (A1/A2) |
| S9 | Analytics | ✅ **Cloudflare Web Analytics** (seção 6); inscrições contadas na ferramenta da lista de espera |
| S10 | Responsável pelos dados (LGPD) | ✅ **Pessoa física** (sem CNPJ). Política aprovada em [privacidade.md](privacidade.md) |
