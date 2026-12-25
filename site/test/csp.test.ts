import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { comPolitica } from '../scripts/csp.mjs';

test('libera o script embutido pelo hash e não libera qualquer script', () => {
  const html = comPolitica('<head><meta charSet="utf-8"/></head><script>a()</script><script src="/x.js"></script>');
  const hash = createHash('sha256').update('a()').digest('base64');
  const scripts = html.match(/script-src [^;]+/)![0];
  assert.ok(scripts.includes(`'sha256-${hash}'`));
  assert.ok(!scripts.includes('unsafe'));
  assert.equal(scripts.match(/sha256-/g)!.length, 1);
});
