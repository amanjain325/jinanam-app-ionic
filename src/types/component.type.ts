import { SwiperOptions } from "swiper/types";
import { User } from "./user.type";

export interface ComponentProps {
    value?: any;
    onChange?: (value: any) => void;
    onSubmit?: (value?: any) => void;
    sectionStyle?: React.CSSProperties;
    containerStyle?: React.CSSProperties;
}

export interface DateTimePickerProps extends ComponentProps {
    min?: string;
    placeholder?: string;
}

interface RadioOption {
    id: string;
    label: string;
    subLabel?: string;
}

export interface RadioListProps {
    options: RadioOption[];
    selectedId?: string;
    onChange: (id: string) => void;
    className?: string;
}

export interface ChooseNumberProps extends ComponentProps {
    showIcon?: boolean;
    options?: Array<{
        label: string;
        value: any;
    }>;
}

export interface PaginationParams {
    page?: number;
    size?: number;
    sortBy?: string;
    direction?: 'ASC' | 'DESC';
}

export interface PaginatedResponse<T> {
    content: T[];
    totalElements: number;
    totalPages: number;
    size: number;
    number: number;
    first: boolean;
    last: boolean;
    empty: boolean;
}

export interface ProfileProps extends ComponentProps {
    user: User;
}

export type DateTimeMode = 'date' | 'time' | 'datetime' | 'daytime';

export interface ExtendedDateTimePickerProps extends DateTimePickerProps {
    mode?: DateTimeMode;
    style?: any;
    showButtons?: boolean;
}


interface Feature {
    title: string;
    description: string;
    icon: string;
}

export interface FeatureSwiperProps {
    features: Feature[];
    customSlideOpts?: SwiperOptions;
}