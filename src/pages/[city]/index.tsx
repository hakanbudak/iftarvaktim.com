import React from 'react';
import Head from 'next/head';
import { GetStaticProps, GetStaticPaths } from 'next';
import CurrentTimeAndIftarCountdown from '@/components/time/currentTime';
import { getAllCitySlugs, getCityFromSlug, getCitySlug } from '@/utils/slugify';
import { turkeyLocations } from '@/data/turkeyLocations';
import Link from 'next/link';
import LinkColumns from '@/components/content/LinkColumns';
import { getPageData, PageData } from '@/lib/diyanet';
import { SEASON_YEAR } from '@/config';
import CityLinks from '@/components/content/CityLinks';
import LocationFaq, { todayLine } from '@/components/content/LocationFaq';

interface CityPageProps extends PageData {
    city: string;
    citySlug: string;
    districts: { name: string; slug: string }[];
}

const CityPage = ({ city, citySlug, districts, days, hijri, ramadan }: CityPageProps) => {
    const title = `${city} İftar Vakti ${SEASON_YEAR} - İftar Saati ve Sahur Saatleri | İftarVaktim`;
    const description = `${city} iftar vakti: ${todayLine(days)}Sahur saatleri ve Ramazan imsakiyesi ${SEASON_YEAR}. ${city} bugün iftara ne kadar kaldı? Diyanet İşleri Başkanlığı vakitleriyle birebir aynı.`;
    const canonicalUrl = `https://www.iftarvaktim.com/${citySlug}`;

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
            '@type': 'City',
            name: city,
            containedInPlace: {
                '@type': 'Country',
                name: 'Türkiye'
            }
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

                <meta name="keywords" content={`${city} iftar vakti, ${city} sahur, ${city} imsak, ${city} namaz vakitleri, ${city} imsakiye ${SEASON_YEAR}, ramazan ${city}`} />

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </Head>

            <main className="min-h-screen relative flex items-center justify-center py-10 bg-background text-gray-800">
                <div className="relative z-10 w-full max-w-7xl px-4">
                    <CurrentTimeAndIftarCountdown city={city} days={days} hijri={hijri} />
                    <LocationFaq place={city} days={days} />
                    {ramadan && (
                        <div className="max-w-4xl mx-auto mt-4 text-center">
                            <Link href={`/imsakiye/${citySlug}`} className="text-primary-600 hover:text-primary-800 font-medium underline">
                                {city} Ramazan İmsakiyesi
                            </Link>
                        </div>
                    )}

                    {districts.length > 0 && (
                        <LinkColumns title={`${city} İlçeleri İftar Vakitleri`} links={districts.map(d => ({ href: `/${citySlug}/${d.slug}`, name: d.name }))} />
                    )}
                    <CityLinks />
                </div>
            </main>
        </>
    );
};

export const getStaticPaths: GetStaticPaths = async () => {
    const slugs = getAllCitySlugs();
    const paths = slugs.map(slug => ({ params: { city: slug } }));

    return {
        paths,
        fallback: false,
    };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
    const citySlug = params?.city as string;
    const city = getCityFromSlug(citySlug);

    if (!city) {
        return { notFound: true };
    }

    const districtNames = turkeyLocations[city] || [];
    const districts = districtNames.map(name => ({
        name,
        slug: getCitySlug(name), // reuse toSlug logic
    }));

    return {
        props: {
            city,
            citySlug,
            districts,
            ...getPageData(citySlug),
        },
        // Bugünün vakitleri HTML'de güncel kalsın diye saatte bir yeniden üretilir
        revalidate: 3600,
    };
};

export default CityPage;
