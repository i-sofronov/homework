import { useParams } from 'react-router-dom';
import { useGetPostByIdQuery } from '../../../entities/post/api/postsApi';
import { LoadingSpinner } from '../../../shared/ui/LoadingSpinner/LoadingSpinner';
import { EmptyListSign } from '../../../shared/ui/EmptyListSign/EmptyListSign';
import styles from './PostsDetailsPage.module.css';
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import {useEffect, useRef} from "react";

export const PostsDetailsPage = () => {
    const { postId } = useParams<{ postId: string }>();
    const { data: post, isLoading, error } = useGetPostByIdQuery(Number(postId));
    const { showNotification } = useNotification();
    const errorShown = useRef(false);

    useEffect(() => {
        if (error && !errorShown.current) {
            errorShown.current = true;
            showNotification('error', 'Не удалось загрузить пост', 'Ошибка', 5000);
        }
    }, [error, showNotification]);

    if (isLoading) return <LoadingSpinner />;
    if (error || !post) return <EmptyListSign sign="Не удалось получить данные" />;

    return (
        <div className={styles.post}>
            <div className={styles.post__header}>
                <div className={styles.post__title}>{post.title}</div>
            </div>
            <div className={styles.post__body}>
                <p className={styles.post__text}>{post.body}</p>
            </div>
        </div>
    );
};