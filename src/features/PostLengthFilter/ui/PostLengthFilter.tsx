import styles from "./PostLengthFilter.module.css"

interface PostLengthFilterProps {
    minLength: number;
    onMinLengthChange: (value: number) => void;
}

export const PostLengthFilter = (
    {
        minLength,
        onMinLengthChange
    }: PostLengthFilterProps
) => {
    return (
        <div className={styles.filter}>
            <p className={styles.filter__title}>По длине заголовка: </p>
            <input
                type="range"
                className="range"
                max="100"
                min="1"
                value={minLength}
                onChange={(e) => onMinLengthChange(Number(e.target.value))}
            />
        </div>
    )
}