import { Control, FieldError, FieldPath, FieldValues, Merge, RegisterOptions, UseFormRegister } from "react-hook-form";
import { DateTimePickerProps } from "./DateTimePicker";
import { DateInputProps, DateRangeInputProps } from "./DateInput";
import { SelectPaginatedFromApiProps } from "./ComboBoxPaginatedFromApi";
import { ResponseMeta } from "../utils/paginate";
import { TimePickerProps } from "./TimePicker";
import { NumericFormatProps } from "react-number-format/types/types";
import React, { ChangeEvent, RefObject } from "react";
import { ComboBoxFromApiProps } from "./ComboBoxFromApi";
import { Matcher } from "react-day-picker";
import { ComboBoxProps } from "./ComboBox";
export interface IInputProps<TName extends FieldPath<FieldValues>> {
    id?: string;
    label: string;
    name: TName;
    error?: FieldError | Merge<FieldError, (FieldError | undefined)[]>;
    required?: boolean;
    className?: string;
    fieldSetClassName?: string;
    disabled?: boolean;
    desc?: React.ReactNode;
    size?: "xs" | "sm" | "lg";
}
interface IInputRegisterOnlyProps<TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> {
    options?: Omit<RegisterOptions<TFieldValues, TName>, "required" | "disabled">;
    register: UseFormRegister<TFieldValues>;
}
interface IInputRegisterProps<TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>> extends IInputProps<TName>, IInputRegisterOnlyProps<TFieldValues, TName> {
}
export declare const TextFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ register, options, name, ref, ...rest }: Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "defaultValue" | "type" | "value" | "children"> & IInputRegisterProps<TFieldValues, TName> & {
    append?: React.ReactNode;
    prepend?: React.ReactNode;
    type?: string;
    ref?: (input: HTMLInputElement | null) => void;
}) => import("react/jsx-runtime").JSX.Element;
export declare const TextField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ error, className, type, label, size, desc, fieldSetClassName, append, prepend, ...rest }: Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type" | "children"> & IInputProps<TName> & {
    onChange: (e: ChangeEvent<HTMLInputElement>) => unknown;
    append?: React.ReactNode;
    prepend?: React.ReactNode;
    type?: string;
    ref?: ((input: HTMLInputElement | null) => void) | RefObject<HTMLInputElement | null>;
}) => import("react/jsx-runtime").JSX.Element;
export declare const SelectField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ error, className, label, size, desc, fieldSetClassName, append, prepend, children, ...rest }: Omit<React.InputHTMLAttributes<HTMLSelectElement>, "size"> & IInputProps<TName> & {
    onChange: (e: ChangeEvent<HTMLSelectElement>) => unknown;
    append?: React.ReactNode;
    prepend?: React.ReactNode;
    type?: string;
    ref?: ((input: HTMLSelectElement | null) => void) | RefObject<HTMLSelectElement | null>;
}) => import("react/jsx-runtime").JSX.Element;
export declare const ComboBoxField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>, TModel = unknown>({ error, label, desc, fieldSetClassName, ...rest }: ComboBoxProps<TModel> & Omit<IInputProps<TName>, "value">) => import("react/jsx-runtime").JSX.Element;
export declare const ComboBoxFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>, TModel = unknown>({ control, onChange, optionValue, ...rest }: Omit<ComboBoxProps<TModel>, "onChange" | "value"> & IInputProps<TName> & {
    control: Control<TFieldValues>;
    onChange?: (m: TModel | null) => unknown;
    optionValue?: (m: TModel) => number | string;
}) => import("react/jsx-runtime").JSX.Element;
export declare const SelectFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ id, fieldSetClassName, register, name, options, ref, ...rest }: IInputRegisterProps<TFieldValues, TName> & {
    children: React.ReactNode;
    ref?: (input: HTMLSelectElement | null) => void;
}) => import("react/jsx-runtime").JSX.Element;
export declare const TextareaFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>(props: IInputRegisterProps<TFieldValues, TName> & {
    maxLength?: number;
}) => import("react/jsx-runtime").JSX.Element;
export declare const RadioBoxField: <T extends string>({ name, options, label, value, onChange, size, radioClassName, labelClassName, }: {
    radioClassName?: string;
    labelClassName?: string;
    size?: "sm" | "xs" | "lg";
    name: string;
    value: T;
    label?: string;
    options: Record<T, string>;
    onChange: (value: T) => void;
}) => import("react/jsx-runtime").JSX.Element;
export declare const IndeterminateCheckbox: ({ checked, className, indeterminate, onChange, disabled, id, ref, }: {
    id?: string;
    onChange?: (e: ChangeEvent<HTMLInputElement>) => unknown;
    checked?: boolean;
    className?: string;
    disabled?: boolean;
    indeterminate?: boolean;
    ref?: (input: HTMLInputElement | null) => void;
}) => import("react/jsx-runtime").JSX.Element;
type CheckboxFieldProps<TName extends FieldPath<TFieldValues>, TFieldValues extends FieldValues = FieldValues> = Omit<IInputProps<TName>, "required" | "value"> & {
    labelClassName?: string;
    checkbox?: boolean;
    checked?: boolean;
    onChange: (e: ChangeEvent<HTMLInputElement>) => unknown;
    indeterminate?: boolean;
};
export declare const CheckboxField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ label, fieldSetClassName, checkbox, className, labelClassName, size, indeterminate, ref, ...props }: {
    ref?: (input: HTMLInputElement | null) => void;
} & CheckboxFieldProps<TName, TFieldValues>) => import("react/jsx-runtime").JSX.Element;
export declare const CheckboxFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ name, disabled, options, register, ...props }: Omit<CheckboxFieldProps<TName, TFieldValues>, "checked" | "onChange"> & IInputRegisterOnlyProps<TFieldValues, TName>) => import("react/jsx-runtime").JSX.Element;
export declare const DateField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ fieldSetClassName, label, error, desc, ...props }: Omit<IInputProps<TName>, "size"> & DateInputProps) => import("react/jsx-runtime").JSX.Element;
export declare const DateFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ control, useDate, onChange, ...props }: Omit<IInputProps<TName>, "size"> & Omit<DateInputProps, "onChange" | "value"> & {
    control: Control<TFieldValues>;
    useDate?: boolean;
    onChange?: (date: Date | string | null) => unknown;
}) => import("react/jsx-runtime").JSX.Element;
export declare const DateRangeField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ fieldSetClassName, label, error, desc, ...props }: Omit<IInputProps<TName>, "size"> & DateRangeInputProps) => import("react/jsx-runtime").JSX.Element;
export declare const ComboBoxPaginatedFromApiFormField: <T extends {
    data: unknown[];
    meta: ResponseMeta;
}, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ optionValue, control, ...props }: Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size" | "onChange" | "multiple" | "defaultValue" | "type" | "value" | "children"> & IInputProps<TName> & {
    control: Control<TFieldValues>;
    onChange?: (model: T["data"][number] | null) => void;
} & Omit<SelectPaginatedFromApiProps<T>, "name" | "placeholder" | "value" | "onChange" | "options">) => import("react/jsx-runtime").JSX.Element;
/**
 * @deprecated
 */
