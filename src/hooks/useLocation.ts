import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { toSlug, getCityFromSlug, getDistrictFromSlug } from '@/utils/slugify';

// Ana sayfada kullanılır: kayıtlı ya da GPS'ten bulunan il/ilçenin sayfasına yönlendirir.
// Vakitler koordinattan hesaplanmaz; konum yalnızca hangi ilçe sayfasının açılacağını belirler.
export const useLocationRedirect = () => {
    const router = useRouter();

    useEffect(() => {
        // Tanımadığımız il gelirse yönlendirme yapmaz, ana sayfa olduğu gibi kalır
        const goTo = (cityName: string, districtName: string): boolean => {
            const citySlug = toSlug(cityName);
            if (!getCityFromSlug(citySlug)) return false;
            const districtSlug = toSlug(districtName);
            const hasDistrict = !!getDistrictFromSlug(citySlug, districtSlug);
            router.replace((hasDistrict ? `/${citySlug}/${districtSlug}` : `/${citySlug}`) + window.location.hash);
            return true;
        };

        // Konum her zaman önce gelir; kayıtlı seçim yalnızca konum alınamazsa kullanılır
        // (eski kayıt, kullanıcı başka ilçeye geçtiğinde yanlış sayfayı açıyordu)
        const fromSaved = () => {
            const savedCity = localStorage.getItem('selectedCity');
            if (savedCity) goTo(savedCity, localStorage.getItem('selectedDistrict') || '');
        };
        if (!navigator.geolocation) return fromSaved();

        navigator.geolocation.getCurrentPosition(
            async ({ coords }) => {
                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.latitude}&lon=${coords.longitude}&accept-language=tr&zoom=10`
                    );
                    const addr = (await response.json())?.address;
                    if (!addr) return fromSaved();

                    // İl: province > state. İlçe: town > county > city_district; büyükşehirlerde "city" ilçe olabilir
                    const city = (addr.province || addr.state || '').replace(/ İli$/i, '').replace(/ Province$/i, '').trim();
                    let district = addr.town || addr.county || addr.city_district || '';
                    if (!district && addr.city && addr.city !== city) district = addr.city;
                    district = district.replace(/ İlçesi$/i, '').trim();

                    if (goTo(city, district)) {
                        localStorage.setItem('selectedCity', city);
                        localStorage.setItem('selectedDistrict', district);
                    } else fromSaved();
                } catch (error) {
                    console.error('Konum çözümlenemedi:', error);
                    fromSaved();
                }
            },
            fromSaved,
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
        );
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
};
