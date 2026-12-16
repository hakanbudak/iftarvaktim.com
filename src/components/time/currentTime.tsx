import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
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

    const [countdown, setCountdown] = useState<string>('');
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
            let label = 'İFTARA KALAN SÜRE';
            let nextGreeting = '';

            const hour = now.getHours();

            if (now < sahurDate) {
                targetDate = sahurDate;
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

                label = 'SAHURA KALAN SÜRE';
                nextGreeting = 'Allah Kabul Etsin, Hayırlı İftarlar';

                if (hour >= 22 || hour < 4) {
                    nextGreeting = 'Hayırlı Geceler, Allah Rahatlık Versin';
                }
            }

            setTargetLabel(label);
            setGreeting(nextGreeting);

            const difference = targetDate.getTime() - now.getTime();

            if (difference > 0) {
                const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((difference / 1000 / 60) % 60);
                const seconds = Math.floor((difference / 1000) % 60);
                setCountdown(`${hours} saat ${minutes} dakika ${seconds} saniye`);
            } else {
                setCountdown('Vakit Geldi...');
            }
        };

        updateCountdown();
        const timer = setInterval(updateCountdown, 1000);
        return () => clearInterval(timer);
    }, [iftarData, tomorrowSahur]);

    return (
        <div className="w-full mx-auto space-y-8 animate-fade-in max-w-4xl">
            {iftarData ? (
                <SimpleCard className="relative overflow-visible text-center !p-10 border-t-8 border-primary-500">
                    <div className="flex flex-col items-center z-10 relative">
                        {/* Greeting & Ramadan Progress */}
                        <div className="w-full flex justify-between items-center mb-6 px-2 text-sm text-primary-600 font-medium flex-nowrap gap-2">
                            <div className="flex items-center gap-1 min-w-0">
                                <span className="flex-shrink-0">🌙</span>
                                <span className="truncate">{ramadanDay ? `Ramazan'ın ${ramadanDay}. Günü` : hijri[today] || 'Ramazan Bekleniyor'}</span>
                            </div>
                            <div className="flex items-center gap-2 flex-shrink-0">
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
                        </div>

                        <div className="italic opacity-80 mb-4">{greeting}</div>

                        <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                            <div className="relative" ref={cityDropdownRef}>
                                <button
                                    onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                                    className="flex items-center gap-2 text-gray-600 bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-full transition-all cursor-pointer border border-transparent hover:border-gray-200"
                                >
                                    <IconLocation className="w-4 h-4 text-primary-500" />
                                    <span className="text-lg font-bold tracking-tight">{city || 'Seçiniz'}</span>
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
                                        className="flex items-center gap-2 text-gray-600 bg-gray-50 hover:bg-gray-100 px-3 py-2 rounded-full transition-all cursor-pointer border border-transparent hover:border-gray-200"
                                    >
                                        <span className="text-lg font-bold tracking-tight">{district || 'İlçe Seç'}</span>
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

                        <div className="text-gray-500 text-lg mb-10 font-medium">{iftarData.today}</div>

                        <div className="mb-12 w-full px-2">
                            <div className="text-3xl sm:text-6xl font-bold text-gray-800 mb-2 tabular-nums tracking-tight leading-tight">
                                {countdown}
                            </div>
                            <p className="text-center text-primary-600 font-semibold uppercase tracking-widest text-sm sm:text-lg">{targetLabel}</p>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4 w-full">
                            {iftarData.times.map((time: string, index: number) => {
                                const labels = ["İmsak", "Güneş", "Öğle", "İkindi", "İftar", "Yatsı"];
                                const isSahur = index === 0;
                                const isIftar = index === 4;
                                const isSahurActive = targetLabel === 'SAHURA KALAN SÜRE' && isSahur;
                                const isIftarActive = targetLabel === 'İFTARA KALAN SÜRE' && isIftar;
                                const isActive = isSahurActive || isIftarActive;

                                return (
                                    <div key={index}
                                        className={`p-3 sm:p-4 rounded-lg flex flex-col items-center justify-center transition-all
                                        ${isActive ? 'bg-primary-500 text-white shadow-md transform scale-105' : 'bg-gray-50 text-gray-700 hover:bg-gray-100'}`}>
                                        <div className={`text-lg font-bold mb-1 ${isActive ? 'text-white' : 'text-gray-900'}`}>
                                            {time}
                                        </div>
                                        <div className={`text-[10px] sm:text-xs uppercase tracking-wider font-medium ${isActive ? 'text-white/90' : 'text-gray-500'}`}>
                                            {labels[index]}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <div className="mt-4 sm:mt-6 px-2">
                            <p className="text-[10px] sm:text-xs text-gray-400 text-center leading-relaxed flex items-center justify-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="hidden sm:block w-4 h-4 text-primary-400">
                                    <path fillRule="evenodd" d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
                                </svg>
                                <span>Vakitler Diyanet İşleri Başkanlığı&apos;nın yayımladığı vakitlerdir</span>
                            </p>
                        </div>
                    </div>
                </SimpleCard>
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
