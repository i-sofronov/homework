import {useParams} from "react-router-dom";
import {useCallback, useEffect, useRef, useState} from "react";
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import {fetchAlbums} from "../../../entities/albums/api/fetchAlbums.ts";
import {LoadingSpinner} from "../../../shared/ui/LoadingSpinner/LoadingSpinner.tsx";
import styles from "./PostsDetailsPage.module.css";
import {fetchPostById} from "../../../entities/post/api/fetchPosts.ts";
import type {Post} from "../../../entities/post/model/types.ts";
import {EmptyListSign} from "../../../shared/ui/EmptyListSign/EmptyListSign.tsx";

export const PostsDetailsPage = ()=> {
    const params = useParams<{ postId: string }>();
    const postId = Number(params.postId)

    const [isLoading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [data, setData] = useState<Post|null>(null);

    const notificationShown = useRef(false);
    const { showNotification } = useNotification();

    const fetchDataCallback = useCallback(() => {
        setLoading(true)

        fetchPostById(postId)
            .then((result) => {
                setData(result);
                setLoading(false);
            })
            .catch(() => {
                setError('Ошибка! Невозможно загрузить данные');
                setLoading(false);
            })
            .finally(() => setLoading(false));
    }, [fetchAlbums, postId]);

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

    if(!data){
        return <EmptyListSign sign={'Не удалось получить данные'}></EmptyListSign>
    }

    return (
        <div className={styles.post}>
            <div className={styles.post__header}>
                <div className={styles.post__title}>
                    {data.title}
                </div>
            </div>
            <div className={styles.post__body}>
                <p className={styles.post__text}>
                    {data.body}
                </p>
            </div>
        </div>
    );
}