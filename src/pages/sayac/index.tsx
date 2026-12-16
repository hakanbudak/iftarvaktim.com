import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { turkeyLocations, turkeyProvinces } from '@/data/turkeyLocations';
import { toSlug } from '@/utils/slugify';

const SITE = 'https://www.iftarvaktim.com';
const title = 'Sitenize Ücretsiz İftar Sayacı Ekleyin | İftarVaktim';
const description = 'İlinizi ve ilçenizi seçin, kodu kopyalayıp sitenize yapıştırın. Reklamsız, ücretsiz iftar geri sayım sayacı; vakitler Diyanet İşleri Başkanlığı verisidir.';

export default function SayacEkle() {
    const [city, setCity] = useState('İstanbul');
    const [district, setDistrict] = useState('');
    const [copied, setCopied] = useState(false);

    const place = district || city;
    const path = `/${toSlug(city)}${district ? `/${toSlug(district)}` : ''}`;
    // Görünür bağlantı iframe'in dışındadır: arama motorları iframe içini siteye bağlantı saymaz
    const code = `<iframe src="${SITE}/sayac${path}" title="${place} iftar sayacı" width="300" height="140" style="border:1px solid #e5e7eb;border-radius:12px" loading="lazy"></iframe>
<p><a href="${SITE}${path}">${place} iftar vakti</a> - İftarVaktim</p>`;

    const select = 'w-full border border-gray-300 rounded-lg px-3 py-2 bg-white';

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={`${SITE}/sayac`} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:url" content={`${SITE}/sayac`} />
            </Head>
            <main className="min-h-screen bg-background text-gray-800 py-10 px-4">
                <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <nav className="text-sm text-gray-500 mb-4">
                        <Link href="/" className="hover:text-primary-600">Ana Sayfa</Link> › İftar Sayacı
                    </nav>
                    <h1 className="text-2xl font-bold mb-2">Sitenize İftar Sayacı Ekleyin</h1>
                    <p className="mb-6">
                        Haber sitesi, belediye, cami, dernek ya da kişisel blog fark etmez: aşağıdaki kodu sayfanıza
                        yapıştırın, ziyaretçileriniz iftara kalan süreyi görsün. Ücretsizdir, reklam içermez, vakitler
                        Diyanet İşleri Başkanlığı verisidir ve kendiliğinden güncellenir.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <label className="block text-sm font-medium">
                            İl
                            <select className={select} value={city} onChange={e => { setCity(e.target.value); setDistrict(''); }}>
                                {turkeyProvinces.map(c => <option key={c}>{c}</option>)}
                            </select>
                        </label>
                        <label className="block text-sm font-medium">
                            İlçe
                            <select className={select} value={district} onChange={e => setDistrict(e.target.value)}>
                                <option value="">İl merkezi</option>
                                {(turkeyLocations[city] || []).map(d => <option key={d}>{d}</option>)}
                            </select>
                        </label>
                    </div>

                    <h2 className="text-lg font-bold mb-2">Önizleme</h2>
                    <iframe key={path} src={`/sayac${path}`} title={`${place} iftar sayacı`} width={300} height={140}
                            style={{ border: '1px solid #e5e7eb', borderRadius: 12 }} />

                    <h2 className="text-lg font-bold mt-6 mb-2"><label htmlFor="kod">Kod</label></h2>
                    <textarea id="kod" readOnly value={code} rows={5} onFocus={e => e.target.select()}
                              className="w-full font-mono text-xs border border-gray-300 rounded-lg p-3" />
                    <button
                        type="button"
                        className="mt-2 bg-primary-600 hover:bg-primary-700 text-white font-medium px-4 py-2 rounded-lg"
                        onClick={() => navigator.clipboard.writeText(code).then(() => setCopied(true))}
                    >
                        {copied ? 'Kopyalandı' : 'Kodu kopyala'}
                    </button>
                </div>
            </main>
        </>
    );
}
