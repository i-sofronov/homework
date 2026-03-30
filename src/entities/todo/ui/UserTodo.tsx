import styles from "./UserTodo.module.css"
import type {Todo} from "../model/types.ts";

export const UserTodo = ({id, title, completed}: Todo) => {
    return (
        <div className={styles.todo}>
            <div className={styles.title}>
                id : {id} {title}
            </div>
            <div className={styles.completed}>
                {completed ? <p>Выполнено</p> : <p>Не выполнено</p>}
            </div>
        </div>
    )
}