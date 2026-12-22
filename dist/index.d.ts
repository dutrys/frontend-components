import * as react_jsx_runtime from 'react/jsx-runtime';
import * as React from 'react';
import React__default, { ReactNode, ChangeEvent, RefObject } from 'react';
import { Placement } from '@floating-ui/utils';
import { ReadonlyURLSearchParams } from 'next/navigation';
import { FieldErrors, FieldValues, UseFormProps, UseFormReturn, UseFormSetError, FieldPath, FieldError, Merge, RegisterOptions, UseFormRegister, Control } from 'react-hook-form';
import { Matcher, DateRange } from 'react-day-picker';
import { NumericFormatProps } from 'react-number-format/types/types';
import { NumericFormatProps as NumericFormatProps$1 } from 'react-number-format';

declare const LoadingComponent: ({ style, className, loadingClassName, size, }: {
    className?: string;
    loadingClassName?: string;
    size?: "loading-lg" | "loading-md" | "loading-sm" | "loading-xs";
    style?: React__default.CSSProperties;
}) => react_jsx_runtime.JSX.Element;

declare const Popover: ({ title, children, popoverClassName, onShow, open: openProp, showOnHover, showOnClick, showOnFocus, backgroundColor, borderColor, disabled, placement, arrowSize, }: {
    disabled?: boolean;
    open?: boolean;
    showOnHover?: boolean;
    showOnClick?: boolean;
    showOnFocus?: boolean;
    popoverClassName?: string;
    arrowSize?: {
        width: number;
        height: number;
    };
    title: (ref: ((node: HTMLElement | null) => void) | null, props: Record<string, unknown>, isOpen: boolean) => React.ReactNode;
    children: ((close: () => void) => React.ReactNode) | React.ReactNode;
    onShow?: (show: boolean) => void;
    borderColor?: `border-${string}`;
    backgroundColor?: `bg-${string}`;
    placement?: Placement;
}) => string | number | bigint | boolean | react_jsx_runtime.JSX.Element | Iterable<React.ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined;

type DialogWithBackProps$1 = {
    onClosed?: () => void;
    title?: string;
    className?: string;
    widthClassName?: string;
    children: React__default.ReactNode;
    isOpen?: boolean;
    setIsOpen?: (isOpen: boolean) => void;
    dialogButtons?: React__default.ReactNode;
    returnDefault?: () => unknown;
    buttons?: ((close: () => void) => React__default.ReactNode) | React__default.ReactNode;
    index?: number;
    disableBackdrop?: boolean;
};
declare const Backdrop: ({ children, onClick, className, }: {
    disable?: boolean;
    children?: React__default.ReactNode;
    onClick?: () => void;
    className?: string;
}) => react_jsx_runtime.JSX.Element;
declare const SideDialog: ({ dialogButtons, title, index, disableBackdrop, children, onClosed, className, returnDefault, buttons, widthClassName, ...rest }: DialogWithBackProps$1) => react_jsx_runtime.JSX.Element;

type MoreActionType = {
    label: string;
    icon: React__default.ComponentType<{
        className?: string;
    }>;
    onClick?: () => Promise<string | void>;
    href?: string;
    hidden?: boolean;
    enableWhenSpaceIsAvailable?: boolean;
    disableNProgress?: boolean;
    disabled?: boolean;
    testId?: string;
};
declare const MoreActions: ({ itemClassName, rootClassName, actions, }: {
    itemClassName?: string;
    rootClassName?: string;
    actions: MoreActionType[];
}) => react_jsx_runtime.JSX.Element | null;

declare const BulkActions: ({ bulkActions, disabled, }: {
    disabled?: boolean;
    bulkActions: {
        children: React__default.ReactNode;
        onSelect: () => Promise<boolean | void>;
    }[];
}) => react_jsx_runtime.JSX.Element;
declare const BulkDropDownActions: ({ bulkActions, disabled, }: {
    disabled?: boolean;
    bulkActions: {
        children: React__default.ReactNode;
        onSelect: () => Promise<boolean | void>;
    }[];
}) => react_jsx_runtime.JSX.Element[];

type ObjOrNode = object | (((isVisible: boolean) => React__default.ReactNode) | React__default.ReactNode);
declare const HeaderResponsive: <T extends ObjOrNode>({ renderVisible, renderDropdown, heightClassName, elements, }: {
    heightClassName: string;
    renderVisible: (r: T, i: number) => React__default.ReactNode;
    renderDropdown: (r: T, i: number, closeFn: () => void) => React__default.ReactNode;
    elements: T[];
}) => react_jsx_runtime.JSX.Element;

type PaginateQuery<T> = {
    page?: number;
    limit?: number;
    sortBy?: T[];
    search?: string;
    [key: `filter.${string}`]: string[];
};
type ResponseMeta = {
    withoutCount?: boolean;
    itemsPerPage: number;
    totalItems: number;
    currentPage: number;
    totalPages: number;
    sortBy?: string[][];
};
declare const getPreviousPageParam: <T extends {
    meta: ResponseMeta;
}>(page?: T) => number | undefined;
declare const getNextPageParam: <T extends {
    meta: ResponseMeta;
}>(page?: T) => number | undefined;
/** Reads a filter from the url, both as `filter.key[]` (written by Search, FilterButton) and `filter.key` */
declare const getFilterParam: (searchParams: {
    get: (key: string) => string | null;
} | null, filter: string) => string | null;
declare const setPartialParams: (partialParams: Record<string, number | string | string[]>, searchParams: ReadonlyURLSearchParams | null) => string;
declare const isParamActive: (link: Record<string, string | string[]>, searchParams: ReadonlyURLSearchParams) => boolean;

declare const Pagination: ({ page, visiblePages, onClick, size, className, }: {
    className?: string;
    size?: "sm" | "xs";
    onClick?: (page: number) => void;
    page: ResponseMeta;
    visiblePages: number;
}) => react_jsx_runtime.JSX.Element;
declare const NoCountPagination: ({ nextPageAvailable }: {
    nextPageAvailable: boolean;
}) => react_jsx_runtime.JSX.Element;

