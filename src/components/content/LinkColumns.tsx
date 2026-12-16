import Link from 'next/link';

// İlçe bağlantıları: baklava imli, sakin sütunlar
const LinkColumns = ({ title, links }: { title: string; links: { href: string; name: string }[] }) => (
    <section className="max-w-6xl mx-auto mt-12">
        <h2 className="font-serif text-[25px] lg:text-3xl font-semibold text-ink text-center">{title}</h2>
        <ul className="mt-6 columns-2 sm:columns-3 lg:columns-5 gap-9">
            {links.map(l => (
                <li key={l.href} className="break-inside-avoid">
                    <Link href={l.href} className="flex items-center gap-2.5 py-2.5 lg:py-1.5 text-[17px] lg:text-base text-ink hover:text-primary-600 hover:underline">
                        <span aria-hidden="true" className="w-[5px] h-[5px] rotate-45 bg-brass flex-shrink-0" />
                        {l.name}
                    </Link>
                </li>
            ))}
        </ul>
    </section>
);

export default LinkColumns;
