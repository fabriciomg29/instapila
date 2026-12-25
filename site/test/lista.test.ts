import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/lista.ts';

function banco(falha = false) {
  const gravados: string[] = [];
  const env = { DB: { prepare: () => ({ bind: (email: string) => ({ run: async () => { if (falha) throw new Error('x'); gravados.push(email); } }) }) } };
  return { env, gravados };
}
const pedido = (body: string, headers: Record<string, string> = { 'content-type': 'application/json' }) =>
  new Request('https://instapila.com.br/api/lista', { method: 'POST', body, headers });
const json = (o: unknown) => pedido(JSON.stringify(o));

test('grava o e-mail normalizado', async () => {
  const { env, gravados } = banco();
  const r = await onRequestPost({ request: json({ email: '  Ana@Exemplo.COM ' }), env });
  assert.equal(r.status, 200);
  assert.deepEqual(gravados, ['ana@exemplo.com']);
});

test('recusa e-mail inválido, longo, corpo quebrado e corpo grande', async () => {
  const { env, gravados } = banco();
  for (const [request, status] of [
    [json({ email: 'sem-arroba' }), 400],
    [json({ email: 'a'.repeat(250) + '@x.com' }), 400],
    [json(null), 400],
    [pedido('{'), 400],
    [json({ email: 'a@b.com', x: 'y'.repeat(3000) }), 413],
  ] as const) assert.equal((await onRequestPost({ request, env })).status, status);
  assert.equal(gravados.length, 0);
});

test('campo invisível preenchido não grava', async () => {
  const { env, gravados } = banco();
  const r = await onRequestPost({ request: json({ email: 'a@b.com', website: 'spam' }), env });
  assert.equal(r.status, 200);
  assert.equal(gravados.length, 0);
});

test('recusa outra origem', async () => {
  const { env } = banco();
  const request = pedido('{"email":"a@b.com"}', { 'content-type': 'application/json', origin: 'https://outro.com' });
  assert.equal((await onRequestPost({ request, env })).status, 403);
});

test('sem JavaScript redireciona para /obrigado', async () => {
  const { env } = banco();
  const request = pedido('email=a%40b.com', { 'content-type': 'application/x-www-form-urlencoded' });
  const r = await onRequestPost({ request, env });
  assert.equal(r.status, 303);
  assert.equal(r.headers.get('location'), 'https://instapila.com.br/obrigado');
});

test('falha do banco vira 500', async () => {
  const { env } = banco(true);
  assert.equal((await onRequestPost({ request: json({ email: 'a@b.com' }), env })).status, 500);
});

test('recusa e-mail com caracteres de comando', async () => {
  const { env, gravados } = banco();
  for (const email of ["a'or/**/1=1;--@x.co", '=cmd()@x.co', '<img/src=x>@x.co', 'a"b@x.co'])
    assert.equal((await onRequestPost({ request: json({ email }), env })).status, 400, email);
  assert.equal(gravados.length, 0);
});

test('respostas saem sem cache e sem adivinhação de tipo', async () => {
  const { env } = banco();
  for (const request of [json({ email: 'a.b+c@sub.exemplo.com.br' }), json({ email: 'x' }), pedido('email=a%40b.com', { 'content-type': 'application/x-www-form-urlencoded' })]) {
    const r = await onRequestPost({ request, env });
    assert.equal(r.headers.get('cache-control'), 'no-store');
    assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
  }
});
