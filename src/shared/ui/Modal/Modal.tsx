import type { ReactNode } from 'react';
import ReactDOM from 'react-dom';
import './Modal.css';
import { Button } from '../Button/Button';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
    if (!isOpen) return null;

    return ReactDOM.createPortal(
        <div className="modal" onClick={onClose}>
            <div className="modal__content" onClick={(e) => e.stopPropagation()}>
                <div className="modal__header">
                    <h2 className="modal__title">
                        {title}
                    </h2>
                </div>

                <div className="modal__body">{children}</div>

                <div className="modal__footer">
                    <Button onClick={onClose}>Закрыть</Button>
                </div>
            </div>
        </div>,
        document.getElementById('modal-root') as HTMLElement
    );
};