import type { NextApiRequest, NextApiResponse } from 'next';
import { getCityFromSlug, getDistrictFromSlug } from '@/utils/slugify';
import { getAllFromToday } from '@/lib/diyanet';

// Mobil uygulamanın veri kaynağı: /api/vakitler?il=izmir&ilce=karsiyaka
// Yanıt CDN'de bir gün saklanır; fonksiyon yalnızca önbellek boşken çalışır.
export default function handler(req: NextApiRequest, res: NextApiResponse) {
    const il = String(req.query.il || '');
    const ilce = String(req.query.ilce || '');
    const city = getCityFromSlug(il);
    const district = ilce ? getDistrictFromSlug(il, ilce) : null;
    if (!city || (ilce && !district)) return res.status(404).json({ error: 'Yer bulunamadı' });

    res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
    res.status(200).json({ city, district, ...getAllFromToday(il, ilce || undefined) });
}
