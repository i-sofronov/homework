import { useParams } from 'react-router-dom';
import { PostCard } from '../../../entities/post/ui/PostCard';
import { UserTabs } from '../../../widgets/UserTabs/ui/UserTabs';
import { LoadingSpinner } from '../../../shared/ui/LoadingSpinner/LoadingSpinner';
import {usePosts} from "../../../features/PostList/model/hooks/usePosts.ts";
import {useEffect, useRef} from "react";
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import styles from "./UserPostsPage.module.css"
import {EmptyListSign} from "../../../shared/ui/EmptyListSign/EmptyListSign.tsx";

export const UserPostsPage = () => {
    const params = useParams<{ userId: string }>();
    const userId = Number(params.userId)
    const { data: posts, loading, error } = usePosts(userId);

    const { showNotification } = useNotification()
    const notificationShown = useRef(false);

    useEffect(() => {
        if (error && !notificationShown.current) {
            notificationShown.current = true
            showNotification('error', error, 'Ошибка загрузки', 5000);
        }
    }, [error, showNotification]);

    if (loading) return <LoadingSpinner />;

    return (
        <div className={styles.posts}>
            <UserTabs userId={userId} />
            <div className={styles.posts__list}>
                {posts.length > 0 ? posts.map(post => (
                    <PostCard key={post.id} {...post} />
                )) : <EmptyListSign sign={'Список пуст'}></EmptyListSign>}
            </div>
        </div>
    );
};