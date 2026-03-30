import type {Post} from "../model/types.ts";
import styles from "./PostCard.module.css"
import {Button} from "../../../shared/ui/Button/Button.tsx";
import {useState} from "react";
import {CommentList} from "../../../widgets/CommentList/ui/CommentList.tsx";
import {Link} from "react-router-dom";

export const PostCard = ({id, title, body, userId}: Post) => {

    const [commentsOpen, setCommentsOpen] = useState(false);

    const toggleComments: React.MouseEventHandler<HTMLButtonElement> = () => {
        setCommentsOpen(prev => !prev);
    };

    return (
        <div className={styles.post} id={String(id)}>
            <div className={styles.post__content}>
                <div className={styles.post__head}>
                    <Link to={'/posts/' + id} className={styles.post__title}>
                        {title}
                    </Link>

                    <Link to={'/users/' + userId + '/posts'} className={styles.post__link}>Пользователь</Link>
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

                        {commentsOpen && <CommentList postId={id}/>}
                    </div>
                </div>
            </div>
        </div>
    )
}