interface PaginationSettings {
    loadByDefault?: string;
    displayAs?: string;
    columns?: Record<string, {
        name: string;
        enabled: boolean;
    }[]>;
}
interface StorageInterface<T = unknown> {
    getConfig(title: string, columns: ColumnType<T>[]): Promise<PaginationSettings>;
    setConfig(title: string, configs: PaginationSettings): Promise<void>;
}
declare class LocalStorage<T> implements StorageInterface<T> {
    getConfig(title: string, columns: ColumnType<T>[]): Promise<PaginationSettings>;
    setConfig(title: string, configs: PaginationSettings): Promise<void>;
}

declare const PortalSSR: (props: {
    enabled?: boolean;
    children: React__default.ReactNode;
}) => string | number | bigint | boolean | react_jsx_runtime.JSX.Element | Iterable<React__default.ReactNode> | Promise<string | number | bigint | boolean | React__default.ReactPortal | React__default.ReactElement<unknown, string | React__default.JSXElementConstructor<any>> | Iterable<React__default.ReactNode> | null | undefined> | null | undefined;
type ComboBoxProps<T> = {
    size?: "sm" | "xs" | "lg";
    name?: string;
    inputRef?: any;
    placeholder?: string;
    value: T | null;
    className?: string;
    onChange: (model: T | null) => void;
    disabled?: boolean;
    required?: boolean;
    empty?: string;
    portalEnabled?: boolean;
    header?: React__default.ReactNode;
    beforeOptions?: React__default.ReactNode;
    afterOptions?: React__default.ReactNode;
    options: T[];
    minWidth?: number;
    maxHeight?: number;
    optionLabel?: (model: T, inOptions: boolean) => string;
    groupBy?: (model: T) => string;
    onQueryChange?: (query: string) => void;
    afterInput?: React__default.ReactNode;
    hideNoItemsOption?: boolean;
    outerClassName?: string;
    filter?: (model: T, q: string) => boolean;
};
declare const ComboBox: <T = unknown>({ onChange, disabled, required, inputRef, options, name, portalEnabled, optionLabel, value, size, className, placeholder, groupBy, empty, beforeOptions, header, afterOptions, onQueryChange, minWidth, maxHeight, afterInput, hideNoItemsOption, autoFocus, outerClassName, filter, ...rest }: Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, "size" | "multiple" | "onChange" | "defaultValue" | "type" | "value" | "children"> & ComboBoxProps<T>) => react_jsx_runtime.JSX.Element;
declare const ComboBoxOption: ({ value, size, children, className, ...rest }: {
    children: React__default.ReactNode;
    value: unknown;
    className?: string;
    size?: "xs" | "sm" | "lg";
}) => react_jsx_runtime.JSX.Element;
/**
 * @deprecated use ComboBox
 */
declare const Select: <T = unknown>({ onChange, disabled, required, inputRef, options, name, portalEnabled, optionLabel, value, size, className, placeholder, groupBy, empty, beforeOptions, header, afterOptions, onQueryChange, minWidth, maxHeight, afterInput, hideNoItemsOption, autoFocus, outerClassName, filter, ...rest }: Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, "size" | "multiple" | "onChange" | "defaultValue" | "type" | "value" | "children"> & ComboBoxProps<T>) => react_jsx_runtime.JSX.Element;
/**
 * @deprecated use ComboBoxOption
 */
declare const SelectOption: ({ value, size, children, className, ...rest }: {
    children: React__default.ReactNode;
    value: unknown;
    className?: string;
    size?: "xs" | "sm" | "lg";
}) => react_jsx_runtime.JSX.Element;
/**
 * @deprecated use ComboBoxProps
 */
type SelectProps<T> = ComboBoxProps<T>;

type SelectPaginatedFromApiProps<TModel extends {
    meta: ResponseMeta;
    data: unknown[];
}> = {
    name?: string;
    queryFn: (query: Omit<PaginateQuery<any>, "sortBy">) => Promise<TModel>;
    queryKey: ReadonlyArray<any>;
    value: TModel["data"][0] | string | number | null;
    optionValue?: (model: TModel["data"][0]) => string | number;
    searchFromChars?: number;
    onInitialChange?: (model: TModel["data"][0]) => void;
    /** How long loaded pages are reused before refetching, e.g. when the select is mounted again */
    staleTime?: number;
} & Omit<ComboBoxProps<TModel["data"][0]>, "value" | "options">;
declare const ComboBoxPaginatedFromApi: <TModel extends {
    meta: ResponseMeta;
    data: unknown[];
}>({ onChange, name, value, searchFromChars, queryKey, queryFn, optionLabel, optionValue, onInitialChange, staleTime, ...rest }: Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, "size" | "multiple" | "defaultValue" | "type" | "value" | "children" | "onChange"> & SelectPaginatedFromApiProps<TModel>) => react_jsx_runtime.JSX.Element;
/**
 * @deprecated use ComboBoxPaginatedFromApi
 */
declare const SelectPaginatedFromApi: <TModel extends {
    meta: ResponseMeta;
    data: unknown[];
}>({ onChange, name, value, searchFromChars, queryKey, queryFn, optionLabel, optionValue, onInitialChange, staleTime, ...rest }: Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, "size" | "multiple" | "defaultValue" | "type" | "value" | "children" | "onChange"> & SelectPaginatedFromApiProps<TModel>) => react_jsx_runtime.JSX.Element;

type FilterOperator = "$eq" | "$gt" | "$gte" | "$in" | "$null" | "$lt" | "$lte" | "$btw" | "$ilike" | "$sw" | "$contains" | "$not" | "$and" | "$or";
type FilterOperators = Record<string, FilterOperator[]>;
/**
 * Values of a filter picked from a paginated api instead of typed, e.g. `calendarTemplateId`.
 * Props of SelectPaginatedFromApi which Search does not control itself.
 */
