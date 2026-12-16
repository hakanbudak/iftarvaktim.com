import Link from 'next/link';
import Article from '@/components/content/Article';

export default function Page() {
    return (
        <Article slug="vakitleri-nereden-aliyoruz">
            <p>
                <strong>İftarVaktim&apos;deki bütün vakitler Diyanet İşleri Başkanlığı&apos;nın yayımladığı vakitlerdir.</strong> Kendi
                hesaplamamızı yapmıyoruz, saatleri yuvarlamıyoruz, başka bir kaynaktan almıyoruz. Sayfada gördüğünüz dakika,
                Diyanet&apos;in o ilçe için yayımladığı dakikadır.
            </p>

            <h2>Veri nereden geliyor?</h2>
            <p>
                Diyanet, namaz vakitlerini <a href="https://namazvakitleri.diyanet.gov.tr" rel="noopener noreferrer" target="_blank">namazvakitleri.diyanet.gov.tr</a> adresinde
                il ve ilçe bazında yayımlar. Biz bu tabloları olduğu gibi alıyor ve sayfalarımızda gösteriyoruz: imsak, güneş, öğle,
                ikindi, akşam (iftar) ve yatsı.
            </p>

            <h2>Hangi yerler var?</h2>
            <ul>
                <li>81 ilin tamamı ve 973 ilçe için ayrı sayfa bulunur.</li>
                <li>Her ilçe, Diyanet&apos;in o ilçe için yayımladığı vakti gösterir.</li>
                <li>
                    Diyanet bazı merkez ilçeler için ayrı vakit yayımlamaz, il merkezinin vaktini verir. Bu ilçelerde biz de
                    il merkezinin vaktini gösteririz.
                </li>
                <li>Diyanet köy ve mahalle bazında vakit yayımlamadığı için en küçük birim ilçedir.</li>
            </ul>

            <h2>Ne sıklıkla güncelleniyor?</h2>
            <p>
                Vakit tabloları ayda bir Diyanet&apos;ten yeniden alınır. Sayfalar saatte bir yenilenir, böylece her sayfa o günün
                vaktini gösterir. Hicri tarih ve Ramazan&apos;ın kaçıncı günü olduğu bilgisi de Diyanet&apos;in takviminden gelir.
            </p>

            <h2>Konumum nasıl kullanılıyor?</h2>
            <p>
                Konum izni verirseniz konumunuz yalnızca hangi ilçede olduğunuzu bulmak için kullanılır ve o ilçenin sayfası açılır.
                Vakitler konumunuzdan hesaplanmaz; her zaman Diyanet&apos;in ilçeniz için yayımladığı vakit gösterilir.
            </p>

            <h2>Farklı bir saat görürseniz</h2>
            <p>
                Başka bir sitede ya da uygulamada farklı bir dakika görüyorsanız, o kaynak büyük olasılıkla vakti kendi hesaplıyor
                ya da il merkezinin saatini gösteriyordur. Nedenini <Link href="/rehber/iftar-vakti-neden-degisir">iftar vakti neden değişir</Link> yazısında
                anlattık. Sahur ve imsak arasındaki farkı ise <Link href="/rehber/imsak-ile-sahur-farki">imsak ile sahur farkı</Link> yazısında
                bulabilirsiniz.
            </p>
        </Article>
    );
}
