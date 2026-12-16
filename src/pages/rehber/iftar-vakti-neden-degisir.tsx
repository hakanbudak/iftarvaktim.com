import { GetStaticProps } from 'next';
import Link from 'next/link';
import Article from '@/components/content/Article';
import { getPageData } from '@/lib/diyanet';

// [görünen ad, il slug, ilçe slug?]; doğudan batıya
const PLACES: [string, string, string?][] = [
    ['Iğdır', 'igdir'],
    ['Ankara', 'ankara'],
    ['Edirne', 'edirne'],
    ['İstanbul / Şile', 'istanbul', 'sile'],
    ['İstanbul / Çatalca', 'istanbul', 'catalca'],
];

interface Props { date: string; rows: { name: string; href: string; imsak: string; aksam: string }[]; }

const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

export const getStaticProps: GetStaticProps<Props> = async () => {
    let key = '';
    const rows = PLACES.map(([name, city, district]) => {
        const { days } = getPageData(city, district);
        [key] = Object.keys(days);
        const t = days[key].split(' ');
        return { name, href: district ? `/${city}/${district}` : `/${city}`, imsak: t[0], aksam: t[4] };
    });
    const date = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(key));
    return { props: { date, rows }, revalidate: 3600 };
};

export default function Page({ date, rows }: Props) {
    const [igdir, , edirne, sile, catalca] = rows;
    const country = minutes(edirne.aksam) - minutes(igdir.aksam);
    const istanbul = minutes(catalca.aksam) - minutes(sile.aksam);

    return (
        <Article slug="iftar-vakti-neden-degisir">
            <p>
                <strong>İftar vakti güneşin batışına bağlıdır ve güneş her yerde aynı anda batmaz.</strong> Türkiye&apos;nin
                doğusunda güneş batısından daha erken batar. Bu yüzden {date} günü Iğdır&apos;da iftar {igdir.aksam}, Edirne&apos;de {edirne.aksam};
                aradaki fark {country} dakika.
            </p>

            <h2>Bugünün gerçek saatleri ({date})</h2>
            <table>
                <thead>
                    <tr><th>Yer</th><th>İmsak</th><th>İftar (akşam)</th></tr>
                </thead>
                <tbody>
                    {rows.map(r => (
                        <tr key={r.href}>
                            <td><Link href={r.href}>{r.name}</Link></td>
                            <td>{r.imsak}</td>
                            <td>{r.aksam}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p>Saatler Diyanet İşleri Başkanlığı&apos;nın bu yerler için yayımladığı vakitlerdir.</p>

            <h2>Doğu ile batı arasındaki fark</h2>
            <p>
                Dünya döndüğü için güneş doğudaki bir yerde daha erken doğar ve daha erken batar. Her bir boylam derecesi yaklaşık
                4 dakikalık fark yaratır. Türkiye doğudan batıya yaklaşık 19 boylam derecesi uzanır; ülkenin iki ucu arasında
                bir saati aşan fark buradan gelir. Bütün ülke tek saat dilimini kullandığı için bu fark doğrudan iftar saatine yansır.
            </p>

            <h2>Kuzey ile güney arasındaki fark</h2>
            <p>
                Enlem, gündüzün uzunluğunu değiştirir. Kışın kuzeydeki illerde gündüz daha kısa, yazın daha uzundur. Bu yüzden
                aynı boylamdaki iki ilin hem imsak hem iftar vakti mevsime göre birbirinden farklı olur.
            </p>

            <h2>Aynı ilin ilçeleri arasında bile dakikalar değişir</h2>
            <p>
                Büyük illerde ilçeler birbirinden onlarca kilometre uzaktadır. Bugün İstanbul&apos;un doğusundaki Şile&apos;de
                iftar {sile.aksam}, batısındaki Çatalca&apos;da {catalca.aksam}; aynı il içinde {istanbul} dakika fark var.
                İl merkezinin saatine göre orucunu açan biri, ilçesine göre birkaç dakika erken ya da geç kalmış olabilir.
            </p>

            <h2>Bu yüzden ilçenizin vaktine bakın</h2>
            <p>
                Diyanet İşleri Başkanlığı vakitleri ilçe bazında yayımlar. İftarVaktim&apos;de her ilçenin kendi sayfası vardır
                ve bu sayfalar Diyanet&apos;in o ilçe için yayımladığı dakikayı gösterir. <Link href="/">Ana sayfadan</Link> ilçenizi
                seçebilir, verinin kaynağını <Link href="/rehber/vakitleri-nereden-aliyoruz">vakitleri nereden alıyoruz</Link> yazısında
                okuyabilirsiniz.
            </p>
        </Article>
    );
}
