import '../styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { Literata } from 'next/font/google';
import SiteFooter from '@/components/layout/SiteFooter';
import SiteHeader from '@/components/layout/SiteHeader';

// Başlıklar, saatler ve ayet meali için serifli yazı; gövde metni sistem yazısında kalır
const literata = Literata({ subsets: ['latin', 'latin-ext'], style: ['normal', 'italic'], display: 'swap', variable: '--font-serif' });

export default function App({ Component, pageProps, router }: AppProps) {
  return (
      <>
        <Head>
          {/* Global Site Tag (gtag.js) - Google Analytics */}
          <script async src="https://www.googletagmanager.com/gtag/js?id=G-2SV4QCDXM6"></script>
          <script
              dangerouslySetInnerHTML={{
                __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-2SV4QCDXM6');
            `,
              }}
          />
        </Head>
        <div className={literata.variable}>
          {/* Başka sitelere gömülen sayaçta sayfa başı ve sonu olmaz */}
          {!router.pathname.startsWith('/sayac/') && <SiteHeader />}
          <Component {...pageProps} />
          {!router.pathname.startsWith('/sayac/') && <SiteFooter />}
        </div>
      </>
  );
}
