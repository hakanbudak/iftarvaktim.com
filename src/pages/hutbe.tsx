import Head from 'next/head';
import Link from 'next/link';
import type { GetStaticProps } from 'next';
import { getHutbeler, HUTBE_SOURCE, type Hutbe } from '@/lib/hutbe';

const title = 'Cuma Hutbesi: Bu Haftanın Hutbesini Dinle ve Oku | İftarVaktim';
const description = 'Diyanet İşleri Başkanlığı\'nın bu haftaki cuma hutbesini dinleyin ya da PDF olarak okuyun. Önceki haftaların hutbeleri de listede.';

export const getStaticProps: GetStaticProps<{ list: Hutbe[] }> = async () => {
    try {
        return { props: { list: await getHutbeler() }, revalidate: 3600 };
    } catch (e) {
        // Yayındayken hata verirsek Next son iyi sayfayı göstermeye devam eder; derlemede ise boş sayfayla çıkıp kısa sürede yeniden deneriz.
        if (process.env.NEXT_PHASE !== 'phase-production-build') throw e;
        return { props: { list: [] }, revalidate: 60 };
    }
};

const Links = ({ h }: { h: Hutbe }) => (
    <a href={h.pdf} target="_blank" rel="noopener" className="text-primary-600 underline">Metni oku (PDF)</a>
);

export default function HutbePage({ list }: { list: Hutbe[] }) {
    const [latest, ...older] = list;
    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href="https://www.iftarvaktim.com/hutbe" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content="https://www.iftarvaktim.com/hutbe" />
            </Head>
            <main className="min-h-screen py-10 bg-background text-ink">
                <div className="max-w-3xl mx-auto px-4">
                    <nav className="text-sm text-muted">
                        <Link href="/" className="hover:text-primary-600">Ana Sayfa</Link>
                    </nav>
                    <h1 className="mt-4 font-serif text-3xl font-semibold">Cuma Hutbesi</h1>

                    {latest ? (
                        <section className="mt-6 card-minimal p-6">
                            <p className="text-sm text-gold">Bu haftanın hutbesi · {latest.date}</p>
                            <h2 className="mt-1 font-serif text-2xl font-semibold">{latest.title}</h2>
                            {latest.audio && <audio controls preload="none" src={latest.audio} className="mt-4 w-full" />}
                            <p className="mt-4"><Links h={latest} /></p>
                        </section>
                    ) : (
                        <p className="mt-6 card-minimal p-6">Hutbe listesi şu an alınamadı. <a href={HUTBE_SOURCE} className="text-primary-600 underline">Diyanet&apos;in hutbe sayfasına gidin.</a></p>
                    )}

                    {older.length > 0 && (
                        <section className="mt-6 card-minimal p-6">
                            <h2 className="font-serif text-xl font-semibold">Önceki hutbeler</h2>
                            <ul className="mt-2">
                                {older.map(h => (
                                    <li key={h.date + h.title} className="py-4 border-t border-brass/25 first:border-t-0">
                                        <p className="text-sm text-muted">{h.date}</p>
                                        <p className="font-serif text-lg">{h.title}</p>
                                        {h.audio && <audio controls preload="none" src={h.audio} className="mt-2 w-full" />}
                                        <p className="mt-2 text-sm"><Links h={h} /></p>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <p className="mt-4 text-sm text-muted">
                        Hutbeler Diyanet İşleri Başkanlığı&apos;na aittir; ses ve metin doğrudan{' '}
                        <a href={HUTBE_SOURCE} target="_blank" rel="noopener" className="underline">Diyanet&apos;in sayfasından</a> açılır.
                    </p>
                </div>
            </main>
        </>
    );
}
