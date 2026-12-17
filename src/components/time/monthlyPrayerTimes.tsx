import React, { useMemo } from 'react';

interface Props {
    monthlyTimes: string[][];
    dates: string[];
}

const MonthlyPrayerTimes = ({ monthlyTimes, dates }: Props) => {
    const headers = ["Tarih", "İmsak", "Güneş", "Öğle", "İkindi", "İftar", "Yatsı"];

    // Bugünün tarihini DD/MM/YYYY formatında al
    const todayStr = useMemo(() => {
        const today = new Date();
        return `${String(today.getDate()).padStart(2, '0')}/${String(today.getMonth() + 1).padStart(2, '0')}/${today.getFullYear()}`;
    }, []);

    // Bugünün index'ini bul
    const todayIndex = useMemo(() => {
        return dates.findIndex(date => date === todayStr);
    }, [dates, todayStr]);

    // Verileri bugünden başlayacak şekilde sırala
    const sortedData = useMemo(() => {
        if (todayIndex === -1) return { times: monthlyTimes, dates: dates };

        const reorderedTimes = [
            ...monthlyTimes.slice(todayIndex),
            ...monthlyTimes.slice(0, todayIndex)
        ];
        const reorderedDates = [
            ...dates.slice(todayIndex),
            ...dates.slice(0, todayIndex)
        ];

        return { times: reorderedTimes, dates: reorderedDates };
    }, [monthlyTimes, dates, todayIndex]);

    // Gün isimlerini al
    const getDayName = (dateStr: string) => {
        const [day, month, year] = dateStr.split('/').map(Number);
        const date = new Date(year, month - 1, day);
        return date.toLocaleDateString('tr-TR', { weekday: 'short' });
    };

    return (
        <div id="aylik" className="w-full scroll-mt-4">
            <div className="mb-5 text-center">
                <h2 className="font-serif text-[25px] lg:text-3xl font-semibold text-ink">Aylık İmsakiye</h2>
                <p className="mt-1 text-sm text-muted">{monthlyTimes.length} günlük namaz vakitleri</p>
                {/* Tarayıcının yazdırma penceresi "PDF olarak kaydet" seçeneğini sunar; yazdırırken yalnızca bu tablo görünür (globals.css) */}
                <button type="button" onClick={() => window.print()}
                    className="print:hidden mt-3 inline-flex items-center gap-2 bg-ivory hover:bg-[#EFE5D2] text-ink px-4 min-h-[44px] rounded-full border border-brass/50 transition-colors text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brass">
                    <span aria-hidden="true" className="text-brass">↓</span> İmsakiyeyi indir (PDF) ya da yazdır
                </button>
            </div>

            {/* Table Container */}
            <div className="overflow-hidden rounded-[10px] border border-brass/40 bg-ivory">
                <div
                    className="overflow-x-auto max-h-[550px] overflow-y-auto"
                    style={{
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                    }}
                >
                    <style jsx>{`
                        div::-webkit-scrollbar {
                            display: none;
                        }
                    `}</style>
                    <table className="min-w-full">
                        {/* Table Header */}
                        <thead className="sticky top-0 z-20">
                            <tr className="bg-primary-600">
                                {headers.map((header, idx) => (
                                    <th
                                        key={header}
                                        className={`px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-left text-[#F6EEDC]
                                            ${idx === 0 ? 'sticky left-0 bg-primary-600 z-30' : ''}
                                        `}
                                    >
                                        {header}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {sortedData.times.length > 0 ? (
                                sortedData.times.map((day, index) => {
                                    const isToday = sortedData.dates[index] === todayStr;
                                    const dayName = getDayName(sortedData.dates[index]);

                                    return (
                                        <tr
                                            key={index}
                                            className={isToday ? 'bg-[#E3ECE0]' : index % 2 ? 'bg-[#EFE5D2]' : 'bg-ivory'}
                                        >
                                            {/* Tarih Kolonu */}
                                            <td className={`px-4 py-3 text-sm whitespace-nowrap sticky left-0 z-10 ${isToday ? 'bg-[#E3ECE0] border-l-[3px] border-primary-600' : index % 2 ? 'bg-[#EFE5D2]' : 'bg-ivory'}`}>
                                                <div>
                                                    <span className={`font-serif font-semibold ${isToday ? 'text-primary-600' : 'text-ink'}`}>
                                                        {sortedData.dates[index]}
                                                    </span>
                                                    <span className={`ml-2 text-xs ${isToday ? 'text-primary-600' : 'text-muted'}`}>
                                                        {dayName}
                                                    </span>
                                                </div>
                                            </td>

                                            {/* Vakit Kolonları */}
                                            {day.map((time, idx) => {
                                                const isIftar = idx === 4;
                                                const isSahur = idx === 0;

                                                return (
                                                    <td
                                                        key={idx}
                                                        className="px-4 py-3 font-serif text-[17px] whitespace-nowrap tabular-nums lining-nums"
                                                    >
                                                        <span className={`
                                                            ${isToday ? 'text-primary-600' : 'text-ink'}
                                                            ${(isIftar || isSahur) ? 'font-semibold' : ''}
                                                        `}>
                                                            {time}
                                                        </span>
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan={7} className="text-center py-12">
                                        <div className="flex flex-col items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400 animate-spin">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                                                </svg>
                                            </div>
                                            <span className="text-gray-400">Veriler yükleniyor...</span>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MonthlyPrayerTimes;
