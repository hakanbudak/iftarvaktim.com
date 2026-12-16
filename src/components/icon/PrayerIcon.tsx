import React from 'react';

// Sırayla: imsak, güneş, öğle, ikindi, iftar (akşam), yatsı. Çizgi simgeler, 24x24.
const PATHS = [
    'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9M20 3v4M22 5h-4',
    'M12 2v8M4.93 10.93l1.41 1.41M2 18h2M20 18h2M19.07 10.93l-1.41 1.41M22 22H2M8 6l4-4 4 4M16 18a4 4 0 0 0-8 0',
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41',
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 4h.01M20 12h.01M12 20h.01M4 12h.01M17.657 6.343h.01M17.657 17.657h.01M6.343 17.657h.01M6.343 6.343h.01',
    'M12 10V2M4.93 10.93l1.41 1.41M2 18h2M20 18h2M19.07 10.93l-1.41 1.41M22 22H2M16 6l-4 4-4-4M16 18a4 4 0 0 0-8 0',
    'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9',
];

const PrayerIcon = ({ index, className = '' }: { index: number; className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round"
        className={className} aria-hidden="true">
        <path d={PATHS[index]} />
    </svg>
);

export default PrayerIcon;
