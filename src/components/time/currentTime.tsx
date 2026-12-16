import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import PrayerIcon from "@/components/icon/PrayerIcon";
import IconLocation from "@/components/icon/IconLocation";
import MonthlyPrayerTimes from "./monthlyPrayerTimes";
import SimpleCard from '@/components/layout/SimpleCard';
import { useNotifications } from '@/hooks/useNotifications';
import VerseCard from '@/components/content/VerseCard';
import { turkeyLocations, turkeyProvinces } from '@/data/turkeyLocations';
import NotificationButton from '@/components/layout/NotificationButton';
import PwaInstallButton from '@/components/layout/PwaInstallButton';
import { useAdhan } from '@/hooks/useAdhan';
import SahurAlarmButton from '@/components/layout/SahurAlarmButton';
import { getCitySlug, getDistrictSlug } from '@/utils/slugify';
import { turkeyToday } from '@/utils/turkeyDate';
import { IftarData } from '@/types';

interface Props {
    city: string;
    district?: string;
    // 'YYYY-AA-GG' -> 'imsak güneş öğle ikindi akşam yatsı' (Diyanet), bugünden itibaren
    days: Record<string, string>;
    // 'YYYY-AA-GG' -> '6 Recep 1448' (Diyanet'in hicri tarihi)
    hijri: Record<string, string>;
}

