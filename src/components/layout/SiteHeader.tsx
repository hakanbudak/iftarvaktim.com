import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';

// Her sayfanın üstü: solda logo ve ad, sağda bağlantılar. Telefonda bağlantılar logonun altında ikinci satıra iner ve "Bugün" gizlenir; logoya dokunmak aynı yere götürür.
const SiteHeader = () => {
    // Aylık tablo ve il listesi sayaç sayfalarının hepsinde vardır; oradayken sayfa değişmeden o bölüme inilir.
    // shortcut: Ramazan imsakiyesi (/imsakiye) veri gelene kadar 404'tür, o yüzden burada yok; il sayfaları veri gelince kendi bağlantısını gösterir
    const here = ['/', '/[city]', '/[city]/[district]'].includes(useRouter().pathname);
    const links = [['/', 'Bugün'], [here ? '#aylik' : '/#aylik', 'Aylık'], [here ? '#iller' : '/#iller', 'Şehirler'], ['/kuran', 'Kur\'an'], ['/hutbe', 'Hutbe'], ['/rehber', 'Rehber']];

    return (
        <header className="bg-background border-b border-brass/30">
            <div className="max-w-6xl mx-auto px-4 flex flex-wrap items-center justify-between gap-x-3">
                <Link href="/" className="flex items-center gap-2 font-serif text-xl font-semibold text-ink py-2.5">
                    <Image src="/icon.png" alt="" width={30} height={30} className="rounded-lg" />
                    iftarvaktim
                </Link>
                <nav aria-label="Site" className="w-full sm:w-auto flex items-center justify-between gap-1 sm:gap-2 -mt-2 sm:mt-0">
                    {links.map(([href, name], i) => (
                        <Link key={name} href={href}
                            className={`${i === 0 ? 'hidden sm:block ' : ''}px-2 sm:px-3 py-3 text-sm font-medium text-ink hover:text-primary-600 hover:underline`}>
                            {name}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default SiteHeader;
