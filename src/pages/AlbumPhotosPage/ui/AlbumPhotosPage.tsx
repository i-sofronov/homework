import {useParams} from "react-router-dom";
import {useCallback, useEffect, useRef, useState} from "react";
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import {fetchAlbums} from "../../../entities/albums/api/fetchAlbums.ts";
import {LoadingSpinner} from "../../../shared/ui/LoadingSpinner/LoadingSpinner.tsx";
import styles from "./AlbumPhotosPage.module.css";
import type {Photo} from "../../../entities/photos/model/types.ts";
import {fetchPhotos} from "../../../entities/photos/api/fetchPhotos.ts";
import {AlbumPhoto} from "../../../entities/photos/ui/AlbumPhoto.tsx";
import {EmptyListSign} from "../../../shared/ui/EmptyListSign/EmptyListSign.tsx";

export const AlbumPhotosPage = ()=> {
    const params = useParams<{ albumId: string }>();
    const albumId = Number(params.albumId)

    const [isLoading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [data, setData] = useState<Photo[]>([]);

    const notificationShown = useRef(false);
    const { showNotification } = useNotification();

    const fetchDataCallback = useCallback(() => {
        setLoading(true)

        fetchPhotos(albumId)
            .then((result) => {
                setData(result);
                setLoading(false);
            })
            .catch(() => {
                setError('Ошибка! Невозможно загрузить данные');
                setLoading(false);
            })
            .finally(() => setLoading(false));
    }, [fetchAlbums, albumId]);

    useEffect(() => {
        fetchDataCallback();
    }, [fetchDataCallback]);

    useEffect(() => {
        if (error && !notificationShown.current) {
            notificationShown.current = true;
            showNotification('error', 'Не удалось загрузить данные', 'Беда!', 5000);
        }
    }, [error, showNotification]);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className={styles.photos}>
            <div className={styles.photos__list}>
                {data.length > 0 ? data.map(photo => (
                    <AlbumPhoto {...photo}></AlbumPhoto>
                )) : <EmptyListSign sign={'Список пусть'}></EmptyListSign>}
            </div>
        </div>
    );
}