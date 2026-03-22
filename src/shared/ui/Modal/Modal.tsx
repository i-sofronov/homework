import {createContext, type ReactNode, useContext} from 'react';
import ReactDOM from 'react-dom';
import styles from './Modal.module.css';

interface ModalContextType {
    onClose: () => void;
}

const ModalContext = createContext<ModalContextType | null>(null);

export const useModal = () => {
    const ctx = useContext(ModalContext);
    if (!ctx) throw new Error('Modal subcomponents must be used inside <Modal>');
    return ctx;
};

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
}

export const Modal = ({ isOpen, onClose, children }: ModalProps) => {
    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <div className={styles.modal} onClick={onClose}>
            <div className={styles.modal__content} onClick={e => e.stopPropagation()}>
                <ModalContext.Provider value={{ onClose }}>
                    {children}
                </ModalContext.Provider>
            </div>
        </div>,
        document.getElementById('modal-root')!
    );
};

Modal.Header = ({ children }: { children: ReactNode }) => (
    <div className={styles.modal__header}>{children}</div>
);

Modal.Body = ({ children }: { children: ReactNode }) => (
    <div className={styles.modal__body}>{children}</div>
);

Modal.Footer = ({ children }: { children: ReactNode }) => (
    <div className={styles.modal__footer}>{children}</div>
);