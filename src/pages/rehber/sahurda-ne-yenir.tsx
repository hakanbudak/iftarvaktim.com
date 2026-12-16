import Link from 'next/link';
import Article from '@/components/content/Article';

export default function Page() {
    return (
        <Article slug="sahurda-ne-yenir">
            <p>
                <strong>Sahurda hafif ama doyurucu bir kahvaltı yapın: süt, yoğurt, peynir, yumurta, tam tahıllı ekmek ve çiğ sebze-meyve.</strong> Sağlık
                Bakanlığı&apos;na göre sahur, kahvaltının yerini alan öğündür ve atlanmamalıdır. Aşağıdaki öneriler Bakanlığın
                Ramazan ayı beslenme önerilerinden özetlenmiştir.
            </p>

            <h2>Sahurda ne yenir?</h2>
            <p>Bakanlık iki seçenek önerir:</p>
            <ul>
                <li>Süt, yoğurt, peynir, yumurta, tam tahıllı ekmek ve çiğ sebze-meyveden oluşan hafif bir kahvaltı.</li>
                <li>Çorba, zeytinyağlı yemek, yoğurt ve salatadan oluşan bir öğün.</li>
            </ul>

            <h2>Hangi yiyecekler daha uzun tok tutar?</h2>
            <p>
                Midenin boşalmasını geciktiren, lifli yiyecekler açlık hissini erteler. Bakanlık bunlara örnek olarak kuru fasulye,
                nohut, mercimek ve bulgur pilavını sayar.
            </p>

            <h2>Sahurda nelerden kaçınmalı?</h2>
            <ul>
                <li>Aşırı yağlı, tuzlu ve ağır yemekler.</li>
                <li>Hamur işleri.</li>
            </ul>
            <p>
                Ağır bir sahur da önerilmez: Bakanlığa göre gece metabolizma yavaşladığı için ağır yemekler kilo alma riskini
                artırır ve sindirim sorunlarına yol açabilir.
            </p>

            <h2>Sahura kalkmamak neden zararlı?</h2>
            <p>
                Sahura kalkmamak ya da sahurda yalnızca su içmek, kan şekerinin gün içinde daha erken düşmesine ve halsizliğe
                neden olur. Bakanlık, bir ay boyunca böyle beslenmenin sağlık açısından risk oluşturduğunu belirtir.
            </p>

            <h2>İftar nasıl açılmalı?</h2>
            <ul>
                <li>Oruç zeytin ya da hurma ve suyla açılır, ardından biraz çorba ve salatayla devam edilir.</li>
                <li>Hızlı yememek ve iyi çiğnemek sindirim sorunlarını önler.</li>
                <li>Yemekler haşlama, ızgara ya da fırında, az yağlı pişirilmelidir.</li>
                <li>İftar ile sahur arasında meyve, kuru meyve, kabuklu yemiş, süt ya da yoğurt tüketilebilir.</li>
            </ul>

            <h2>Sahur için ne zaman kalkmalı?</h2>
            <p>
                Sahur imsak vaktinde biter. İlçenizin imsak saatine <Link href="/">ana sayfadan</Link> bakabilir, sahur alarmı
                kurabilirsiniz. İmsak ile sahur arasındaki farkı <Link href="/rehber/imsak-ile-sahur-farki">bu yazıda</Link> anlattık.
            </p>

            <h2>Kendi durumunuz için</h2>
            <p>
                Bu yazı genel bilgi verir. Diyabet, tansiyon, böbrek hastalığı gibi bir rahatsızlığınız varsa ya da düzenli ilaç
                kullanıyorsanız oruç tutmadan önce hekiminize danışın.
            </p>

            <h2>Kaynak</h2>
            <p>
                T.C. Sağlık Bakanlığı Halk Sağlığı Genel Müdürlüğü,{' '}
                <a href="https://hsgm.saglik.gov.tr/tr/haberler-6/ramazan-ayinda-beslenme-oenerileri.html" rel="noopener noreferrer" target="_blank">
                    &quot;Ramazan Ayında Beslenme Önerileri&quot;
                </a> (27 Şubat 2025).
            </p>
        </Article>
    );
}
