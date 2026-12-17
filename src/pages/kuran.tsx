import Head from 'next/head';
import Link from 'next/link';
import { useState } from 'react';
import Player from '@/components/content/Player';
import { surahs, surahAudio } from '@/data/surahs';

const title = 'Kur\'an Dinle: 114 Sure Sesli Kur\'an-ı Kerim | İftarVaktim';
const description = 'Kur\'an-ı Kerim\'in 114 suresini reklamsız dinleyin. Sureye dokunun, okuma başlasın; bitince sıradaki sure kendiliğinden devam eder.';

// Arama için: "yasin" yazan "Yâsîn"i, "ali imran" yazan "Âl-i İmrân"ı bulsun
const plain = (s: string) => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[^a-z0-9]/g, '');
console.assert(plain('Âl-i İmrân') === plain('ali imran') && plain('Yâsîn') === 'yasin');

const Icon = ({ playing }: { playing: boolean }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}
    </svg>
);

export default function Kuran() {
    // Çalan surenin sıra numarası (1-114); 0 = henüz seçilmedi
    const [now, setNow] = useState(0);
    const [query, setQuery] = useState('');
    const found = surahs.map(([name, ayahs], i) => ({ name, ayahs, n: i + 1 }))
        .filter(s => plain(s.name).includes(plain(query)) || String(s.n) === query.trim());
    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href="https://www.iftarvaktim.com/kuran" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content="https://www.iftarvaktim.com/kuran" />
            </Head>
            <main className="min-h-screen py-10 bg-background text-ink">
                <div className="max-w-3xl mx-auto px-4">
                    <nav className="text-sm text-muted">
                        <Link href="/" className="hover:text-primary-600">Ana Sayfa</Link>
                    </nav>
                    <h1 className="mt-4 font-serif text-3xl font-semibold">Kur&apos;an Dinle</h1>
                    <p className="mt-2 text-muted">Dinlemek istediğiniz surenin oynat düğmesine dokunun. Sure bitince sıradaki kendiliğinden başlar.</p>

                    <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Sure ara: Yasin, Mülk, 36…" aria-label="Sure ara"
                        className="mt-5 w-full min-h-[52px] px-5 rounded-full bg-ivory border border-brass/60 text-lg placeholder:text-muted focus:outline-none focus:border-primary-600" />

                    {found.length === 0 && <p className="mt-6 text-muted">Bu adla bir sure bulunamadı.</p>}
                    {found.length > 0 && (
                        <ol className={`mt-4 card-minimal p-3 gap-x-6 ${found.length > 8 ? 'sm:columns-2' : ''}`}>
                            {found.map(({ name, ayahs, n }) => {
                                const playing = now === n;
                                return (
                                    <li key={n} className="break-inside-avoid">
                                        <button type="button" onClick={() => setNow(n)} aria-current={playing} aria-label={`${n}. ${name} Suresini dinle`}
                                            className={`group w-full flex items-center gap-3 px-3 min-h-[56px] rounded-xl text-left hover:bg-[#EFE5D2] ${playing ? 'bg-[#EFE5D2]' : ''}`}>
                                            <span className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${playing ? 'bg-primary-700 text-white' : 'border border-brass/70 text-gold group-hover:bg-primary-700 group-hover:text-white group-hover:border-primary-700'}`}>
                                                <Icon playing={playing} />
                                            </span>
                                            <span className="w-7 text-sm text-gold tabular-nums">{n}</span>
                                            <span className="flex-1 font-serif text-lg">{name}</span>
                                            <span className={`text-sm ${playing ? 'text-primary-700 font-semibold' : 'text-muted'}`}>{playing ? 'Çalıyor' : `${ayahs} ayet`}</span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                    )}
                    <p className="mt-4 text-sm text-muted">Okuyan: Mişârî Râşid el-Afâsî.</p>
                </div>
            </main>

            {/* Sure bitince sıradaki; Nâs'tan sonra durur */}
            {now > 0 && (
                <Player title={`${now}. ${surahs[now - 1][0]} Suresi`} src={surahAudio(now)}
                    onEnded={() => setNow(now < surahs.length ? now + 1 : 0)} onClose={() => setNow(0)} />
            )}
        </>
    );
}
