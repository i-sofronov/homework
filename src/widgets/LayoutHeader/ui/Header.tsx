import styles from './Header.module.css';
import {ThemeSwitcher} from "../../../features/ThemeSwitcher/ui/ThemeSwitcher.tsx";
import {useState} from "react";
import {Modal} from "../../../shared/ui/Modal/Modal.tsx";
import {Button} from "../../../shared/ui/Button/Button.tsx";
import {Link} from "react-router-dom";

export const Header = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleInfoClick: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
        e.preventDefault();
        setIsModalOpen(true);
    };

    return (
        <header className={styles.header}>
            <div className={styles.header__content}>
                <div className={styles.header__body}>
                    <div className={`header__nav ${styles.nav}`}>
                        <div className="nav__item">
                            <Link to={'/'} className="nav__link">Посты</Link>
                        </div>
                    </div>
                    <div className="header__theme">
                        <ThemeSwitcher></ThemeSwitcher>
                    </div>
                    <a href="#" onClick={handleInfoClick} className={styles.header__info}>
                        !
                    </a>
                    <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                        <Modal.Header>
                            <h2>О проекте</h2>
                        </Modal.Header>
                        <Modal.Body>
                            <p>Это учебный проект для демонстрации React-концепций</p>
                            <p>Домашнее задание под номером 6</p>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button onClick={() => setIsModalOpen(false)}>Закрыть</Button>
                        </Modal.Footer>
                    </Modal>
                </div>
            </div>
        </header>
    )
}