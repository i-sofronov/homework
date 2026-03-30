import { useParams } from 'react-router-dom';
import { useGetAlbumsByUserIdQuery } from '../../../entities/albums/api/albumsApi';
import { UserTabs } from '../../../widgets/UserTabs/ui/UserTabs';
import { UserAlbum } from '../../../entities/albums/ui/UserAlbum';
import { LoadingSpinner } from '../../../shared/ui/LoadingSpinner/LoadingSpinner';
import styles from './UserAlbumPage.module.css';
import {EmptyListSign} from "../../../shared/ui/EmptyListSign/EmptyListSign.tsx";
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import {useEffect, useRef} from "react";

export const UserAlbumPage = () => {
    const { userId } = useParams<{ userId: string }>();
    const { data: albums, isLoading, error } = useGetAlbumsByUserIdQuery(Number(userId));
    const { showNotification } = useNotification();
    const errorShown = useRef(false);

    useEffect(() => {
        if (error && !errorShown.current) {
            errorShown.current = true;
            showNotification('error', 'Не удалось загрузить список постов', 'Ошибка', 5000);
        }
    }, [error, showNotification]);

    if (isLoading) return <LoadingSpinner />;
    if (error) return <EmptyListSign sign="Не удалось получить данные" />;

    return (
        <div className={styles.albums}>
            <UserTabs userId={Number(userId)} />
            <div className={styles.albums__list}>
                {albums?.map((album) => (
                    <UserAlbum key={album.id} {...album} />
                ))}
            </div>
        </div>
    );
};