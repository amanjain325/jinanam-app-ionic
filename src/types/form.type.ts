export interface FormButton {
    name: string;
    label: string;
    type: 'submit' | 'button';
    color?: string;
}

export interface FormConfig {
    header?: {
        title: string;
        icon?: string;
        back?: {
            show: boolean;
            text: string;
            nav: string;
        };
    };
    form: {
        [key: string]: FormLevel;
    };
}

export interface FormViewConfig {
    labelSize?: 'small' | 'large';
};

export type FieldType =
    | 'text'
    | 'number'
    | 'email'
    | 'tel'
    | 'url'
    | 'password'
    | 'textarea'
    | 'toggle'
    | 'datetime'
    | 'date'
    | 'coordinates'
    | 'multi-input'
    | 'submit'
    | 'button'
    | 'select'
    | 'tnc-checkbox'
    | 'file'
    | 'custom'
    | 'routeSelectionFromMaps'
    | 'vehicleSelection'
    | 'chooseNumber'
    | 'selectFromList'
    | 'selectLocation'
    | 'sourceDestSelect'
    | 'seatPriceSelection'
    | 'starRating'
    | 'dayTimeSelect'
    | 'carSeatLayout'
    | 'anchor';

export interface FormField {
    name: string;
    label: string;
    text?: string;
    type: FieldType;
    required?: boolean;
    placeholder?: string;
    inputProps?: Record<string, any>;
    options?: Array<{
        label: string;
        value: any;
    }>;
    render?: () => React.ReactNode;
    nav?: string;
    min?: 'today' | string;
    errorMessage?: string;
    multiple?: boolean;
    showWaypoints?: boolean;
}

export interface DynamicFormProps {
    fields?: FormField[];
    values?: Record<string, any>;
    onChange?: (name: string, value: any) => void;
    newItemValues?: Record<string, string>;
    setNewItemValues?: (name: string, value: string) => void;
    onSubmit?: (values: Record<string, any>) => void;
    formConfig?: FormConfig;
    viewConfig?: FormViewConfig;
    submitButtonText?: string;
    backButtonPosition?: 'header' | 'above-submit' | 'none';
    onBackButtonClick?: () => void;
    hideSubmitButton?: boolean;
}

export interface FormLevel {
    title: string;
    fields: FormField[];
    apiContext?: string;
    submitButtonText?: string;
}