type SearchFilterOptions<T extends {
    meta: ResponseMeta;
    data: unknown[];
}> = Pick<SelectPaginatedFromApiProps<T>, "queryKey" | "queryFn"> & Partial<Pick<SelectPaginatedFromApiProps<T>, "optionLabel" | "optionValue" | "groupBy" | "searchFromChars" | "staleTime" | "placeholder" | "empty" | "header" | "beforeOptions" | "afterOptions" | "hideNoItemsOption" | "minWidth" | "maxHeight" | "portalEnabled">>;
/** Filter which can be added in Search */
type FilterField = {
    operators: FilterOperator[];
    /** Values picked from a paginated api instead of typed, e.g. `() => ({ queryKey, queryFn })` */
    pagination?: () => SearchFilterOptions<any>;
};
type FilterFields = Record<string, FilterField>;
declare const baseOperators: readonly ["$eq", "$in", "$ilike", "$null", "$gt", "$gte", "$lt", "$lte", "$btw"];
type BaseOperator = (typeof baseOperators)[number];
/** Operators which can be negated with `$not:` */
declare const negatableOperators: readonly ["$eq", "$in", "$ilike", "$null"];
type NegatableOperator = (typeof negatableOperators)[number];
type SearchOperator = BaseOperator | `$not:${NegatableOperator}`;
type SearchFilter = {
    key: string;
    operator: SearchOperator;
    value: string;
};
declare const parseSearchFilters: (filterFields: FilterFields, searchParams: URLSearchParams | {
    get: (key: string) => string | null;
}) => SearchFilter[];
/**
 * Converts filters to query params. Filters which were removed are cleared, but only when the current
 * query param is one Search can represent, so filters set elsewhere (e.g. by Filter on a field without
 * the operator in `filterFields`) are left intact.
 */
declare const searchFiltersToParams: (filterFields: FilterFields, filters: SearchFilter[], searchParams: URLSearchParams | {
    get: (key: string) => string | null;
}) => Record<string, string | string[]>;
declare const Search: ({ searchFields, filterFields, search, setSearch, filters, setFilters, }: {
    searchFields?: string[];
    filterFields: FilterFields;
    search: string;
    setSearch: (search: string) => void;
    filters: SearchFilter[];
    setFilters: (filters: SearchFilter[]) => void;
}) => react_jsx_runtime.JSX.Element;

type ActionColumn<TModel> = {
    type: "actions";
    actions: (model: TModel) => MoreActionType[];
    className?: string;
    hiddenByDefault?: boolean;
};
type SimpleColumn<TModel> = {
    name: keyof TModel;
    title: string;
    truncate?: number;
    type?: "code";
    pin?: true;
    translate?: string;
    className?: string;
    hiddenByDefault?: boolean;
};
type DateColumn<TModel> = {
    name: keyof TModel;
    type: "date";
    format?: string;
    title: string;
    pin?: true;
    className?: string;
    hiddenByDefault?: boolean;
};
type FunctionColumn<TModel> = {
    name: string;
    body: (data: TModel) => string | number | ReactNode;
    title: string;
    pin?: true;
    className?: string;
    hiddenByDefault?: boolean;
};
type ColumnType<TModel> = SimpleColumn<TModel> | FunctionColumn<TModel> | ActionColumn<TModel> | DateColumn<TModel>;
declare const isActionColumn: <TModel = any>(column: ColumnType<TModel>) => column is ActionColumn<TModel>;
declare const isFunctionColumn: <TModel = any>(column: ColumnType<TModel>) => column is FunctionColumn<TModel>;
declare const PaginatedTable: <TModel extends {
    data: {
        id: number;
    }[];
    meta: ResponseMeta;
}>({ pagination, title, titleAbove, sortEnum, extraHeading, columns, caption, isSearchable, searchableShortcuts, addNew, bulkActions, addNewText, displayFilters, displayConfig, renderGridItem, rowClickHref, defaultDisplayAs, toolbarClassName, group, filterFields, searchFields, }: {
    /** Filters which can be added in search, e.g. `{ calendarTemplateId: { operators: ["$eq"], pagination: () => ({ queryKey, queryFn }) } }` */
    filterFields?: FilterFields;
    searchFields?: string[];
    toolbarClassName?: string;
    group?: {
        by: (a: TModel["data"][number]) => string;
        render: (firstOfAGroup: TModel["data"], columnLength: number) => React__default.ReactNode;
    };
    titleAbove?: ReactNode;
    caption?: ReactNode;
    defaultDisplayAs?: "list" | "grid";
    renderGridItem?: (model: TModel["data"][number]) => ReactNode;
    bulkActions?: {
        children: ReactNode;
        onSelect: (models: number[]) => Promise<boolean | void>;
    }[];
    sortEnum: Record<string, string>;
    extraHeading?: ReactNode;
    isSearchable?: boolean;
    title?: ReactNode;
    addNew?: string;
    rowClickHref?: (model: TModel["data"][number]) => string;
    displayFilters?: {
        name: string;
        filters: string[];
    }[];
    searchableShortcuts?: (((isVisible: boolean) => ReactNode) | ReactNode)[];
    columns: Array<ColumnType<TModel["data"][number]>>;
    pagination: TModel;
    addNewText?: string;
    displayConfig?: {
        name: string;
        store?: StorageInterface<TModel["data"][number]>;
        stored?: PaginationSettings | null;
    };
}) => react_jsx_runtime.JSX.Element;
declare const PAGINATED_IGNORE_ROW_CLICK = "action-cell";
declare const TableLink: ({ href, children, className, isLink, ...rest }: {
    className?: string;
    href: string;
    children: ReactNode;
    isLink?: boolean;
}) => string | number | bigint | boolean | react_jsx_runtime.JSX.Element | Iterable<React__default.ReactNode> | Promise<string | number | bigint | boolean | React__default.ReactPortal | React__default.ReactElement<unknown, string | React__default.JSXElementConstructor<any>> | Iterable<React__default.ReactNode> | null | undefined> | null | undefined;
declare const FilterLink: ({ children, className, params, href, }: {
    className: string;
    children?: string;
    params: Record<string, string | number>;
    href?: string;
}) => react_jsx_runtime.JSX.Element;

