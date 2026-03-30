import { useContext } from 'react';
import { NotificationContext } from './NotificationContext';
import { type NotificationType } from './types';

export const useNotification = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotification must be used within NotificationProvider');
    }

    const showNotification = (
        type: NotificationType,
        message: string,
        title?: string,
        duration?: number
    ) => {
        context.addNotification({ type, message, title, duration });
    };

    const notifications = context.notifications;

    const removeNotification = (
        id: string,
    ) => {
        context.removeNotification(id);
    };

    return { notifications, removeNotification, showNotification };
};