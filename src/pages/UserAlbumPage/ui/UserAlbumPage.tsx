import {useParams} from "react-router-dom";
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import {useCallback, useEffect, useRef, useState} from "react";
import {LoadingSpinner} from "../../../shared/ui/LoadingSpinner/LoadingSpinner.tsx";
import styles from "./UserAlbumPage.module.css";
import {UserTabs} from "../../../widgets/UserTabs/ui/UserTabs.tsx";
import {fetchAlbums} from "../../../entities/albums/api/fetchAlbums.ts";
import type {Album} from "../../../entities/albums/model/types.ts";
import {UserAlbum} from "../../../entities/albums/ui/UserAlbum.tsx";

export const UserAlbumPage = ()=> {
    const params = useParams<{ userId: string }>();
    const userId = Number(params.userId)

    const [isLoading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [data, setData] = useState<Album[]>([]);

    const notificationShown = useRef(false);
    const { showNotification } = useNotification();

    const fetchDataCallback = useCallback(() => {
        setLoading(true)

        fetchAlbums(userId)
            .then((result) => {
                setData(result);
                setLoading(false);
            })
            .catch(() => {
                setError('Ошибка! Невозможно загрузить данные');
                setLoading(false);
            })
            .finally(() => setLoading(false));
    }, [fetchAlbums, userId]);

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
        <div className={styles.albums}>
            <UserTabs userId={userId} />
            <div className={styles.albums__list}>
                {data.map(album => (
                    <UserAlbum {...album}></UserAlbum>
                ))}
            </div>
        </div>
    );
}