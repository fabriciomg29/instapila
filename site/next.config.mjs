/** Site público: só arquivos estáticos (Cloudflare Pages). */
export default {
  output: 'export',
  turbopack: { root: import.meta.dirname },
};
