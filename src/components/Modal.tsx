// src/components/Modal.tsx
import React from 'react';
// Ми імпортуємо справжній Modal з react-bootstrap
import { Modal as BootstrapModal, Button } from 'react-bootstrap';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    title: string;
    // Додамо опціональні пропси для кнопок "Так/Ні" (для ЛР 7)
    onConfirm?: () => void;
    confirmText?: string;
    cancelText?: string;
}

export const Modal: React.FC<ModalProps> = ({
                                                isOpen,
                                                onClose,
                                                children,
                                                title,
                                                onConfirm,
                                                confirmText = 'Так',
                                                cancelText = 'Ні'
                                            }) => {

    // Ми не використовуємо useEffect для 'Escape',
    // тому що Modal з react-bootstrap робить це автоматично!

    if (!isOpen) {
        return null;
    }

    return (
        <BootstrapModal show={isOpen} onHide={onClose} centered>
            <BootstrapModal.Header closeButton>
                <BootstrapModal.Title>{title}</BootstrapModal.Title>
            </BootstrapModal.Header>

            <BootstrapModal.Body>
                {children}
            </BootstrapModal.Body>

            {/* Якщо нам потрібні кнопки "Так/Ні" (як для видалення) */}
            {onConfirm && (
                <BootstrapModal.Footer>
                    <Button variant="secondary" onClick={onClose}>
                        {cancelText}
                    </Button>
                    <Button variant="danger" onClick={onConfirm}>
                        {confirmText}
                    </Button>
                </BootstrapModal.Footer>
            )}
        </BootstrapModal>
    );
};