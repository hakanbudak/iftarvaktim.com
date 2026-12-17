import Link from 'next/link';
import { articles } from '@/data/articles';

const ARCADE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='14' viewBox='0 0 36 14'%3E%3Cpath d='M0 14V9C6 9 12 7 18 0C24 7 30 9 36 9V14Z' fill='%230E1A40'/%3E%3C/svg%3E\")";

// Her sayfanın sonu: içindekiler sayfası gibi Ramazan Rehberi, ardından revak şeritli lacivert alt bölüm
const SiteFooter = () => (
    <>
        <section className="max-w-3xl mx-auto mt-14 px-4">
            <h2 className="font-serif text-[25px] lg:text-3xl font-semibold text-ink text-center">
                <Link href="/rehber" className="hover:text-primary-600">Ramazan Rehberi</Link>
            </h2>
            <ol className="mt-5">
                {articles.map((a, i) => (
                    <li key={a.slug} className="border-b border-dotted border-brass/45">
                        <Link href={`/rehber/${a.slug}`} className="flex items-baseline gap-3 py-3 text-ink hover:text-primary-600">
                            <span className="font-serif text-sm font-bold text-gold tabular-nums w-6 flex-shrink-0">{String(i + 1).padStart(2, '0')}</span>
                            <span className="font-serif text-lg leading-snug">{a.title}</span>
                        </Link>
                    </li>
                ))}
            </ol>
        </section>

        <footer className="mt-16">
            <div aria-hidden="true" className="h-[14px] bg-repeat-x" style={{ backgroundImage: ARCADE }} />
            <div className="relative bg-night text-[#F6EEDC] text-center px-6 pt-9 pb-12">
                <div aria-hidden="true" className="girih absolute inset-0" />
                <div className="relative">
                    <p className="font-serif text-2xl font-semibold"><span aria-hidden="true" className="text-[#E6CF98]">☾ </span>iftarvaktim</p>
                    <p className="mt-1 font-serif italic text-[#E6CF98]">Hayırlı Ramazanlar · Hayırlı iftarlar</p>
                    <nav className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-1">
                        {[['/', 'Ana Sayfa'], ['/kuran', 'Kur\'an Dinle'], ['/hutbe', 'Cuma Hutbesi'], ['/rehber', 'Ramazan Rehberi'], ['/sayac', 'Sitenize iftar sayacı ekleyin'], ['/gizlilik', 'Gizlilik'], ['/destek', 'Destek']].map(([href, name]) => (
                            <Link key={href} href={href} className="py-2.5 hover:text-[#E6CF98] hover:underline">{name}</Link>
                        ))}
                    </nav>
                    <p className="mt-5 text-sm text-[#C9D1EE]">Vakitler Diyanet İşleri Başkanlığı&apos;nın yayımladığı vakitlerdir. Reklamsız ve ücretsizdir.</p>
                </div>
            </div>
        </footer>
    </>
);

export default SiteFooter;
