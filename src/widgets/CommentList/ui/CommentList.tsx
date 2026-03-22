import { Fragment } from "react";
import { Comment } from "../../../entities/comment/ui/Comment.tsx";
import type { CommentType } from "../../../entities/comment/model/types.ts";
import styles from "./CommentList.module.css";
import {withLoading} from "../../../shared/lib/hoc/withLoading.tsx";
import {fetchComments} from "../../../entities/comment/api/fetchComments.ts";

interface CommentListProps {
    postId: number;
    isOpen: boolean;
    data: CommentType[] | null;
    loading: boolean;
    error: string | null;
}

const CommentList = ({ data, isOpen }: CommentListProps) => {
    if (!isOpen) return null;

    if (!data || data.length === 0) {
        return <div className={styles.empty}>Список комментариев пуст</div>;
    }

    return (
        <div className={styles.comments}>
            {data.map(comment => (
                <Fragment key={comment.id}>
                    <Comment {...comment} />
                </Fragment>
            ))}
        </div>
    );
};

export default withLoading(
    CommentList,
    (props: {postId: number}) => fetchComments(props.postId),
    (props) => props.isOpen
);