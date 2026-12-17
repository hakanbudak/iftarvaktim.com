// Diyanet'in yayımladığı Türkçe cuma hutbeleri. Metni kopyalamıyoruz; başlık, tarih ve Diyanet'teki ses adresini alıyoruz.
export interface Hutbe {
    date: string; // 18.12.2026
    title: string;
    audio: string;
}

const HOST = 'https://dinhizmetleri.diyanet.gov.tr';
export const HUTBE_SOURCE = `${HOST}/kategoriler/yayinlarimiz/hutbeler/t%C3%BCrk%C3%A7e`;

const text = (s: string) => s.replace(/&amp;/g, '&').replace(/&#39;/g, '\'').replace(/&quot;/g, '"').trim();

export const parseHutbeler = (html: string): Hutbe[] =>
    [...html.matchAll(/<tr[^>]*>(.*?)<\/tr>/gs)].flatMap(([, row]) => {
        const date = row.match(/<nobr>(\d{2}\.\d{2}\.\d{4})<\/nobr>/)?.[1];
        const title = row.match(/<\/nobr><\/td><td[^>]*>([^<]+)</)?.[1];
        const audio = row.match(/href="([^"]+\.mp3)"/i)?.[1];
        // Sesi olmayan hutbe listeye girmez: sayfa yalnızca dinlemek içindir
        return date && title && audio ? [{ date, title: text(title), audio: HOST + text(audio) }] : [];
    });

// Sayfa okunamaz ya da biçimi değişirse hata verir; çağıran eski kopyayı göstermeye devam eder.
export async function getHutbeler(): Promise<Hutbe[]> {
    const res = await fetch(HUTBE_SOURCE);
    const list = res.ok ? parseHutbeler(await res.text()) : [];
    if (!list.length) throw new Error(`Hutbe listesi okunamadı (${res.status})`);
    return list;
}
