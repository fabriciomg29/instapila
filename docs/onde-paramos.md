# Onde paramos

> Atualizado em 15/12/2026 · Arquivo de continuidade entre sessões: o que foi feito por último e o que vem a seguir. Atualizar ao fim de cada tarefa.

---

## Última sessão (14–15/12/2026)

- **Proposta (v1.6):** lançamento por voz registrado como pós-MVP (9.4); diagramas de estados da confirmação (4.2) e do fechamento do mês (5.1) convertidos para Mermaid; respostas do modelo de dados refletidas (um lar por usuário, quem lança é quem pagou, renda privada, divisão total também exige confirmação).
- **Arquitetura (v0.11):** estilo arquitetural (monólito modular + serviços satélites); serviço de voz separado (4.8); limites e validação de upload (4.9); observabilidade (11: OpenTelemetry + Grafana Cloud gratuito, histórico agregado local, Sentry gratuito, alertas pelo Telegram); fila no PostgreSQL; VPS na Europa; backup no Backblaze B2 com restic, sem fotos (7.4).
- **Modelo de dados (v0.2):** primeiro modelo completo; questões Q1–Q8 respondidas; princípio registrado: regra de negócio que pode mudar fica no sistema, não no banco (1.2).
- **`CLAUDE.md`** criado, importando os documentos de `docs/`.

---

## Próximo assunto: página pública do produto (site no ar o quanto antes)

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

**A confirmar com o usuário:** qual é o domínio registrado e o nome/marca final do produto.

---

## Pendências gerais (em ordem sugerida)

1. Página pública do produto (acima).
2. **P5** — validar o OCR com mais fotos (notas recentes, farmácia, padaria).
3. Planejamento do MVP (backlog).
4. Pastas vazias `api/` e `frontend/` do commit inicial: o usuário ainda não decidiu se remove (a arquitetura prevê um único app Next.js + serviço de OCR em Python).
5. Nada foi versionado no git ainda (`docs/` e `CLAUDE.md` estão fora de commit).
