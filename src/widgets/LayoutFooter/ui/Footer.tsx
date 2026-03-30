import styles from "./Footer.module.css"

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className="footer__content">
                <div className={styles.footer__body}>
                    <span className={styles.footer__text}>Домашнее задание №5</span>
                </div>
            </div>
        </footer>
    )
}