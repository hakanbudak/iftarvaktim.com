import Link from 'next/link';
import Article from '@/components/content/Article';

export default function Page() {
    return (
        <Article slug="iftar-duasi">
            <p>
                <strong>İftar duası: &quot;Allâhümme leke sumtü ve alâ rızkıke eftartü.&quot;</strong> Anlamı: &quot;Allah&apos;ım! Senin
                rızan için oruç tuttum ve senin rızkınla orucumu açtım.&quot;
            </p>

            <h2>Arapçası, okunuşu ve anlamı</h2>
            <table>
                <tbody>
                    <tr><td>Arapça</td><td dir="rtl" lang="ar" className="text-lg">اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ</td></tr>
                    <tr><td>Okunuşu</td><td>Allâhümme leke sumtü ve alâ rızkıke eftartü.</td></tr>
                    <tr><td>Anlamı</td><td>Allah&apos;ım! Senin rızan için oruç tuttum ve senin rızkınla orucumu açtım.</td></tr>
                </tbody>
            </table>

            <h2>Dua ne zaman okunur?</h2>
            <p>
                Diyanet yayınlarında aktarıldığına göre Hz. Peygamber iftar ederken ellerini açarak bu duayı okurdu. Dua, akşam
                vakti girip oruç açılırken okunur. Bugünkü iftar saati için <Link href="/">ana sayfadan</Link> ilinizi ve ilçenizi seçebilirsiniz.
            </p>

            <h2>Hz. Peygamber iftarını nasıl açardı?</h2>
            <p>
                Enes b. Mâlik&apos;in aktardığına göre Hz. Peygamber, akşam namazını kılmadan önce birkaç taze hurmayla, yoksa kuru
                hurmayla, o da yoksa birkaç yudum suyla orucunu açardı. İftar sofrası sade idi; özel yiyecek aramazdı.
            </p>

            <h2>İftar vakti dua vaktidir</h2>
            <p>
                Bir hadiste, oruçlunun iftarını açarken yaptığı duanın geri çevrilmeyeceği bildirilir. Bu hadisi aktaran sahâbî
                Abdullah b. Amr&apos;ın iftar vaktinde Allah&apos;tan, her şeyi kuşatan rahmetiyle kendisini bağışlamasını dilediği
                aktarılır.
            </p>

            <h2>Kaynak</h2>
            <p>
                Diyanet İşleri Başkanlığı, Karlıova İlçe Müftülüğü,{' '}
                <a href="https://bingol.diyanet.gov.tr/karliova/sayfalar/contentdetail.aspx?ContentId=605&MenuCategory=Kurumsal" rel="noopener noreferrer" target="_blank">
                    &quot;İftar Duası Nasıl Yapılır?&quot;
                </a>.
            </p>
        </Article>
    );
}
