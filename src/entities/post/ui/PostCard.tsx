import type {Post} from "../types.ts";
import styles from "./PostCard.module.css"

export const PostCard = (props: Post) => {
    const {id, title, text} = props;

    return (
        <div className={styles.post} id={String(id)}>
            <div className="post__content">
                <div className="post__head">
                    <div className={styles.post__title}>
                        {title}
                    </div>
                </div>
                <div className="post__body">
                    <p className="post__text">
                        { text }
                    </p>
                </div>
            </div>
        </div>
    )
}