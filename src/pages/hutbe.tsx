import Head from 'next/head';
import Link from 'next/link';
import type { GetStaticProps } from 'next';
import { useState } from 'react';
import Player from '@/components/content/Player';
import { getHutbeler, HUTBE_SOURCE, type Hutbe } from '@/lib/hutbe';

const title = 'Cuma Hutbesi Dinle: Bu Haftanın Hutbesi | İftarVaktim';
const description = 'Diyanet İşleri Başkanlığı\'nın bu haftaki cuma hutbesini reklamsız dinleyin. Önceki haftaların hutbeleri de listede.';

export const getStaticProps: GetStaticProps<{ list: Hutbe[] }> = async () => {
    try {
        return { props: { list: await getHutbeler() }, revalidate: 3600 };
    } catch (e) {
        // Yayındayken hata verirsek Next son iyi sayfayı göstermeye devam eder; derlemede ise boş sayfayla çıkıp kısa sürede yeniden deneriz.
        if (process.env.NEXT_PHASE !== 'phase-production-build') throw e;
        return { props: { list: [] }, revalidate: 60 };
    }
};

export default function HutbePage({ list }: { list: Hutbe[] }) {
    // Çalan hutbenin listedeki yeri; -1 = hiçbiri
    const [now, setNow] = useState(-1);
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
                        <section className="mt-6 card-minimal p-6 text-center">
                            <p className="text-sm text-gold">Bu haftanın hutbesi · {latest.date}</p>
                            <h2 className="mt-1 font-serif text-3xl font-semibold">{latest.title}</h2>
                            <button type="button" onClick={() => setNow(0)}
                                className="mt-5 inline-flex items-center justify-center gap-3 min-h-[56px] px-8 rounded-full bg-primary-700 hover:bg-primary-800 text-white text-lg font-semibold">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
                                {now === 0 ? 'Çalıyor' : 'Hutbeyi dinle'}
                            </button>
                        </section>
                    ) : (
                        <p className="mt-6 card-minimal p-6">Hutbe listesi şu an alınamadı. <a href={HUTBE_SOURCE} className="text-primary-600 underline">Diyanet&apos;in hutbe sayfasına gidin.</a></p>
                    )}

                    {older.length > 0 && (
                        <section className="mt-6">
                            <h2 className="font-serif text-xl font-semibold">Önceki hutbeler</h2>
                            <ul className="mt-3 card-minimal p-3">
                                {older.map((h, i) => (
                                    <li key={h.date + h.title}>
                                        <button type="button" onClick={() => setNow(i + 1)} aria-current={now === i + 1}
                                            className={`w-full flex items-center gap-3 px-3 min-h-[60px] rounded-xl text-left hover:bg-[#EFE5D2] ${now === i + 1 ? 'bg-[#EFE5D2]' : ''}`}>
                                            <span className="shrink-0 w-9 h-9 rounded-full border border-brass/60 text-gold flex items-center justify-center">
                                                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
                                            </span>
                                            <span className="flex-1 font-serif text-lg">{h.title}</span>
                                            <span className={`text-sm tabular-nums ${now === i + 1 ? 'text-primary-700 font-semibold' : 'text-muted'}`}>{now === i + 1 ? 'Çalıyor' : h.date}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    <p className="mt-4 text-sm text-muted">
                        Hutbeler Diyanet İşleri Başkanlığı&apos;na aittir; ses doğrudan{' '}
                        <a href={HUTBE_SOURCE} target="_blank" rel="noopener" className="underline">Diyanet&apos;in sayfasından</a> çalınır.
                    </p>
                </div>
            </main>

            {now >= 0 && list[now] && (
                <Player title={list[now].title} src={list[now].audio} onClose={() => setNow(-1)} />
            )}
        </>
    );
}
