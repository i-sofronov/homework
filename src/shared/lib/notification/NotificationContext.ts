import { createContext } from 'react';
import type { Notification } from './types';

export interface NotificationContextValue {
    notifications: Notification[];
    addNotification: (notification: Omit<Notification, 'id'>) => void;
    removeNotification: (id: string) => void;
}

export const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);