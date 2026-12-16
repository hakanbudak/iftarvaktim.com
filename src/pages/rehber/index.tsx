import Head from 'next/head';
import Link from 'next/link';
import { articles } from '@/data/articles';

const title = 'Ramazan Rehberi: İftar, Sahur ve İmsak Hakkında | İftarVaktim';
const description = 'İftar, sahur ve imsak vakitleri hakkında merak edilenler: vakitler neden değişir, sahur ne zaman biter, veriler nereden gelir.';

export default function Rehber() {
    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href="https://www.iftarvaktim.com/rehber" />
            </Head>
            <main className="min-h-screen py-10 bg-background text-gray-800">
                <div className="max-w-3xl mx-auto px-4">
                    <nav className="text-sm text-gray-500">
                        <Link href="/" className="hover:text-primary-600">Ana Sayfa</Link>
                    </nav>
                    <h1 className="mt-4 text-2xl font-bold">Ramazan Rehberi</h1>
                    {articles.map(a => (
                        <Link key={a.slug} href={`/rehber/${a.slug}`} className="block mt-4 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:border-primary-200 transition-colors">
                            <h2 className="font-semibold text-primary-700">{a.title}</h2>
                            <p className="mt-1 text-sm text-gray-600">{a.description}</p>
                        </Link>
                    ))}
                </div>
            </main>
        </>
    );
}
