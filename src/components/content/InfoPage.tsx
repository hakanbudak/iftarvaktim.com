import Head from 'next/head';
import Link from 'next/link';
import type { ReactNode } from 'react';

export const CONTACT = 'hakanbudk1@gmail.com';

// Gizlilik ve destek gibi düz bilgi sayfalarının kabuğu
const InfoPage = ({ path, title, description, children }: { path: string; title: string; description: string; children: ReactNode }) => (
    <>
        <Head>
            <title>{`${title} | İftarVaktim`}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={`https://www.iftarvaktim.com/${path}`} />
        </Head>
        <main className="min-h-screen py-10 bg-background text-ink">
            <div className="max-w-3xl mx-auto px-4">
                <nav className="text-sm text-muted">
                    <Link href="/" className="hover:text-primary-600">Ana Sayfa</Link>
                </nav>
                <article className="mt-4 card-minimal p-6 leading-relaxed [&_p]:mt-3 [&_h2]:mt-7 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-semibold [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:mt-1 [&_a]:text-primary-600 [&_a]:underline">
                    <h1 className="font-serif text-3xl font-semibold">{title}</h1>
                    {children}
                </article>
            </div>
        </main>
    </>
);

export default InfoPage;
