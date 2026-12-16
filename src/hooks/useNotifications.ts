import { useEffect, useState } from 'react';
import { IftarData } from '@/types';

export const useNotifications = (iftarData: IftarData | null) => {
    const [permission, setPermission] = useState<NotificationPermission>('default');

    useEffect(() => {
        if (typeof window !== 'undefined' && 'Notification' in window) {
            setPermission(Notification.permission);
        }
    }, []);

    const requestPermission = async () => {
        if (!('Notification' in window)) return;

        try {
            const result = await Notification.requestPermission();
            setPermission(result);
        } catch (error) {
            console.error('Notification permission error:', error);
        }
    };

    // Bildirimler tam dakikasında zamanlanır; eski dakikalık yoklama "vakit girdi" bildirimini bir dakikaya kadar erken gönderiyordu.
    // shortcut: cihaz saatinin Türkiye saati olduğu varsayılır ve yalnızca sekme açıkken çalışır; kapalıyken bildirim için push sunucusu gerekir.
    useEffect(() => {
        if (!iftarData || permission !== 'granted') return;

        const [hour, minute] = iftarData.iftarTime.split(':').map(Number);
        const iftar = new Date();
        iftar.setHours(hour, minute, 0, 0);

        const schedule = (at: number, title: string, body: string) => {
            const delay = at - Date.now();
            return delay > 0 ? setTimeout(() => new Notification(title, { body, icon: '/icon.png' }), delay) : undefined;
        };
        const timers = [
            schedule(iftar.getTime() - 15 * 60000, 'İftar Vaktine 15 Dakika Kaldı!', `${iftarData.city} için iftar vakti yaklaşıyor.`),
            schedule(iftar.getTime(), 'Hayırlı İftarlar!', `${iftarData.city} için iftar vakti girdi.`),
        ];
        return () => timers.forEach(timer => timer && clearTimeout(timer));
    }, [iftarData, permission]);

    return { permission, requestPermission };
};
