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

// "18.12.2026" -> "18 Aralık 2026 Cuma"
const longDate = (d: string) => {
    const [day, month, year] = d.split('.').map(Number);
    return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long', timeZone: 'UTC' });
};
const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

const Play = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
);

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

                    {latest ? (
                        <section className="relative mt-4 overflow-hidden rounded-[18px] bg-primary-700 text-[#F6EEDC] text-center px-6 pt-9 pb-10 border border-brass/60">
                            <div aria-hidden="true" className="girih absolute inset-0" />
                            <div className="relative">
                                {/* Kubbe ve minare: sayfanın bir cami hutbesi olduğu ilk bakışta anlaşılsın */}
                                <svg aria-hidden="true" width="84" height="52" viewBox="0 0 84 52" fill="none" stroke="#E6CF98" strokeWidth="1.6" strokeLinejoin="round" className="mx-auto">
                                    <path d="M22 50V34c0-12 9-20 20-22 11 2 20 10 20 22v16M42 12V4M4 50h76M10 50V18l3-8 3 8v32M68 50V18l3-8 3 8v32M36 50V40a6 6 0 0112 0v10" />
                                </svg>
                                <h1 className="mt-3 text-sm font-semibold tracking-[0.25em] text-[#E6CF98]">CUMA HUTBESİ</h1>
                                <p className="mt-4 font-serif text-4xl font-semibold leading-tight">{latest.title}</p>
                                <p className="mt-2 text-[#CFE3D8]">{longDate(latest.date)}</p>
                                <button type="button" onClick={() => setNow(0)}
                                    className="mt-7 inline-flex items-center gap-4 pl-2 pr-8 min-h-[64px] rounded-full bg-[#E6CF98] hover:bg-[#F1DFB0] text-primary-700 text-xl font-semibold">
                                    <span className="w-12 h-12 rounded-full bg-primary-700 text-[#E6CF98] flex items-center justify-center"><Play size={18} /></span>
                                    {now === 0 ? 'Çalıyor' : 'Hutbeyi dinle'}
                                </button>
                                <p className="mt-5 text-sm text-[#CFE3D8]">Diyanet İşleri Başkanlığı · bu haftanın hutbesi</p>
                            </div>
                        </section>
                    ) : (
                        <>
                            <h1 className="mt-4 font-serif text-3xl font-semibold">Cuma Hutbesi</h1>
                            <p className="mt-6 card-minimal p-6">Hutbe listesi şu an alınamadı. <a href={HUTBE_SOURCE} className="text-primary-600 underline">Diyanet&apos;in hutbe sayfasına gidin.</a></p>
                        </>
                    )}

                    {older.length > 0 && (
                        <section className="mt-10">
                            <h2 className="flex items-center gap-3 font-serif text-2xl font-semibold">
                                <span aria-hidden="true" className="w-2 h-2 rotate-45 bg-brass" />Önceki hutbeler
                            </h2>
                            <ul className="mt-4 grid sm:grid-cols-2 gap-3">
                                {older.map((h, i) => {
                                    const [day, month, year] = h.date.split('.');
                                    const playing = now === i + 1;
                                    return (
                                        <li key={h.date + h.title}>
                                            <button type="button" onClick={() => setNow(i + 1)} aria-current={playing} aria-label={`${h.title} hutbesini dinle, ${longDate(h.date)}`}
                                                className={`group w-full h-full card-minimal flex items-center gap-4 p-4 text-left hover:bg-[#EFE5D2] ${playing ? 'bg-[#EFE5D2]' : ''}`}>
                                                <span className="shrink-0 w-14 text-center border-r border-brass/40 pr-4">
                                                    <span className="block font-serif text-2xl font-semibold leading-none">{day}</span>
                                                    <span className="block mt-1 text-xs text-muted">{MONTHS[Number(month) - 1]} {year}</span>
                                                </span>
                                                <span className="flex-1 font-serif text-lg leading-snug">{h.title}</span>
                                                <span className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${playing ? 'bg-primary-700 text-white' : 'border border-brass/70 text-gold group-hover:bg-primary-700 group-hover:text-white group-hover:border-primary-700'}`}>
                                                    <Play size={14} />
                                                </span>
                                            </button>
                                        </li>
                                    );
                                })}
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
