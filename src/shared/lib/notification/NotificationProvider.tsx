import { type ReactNode, useCallback, useState } from 'react';
import { NotificationContext } from './NotificationContext';
import type { Notification } from './types';

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const addNotification = useCallback((notification: Omit<Notification, 'id'>) => {
        const id = Date.now().toString() + Math.random();
        const newNotification = { ...notification, id };
        setNotifications(prev => [...prev, newNotification]);

        if (notification.duration && notification.duration > 0) {
            setTimeout(() => {
                removeNotification(id);
            }, notification.duration);
        }
    }, []);

    const removeNotification = useCallback((id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    return (
        <NotificationContext.Provider value={{ notifications, addNotification, removeNotification }}>
            {children}
        </NotificationContext.Provider>
    );
};