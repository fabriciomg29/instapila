# InstaPila — Segurança

> Versão 0.3 · 26/12/2026 · Status: análise do site público (`site/`) feita por revisão de código; correções de código aplicadas; pendências de publicação em aberto
> Complementa a [página pública](pagina-publica.md) (5.2) e a [arquitetura](arquitetura.md) (segurança do app: 4.4, 4.9, 8).

---

## 1. Escopo

Vale para o **site público**: páginas estáticas e a função `POST /api/lista` (Cloudflare Workers + D1). O app ainda não tem código.

É uma revisão de código, **não um teste de invasão**. HTTPS, cabeçalhos e regras da Cloudflare só podem ser conferidos com o site no ar. Referência: OWASP Top 10 (2025).

**Situação:** ✅ resolvido · 🔴 pendência de suma importância · 🟡 pendência menor

## 2. Achados

| # | Situação | Risco | Problema | Solução | OWASP |
|---|---|---|---|---|---|
| V1 | ✅ Resolvido (24/12) | Médio | A validação aceitava aspas e `;`. Um e-mail forjado, colado no comando de exclusão do README, podia apagar a lista inteira | A função aceita só letras, números e `. _ % + -`; o README manda conferir o endereço antes de colar. Testado | A05 Injeção |
| V2 | ✅ Resolvido (26/12) | Médio | Sem limite de envios: um robô que ignore o campo invisível enche o banco e esgota a cota gratuita | Regra na Cloudflare para `/api/lista`: 5 envios em 10 s por IP, depois bloqueio de 10 s (testado). Não segura robô lento: se houver abuso, Turnstile | A06 Desenho inseguro |
| V3 | 🔴 Pendência — antes do primeiro e-mail à lista | Médio | Qualquer pessoa pode inscrever o e-mail de outra; não há como provar o consentimento, que é a base legal declarada | Confirmar a inscrição por e-mail antes de enviar novidades | A06 Desenho inseguro |
| V4 | ✅ Resolvido (24/12) | Baixo | Sem Content-Security-Policy | `site/scripts/csp.mjs` grava a política em cada página após o build, com o hash dos scripts embutidos; `frame-ancestors` em `_headers`. Testado no navegador, no computador | A02 Configuração |
| V5 | ✅ Resolvido (24/12) | Baixo | A resposta da API saía sem cabeçalhos de segurança (`_headers` não vale para funções) | `nosniff` e `Cache-Control: no-store` definidos na função. Testado | A02 Configuração |
| V6 | 🔴 Pendência — antes de publicar | Alto se ocorrer | Invasão das contas (Cloudflare, Registro.br, GitHub) daria controle do site e da lista | Verificação em duas etapas nas três contas | A07 Autenticação |
| V7 | ✅ Resolvido (25/12) | Médio | Alguém pode enviar mensagens se passando por `@instapila.com.br` | SPF e DKIM do Email Routing e DMARC `p=reject` publicados; conferidos no DNS | — |
| V8 | ✅ Resolvido (26/12) | Baixo | Os endereços `*.workers.dev` eram públicos, gravavam no banco de produção e escapavam do limite de envios | `workers_dev` e `preview_urls` desligados no `wrangler.toml` (vale após a publicação) | A02 Configuração |
| V9 | 🟡 Pendência | Baixo | Sair da lista e apagar após 12 meses dependem de ação manual (LGPD) | Definir rotina ou link de saída antes do primeiro envio | — |
| V10 | 🟡 Pendência | Baixo | Sem verificação automática de dependências nem alerta de falha na lista | `npm audit` no CI e aviso de erro da função | A03 / A09 |

## 3. O que já estava certo

| Item | Situação encontrada |
|---|---|
| SQL | Parametrizado |
| XSS | Nenhum dado de usuário é colocado no HTML |
| Acesso à lista | Não há leitura pela web |
| Envio de outros sites | Recusado pela origem |
| E-mail repetido | Resposta igual à de um novo: não revela quem está na lista |
| Logs | O e-mail não é registrado |
| Erros | Mensagem genérica, sem detalhe interno |
| Cabeçalhos | `nosniff`, `DENY`, `Referrer-Policy`, `Permissions-Policy` e HSTS |
| Segredos | Nenhum no repositório; `.dev.vars` e `.wrangler/` ignorados |
| Dependências | Com arquivo de trava; `npm audit` sem vulnerabilidades em 24/12/2026 |

## 4. Cuidados ao mudar o site

| Mudança | O que conferir |
|---|---|
| Novo script, fonte, imagem ou serviço de outro domínio | Liberar o endereço em `site/scripts/csp.mjs`, senão o navegador bloqueia |
| Publicação | Usar `npm run build` (e não `next build`), que aplica a política |
| Ativar o Web Analytics | Conferir no console do navegador se nada foi bloqueado |
