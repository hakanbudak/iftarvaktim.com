import Head from 'next/head';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { surahs, surahAudio } from '@/data/surahs';

const title = 'Kur\'an Dinle: 114 Sure Sesli Kur\'an-ı Kerim | İftarVaktim';
const description = 'Kur\'an-ı Kerim\'in 114 suresini reklamsız dinleyin. Sureye dokunun, okuma başlasın; bitince sıradaki sure kendiliğinden devam eder.';

export default function Kuran() {
    // Çalan surenin sıra numarası (1-114); 0 = henüz seçilmedi
    const [now, setNow] = useState(0);
    const audio = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        if (now) audio.current?.play().catch(() => { /* tarayıcı izin vermezse kullanıcı oynat düğmesine basar */ });
    }, [now]);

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
                    <p className="mt-2 text-muted">Dinlemek istediğiniz sureye dokunun. Sure bitince sıradaki kendiliğinden başlar.</p>

                    <ol className="mt-6 card-minimal p-3 sm:columns-2 gap-x-6">
                        {surahs.map(([name, ayahs], i) => {
                            const playing = now === i + 1;
                            return (
                                <li key={name} className="break-inside-avoid">
                                    <button type="button" onClick={() => setNow(i + 1)} aria-current={playing}
                                        className={`w-full flex items-center gap-3 px-3 min-h-[52px] rounded-xl text-left hover:bg-[#EFE5D2] ${playing ? 'bg-[#EFE5D2]' : ''}`}>
                                        <span className="w-8 text-sm text-gold tabular-nums">{i + 1}</span>
                                        <span className="flex-1 font-serif text-lg">{name}</span>
                                        <span className="text-sm text-muted">{playing ? 'Çalıyor' : `${ayahs} ayet`}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ol>
                    <p className="mt-4 text-sm text-muted">Okuyan: Mişârî Râşid el-Afâsî.</p>
                </div>
            </main>

            {now > 0 && (
                <div className="sticky bottom-0 z-10 bg-night text-[#F6EEDC] px-4 py-3">
                    <div className="max-w-3xl mx-auto flex flex-wrap items-center gap-x-4 gap-y-2">
                        <p className="font-serif text-lg">{now}. {surahs[now - 1][0]} Suresi</p>
                        {/* Sure bitince sıradaki; Nâs'tan sonra durur */}
                        <audio ref={audio} controls src={surahAudio(now)} className="flex-1 min-w-[240px] h-11"
                            onEnded={() => setNow(now < surahs.length ? now + 1 : 0)} />
                    </div>
                </div>
            )}
        </>
    );
}
