import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker.ts';

const env = {
  DB: { prepare: () => ({ bind: () => ({ run: async () => {} }) }) },
  ASSETS: { fetch: async () => new Response('pagina') },
};
const chamar = (caminho: string, init?: RequestInit) => worker.fetch(new Request(`https://instapila.com.br${caminho}`, init), env);

test('só POST em /api/lista chega à lista; o resto são páginas', async () => {
  assert.equal((await chamar('/api/lista', { method: 'POST', body: '{"email":"a@b.com"}', headers: { 'content-type': 'application/json' } })).status, 200);
  assert.equal((await chamar('/api/lista')).status, 405);
  assert.equal(await (await chamar('/termos')).text(), 'pagina');
});
