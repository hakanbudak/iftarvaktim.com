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
}

const WINDOW_DAYS = 30;
const DATA_DIR = path.join(process.cwd(), 'data/diyanet');
const idMap = ids as Record<string, { id: number; districts: Record<string, number> }>;

const readWindow = (file: string): Days => {
    const all: Days = JSON.parse(fs.readFileSync(path.join(DATA_DIR, file), 'utf-8'));
    const today = turkeyToday();
    return Object.fromEntries(Object.entries(all).filter(([date]) => date >= today).slice(0, WINDOW_DAYS));
};

// Yalnızca sunucuda (getStaticProps) çalışır. Veri scripts/fetch-diyanet.js ile üretilir.
export const getPageData = (citySlug: string, districtSlug?: string): PageData => {
    const city = idMap[citySlug];
    const id = districtSlug ? city?.districts[districtSlug] : city?.id;
    if (!id) throw new Error(`Diyanet kimliği yok: ${citySlug}/${districtSlug ?? ''}`);

    return { days: readWindow(`times/${id}.json`), hijri: readWindow('hijri.json') };
};
