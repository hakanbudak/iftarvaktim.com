import Link from 'next/link';
import Article from '@/components/content/Article';

const ext = { rel: 'noopener noreferrer', target: '_blank' };

export default function Page() {
    return (
        <Article slug="orucu-bozan-ve-bozmayan-durumlar">
            <p>
                <strong>Oruç; yemek, içmek ve cinsel ilişkiyle bozulur.</strong> Din İşleri Yüksek Kurulu&apos;na göre oruç, imsaktan
                güneş batıncaya kadar bu üç şeyden uzak durmaktır. Aşağıdaki bilgiler Kurul&apos;un yayımladığı fetvalardan
                özetlenmiştir; kaynakları yazının sonundadır.
            </p>

            <h2>Orucu bozan ve kaza gerektiren durumlar</h2>
            <p>Kurul&apos;un fetvasına göre şu durumlarda oruç bozulur ve o günün orucu sonradan kaza edilir:</p>
            <ul>
                <li>Yolculuk ya da hastalık gibi geçerli bir mazeretle yiyip içmek.</li>
                <li>Kasıt olmadan, hata ile bir şey yiyip içmek; örneğin abdest alırken boğaza su kaçması.</li>
                <li>Taş, kâğıt, pamuk gibi besin olmayan bir şeyi yutmak.</li>
                <li>İsteyerek ağız dolusu kusmak.</li>
                <li>Vakit var sanarak imsaktan sonra yemeye devam etmek ya da güneş battı sanarak erken iftar etmek.</li>
                <li>Yıkanırken ya da yüzerken elinde olmadan su yutmak.</li>
                <li>Ağza giren yağmur, kar ya da doluyu elinde olmadan yutmak.</li>
                <li>Unutarak yiyip içtikten sonra orucun bozulduğunu sanıp günün kalanında yemeye devam etmek.</li>
                <li>Orucu bozan bir şeyi başkasının zorlamasıyla yapmak.</li>
            </ul>
            <p>
                İmsak ve iftar saatini dakikasıyla bilmek bu yüzden önemlidir. İlçenizin vakti için <Link href="/">ana sayfadan</Link> ilinizi
                ve ilçenizi seçebilirsiniz.
            </p>

            <h2>Orucu bozmayan gündelik işler</h2>
            <p>Kurul, hadislerde orucu bozmadığı belirtilen işleri şöyle sayar:</p>
            <ul>
                <li>Yıkanmak.</li>
                <li>Ağza su almak.</li>
                <li>Diş fırçalamak (misvak kullanmak).</li>
                <li>Sürme çekmek, koku sürünmek.</li>
            </ul>

            <h2>Orucu bozmayan muayene ve tedaviler</h2>
            <ul>
                <li>Astım hastalarının kullandığı sprey.</li>
                <li>Göz, kulak ve burun damlası.</li>
                <li>Dil altına konulan ilaç.</li>
                <li>Gıda ve keyif verici olmayan iğne.</li>
                <li>Kan vermek.</li>
                <li>Merhem sürmek, ilaçlı bant yapıştırmak.</li>
                <li>Lokal anestezi.</li>
                <li>Anjiyo ve biyopsi.</li>
            </ul>

            <h2>Orucu bozan tedaviler</h2>
            <ul>
                <li>Gıda ya da keyif verici iğne.</li>
                <li>Damardan serum ya da kan verilmesi.</li>
                <li>Bölgesel ve genel anestezi (işlem sırasında serum verildiği için).</li>
                <li>Periton diyalizi ve damara serum verilerek yapılan hemodiyaliz.</li>
            </ul>

            <h2>Kendi durumunuz için</h2>
            <p>
                Bu yazı genel bilgi verir. Kurul, tedavi gören hastaların durumunu kişiye göre değerlendirir; kendi durumunuz
                için Diyanet&apos;in 190 numaralı Fetva Hattı&apos;nı arayabilirsiniz. Sağlığınızla ilgili kararlarda hekiminize danışın.
            </p>

            <h2>Kaynaklar</h2>
            <ul>
                <li>
                    Din İşleri Yüksek Kurulu,{' '}
                    <a href="https://kurul.diyanet.gov.tr/Cevap-Ara/520/orucu-bozup-sadece-kazayi-gerektiren-durumlar-nelerdir" {...ext}>
                        &quot;Orucu bozup sadece kazayı gerektiren durumlar nelerdir?&quot;
                    </a>
                </li>
                <li>
                    Din İşleri Yüksek Kurulu,{' '}
                    <a href="https://kurul.diyanet.gov.tr/tr/fetva/orucu-bozan-ve-bozmayan-muayene-ve-tedavi-yontemleri/18b86679-447d-4eea-b961-08dd1c135350" {...ext}>
                        &quot;Orucu Bozan ve Bozmayan Muayene ve Tedavi Yöntemleri&quot;
                    </a>
                </li>
            </ul>
        </Article>
    );
}
