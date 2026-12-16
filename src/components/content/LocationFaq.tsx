import Head from 'next/head';
import type { Days } from '@/lib/diyanet';

// 'YYYY-AA-GG' -> '16 Aralık 2026 Çarşamba'; UTC sabit olduğu için sunucu ve tarayıcı aynı metni üretir
const dateLabel = (key: string) =>
    new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long', timeZone: 'UTC' }).format(new Date(key));

// Arama sonucundaki açıklama satırı için: 'Bugün (16 Aralık) iftar 17:59, imsak 06:47. '
export const todayLine = (days: Days) => {
    const [key] = Object.keys(days);
    if (!key) return '';
    const t = days[key].split(' ');
    const d = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(key));
    return `Bugün (${d}) iftar ${t[4]}, imsak ${t[0]}. `;
};

// Arama motorları ve yapay zekâ asistanları için düz metin cevaplar + FAQPage işaretlemesi.
// shortcut: tarih sayfa üretildiği andaki gündür (saatte bir yenilenir), gece yarısından sonra en fazla ~1 saat dünü gösterir;
// metinde tarih açıkça yazdığı için yanlış bilgi olmaz. Anlık olması gerekirse istemci tarafına taşı.
const LocationFaq = ({ place, heading, days }: { place: string; heading?: string; days: Days }) => {
    const [today, tomorrow] = Object.keys(days);
    if (!today) return null;
    const [imsak, gunes, ogle, ikindi, aksam, yatsi] = days[today].split(' ');
    const date = dateLabel(today);

    const faq = [
        [`${place} için bugün iftar saat kaçta?`, `${date} günü ${place} için iftar vakti (akşam ezanı) ${aksam}.`],
        [`${place} için sahur saat kaçta bitiyor?`, `Sahur imsak vaktiyle sona erer. ${date} günü ${place} için imsak vakti ${imsak}.`],
    ];
    if (tomorrow) {
        const [tImsak, , , , tAksam] = days[tomorrow].split(' ');
        faq.push([`${place} için yarın iftar saat kaçta?`, `${dateLabel(tomorrow)} günü ${place} için iftar vakti ${tAksam}, imsak vakti ${tImsak}.`]);
    }
    faq.push([
        `${place} için bugün namaz vakitleri nedir?`,
        `${date} günü ${place} namaz vakitleri: imsak ${imsak}, güneş ${gunes}, öğle ${ogle}, ikindi ${ikindi}, akşam ${aksam}, yatsı ${yatsi}.`,
    ]);
    faq.push([
        `${place} iftar vakitleri hangi kaynaktan alınıyor?`,
        `Vakitler Diyanet İşleri Başkanlığı'nın ${place} için yayımladığı vakitlerdir; İftarVaktim ayrıca hesaplama yapmaz, dakikalar Diyanet ile aynıdır.`,
    ]);

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    };

    return (
        <section className="max-w-4xl mx-auto mt-8 card-minimal p-6">
            <Head>
                <script key="faq-ld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            </Head>
            <h1 className="font-serif text-[30px] lg:text-[38px] leading-[1.15] font-bold text-ink">{heading || `${place} İftar Vakti`}</h1>
            <p className="mt-3 text-[17px] leading-[1.7] text-ink">
                {place} için {date} günü iftar vakti <strong>{aksam}</strong>, sahurun bittiği imsak vakti <strong>{imsak}</strong>.
            </p>
            {faq.map(([q, a]) => (
                <div key={q} className="mt-5 pt-5 border-t border-brass/25">
                    <h2 className="font-serif text-[19px] lg:text-xl font-semibold text-ink"><span className="text-brass" aria-hidden="true">✦ </span>{q}</h2>
                    <p className="mt-1.5 text-[17px] leading-[1.7] text-muted">{a}</p>
                </div>
            ))}
        </section>
    );
};

export default LocationFaq;
