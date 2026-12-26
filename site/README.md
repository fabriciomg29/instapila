# Site público do InstaPila

Site estático (Next.js, `output: 'export'`) no Cloudflare Workers (arquivos estáticos), com um código pequeno (`worker.ts`) para a lista de espera (banco D1). Textos e decisões em [`docs/pagina-publica.md`](../docs/pagina-publica.md).

## Rodar no computador

```bash
npm install
npm run db:local   # cria a tabela no banco local (uma vez)
npm run preview    # gera o site e abre com a função da lista
```

`npm run dev` mostra só as páginas, sem a lista. Testes: `npm test`. Tipos: `npm run typecheck`.

## Publicar (contas e domínio)

1. Cloudflare: criar o banco com `npx wrangler d1 create instapila-lista`, copiar o `database_id` para `wrangler.toml` e criar a tabela com `npx wrangler d1 execute instapila-lista --remote --file=schema.sql`.
2. Cloudflare Workers: conectar o repositório a um Worker chamado `instapila` (o mesmo `name` do `wrangler.toml`). Path `site`, build `npm run build`, deploy `npx wrangler deploy`. Depois, em Domains & Routes, adicionar `instapila.com.br`.
3. Domínio: apontar o DNS de `instapila.com.br` (Registro.br) para a Cloudflare; redirecionar `www` para o domínio sem `www` com 301.
4. E-mail: criar `contato@instapila.com.br` (Email Routing) **antes** de publicar, pois as páginas o citam.
5. Proteção contra abuso: no domínio, Security > regra de rate limiting para `/api/lista` (5 em 10 s por IP, bloquear). O `wrangler.toml` desliga o `workers.dev`, que escaparia da regra.
6. Analytics: ativar o Web Analytics e definir `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` no build (ou ativar a injeção automática da Cloudflare, sem a variável; nunca os dois).
7. Ajustar `PUBLICADO_EM` em `app/site.ts` para o dia da publicação.
8. Verificar o site no Google Search Console e no Bing Webmaster Tools e enviar `sitemap.xml`.

## Lista de espera

```bash
npx wrangler d1 execute instapila-lista --remote --command "select email, criado_em from inscricao order by criado_em"
# pedido de exclusão (LGPD).
# ATENÇÃO: antes de colar, confira que o endereço só tem letras, números e . _ % + - @
# Com aspas ou ponto e vírgula, NÃO rode: o comando pode apagar a lista inteira.
npx wrangler d1 execute instapila-lista --remote --command "delete from inscricao where email = 'pessoa@exemplo.com'"
```