declare const HeaderResponsivePaginated: ({ elements, bulkActions, }: {
    elements: ({
        link: Record<string, string>;
        text: string;
    }[] | ((isVisible: boolean) => React__default.ReactNode) | React__default.ReactNode)[];
    bulkActions?: {
        actions: {
            children: React__default.ReactNode;
            onSelect: (models: number[]) => Promise<boolean | void>;
        }[];
        selected: number[];
        setSelected: (selected: number[]) => void;
    };
}) => react_jsx_runtime.JSX.Element;

declare const PaginatedTableClient: <TModel extends {
    data: {
        id: number;
    }[];
    meta: ResponseMeta;
}, TSort extends Record<string, string> = Record<string, string>>({ data, isLoading, columns, sortEnum, }: {
    isLoading: boolean;
    sortEnum: TSort;
    data: TModel | undefined;
    columns: Array<ColumnType<TModel["data"][number]>>;
}) => react_jsx_runtime.JSX.Element;

declare class ScreenSize {
    static readonly none: number;
    static readonly xs: number;
    static readonly sm: number;
    static readonly md: number;
    static readonly lg: number;
    static readonly xl: number;
}
declare const useScreenSize: () => number;

declare const AlertErrors: ({ forceKey, errors, translateId, className, }: {
    forceKey?: boolean;
    errors: FieldErrors;
    translateId?: string;
    className?: string;
}) => react_jsx_runtime.JSX.Element | null;
declare const GeneralErrorsInToast: <T extends Record<string, unknown>>({ errors, translateId, except, className, }: {
    except?: (keyof T)[];
    translateId?: string;
    errors: Record<string, string[]>;
    className?: string;
}) => react_jsx_runtime.JSX.Element;
declare const mapToDot: <T extends Record<string, any>>(errors: FieldErrors<T>) => Record<string, string[]>;
/**
 * @deprecated - use <AlertErrors/> instead
 */
declare const GeneralErrors: <T extends FieldValues>(props: {
    except?: (keyof T)[];
    translateId?: string;
    errors: FieldErrors<T>;
    className?: string;
}) => react_jsx_runtime.JSX.Element;
declare const InputErrors: ({ errors, className, }: {
    className?: string;
    errors: any;
}) => react_jsx_runtime.JSX.Element | null;
type ServerError = {
    errors: Record<string, string[]>;
};
declare const isServerError: (error: any) => error is ServerError;
declare const useFormSubmit: <T extends FieldValues, R = unknown>(formOptions?: UseFormProps<T> & {
    translateErrors?: string;
    returnBack?: boolean;
    reportProgress?: boolean;
    onSuccess?: (data: R) => void;
    onError?: (data: ServerError) => void;
    loadingText?: string;
    savedText?: string;
    confirm?: boolean;
}) => UseFormReturn<T> & {
    confirm?: {
        needsConfirm: boolean;
        setNeedsConfirm: (needsConfirm: boolean) => void;
        showDialog: () => void;
    };
    submitWithErrors: (doSubmitCallback: (data: T) => Promise<ServerError | R>) => (e?: React__default.BaseSyntheticEvent) => Promise<unknown>;
};
declare const ConfirmSave: ({ onConfirm }: {
    onConfirm: (success: boolean) => void;
}) => react_jsx_runtime.JSX.Element;
declare const addServerErrors: <T extends FieldValues>(errors: { [P in keyof T]?: string[]; }, setError: UseFormSetError<T>) => void;

type DateTimePickerProps = {
    required?: boolean;
    disabled?: boolean;
    className?: string;
    placeholder?: string;
    toggleClassName?: string;
    from?: Date;
    to?: Date;
    value: Date | null;
    onChange: (value: Date | null) => void;
    size?: "sm" | "xs";
};
declare const DateTimePicker: ({ value, size, onChange, disabled, required, from, to, placeholder, className, toggleClassName, ...rest }: DateTimePickerProps) => react_jsx_runtime.JSX.Element;

type DateInputProps = Omit<React.ComponentPropsWithoutRef<"input">, "size" | "value" | "defaultValue" | "defaultChecked" | "onChange"> & {
    size?: "sm" | "xs";
    hideCalendarIcon?: boolean;
    required?: boolean;
    disabled?: boolean;
    value: Date | null;
    className?: string;
    toggleClassName?: string;
    placeholder?: string;
    onChange: (date: Date | null) => unknown;
    matcher?: Matcher[] | Matcher;
    modifiers?: Record<string, Matcher | Matcher[] | undefined> | undefined;
};
declare const DateInput: ({ onChange, value, className, toggleClassName, required, disabled, size, placeholder, matcher, modifiers, ...rest }: DateInputProps) => react_jsx_runtime.JSX.Element;
type DateRangeInputProps = Omit<DateInputProps, "onChange" | "value"> & {
    onChange: (date: DateRange | null) => unknown;
    value: DateRange | null;
    displayHelpers?: boolean;
};
declare const DateRangeInput: ({ onChange, value, className, toggleClassName, required, disabled, size, modifiers, placeholder, matcher, hideCalendarIcon, displayHelpers, ...rest }: DateRangeInputProps) => react_jsx_runtime.JSX.Element;

type TimePickerProps = {
    required?: boolean;
    disabled?: boolean;
    placeholder?: string;
    onChange: (e: any) => void;
    className?: string;
    value: string | undefined | null;
};
declare const TimePicker: ({ className, value, onChange, placeholder, required, disabled }: TimePickerProps) => react_jsx_runtime.JSX.Element;

