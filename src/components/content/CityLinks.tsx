import Link from 'next/link';
import TurkeyMap from './TurkeyMap';
import { getAllCitySlugs, getCityFromSlug } from '@/utils/slugify';

// Her sayfadan 81 ile bağlantı: arama motorlarının bütün il sayfalarına tek adımda ulaşmasını sağlar.
// Kitap dizini gibi baş harfe göre gruplanır.
const groups = getAllCitySlugs().reduce<Record<string, string[]>>((acc, slug) => {
    const letter = (getCityFromSlug(slug) || slug).charAt(0).toLocaleUpperCase('tr');
    (acc[letter] ||= []).push(slug);
    return acc;
}, {});

const CityLinks = () => (
    <section id="iller" className="max-w-6xl mx-auto mt-12 scroll-mt-4">
        <h2 className="font-serif text-[25px] lg:text-3xl font-semibold text-ink text-center">İllere Göre İftar Saatleri</h2>
        <TurkeyMap />
        <div className="mt-6 columns-2 sm:columns-3 lg:columns-5 gap-9">
            {Object.keys(groups).sort((a, b) => a.localeCompare(b, 'tr')).map(letter => (
                <div key={letter} className="break-inside-avoid mb-4">
                    <p className="font-serif text-sm font-bold text-gold border-b border-brass/30 pb-1">{letter}</p>
                    {groups[letter].map(slug => (
                        <Link key={slug} href={`/${slug}`} className="block py-2.5 lg:py-1.5 text-[17px] lg:text-base text-ink hover:text-primary-600 hover:underline">
                            {getCityFromSlug(slug)}
                        </Link>
                    ))}
                </div>
            ))}
        </div>
    </section>
);

export default CityLinks;
