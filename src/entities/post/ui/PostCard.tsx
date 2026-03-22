import type {Post} from "../model/types.ts";
import styles from "./PostCard.module.css"
import {Button} from "../../../shared/ui/Button/Button.tsx";
import {useState} from "react";
import CommentList from "../../../widgets/CommentList/ui/CommentList.tsx";

export const PostCard = (props: Post) => {
    const {id, title, body} = props;

    const [commentsOpen, setCommentsOpen] = useState(false);

    const toggleComments = () => setCommentsOpen(prev => !prev);

    return (
        <div className={styles.post} id={String(id)}>
            <div className={styles.post__content}>
                <div className={styles.post__head}>
                    <div className={styles.post__title}>
                        {title}
                    </div>
                </div>
                <div className={styles.post__body}>
                    <p className={styles.post__text}>
                        { body }
                    </p>
                </div>

                <div className={styles.post__footer}>
                    <div className={styles.post__comments}>
                        <Button onClick={toggleComments} size={'sm'}>
                            {commentsOpen ? 'Скрыть комментарии' : 'Показать комментарии'}
                        </Button>

                        <CommentList postId={id} isOpen={commentsOpen}/>
                    </div>
                </div>
            </div>
        </div>
    )
}