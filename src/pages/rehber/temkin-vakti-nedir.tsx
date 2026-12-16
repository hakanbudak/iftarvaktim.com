import Link from 'next/link';
import Article from '@/components/content/Article';

export default function Page() {
    return (
        <Article slug="temkin-vakti-nedir">
            <p>
                <strong>Temkin, namaz vakitleri hesaplanırken ihtiyat için vakte eklenen ya da vakitten çıkarılan birkaç dakikalık süredir.</strong> Diyanet
                İşleri Başkanlığı&apos;nın yayımladığı iftar saati, güneşin batışından 7 dakika sonrasıdır; bu 7 dakika temkindir.
            </p>

            <h2>Temkine neden ihtiyaç var?</h2>
            <p>
                Takvimlerde bir yerleşim yeri için tek bir vakit yazılır. Oysa aynı yerleşimin doğusu ile batısı, alçak yerleri ile
                yüksek yerleri arasında güneşin doğuşu ve batışı birkaç dakika fark eder. Vakit yalnızca bir noktaya göre verilseydi,
                yerleşimin öbür ucunda vakit henüz girmemiş olabilirdi. Temkin bu farkı karşılamak için uygulanır.
            </p>

            <h2>Diyanet hangi vakitte kaç dakika temkin uyguluyor?</h2>
            <table>
                <thead>
                    <tr><th>Vakit</th><th>Temkin</th></tr>
                </thead>
                <tbody>
                    <tr><td>İmsak</td><td>Temkin yok</td></tr>
                    <tr><td>Güneş</td><td>Güneşin doğuşundan 7 dakika öncesi</td></tr>
                    <tr><td>Öğle</td><td>Güneşin tam tepede olduğu andan 5 dakika sonrası</td></tr>
                    <tr><td>İkindi</td><td>4 dakika</td></tr>
                    <tr><td>Akşam (iftar)</td><td>Güneşin batışından 7 dakika sonrası</td></tr>
                    <tr><td>Yatsı</td><td>Temkin yok</td></tr>
                </tbody>
            </table>
            <p>
                Diyanet, imsakte temkin uygulamamasını şöyle açıklar: sabah namazının vakti ile orucun başlangıcı aynı andır;
                imsake temkin eklenirse ya oruca geç başlanır ya da namaz vaktinden önce kılınmış olur.
            </p>

            <h2>Bu süreler ne zamandan beri geçerli?</h2>
            <p>
                Diyanet&apos;in açıklamasına göre temkin geçmişte bir dönem gereğinden uzun uygulanmış, 1982&apos;de Din İşleri Yüksek
                Kurulu kararıyla bugünkü ölçülere çekilmiş ve 1983&apos;ten itibaren bu şekilde uygulanmaktadır.
            </p>

            <h2>İftar için ayrıca beklemem gerekir mi?</h2>
            <p>
                Hayır. Temkin, Diyanet&apos;in yayımladığı vaktin içindedir. İftarVaktim&apos;de gördüğünüz saatler Diyanet&apos;in
                yayımladığı saatlerdir; üzerine dakika eklemeniz ya da çıkarmanız gerekmez. Temkini farklı uygulayan takvimler
                birkaç dakika farklı saat gösterebilir.
            </p>
            <p>
                İlgili yazılar: <Link href="/rehber/iftar-vakti-neden-degisir">iftar vakti neden değişir</Link>,{' '}
                <Link href="/rehber/vakitleri-nereden-aliyoruz">vakitleri nereden alıyoruz</Link>.
            </p>

            <h2>Kaynak</h2>
            <p>
                Diyanet İşleri Başkanlığı,{' '}
                <a href="https://vakithesaplama.diyanet.gov.tr/temkin.php" rel="noopener noreferrer" target="_blank">&quot;İbadet Vakitlerinde Temkin&quot;</a>.
            </p>
        </Article>
    );
}
