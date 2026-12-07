import { MoreActionType } from "./MoreAction";
import React, { type ReactNode } from "react";
import { PaginationSettings, StorageInterface } from "./StorageInterface";
import { ResponseMeta } from "../utils/paginate";
import { FilterFields } from "./Search";
export type ActionColumn<TModel> = {
    type: "actions";
    actions: (model: TModel) => MoreActionType[];
    className?: string;
    hiddenByDefault?: boolean;
};
export type SimpleColumn<TModel> = {
    name: keyof TModel;
    title: string;
    truncate?: number;
    type?: "code";
    pin?: true;
    translate?: string;
    className?: string;
    hiddenByDefault?: boolean;
};
export type DateColumn<TModel> = {
    name: keyof TModel;
    type: "date";
    format?: string;
    title: string;
    pin?: true;
    className?: string;
    hiddenByDefault?: boolean;
};
export type FunctionColumn<TModel> = {
    name: string;
    body: (data: TModel) => string | number | ReactNode;
    title: string;
    pin?: true;
    className?: string;
    hiddenByDefault?: boolean;
};
export type ColumnType<TModel> = SimpleColumn<TModel> | FunctionColumn<TModel> | ActionColumn<TModel> | DateColumn<TModel>;
export declare const isActionColumn: <TModel = any>(column: ColumnType<TModel>) => column is ActionColumn<TModel>;
export declare const isFunctionColumn: <TModel = any>(column: ColumnType<TModel>) => column is FunctionColumn<TModel>;
export declare const PaginatedTable: <TModel extends {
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
        render: (firstOfAGroup: TModel["data"], columnLength: number) => React.ReactNode;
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
}) => import("react/jsx-runtime").JSX.Element;
export declare const PAGINATED_IGNORE_ROW_CLICK = "action-cell";
export declare const TableLink: ({ href, children, className, isLink, ...rest }: {
    className?: string;
    href: string;
    children: ReactNode;
    isLink?: boolean;
}) => string | number | bigint | boolean | import("react/jsx-runtime").JSX.Element | Iterable<React.ReactNode> | Promise<string | number | bigint | boolean | React.ReactPortal | React.ReactElement<unknown, string | React.JSXElementConstructor<any>> | Iterable<React.ReactNode> | null | undefined> | null | undefined;
export declare const FilterLink: ({ children, className, params, href, }: {
    className: string;
    children?: string;
    params: Record<string, string | number>;
    href?: string;
}) => import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=PaginatedTable.d.ts.map