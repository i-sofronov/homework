export type NotificationType = 'info' | 'success' | 'error' | 'warning';

export interface Notification {
    id: string;
    type: NotificationType;
    title?: string;
    message: string;
    duration?: number;
}