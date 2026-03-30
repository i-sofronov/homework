import type {Photo} from "../model/types.ts";
import styles from "./AlbumPhoto.module.css"

export const AlbumPhoto = ({ id, title }: Photo) => {
    return (
        <div className={styles.photo}>
            <p className={styles.title}>{title} id : {id}</p>
        </div>
    )
}