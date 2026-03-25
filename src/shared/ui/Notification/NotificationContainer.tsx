import { useNotification } from '../../lib/notification/useNotification';
import styles from './Notification.module.css';

export const NotificationContainer = () => {
    const { notifications, removeNotification } = useNotification();

    if (!notifications.length) return null;

    return (
        <div className={styles.notifications}>
            {notifications.map(notif => (
                <div
                    key={notif.id}
                    className={`${styles.notification} ${styles[notif.type]}`}
                    onClick={() => removeNotification(notif.id)}
                >
                    {notif.title && <div className={styles.notification__title}>{notif.title}</div>}
                    <div className={styles.notification__message}>{notif.message}</div>

                    <div className={styles.notification__overlay}></div>
                </div>
            ))}
        </div>
    );
};