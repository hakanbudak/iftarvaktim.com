import { GetStaticProps } from 'next';
import Link from 'next/link';
import Article from '@/components/content/Article';
import { getPageData } from '@/lib/diyanet';

interface Props { date: string; hijri: string; times: string[]; }

export const getStaticProps: GetStaticProps<Props> = async () => {
    const { days, hijri } = getPageData('istanbul');
    const [key] = Object.keys(days);
    const date = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(key));
    return { props: { date, hijri: hijri[key] || '', times: days[key].split(' ') }, revalidate: 3600 };
};

export default function Page({ date, hijri, times }: Props) {
    const [imsak, gunes, ogle, ikindi, aksam, yatsi] = times;

    return (
        <Article slug="imsakiye-nedir">
            <p>
                <strong>İmsakiye, Ramazan ayı boyunca her günün imsak ve iftar vakitlerini gösteren çizelgedir.</strong> Adını
                orucun başladığı vakit olan imsaktan alır. Bir imsakiyede her gün için bir satır, her namaz vakti için bir
                sütun bulunur.
            </p>

            <h2>İmsakiyede hangi sütunlar var?</h2>
            <table>
                <thead>
                    <tr><th>Sütun</th><th>Ne anlama gelir?</th></tr>
                </thead>
                <tbody>
                    <tr><td>İmsak</td><td>Orucun başladığı vakit. Sahur bu saatte biter.</td></tr>
                    <tr><td>Güneş</td><td>Güneşin doğduğu vakit.</td></tr>
                    <tr><td>Öğle</td><td>Öğle namazının vaktinin girdiği saat.</td></tr>
                    <tr><td>İkindi</td><td>İkindi namazının vaktinin girdiği saat.</td></tr>
                    <tr><td>Akşam</td><td>İftar vakti. Oruç bu saatte açılır.</td></tr>
                    <tr><td>Yatsı</td><td>Yatsı namazının vaktinin girdiği saat.</td></tr>
                </tbody>
            </table>

            <h2>Oruç tutan biri hangi saatlere bakmalı?</h2>
            <p>
                İki sütuna: <strong>imsak</strong> ve <strong>akşam</strong>. İmsak vaktine kadar sahur yapılır, akşam vaktinde
                iftar açılır. İmsakiyelerde &quot;sahur&quot; ya da &quot;iftar&quot; diye ayrı sütun olmayabilir; sahur için imsak,
                iftar için akşam sütununa bakılır. Farkı <Link href="/rehber/imsak-ile-sahur-farki">imsak ile sahur farkı</Link> yazısında
                anlattık.
            </p>

            <h2>Örnek satır: İstanbul, {date}</h2>
            <table>
                <thead>
                    <tr><th>İmsak</th><th>Güneş</th><th>Öğle</th><th>İkindi</th><th>Akşam</th><th>Yatsı</th></tr>
                </thead>
                <tbody>
                    <tr><td>{imsak}</td><td>{gunes}</td><td>{ogle}</td><td>{ikindi}</td><td>{aksam}</td><td>{yatsi}</td></tr>
                </tbody>
            </table>
            <p>
                Bu satıra göre İstanbul&apos;da {date} günü sahurun bittiği saat {imsak}, iftar saati {aksam}.
                {hijri && ` Aynı günün hicri tarihi ${hijri}.`}
            </p>

            <h2>Her ilin ve ilçenin imsakiyesi farklıdır</h2>
            <p>
                Vakitler güneşin konumuna bağlı olduğu için her yerin imsakiyesi ayrıdır; başka bir ilin imsakiyesiyle oruç
                tutulmaz. Diyanet İşleri Başkanlığı vakitleri ilçe bazında yayımlar. İftarVaktim&apos;de her il ve ilçe sayfasında
                o yerin önümüzdeki 30 güne ait vakit tablosu bulunur; <Link href="/">ana sayfadan</Link> ilinizi ve ilçenizi
                seçebilirsiniz.
            </p>

            <h2>Miladi ve hicri tarih</h2>
            <p>
                İmsakiyelerde günler hem miladi hem hicri tarihle yazılır. Ramazan hicri takvimin dokuzuncu ayıdır; hicri yıl
                miladi yıldan yaklaşık 11 gün kısa olduğu için Ramazan her yıl bir öncekinden yaklaşık 11 gün erken başlar.
            </p>
        </Article>
    );
}
