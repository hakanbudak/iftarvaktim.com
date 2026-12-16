import fs from 'fs';
import path from 'path';
import ids from '../../data/diyanet/ids.json';
import { turkeyToday } from '@/utils/turkeyDate';

// 'YYYY-AA-GG' -> değer; bugünden itibaren 30 gün
export type Days = Record<string, string>;

export interface PageData {
    // 'imsak güneş öğle ikindi akşam yatsı' (Diyanet'in yayımladığı saatler)
    days: Days;
    // '6 Recep 1448' biçiminde hicri tarih
    hijri: Days;
    // Yaklaşan Ramazan'ın verisi var mı (imsakiye sayfaları ancak o zaman üretilir)
    ramadan: boolean;
}

export interface RamadanDay { date: string; day: number; times: string; }

const WINDOW_DAYS = 30;
const DATA_DIR = path.join(process.cwd(), 'data/diyanet');
const idMap = ids as Record<string, { id: number; districts: Record<string, number> }>;

// DIYANET_TODAY yalnızca test içindir: imsakiye sayfalarını geçmiş bir Ramazan'a göre derleyip denemeyi sağlar
const now = () => process.env.DIYANET_TODAY || turkeyToday();
const readAll = (file: string): Days => JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf-8'));

const readWindow = (file: string): Days => {
    const all = readAll(file);
    const today = now();
    return Object.fromEntries(Object.entries(all).filter(([date]) => date >= today).slice(0, WINDOW_DAYS));
};

// Yaklaşan ya da içinde bulunulan Ramazan'ın günleri, Diyanet'in hicri takviminden.
// Veride o Ramazan yoksa ya da eksikse (29 günden az) boş döner; sayfalar yarım tabloyla yayınlanmaz.
const ramadanDates = (): { date: string; day: number }[] => {
    const byYear: Record<string, { date: string; day: number }[]> = {};
    for (const [date, label] of Object.entries(readAll('hijri.json'))) {
        const [day, month, year] = label.split(' ');
        if (month === 'Ramazan') (byYear[year] ||= []).push({ date, day: Number(day) });
    }
    const today = now();
    return Object.values(byYear).find(days => days.length >= 29 && days[days.length - 1].date >= today) || [];
};

export const hasRamadan = () => ramadanDates().length > 0;

const placeId = (citySlug: string, districtSlug?: string) => {
    const city = idMap[citySlug];
    const id = districtSlug ? city?.districts[districtSlug] : city?.id;
    if (!id) throw new Error(`Diyanet kimliği yok: ${citySlug}/${districtSlug ?? ''}`);
    return id;
};

export const getImsakiye = (citySlug: string, districtSlug?: string): RamadanDay[] => {
    const times = readAll(`times/${placeId(citySlug, districtSlug)}.json`);
    return ramadanDates().map(d => ({ ...d, times: times[d.date] }));
};

// Yalnızca sunucuda (getStaticProps) çalışır. Veri scripts/fetch-diyanet.js ile üretilir.
export const getPageData = (citySlug: string, districtSlug?: string): PageData => {
    return { days: readWindow(`times/${placeId(citySlug, districtSlug)}.json`), hijri: readWindow('hijri.json'), ramadan: hasRamadan() };
};

// Mobil uygulama için: bugünden verinin sonuna kadar tüm günler (uygulama bunu saklar, çevrimdışı çalışır)
export const getAllFromToday = (citySlug: string, districtSlug?: string): { days: Days; hijri: Days } => {
    const today = now();
    const from = (all: Days) => Object.fromEntries(Object.entries(all).filter(([date]) => date >= today));
    return { days: from(readAll(`times/${placeId(citySlug, districtSlug)}.json`)), hijri: from(readAll('hijri.json')) };
};
