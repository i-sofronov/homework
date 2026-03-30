import { useParams } from 'react-router-dom';
import { useGetPhotosByAlbumIdQuery } from '../../../entities/photos/api/photosApi';
import { AlbumPhoto } from '../../../entities/photos/ui/AlbumPhoto';
import { LoadingSpinner } from '../../../shared/ui/LoadingSpinner/LoadingSpinner';
import { EmptyListSign } from '../../../shared/ui/EmptyListSign/EmptyListSign';
import styles from './AlbumPhotosPage.module.css';
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import {useEffect, useRef} from "react";

export const AlbumPhotosPage = () => {
    const { albumId } = useParams<{ albumId: string }>();
    const { data: photos, isLoading, error } = useGetPhotosByAlbumIdQuery(Number(albumId));
    const { showNotification } = useNotification();
    const errorShown = useRef(false);

    useEffect(() => {
        if (error && !errorShown.current) {
            errorShown.current = true;
            showNotification('error', 'Не удалось загрузить данные', 'Ошибка', 5000);
        }
    }, [error, showNotification]);

    if (isLoading) return <LoadingSpinner />;
    if (error) return <EmptyListSign sign="Не удалось получить данные" />;

    return (
        <div className={styles.photos}>
            <div className={styles.photos__list}>
                {photos && photos.length > 0 ? (
                    photos.map((photo) => <AlbumPhoto key={photo.id} {...photo} />)
                ) : (
                    <EmptyListSign sign="Список пуст" />
                )}
            </div>
        </div>
    );
};