type ComboBoxFromApiProps<TModel = unknown> = {
    queryFn: () => Promise<TModel[]>;
    queryKey: ReadonlyArray<any>;
    value: number | string | null;
    onChange: (model: TModel | null) => void;
    optionLabel?: (model: TModel, inOptions: boolean) => string;
    optionValue?: (model: TModel) => string | number;
    filter?: (model: TModel, query: string) => boolean;
} & Omit<ComboBoxProps<TModel>, "onChange" | "optionLabel" | "value" | "options">;
declare const ComboBoxFromApi: <TModel = unknown>({ name, value, queryKey, queryFn, optionLabel, optionValue, filter, ...rest }: ComboBoxFromApiProps<TModel>) => react_jsx_runtime.JSX.Element;
/**
 * @deprecated use ComboBoxFromApi
 */
declare const SelectFromApi: <TModel = unknown>({ name, value, queryKey, queryFn, optionLabel, optionValue, filter, ...rest }: ComboBoxFromApiProps<TModel>) => react_jsx_runtime.JSX.Element;

interface IInputProps<TName extends FieldPath<FieldValues>> {
    id?: string;
    label: string;
    name: TName;
    error?: FieldError | Merge<FieldError, (FieldError | undefined)[]>;
    required?: boolean;
    className?: string;
    fieldSetClassName?: string;
    disabled?: boolean;
    desc?: React__default.ReactNode;
    size?: "xs" | "sm" | "lg";
}
interface IInputRegisterOnlyProps<TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> {
    options?: Omit<RegisterOptions<TFieldValues, TName>, "required" | "disabled">;
    register: UseFormRegister<TFieldValues>;
}
interface IInputRegisterProps<TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> extends IInputProps<TName>, IInputRegisterOnlyProps<TFieldValues, TName> {
}
declare const TextFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ register, options, name, ref, ...rest }: Omit<React__default.InputHTMLAttributes<HTMLInputElement>, "size" | "defaultValue" | "type" | "value" | "children"> & IInputRegisterProps<TFieldValues, TName> & {
    append?: React__default.ReactNode;
    prepend?: React__default.ReactNode;
    type?: string;
    ref?: (input: HTMLInputElement | null) => void;
}) => react_jsx_runtime.JSX.Element;
declare const TextField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ error, className, type, label, size, desc, fieldSetClassName, append, prepend, ...rest }: Omit<React__default.InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "children"> & IInputProps<TName> & {
    onChange: (e: ChangeEvent<HTMLInputElement>) => unknown;
    append?: React__default.ReactNode;
    prepend?: React__default.ReactNode;
    type?: string;
    ref?: ((input: HTMLInputElement | null) => void) | RefObject<HTMLInputElement | null>;
}) => react_jsx_runtime.JSX.Element;
declare const SelectField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ error, className, label, size, desc, fieldSetClassName, append, prepend, children, ...rest }: Omit<React__default.InputHTMLAttributes<HTMLSelectElement>, "size"> & IInputProps<TName> & {
    onChange: (e: ChangeEvent<HTMLSelectElement>) => unknown;
    append?: React__default.ReactNode;
    prepend?: React__default.ReactNode;
    type?: string;
    ref?: ((input: HTMLSelectElement | null) => void) | RefObject<HTMLSelectElement | null>;
}) => react_jsx_runtime.JSX.Element;
declare const ComboBoxField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>, TModel = unknown>({ error, label, desc, fieldSetClassName, ...rest }: ComboBoxProps<TModel> & Omit<IInputProps<TName>, "value">) => react_jsx_runtime.JSX.Element;
declare const ComboBoxFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>, TModel = unknown>({ control, onChange, optionValue, ...rest }: Omit<ComboBoxProps<TModel>, "onChange" | "value"> & IInputProps<TName> & {
    control: Control<TFieldValues>;
    onChange?: (m: TModel | null) => unknown;
    optionValue?: (m: TModel) => number | string;
}) => react_jsx_runtime.JSX.Element;
declare const SelectFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ id, fieldSetClassName, register, name, options, ref, ...rest }: IInputRegisterProps<TFieldValues, TName> & {
    children: React__default.ReactNode;
    ref?: (input: HTMLSelectElement | null) => void;
}) => react_jsx_runtime.JSX.Element;
declare const TextareaFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>(props: IInputRegisterProps<TFieldValues, TName> & {
    maxLength?: number;
}) => react_jsx_runtime.JSX.Element;
declare const RadioBoxField: <T extends string>({ name, options, label, value, onChange, size, radioClassName, labelClassName, }: {
    radioClassName?: string;
    labelClassName?: string;
    size?: "sm" | "xs" | "lg";
    name: string;
    value: T;
    label?: string;
    options: Record<T, string>;
    onChange: (value: T) => void;
}) => react_jsx_runtime.JSX.Element;
declare const IndeterminateCheckbox: ({ checked, className, indeterminate, onChange, disabled, id, ref, }: {
    id?: string;
    onChange?: (e: ChangeEvent<HTMLInputElement>) => unknown;
    checked?: boolean;
    className?: string;
    disabled?: boolean;
    indeterminate?: boolean;
    ref?: (input: HTMLInputElement | null) => void;
}) => react_jsx_runtime.JSX.Element;
type CheckboxFieldProps<TName extends FieldPath<TFieldValues>, TFieldValues extends FieldValues = FieldValues> = Omit<IInputProps<TName>, "required" | "value"> & {
    labelClassName?: string;
    checkbox?: boolean;
    checked?: boolean;
    onChange: (e: ChangeEvent<HTMLInputElement>) => unknown;
    indeterminate?: boolean;
};
declare const CheckboxField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ label, fieldSetClassName, checkbox, className, labelClassName, size, indeterminate, ref, ...props }: {
    ref?: (input: HTMLInputElement | null) => void;
} & CheckboxFieldProps<TName, TFieldValues>) => react_jsx_runtime.JSX.Element;
declare const CheckboxFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ name, disabled, options, register, ...props }: Omit<CheckboxFieldProps<TName, TFieldValues>, "checked" | "onChange"> & IInputRegisterOnlyProps<TFieldValues, TName>) => react_jsx_runtime.JSX.Element;
declare const DateField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ fieldSetClassName, label, error, desc, ...props }: Omit<IInputProps<TName>, "size"> & DateInputProps) => react_jsx_runtime.JSX.Element;
declare const DateFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ control, useDate, onChange, ...props }: Omit<IInputProps<TName>, "size"> & Omit<DateInputProps, "onChange" | "value"> & {
    control: Control<TFieldValues>;
    useDate?: boolean;
    onChange?: (date: Date | string | null) => unknown;
}) => react_jsx_runtime.JSX.Element;
declare const DateRangeField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ fieldSetClassName, label, error, desc, ...props }: Omit<IInputProps<TName>, "size"> & DateRangeInputProps) => react_jsx_runtime.JSX.Element;
declare const ComboBoxPaginatedFromApiFormField: <T extends {
    data: unknown[];
    meta: ResponseMeta;
}, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ optionValue, control, ...props }: Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, "size" | "onChange" | "multiple" | "defaultValue" | "type" | "value" | "children"> & IInputProps<TName> & {
    control: Control<TFieldValues>;
    onChange?: (model: T["data"][number] | null) => void;
} & Omit<SelectPaginatedFromApiProps<T>, "name" | "placeholder" | "value" | "onChange" | "options">) => react_jsx_runtime.JSX.Element;
/**
 * @deprecated
 */
