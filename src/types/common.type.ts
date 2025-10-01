export interface AppHeaderProps {
    back?: {
        show?: boolean;
        text?: string;
        nav?: string;
        icon?: string;
    };
    icon?: string;
    title?: string;
    center?: React.ReactNode | string;
    centerCss?: React.CSSProperties;
    transparent?: boolean;
    showSearch?: boolean;
    onSearch?: (query: string) => void;
    rightIcon?: any;
    onRightIconClick?: () => void;
    containerStyle?: React.CSSProperties;
    showMenu?: boolean;
}


export interface ToastProps {
    isOpen: boolean;
    message: string;
    duration?: number;
    onDidDismiss: () => void;
    color?: 'primary' | 'secondary' | 'tertiary' | 'success' | 'warning' | 'danger' | 'light' | 'medium' | 'dark';
}


export interface LoaderContextType {
    showLoader: () => void;
    hideLoader: () => void;
    isLoading: boolean;
}


export interface ToastContextType {
    showToast: (message: string, color?: string, duration?: number) => void;
}


export interface CustomIconProps {
    icon: any;
    style?: React.CSSProperties;
    iconColor?: string;
    className?: string;
}