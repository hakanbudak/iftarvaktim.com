import React from 'react';
import { useVerse } from '@/hooks/useVerse';

const time = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

// Sayfanın en dingin yeri: üst kenarı mihrap kemeri gibi açılan kart
const VerseCard = () => {
    const { verse, loading, isPlaying, togglePlay, position } = useVerse();

    if (loading) {
        return <div className="card-minimal min-h-[160px] animate-pulse" />;
    }

    if (!verse) return null;

    return (
        <section className="relative max-w-[840px] mx-auto pt-4 animate-fade-in">
            <svg viewBox="0 0 24 24" className="absolute left-1/2 top-0 -ml-[7px] w-3.5 h-3.5 fill-brass" aria-hidden="true">
                <polygon points="12,1 15.22,4.22 19.78,4.22 19.78,8.78 23,12 19.78,15.22 19.78,19.78 15.22,19.78 12,23 8.78,19.78 4.22,19.78 4.22,15.22 1,12 4.22,8.78 4.22,4.22 8.78,4.22" />
            </svg>
            <svg viewBox="0 0 400 60" preserveAspectRatio="none" className="block w-full h-[54px] lg:h-[78px]" aria-hidden="true">
                <path d="M0 60V40C0 22 138 18 200 1C262 18 400 22 400 40V60Z" fill="#FBF7EE" />
                <path d="M0.5 60V40C0.5 22 138 18 200 1C262 18 399.5 22 399.5 40V60" fill="none" stroke="#B8924A" strokeOpacity=".75" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="-mt-px bg-ivory border border-t-0 border-brass/55 rounded-b-[22px] px-5 pb-6 lg:px-12 lg:pb-9 text-center">
                <h2 className="-mt-3 lg:-mt-6 text-xs font-bold tracking-[0.16em] uppercase text-gold">Günün Ayeti</h2>
                <p className="mt-1 font-serif text-sm text-muted">{verse.surahName}, {verse.ayahNumber}. ayet</p>
                <p className="mt-4 font-serif italic text-[19px] lg:text-[25px] leading-[1.6] text-ink">{verse.translation}</p>
                <div className="mt-5 mx-auto max-w-sm flex items-center gap-4 text-left">
                    <button onClick={togglePlay} aria-label={isPlaying ? 'Duraklat' : 'Arapça okunuşu dinle'}
                        className="flex-shrink-0 w-[54px] h-[54px] rounded-full bg-primary-600 text-ivory flex items-center justify-center hover:bg-primary-700 transition-colors shadow-[0_0_0_3px_#FBF7EE,0_0_0_4px_#B8924A]">
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                            {isPlaying ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M8 5v14l11-7z" />}
                        </svg>
                    </button>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink">Dinle · Arapça okunuşu</p>
                        <div className="mt-2 h-[3px] rounded-full bg-brass/25" aria-hidden="true">
                            <div className="h-full rounded-full bg-brass transition-[width] duration-200 ease-linear"
                                style={{ width: `${position.duration ? (position.current / position.duration) * 100 : 0}%` }} />
                        </div>
                        <div className="mt-1 flex justify-between text-xs font-medium text-muted tabular-nums">
                            <span>{time(position.current)}</span>
                            <span>{position.duration ? time(position.duration) : ''}</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VerseCard;
