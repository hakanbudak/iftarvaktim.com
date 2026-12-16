import Link from 'next/link';

const LINKS = [['/', 'Bugün'], ['/imsakiye', 'İmsakiye'], ['/#iller', 'Şehirler'], ['/rehber', 'Rehber']];

// Her sayfanın üstü: solda ad, sağda dört bağlantı. Telefonda "Bugün" gizlenir; ada dokunmak aynı yere götürür.
const SiteHeader = () => (
    <header className="bg-background border-b border-brass/30">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between gap-3">
            <Link href="/" className="font-serif text-xl font-semibold text-ink py-3">
                <span aria-hidden="true" className="text-primary-600">☾ </span>iftarvaktim
            </Link>
            <nav aria-label="Site" className="flex items-center gap-1 sm:gap-2">
                {LINKS.map(([href, name], i) => (
                    <Link key={href} href={href}
                        className={`${i === 0 ? 'hidden sm:block ' : ''}px-2 sm:px-3 py-3 text-sm font-medium text-ink hover:text-primary-600 hover:underline`}>
                        {name}
                    </Link>
                ))}
            </nav>
        </div>
    </header>
);

export default SiteHeader;
