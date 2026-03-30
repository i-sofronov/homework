import { useGetCommentsByPostIdQuery } from '../../../entities/comment/api/commentsApi';
import { Comment } from '../../../entities/comment/ui/Comment';
import { EmptyListSign } from '../../../shared/ui/EmptyListSign/EmptyListSign';
import styles from './CommentList.module.css';
import {LoadingSpinner} from "../../../shared/ui/LoadingSpinner/LoadingSpinner.tsx";
import {ItemList} from "../../../shared/ui/ItemList/ui/ItemList.tsx";

export const CommentList = ({ postId }: {postId: number}) => {
    const { data: comments, isLoading, error } = useGetCommentsByPostIdQuery(postId);

    if (isLoading) return <LoadingSpinner></LoadingSpinner>;
    if (error) return <EmptyListSign sign={'Ошибка загрузки комментариев'}></EmptyListSign>;

    if (!comments || comments.length === 0) {
        return <EmptyListSign sign="Список комментариев пуст" />;
    }

    return (
        <div className={styles.comments}>
            <ItemList
                items={comments || []}
                renderItem={(comment) => <Comment {...comment} />}
                keyExtractor={(comment) => comment.id}
                emptyMessage="Список комментариев пуст"
            />
        </div>
    );
};