export declare const SelectPaginatedFromApiFormField: <T extends {
    data: unknown[];
    meta: ResponseMeta;
}, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ optionValue, control, ...props }: Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size" | "onChange" | "multiple" | "defaultValue" | "type" | "value" | "children"> & IInputProps<TName> & {
    control: Control<TFieldValues>;
    onChange?: (model: T["data"][number] | null) => void;
} & Omit<SelectPaginatedFromApiProps<T>, "name" | "placeholder" | "value" | "onChange" | "options">) => import("react/jsx-runtime").JSX.Element;
export declare const ComboBoxFromApiField: <T = unknown, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ label, desc, error, className, fieldSetClassName, ...rest }: IInputProps<TName> & ComboBoxFromApiProps<T>) => import("react/jsx-runtime").JSX.Element;
/**
 * @deprecated
 */
export declare const SelectFromApiField: <T = unknown, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ label, desc, error, className, fieldSetClassName, ...rest }: IInputProps<TName> & ComboBoxFromApiProps<T>) => import("react/jsx-runtime").JSX.Element;
export declare const ComboBoxFromApiFormField: <T = unknown, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ control, onChange, optionValue, ...props }: IInputProps<TName> & Omit<ComboBoxFromApiProps<T>, "onChange" | "value"> & {
    control: Control<TFieldValues>;
    onChange?: (model: T | null) => unknown;
}) => import("react/jsx-runtime").JSX.Element;
/**
 * @deprecated
 */
