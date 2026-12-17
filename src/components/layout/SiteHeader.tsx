import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';

// Her sayfanın üstü: alt bilgiyle eş lacivert bant; solda logo ve ad, sağda bağlantılar. Telefonda bağlantılar logonun altında ikinci satıra iner ve "Bugün" gizlenir; logoya dokunmak aynı yere götürür.
const ARCADE = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='14' viewBox='0 0 36 14'%3E%3Cpath d='M0 14V9C6 9 12 7 18 0C24 7 30 9 36 9V14Z' fill='%230E1A40'/%3E%3C/svg%3E\")";

const SiteHeader = () => {
    // Aylık tablo ve il listesi sayaç sayfalarının hepsinde vardır; oradayken sayfa değişmeden o bölüme inilir.
    // shortcut: Ramazan imsakiyesi (/imsakiye) veri gelene kadar 404'tür, o yüzden burada yok; il sayfaları veri gelince kendi bağlantısını gösterir
    const path = useRouter().pathname;
    const here = ['/', '/[city]', '/[city]/[district]'].includes(path);
    const links = [['/', 'Bugün'], [here ? '#aylik' : '/#aylik', 'Aylık'], [here ? '#iller' : '/#iller', 'Şehirler'], ['/kuran', 'Kur\'an'], ['/hutbe', 'Hutbe'], ['/rehber', 'Rehber']];

    // Bulunulan sayfanın bağlantısı dolu altın kapsül olur
    const active = (href: string) => (href === '/' ? here : !href.includes('#') && path.startsWith(href));

    return (
        <header>
            <div className="relative bg-night text-[#F6EEDC]">
                <div aria-hidden="true" className="girih absolute inset-0" />
                <div className="relative max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-between gap-x-3">
                    <Link href="/" className="flex items-center gap-3 py-3">
                        <Image src="/icon.png" alt="" width={40} height={40} className="rounded-xl ring-1 ring-[#E6CF98]/60" />
                        <span>
                            <span className="block font-serif text-2xl font-semibold leading-none">iftarvaktim</span>
                            <span className="hidden sm:block mt-1 text-xs tracking-wide text-[#E6CF98]">Reklamsız iftar, sahur ve namaz vakitleri</span>
                        </span>
                    </Link>
                    <nav aria-label="Site" className="w-full sm:w-auto flex items-center justify-between sm:gap-1 pb-2.5 sm:pb-0">
                        {links.map(([href, name], i) => (
                            <Link key={name} href={href} aria-current={active(href) ? 'page' : undefined}
                                className={`${i === 0 ? 'hidden sm:flex' : 'flex'} items-center min-h-[40px] px-2 sm:px-4 rounded-full font-serif text-[15px] sm:text-base ${active(href) ? 'bg-[#E6CF98] text-night font-semibold' : 'text-[#F6EEDC] hover:bg-white/10 hover:text-[#E6CF98]'}`}>
                                {name}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>
            {/* Alt bilgideki revak şeridinin ters çevrilmişi: lacivert bant sayfaya kemerlerle iner */}
            <div aria-hidden="true" className="h-[14px] bg-repeat-x -scale-y-100" style={{ backgroundImage: ARCADE }} />
        </header>
    );
};

export default SiteHeader;
