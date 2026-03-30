import styles from "./Comment.module.css"

interface CommentProps {
    id: number;
    name: string;
    body: string;
}

export const Comment = (props: CommentProps) => {
    const {id, name, body} = props;

    return (
        <div className={styles.comment} id={String(id)}>
            <div className={styles.comment__content}>
                <div className={styles.comment__head}>
                    <div className={styles.comment__title}>
                        {name}
                    </div>
                </div>
                <div className={styles.comment__body}>
                    <p className={styles.comment__text}>
                        { body }
                    </p>
                </div>
            </div>
        </div>
    )
}