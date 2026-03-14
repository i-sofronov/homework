import styles from './Header.module.css';

export const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.header__content}>
                <div className="header__body">
                    <div className={`header__nav ${styles.nav}`}>
                        <div className="nav__item">
                            <a href="#" className="nav__link">Посты</a>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )
}