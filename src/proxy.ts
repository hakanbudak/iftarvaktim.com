import { NextRequest, NextResponse } from 'next/server';
import { toSlug, getCityFromSlug } from '@/utils/slugify';

// Eski sürüm /izmir/karşıyaka gibi Türkçe harfli adresler üretiyordu; Google hâlâ bunları deniyor.
// Bunları ve büyük harfli adresleri (/IZMIR) doğru slug'a kalıcı yönlendirir.
export function proxy(req: NextRequest) {
    const path = req.nextUrl.pathname;
    let decoded: string;
    try {
        decoded = decodeURIComponent(path);
    } catch {
        return NextResponse.next();
    }
    // ̇: "İ".toLowerCase() sonucu kalan birleşik nokta
    const parts = decoded.replace(/̇/g, '').split('/').filter(Boolean).map(toSlug);
    const start = parts[0] === 'imsakiye' ? 1 : 0;
    const target = '/' + parts.join('/');
    if (target === path || !getCityFromSlug(parts[start] || '')) return NextResponse.next();

    const url = req.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url, 308);
}

// Yalnızca yüzde kodlu, büyük harfli ya da ASCII dışı yollarda çalışır; normal sayfa isteklerine dokunmaz
export const config = {
    matcher: ['/((?!_next/|api/).*[%A-Z\\u0080-\\uFFFF].*)'],
};
