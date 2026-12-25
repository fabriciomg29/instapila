# InstaPila

Finanças para casais: registra **quem pagou** e **de quem era** cada gasto, até o item da nota fiscal, com confirmação, contestação e negociação entre os membros do lar. Entregue como PWA, pensado para virar SaaS e também como projeto de aprendizado do ciclo completo (front, back, banco, CI/CD, infraestrutura, observabilidade).

**Fase atual:** definição de produto e arquitetura. O **site público** (lista de espera) já está em `site/`; o **app** ainda não tem código. Não escrever código de aplicação sem aprovação explícita do usuário.

## Onde paramos (ler primeiro)

@docs/onde-paramos.md

Ao abrir uma sessão, use esse arquivo para saber o que foi feito por último e qual é o próximo assunto. **Ao terminar cada tarefa**, atualize-o: o que foi feito, o próximo assunto e as pendências, com a data.

## Documentos do projeto (fonte da verdade)

Os documentos abaixo são carregados em toda sessão. Antes de propor ou decidir algo, confira o que já está registrado neles.

- Proposta do sistema (produto, regras de negócio, fases, pendências): @docs/proposta.md
- Arquitetura (serviços, fila, upload, observabilidade, backup, decisões A1–A15): @docs/arquitetura.md
- Modelo de dados (tabelas, estados, saldo, auditoria, questões Q1–Q11): @docs/modelo-de-dados.md
- Página pública (público, estrutura da home, SEO, decisões S1–S9): @docs/pagina-publica.md

## Como trabalhar neste projeto

- **Idioma:** conversa e documentos em português do Brasil.
- **Diagramas:** sempre em **Mermaid** (fluxograma, sequência, estados, ER), nunca em ASCII.
- **Ao alterar um documento:**
  - incremente a versão e a data no cabeçalho (`> Versão X.Y · DD/MM/AAAA · Status: …`);
  - mantenha os três documentos coerentes entre si (uma decisão que afeta outro documento é refletida nele, com referência cruzada, ex.: "ver arquitetura, 4.9");
  - decisões vão para a tabela de decisões (arquitetura, seção 12) ou de questões (modelo de dados, seção 12); pendências para a proposta, seção 12.
- **Sem serviços pagos:** preferir soluções gratuitas e self-hosted. Planos gratuitos de terceiros são aceitos quando decididos (Grafana Cloud, Sentry, Backblaze B2).
- **Regras de negócio que podem mudar ficam no sistema (services), não no banco.** O banco garante só integridade estrutural, isolamento entre lares, idempotência e invariantes matemáticas (modelo de dados, 1.2).
- **Serviços pesados são satélites:** cada capacidade pesada (OCR, voz) é um serviço próprio, sem regra de negócio, ligado ao núcleo Next.js pela fila no PostgreSQL (arquitetura, 1.1).
- **LGPD:** nenhum dado pessoal em logs, traces, erros ou alertas; minimização em backup e retenção.
- Ao recomendar algo, dar uma recomendação clara e registrar só depois que o usuário aprovar.

## Estado do repositório

- `docs/` — os documentos acima.
- `api/` e `frontend/` — pastas vazias do commit inicial. A arquitetura decidida é **um único app Next.js** (front + API) mais o serviço Python de OCR (arquitetura, 4.3); a estrutura de pastas será criada quando a implementação começar.
- `site/` — site público (Next.js estático + função da lista de espera, Cloudflare Workers). Ver `site/README.md`.
