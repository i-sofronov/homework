import styles from "./EmptyListSign.module.css"

export const EmptyListSign = function({ sign }: { sign: string }){
    return (
        <div className={styles.empty}>{sign}</div>
    )
}