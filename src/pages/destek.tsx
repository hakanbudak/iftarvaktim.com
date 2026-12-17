import Link from 'next/link';
import InfoPage, { CONTACT } from '@/components/content/InfoPage';

export default function Destek() {
    return (
        <InfoPage path="destek" title="Destek ve İletişim"
            description="İftarVaktim sitesi ve uygulamasıyla ilgili sorular, hata bildirimi ve iletişim adresi.">
            <p>
                Bir vakit yanlış görünüyorsa, uygulamada bir şey çalışmıyorsa ya da bir öneriniz varsa{' '}
                <a href={`mailto:${CONTACT}`}>{CONTACT}</a> adresine yazın. İl ve ilçenizi, telefonunuzun modelini ve ne gördüğünüzü yazarsanız daha hızlı çözeriz.
            </p>

            <h2>Sık sorulanlar</h2>
            <h2 className="!text-lg !mt-5">Vakitler nereden geliyor?</h2>
            <p>Vakitler Diyanet İşleri Başkanlığı&apos;nın yayımladığı vakitlerdir; ayrıca hesaplama yapılmaz. Ayrıntısı: <Link href="/rehber/vakitleri-nereden-aliyoruz">Vakitleri nereden alıyoruz?</Link></p>

            <h2 className="!text-lg !mt-5">Uygulamada yerimi nasıl değiştiririm?</h2>
            <p>Bugün sayfasının üstündeki yer adına dokunun; listeden il ve ilçenizi seçin ya da &quot;Konumumu kullan&quot;a dokunun.</p>

            <h2 className="!text-lg !mt-5">Bildirim gelmiyor</h2>
            <p>Uygulamada Ayarlar sekmesinden hatırlatmaların açık olduğuna, telefonun Ayarlar › Bildirimler › İftarVaktim bölümünden de bildirim izninin verildiğine bakın. Hatırlatmalar, uygulamayı en son açtığınız günün vakitlerine göre kurulur; arada bir açmanız yeterlidir.</p>

            <h2 className="!text-lg !mt-5">Widget&apos;ı nasıl eklerim?</h2>
            <p>Ana ekranda boş bir yere basılı tutun, Düzenle › Araç Takımı Ekle&apos;ye dokunup İftarVaktim&apos;i seçin.</p>

            <h2 className="!text-lg !mt-5">Kıble yönü yanlış görünüyor</h2>
            <p>Telefonu yere paralel tutun, metal eşyalardan ve mıknatıslı kılıflardan uzaklaştırın ve telefonu havada 8 çizer gibi birkaç kez çevirin. Konum izninin açık olması gerekir.</p>

            <p className="!mt-7">Gizlilik için: <Link href="/gizlilik">Gizlilik politikası</Link></p>
        </InfoPage>
    );
}
