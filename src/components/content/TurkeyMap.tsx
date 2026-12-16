import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCityFromSlug } from '@/utils/slugify';

// Yalnızca masaüstünde: il sınırları sayfa açıldıktan sonra ayrı dosyadan gelir (≈190 KB), telefonlara hiç inmez.
// Sınır çizimleri: github.com/dnomak/svg-turkiye-haritasi (MIT). Bağlantıların metin hali CityLinks'te durur.
const TurkeyMap = () => {
    const [paths, setPaths] = useState<Record<string, string> | null>(null);
    const [hover, setHover] = useState('');

    useEffect(() => {
        if (!window.matchMedia('(min-width: 1024px)').matches) return;
        fetch('/tr-map.json').then(r => r.json()).then(setPaths).catch(() => {});
    }, []);

    if (!paths) return null;

    return (
        <div className="hidden lg:block mt-6">
            <p className="h-7 text-center font-serif text-lg text-primary-600" aria-live="polite">
                {hover ? `${hover} iftar vakti` : 'Haritadan ilinizi seçin'}
            </p>
            <svg viewBox="0 0 1007.478 527.323" className="w-full h-auto" role="group" aria-label="Türkiye haritası">
                {Object.entries(paths).map(([slug, d]) => {
                    const name = getCityFromSlug(slug) || slug;
                    return (
                        <Link key={slug} href={`/${slug}`} aria-label={`${name} iftar vakti`}
                            onMouseEnter={() => setHover(name)} onMouseLeave={() => setHover('')}
                            onFocus={() => setHover(name)} onBlur={() => setHover('')}
                            className="fill-[#E3ECE0] hover:fill-primary-600 focus:fill-primary-600 outline-none transition-colors">
                            <path d={d} stroke="#B8924A" strokeWidth={0.6} />
                        </Link>
                    );
                })}
            </svg>
        </div>
    );
};

export default TurkeyMap;
