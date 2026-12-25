// Depois do build: grava em cada página a Content-Security-Policy com o hash dos scripts embutidos dela.
// O Next gera esses scripts a cada build, então os hashes não podem ser escritos à mão.
// frame-ancestors não funciona em <meta>: fica em public/_headers.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export function comPolitica(html) {
  const hashes = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/g)]
    .map((m) => `'sha256-${createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
  const politica = [
    "default-src 'self'",
    `script-src 'self' https://static.cloudflareinsights.com ${[...new Set(hashes)].join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
  // Logo depois do charset, antes de qualquer script.
  const marca = /<meta charSet="utf-8"\/>/i;
  if (!marca.test(html)) throw new Error('csp: não achei o <meta charset>');
  return html.replace(marca, (m) => `${m}<meta http-equiv="Content-Security-Policy" content="${politica}"/>`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const paginas = readdirSync('out', { recursive: true }).filter((f) => f.endsWith('.html'));
  for (const f of paginas) {
    const caminho = join('out', f);
    writeFileSync(caminho, comPolitica(readFileSync(caminho, 'utf8')));
  }
  console.log(`csp: ${paginas.length} páginas`);
}
