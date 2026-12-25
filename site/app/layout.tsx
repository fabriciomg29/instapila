import type { Metadata, Viewport } from 'next';
import { Baloo_2, Courier_Prime, Nunito } from 'next/font/google';
import './globals.css';
import { SITE, CONTATO, TITULO, DESCRICAO } from './site';
import { GRUPOS, hrefAssunto } from './assuntos';
import MenuTopo from '../components/MenuTopo';
import BotaoTopo from '../components/BotaoTopo';
import RestauraRolagem from '../components/RestauraRolagem';
import CabecalhoRolagem from '../components/CabecalhoRolagem';
import IrParaLista from '../components/IrParaLista';

// As fontes são baixadas no build e servidas pelo próprio site (nenhum pedido ao Google).
const baloo = Baloo_2({ subsets: ['latin'], weight: ['700', '800'], variable: '--fonte-titulo' });
const nunito = Nunito({ subsets: ['latin'], weight: ['400', '700'], variable: '--fonte-texto' });
const courier = Courier_Prime({ subsets: ['latin'], weight: ['400', '700'], variable: '--fonte-cupom' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITULO,
  description: DESCRICAO,
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: '/apple-touch-icon.png',
  },
};
export const viewport: Viewport = { themeColor: '#EAF8EF' };

// Só entra no build quando o token existir (Cloudflare Web Analytics, sem cookies).
const tokenAnalytics = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${baloo.variable} ${nunito.variable} ${courier.variable}`}>
      <body>
        <header className="cabecalho">
          <div className="largura topo">
            <a href="/" className="marca">
              <img src="/logo-moeda.svg" alt="" width={44} height={44} />
              InstaPila
            </a>
            <MenuTopo />
          </div>
        </header>
        <main>{children}</main>
        <footer className="rodape">
          <div className="largura">
            <div className="rodape-topo">
              <div className="rodape-marca">
                <a href="/" className="marca">
                  <img src="/logo-moeda.svg" alt="" width={44} height={44} />
                  InstaPila
                </a>
                <p>Dividir despesas sem briga e sem planilha</p>
              </div>
              <nav className="rodape-links" aria-label="Rodapé">
                <a href="/privacidade">Privacidade</a>
                <a href="/termos">Termos de uso</a>
                <a href={`mailto:${CONTATO}`}>{CONTATO}</a>
              </nav>
            </div>
            <nav className="rodape-catalogo" aria-label="Todas as páginas">
              <div className="catalogo-grade">
                {GRUPOS.map((g) => (
                  <div key={g.slug}>
                    <a className="catalogo-grupo" href={`/${g.slug}`}>{g.nome}</a>
                    <ul>
                      {g.itens.map((i) => (
                        <li key={i.slug}><a href={hrefAssunto(g, i)}>{i.titulo}</a></li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div>
                  <p className="catalogo-grupo">Informações legais</p>
                  <ul>
                    <li><a href="/privacidade">Política de privacidade</a></li>
                    <li><a href="/termos">Termos de uso</a></li>
                  </ul>
                </div>
              </div>
            </nav>
            <p className="rodape-direitos">© 2026 InstaPila</p>
          </div>
        </footer>
        <script dangerouslySetInnerHTML={{ __html: "(function(){try{var n=performance.getEntriesByType('navigation')[0];var h=location.hash.slice(1);var e=h&&document.getElementById(h);if(n&&n.type==='back_forward'&&e){history.scrollRestoration='manual';e.scrollIntoView({block:'start',behavior:'instant'})}else{history.scrollRestoration='auto'}}catch(x){}})()" }} />
        <BotaoTopo />
        <RestauraRolagem />
        <CabecalhoRolagem />
        <IrParaLista />
        {tokenAnalytics && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: tokenAnalytics })}
          />
        )}
      </body>
    </html>
  );
}