declare const SelectPaginatedFromApiFormField: <T extends {
    data: unknown[];
    meta: ResponseMeta;
}, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ optionValue, control, ...props }: Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, "size" | "onChange" | "multiple" | "defaultValue" | "type" | "value" | "children"> & IInputProps<TName> & {
    control: Control<TFieldValues>;
    onChange?: (model: T["data"][number] | null) => void;
} & Omit<SelectPaginatedFromApiProps<T>, "name" | "placeholder" | "value" | "onChange" | "options">) => react_jsx_runtime.JSX.Element;
declare const ComboBoxFromApiField: <T = unknown, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ label, desc, error, className, fieldSetClassName, ...rest }: IInputProps<TName> & ComboBoxFromApiProps<T>) => react_jsx_runtime.JSX.Element;
/**
 * @deprecated
 */
declare const SelectFromApiField: <T = unknown, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ label, desc, error, className, fieldSetClassName, ...rest }: IInputProps<TName> & ComboBoxFromApiProps<T>) => react_jsx_runtime.JSX.Element;
declare const ComboBoxFromApiFormField: <T = unknown, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ control, onChange, optionValue, ...props }: IInputProps<TName> & Omit<ComboBoxFromApiProps<T>, "onChange" | "value"> & {
    control: Control<TFieldValues>;
    onChange?: (model: T | null) => unknown;
}) => react_jsx_runtime.JSX.Element;
/**
 * @deprecated
 */
declare const SelectFromApiFormField: <T = unknown, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ control, onChange, optionValue, ...props }: IInputProps<TName> & Omit<ComboBoxFromApiProps<T>, "onChange" | "value"> & {
    control: Control<TFieldValues>;
    onChange?: (model: T | null) => unknown;
}) => react_jsx_runtime.JSX.Element;
declare const DateTimeFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ label, desc, control, name, disabled, error, className, fieldSetClassName, useDate, ...props }: IInputProps<TName> & {
    control: Control<TFieldValues>;
    matcher?: Matcher[] | Matcher;
    useDate?: boolean;
} & Omit<DateTimePickerProps, "value" | "onChange">) => react_jsx_runtime.JSX.Element;
declare const TimeFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ label, control, className, ...props }: Omit<TimePickerProps, "onChange" | "value"> & IInputProps<TName> & {
    control: Control<TFieldValues>;
}) => react_jsx_runtime.JSX.Element;
declare const NumberFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ options, control, label, desc, error, className, fieldSetClassName, size, ...props }: Omit<React__default.InputHTMLAttributes<HTMLInputElement>, "size" | "defaultValue" | "type" | "value" | "children"> & IInputProps<TName> & {
    control: Control<TFieldValues>;
    options?: NumericFormatProps;
}) => react_jsx_runtime.JSX.Element;
declare const Label: ({ text, required }: {
    required?: boolean;
    size?: "sm";
    text: React__default.ReactNode;
}) => react_jsx_runtime.JSX.Element;
declare const ComboBoxPaginatedFromApiField: <T extends {
    data: unknown[];
    meta: ResponseMeta;
}>({ label, fieldSetClassName, className, desc, error, ...props }: Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, "size" | "onChange" | "multiple" | "defaultValue" | "type" | "value" | "children"> & IInputProps<any> & Omit<SelectPaginatedFromApiProps<T>, "placeholder">) => react_jsx_runtime.JSX.Element;
/**
 * @deprecated
 */
