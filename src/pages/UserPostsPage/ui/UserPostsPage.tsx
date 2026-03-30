import { useParams } from 'react-router-dom';
import { PostCard } from '../../../entities/post/ui/PostCard';
import { UserTabs } from '../../../widgets/UserTabs/ui/UserTabs';
import { LoadingSpinner } from '../../../shared/ui/LoadingSpinner/LoadingSpinner';
import styles from "./UserPostsPage.module.css"
import {EmptyListSign} from "../../../shared/ui/EmptyListSign/EmptyListSign.tsx";
import {useGetPostsByUserIdQuery} from "../../../entities/post/api/postsApi.ts";
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import {useEffect, useRef} from "react";

export const UserPostsPage = () => {
    const { userId } = useParams<{ userId: string }>();
    const { data: posts, isLoading, error } = useGetPostsByUserIdQuery(Number(userId));
    const { showNotification } = useNotification();
    const errorShown = useRef(false);

    useEffect(() => {
        if (error && !errorShown.current) {
            errorShown.current = true;
            showNotification('error', 'Не удалось загрузить посты пользователя', 'Ошибка', 5000);
        }
    }, [error, showNotification]);

    if (isLoading) return <LoadingSpinner />;
    if (error) return <EmptyListSign sign="Не удалось получить данные" />;

    return (
        <div className={styles.posts}>
            <UserTabs userId={Number(userId)} />
            <div className={styles.posts__list}>
                {posts && posts.length > 0 ? (
                    posts.map((post) => <PostCard key={post.id} {...post} />)
                ) : (
                    <EmptyListSign sign="Список пуст" />
                )}
            </div>
        </div>
    );
};