const CurrentTimeAndIftarCountdown = ({ city, district = '', days, hijri }: Props) => {
    const router = useRouter();
    const dayKeys = useMemo(() => Object.keys(days), [days]);
    // Sunucunun sayfayı ürettiği günle başlar; tarayıcıda gün değişince güncellenir
    const [today, setToday] = useState<string>(dayKeys[0] ?? '');

    const iftarData = useMemo<IftarData | null>(() => {
        const row = days[today];
        if (!row) return null;
        const times = row.split(' ');
        return {
            city: district || city,
            iftarTime: times[4],
            sahurTime: times[0],
            times,
            today: new Intl.DateTimeFormat('tr-TR', {
                day: 'numeric', month: 'long', year: 'numeric', weekday: 'long', timeZone: 'Europe/Istanbul'
            }).format(new Date(`${today}T12:00:00+03:00`)),
        };
    }, [days, today, city, district]);

    // Ramazan günü Diyanet'in hicri tarihinden gelir; elle tarih tutulmaz
    const [hijriDay, hijriMonth] = (hijri[today] ?? '').split(' ');
    const ramadanDay = hijriMonth === 'Ramazan' ? Number(hijriDay) : null;

    // İftardan sonraki geri sayım yarının imsakına göre yapılır
    const tomorrowSahur = days[dayKeys[dayKeys.indexOf(today) + 1]]?.split(' ')[0];

    const { permission, requestPermission } = useNotifications(iftarData);
    const { isPlaying, stopAdhan } = useAdhan(iftarData);

    // Kalan saniye ve çubuğun doluluk oranı; tarayıcıda ilk hesaplanana kadar boş
    const [tick, setTick] = useState<{ left: number; progress: number } | null>(null);
    const [targetLabel, setTargetLabel] = useState<string>('İFTARA KALAN SÜRE');
    const [greeting, setGreeting] = useState<string>('');

    const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
    const [citySearchTerm, setCitySearchTerm] = useState('');
    const cityDropdownRef = React.useRef<HTMLDivElement>(null);
    const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);
    const [districtSearchTerm, setDistrictSearchTerm] = useState('');
    const districtDropdownRef = React.useRef<HTMLDivElement>(null);

    const filteredCities = React.useMemo(() => {
        return turkeyProvinces.filter(c =>
            c.toLocaleLowerCase('tr').includes(citySearchTerm.toLocaleLowerCase('tr'))
        );
    }, [citySearchTerm]);

    const availableDistricts = React.useMemo(() => {
        return turkeyLocations[city] || [];
    }, [city]);

    const filteredDistricts = React.useMemo(() => {
        return availableDistricts.filter(d =>
            d.toLocaleLowerCase('tr').includes(districtSearchTerm.toLocaleLowerCase('tr'))
        );
    }, [availableDistricts, districtSearchTerm]);

    // Seçimi hatırla (ana sayfa bir sonraki girişte buraya yönlendirir) ve o yerin sayfasına git
    const goTo = (newCity: string, newDistrict = '') => {
        localStorage.setItem('selectedCity', newCity);
        if (newDistrict) localStorage.setItem('selectedDistrict', newDistrict);
        else localStorage.removeItem('selectedDistrict');
        router.push(`/${getCitySlug(newCity)}${newDistrict ? `/${getDistrictSlug(newDistrict)}` : ''}`);
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (cityDropdownRef.current && !cityDropdownRef.current.contains(event.target as Node)) {
                setIsCityDropdownOpen(false);
            }
            if (districtDropdownRef.current && !districtDropdownRef.current.contains(event.target as Node)) {
                setIsDistrictDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const syncToday = () => setToday(turkeyToday());
        syncToday();
        const timer = setInterval(syncToday, 30000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        if (!isCityDropdownOpen) {
            setCitySearchTerm('');
        }
    }, [isCityDropdownOpen]);

    useEffect(() => {
        if (!isDistrictDropdownOpen) {
            setDistrictSearchTerm('');
        }
    }, [isDistrictDropdownOpen]);

    useEffect(() => {
        if (!iftarData?.iftarTime || !iftarData?.sahurTime) return;

        const updateCountdown = () => {
            const now = new Date();

            const parseTime = (timeStr: string) => {
                const [hours, minutes] = timeStr.split(/[- :]/).map(Number);
                const date = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hours, minutes, 0);
                return date;
            };

            const iftarDate = parseTime(iftarData.iftarTime);
            const sahurDate = parseTime(iftarData.sahurTime);

            let targetDate = iftarDate;
            // Çubuğun başladığı an: iftara sayarken imsak, sahura sayarken önceki iftar
            let startDate = sahurDate;
            let label = 'İFTARA KALAN SÜRE';
            let nextGreeting = '';

            const hour = now.getHours();

            if (now < sahurDate) {
                targetDate = sahurDate;
                // shortcut: dünün iftar saati sayfada yok; bugünkünden bir gün geri alınır (1-2 dakika fark, yalnızca çubuğu etkiler)
                startDate = new Date(iftarDate.getTime() - 86400000);
                label = 'SAHURA KALAN SÜRE';
                nextGreeting = 'Hayırlı Sahurlar, Bereketli Olsun';
            }
            else if (now >= sahurDate && now < iftarDate) {
                targetDate = iftarDate;
                label = 'İFTARA KALAN SÜRE';
                if (targetDate.getTime() - now.getTime() < 1000 * 60 * 60) {
                    nextGreeting = 'Sabrın sonu selamettir, az kaldı...';
                } else if (hour >= 11 && hour < 17) {
                    nextGreeting = 'Hayırlı Günler, Kolaylıklar Dilerim';
                } else {
                    nextGreeting = 'Hayırlı Sabahlar';
                }
            }
            else {
                const tomorrowSahurDate = parseTime(tomorrowSahur ?? iftarData.sahurTime);
                tomorrowSahurDate.setDate(tomorrowSahurDate.getDate() + 1);
                targetDate = tomorrowSahurDate;
                startDate = iftarDate;

                label = 'SAHURA KALAN SÜRE';
                nextGreeting = 'Allah Kabul Etsin, Hayırlı İftarlar';

                if (hour >= 22 || hour < 4) {
                    nextGreeting = 'Hayırlı Geceler, Allah Rahatlık Versin';
                }
            }

            setTargetLabel(label);
            setGreeting(nextGreeting);

            const difference = Math.max(0, targetDate.getTime() - now.getTime());
            const span = targetDate.getTime() - startDate.getTime();
            setTick({
                left: Math.ceil(difference / 1000),
                progress: Math.min(1, Math.max(0, (now.getTime() - startDate.getTime()) / span)),
            });
        };

        updateCountdown();
        const timer = setInterval(updateCountdown, 1000);
        return () => clearInterval(timer);
    }, [iftarData, tomorrowSahur]);

    const toIftar = targetLabel === 'İFTARA KALAN SÜRE';
    const pad = (n: number) => String(n).padStart(2, '0');
    const clock = tick ? `${pad(Math.floor(tick.left / 3600))}:${pad(Math.floor(tick.left / 60) % 60)}:${pad(tick.left % 60)}` : '--:--:--';
    // Kutu yalnızca iki renk: iftara sayarken yeşil, sahura sayarken lacivert
    const box = toIftar
        ? { bg: 'linear-gradient(160deg,#0B7A5B 0%,#065F46 55%,#04402F 100%)', shadow: '#04402F', title: '#BBF7D0', sub: '#E3F5EC', halo: 'rgba(167,243,208,.42)', dot: '#FCD34D', active: 'bg-[#065F46]' }
        : { bg: 'linear-gradient(160deg,#16265A 0%,#0E1A40 55%,#070D24 100%)', shadow: '#070D24', title: '#E0E7FF', sub: '#C9D1EE', halo: 'rgba(165,180,252,.38)', dot: '#EEF2FF', active: 'bg-night' };
    const percent = (tick?.progress ?? 0) * 100;
    const nextSahur = tick && new Date().getHours() < 12 ? iftarData?.sahurTime : tomorrowSahur ?? iftarData?.sahurTime;

    return (
        <div className="w-full mx-auto space-y-3 lg:space-y-6 animate-fade-in max-w-6xl">
            {iftarData ? (
                <>
                    <div>
                        <div className="flex flex-wrap items-center justify-center gap-2">
                            <div className="flex flex-wrap items-center justify-center gap-2">
                            <div className="relative" ref={cityDropdownRef}>
                                <button
                                    onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                                    className="flex items-center gap-2 text-ink bg-ivory hover:bg-[#EFE5D2] px-4 min-h-[46px] rounded-full transition-colors cursor-pointer border border-brass/50"
                                >
                                    <IconLocation className="w-4 h-4 text-primary-500" />
                                    <span className="text-lg font-semibold tracking-tight">{city || 'Seçiniz'}</span>
                                    <svg
                                        className={`h-3 w-3 opacity-50 transition-transform ${isCityDropdownOpen ? 'rotate-180' : ''}`}
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>

                                {isCityDropdownOpen && (
                                    <div className="absolute z-50 top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 max-h-[280px] overflow-hidden animate-fade-in text-left flex flex-col">
                                        <div className="p-2 border-b border-gray-100 bg-gray-50/50 sticky top-0 z-10">
                                            <input
                                                type="text"
                                                placeholder="Şehir Ara..."
                                                value={citySearchTerm}
                                                onChange={(e) => setCitySearchTerm(e.target.value)}
                                                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-200 bg-white"
                                                autoFocus
                                                onClick={(e) => e.stopPropagation()}
                                            />
                                        </div>
                                        <div className="overflow-y-auto overflow-x-hidden flex-1">
                                            {filteredCities.length > 0 ? (
                                                filteredCities.map((c) => (
                                                    <div
                                                        key={c}
                                                        onClick={() => {
                                                            goTo(c);
                                                            setIsCityDropdownOpen(false);
                                                        }}
                                                        className={`px-4 py-2.5 cursor-pointer transition-colors text-sm border-b border-gray-50 last:border-0
                                                            ${c === city ? 'bg-primary-50 text-primary-700 font-bold' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                                                        `}
                                                    >
                                                        {c}
                                                    </div>
                                                ))
                                            ) : (
                                                <div className="px-4 py-3 text-sm text-gray-400 text-center">Şehir bulunamadı</div>
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                            {availableDistricts.length > 0 && (
                                <div className="relative" ref={districtDropdownRef}>
                                    <button
                                        onClick={() => setIsDistrictDropdownOpen(!isDistrictDropdownOpen)}
                                        className="flex items-center gap-2 text-ink bg-ivory hover:bg-[#EFE5D2] px-4 min-h-[46px] rounded-full transition-colors cursor-pointer border border-brass/50"
                                    >
                                        <span className="text-lg font-semibold tracking-tight">{district || 'İlçe Seç'}</span>
                                        <svg
                                            className={`h-3 w-3 opacity-50 transition-transform ${isDistrictDropdownOpen ? 'rotate-180' : ''}`}
                                            xmlns="http://www.w3.org/2000/svg"
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </button>

                                    {isDistrictDropdownOpen && (
                                        <div className="absolute z-50 top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 max-h-[280px] overflow-hidden animate-fade-in text-left flex flex-col">
                                            <div className="p-2 border-b border-gray-100 bg-gray-50/50 sticky top-0 z-10">
                                                <input
                                                    type="text"
                                                    placeholder="İlçe Ara..."
                                                    value={districtSearchTerm}
                                                    onChange={(e) => setDistrictSearchTerm(e.target.value)}
                                                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-200 bg-white"
                                                    autoFocus
                                                    onClick={(e) => e.stopPropagation()}
                                                />
                                            </div>
                                            <div className="overflow-y-auto overflow-x-hidden flex-1">
                                                {filteredDistricts.length > 0 ? (
                                                    filteredDistricts.map((d) => (
                                                        <div
                                                            key={d}
                                                            onClick={() => {
                                                                goTo(city, d);
                                                                setIsDistrictDropdownOpen(false);
                                                            }}
                                                            className={`px-4 py-2.5 cursor-pointer transition-colors text-sm border-b border-gray-50 last:border-0
                                                                ${d === district ? 'bg-primary-50 text-primary-700 font-bold' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
                                                            `}
                                                        >
                                                            {d}
                                                        </div>
                                                    ))
                                                ) : (
                                                    <div className="px-4 py-3 text-sm text-gray-400 text-center">İlçe bulunamadı</div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                            </div>
                        </div>
                        <p className="mt-2 px-1 text-center text-sm lg:text-[15px] text-muted">
                            {iftarData.today} · {ramadanDay ? `Ramazan'ın ${ramadanDay}. günü` : hijri[today] || 'Ramazan bekleniyor'}
                            {greeting && <span className="hidden sm:inline"> · {greeting}</span>}
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-12 gap-3 lg:gap-6">
                        <section
                            className="relative overflow-hidden lg:col-span-8 rounded-[30px] lg:rounded-[40px] px-[18px] py-5 lg:px-12 lg:py-9 text-center text-white"
                            style={{ background: box.bg, boxShadow: `0 18px 40px -18px ${box.shadow}` }}
                        >
                            <div aria-hidden="true" className="girih absolute inset-0" />
                            <div aria-hidden="true" className="absolute inset-[7px] lg:inset-[10px] rounded-[23px] lg:rounded-[30px] border border-[#E6CF98]/40" />
                            <div aria-hidden="true" className="absolute -top-[30%] -right-[18%] w-2/3 aspect-square rounded-full blur-xl"
                                style={{ background: `radial-gradient(circle, ${box.halo} 0%, transparent 65%)` }} />
                            {!toIftar && (
                                <div aria-hidden="true">
                                    {[[8, 14], [17, 62], [26, 30], [34, 84], [12, 46], [58, 8], [70, 22], [44, 92], [80, 12], [88, 40], [22, 6], [64, 94]].map(([top, left], i) => (
                                        <span key={i} className="absolute rounded-full bg-white" style={{ top: `${top}%`, left: `${left}%`, width: 1 + (i % 2), height: 1 + (i % 2), opacity: 0.3 + (i % 4) * 0.2 }} />
                                    ))}
                                </div>
                            )}
                            <div className="relative">
                                <PrayerIcon index={toIftar ? 4 : 0} className="mx-auto w-10 h-10 lg:w-[60px] lg:h-[60px]" />
                                <p className="mt-1 text-[34px] lg:text-[64px] font-extrabold tracking-[0.06em] leading-none" style={{ color: box.title }}>
                                    {toIftar ? 'İFTARA' : 'SAHURA'}
                                </p>
                                <p className="mt-1 text-base lg:text-xl font-medium" style={{ color: box.sub }}>kalan süre</p>
                                <p role="timer" aria-label={targetLabel} className="mt-1 text-[clamp(48px,17vw,66px)] lg:text-[140px] font-semibold tabular-nums tracking-[-0.035em] leading-none">
                                    {clock}
                                </p>
                                <div aria-hidden="true" className="relative mt-4 lg:mt-6 h-3 rounded-full bg-white/20">
                                    <div className="h-full rounded-full bg-white transition-[width] duration-1000 ease-linear motion-reduce:transition-none" style={{ width: `${percent}%` }} />
                                    <span className="absolute top-1/2 w-6 h-6 -mt-3 -ml-3 rounded-full transition-[left] duration-1000 ease-linear motion-reduce:transition-none"
                                        style={{ left: `clamp(12px, ${percent}%, calc(100% - 12px))`, background: box.dot, boxShadow: `0 0 0 6px ${box.halo}` }} />
                                </div>
                                <div className="mt-3 flex justify-between text-[15px] lg:text-[17px] font-semibold" style={{ color: box.sub }}>
                                    <span>{toIftar ? `İmsak ${iftarData.sahurTime}` : `İftar ${iftarData.iftarTime}`}</span>
                                    <span className="text-white">{toIftar ? `İftar ${iftarData.iftarTime}` : `İmsak ${nextSahur}`}</span>
                                </div>
                            </div>
                        </section>

                        {/* Telefonda basılı imsakiye satırı gibi tek sıra, masaüstünde noktalı çizgili liste */}
                        <ul className="card-minimal lg:col-span-4 px-2 py-3 lg:p-3 grid grid-cols-6 lg:grid-cols-1 lg:content-between">
                            {iftarData.times.map((time: string, index: number) => {
                                const labels = ["İmsak", "Güneş", "Öğle", "İkindi", "İftar", "Yatsı"];
                                const isActive = toIftar ? index === 4 : index === 0;
                                return (
                                    <li key={index}
                                        className={`flex flex-col lg:flex-row items-center lg:justify-between gap-0.5 lg:gap-3 py-1.5 lg:px-4 lg:min-h-[46px]
                                        ${isActive
                                            ? `${box.active} text-[#F6EEDC] rounded-t-full rounded-b-xl lg:rounded-xl pt-3 lg:pt-1.5 shadow-[inset_0_0_0_1px_rgba(230,207,152,.45)]`
                                            : `text-ink ${index ? 'border-l lg:border-l-0 lg:border-t lg:border-dotted border-brass/30' : ''}`}`}>
                                        <span className={`flex items-center gap-3 text-[11px] lg:text-[19px] font-semibold lg:font-normal uppercase lg:normal-case tracking-[0.08em] lg:tracking-normal lg:font-serif ${isActive ? 'text-[#E6CF98]' : 'text-muted lg:text-ink'}`}>
                                            <PrayerIcon index={index} className="hidden lg:block w-5 h-5 text-brass" />
                                            {labels[index]}
                                        </span>
                                        <span className={`font-serif tabular-nums lining-nums ${isActive ? 'text-[19px] lg:text-2xl font-bold' : 'text-lg lg:text-[22px] font-semibold'}`}>{time}</span>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                                {isPlaying && (
                                    <button
                                        onClick={stopAdhan}
                                        className="flex items-center gap-2 bg-green-600 animate-pulse hover:bg-green-700 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-full shadow-lg transition-all text-sm font-medium focus:outline-none"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                                            <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06ZM18.584 5.106a.75.75 0 0 1 1.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 0 1-1.06-1.06 8.25 8.25 0 0 0 0-11.668.75.75 0 0 1 0-1.06Z" />
                                            <path d="M15.932 7.757a.75.75 0 0 1 1.061 0 6 6 0 0 1 0 8.486.75.75 0 0 1-1.06-1.061 4.5 4.5 0 0 0 0-6.364.75.75 0 0 1 0-1.06Z" />
                                        </svg>
                                        <span className="hidden sm:inline">Ezan Okunuyor...</span>
                                    </button>
                                )}

                                {targetLabel === 'SAHURA KALAN SÜRE' && (
                                    <SahurAlarmButton sahurTime={iftarData.sahurTime} />
                                )}

                                <NotificationButton permission={permission} onRequestPermission={requestPermission} />
                                <PwaInstallButton />
                    </div>
                    <p className="px-1 text-center text-xs text-muted">Vakitler Diyanet İşleri Başkanlığı&apos;nın yayımladığı vakitlerdir.</p>
                </>
            ) : (
                <SimpleCard className="flex items-center justify-center min-h-[300px]">
                    <span className="text-primary-600 font-medium">Bugünün vakitleri bulunamadı, lütfen sayfayı yenileyin.</span>
                </SimpleCard>
            )}

            <VerseCard />

            <SimpleCard>
                <MonthlyPrayerTimes
                    monthlyTimes={dayKeys.map(key => days[key].split(' '))}
                    dates={dayKeys.map(key => key.split('-').reverse().join('/'))}
                />
            </SimpleCard>
        </div>
    );
};

export default CurrentTimeAndIftarCountdown;
