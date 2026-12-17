import { useEffect, useRef, useState } from 'react';

const clock = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '–:––');

// Sayfanın altında duran oynatıcı: büyük oynat/durdur düğmesi, başlık, ilerleme çubuğu. src değişince kendiliğinden çalmaya başlar.
const Player = ({ title, src, onEnded, onClose }: { title: string; src: string; onEnded?: () => void; onClose: () => void }) => {
    const audio = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);
    const [time, setTime] = useState({ current: 0, duration: NaN });

    useEffect(() => {
        audio.current?.play().catch(() => { /* tarayıcı izin vermezse kullanıcı oynat düğmesine basar */ });
    }, [src]);

    return (
        <div className="sticky bottom-0 z-10 bg-night text-[#F6EEDC] px-4 py-3 border-t border-brass/60">
            <audio ref={audio} src={src} onEnded={onEnded}
                onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
                onLoadStart={() => setTime({ current: 0, duration: NaN })}
                onTimeUpdate={e => setTime({ current: e.currentTarget.currentTime, duration: e.currentTarget.duration })} />
            <div className="max-w-3xl mx-auto flex items-center gap-4">
                <button type="button" aria-label={playing ? 'Durdur' : 'Oynat'}
                    onClick={() => (playing ? audio.current?.pause() : audio.current?.play())}
                    className="shrink-0 w-14 h-14 rounded-full bg-[#E6CF98] text-night flex items-center justify-center hover:bg-[#F1DFB0]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M7 4l13 8-13 8z" />}
                    </svg>
                </button>
                <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-3">
                        <p className="font-serif text-lg truncate">{title}</p>
                        <p className="shrink-0 text-sm text-[#C9D1EE] tabular-nums">{clock(time.current)} / {clock(time.duration)}</p>
                    </div>
                    <input type="range" aria-label="İlerleme" min={0} max={Number.isFinite(time.duration) ? time.duration : 0} step={1} value={time.current}
                        onChange={e => { if (audio.current) audio.current.currentTime = Number(e.target.value); }}
                        className="mt-1 w-full h-6 accent-[#E6CF98] cursor-pointer" />
                </div>
                <button type="button" aria-label="Kapat" onClick={onClose} className="shrink-0 w-11 h-11 text-2xl text-[#C9D1EE] hover:text-white">×</button>
            </div>
        </div>
    );
};

export default Player;
