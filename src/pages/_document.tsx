import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
    return (
        <Html lang="tr">
            <Head>
                <link rel="manifest" href="/manifest.json" />
                <meta name="theme-color" content="#065f46" />
                <link rel="apple-touch-icon" href="/icon.png" />
                <link rel="icon" href="/favicon.ico" />
                {/* shortcut: kare uygulama simgesi kullanılıyor; 1200x630 paylaşım görseli tasarlanınca değiştir */}
                <meta property="og:image" content="https://www.iftarvaktim.com/icon.png" />
                <meta name="twitter:image" content="https://www.iftarvaktim.com/icon.png" />
            </Head>
            <body>
                <Main />
                <NextScript />
            </body>
        </Html>
    );
}