declare const SelectPaginatedFromApiField: <T extends {
    data: unknown[];
    meta: ResponseMeta;
}>({ label, fieldSetClassName, className, desc, error, ...props }: Omit<React__default.SelectHTMLAttributes<HTMLSelectElement>, "size" | "onChange" | "multiple" | "defaultValue" | "type" | "value" | "children"> & IInputProps<any> & Omit<SelectPaginatedFromApiProps<T>, "placeholder">) => react_jsx_runtime.JSX.Element;
declare const Required: () => react_jsx_runtime.JSX.Element;
declare const SaveButton: ({ isLoading, icon, disabled, className, onClick, size, color, children, type, ...props }: {
    type?: "submit" | "button";
    size?: "sm" | "lg" | "xs";
    color?: "btn-primary" | "btn-secondary" | "btn-warning" | "btn-error" | "btn-success" | "btn-neutral" | "btn-info";
    onClick?: () => unknown;
    className?: string;
    icon?: React__default.ElementType;
    children?: React__default.ReactNode;
    isLoading?: boolean;
    disabled?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const TOOLTIP_PARALLEL_ID = "parallel-tooltip";
type DialogWithBackProps = {
    onClosed?: () => void;
    title?: string;
    className?: string;
    children: React.ReactNode;
    isOpen?: boolean;
    setIsOpen?: (isOpen: boolean) => void;
    dialogButtons?: React.ReactNode;
    returnDefault?: string;
};
declare const ParallelDialog: ({ dialogButtons, title, children, onClosed, className, returnDefault, ...rest }: DialogWithBackProps) => react_jsx_runtime.JSX.Element;
declare const ParallelDialogButtons: ({ children }: {
    children: React.ReactNode;
}) => react_jsx_runtime.JSX.Element;

type Include<T, U> = T extends U ? T : never;
declare const Archive: <T>({ title, yes, no, message, archive, onClose, formatErrors, translateId, dialogButtons, onSuccess, children, }: {
    yes?: string;
    no?: string;
    message?: string;
    title: string;
    archive: () => Promise<T>;
    onClose?: () => void;
    children?: React__default.ReactNode;
    dialogButtons?: React__default.ReactNode;
    formatErrors?: (errors: Include<T, {
        errors: Record<string, string[]>;
    }>) => React__default.ReactNode;
    translateId?: string;
    onSuccess?: () => unknown;
}) => react_jsx_runtime.JSX.Element;
declare const ArchiveButtonWithDialog: <T = unknown>({ title, archive, children, formatErrors, onSuccess, }: {
    children: (onClick: () => void, isLoading: boolean) => React__default.ReactNode;
    title: string;
    archive: () => Promise<T>;
    formatErrors?: (errors: Include<T, {
        errors: Record<string, string[]>;
    }>) => React__default.ReactNode;
    onSuccess?: () => unknown;
}) => react_jsx_runtime.JSX.Element;

/**
 * Displays date with tooltip
 * if includeSeconds is passed, then it will update every:
 *  - second where difference is less than 60 seconds
 *  - 30 seconds where difference is less than an hour
 */
declare const HumanDate: ({ date, from, includeSeconds, tooltipId, disableTooltip, }: {
    disableTooltip?: boolean;
    tooltipId?: string;
    includeSeconds?: boolean;
    from?: Date;
    date: string | Date;
}) => react_jsx_runtime.JSX.Element | null;

declare const TOOLTIP_GLOBAL_ID = "global";
declare const Toaster: ({ className }: {
    className?: string;
}) => react_jsx_runtime.JSX.Element;

declare const DateTime: ({ date, format }: {
    date: string;
    format?: string;
}) => string | null;

declare const TOOLTIP_SIDEBAR_ID = "sidebar";
type MenuItem<T = string> = {
    href: string;
    name: string;
    icon: React__default.ComponentType<{
        className?: string;
    }>;
    /** Short label next to the name, shown in the corner of the icon when the menu is collapsed */
    badge?: string;
    claim?: T[];
};
type MenuItemWithSubmenu<T = string> = Omit<MenuItem<T>, "href"> & {
    href?: string;
    onClick?: () => void;
    items?: MenuItem<T>[] | (() => React__default.ReactNode);
};
declare const SidebarMenu: ({ menu, active, expanded, onClick, }: {
    expanded?: boolean;
    active: (item: MenuItemWithSubmenu) => boolean;
    menu: MenuItemWithSubmenu[];
    onClick?: (e: React__default.MouseEvent<HTMLAnchorElement>) => void;
}) => react_jsx_runtime.JSX.Element;
declare const SidebarLayout: ({ sidebarExpanded, onExpandChanged, sideChildren, children, menuIcon, icon, className, }: {
    onExpandChanged: (expanded: boolean) => void;
    sidebarExpanded?: boolean;
    sideChildren: (expanded: boolean, close: () => void) => React__default.ReactNode;
    menuIcon: (expanded: boolean) => React__default.ReactNode;
    children: React__default.ReactNode;
    icon?: React__default.ReactNode;
    className?: string;
}) => react_jsx_runtime.JSX.Element;

declare const Title: ({ children, outerHeight, truncate, noOverlap, paddingLeft, noBackground, }: {
    truncate?: boolean;
    outerHeight?: string;
    children: React__default.ReactNode;
    paddingLeft?: string;
    noOverlap?: boolean;
    noBackground?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare const FilterNumberRange: ({ filter, fieldsetClassName, from, to, options, onConvertValueSubmit, onCovertFromValue, }: {
    fieldsetClassName?: string;
    filter: string;
    from: string;
    to: string;
    options?: NumericFormatProps$1;
    onConvertValueSubmit: (value: number | null) => string | number;
    onCovertFromValue: (value: number | null) => number;
}) => react_jsx_runtime.JSX.Element;
declare const FilterDate: ({ filter, fieldsetClassName, label, mode, defaultValue, }: {
    mode: "btw" | "gte" | "lte" | ((date: Date | null) => Record<string, string | string[]>);
    fieldsetClassName?: string;
    filter?: string;
    label: string;
    defaultValue?: Date | null;
}) => react_jsx_runtime.JSX.Element;
declare const FilterDateRange: ({ filter, fieldsetClassName, label, required, }: {
    fieldsetClassName?: string;
    filter: string | [string, string];
    label: string;
    required?: boolean;
}) => react_jsx_runtime.JSX.Element;
declare const FilterText: ({ filter, label, fieldsetClassName, isLike, }: {
    fieldsetClassName?: string;
    filter: string;
    label: string;
    isLike?: boolean;
}) => react_jsx_runtime.JSX.Element;
declare const FilterPagination: <T extends {
    data: unknown[];
    meta: ResponseMeta;
}>({ filter, label, queryFn, queryKey, optionLabel, optionValue, groupBy, fieldsetClassName, }: {
    filter: string;
    fieldsetClassName?: string;
    label: string;
    queryKey: ReadonlyArray<unknown>;
    queryFn: (query: Omit<PaginateQuery<unknown>, "sortBy">) => Promise<T>;
    optionLabel: (model: T["data"][number]) => string;
    optionValue?: (model: T["data"][number]) => string | number;
    groupBy?: (model: T["data"][number]) => string;
}) => react_jsx_runtime.JSX.Element;
declare const FilterSelectOptions: ({ filter, label, options, fieldsetClassName, }: {
    fieldsetClassName?: string;
    filter: string;
    label: string;
    options: {
        label: string;
        value: string;
    }[];
}) => react_jsx_runtime.JSX.Element;
declare const FilterOptionsExpandable: ({ filter, label, options, isVisible, }: {
    isVisible: boolean;
    fieldsetClassName?: string;
    filter: string;
    label: string;
    options: {
        label: string;
        value: string;
    }[];
}) => react_jsx_runtime.JSX.Element;
declare const FilterOptions: ({ options, isVisible, }: {
    isVisible: boolean;
    fieldsetClassName?: string;
    options: {
        label: string;
        value: Record<string, string[]>;
    }[];
}) => react_jsx_runtime.JSX.Element | react_jsx_runtime.JSX.Element[];
declare const FilterDateFromTo: ({ filter, fieldsetClassName, from, to, required, }: {
    fieldsetClassName?: string;
    filter: string | [string, string];
    from: string;
    to: string;
    required?: boolean;
}) => react_jsx_runtime.JSX.Element;

declare enum FilterType {
    TEXT = "text",
    BOOLEAN = "boolean",
    PAGINATION = "pagination",
    DATE_RANGE = "date-range",
    NUMBER_RANGE = "number-range",
    OPTIONS = "options"
}
type FilterTextColumn = {
    type: FilterType.TEXT | FilterType.DATE_RANGE | FilterType.BOOLEAN;
    label: string;
};
type FilterNumberRangeColumn = {
    type: FilterType.NUMBER_RANGE;
    label: string;
    options?: NumericFormatProps$1;
};
type FilterOptionsColumn = {
    type: FilterType.OPTIONS;
    options?: Record<string, string>;
};
type FilterPaginationColumn<T extends {
    data: {
        id: number;
    }[];
    meta: ResponseMeta;
}> = {
    type: FilterType.PAGINATION;
    label: string;
    queryKey: ReadonlyArray<unknown>;
    queryFn: (query: PaginateQuery<unknown>) => Promise<T>;
    optionLabel: (model: T["data"][number]) => string;
    idField?: string;
    groupBy?: (model: T["data"][number]) => string;
};
type FilterColumn<T extends {
    data: {
        id: number;
    }[];
    meta: ResponseMeta;
}> = FilterOptionsColumn | FilterTextColumn | FilterNumberRangeColumn | FilterPaginationColumn<T>;
declare const FilterButton: ({ className, filter, onSubmitParams, onParseParams, }: {
    onParseParams?: (params: Record<string, unknown>) => Record<string, unknown>;
    onSubmitParams?: (params: Record<string, unknown>) => Record<string, unknown>;
    filter: Record<string, FilterColumn<any>>;
    className?: string;
}) => react_jsx_runtime.JSX.Element;

/**
 * False during the server render and hydration, true once mounted on the client.
 *
 * Use it to keep client-only state (e.g. a react-query cache that another component already
 * filled) out of the first client render, so it matches the server HTML.
 */
declare const useHydrated: () => boolean;

export { type ActionColumn, AlertErrors, Archive, ArchiveButtonWithDialog, Backdrop, BulkActions, BulkDropDownActions, CheckboxField, CheckboxFormField, type ColumnType, ComboBox, ComboBoxField, ComboBoxFormField, ComboBoxFromApi, ComboBoxFromApiField, ComboBoxFromApiFormField, type ComboBoxFromApiProps, ComboBoxOption, ComboBoxPaginatedFromApi, ComboBoxPaginatedFromApiField, ComboBoxPaginatedFromApiFormField, type ComboBoxProps, ConfirmSave, type DateColumn, DateField, DateFormField, DateInput, type DateInputProps, DateRangeField, DateRangeInput, type DateRangeInputProps, DateTime, DateTimeFormField, DateTimePicker, type DateTimePickerProps, FilterButton, FilterDate, FilterDateFromTo, FilterDateRange, type FilterField, type FilterFields, FilterLink, FilterNumberRange, type FilterOperator, type FilterOperators, FilterOptions, FilterOptionsExpandable, FilterPagination, type FilterPaginationColumn, FilterSelectOptions, FilterText, FilterType, type FunctionColumn, GeneralErrors, GeneralErrorsInToast, HeaderResponsive, HeaderResponsivePaginated, HumanDate, type IInputProps, IndeterminateCheckbox, InputErrors, Label, LoadingComponent, LocalStorage, type MenuItem, type MenuItemWithSubmenu, type MoreActionType, MoreActions, NoCountPagination, NumberFormField, PAGINATED_IGNORE_ROW_CLICK, type PaginateQuery, PaginatedTable, PaginatedTableClient, Pagination, type PaginationSettings, ParallelDialog, ParallelDialogButtons, Popover, PortalSSR, RadioBoxField, Required, type ResponseMeta, SaveButton, ScreenSize, Search, type SearchFilter, type SearchFilterOptions, type SearchOperator, Select, SelectField, SelectFormField, SelectFromApi, SelectFromApiField, SelectFromApiFormField, SelectOption, SelectPaginatedFromApi, SelectPaginatedFromApiField, SelectPaginatedFromApiFormField, type SelectPaginatedFromApiProps, type SelectProps, type ServerError, SideDialog, SidebarLayout, SidebarMenu, type SimpleColumn, type StorageInterface, TOOLTIP_GLOBAL_ID, TOOLTIP_PARALLEL_ID, TOOLTIP_SIDEBAR_ID, TableLink, TextField, TextFormField, TextareaFormField, TimeFormField, TimePicker, type TimePickerProps, Title, Toaster, addServerErrors, getFilterParam, getNextPageParam, getPreviousPageParam, isActionColumn, isFunctionColumn, isParamActive, isServerError, mapToDot, parseSearchFilters, searchFiltersToParams, setPartialParams, useFormSubmit, useHydrated, useScreenSize };
