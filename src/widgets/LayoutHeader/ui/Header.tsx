import styles from './Header.module.css';
import {ThemeSwitcher} from "../../../features/ThemeSwitcher/ui/ThemeSwitcher.tsx";
import {useState} from "react";
import {Modal} from "../../../shared/ui/Modal/Modal.tsx";

export const Header = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.header__content}>
                <div className={styles.header__body}>
                    <div className={`header__nav ${styles.nav}`}>
                        <div className="nav__item">
                            <a href="#" className="nav__link">Посты</a>
                        </div>
                    </div>
                    <div className="header__theme">
                        <ThemeSwitcher></ThemeSwitcher>
                    </div>
                    <a href="#" onClick={() => setIsModalOpen(true)} className={styles.header__info}>
                        !
                    </a>
                    <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="О проекте">
                        <p>Это учебный проект для демонстрации React-концепций</p>
                        <p>Домашнее задание под номером 2</p>
                    </Modal>
                </div>
            </div>
        </header>
    )
}