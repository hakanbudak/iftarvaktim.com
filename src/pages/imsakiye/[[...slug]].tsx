import Head from 'next/head';
import Link from 'next/link';
import { GetStaticPaths, GetStaticProps } from 'next';
import { getImsakiye, hasRamadan, RamadanDay } from '@/lib/diyanet';
import { getAllCitySlugs, getAllCityDistrictPairs, getCityFromSlug, getDistrictFromSlug } from '@/utils/slugify';

const SITE = 'https://www.iftarvaktim.com';

interface Props {
    // Boşsa /imsakiye ana sayfasıdır (il listesi)
    place: string;
    path: string;
    backHref: string;
    year: string;
    rows: RamadanDay[];
    cities: { name: string; slug: string }[];
}

const fmt = (date: string, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('tr-TR', { ...options, timeZone: 'UTC' }).format(new Date(date));
const long = (date: string) => fmt(date, { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' });

// Veri gelene kadar hiçbir imsakiye sayfası üretilmez (404); Ramazan verisi indirildiğinde sonraki build'de kendiliğinden açılır
export const getStaticPaths: GetStaticPaths = async () => ({
    paths: !hasRamadan() ? [] : [
        { params: { slug: [] } },
        ...getAllCitySlugs().map(city => ({ params: { slug: [city] } })),
        ...getAllCityDistrictPairs().map(p => ({ params: { slug: [p.citySlug, p.districtSlug] } })),
    ],
    fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
    const [citySlug, districtSlug] = (params?.slug as string[] | undefined) || [];
    const city = citySlug ? getCityFromSlug(citySlug) : null;
    const district = districtSlug ? getDistrictFromSlug(citySlug, districtSlug) : null;
    if ((citySlug && !city) || (districtSlug && !district)) return { notFound: true };

    // Ana sayfa İstanbul'un tarihlerini kullanır; Ramazan'ın günleri bütün ülkede aynıdır
    const rows = getImsakiye(citySlug || 'istanbul', districtSlug);
    if (!rows.length) return { notFound: true };

    return {
        props: {
            place: district ? `${district}, ${city}` : city || '',
            path: [citySlug, districtSlug].filter(Boolean).map(s => `/${s}`).join(''),
            backHref: [citySlug, districtSlug].filter(Boolean).map(s => `/${s}`).join('') || '/',
            year: rows[0].date.slice(0, 4),
            rows,
            cities: citySlug ? [] : getAllCitySlugs().map(slug => ({ slug, name: getCityFromSlug(slug)! })),
        },
        revalidate: 86400,
    };
};

export default function Imsakiye({ place, path, backHref, year, rows, cities }: Props) {
    const first = rows[0];
    const last = rows[rows.length - 1];
    const url = `${SITE}/imsakiye${path}`;
    const heading = place ? `${place} İmsakiye ${year}` : `Ramazan İmsakiyesi ${year}`;
    const title = `${heading} - Ramazan İftar ve Sahur Saatleri | İftarVaktim`;
    const range = `Ramazan ${year}, ${long(first.date)} günü başlıyor ve ${long(last.date)} günü sona eriyor; ${rows.length} gün sürüyor.`;
    const description = place
        ? `${place} ${year} Ramazan imsakiyesi: ${rows.length} günün imsak ve iftar saatleri. İlk iftar ${fmt(first.date, { day: 'numeric', month: 'long' })} günü ${first.times.split(' ')[4]}. Diyanet vakitleriyle birebir aynı.`
        : `${year} Ramazan imsakiyesi: 81 il ve 973 ilçe için imsak ve iftar saatleri. ${range}`;

    const faq = place ? [
        [`${place} için ${year} Ramazan'ında ilk iftar saat kaçta?`, `İlk iftar ${long(first.date)} günü, ${place} için saat ${first.times.split(' ')[4]}.`],
        [`${place} için ilk sahur saat kaçta bitiyor?`, `İlk sahur ${long(first.date)} günü imsak vaktinde, ${place} için saat ${first.times.split(' ')[0]} olunca bitiyor.`],
        [`Ramazan ${year} kaç gün?`, range],
    ] : [[`Ramazan ${year} ne zaman başlıyor?`, range]];
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
    };

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={url} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={url} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:site_name" content="İftarVaktim" />
                <meta property="og:locale" content="tr_TR" />
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
            </Head>
            <main className="min-h-screen py-10 bg-background text-gray-800">
                <div className="max-w-4xl mx-auto px-4">
                    <nav className="text-sm text-gray-500 flex items-center gap-1">
                        <Link href="/" className="hover:text-primary-600">Ana Sayfa</Link>
                        {place && (<><span>›</span><Link href="/imsakiye" className="hover:text-primary-600">İmsakiye</Link></>)}
                    </nav>

                    <div className="mt-4 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <h1 className="text-2xl font-bold">{heading}</h1>
                        <p className="mt-2 text-gray-600">{range}</p>
                        {place && (
                            <p className="mt-2 text-gray-600">
                                Saatler Diyanet İşleri Başkanlığı&apos;nın {place} için yayımladığı vakitlerdir. Sahur imsak vaktinde
                                biter, iftar akşam vaktinde açılır. Bugünün vakitleri ve geri sayım için{' '}
                                <Link href={backHref} className="text-primary-600 underline">{place} iftar vakti</Link> sayfasına bakın.
                            </p>
                        )}
                    </div>

                    {place ? (
                        <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-4 overflow-x-auto">
                            <table className="w-full text-sm text-center">
                                <thead>
                                    <tr className="text-gray-500">
                                        <th className="py-2">Gün</th><th className="text-left">Tarih</th><th>İmsak</th><th>Güneş</th>
                                        <th>Öğle</th><th>İkindi</th><th>İftar</th><th>Yatsı</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {rows.map(r => {
                                        const t = r.times.split(' ');
                                        return (
                                            <tr key={r.date} className="border-t border-gray-100">
                                                <td className="py-2">{r.day}</td>
                                                <td className="text-left whitespace-nowrap">{fmt(r.date, { day: 'numeric', month: 'long', weekday: 'short' })}</td>
                                                <td className="font-semibold">{t[0]}</td><td>{t[1]}</td><td>{t[2]}</td><td>{t[3]}</td>
                                                <td className="font-semibold">{t[4]}</td><td>{t[5]}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-bold mb-4">İllere Göre İmsakiye {year}</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                                {cities.map(c => (
                                    <Link key={c.slug} href={`/imsakiye/${c.slug}`} className="text-sm text-primary-600 hover:text-primary-800 hover:bg-primary-50 px-3 py-2 rounded-lg transition-colors">
                                        {c.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        {faq.map(([q, a]) => (
                            <div key={q} className="mb-4 last:mb-0">
                                <h2 className="font-semibold">{q}</h2>
                                <p className="mt-1 text-sm text-gray-600">{a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </>
    );
}
