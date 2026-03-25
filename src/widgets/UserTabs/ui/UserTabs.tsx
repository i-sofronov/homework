import { NavLink } from 'react-router-dom';
import styles from './UserTabs.module.css';

export const UserTabs = ({userId}: {userId: number}) => {

    return (
        <div className={styles.tabs}>
            <NavLink
                to={`/users/${userId}/posts`}
                className={({ isActive }) => (isActive ? styles.active : '')}
                end={true}
            >
                Посты
            </NavLink>
            <NavLink
                to={`/users/${userId}/albums`}
                className={({ isActive }) => (isActive ? styles.active : '')}
            >
                Альбомы
            </NavLink>
            <NavLink
                to={`/users/${userId}/todos`}
                className={({ isActive }) => (isActive ? styles.active : '')}
            >
                Задачи
            </NavLink>
        </div>
    );
};