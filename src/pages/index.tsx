import Head from 'next/head';
import { GetStaticProps } from 'next';
import CurrentTimeAndIftarCountdown from "@/components/time/currentTime";
import { useLocationRedirect } from '@/hooks/useLocation';
import { getPageData, PageData } from '@/lib/diyanet';
import { SEASON_YEAR } from '@/config';
import Link from 'next/link';
import { articles } from '@/data/articles';
import { getAllCitySlugs, getCityFromSlug } from '@/utils/slugify';
import LocationFaq from '@/components/content/LocationFaq';

// Konumu bilinmeyen ziyaretçi ve arama motorları İstanbul vakitlerini görür
export const getStaticProps: GetStaticProps = async () => ({
  props: getPageData('istanbul'),
  revalidate: 3600,
});

export default function Home({ days, hijri }: PageData) {
  useLocationRedirect();
  const title = `İftar Saatleri ${SEASON_YEAR} - İftar Vakti ve Sahur Saatleri | İftarVaktim`;
  const description = `Türkiye genelinde güncel iftar vakti, sahur saatleri ve Ramazan imsakiyesi ${SEASON_YEAR}. Bugün iftara ne kadar kaldı? Diyanet İşleri Başkanlığı vakitleriyle birebir aynı, şehir ve ilçe bazlı.`;
  const canonicalUrl = 'https://www.iftarvaktim.com';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'İftarVaktim',
    url: canonicalUrl,
    description: description,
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

        <meta name="keywords" content={`iftar vakti, sahur vakti, namaz vakitleri, imsakiye ${SEASON_YEAR}, ramazan, iftar saati, iftara ne kadar kaldı`} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>

      <main className="min-h-screen relative flex items-center justify-center py-10 bg-background text-gray-800">
        <div className="relative z-10 w-full max-w-7xl px-4">
          <CurrentTimeAndIftarCountdown city="İstanbul" days={days} hijri={hijri} />
          <LocationFaq place="İstanbul" heading={`İftar Vakti ${SEASON_YEAR} ve Sahur Saatleri`} days={days} />

          <div className="max-w-4xl mx-auto mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">İllere Göre İftar Saatleri</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {getAllCitySlugs().map(slug => (
                <Link key={slug} href={`/${slug}`} className="text-sm text-primary-600 hover:text-primary-800 hover:bg-primary-50 px-3 py-2 rounded-lg transition-colors">
                  {getCityFromSlug(slug)}
                </Link>
              ))}
            </div>
          </div>

          <div className="max-w-4xl mx-auto mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-800 mb-2"><Link href="/rehber">Ramazan Rehberi</Link></h2>
            {articles.map(a => (
              <Link key={a.slug} href={`/rehber/${a.slug}`} className="block text-sm text-primary-600 hover:text-primary-800 py-1">
                {a.title}
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
