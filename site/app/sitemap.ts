import type { MetadataRoute } from 'next';
import { SITE, PUBLICADO_EM } from './site';
import { GRUPOS, temPagina } from './assuntos';

export const dynamic = 'force-static';

// lastModified deve ser a data real da última alteração de cada página.
export default function sitemap(): MetadataRoute.Sitemap {
  const caminhos = ['/', ...GRUPOS.flatMap((g) => [`/${g.slug}`, ...g.itens.filter((i) => temPagina(g, i)).map((i) => `/${g.slug}/${i.slug}`)]), '/privacidade', '/termos'];
  return caminhos.map((c) => ({ url: `${SITE}${c}`, lastModified: PUBLICADO_EM.iso }));
}
