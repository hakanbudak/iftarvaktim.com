import { GetStaticProps } from 'next';
import Link from 'next/link';
import Article from '@/components/content/Article';
import { getPageData } from '@/lib/diyanet';
import { getAllCitySlugs, getCityFromSlug } from '@/utils/slugify';

interface Row { name: string; slug: string; imsak: string; aksam: string; }
interface Props { date: string; rows: Row[]; }

const minutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

export const getStaticProps: GetStaticProps<Props> = async () => {
    let key = '';
    const rows = getAllCitySlugs().map(slug => {
        const { days } = getPageData(slug);
        [key] = Object.keys(days);
        const t = days[key].split(' ');
        return { name: getCityFromSlug(slug)!, slug, imsak: t[0], aksam: t[4] };
    }).sort((a, b) => a.aksam.localeCompare(b.aksam) || a.name.localeCompare(b.name, 'tr'));
    const date = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(key));
    return { props: { date, rows }, revalidate: 3600 };
};

export default function Page({ date, rows }: Props) {
    const first = rows[0];
    const last = rows[rows.length - 1];
    const gap = minutes(last.aksam) - minutes(first.aksam);
    const names = (list: Row[]) => list.map(r => `${r.name} (${r.aksam})`).join(', ');

    return (
        <Article slug="iftari-ilk-ve-son-acan-iller">
            <p>
                <strong>{date} günü Türkiye&apos;de iftarı ilk açan il {first.name} ({first.aksam}), en son açan il {last.name} ({last.aksam}).</strong> İki
                il arasında {gap} dakika fark var. Sıralama il merkezlerinin Diyanet İşleri Başkanlığı tarafından yayımlanan akşam
                vaktine göredir ve her gün yeniden hesaplanır.
            </p>

            <h2>İftarı en erken açan 5 il</h2>
            <p>{names(rows.slice(0, 5))}.</p>

            <h2>İftarı en geç açan 5 il</h2>
            <p>{names(rows.slice(-5).reverse())}.</p>

            <h2>Sıralama neden böyle?</h2>
            <p>
                Güneş doğudaki illerde daha erken batar, bu yüzden listenin başında doğu illeri, sonunda batı illeri yer alır.
                Enlem de gündüzün uzunluğunu etkilediği için sıralama mevsime göre birkaç il yer değiştirir; kışın ve yazın
                ilk sıradaki il aynı olmayabilir. Ayrıntısını <Link href="/rehber/iftar-vakti-neden-degisir">iftar vakti neden değişir</Link> yazısında
                anlattık.
            </p>

            <h2>81 ilin iftar saatleri ({date})</h2>
            <table>
                <thead>
                    <tr><th>Sıra</th><th>İl</th><th>İmsak</th><th>İftar (akşam)</th></tr>
                </thead>
                <tbody>
                    {rows.map((r, i) => (
                        <tr key={r.slug}>
                            <td>{i + 1}</td>
                            <td><Link href={`/${r.slug}`}>{r.name}</Link></td>
                            <td>{r.imsak}</td>
                            <td>{r.aksam}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <p>
                Tablodaki saatler il merkezleri içindir. İlçenizin vakti il merkezinden birkaç dakika farklı olabilir; ilinizin
                sayfasından ilçenizi seçerek kendi vaktinize bakabilirsiniz.
            </p>
        </Article>
    );
}
