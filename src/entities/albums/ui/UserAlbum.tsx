import type {Album} from "../model/types.ts";
import styles from "./UserAlbum.module.css"
import {Link} from "react-router-dom";

export const UserAlbum = ({ id, title }: Album) => {
    return (
        <Link to={`/albums/${id}/photos`} className={styles.album}>
            <p className={styles.title}>{title} id:{id}</p>
        </Link>
    )
}