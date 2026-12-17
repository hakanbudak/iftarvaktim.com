import type { NextApiRequest, NextApiResponse } from 'next';
import { getHutbeler } from '@/lib/hutbe';

// Mobil uygulamanın hutbe listesi. CDN'de bir saat saklanır; Diyanet'e ulaşılamazsa eski yanıt bir hafta daha sunulur.
export default async function handler(_req: NextApiRequest, res: NextApiResponse) {
    try {
        const list = await getHutbeler();
        res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400, stale-if-error=604800');
        res.status(200).json(list);
    } catch {
        res.status(502).json({ error: 'Hutbe listesi alınamadı' });
    }
}
