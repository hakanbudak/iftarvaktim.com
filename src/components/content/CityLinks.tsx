import Link from 'next/link';
import { getAllCitySlugs, getCityFromSlug } from '@/utils/slugify';

// Her sayfadan 81 ile bağlantı: arama motorlarının bütün il sayfalarına tek adımda ulaşmasını sağlar
const CityLinks = () => (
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
);

export default CityLinks;
