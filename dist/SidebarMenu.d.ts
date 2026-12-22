import React from "react";
export declare const TOOLTIP_SIDEBAR_ID = "sidebar";
export type MenuItem<T = string> = {
    href: string;
    name: string;
    icon: React.ComponentType<{
        className?: string;
    }>;
    /** Short label next to the name, shown in the corner of the icon when the menu is collapsed */
    badge?: string;
    claim?: T[];
};
export type MenuItemWithSubmenu<T = string> = Omit<MenuItem<T>, "href"> & {
    href?: string;
    onClick?: () => void;
    items?: MenuItem<T>[] | (() => React.ReactNode);
};
export declare const SidebarMenu: ({ menu, active, expanded, onClick, }: {
    expanded?: boolean;
    active: (item: MenuItemWithSubmenu) => boolean;
    menu: MenuItemWithSubmenu[];
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) => import("react/jsx-runtime").JSX.Element;
export declare const SidebarLayout: ({ sidebarExpanded, onExpandChanged, sideChildren, children, menuIcon, icon, className, }: {
    onExpandChanged: (expanded: boolean) => void;
    sidebarExpanded?: boolean;
    sideChildren: (expanded: boolean, close: () => void) => React.ReactNode;
    menuIcon: (expanded: boolean) => React.ReactNode;
    children: React.ReactNode;
    icon?: React.ReactNode;
    className?: string;
}) => import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=SidebarMenu.d.ts.map