import {PostList} from "../../../widgets/PostList/ui/PostList.tsx";
import {useGetPostsQuery} from "../../../entities/post/api/postsApi.ts";
import {LoadingSpinner} from "../../../shared/ui/LoadingSpinner/LoadingSpinner.tsx";
import {useEffect, useRef} from "react";
import {useNotification} from "../../../shared/lib/notification/useNotification.ts";
import {EmptyListSign} from "../../../shared/ui/EmptyListSign/EmptyListSign.tsx";

export const PostsPage = () => {
    const { data: posts, isLoading, error } = useGetPostsQuery();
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
        <PostList data={posts || []}></PostList>
    )
}