export declare const SelectFromApiFormField: <T = unknown, TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ control, onChange, optionValue, ...props }: IInputProps<TName> & Omit<ComboBoxFromApiProps<T>, "onChange" | "value"> & {
    control: Control<TFieldValues>;
    onChange?: (model: T | null) => unknown;
}) => import("react/jsx-runtime").JSX.Element;
export declare const DateTimeFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ label, desc, control, name, disabled, error, className, fieldSetClassName, useDate, ...props }: IInputProps<TName> & {
    control: Control<TFieldValues>;
    matcher?: Matcher[] | Matcher;
    useDate?: boolean;
} & Omit<DateTimePickerProps, "value" | "onChange">) => import("react/jsx-runtime").JSX.Element;
export declare const TimeFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ label, control, className, ...props }: Omit<TimePickerProps, "onChange" | "value"> & IInputProps<TName> & {
    control: Control<TFieldValues>;
}) => import("react/jsx-runtime").JSX.Element;
export declare const NumberFormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ options, control, label, desc, error, className, fieldSetClassName, size, ...props }: Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "defaultValue" | "type" | "value" | "children"> & IInputProps<TName> & {
    control: Control<TFieldValues>;
    options?: NumericFormatProps;
}) => import("react/jsx-runtime").JSX.Element;
export declare const Label: ({ text, required }: {
    required?: boolean;
    size?: "sm";
    text: React.ReactNode;
}) => import("react/jsx-runtime").JSX.Element;
export declare const ComboBoxPaginatedFromApiField: <T extends {
    data: unknown[];
    meta: ResponseMeta;
}>({ label, fieldSetClassName, className, desc, error, ...props }: Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size" | "onChange" | "multiple" | "defaultValue" | "type" | "value" | "children"> & IInputProps<any> & Omit<SelectPaginatedFromApiProps<T>, "placeholder">) => import("react/jsx-runtime").JSX.Element;
/**
 * @deprecated
 */
export declare const SelectPaginatedFromApiField: <T extends {
    data: unknown[];
    meta: ResponseMeta;
}>({ label, fieldSetClassName, className, desc, error, ...props }: Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size" | "onChange" | "multiple" | "defaultValue" | "type" | "value" | "children"> & IInputProps<any> & Omit<SelectPaginatedFromApiProps<T>, "placeholder">) => import("react/jsx-runtime").JSX.Element;
export declare const Required: () => import("react/jsx-runtime").JSX.Element;
export declare const SaveButton: ({ isLoading, icon, disabled, className, onClick, size, color, children, type, ...props }: {
    type?: "submit" | "button";
    size?: "sm" | "lg" | "xs";
    color?: "btn-primary" | "btn-secondary" | "btn-warning" | "btn-error" | "btn-success" | "btn-neutral" | "btn-info";
    onClick?: () => unknown;
    className?: string;
    icon?: React.ElementType;
    children?: React.ReactNode;
    isLoading?: boolean;
    disabled?: boolean;
}) => import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=Input.d.ts.map