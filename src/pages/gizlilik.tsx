import Link from 'next/link';
import InfoPage, { CONTACT } from '@/components/content/InfoPage';

export default function Gizlilik() {
    return (
        <InfoPage path="gizlilik" title="Gizlilik Politikası"
            description="İftarVaktim sitesi ve iPhone uygulaması hangi bilgiyi kullanır, neyi kullanmaz: hesap yok, reklam yok, konumunuz saklanmaz.">
            <p>Son güncelleme: 17 Aralık 2026. Bu sayfa iftarvaktim.com sitesi ile İftarVaktim iPhone ve Apple Watch uygulaması için geçerlidir.</p>

            <h2>Kısaca</h2>
            <ul>
                <li>Hesap açmanız gerekmez; adınızı, e-postanızı ya da telefon numaranızı istemeyiz.</li>
                <li>Reklam göstermeyiz, bilgilerinizi kimseye satmayız.</li>
                <li>Konumunuz yalnızca bulunduğunuz il ve ilçeyi seçmek ve uygulamada kıble yönünü göstermek için kullanılır; sunucularımızda saklanmaz.</li>
            </ul>

            <h2>iPhone ve Apple Watch uygulaması</h2>
            <ul>
                <li><strong>Konum:</strong> İzin verirseniz konumunuz cihazınızda il ve ilçeye çevrilir (Apple&apos;ın adres hizmetiyle) ve kıble yönü cihazınızda hesaplanır. Koordinatlarınız bize gönderilmez. İzin vermeden de ilinizi listeden seçebilirsiniz.</li>
                <li><strong>Vakitler:</strong> Uygulama, seçtiğiniz il ve ilçenin vakitlerini iftarvaktim.com&apos;dan indirir. Bu istekte yalnızca il ve ilçe adı yer alır.</li>
                <li><strong>Bildirimler:</strong> İftar ve sahur hatırlatmaları cihazınızda kurulur; bildirim göndermek için sunucu kullanmayız.</li>
                <li><strong>Ayarlar:</strong> Seçtiğiniz yer ve tercihleriniz yalnızca cihazınızda durur.</li>
                <li><strong>Ses:</strong> Kur&apos;an okuyuşu alquran.cloud ve islamic.network sunucularından, cuma hutbesi Diyanet İşleri Başkanlığı&apos;nın sunucusundan çalınır. Her internet bağlantısında olduğu gibi bu sunucular IP adresinizi görür.</li>
                <li>Uygulamada analiz, reklam ya da izleme aracı yoktur.</li>
            </ul>

            <h2>Site (iftarvaktim.com)</h2>
            <ul>
                <li><strong>Ziyaret istatistikleri:</strong> Sitenin kaç kişi tarafından, hangi sayfaların ziyaret edildiğini görmek için Google Analytics kullanırız. Google bu amaçla çerez kullanır ve IP adresinizden yaklaşık konumunuzu çıkarır. Tarayıcınızdan çerezleri kapatabilirsiniz.</li>
                <li><strong>Konum:</strong> İzin verirseniz tarayıcınızın verdiği konum, il ve ilçe adına çevrilmek üzere OpenStreetMap&apos;in Nominatim hizmetine gönderilir. Bu bilgiyi biz saklamayız.</li>
                <li><strong>Tarayıcıda saklananlar:</strong> Seçtiğiniz yer ve günün ayeti, bir sonraki ziyaretinizde hatırlanması için tarayıcınızda saklanır.</li>
                <li><strong>Ses:</strong> Kur&apos;an okuyuşu, ezan sesi ve cuma hutbesi başka sunuculardan (alquran.cloud, islamic.network, islamcan.com, Diyanet) çalınır; bu sunucular IP adresinizi görür.</li>
                <li>Site Vercel üzerinde barındırılır; Vercel, hizmeti sunmak için istek kayıtlarını (IP adresi dahil) kısa süre tutar.</li>
            </ul>

            <h2>Çocuklar</h2>
            <p>Site ve uygulama her yaşa uygundur; hiçbir yaş grubundan kişisel bilgi toplamayız.</p>

            <h2>Değişiklikler ve iletişim</h2>
            <p>
                Bu politika değişirse yeni hali bu sayfada yayımlanır. Sorularınız için <a href={`mailto:${CONTACT}`}>{CONTACT}</a> adresine yazabilir
                ya da <Link href="/destek">destek sayfasına</Link> bakabilirsiniz.
            </p>
        </InfoPage>
    );
}
