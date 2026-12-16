import Head from 'next/head';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { articles } from '@/data/articles';

const SITE = 'https://www.iftarvaktim.com';
// Yazıların ilk yayım tarihi; içerik değişirse güncelle
const PUBLISHED = '2026-12-16';

// Rehber yazılarının ortak kabuğu: başlık, açıklama, canonical ve Article işaretlemesi
const Article = ({ slug, children }: { slug: (typeof articles)[number]['slug']; children: ReactNode }) => {
    const { title, description } = articles.find(a => a.slug === slug)!;
    const url = `${SITE}/rehber/${slug}`;
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        inLanguage: 'tr',
        datePublished: PUBLISHED,
        mainEntityOfPage: url,
        author: { '@type': 'Organization', name: 'İftarVaktim', url: SITE },
        publisher: { '@type': 'Organization', name: 'İftarVaktim', url: SITE },
    };

    return (
        <>
            <Head>
                <title>{`${title} | İftarVaktim`}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={url} />
                <meta property="og:type" content="article" />
                <meta property="og:url" content={url} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:site_name" content="İftarVaktim" />
                <meta property="og:locale" content="tr_TR" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            </Head>
            <main className="min-h-screen py-10 bg-background text-gray-800">
                <div className="max-w-3xl mx-auto px-4">
                    <nav className="text-sm text-gray-500 flex items-center gap-1">
                        <Link href="/" className="hover:text-primary-600">Ana Sayfa</Link>
                        <span>›</span>
                        <Link href="/rehber" className="hover:text-primary-600">Rehber</Link>
                    </nav>
                    <article className="mt-4 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 leading-relaxed [&_p]:mt-3 [&_h2]:mt-6 [&_h2]:text-lg [&_h2]:font-semibold [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-primary-600 [&_a]:underline [&_table]:mt-4 [&_table]:w-full [&_table]:text-sm [&_th]:text-left [&_th]:py-2 [&_td]:py-2 [&_td]:border-t [&_td]:border-gray-100">
                        <h1 className="text-2xl font-bold">{title}</h1>
                        {children}
                    </article>
                    <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h2 className="font-semibold">Diğer rehber yazıları</h2>
                        <ul className="mt-2 text-sm">
                            {articles.filter(a => a.slug !== slug).map(a => (
                                <li key={a.slug} className="mt-1">
                                    <Link href={`/rehber/${a.slug}`} className="text-primary-600 hover:text-primary-800">{a.title}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </main>
        </>
    );
};

export default Article;
