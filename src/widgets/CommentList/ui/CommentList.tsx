import { useGetCommentsByPostIdQuery } from '../../../entities/comment/api/commentsApi';
import { Comment } from '../../../entities/comment/ui/Comment';
import { EmptyListSign } from '../../../shared/ui/EmptyListSign/EmptyListSign';
import styles from './CommentList.module.css';
import {LoadingSpinner} from "../../../shared/ui/LoadingSpinner/LoadingSpinner.tsx";

export const CommentList = ({ postId }: {postId: number}) => {
    const { data: comments, isLoading, error } = useGetCommentsByPostIdQuery(postId);

    if (isLoading) return <LoadingSpinner></LoadingSpinner>;
    if (error) return <EmptyListSign sign={'Ошибка загрузки комментариев'}></EmptyListSign>;

    if (!comments || comments.length === 0) {
        return <EmptyListSign sign="Список комментариев пуст" />;
    }

    return (
        <div className={styles.comments}>
            {comments.map((comment) => (
                <Comment key={comment.id} {...comment} />
            ))}
        </div>
    );
};