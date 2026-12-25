// Entrada do Cloudflare Workers: as páginas são arquivos estáticos (pasta out); só /api/lista roda código.
import { onRequestPost } from './functions/api/lista.ts';

type Env = Parameters<typeof onRequestPost>[0]['env'] & { ASSETS: { fetch(r: Request): Promise<Response> } };

export default {
  async fetch(request: Request, env: Env) {
    if (new URL(request.url).pathname !== '/api/lista') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return new Response(null, { status: 405, headers: { allow: 'POST' } });
    return onRequestPost({ request, env });
  },
};
