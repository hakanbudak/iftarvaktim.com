import { useEffect, useState } from 'react';
import Head from 'next/head';
import { GetStaticPaths, GetStaticProps } from 'next';
import { getCityFromSlug, getDistrictFromSlug } from '@/utils/slugify';
import { getPageData, Days } from '@/lib/diyanet';
import { turkeyToday } from '@/utils/turkeyDate';

interface Props { place: string; href: string; days: Days; }

// Geri sayım hedefi: bugünün akşamı geçtiyse yarının akşamı. Vakitler Türkiye saatidir (+03:00).
const nextIftar = (days: Days, today: string, nowMs: number) => {
    for (const date of Object.keys(days).filter(d => d >= today).slice(0, 2)) {
        const time = days[date].split(' ')[4];
        const at = new Date(`${date}T${time}:00+03:00`).getTime();
        if (at > nowMs) return { time, left: at - nowMs };
    }
    return null;
};

const pad = (n: number) => String(n).padStart(2, '0');

// Başka sitelere iframe ile gömülen sayaç; aranmaz (noindex), asıl sayfa href'tir
export default function Sayac({ place, href, days }: Props) {
    const [now, setNow] = useState<number | null>(null);
    useEffect(() => {
        const id = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(id);
    }, []);

    const next = now === null ? null : nextIftar(days, turkeyToday(), now);
    const s = next ? Math.floor(next.left / 1000) : 0;

    return (
        <>
            <Head>
                <title>{`${place} İftar Sayacı`}</title>
                <meta name="robots" content="noindex" />
                <link rel="canonical" href={href} />
            </Head>
            <a href={href} target="_blank" rel="noopener"
               className="block min-h-screen bg-white text-center p-3 font-sans text-gray-800 no-underline">
                <div className="text-sm font-semibold">{place} iftar vakti</div>
                <div className="text-3xl font-bold text-primary-700 my-1 tabular-nums" aria-live="off">
                    {next ? `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}` : '--:--:--'}
                </div>
                <div className="text-sm">{next ? `İftar ${next.time} · kalan süre` : 'İftar saati yükleniyor'}</div>
                <div className="text-xs text-gray-500 mt-2">iftarvaktim.com · Diyanet vakitleri</div>
            </a>
        </>
    );
}

// Sayfalar ilk istekte üretilir; build süresine 1.055 sayfa daha eklenmez
export const getStaticPaths: GetStaticPaths = async () => ({ paths: [], fallback: 'blocking' });

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
    const [citySlug, districtSlug, ...rest] = params?.slug as string[];
    const city = getCityFromSlug(citySlug);
    const district = districtSlug ? getDistrictFromSlug(citySlug, districtSlug) : null;
    if (!city || rest.length || (districtSlug && !district)) return { notFound: true };

    return {
        props: {
            place: district || city,
            href: `https://www.iftarvaktim.com/${citySlug}${districtSlug ? `/${districtSlug}` : ''}`,
            days: getPageData(citySlug, districtSlug).days,
        },
        revalidate: 3600,
    };
};
