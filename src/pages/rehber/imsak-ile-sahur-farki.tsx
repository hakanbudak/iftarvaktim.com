import { GetStaticProps } from 'next';
import Link from 'next/link';
import Article from '@/components/content/Article';
import { getPageData } from '@/lib/diyanet';

interface Props { date: string; imsak: string; gunes: string; aksam: string; }

export const getStaticProps: GetStaticProps<Props> = async () => {
    const { days } = getPageData('istanbul');
    const [key] = Object.keys(days);
    const [imsak, gunes, , , aksam] = days[key].split(' ');
    const date = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(key));
    return { props: { date, imsak, gunes, aksam }, revalidate: 3600 };
};

export default function Page({ date, imsak, gunes, aksam }: Props) {
    return (
        <Article slug="imsak-ile-sahur-farki">
            <p>
                <strong>Sahur bir öğündür, imsak ise bir vakittir.</strong> Sahur, oruç tutacak kişinin gece yediği yemektir. İmsak,
                orucun başladığı andır; yeme içme bu vakitte sona erer. Yani &quot;sahur saat kaçta bitiyor?&quot; sorusunun cevabı
                her zaman o günün imsak vaktidir.
            </p>

            <h2>Sahur ne zaman biter?</h2>
            <p>
                Sahur, imsak vaktinin girmesiyle biter. İmsakiyelerde &quot;sahur&quot; diye ayrı bir saat yazmaz; bakılması gereken
                sütun <strong>imsak</strong> sütunudur. İftarVaktim&apos;deki sahur geri sayımı da imsak vaktine göre çalışır.
            </p>

            <h2>Örnek: İstanbul, {date}</h2>
            <table>
                <thead>
                    <tr><th>Vakit</th><th>Saat</th><th>Ne anlama gelir?</th></tr>
                </thead>
                <tbody>
                    <tr><td>İmsak</td><td>{imsak}</td><td>Oruç başlar, sahur biter. Sabah namazının vakti girer.</td></tr>
                    <tr><td>Güneş</td><td>{gunes}</td><td>Güneş doğar, sabah namazının vakti çıkar.</td></tr>
                    <tr><td>Akşam</td><td>{aksam}</td><td>İftar vaktidir, oruç açılır.</td></tr>
                </tbody>
            </table>
            <p>
                Saatler Diyanet İşleri Başkanlığı&apos;nın İstanbul için yayımladığı vakitlerdir ve her gün değişir. Kendi ilçeniz
                için <Link href="/">ana sayfadan</Link> ilinizi ve ilçenizi seçebilirsiniz.
            </p>

            <h2>İmsak ile güneş vakti karıştırılmamalı</h2>
            <p>
                İmsak ile güneşin doğuşu arasında bir saatten uzun süre vardır. Oruç güneş doğarken değil, imsakte başlar.
                Güneş vaktine kadar yemeye devam etmek orucu geçersiz kılar.
            </p>

            <h2>İftar hangi vakitte açılır?</h2>
            <p>
                İftar, imsakiyedeki <strong>akşam</strong> vaktinde açılır. Akşam ezanı bu vakitte okunur. İmsak ve akşam vakitleri
                bulunduğunuz yere göre değişir; nedenini <Link href="/rehber/iftar-vakti-neden-degisir">iftar vakti neden değişir</Link> yazısında
                anlattık.
            </p>

            <h2>Kaynak</h2>
            <p>
                İmsakin tanımı ve sabah namazı vaktiyle ilişkisi için: Din İşleri Yüksek Kurulu,{' '}
                <a href="https://kurul.diyanet.gov.tr/tr/fetva/imsak-nedir-ne-zaman-baslar-sabah-ezani-okunmaya/0193c42d-6bd9-7cca-09f0-619d3fd2254f" rel="noopener noreferrer" target="_blank">
                    &quot;İmsak nedir, ne zaman başlar?&quot;
                </a> fetvası.
            </p>
        </Article>
    );
}
