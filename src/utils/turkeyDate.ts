// Türkiye saatine göre bugünün tarihi: 'YYYY-AA-GG' (sunucu UTC'de çalışsa da doğru günü verir)
export const turkeyToday = (): string =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
