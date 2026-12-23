export const SITE = 'https://instapila.com.br';
export const CONTATO = 'contato@instapila.com.br';
export const TITULO = 'InstaPila: dividir despesas sem briga e sem planilha';
export const DESCRICAO =
  'Fotografe a nota, marque o que é de cada um e acertem no fechamento das contas. Para casais, repúblicas, famílias e viagens. Entre na lista de espera.';

// Ajustar para o dia em que o site for publicado (aparece nas páginas e no sitemap).
export const PUBLICADO_EM = { iso: '2026-12-19', texto: '19 de dezembro de 2026' };

export function metadadosDaPagina(caminho: string, titulo: string, descricao: string) {
  return {
    title: titulo,
    description: descricao,
    alternates: { canonical: caminho },
    openGraph: {
      title: titulo,
      description: descricao,
      url: caminho,
      siteName: 'InstaPila',
      locale: 'pt_BR',
      type: 'website' as const,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'InstaPila: dividir despesas sem briga e sem planilha' }],
    },
    twitter: { card: 'summary_large_image' as const },
  };
}
