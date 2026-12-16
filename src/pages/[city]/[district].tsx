import React from 'react';
import Head from 'next/head';
import { GetStaticProps, GetStaticPaths } from 'next';
import CurrentTimeAndIftarCountdown from '@/components/time/currentTime';
import { getAllCityDistrictPairs, getCityFromSlug, getDistrictFromSlug, toSlug } from '@/utils/slugify';
import { turkeyLocations } from '@/data/turkeyLocations';
import Link from 'next/link';
import { getPageData, PageData } from '@/lib/diyanet';
import { SEASON_YEAR } from '@/config';
import CityLinks from '@/components/content/CityLinks';
import LocationFaq, { todayLine } from '@/components/content/LocationFaq';

interface DistrictPageProps extends PageData {
    city: string;
    district: string;
    citySlug: string;
    districtSlug: string;
    siblings: { name: string; slug: string }[];
}

const DistrictPage = ({ city, district, citySlug, districtSlug, siblings, days, hijri, ramadan }: DistrictPageProps) => {
    const title = `${district} İftar Vakti ${SEASON_YEAR} - ${city} İftar ve Sahur Saatleri | İftarVaktim`;
    const description = `${city} ${district} iftar vakti: ${todayLine(days)}Sahur saatleri ve Ramazan imsakiyesi ${SEASON_YEAR}. ${district} bugün iftara ne kadar kaldı? Diyanet İşleri Başkanlığı vakitleriyle birebir aynı.`;
    const canonicalUrl = `https://www.iftarvaktim.com/${citySlug}/${districtSlug}`;

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: title,
        description: description,
        url: canonicalUrl,
        isPartOf: {
            '@type': 'WebSite',
            name: 'İftarVaktim',
            url: 'https://www.iftarvaktim.com'
        },
        about: {
            '@type': 'AdministrativeArea',
            name: district,
            containedInPlace: {
                '@type': 'City',
                name: city,
                containedInPlace: {
                    '@type': 'Country',
                    name: 'Türkiye'
                }
            }
        },
        breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Ana Sayfa',
                    item: 'https://www.iftarvaktim.com'
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: `${city} İftar Vakti`,
                    item: `https://www.iftarvaktim.com/${citySlug}`
                },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: `${district} İftar Vakti`,
                }
            ]
        }
    };

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={canonicalUrl} />

                <meta property="og:type" content="website" />
                <meta property="og:url" content={canonicalUrl} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:site_name" content="İftarVaktim" />
                <meta property="og:locale" content="tr_TR" />

                <meta name="twitter:card" content="summary" />
                <meta name="twitter:title" content={title} />
                <meta name="twitter:description" content={description} />

                <meta name="keywords" content={`${district} iftar vakti, ${district} ${city} sahur, ${district} imsak, ${district} namaz vakitleri, ${city} ${district} imsakiye ${SEASON_YEAR}`} />

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </Head>

            <main className="min-h-screen relative flex items-center justify-center py-10 bg-background text-gray-800">
                <div className="relative z-10 w-full max-w-7xl px-4">
                    <CurrentTimeAndIftarCountdown city={city} district={district} days={days} hijri={hijri} />
                    <LocationFaq place={`${district}, ${city}`} days={days} />
                    {ramadan && (
                        <div className="max-w-4xl mx-auto mt-4 text-center">
                            <Link href={`/imsakiye/${citySlug}/${districtSlug}`} className="text-primary-600 hover:text-primary-800 font-medium underline">
                                {district} Ramazan İmsakiyesi
                            </Link>
                        </div>
                    )}

                    <div className="max-w-4xl mx-auto mt-6">
                        <nav className="text-sm text-gray-500 flex items-center gap-1">
                            <Link href="/" className="hover:text-primary-600 transition-colors">Ana Sayfa</Link>
                            <span>›</span>
                            <Link href={`/${citySlug}`} className="hover:text-primary-600 transition-colors">{city}</Link>
                            <span>›</span>
                            <span className="text-gray-800 font-medium">{district}</span>
                        </nav>
                    </div>

                    {siblings.length > 0 && (
                        <div className="max-w-4xl mx-auto mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <h2 className="text-lg font-bold text-gray-800 mb-4">{city} Diğer İlçeleri İftar Saatleri</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                                {siblings.map(d => (
                                    <Link
                                        key={d.slug}
                                        href={`/${citySlug}/${d.slug}`}
                                        className="text-sm text-primary-600 hover:text-primary-800 hover:bg-primary-50 px-3 py-2 rounded-lg transition-colors"
                                    >
                                        {d.name}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                    <CityLinks />
                </div>
            </main>
        </>
    );
};

export const getStaticPaths: GetStaticPaths = async () => {
    const pairs = getAllCityDistrictPairs();
    const paths = pairs.map(({ citySlug, districtSlug }) => ({
        params: { city: citySlug, district: districtSlug },
    }));

    return {
        paths,
        fallback: false,
    };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const citySlug = params?.city as string;
    const districtSlug = params?.district as string;

    const city = getCityFromSlug(citySlug);
    const district = getDistrictFromSlug(citySlug, districtSlug);

    if (!city || !district) {
        return { notFound: true };
    }

    return {
        props: {
            city,
            district,
            citySlug,
            districtSlug,
            // shortcut: coğrafi komşuluk verisi yok, aynı ilin diğer ilçeleri listelenir; ilçe koordinatı eklenirse en yakınlara indir
            siblings: (turkeyLocations[city] || [])
                .map(name => ({ name, slug: toSlug(name) }))
                .filter(d => d.slug !== districtSlug),
            ...getPageData(citySlug, districtSlug),
        },
        revalidate: 3600,
    };
};

export default DistrictPage;
