export interface ModalProps {
    isOpen: boolean;
    title: string;
    onDidDismiss: () => void;
    children: React.ReactNode;
    showCloseButton?: boolean;
    className?: string;
    modalConfig?: ModalConfig;
}

export interface ModalConfig {
    initialBreakpoint?: number;
    breakpoints?: number[];
    onConfirm?: () => void;
    confirmText?: string;
    hideCloseButton?: boolean;
}


export interface ModalData {
    title: string;
    content: React.ReactNode;
    modalConfig?: ModalConfig;
}

export interface ModalContextType {
    showModal: (title: string, content: React.ReactNode, modalConfig?: ModalConfig) => void;
    closeModal: () => void;
    modals: ModalData[];
}
