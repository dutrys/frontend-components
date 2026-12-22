'use client';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import * as React from 'react';
import React__default, { useState, useRef, useEffect, useMemo, createContext, useContext, Fragment as Fragment$1, useSyncExternalStore, useCallback, useId } from 'react';
import { useFloating, offset, flip, shift, arrow, autoUpdate, useFocus, useHover, safePolygon, useClick, useDismiss, useInteractions, FloatingPortal, FloatingArrow, size } from '@floating-ui/react';
import cx from 'classnames';
import { XMarkIcon, ExclamationTriangleIcon, CheckCircleIcon, ExclamationCircleIcon, ChevronDownIcon, EllipsisHorizontalIcon, CheckIcon, Cog6ToothIcon, AdjustmentsHorizontalIcon, ClockIcon, CalendarIcon, ChevronUpDownIcon, FunnelIcon, MagnifyingGlassIcon, PlusIcon, RectangleStackIcon, QueueListIcon, ChevronUpIcon, ChevronDoubleLeftIcon, ChevronDoubleRightIcon, ChevronDoubleDownIcon } from '@heroicons/react/24/outline';
import { Tooltip } from 'react-tooltip';
import { motion } from 'motion/react';
import { useParams, useRouter, useSearchParams, usePathname } from 'next/navigation';
import Link$1 from 'next/link';
import { EllipsisVerticalIcon, ArrowsUpDownIcon } from '@heroicons/react/16/solid';
import { useRouter as useRouter$1 } from 'next-nprogress-bar';
import toast, { useToasterStore, Toaster as Toaster$1, resolveValue } from 'react-hot-toast';
import { useTranslations } from 'next-intl';
import { ChevronLeftIcon, ChevronRightIcon, FunnelIcon as FunnelIcon$1 } from '@heroicons/react/24/solid';
import { Reorder, useMotionValue, useDragControls, animate, motion as motion$1 } from 'framer-motion';
import { captureException } from '@sentry/nextjs';
import { useForm, Controller, useWatch, Watch } from 'react-hook-form';
import { createPortal } from 'react-dom';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { format, isSameDay, isSameHour, parse, isValid, subDays, startOfMonth, subMonths, endOfMonth, startOfWeek, subWeeks, endOfWeek, parseJSON, differenceInSeconds, formatDistance, differenceInMinutes, differenceInDays, startOfDay, endOfDay } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import { lt, enGB } from 'react-day-picker/locale';
import { FocusTrap, FocusTrapFeatures, Portal, Combobox, ComboboxInput, ComboboxButton, Transition, ComboboxOptions, ComboboxOption } from '@headlessui/react';
import { useInView } from 'react-intersection-observer';
import 'date-fns-tz';
import { NumericFormat } from 'react-number-format';
import { CheckIcon as CheckIcon$1 } from '@heroicons/react/20/solid';
import { lt as lt$1 } from 'date-fns/locale';

const LoadingComponent = ({ style, className, loadingClassName, size, }) => (jsx("div", { className: `flex justify-center ${className ?? ""}`, style: style, children: jsx("span", { className: `${loadingClassName ?? "text-primary"} loading loading-spinner ${size ?? ""}` }) }));

const Popover = ({ title, children, popoverClassName, onShow, open: openProp, showOnHover = true, showOnClick = false, showOnFocus = false, backgroundColor = "bg-slate-800", borderColor, disabled, placement, arrowSize, }) => {
    const [isOpen, setIsOpen] = useState(openProp || false);
    const arrowRef = useRef(null);
    const { refs, floatingStyles, context } = useFloating({
        placement: placement ?? "bottom-start",
        open: isOpen,
        onOpenChange: (open) => {
            onShow?.(open);
            setIsOpen(open);
        },
        whileElementsMounted: autoUpdate,
        middleware: [offset(10), flip({ padding: 10 }), shift({ padding: 10 }), arrow({ element: arrowRef, padding: 10 })],
    });
    useEffect(() => {
        if (typeof openProp !== "undefined") {
            setIsOpen(openProp);
        }
    }, [openProp, setIsOpen]);
    const focus = useFocus(context, { enabled: showOnFocus });
    const hover = useHover(context, { enabled: showOnHover, handleClose: safePolygon() });
    const click = useClick(context, { enabled: showOnClick, keyboardHandlers: false });
    const dismiss = useDismiss(context, { escapeKey: false, bubbles: true, outsidePress: true });
    const { getReferenceProps, getFloatingProps } = useInteractions([dismiss, hover, click, focus]);
    if (disabled) {
        return title(null, {}, false);
    }
    let opacity = 100;
    const opacityString = backgroundColor.match(/\/(\d+)$/);
    if (opacityString) {
        opacity = parseInt(opacityString[1], 10) ?? 100;
    }
    return (jsxs(Fragment, { children: [title(refs.setReference, getReferenceProps(), isOpen), isOpen && (jsx(FloatingPortal, { children: jsxs("div", { ref: refs.setFloating, style: { ...floatingStyles, zIndex: 1100 }, ...getFloatingProps(), className: cx("popover rounded-box shadow-lg shadow-base-content/50", popoverClassName, backgroundColor, borderColor, { border: borderColor }), children: [jsx(FloatingArrow, { fill: `var(--color-${backgroundColor.replace("bg-", "").replace(/\/\d+$/, "")})`, strokeWidth: borderColor ? 1 : 0, opacity: opacity / 100, stroke: borderColor ? `var(--color-${borderColor.replace("border-", "")})` : undefined, context: context, ref: arrowRef, width: arrowSize?.width, height: arrowSize?.height }), typeof children === "function" ? children(() => context.onOpenChange(false)) : children] }) }))] }));
};

const Link = (props) => {
    const params = useParams();
    return jsx(Link$1, { prefetch: false, ...props, href: addLocale(props.href, params.locale) });
};
const isUrl = (link) => typeof link === "object" && "href" in link && !!link.href;
const addLocale = (link, locale) => {
    const href = isUrl(link) ? link.href : link;
    if (typeof href === "string" && !/^\/api\//.test(href) && !/^\/(lt|en)\//.test(href) && href.startsWith("/")) {
        return `/${locale || "lt"}${href}`;
    }
    return link;
};

const PADDING_CLASS_RE = /^(?:[\w-]+:)*!?p-(?:\d+(?:\.\d+)?|px|\[[^\]]+\])$/;
const hasPaddingClass = (className) => (className ?? "")
    .split(/\s+/)
    .filter(Boolean)
    .some((cls) => PADDING_CLASS_RE.test(cls));

const TOOLTIP_PARALLEL_ID = "parallel-tooltip";
const ParallelDialog = ({ dialogButtons, title, children, onClosed, className, returnDefault, ...rest }) => {
    const router = useRouter();
    const closeModal = () => {
        onClosed?.();
        if (history.length > 2) {
            router.back();
            return;
        }
        if (returnDefault) {
            router.replace(addLocale(returnDefault));
        }
    };
    return (jsxs("dialog", { "data-testid": "modal-dialog", open: true, className: "modal modal-bottom modal-middle overflow-y-auto z-1100", ...rest, children: [jsxs("div", { className: cx("modal-box max-h-none overflow-y-visible rounded-field my-4 relative", className, {
                    "p-4": !hasPaddingClass(className),
                }), onKeyDown: (e) => e.key === "Escape" && closeModal(), children: [jsx(Tooltip, { id: TOOLTIP_PARALLEL_ID, place: "top" }), title ? (jsxs("div", { className: "flex gap-2 mb-4", children: [jsx("h3", { className: "grow shrink truncate font-bold text-lg mt-0.5", tabIndex: -1, children: title }), dialogButtons, jsx("button", { type: "button", className: "btn btn-circle btn-sm", onClick: closeModal, children: jsx(XMarkIcon, { className: "size-4" }) })] })) : (jsxs("div", { className: "absolute right-4 top-4 flex gap-2 z-1101", children: [dialogButtons, jsx("a", { href: "#", className: "btn btn-circle btn-sm", onClick: closeModal, children: jsx(XMarkIcon, { className: "size-4" }) })] })), children] }), jsx("form", { method: "dialog", onSubmit: (e) => {
                    e.preventDefault();
                    closeModal();
                }, className: "modal-backdrop", children: jsx("button", { children: "close" }) })] }));
};
const ParallelDialogButtons = ({ children }) => (jsx("div", { className: "p-4 -mx-4 mt-4 -mb-4 bg-base-200 rounded-b-field flex gap-4 justify-end", children: children }));

const Backdrop = ({ children, onClick, className = "z-1099", }) => (jsx("div", { className: `fixed inset-0 bg-black/50 bg-opacity-25 ${className}`, onClick: (e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick?.();
    }, children: children }));
const SideDialog = ({ dialogButtons, title, index = 0, disableBackdrop, children, onClosed, className, returnDefault, buttons, widthClassName = "", ...rest }) => {
    const closeModal = () => {
        onClosed?.();
        if (typeof returnDefault === "function") {
            returnDefault();
        }
        else {
            if (history.length > 3) {
                history.back();
            }
        }
    };
    return (jsxs(Fragment, { children: [!disableBackdrop && (jsx(motion.div, { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "fixed top-0 right-0 h-full w-full z-1002", children: jsx(Backdrop, { className: "z-1001", onClick: closeModal }) }, "backdrop")), jsx(motion.div, { initial: { x: "100%", opacity: 0 }, animate: { x: "0%", opacity: 1 }, exit: { x: "100%", opacity: 0 }, transition: { type: "spring", mass: 0.4, stiffness: 250, damping: 28 }, className: "fixed top-0 right-0 h-full w-full z-1002", onClick: (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    closeModal();
                }, children: jsx("dialog", { "data-index": index, onClick: closeModal, "data-testid": "side-dialog", style: { left: "unset", right: 0, zIndex: 1099 + index, paddingLeft: index * Math.max(50 - index, 10) }, className: cx("h-screen bg-transparent", widthClassName), open: true, ...rest, children: jsxs("div", { onClick: (e) => e.stopPropagation(), className: cx("border-l border-gray-400 drop-shadow-xl relative w-full h-full", className, {
                            "bg-base-200": !className?.includes("bg-"),
                        }), onKeyDown: (e) => e.key === "Escape" && closeModal(), children: [jsx(Tooltip, { id: TOOLTIP_PARALLEL_ID, place: "top" }), jsxs("div", { className: "flex flex-col h-full overflow-y-auto", children: [title ? (jsxs("div", { className: "flex gap-2 m-4", children: [jsx("h3", { className: "grow shrink truncate font-bold text-lg mt-0.5", tabIndex: -1, children: title }), dialogButtons, jsx("button", { type: "button", className: "btn btn-neutral btn-circle btn-sm", onClick: closeModal, children: jsx(XMarkIcon, { className: "size-4" }) })] })) : (jsxs("div", { className: "absolute right-4 top-4 flex gap-2 z-1101", children: [dialogButtons, jsx("button", { type: "button", className: "btn btn-neutral btn-circle btn-sm", onClick: closeModal, children: jsx(XMarkIcon, { className: "size-4" }) })] })), children, buttons && (jsx("div", { className: "sticky z-10 bottom-0 px-4 py-4 flex gap-2 justify-center", children: typeof buttons === "function" ? buttons(closeModal) : buttons }))] })] }) }) }, "modal-dialog-" + index)] }));
};

class ScreenSize {
    static none = 0;
    static xs = 1;
    static sm = 2;
    static md = 3;
    static lg = 4;
    static xl = 5;
}
const useScreenSize = () => {
    const [screenSize, setScreenSize] = useState(ScreenSize.none);
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 640) {
                setScreenSize(ScreenSize.xs);
            }
            else if (window.innerWidth >= 640 && window.innerWidth < 768) {
                setScreenSize(ScreenSize.sm);
            }
            else if (window.innerWidth >= 768 && window.innerWidth < 1024) {
                setScreenSize(ScreenSize.md);
            }
            else if (window.innerWidth >= 1024 && window.innerWidth < 1280) {
                setScreenSize(ScreenSize.lg);
            }
            else {
                setScreenSize(ScreenSize.xl);
            }
        };
        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, []);
    return screenSize;
};

const options = {
    loading: {
        classNames: "bg-blue-100 dark:text-blue-200 text-blue-500 dark:bg-blue-800",
        icon: jsx("span", { className: "loading loading-infinity loading-xs" }),
    },
    error: {
        classNames: "bg-red-100 dark:text-red-200 text-red-500 dark:bg-red-800",
        icon: jsx(ExclamationCircleIcon, { width: 15 }),
    },
    success: {
        classNames: "bg-green-100 dark:text-green-200 text-green-500 dark:bg-green-800",
        icon: jsx(CheckCircleIcon, { width: 15 }),
    },
    warn: {
        classNames: "bg-orange-100 dark:text-orange-200 text-orange-500 dark:bg-orange-800",
        icon: jsx(ExclamationTriangleIcon, { width: 15 }),
    },
};
const TOOLTIP_GLOBAL_ID = "global";
const Toaster = ({ className }) => {
    const { toasts } = useToasterStore();
    // Enforce Limit (1 toast)
    React.useEffect(() => {
        toasts
            .filter((t) => t.visible)
            .filter((_, i) => i >= 1)
            .forEach((t) => toast.dismiss(t.id));
    }, [toasts]);
    return (jsxs(Fragment, { children: [jsx(Tooltip, { id: TOOLTIP_GLOBAL_ID, className: cx("text-xs!", className), place: "top" }), jsx(Toaster$1, { position: "top-center", children: (t) => {
                    const type = options[t.type] || options.success;
                    return (jsxs("div", { "data-testid": "toast", onClick: () => toast.remove(t.id), className: "cursor-pointer flex items-center w-full max-w-xs p-4 mb-4 text-gray-500 bg-white rounded-lg shadow-sm dark:text-gray-400 dark:bg-gray-800", role: "alert", children: [t.icon ? (t.icon) : (jsxs("div", { className: `inline-flex items-center justify-center shrink-0 w-8 h-8 rounded-lg ${type.classNames} ${t.className}`, children: [type.icon, jsx("span", { className: "sr-only", children: t.type })] })), jsx("div", { className: "ml-3 text-sm font-normal sentry-unmask", children: resolveValue(t.message, t) })] }));
                } })] }));
};

const MoreActions = ({ itemClassName = "btn-ghost", rootClassName, actions, }) => {
    const screenSize = useScreenSize();
    if (actions.filter((a) => !a.hidden).length === 0) {
        return null;
    }
    const enable = screenSize === ScreenSize.none || screenSize > ScreenSize.xs;
    const { menuActions, buttonActions } = useMemo(() => {
        let menuActions = actions.filter((a) => enable ? !a.hidden && !a.enableWhenSpaceIsAvailable : !a.hidden);
        const buttonActions = [];
        if (enable) {
            buttonActions.push(...actions.filter((a) => !a.hidden && a.enableWhenSpaceIsAvailable));
        }
        if (menuActions.length === 1) {
            buttonActions.push(menuActions[0]);
            menuActions = [];
        }
        return { buttonActions, menuActions };
    }, [actions, enable]);
    return (jsxs("div", { className: cx("flex more-actions items-center gap-0.5", rootClassName), children: [buttonActions.map((a) => (jsx(Action, { className: itemClassName, enable: true, action: a, close: () => { } }, a.label))), menuActions.length > 0 && (jsx(Popover, { showOnClick: true, title: (ref, props, open) => (jsx("button", { className: cx("btn btn-xs md:btn-xs", itemClassName, { "btn-active": open }), ref: ref, ...props, children: jsx(EllipsisVerticalIcon, { className: "size-4" }) })), children: (close) => (jsx("div", { "data-theme": "dim", style: { background: "transparent" }, children: jsx("ul", { className: "menu menu-sm p-1 p-0", children: menuActions.map((a, i) => (jsx("li", { className: a.disabled ? "menu-disabled" : undefined, children: jsx(Action, { action: a, close: close }) }, i))) }) })) }))] }));
};
const Action = ({ className, action: a, close, enable, }) => {
    const router = useRouter$1();
    const [isLoading, setIsLoading] = useState(false);
    const Icon = isLoading ? LoadingComponent : a.icon;
    const searchParams = useSearchParams();
    if (!a.onClick) {
        if (!a.href) {
            throw new Error("href or onClick is required");
        }
        let href = addLocale(a.href);
        if (!href.includes("?")) {
            href += `?${searchParams.toString()}`;
        }
        if (enable) {
            return (jsx(Link, { "data-testid": a.testId, "data-disable-nprogress": a.disableNProgress, className: cx("btn btn-xs md:btn-xs", className, { "btn-disabled": a.disabled }), href: href, onClick: () => !a.disabled && close(), "data-tooltip-id": TOOLTIP_GLOBAL_ID, "data-tooltip-content": a.label, prefetch: false, children: Icon ? jsx(Icon, { className: "size-4" }) : a.label }));
        }
        return (jsxs(Link, { "data-testid": a.testId, "data-disable-nprogress": a.disableNProgress, className: className, href: href, onClick: () => close(), prefetch: false, children: [Icon && jsx(Icon, { className: "size-4" }), a.label] }));
    }
    return (jsxs("a", { "data-testid": a.testId, className: enable ? cx("btn btn-xs md:btn-xs", className, { "btn-disabled": a.disabled }) : undefined, onClick: (e) => {
            e.preventDefault();
            if (a.disabled) {
                return;
            }
            setIsLoading(true);
            a.onClick()
                .then((result) => {
                if (typeof result === "string") {
                    let href = addLocale(result);
                    if (!href.includes("?")) {
                        href += `?${searchParams.toString()}`;
                    }
                    router.push(href);
                }
                close();
            })
                .finally(() => setIsLoading(false));
        }, children: [Icon && jsx(Icon, { className: "size-4" }), !enable && a.label] }));
};

var styles$6 = {"menu":"BulkActions-module_menu__m9kWg"};

const BulkActions = ({ bulkActions, disabled, }) => {
    const t = useTranslations();
    if (disabled) {
        return (jsxs("button", { disabled: true, className: "btn btn-xs btn-primary uppercase", children: [t("pagination.bulkActions"), " ", jsx(ChevronDownIcon, { className: "size-4" })] }));
    }
    return (jsx(Popover, { disabled: disabled, showOnClick: true, backgroundColor: "bg-primary", borderColor: "border-primary", title: (ref, props) => (jsxs("button", { disabled: disabled, ref: ref, ...props, className: "btn btn-xs btn-primary uppercase", children: [t("pagination.bulkActions"), " ", jsx(ChevronDownIcon, { className: "size-4" })] })), children: (close) => (jsx("ul", { className: cx("menu menu-sm p-1", styles$6.menu), children: jsx(BulkDropDownActions, { bulkActions: bulkActions.map((b) => ({
                    ...b,
                    onSelect: async () => {
                        close();
                        return b.onSelect();
                    },
                })) }) })) }));
};
const BulkDropDownActions = ({ bulkActions, disabled, }) => bulkActions.map((bulkAction, i) => (jsx("li", { children: jsx("button", { type: "button", disabled: disabled, onClick: () => bulkAction.onSelect(), children: bulkAction.children }) }, i)));

const MORE_WIDTH = 40;
const HeaderResponsive = ({ renderVisible, renderDropdown, heightClassName, elements, }) => {
    const [showItems, setShowItems] = useState(elements.length);
    const [elWidth, setElWidth] = useState();
    const bar = useRef(null);
    const cont = useRef(null);
    useEffect(() => {
        if (bar.current && !elWidth) {
            const navItems = Array.from(bar.current.getElementsByClassName("item"));
            setElWidth(navItems.map((nav) => nav.offsetWidth));
        }
    }, [bar, elWidth]);
    useEffect(() => {
        if (!cont.current || !elWidth) {
            return;
        }
        cont.current.style.maxWidth = `${elWidth.reduce((curr, acc) => acc + curr, 0)}px`;
        window.dispatchEvent(new Event("resize"));
    }, [cont, elWidth]);
    useEffect(() => {
        const checkNavbarWidth = () => {
            if (!elWidth || !bar.current) {
                return;
            }
            const currentWidth = bar.current.offsetWidth;
            let navItemsWidth = 0;
            for (let i = 0; i < elWidth.length; i++) {
                navItemsWidth += elWidth[i];
                if (navItemsWidth > currentWidth) {
                    setShowItems(i);
                    return;
                }
            }
            setShowItems(elWidth.length);
        };
        checkNavbarWidth();
        window.addEventListener("resize", checkNavbarWidth);
        return () => {
            window.removeEventListener("resize", checkNavbarWidth);
        };
    }, [showItems, bar, elWidth]);
    return (jsxs(Fragment, { children: [jsx("div", { className: "overflow-hidden grow", style: { overflow: "hidden" }, ref: cont, children: jsx("div", { ref: bar, className: "flex overflow-hidden", children: jsx("div", { className: `${heightClassName || ""} w-full`, children: jsx("ul", { className: `flex flex-nowrap shrink justify-end flex-row ${heightClassName || ""} items-center`, children: elements.map((elementCollection, i) => (jsx("li", { className: `item pr-2 shrink-0 flex-nowrap flex flex-row ${i >= showItems ? "hidden" : ""}`, children: renderVisible(elementCollection, i) }, i))) }) }) }) }), showItems < elements.length && (jsx("div", { style: { width: MORE_WIDTH }, className: "pr-2", children: jsx(Popover, { showOnClick: true, showOnHover: false, borderColor: "border-base-300", backgroundColor: "bg-base-200", title: (ref, props) => (jsx("a", { tabIndex: 0, ref: ref, ...props, role: "button", className: "btn btn-xs w-full", children: jsx(EllipsisHorizontalIcon, { className: "h-3 w-3" }) })), children: (closeFn) => (jsx("div", { className: "max-h-96 overflow-y-auto py-2", children: jsx("ul", { tabIndex: 0, className: "menu menu-sm px-1 py-0", children: [...elements].splice(showItems).map((e, i) => renderDropdown(e, i, closeFn)) }) })) }) }))] }));
};

const getPreviousPageParam = (page) => !page?.meta || page?.meta?.currentPage === 1 ? undefined : page.meta.currentPage - 1;
const getNextPageParam = (page) => !page?.meta || page?.meta?.currentPage >= page.meta?.totalPages ? undefined : page.meta.currentPage + 1;
/** Reads a filter from the url, both as `filter.key[]` (written by Search, FilterButton) and `filter.key` */
const getFilterParam = (searchParams, filter) => searchParams?.get(`filter.${filter}[]`) ?? searchParams?.get(`filter.${filter}`) ?? null;
const setPartialParams = (partialParams, searchParams) => {
    const params = new URLSearchParams(Array.from(searchParams?.entries() || []));
    Object.keys(partialParams).forEach((key) => {
        const value = partialParams[key];
        if (value === "" || !value) {
            params.delete(key);
            params.delete(`${key}[]`);
        }
        else if (Array.isArray(value)) {
            params.delete(key);
            params.delete(`${key}[]`);
            for (const item of value) {
                params.append(`${key}[]`, item);
            }
        }
        else {
            params.delete(`${key}[]`);
            params.set(key, typeof value === "number" ? value.toString() : value);
        }
    });
    return `?${params}`;
};
const isParamActive = (link, searchParams) => {
    for (const key of Object.keys(link)) {
        if (link[key] === "" && !searchParams.has(key)) {
            continue;
        }
        if (Array.isArray(link[key])) {
            if (!link[key].every((item) => searchParams.getAll(`${key}[]`).includes(item))) {
                return false;
            }
        }
        else if (link[key] !== (searchParams.get(key) ?? searchParams.get(`${key}[]`))) {
            return false;
        }
    }
    return true;
};

const Pagination = ({ page, visiblePages, onClick, size, className = "py-2", }) => {
    const searchParams = useSearchParams();
    let minPage = Math.max(1, page.currentPage - Math.floor(visiblePages / 2));
    const maxPage = Math.min(page.totalPages, minPage + visiblePages - 1);
    const pageNumbers = [];
    if (maxPage - minPage + 1 < visiblePages) {
        minPage = Math.max(1, maxPage - visiblePages + 1);
    }
    for (let i = minPage; i <= maxPage; i++) {
        pageNumbers.push(onClick ? (jsx("button", { className: cx("btn uppercase join-item", {
                "btn-active": i === page.currentPage,
                "btn-xs": size === "xs",
                "btn-sm": size === "sm",
            }), onClick: (e) => {
                e.preventDefault();
                onClick(i);
            }, children: i }, i)) : (jsx(Link, { prefetch: false, className: cx("btn uppercase join-item", {
                "btn-active": i === page.currentPage,
                "btn-xs": size === "xs",
                "btn-sm": size === "sm",
            }), href: setPartialParams({ page: `${i}` }, searchParams), children: i }, i)));
    }
    return jsx("div", { className: cx("join mx-auto", className), children: pageNumbers });
};
const NoCountPagination = ({ nextPageAvailable }) => {
    const searchParams = useSearchParams();
    const t = useTranslations();
    const pageString = searchParams.get("page");
    const page = Math.max(Number(pageString), 1);
    return (jsxs("div", { className: "my-4 gap-2", children: [jsxs(Link, { className: cx("btn btn-sm mr-2 w-30", { "btn-disabled": page <= 1 }), href: setPartialParams({ page: page <= 2 ? "" : `${page - 1}` }, searchParams), prefetch: false, children: [jsx(ChevronLeftIcon, { className: "size-4" }), " ", t("pagination.previous")] }), jsxs(Link, { href: setPartialParams(nextPageAvailable ? { page: `${page + 1}` } : {}, searchParams), className: cx("btn btn-sm w-30", { "btn-disabled": !nextPageAvailable }), prefetch: false, children: [t("pagination.next"), " ", jsx(ChevronRightIcon, { className: "size-4" })] })] }));
};

var styles$5 = {"table":"PaginatedTable-module_table__efs0Y","selectedRow":"PaginatedTable-module_selectedRow__Xi-QH","rowHover":"PaginatedTable-module_rowHover__l-B2Q","thead":"PaginatedTable-module_thead__Jb-pD","rowHref":"PaginatedTable-module_rowHref__bPoWN","colAction":"PaginatedTable-module_colAction__BMb6M","actionCellContent":"PaginatedTable-module_actionCellContent__wc9Um","moreActionsContainer":"PaginatedTable-module_moreActionsContainer__xdZwk"};

const HotkeysContext = createContext({
    addHotKey: () => { },
    removeHotKey: () => { },
    getHotKeys: () => ({}),
});

const Hotkeys = ({ hotKeys, id }) => {
    const mapping = useContext(HotkeysContext);
    useEffect(() => {
        const handleKeyPress = (e) => {
            for (let i = 0; i < hotKeys.length; i++) {
                const metaKey = hotKeys[i].metaKey ?? false;
                const ctrlKey = hotKeys[i].ctrlKey ?? false;
                const altKey = hotKeys[i].altKey ?? false;
                if (hotKeys[i].key === e.key && metaKey === e.metaKey && ctrlKey === e.ctrlKey && altKey === e.altKey) {
                    toast.custom(jsxs("div", { className: "bg-black/50 text-white rounded-md py-2 px-4 text-sm", children: [metaKey && (jsxs(Fragment, { children: [jsx("kbd", { className: "kbd text-gray-700 kbd-sm", children: "\u2318" }), " +"] })), ctrlKey && (jsxs(Fragment, { children: [jsx("kbd", { className: "kbd text-gray-700 kbd-sm", children: "ctrl" }), " +"] })), altKey && (jsxs(Fragment, { children: [jsx("kbd", { className: "kbd text-gray-700 kbd-sm", children: "alt" }), " +"] })), jsx("kbd", { className: "kbd text-gray-700 kbd-sm mr-2", children: hotKeys[i].key }, "key"), hotKeys[i].description] }), {
                        duration: 50,
                        position: "bottom-center",
                    });
                    hotKeys[i].callback();
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                }
            }
        };
        mapping.addHotKey(id, hotKeys);
        document.addEventListener("keydown", handleKeyPress);
        return () => {
            mapping.removeHotKey(id);
            document.removeEventListener("keydown", handleKeyPress);
        };
    }, [mapping, hotKeys, id]);
    return null;
};

const HeaderResponsivePaginated = ({ elements, bulkActions, }) => {
    const t = useTranslations();
    const searchParams = useSearchParams();
    return (jsx(HeaderResponsive, { heightClassName: "h-12", elements: elements, renderDropdown: (shortcuts, i) => (jsxs(React__default.Fragment, { children: [i !== 0 && jsx("li", { className: "disabled" }), !Array.isArray(shortcuts)
                    ? typeof shortcuts === "function"
                        ? shortcuts(false)
                        : shortcuts
                    : shortcuts.map(({ link, text }) => {
                        if (bulkActions && bulkActions.actions.length > 0 && link.bulk === "bulk") {
                            return (jsxs(Fragment, { children: [jsx("li", { className: "menu-disabled", children: jsx("span", { children: t("pagination.bulkActions") }) }), jsx(BulkDropDownActions, { disabled: bulkActions.selected.length === 0, bulkActions: bulkActions.actions.map((b) => ({
                                            children: b.children,
                                            onSelect: async () => {
                                                const success = await b.onSelect(bulkActions.selected);
                                                if (success) {
                                                    bulkActions.setSelected([]);
                                                }
                                            },
                                        })) }), jsx("li", { className: "menu-disabled" }), jsx("li", { className: "menu-disabled", children: jsx("span", { children: t("pagination.filters") }) })] }));
                        }
                        const active = isParamActive(link, searchParams);
                        link = { ...link };
                        if (active) {
                            Object.keys(link).forEach((key) => {
                                link[key] = "";
                            });
                        }
                        const params = setPartialParams({ ...link, page: "" }, searchParams);
                        return (jsx("li", { children: jsx(Link, { prefetch: false, className: cx({ "bg-base-300/50 font-bold hover:bg-base-300": active }), href: params === "" ? "?" : params, children: text }) }, text));
                    })] }, i)), renderVisible: (element, i) => {
            if (!Array.isArray(element)) {
                return typeof element === "function" ? element(true) : element;
            }
            if (i === 0 && bulkActions && bulkActions.actions.length > 0) {
                return (jsx(BulkActions, { disabled: bulkActions.selected.length === 0, bulkActions: bulkActions.actions.map((b) => ({
                        children: b.children,
                        onSelect: async () => {
                            const success = await b.onSelect(bulkActions.selected);
                            if (success) {
                                bulkActions.setSelected([]);
                            }
                        },
                    })) }));
            }
            return (jsx("div", { className: element.length > 1 ? "join" : undefined, children: element.map(({ text, link }) => {
                    const active = isParamActive(link, searchParams);
                    link = { ...link };
                    if (active) {
                        Object.keys(link).forEach((key) => {
                            link[key] = "";
                        });
                    }
                    const params = setPartialParams({ ...link, page: "" }, searchParams);
                    return (jsx(Link, { prefetch: false, className: `btn join-item uppercase btn-xs ${active ? "btn-neutral" : ""}`, href: params === "" ? "?" : params, children: text }, text));
                }) }, i));
        } }));
};

const AlertErrors = ({ forceKey, errors, translateId, className = "alert alert-error", }) => {
    const errorsArr = Object.entries(mapToDot(errors));
    const t = useTranslations();
    if (errorsArr.length === 0) {
        return null;
    }
    if (translateId || forceKey) {
        errorsArr.forEach(([key, val], index) => {
            if (translateId && t.has(`${translateId}.${key}`)) {
                errorsArr[index][1] = val.map((s) => `${t(`${translateId}.${key}`)}: ${s}`);
            }
            else if (forceKey) {
                errorsArr[index][1] = val.map((s) => `${key}: ${s}`);
            }
        });
    }
    return (jsx("div", { className: className, children: errorsArr.length === 1 ? (jsx("div", { children: errorsArr[0][1] })) : (jsx("ul", { className: "menu menu-xs", children: errorsArr.map(([key, val]) => (jsx("li", { children: val }, key))) })) }));
};
const GeneralErrorsInToast = ({ errors, translateId, except = [], className = "", }) => {
    const t = useTranslations();
    return (jsx("ul", { className: "list list-disc pl-4", children: Object.keys(errors)
            .filter((key) => !except.includes(key))
            .map((key) => {
            const error = errors[key];
            return (jsx(React__default.Fragment, { children: error.map((error) => (jsxs("li", { children: [translateId && t.has(`${translateId}.${key}`) && (jsxs("span", { className: className || "text-red-800", children: [t(`${translateId}.${key}`), ": "] })), jsx("span", { className: className || "text-red-500", children: error })] }, error))) }, key));
        }) }));
};
const isError = (error) => typeof error === "object" && !!error && typeof error.type === "string" && typeof error.message === "string";
const mapToDot = (errors) => {
    const r = {};
    for (const key of Object.keys(errors)) {
        const error = errors[key];
        if (isError(error)) {
            r[key] = r[key] || [];
            if (typeof error.message === "string") {
                r[key].push(error.message);
            }
        }
        else {
            // @ts-expect-error TS2345
            const dot = mapToDot(error);
            for (const k of Object.keys(dot)) {
                r[`${key}.${k}`] = dot[k];
            }
        }
    }
    return r;
};
/**
 * @deprecated - use <AlertErrors/> instead
 */
const GeneralErrors = (props) => jsx(GeneralErrorsInToast, { ...props, errors: mapToDot(props.errors) });
const InputErrors = ({ errors, className = "text-xs text-primary-700", }) => {
    if (!errors) {
        return null;
    }
    const messages = Array.from(new Set(formatError(errors)));
    if (messages.length === 1) {
        return (jsx("span", { className: className, children: messages[0] }, messages[0]));
    }
    return (jsx("ul", { className: "pl-4 list-disc", children: messages.map((message) => (jsx("li", { className: className, children: message }, message))) }));
};
const formatError = (errors) => {
    const formattedErrors = [];
    if (typeof errors === "object") {
        if (typeof errors.message === "string") {
            errors.message.split(", ").forEach((s) => {
                formattedErrors.push(s);
            });
        }
        if (typeof errors.ref === "undefined") {
            Object.keys(errors).forEach((key) => formattedErrors.push(...formatError(errors[key])));
        }
    }
    if (Array.isArray(errors)) {
        errors.forEach((error) => formattedErrors.push(...formatError(error)));
    }
    return formattedErrors;
};
const isServerError = (error) => typeof error === "object" && typeof error.errors === "object";
const useFormSubmit = (formOptions = {}) => {
    const t = useTranslations();
    const router = useRouter();
    const { returnBack, reportProgress, onError, onSuccess, loadingText, savedText, ...options } = formOptions;
    const formProps = useForm(options);
    const serverErrorKeys = useRef([]);
    const handleSubmit = (doSubmitCallback) => (e) => {
        // Server errors set on paths without a registered field are never re-validated by react-hook-form,
        // so they would block every following submit. Clear them before client-side validation runs.
        if (serverErrorKeys.current.length > 0) {
            formProps.clearErrors(serverErrorKeys.current);
            serverErrorKeys.current = [];
        }
        return formProps.handleSubmit((values) => {
            const promise = new Promise((res, rej) => {
                if (formOptions.confirm && !isConfirmed.current) {
                    setNeedsConfirm(true);
                    return rej("Form confirmation is required");
                }
                setNeedsConfirm(false);
                isConfirmed.current = false;
                doSubmitCallback(values)
                    .then((data) => {
                    if (isServerError(data)) {
                        if (typeof onError === "function") {
                            onError(data);
                        }
                        serverErrorKeys.current = Object.keys(data.errors);
                        addServerErrors(data.errors, formProps.setError);
                        rej(data);
                        return;
                    }
                    if (typeof onSuccess === "function") {
                        onSuccess(data);
                    }
                    res(data);
                    if (returnBack !== false) {
                        router.back();
                    }
                })
                    .catch((e) => {
                    captureException(e, { extra: { formValues: values } });
                    rej(e);
                });
            });
            if (reportProgress !== false) {
                void toast.promise(promise, {
                    loading: loadingText || t("general.saving"),
                    success: savedText || t("general.saved"),
                    error: (data) => {
                        if (isServerError(data)) {
                            return (jsxs(Fragment, { children: [t("general.validateError"), ":", " ", jsx(GeneralErrors, { className: "text-gray-500", translateId: options.translateErrors, errors: formProps.formState.errors })] }));
                        }
                        return t("general.error");
                    },
                }, { id: "form-submit" });
            }
            return promise;
        }, (r) => {
            console.log("INVALID FORM:", r);
        })(e);
    };
    const isConfirmed = useRef(false);
    const [needsConfirm, setNeedsConfirm] = useState(false);
    return {
        ...formProps,
        confirm: formOptions.confirm
            ? {
                needsConfirm,
                setNeedsConfirm: (success) => {
                    if (success) {
                        isConfirmed.current = true;
                    }
                    else {
                        isConfirmed.current = false;
                        setNeedsConfirm(false);
                    }
                },
                showDialog: () => {
                    if (needsConfirm) {
                        return;
                    }
                    setNeedsConfirm(true);
                },
            }
            : undefined,
        submitWithErrors: handleSubmit,
    };
};
const ConfirmSave = ({ onConfirm }) => {
    const t = useTranslations();
    const buttonRef = useRef(null);
    useEffect(() => {
        if (buttonRef.current) {
            buttonRef.current.focus();
        }
    }, [buttonRef]);
    return (jsx("div", { className: "modal modal-open", role: "dialog", children: jsxs("div", { className: "modal-box", children: [jsx("h3", { className: "text-lg font-bold mb-4", children: t("frontendComponents.saveConfirm") }), jsxs("div", { className: "modal-action grid grid-cols-2 gap-2", children: [jsx("button", { ref: buttonRef, className: "btn btn-primary", onClick: () => onConfirm(true), children: t("frontendComponents.save") }), jsx("a", { className: "btn", onClick: () => onConfirm(false), children: t("frontendComponents.cancel") })] })] }) }));
};
const addServerErrors = (errors, setError) => Object.entries(errors).forEach(([key, value]) => {
    const array = Array.isArray(value) ? value : [errors];
    setError(key, { type: "server", message: array?.join(", ") || "" });
});

const AddNew = ({ onAdd, names }) => {
    const [name, setName] = useState("");
    const t = useTranslations();
    return (jsxs("div", { className: "join w-full", children: [jsx("input", { value: name, onChange: (e) => setName(e.target.value), className: "input input-bordered join-item grow", type: "text" }), jsx("button", { disabled: name.trim() === "" || names.includes(name), className: "btn btn-success join-item", onClick: () => {
                    if (name.trim() === "") {
                        return;
                    }
                    onAdd(name);
                    setName("");
                }, children: t("general.addNew") })] }));
};
const PaginationConfiguration = ({ name, configName, columns, setConfigName, store, disabled, configs: configsFromRemote, refresh, }) => {
    const [show, setShow] = useState();
    const t = useTranslations();
    const [isLoading, setLoading] = useState(false);
    const cc = useMemo(() => {
        if (!configsFromRemote) {
            return undefined;
        }
        const columnsConfig = configsFromRemote?.columns || {};
        for (const key of Object.keys(columnsConfig)) {
            if (columnsConfig[key].length < columns.length) {
                for (const column of columns) {
                    if (!columnsConfig[key].find((c) => c.name === (isActionColumn(column) ? "action" : column.name))) {
                        columnsConfig[key].push({
                            name: isActionColumn(column) ? "action" : column.name,
                            enabled: !column.hiddenByDefault,
                        });
                    }
                }
            }
        }
        const configs = {};
        for (const [key, value] of Object.entries(columnsConfig)) {
            value.forEach((c, i) => {
                configs[key] = configs[key] || [];
                const column = columns.find((col) => (isActionColumn(col) ? "action" : col.name) === c.name);
                if (column) {
                    configs[key][i] = { name: c.name, column: column, enabled: c.enabled };
                }
            });
        }
        return configs;
    }, [columns, configsFromRemote]);
    const [configs, setConfigs] = useState(cc);
    const [activeConfigName, setActiveConfigName] = useState(configName || "default");
    const [open, setOpen] = useState(null);
    return (jsxs(Fragment, { children: [jsx(Popover, { showOnClick: true, title: (ref, p, isOpen) => (jsx("button", { disabled: disabled, ref: ref, ...p, className: cx("btn btn-xs", { "btn-active": isOpen }), children: jsx(AdjustmentsHorizontalIcon, { className: "size-4" }) })), children: (close) => configs ? (jsxs("ul", { className: "p-1 menu menu-sm", "data-theme": "dim", children: [Object.keys(configs).map((configName) => (jsx("li", { children: jsxs("button", { onClick: (e) => {
                                    e.preventDefault();
                                    setConfigName(configName);
                                    close();
                                    store
                                        .setConfig(name, { loadByDefault: configName })
                                        .then(() => {
                                        toast(configName === "default" ? t("pagination.configuration.defaultTitle") : configName);
                                        setActiveConfigName(configName);
                                    })
                                        .catch((e) => {
                                        captureException(e);
                                        toast.error(t("general.error"));
                                    });
                                }, children: [activeConfigName === configName ? (jsx(CheckIcon, { className: "size-4" })) : (jsx("div", { className: "size-4" })), configName === "default" ? t("pagination.configuration.defaultTitle") : configName] }) }, configName))), jsx("li", { className: "border-t border-t-base-content mx-2" }), jsx("li", { children: jsxs("button", { onClick: () => {
                                    close();
                                    setShow(!show);
                                }, children: [jsx(Cog6ToothIcon, { className: "size-4" }), t("general.settings")] }) })] })) : (jsx(LoadingComponent, {})) }), show !== undefined &&
                createPortal(jsxs("dialog", { className: `modal z-[1001] ${show ? "modal-open" : ""}`, onClose: () => setShow(false), children: [jsxs("div", { className: "modal-box max-h-[calc(100vh-150px)] overflow-y-auto mt-10", children: [jsx("h3", { className: "font-bold text-lg", children: t("pagination.configuration.title") }), configs ? (jsxs(Fragment, { children: [jsxs("div", { className: "space-y-4 mt-4", children: [Object.entries(configs).map(([configName, value]) => {
                                                    if (configName === "default") {
                                                        return (jsxs("div", { tabIndex: 0, className: `collapse bg-base-200 border-base-300 border ${open === configName ? "collapse-open" : "collapse-close"}`, children: [jsx("div", { className: "collapse-title font-semibold cursor-pointer", onClick: () => setOpen(configName === open ? null : configName), children: t("pagination.configuration.defaultTitle") }), jsx("div", { className: "collapse-content text-sm space-y-2", children: value.map((item, index) => (jsx("div", { className: "flex justify-between items-center p-2 bg-base-100 rounded-xl border border-border shadow-sm grow-0", children: jsxs("label", { children: [jsx("input", { disabled: true, checked: item.enabled, type: "checkbox", className: "checkbox checkbox-xs mr-2" }), isActionColumn(item.column)
                                                                                    ? t("pagination.configuration.actionColumn")
                                                                                    : item.column.title] }) }, index))) })] }, configName));
                                                    }
                                                    return (jsxs("div", { tabIndex: 0, className: `collapse bg-base-200 border-base-300 border ${open === configName ? "collapse-open" : "collapse-close"}`, children: [jsx("div", { className: "collapse-title font-semibold cursor-pointer p-4!", onClick: () => setOpen(configName === open ? null : configName), children: jsxs("div", { className: "flex", children: [jsx("div", { className: "grow", children: configName }), jsx("button", { className: "btn btn-xs btn-circle btn-error btn-ghost", onClick: () => {
                                                                                setConfigs((configs) => {
                                                                                    const newConfigs = { ...configs };
                                                                                    delete newConfigs[configName];
                                                                                    return newConfigs;
                                                                                });
                                                                                if (open === configName) {
                                                                                    setOpen(null);
                                                                                }
                                                                            }, children: jsx(XMarkIcon, { className: "size-4" }) })] }) }), jsx("div", { className: "collapse-content text-sm", children: jsx(OrderColumns, { name: configName, items: value, setOrder: (c) => setConfigs((oldCfg) => ({ ...oldCfg, [configName]: c })) }) })] }, configName));
                                                }), jsx(AddNew, { names: Object.keys(configs), onAdd: (name) => {
                                                        setConfigs((oldCfg) => ({
                                                            ...oldCfg,
                                                            [name]: columns.map((c) => ({
                                                                column: c,
                                                                enabled: !c.hiddenByDefault,
                                                                name: isActionColumn(c) ? "action" : c.name,
                                                            })),
                                                        }));
                                                        setOpen(name);
                                                    } })] }), jsx("hr", { className: "my-4" }), jsx("div", { className: "flex justify-center", children: jsx("button", { disabled: isLoading, className: "btn btn-primary", onClick: () => {
                                                    const configsWinNoColumns = {};
                                                    for (const [key, value] of Object.entries(configs)) {
                                                        if (key !== "default") {
                                                            configsWinNoColumns[key] = value.map((d) => ({ enabled: d.enabled, name: d.name }));
                                                        }
                                                    }
                                                    setLoading(true);
                                                    store
                                                        .setConfig(name, { columns: configsWinNoColumns })
                                                        .then(() => {
                                                        setShow(false);
                                                        refresh();
                                                    })
                                                        .catch((e) => {
                                                        if (isServerError(e)) {
                                                            for (const value of Object.values(e.errors)) {
                                                                if (Array.isArray(value) && typeof value[0] === "string") {
                                                                    toast.error(value[0]);
                                                                    return;
                                                                }
                                                            }
                                                        }
                                                        toast.error(t("general.error"));
                                                        captureException(e);
                                                    })
                                                        .finally(() => setLoading(false));
                                                }, children: t("general.saveButton") }) })] })) : (jsx(LoadingComponent, {}))] }), jsx("form", { method: "dialog", className: "modal-backdrop", onSubmit: () => setShow(false), children: jsx("button", { children: "close" }) })] }), document.body)] }));
};
const ColumnItem = ({ item, onChange, }) => {
    const y = useMotionValue(0);
    const boxShadow = useRaisedShadow(y);
    const dragControls = useDragControls();
    const t = useTranslations();
    return (jsx("li", { children: jsxs(Reorder.Item, { as: "input", value: item, onChange: onChange, style: { boxShadow, y }, dragListener: false, dragControls: dragControls, className: "flex justify-between items-center pl-2 bg-base-100 rounded-xl border border-border shadow-sm", children: [jsx("div", { className: "grow-0", children: jsxs("label", { children: [jsx("input", { type: "checkbox", checked: item.enabled, onChange: onChange, className: "checkbox checkbox-xs mr-2" }), isActionColumn(item.column) ? t("pagination.configuration.actionColumn") : item.column.title] }) }), jsx(ReorderHandle, { dragControls: dragControls })] }) }));
};
const OrderColumns = ({ name, items, setOrder, }) => (jsx(Reorder.Group, { as: "ul", axis: "y", values: items, onReorder: setOrder, className: "space-y-2 w-full max-w-2xl mx-auto", children: items.map((column, i) => (jsx(ColumnItem, { onChange: (e) => {
            const itemCopy = [...items];
            const col = itemCopy.find((c) => c === column);
            if (col) {
                col.enabled = e.target.checked;
                setOrder(itemCopy);
            }
        }, item: column }, `${name}-${isActionColumn(column.column) ? "action" : column.column.title}`))) }));
const ReorderHandle = ({ dragControls }) => (jsx(motion$1.div, { whileTap: { scale: 0.95 }, onPointerDown: (e) => {
        e.preventDefault();
        dragControls.start(e);
    }, className: "cursor-grab text-base-content/40 active:cursor-grabbing p-2", children: jsx(ArrowsUpDownIcon, { className: "size-4" }) }));
const inactiveShadow = "0px 0px 0px rgba(0,0,0,0.8)";
const useRaisedShadow = (value) => {
    const boxShadow = useMotionValue(inactiveShadow);
    useEffect(() => {
        let isActive = false;
        value.on("change", (latest) => {
            const wasActive = isActive;
            if (latest !== 0) {
                isActive = true;
                if (isActive !== wasActive) {
                    animate(boxShadow, "5px 5px 15px rgba(0,0,0,0.15)");
                }
            }
            else {
                isActive = false;
                if (isActive !== wasActive) {
                    animate(boxShadow, inactiveShadow);
                }
            }
        });
    }, [value]);
    return boxShadow;
};

class LocalStorage {
    getConfig(title, columns) {
        throw new Error("Method not implemented.");
    }
    setConfig(title, configs) {
        throw new Error("Method not implemented.");
    }
}

var styles$4 = {"dayPicker":"DatePicker-module_dayPicker__VRSSY"};

const DateTimePicker = ({ value, size, onChange, disabled, required, from, to, placeholder, className, toggleClassName, ...rest }) => {
    const [dateString, setDateString] = useState(value ? format(value, "yyyy-MM-dd HH:mm") : "");
    const params = useParams();
    useEffect(() => {
        setDateString(value ? format(value, "yyyy-MM-dd HH:mm") : "");
    }, [value]);
    const [valueTemp, setValueTemp] = useState(value);
    useEffect(() => {
        setValueTemp(value);
    }, [value]);
    const minutesRef = useRef(null);
    const hoursRef = useRef(null);
    useEffect(() => {
        setDateString(valueTemp ? format(valueTemp, "yyyy-MM-dd HH:mm") : "");
        try {
            if (valueTemp) {
                minutesRef.current
                    ?.querySelector(`[data-minute="${valueTemp.getMinutes() || 0}"]`)
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
                hoursRef.current
                    ?.querySelector(`[data-hour="${valueTemp.getHours() || 0}"]`)
                    ?.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        }
        catch (_) {
            /* empty */
        }
    }, [valueTemp]);
    const t = useTranslations();
    let matcher = undefined;
    if (from && to) {
        matcher = { before: from, after: to };
    }
    else if (from) {
        matcher = { before: from };
    }
    else if (to) {
        matcher = { after: to };
    }
    return (jsxs("label", { className: cx("w-full input input-bordered", className, {
            "input-xs": size === "xs",
            "input-sm": size === "sm",
        }), children: [jsx(Popover, { title: (ref, popoverProps) => (jsx("input", { required: required, ...rest, value: dateString, className: "grow", disabled: disabled, ref: ref, placeholder: placeholder, onChange: (e) => {
                        setDateString(e.target.value);
                        if (e.target.value.length !== 16) {
                            return;
                        }
                        const date = parse(e.target.value, "yyyy-MM-dd HH:mm", new Date());
                        if (isValid(date)) {
                            setValueTemp(date);
                        }
                    }, ...popoverProps, onBlur: (e) => {
                        const date = parse(dateString, "yyyy-MM-dd HH:mm", new Date());
                        if (isValid(date)) {
                            onChange(date);
                        }
                        if (typeof popoverProps?.onBlur === "function") {
                            popoverProps.onBlur(e);
                        }
                    } })), onShow: (open) => {
                    if (!open) {
                        onChange(valueTemp);
                        return;
                    }
                    if (minutesRef.current && hoursRef.current && valueTemp) {
                        try {
                            minutesRef.current
                                .querySelector(`[data-minute="${valueTemp.getMinutes() || 0}"]`)
                                ?.scrollIntoView({ behavior: "instant", block: "center" });
                            hoursRef.current
                                .querySelector(`[data-hour="${valueTemp.getHours() || 0}"]`)
                                ?.scrollIntoView({ behavior: "instant", block: "center" });
                        }
                        catch (_) {
                            /* empty */
                        }
                    }
                }, showOnClick: true, showOnFocus: true, showOnHover: false, children: (close) => (jsxs(Fragment, { children: [jsxs("div", { className: "flex", children: [jsx(DayPicker, { className: `react-day-picker bg-transparent border-none text-white ${styles$4.dayPicker}`, captionLayout: "label", mode: "single", locale: params.locale === "lt" ? lt : enGB, showOutsideDays: true, weekStartsOn: 1, disabled: matcher, selected: valueTemp || undefined, defaultMonth: valueTemp || undefined, onSelect: (day) => {
                                        day?.setHours((valueTemp || new Date()).getHours(), (valueTemp || new Date()).getMinutes() || 0);
                                        if (from && day && from > day) {
                                            day.setHours(from.getHours(), from.getMinutes());
                                        }
                                        if (to && day && to < day) {
                                            day.setHours(to.getHours(), to.getMinutes());
                                        }
                                        setValueTemp(day || null);
                                    } }), jsxs("div", { children: [jsxs("div", { className: "text-white text-center pt-5 pb-4 text-xs", children: [t("datePicker.time"), ":"] }), jsxs("div", { className: "flex", children: [jsx("ul", { className: "h-53 mx-1 overflow-y-scroll", ref: hoursRef, children: new Array(24).fill(0).map((_, hour) => (jsx("li", { "data-hour": hour, children: (from && valueTemp && isSameDay(from, valueTemp) && from.getHours() > hour) ||
                                                            (to && valueTemp && isSameDay(to, valueTemp) && to.getHours() < hour) ? (jsx(Fragment, {})) : (jsx("button", { className: `text-white text-xs rounded-sm px-4 p-2 cursor-pointer hover:text-black ${valueTemp?.getHours() === hour ? "bg-primary-500" : "hover:bg-white"}`, onClick: () => {
                                                                const date = new Date(valueTemp || new Date());
                                                                date.setHours(hour);
                                                                setValueTemp(date);
                                                            }, children: hour < 10 ? `0${hour}` : hour })) }, hour))) }), jsx("ul", { className: "h-53 mx-1 overflow-y-scroll", ref: minutesRef, children: new Array(60).fill(0).map((_, minute) => (jsx("li", { "data-minute": minute, children: (from && valueTemp && isSameHour(from, valueTemp) && from.getMinutes() > minute) ||
                                                            (to && valueTemp && isSameHour(to, valueTemp) && to.getMinutes() < minute) ? (jsx(Fragment, {})) : (jsx("button", { onClick: () => {
                                                                const date = new Date(valueTemp || new Date());
                                                                date.setMinutes(minute);
                                                                setValueTemp(date);
                                                            }, className: `text-white text-xs rounded-sm px-4 p-2 cursor-pointer hover:text-black ${valueTemp?.getMinutes() === minute ? "bg-primary-500" : "hover:bg-white"}`, children: minute + 1 < 10 ? `0${minute}` : minute })) }, minute))) })] })] })] }), jsx("div", { className: "text-center pb-2", children: jsx("button", { className: "btn btn-xs mx-auto w-30", type: "button", onClick: () => {
                                    onChange(valueTemp);
                                    close();
                                }, children: t("datePicker.ok") }) })] })) }), !required ? (jsx("button", { disabled: !required && !value, className: toggleClassName, onClick: () => onChange(null), children: value ? jsx(XMarkIcon, { className: "size-4" }) : jsx(ClockIcon, { className: "size-4" }) })) : (jsx("div", { className: cx("cursor-pointer", toggleClassName), children: jsx(ClockIcon, { className: "size-4" }) }))] }));
};

const formatDate = (date) => {
    if (!date) {
        return "";
    }
    return format(date, "yyyy-MM-dd");
};
const DateInput = ({ onChange, value, className, toggleClassName, required, disabled, size, placeholder, matcher, modifiers, ...rest }) => {
    const [dateString, setDateString] = useState(value ? formatDate(value) : "");
    const params = useParams();
    useEffect(() => {
        setDateString(value ? formatDate(value) : "");
    }, [value]);
    const [isOpen, setIsOpen] = useState(false);
    return (jsx(FocusTrap, { className: "grow", features: isOpen ? FocusTrapFeatures.FocusLock : FocusTrapFeatures.None, children: jsx(Popover, { showOnClick: true, showOnFocus: true, showOnHover: false, onShow: (open) => setIsOpen(open), title: (ref, popoverProps) => (jsxs("div", { ref: ref, ...rest, ...popoverProps, className: cx("input input-bordered", {
                    "input-xs pl-3 pr-1 gap-0.5": size === "xs",
                    "input-sm pl-3 pr-2 gap-1": size === "sm",
                    ["w-full"]: !className?.includes("w-"),
                }, className), children: [jsx("input", { value: dateString, className: "grow", required: required, disabled: disabled, placeholder: placeholder, onChange: (e) => {
                            if (e.target.value.length === 0) {
                                setDateString("");
                                onChange(null);
                                return;
                            }
                            if (e.target.value.length > 10) {
                                return;
                            }
                            setDateString(e.target.value);
                            if (e.target.value.length !== 10) {
                                return;
                            }
                            const date = parse(e.target.value, "yyyy-MM-dd", new Date());
                            if (isValid(date)) {
                                onChange(date);
                            }
                        }, onBlur: (e) => {
                            const date = parse(dateString, "yyyy-MM-dd", new Date());
                            if (isValid(date)) {
                                onChange(date);
                            }
                            rest.onBlur?.(e);
                        } }), required || !value ? (jsx("div", { className: cx(toggleClassName, "cursor-pointer"), children: jsx(CalendarIcon, { className: "size-4" }) })) : (jsx("button", { type: "button", disabled: !required && !value, className: cx("cursor-pointer", toggleClassName), onClick: (e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            onChange(null);
                        }, children: jsx(XMarkIcon, { className: "size-4" }) }))] })), children: (close) => (jsx(DayPicker, { className: `react-day-picker bg-transparent border-none text-white ${styles$4.dayPicker}`, captionLayout: "label", mode: "single", locale: params.locale === "lt" ? lt : enGB, showOutsideDays: true, disabled: matcher, weekStartsOn: 1, modifiers: modifiers, selected: value || undefined, defaultMonth: value || undefined, onSelect: (day) => {
                    onChange(day || null);
                    close();
                } })) }) }));
};
const DateRangeInput = ({ onChange, value, className, toggleClassName, required, disabled, size, modifiers, placeholder, matcher, hideCalendarIcon, displayHelpers, ...rest }) => {
    const t = useTranslations();
    const params = useParams();
    const [isOpen, setIsOpen] = useState(false);
    const [dateString, setDateString] = useState(value?.from && value?.to ? `${formatDate(value.from)} - ${formatDate(value.to)}` : "");
    return (jsx(FocusTrap, { className: "grow", features: isOpen ? FocusTrapFeatures.FocusLock : FocusTrapFeatures.None, onBlur: () => { }, children: jsx(Popover, { showOnClick: true, showOnFocus: true, showOnHover: false, onShow: (open) => setIsOpen(open), title: (ref, popoverProps, open) => (jsxs("div", { ref: ref, ...rest, ...popoverProps, className: cx("input input-bordered", {
                    "input-xs pl-3 pr-1 gap-0.5": size === "xs",
                    "input-sm pl-3 pr-2 gap-1": size === "sm",
                    ["w-full"]: !className?.includes("w-"),
                }, className), children: [jsx("input", { value: dateString, className: "grow", required: required, disabled: disabled, placeholder: placeholder, onChange: (e) => {
                            setDateString(e.target.value);
                        }, onBlur: (e) => {
                            if (open) {
                                return;
                            }
                            const strings = e.target.value.split(" - ");
                            if (strings.length === 2) {
                                const from = parse(strings[0], "yyyy-MM-dd", new Date());
                                const to = parse(strings[1], "yyyy-MM-dd", new Date());
                                if (isValid(from) && isValid(to)) {
                                    onChange({ from, to });
                                    setDateString(`${formatDate(from)} - ${formatDate(to)}`);
                                    return;
                                }
                            }
                        } }), required || !value ? (hideCalendarIcon ? null : (jsx("div", { className: cx(toggleClassName, "cursor-pointer"), children: jsx(CalendarIcon, { className: "size-4" }) }))) : (jsx("button", { type: "button", disabled: !required && !value, className: cx("cursor-pointer", toggleClassName), onClick: (e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            onChange(null);
                            setDateString("");
                        }, children: jsx(XMarkIcon, { className: "size-4" }) }))] })), children: (close) => (jsxs("div", { className: "flex", children: [jsx(DayPicker, { className: `react-day-picker bg-transparent border-none text-white ${styles$4.dayPicker}`, captionLayout: "label", mode: "range", locale: params.locale === "lt" ? lt : enGB, showOutsideDays: true, resetOnSelect: true, disabled: matcher, weekStartsOn: 1, numberOfMonths: 2, selected: value ?? undefined, defaultMonth: value?.from ?? undefined, modifiers: modifiers, onSelect: (range) => {
                            if (range?.from && range?.to) {
                                setDateString(`${formatDate(range.from)} - ${formatDate(range.to)}`);
                                close();
                            }
                            onChange(range ?? null);
                        } }), displayHelpers && (jsxs("div", { className: "menu menu-xs text-white pt-14", "data-theme": "dim", style: { background: "unset" }, children: [jsx("li", { children: jsx("button", { onClick: () => {
                                        const from = subDays(new Date(), 30);
                                        const to = new Date();
                                        onChange({ from, to });
                                        setDateString(`${formatDate(from)} - ${formatDate(to)}`);
                                        close();
                                    }, children: t("dateHelper.last30Days") }) }), jsx("li", { children: jsx("button", { onClick: () => {
                                        const from = startOfMonth(new Date());
                                        const to = new Date();
                                        onChange({ from, to });
                                        setDateString(`${formatDate(from)} - ${formatDate(to)}`);
                                        close();
                                    }, children: t("dateHelper.thisMonth") }) }), jsx("li", { children: jsx("button", { onClick: () => {
                                        const from = startOfMonth(subMonths(new Date(), 1));
                                        const to = endOfMonth(subMonths(new Date(), 1));
                                        onChange({ from, to });
                                        setDateString(`${formatDate(from)} - ${formatDate(to)}`);
                                        close();
                                    }, children: t("dateHelper.lastMonth") }) }), jsx("li", { children: jsx("button", { onClick: () => {
                                        const from = startOfWeek(new Date(), { weekStartsOn: 1 });
                                        const to = new Date();
                                        onChange({ from, to });
                                        setDateString(`${formatDate(from)} - ${formatDate(to)}`);
                                        close();
                                    }, children: t("dateHelper.thisWeek") }) }), jsx("li", { children: jsx("button", { onClick: () => {
                                        const from = startOfWeek(subWeeks(new Date(), 1), { weekStartsOn: 1 });
                                        const to = endOfWeek(subWeeks(new Date(), 1), { weekStartsOn: 1 });
                                        setDateString(`${formatDate(from)} - ${formatDate(to)}`);
                                        onChange({ from, to });
                                        close();
                                    }, children: t("dateHelper.lastWeek") }) })] }))] })) }) }));
};

const PortalSSR = (props) => {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);
    if (props.enabled && mounted) {
        return jsx(Portal, { children: props.children });
    }
    return props.children;
};
const ComboBox = ({ onChange, disabled, required, inputRef, options, name, portalEnabled, optionLabel = (m) => m.name, value, size: size$1, className, placeholder, groupBy, empty, beforeOptions, header, afterOptions, onQueryChange, minWidth = 100, maxHeight = 500, afterInput, hideNoItemsOption, autoFocus, outerClassName = "w-full", filter, ...rest }) => {
    const t = useTranslations();
    const [query, setQuery] = useState("");
    const { refs, floatingStyles } = useFloating({
        placement: "bottom-start",
        middleware: [
            flip(),
            size({
                apply({ rects, elements, availableHeight }) {
                    Object.assign(elements.floating.style, {
                        width: `${Math.max(minWidth ?? 0, rects.reference.width)}px`,
                        maxHeight: `${Math.min(availableHeight - 10, maxHeight)}px`,
                    });
                },
            }),
        ],
        whileElementsMounted: autoUpdate,
    });
    let currentGroupBy = undefined;
    return (jsx(Combobox, { immediate: true, "data-testid": "select", disabled: disabled, value: value, onChange: onChange, ...rest, children: ({ open }) => (jsxs("div", { className: outerClassName, children: [jsxs("div", { className: cx("relative input input-bordered pr-1", className, {
                        "w-full": !className?.includes("w-"),
                        "input-lg gap-1.5": size$1 === "lg",
                        "input-sm gap-1": size$1 === "sm",
                        "input-xs gap-0.5": size$1 === "xs",
                    }), ref: refs.setReference, children: [jsx(ComboboxInput, { required: required, ref: inputRef, "data-testid": "select-input", placeholder: placeholder, onFocus: (e) => e?.target?.select(), autoComplete: "off", name: name, autoFocus: autoFocus, displayValue: (model) => (model ? optionLabel(model, false) : ""), onChange: (event) => {
                                setQuery(event.target.value);
                                onQueryChange?.(event.target.value);
                            } }), header, !required && value ? (jsx("button", { className: "z-1 cursor-pointer", type: "button", onClick: () => onChange(null), children: jsx(XMarkIcon, { className: "size-4" }) })) : (!open && afterInput), jsx(ComboboxButton, { "data-testid": "select-input-btn", className: "", onClick: (e) => {
                                e.target?.parentNode?.parentNode?.querySelector("input")?.select();
                            }, children: jsx(ChevronUpDownIcon, { className: "h-5 w-5 text-gray-400", "aria-hidden": "true" }) })] }), jsx(PortalSSR, { enabled: portalEnabled, children: jsx(Transition, { as: Fragment$1, leave: "transition-none", children: jsx("div", { style: floatingStyles, ref: refs.setFloating, className: "z-[2000] bg-base-100 mt-1 w-full border-base-content/10 border overflow-y-auto rounded-box shadow-lg", children: jsxs(ComboboxOptions, { children: [beforeOptions, !required && (jsx(ComboBoxOption, { size: size$1, "data-testid": "select-option-empty", value: null, children: empty || t("selectFromApi.select") }, "empty")), options.length === 0 && !hideNoItemsOption ? (jsx("div", { className: "cursor-default select-none py-2 px-4 text-base-content/60", children: jsx("span", { className: cx({ "text-xs": "xs" === size$1 || "sm" === size$1 }), children: t("selectFromApi.nothingFound") }) })) : (options
                                        .filter((m) => (filter ? filter(m, query) : true))
                                        .map((model, i) => {
                                        const group = groupBy?.(model);
                                        let groupNode;
                                        if (currentGroupBy !== group) {
                                            currentGroupBy = group;
                                            groupNode = (jsx("div", { className: "sticky top-0 bg-base-100 font-bold z-10 p-2 text-xs text-base-content/40 border-b border-b-base-200 cursor-default select-none truncate", children: group }));
                                        }
                                        return (jsxs(React__default.Fragment, { children: [groupNode, jsx(ComboBoxOption, { "data-testid": `select-option-${i}`, className: groupBy ? "pl-4" : undefined, value: model, size: size$1, children: optionLabel(model, true) })] }, `${optionLabel(model, true)}-${i}`));
                                    })), afterOptions] }) }) }) })] })) }));
};
const ComboBoxOption = ({ value, size, children, className, ...rest }) => (jsx(ComboboxOption, { ...rest, className: ({ focus }) => cx(`relative cursor-default select-none`, className, {
        "px-2 py-1": size === "xs" || size === "sm",
        "p-2": !size,
        "bg-primary text-white": focus,
        "text-base-content": !focus,
    }), value: value, children: ({ selected, focus }) => (jsxs(Fragment, { children: [jsx("span", { className: cx({
                    "text-white": focus,
                    "pr-3 font-bold": selected,
                    "font-normal": !selected,
                    "text-sm": !size,
                    "text-base": "lg" === size,
                    "text-xs": "xs" === size || "sm" === size,
                }), children: children }), selected && (jsx("span", { className: cx("absolute inset-y-0 right-1 flex items-center pl-3", {
                    "text-white": focus,
                    "text-teal-600": !focus,
                }), children: jsx(CheckIcon, { className: "h-5 w-5", "aria-hidden": "true" }) }))] })) }));
/**
 * @deprecated use ComboBox
 */
const Select = ComboBox;
/**
 * @deprecated use ComboBoxOption
 */
const SelectOption = ComboBoxOption;

const subscribe = () => () => { };
/**
 * False during the server render and hydration, true once mounted on the client.
 *
 * Use it to keep client-only state (e.g. a react-query cache that another component already
 * filled) out of the first client render, so it matches the server HTML.
 */
const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false);

const ComboBoxPaginatedFromApi = ({ onChange, name, value, searchFromChars = 3, queryKey, queryFn, optionLabel = (model) => model.name, optionValue = (model) => model.id, onInitialChange, staleTime, ...rest }) => {
    const hydrated = useHydrated();
    const [query, setQuery] = useState("");
    const [valueModel, setValueModel] = useState(typeof value === "object" ? value : null);
    const { isLoading, data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
        getPreviousPageParam,
        getNextPageParam,
        enabled: !rest.disabled,
        queryKey: [
            ...queryKey,
            JSON.stringify({
                disabled: rest.disabled,
                fetchSelected: value && typeof value === "object" ? optionValue(value) : undefined,
            }),
            query.length < searchFromChars ? "" : query,
        ],
        initialPageParam: 1,
        retry: rest.disabled && !value ? 0 : undefined,
        staleTime,
        queryFn: ({ queryKey, pageParam }) => {
            if (rest.disabled) {
                return Promise.reject();
            }
            const page = typeof pageParam === "number" ? pageParam : undefined;
            const search = queryKey[queryKey.length - 1] || "";
            if (typeof search !== "string" || search === "" || search.length < searchFromChars) {
                return queryFn({ page });
            }
            return queryFn({ search, page });
        },
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    });
    useEffect(() => {
        if (!value) {
            setQuery("");
        }
    }, [value]);
    // value given as id: take the model from loaded pages, otherwise fetch it by id once (cached by react-query)
    const idValue = value !== null && value !== undefined && value !== "" && typeof value !== "object" ? `${value}` : null;
    const loadedModel = idValue === null
        ? undefined
        : valueModel && `${optionValue(valueModel)}` === idValue
            ? valueModel
            : data?.pages?.flatMap((p) => p?.data || []).find((v) => `${optionValue(v)}` === idValue);
    const { data: byId } = useQuery({
        queryKey: [...queryKey, "byId", idValue],
        queryFn: () => queryFn({ "filter.id": [idValue] }),
        enabled: idValue !== null && !loadedModel && !isLoading,
        staleTime: Infinity,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    });
    useEffect(() => {
        if (!value) {
            if (valueModel) {
                setValueModel(null);
            }
            return;
        }
        if (typeof value === "object") {
            setValueModel(value);
            onInitialChange?.(value);
            return;
        }
        if (loadedModel) {
            if (loadedModel !== valueModel) {
                setValueModel(loadedModel);
                onInitialChange?.(loadedModel);
            }
            return;
        }
        if (!byId) {
            return;
        }
        if (byId.data.length !== 1 || (byId.data[0] && `${optionValue(byId.data[0])}` !== idValue)) {
            captureException(`Expected 1 model, but pagination filtering does not work in your backend api`, {
                extra: { pager: byId },
            });
            const item = byId.data.find((v) => `${optionValue(v)}` === idValue);
            if (item) {
                console.error(`Found model #${optionValue(item)}. ${optionLabel(item, true)}, but pagination filtering does not work in your backend api`);
                setValueModel(item);
                onInitialChange?.(item);
            }
            else {
                console.error(`No model found for ${JSON.stringify(value)}, but pagination filtering does not work in your backend api`, byId);
            }
            return;
        }
        setValueModel(byId.data[0]);
        onInitialChange?.(byId.data[0]);
    }, [value, loadedModel, byId]);
    const t = useTranslations();
    // Server-rendered selects never have query data; hide loading state until hydrated so a cache
    // filled by another select with the same queryKey can't cause a hydration mismatch.
    const showLoading = isLoading && hydrated;
    const { ref, inView } = useInView({ threshold: 0.5 });
    useEffect(() => {
        if (inView) {
            void fetchNextPage();
        }
    }, [fetchNextPage, inView]);
    return (jsx(ComboBox, { ...rest, disabled: rest.disabled, onChange: (v) => {
            setValueModel(v);
            onChange(v);
        }, onQueryChange: setQuery, options: data?.pages.flatMap((d) => d?.data || []) ?? [], value: valueModel, optionLabel: optionLabel, afterInput: showLoading && !rest.disabled ? jsx(LoadingComponent, { loadingClassName: "loading-xs text-primary" }) : undefined, hideNoItemsOption: showLoading, afterOptions: jsxs(Fragment, { children: [rest.afterOptions, isFetchingNextPage || showLoading ? (jsx(LoadingComponent, { className: "my-2", loadingClassName: "loading-xs" })) : (hasNextPage && (jsx("div", { className: "text-center", children: jsx("button", { ref: ref, className: "btn btn-ghost btn-xs my-1 btn-wide", onClick: () => fetchNextPage(), children: t("infiniteScroll.loadMore") }) })))] }) }));
};
/**
 * @deprecated use ComboBoxPaginatedFromApi
 */
const SelectPaginatedFromApi = ComboBoxPaginatedFromApi;

const parseDateTime = (date, defaultValue) => {
    let parsed = parse(date, "yyyy-MM-dd HH:mm:ss", new Date());
    if (isValid(parsed)) {
        return parsed;
    }
    parsed = parse(date, "yyyy-MM-dd HH:mm", new Date());
    if (isValid(parsed)) {
        return parsed;
    }
    parsed = parse(date, "yyyy-MM-dd", new Date());
    if (isValid(parsed)) {
        return parsed;
    }
    parsed = parseJSON(date);
    if (isValid(parsed)) {
        return parsed;
    }
    if (typeof defaultValue === "undefined") {
        throw new Error(`Invalid date: ${date}`);
    }
    return defaultValue;
};
const timeToDate = (date, format = "HH:mm:ss") => {
    const parsed = parse(date, format, new Date());
    if (isValid(parsed)) {
        parsed.setMilliseconds(0);
        return parsed;
    }
    return undefined;
};
const dateToTimeString = (date, timeFormat = "HH:mm:ss") => format(date, timeFormat);
const stringToDate = (date, timeZone) => {
    let parsed = parse(date, "yyyy-MM-dd HH:mm:ss", new Date());
    if (isValid(parsed)) {
        parsed.setMilliseconds(0);
        return parsed;
    }
    return undefined;
};
const dateToStringDate = (date) => format(date, "yyyy-MM-dd");
const getBtwDates = (btw) => {
    if (!Array.isArray(btw)) {
        btw = [btw];
    }
    for (const b of btw) {
        const match = b.match(/^\$btw:(.+),(.+)$/);
        if (match) {
            try {
                const from = parseDateTime(match[1]);
                const to = parseDateTime(match[2]);
                return [from, to];
            }
            catch {
                /* ignore */
            }
        }
    }
    return null;
};

const TimePicker = ({ className, value, onChange, placeholder, required, disabled }) => {
    const formatValue = (value) => value ? dateToTimeString(timeToDate(value) || new Date(), "HH:mm") : undefined;
    const [innerValue, setInnerValue] = useState(formatValue(value) || "");
    useEffect(() => {
        setInnerValue(formatValue(value) || "");
    }, [value]);
    return (jsx("input", { placeholder: placeholder, type: "text", disabled: disabled, required: required, className: className, value: innerValue, onBlur: () => {
            if (innerValue.match(/^\d{2}:\d{2}$/)) {
                onChange({ target: { value: dateToTimeString(timeToDate(innerValue, "HH:mm") || new Date(), "HH:mm:ss") } });
            }
            else {
                setInnerValue(formatValue(value) || "");
            }
        }, onChange: (e) => {
            setInnerValue(e.target.value);
            if (e.target.value.match(/^\d{2}:\d{2}$/)) {
                onChange({
                    target: { value: dateToTimeString(timeToDate(e.target.value, "HH:mm") || new Date(), "HH:mm:ss") },
                });
            }
        } }));
};

var styles$3 = {"desc":"Input-module_desc__3D3hV"};

const ITEMS_PER_PAGE = 50;
const ComboBoxFromApi = ({ name, value, queryKey, queryFn, optionLabel = (model) => model.name, optionValue = (model) => model.id, filter, ...rest }) => {
    const t = useTranslations();
    const hydrated = useHydrated();
    const [query, setQuery] = useState("");
    const queryResult = useQuery({
        enabled: !rest.disabled,
        queryKey,
        queryFn,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    });
    const data = hydrated ? queryResult.data : undefined;
    const isLoading = hydrated && queryResult.isLoading;
    const [currentPage, setCurrentPage] = useState(1);
    const onQueryChange = useCallback((q) => {
        setQuery(q);
        setCurrentPage(1);
    }, []);
    const matches = filter ?? ((model, q) => optionLabel(model, true).toLowerCase().includes(q.trim().toLowerCase()));
    const options = data ? data.filter((model) => matches(model, query)) : [];
    const hasNextPage = currentPage * ITEMS_PER_PAGE < options.length;
    const fetchNextPage = useCallback(() => {
        if (hasNextPage) {
            setCurrentPage((p) => p + 1);
        }
    }, [hasNextPage]);
    const { ref, inView } = useInView({ threshold: 0.5 });
    useEffect(() => {
        if (inView && hasNextPage) {
            setCurrentPage((p) => p + 1);
        }
    }, [inView, hasNextPage]);
    const loadingClassName = cx("text-primary", {
        "loading-sm": !rest.size,
        "loading-xs": rest.size === "xs" || rest.size === "sm",
    });
    return (jsx(ComboBox, { ...rest, disabled: rest.disabled, onChange: rest.onChange, optionLabel: optionLabel, options: options.slice(0, currentPage * ITEMS_PER_PAGE), onQueryChange: onQueryChange, afterInput: isLoading ? jsx(LoadingComponent, { loadingClassName: loadingClassName }) : undefined, hideNoItemsOption: isLoading, value: typeof value === "number" || typeof value === "string"
            ? ((data || []).find((b) => optionValue(b) === value) ?? null)
            : (value ?? null), afterOptions: jsxs(Fragment, { children: [rest.afterOptions, isLoading ? (jsx(LoadingComponent, { className: "my-2", loadingClassName: loadingClassName })) : (hasNextPage && (jsx("div", { className: "text-center", children: jsx("button", { ref: ref, className: "btn btn-ghost btn-xs my-1 btn-wide", onClick: () => fetchNextPage(), children: t("infiniteScroll.loadMore") }) })))] }) }));
};
/**
 * @deprecated use ComboBoxFromApi
 */
const SelectFromApi = ComboBoxFromApi;

const TextFormField = ({ register, options, name, ref, ...rest }) => {
    const r = register(name, {
        required: rest.required,
        disabled: rest.disabled,
        ...(options || {}),
    });
    return (jsx(TextField, { ...rest, ...r, ref: (reference) => {
            r.ref(reference);
            if (ref) {
                ref(reference);
            }
        } }));
};
const TextField = ({ error, className, type = "text", label, size, desc, fieldSetClassName, append, prepend, ...rest }) => (jsxs("div", { className: fieldSetClassName, children: [jsxs("label", { className: "floating-label", children: [append || prepend ? (jsxs("div", { className: cx("input input-bordered w-full", className, {
                        "input-xs": size === "xs",
                        "input-sm": size === "sm",
                        "input-lg": size === "lg",
                        "input-error": error,
                    }), children: [prepend, jsx("input", { type: type, placeholder: rest.required ? `${label}*` : label, ...rest }), append] })) : (jsx("input", { type: type, placeholder: rest.required ? `${label}*` : label, className: cx("input input-bordered w-full", className, {
                        "input-xs": size === "xs",
                        "input-sm": size === "sm",
                        "input-lg": size === "lg",
                        "input-error": error,
                    }), ...rest })), jsxs("span", { children: [label, rest.required ? jsx(Required, {}) : null] })] }), desc && (jsx("div", { className: `text-xs mt-0.5 text-gray-500 ${styles$3.desc}`, children: jsx("span", { children: desc }) })), error && jsx(InputErrors, { className: "text-xs text-error mt-1", errors: error })] }));
const SelectField = ({ error, className, label, size, desc, fieldSetClassName, append, prepend, children, ...rest }) => (jsxs("div", { className: fieldSetClassName, children: [jsxs("label", { className: "floating-label", children: [jsx("select", { className: cx("select select-bordered w-full", className, {
                        "select-xs": size === "xs",
                        "select-sm": size === "sm",
                        "select-lg": size === "lg",
                        "select-error": error,
                    }), ...rest, children: children }), jsxs("span", { children: [label, rest.required ? jsx(Required, {}) : null] })] }), desc && (jsx("div", { className: `text-xs mt-0.5 text-gray-500 ${styles$3.desc}`, children: jsx("span", { children: desc }) })), error && jsx(InputErrors, { className: "text-xs text-error mt-1", errors: error })] }));
const ComboBoxField = ({ error, label, desc, fieldSetClassName, ...rest }) => (jsxs("div", { className: fieldSetClassName, children: [jsxs("label", { className: "floating-label", children: [jsx(ComboBox, { ...rest }), jsxs("span", { children: [label, rest.required ? jsx(Required, {}) : null] })] }), desc && (jsx("div", { className: `text-xs mt-0.5 text-gray-500 ${styles$3.desc}`, children: jsx("span", { children: desc }) })), error && jsx(InputErrors, { className: "text-xs text-error mt-1", errors: error })] }));
const ComboBoxFormField = ({ control, onChange, optionValue = (m) => m.id, ...rest }) => (jsx(Controller, { disabled: rest.disabled, control: control, rules: { required: rest.required === true }, name: rest.name, render: ({ field }) => (jsx(ComboBoxField, { ...rest, value: field.value, onChange: (m) => {
            field.onChange(m ? optionValue(m) : null);
            onChange?.(m);
        } })) }));
const SelectFormField = ({ id, fieldSetClassName, register, name, options, ref, ...rest }) => {
    const r = register(name, {
        required: rest.required,
        disabled: rest.disabled,
        ...(options || {}),
    });
    return (jsx(SelectField, { ...rest, ...r, ref: (reference) => {
            r.ref(reference);
            if (ref) {
                ref(reference);
            }
        } }));
};
const TextareaFormField = (props) => {
    const r = props.register(props.name, {
        required: props.required,
        disabled: props.disabled,
        ...(props.options || {}),
    });
    const [length, setLength] = useState(0);
    return (jsxs("div", { className: props.fieldSetClassName, children: [jsxs("label", { className: "floating-label", children: [jsx("textarea", { id: props.id, placeholder: props.required ? `${props.label}*` : props.label, ...r, className: cx("textarea textarea-bordered w-full", props.className, {
                            "textarea-xs": props.size === "xs",
                            "textarea-sm": props.size === "sm",
                            "textarea-lg": props.size === "lg",
                            "textarea-error": props.error,
                        }), ref: (el) => {
                            r.ref(el);
                            if (props.maxLength && el) {
                                setLength(el.value.length ?? 0);
                            }
                        }, onChange: (e) => {
                            if (props.maxLength) {
                                setLength(e.target?.value?.length ?? 0);
                            }
                            return r.onChange(e);
                        } }), props.maxLength && (jsx("div", { className: "badge badge-xs badge-ghost absolute right-1 bottom-1", children: `${length}/${props.maxLength}` })), jsxs("span", { children: [props.label, props.required ? jsx(Required, {}) : null] })] }), props.desc && (jsx("div", { className: `text-xs mt-0.5 text-gray-500 ${styles$3.desc}`, children: jsx("span", { children: props.desc }) })), props.error && jsx(InputErrors, { className: "text-xs text-error mt-1", errors: props.error })] }));
};
const RadioBoxField = ({ name, options, label = "", value, onChange, size, radioClassName = "radio-primary", labelClassName, }) => (jsxs("div", { className: cx({
        "text-sm": size === "sm",
        "text-lg": size === "lg",
        "text-xs": size === "xs",
    }), children: [label && labelClassName ? jsx("span", { className: labelClassName, children: label }) : (label ?? ""), jsx("div", { className: "flex flex-col pt-2 gap-2", children: Object.entries(options).map(([key, label]) => (jsxs("label", { children: [jsx("input", { type: "radio", checked: value === key, name: name, value: key, onChange: () => onChange(key), className: cx("radio", radioClassName, {
                            "radio-sm": size === "sm",
                            "radio-lg": size === "lg",
                            "radio-xs": size === "xs",
                        }) }, key), " ", typeof label === "string" ? label : null] }, key))) })] }));
const IndeterminateCheckbox = ({ checked, className = "checkbox checkbox-xs", indeterminate, onChange, disabled, id, ref, }) => {
    const checkboxRef = useRef(null);
    useEffect(() => {
        if (!checkboxRef.current) {
            return;
        }
        if (indeterminate === true) {
            checkboxRef.current.indeterminate = true;
        }
        else {
            checkboxRef.current.indeterminate = false;
        }
    }, [indeterminate, checked]);
    return (jsx("input", { id: id, type: "checkbox", disabled: disabled, ref: (r) => {
            checkboxRef.current = r;
            ref?.(r);
        }, className: className, onChange: onChange, checked: checked || false }));
};
const CheckboxField = ({ label, fieldSetClassName, checkbox, className, labelClassName, size, indeterminate, ref, ...props }) => {
    const checkboxRef = useRef(null);
    useEffect(() => {
        if (!checkboxRef.current) {
            return;
        }
        if (indeterminate === true) {
            checkboxRef.current.indeterminate = true;
        }
        else {
            checkboxRef.current.indeterminate = false;
        }
    }, [indeterminate, props.checked]);
    return (jsxs(Fragment, { children: [jsx("div", { className: fieldSetClassName, children: jsxs("label", { children: [jsx("input", { type: "checkbox", ...props, ref: (r) => {
                                checkboxRef.current = r;
                                ref?.(r);
                            }, className: checkbox
                                ? cx("checkbox", className, {
                                    "checkbox-sm": size === "sm",
                                    "checkbox-xs": size === "xs",
                                })
                                : cx("toggle", className, {
                                    "toggle-sm": size === "sm",
                                    "toggle-xs": size === "xs",
                                }) }), jsx("span", { className: cx("text-gray-500 label-text grow pl-2", labelClassName, {
                                "text-sm": !size,
                                "text-xs": size === "sm" || size === "xs",
                            }), children: label })] }) }), props.desc && (jsx("div", { className: `text-xs mt-0.5 text-gray-500 ${styles$3.desc}`, children: jsx("span", { children: props.desc }) })), props.error && jsx(InputErrors, { className: "text-xs text-error mt-1", errors: props.error })] }));
};
const CheckboxFormField = ({ name, disabled, options, register, ...props }) => (jsx(CheckboxField, { ...props, ...register(name, {
        disabled,
        ...(options || {}),
    }) }));
const DateField = ({ fieldSetClassName, label, error, desc, ...props }) => (jsxs("div", { className: fieldSetClassName, children: [jsxs("label", { className: "floating-label", children: [jsx(DateInput, { ...props, className: cx({ "input-error": error }, props.className), placeholder: props.required ? `${label}*` : label }), jsxs("span", { children: [label, props.required ? jsx(Required, {}) : null] })] }), desc && (jsx("div", { className: `text-xs mt-0.5 text-gray-500 ${styles$3.desc}`, children: jsx("span", { children: desc }) })), error && jsx(InputErrors, { className: "text-xs text-error mt-1", errors: error })] }));
const DateFormField = ({ control, useDate, onChange, ...props }) => (jsx(Controller, { disabled: props.disabled, control: control, rules: { required: props.required === true }, name: props.name, render: ({ field }) => (jsx(DateField, { ...props, value: field.value, disabled: field.disabled, onChange: (value) => {
            if (useDate) {
                field.onChange(value);
            }
            else {
                field.onChange(value ? format(value, "yyyy-MM-dd") : null);
            }
            onChange?.(value);
        } })) }));
const DateRangeField = ({ fieldSetClassName, label, error, desc, ...props }) => (jsxs("div", { className: fieldSetClassName, children: [jsxs("label", { className: "floating-label", children: [jsx(DateRangeInput, { ...props, className: cx({ "input-error": error }, props.className), placeholder: props.required ? `${label}*` : label }), jsxs("span", { children: [label, "\u00A7", props.required ? jsx(Required, {}) : null] })] }), desc && (jsx("div", { className: `text-xs mt-0.5 text-gray-500 ${styles$3.desc}`, children: jsx("span", { children: desc }) })), error && jsx(InputErrors, { className: "text-xs text-error mt-1", errors: error })] }));
const ComboBoxPaginatedFromApiFormField = ({ optionValue = (model) => model.id, control, ...props }) => (jsx(Controller, { control: control, name: props.name, disabled: props.disabled, rules: { required: props.required === true }, render: ({ field }) => (jsx(ComboBoxPaginatedFromApiField, { ...props, disabled: field.disabled, value: field.value, onChange: (model) => {
            field.onChange(model ? optionValue(model) : null);
            props.onChange?.(model || null);
        } })) }));
/**
 * @deprecated
 */
const SelectPaginatedFromApiFormField = ComboBoxPaginatedFromApiFormField;
const ComboBoxFromApiField = ({ label, desc, error, className, fieldSetClassName, ...rest }) => (jsxs("div", { className: fieldSetClassName, children: [jsxs("div", { className: "floating-label", children: [jsxs("span", { children: [label, rest.required ? jsx(Required, {}) : null] }), jsx(ComboBoxFromApi, { className: cx(className, { "input-error": error }), ...rest, placeholder: rest.required ? `${label}*` : label })] }), jsx(InputErrors, { className: "text-xs text-error mt-1", errors: error })] }));
/**
 * @deprecated
 */
const SelectFromApiField = ComboBoxFromApiField;
const ComboBoxFromApiFormField = ({ control, onChange, optionValue = (model) => model.id, ...props }) => (jsx(Controller, { control: control, name: props.name, disabled: props.disabled, rules: { required: props.required === true }, render: ({ field }) => (jsx(ComboBoxFromApiField, { ...props, disabled: field.disabled, optionValue: optionValue, value: field.value, onChange: (model) => {
            field.onChange(model ? optionValue(model) : null);
            onChange?.(model);
        } })) }));
/**
 * @deprecated
 */
const SelectFromApiFormField = ComboBoxFromApiFormField;
const DateTimeFormField = ({ label, desc, control, name, disabled, error, className, fieldSetClassName, useDate, ...props }) => (jsxs("div", { className: fieldSetClassName, children: [jsxs("label", { className: "floating-label", children: [jsx(Controller, { control: control, name: name, rules: { required: props.required === true }, disabled: disabled, render: ({ field }) => (jsx(DateTimePicker, { ...props, className: cx(className, { "input-error": error }), placeholder: props.required ? `${label}*` : label, disabled: field.disabled, value: field.value ? (useDate ? field.value : stringToDate(field.value)) || null : null, onChange: (value) => {
                            if (useDate) {
                                field.onChange(value);
                            }
                            else {
                                field.onChange(value ? format(value, "yyyy-MM-dd HH:mm:ss") : null);
                            }
                        } })) }), jsxs("span", { children: [label, props.required ? jsx(Required, {}) : null] })] }), desc && (jsx("div", { className: "text-xs my-0.5 text-gray-500", children: jsx("span", { children: desc }) })), error && jsx(InputErrors, { className: "text-xs text-error mt-1", errors: error })] }));
const TimeFormField = ({ label, control, className, ...props }) => (jsxs("div", { className: props.fieldSetClassName, children: [jsxs("label", { className: "floating-label", children: [!props.disabled && (jsxs("span", { children: [label, props.required && jsx(Required, {})] })), jsx(Controller, { disabled: props.disabled, rules: { required: props.required === true }, render: ({ field }) => (jsx(TimePicker, { ...props, value: field.value, onChange: (v) => field.onChange(v), placeholder: props.required ? `${label}*` : label, className: cx("input w-full", className, {
                            "input-xs": props.size === "xs",
                            "input-sm": props.size === "sm",
                            "input-error": props.error,
                        }) })), name: props.name, control: control })] }), props.desc && (jsx("div", { className: "text-xs text-gray-500", children: jsx("span", { children: props.desc }) })), jsx(InputErrors, { className: "text-xs text-error mt-1", errors: props.error })] }));
const NumberFormField = ({ options, control, label, desc, error, className, fieldSetClassName, size, ...props }) => (jsxs("div", { className: fieldSetClassName, children: [jsxs("div", { className: "floating-label", children: [!props?.disabled && (jsxs("span", { children: [label, props?.required && jsx(Required, {})] })), jsx(Controller, { name: props.name, control: control, disabled: props.disabled, render: ({ field }) => (jsx(NumericFormat, { ...props, ...options, placeholder: props.required ? `${label}*` : label, disabled: field?.disabled, required: props?.required, value: field.value, className: cx("w-full input input-bordered focus:outline-blue-400", className, {
                            "input-xs": size === "xs",
                            "input-sm": size === "sm",
                            "input-error": error,
                        }), onValueChange: (values) => field.onChange(values.floatValue ?? null) })) })] }), desc && (jsx("div", { className: "text-xs text-gray-500", children: jsx("span", { children: desc }) })), error && jsx(InputErrors, { className: "text-xs text-error mt-1", errors: error })] }));
const Label = ({ text, required }) => (jsx("label", { className: "label", children: jsxs("span", { className: "text-sm", children: [text, required && jsx(Required, {})] }) }));
const ComboBoxPaginatedFromApiField = ({ label, fieldSetClassName, className, desc, error, ...props }) => (jsxs("div", { className: fieldSetClassName, children: [jsxs("div", { className: "floating-label", children: [jsxs("span", { children: [label, props.required ? jsx(Required, {}) : null] }), jsx(ComboBoxPaginatedFromApi, { ...props, className: cx("mx-0", className, { "input-error": error }), placeholder: props.required ? `${label}*` : label })] }), desc, jsx(InputErrors, { className: "text-xs text-error mt-1", errors: error })] }));
/**
 * @deprecated
 */
const SelectPaginatedFromApiField = ComboBoxPaginatedFromApiField;
const Required = () => jsx("span", { className: "text-error align-bottom", children: "*" });
const SaveButton = ({ isLoading, icon, disabled, className = "btn-block", onClick, size, color = "btn-primary", children, type = "submit", ...props }) => {
    const t = useTranslations();
    const Icon = icon || CheckIcon$1;
    const sizes = {
        sm: { iconSize: "size-5", loadingSize: "loading-sm" },
        xs: { iconSize: "size-4", loadingSize: "loading-xs" },
        lg: { iconSize: "size-8", loadingSize: "loading-lg" },
        normal: { iconSize: "size-6", loadingSize: undefined },
    };
    return (jsxs("button", { type: type, className: cx(`btn`, color, className, {
            "btn-xs": size === "xs",
            "btn-sm": size === "sm",
            "btn-lg": size === "lg",
        }), color: "primary", disabled: isLoading || disabled, "data-testid": type === "submit" ? "submit" : undefined, onClick: (e) => {
            if (onClick) {
                e.stopPropagation();
                e.preventDefault();
                onClick();
            }
        }, ...props, children: [children ?? t("general.saveButton"), isLoading ? (jsx(LoadingComponent, { size: sizes[size ?? "normal"].loadingSize })) : (jsx(Icon, { className: sizes[size ?? "normal"].iconSize }))] }));
};

const DateTime = ({ date, format: format$1 = "yyyy-MM-dd HH:mm:ss" }) => {
    const [formattedDate, setFormattedDate] = useState(null);
    useEffect(() => {
        const fromDate = parseJSON(date);
        if (isValid(fromDate)) {
            setFormattedDate(format(fromDate, format$1));
        }
    }, [date, format$1]);
    return formattedDate;
};

/**
 * Displays date with tooltip
 * if includeSeconds is passed, then it will update every:
 *  - second where difference is less than 60 seconds
 *  - 30 seconds where difference is less than an hour
 */
const HumanDate = ({ date, from = new Date(), includeSeconds = false, tooltipId = TOOLTIP_GLOBAL_ID, disableTooltip, }) => {
    const params = useParams();
    const t = useTranslations();
    const dateDate = typeof date === "string" ? parseJSON(date) : date;
    const [show, setShow] = useState(false);
    const formatDateTime = useCallback(() => {
        if (!dateDate || !isValid(dateDate)) {
            return "";
        }
        const diffInSeconds = differenceInSeconds(from ? from : new Date(), dateDate);
        if (includeSeconds && diffInSeconds < 60) {
            return t("dateTime.lessThanSeconds", { seconds: diffInSeconds });
        }
        return formatDistance(dateDate, from ? from : new Date(), {
            addSuffix: true,
            locale: params.locale === "lt" ? lt$1 : undefined,
        });
    }, [includeSeconds, t, params, from, dateDate]);
    const [dateString, setDateString] = useState(formatDateTime());
    useEffect(() => {
        if (!dateDate || !isValid(dateDate)) {
            return;
        }
        let interval = undefined;
        const diffMinutes = Math.abs(differenceInMinutes(dateDate, from ? from : new Date()));
        if (includeSeconds && diffMinutes < 60) {
            interval = setInterval(() => {
                const newDateString = formatDateTime();
                if (dateString !== newDateString) {
                    setDateString(formatDateTime());
                }
            }, diffMinutes < 1 ? 1000 : 30000);
        }
        setShow(true);
        return () => {
            if (typeof interval === "number") {
                clearInterval(interval);
            }
        };
    }, [includeSeconds, dateString, dateDate, setDateString, from, formatDateTime]);
    if (!dateDate || !isValid(dateDate) || !show) {
        return null;
    }
    const displayDate = dateDate && differenceInDays(new Date(), dateDate) > 7;
    return (jsx(Fragment, { children: jsx("span", { "data-testid": "datewithtooltip", className: `date-with-tooltip-${dateDate.getTime()}`, "data-tooltip-id": disableTooltip ? undefined : tooltipId, "data-tooltip-content": disableTooltip ? undefined : format(dateDate, displayDate ? "HH:mm:ss" : "yyyy-MM-dd HH:mm:ss"), children: displayDate ? dateToStringDate(dateDate) : dateString }) }));
};

const Title = ({ children, outerHeight, truncate, noOverlap, paddingLeft = "pl-4", noBackground, }) => (jsxs(Fragment, { children: [!noBackground && (jsx("div", { className: cx("absolute bg-base-100/50 backdrop-blur-xs z-500 w-full left-0 top-0", { "h-16": !outerHeight }, outerHeight) })), jsx("div", { className: cx("h-16 hidden sm:flex absolute z-501 flex items-center font-bold ml-[var(--top-left-bar)] w-[calc(100vw-var(--sidebar-width)-var(--top-right-bar)-var(--top-left-bar))]", { truncate }, paddingLeft), children: children }), noOverlap && jsx("div", { className: cx({ "h-16": !outerHeight }, outerHeight) })] }));

const baseOperators = ["$eq", "$in", "$ilike", "$null", "$gt", "$gte", "$lt", "$lte", "$btw"];
/** Operators which can be negated with `$not:` */
const negatableOperators = ["$eq", "$in", "$ilike", "$null"];
const operatorLabels = {
    $eq: "=",
    "$not:$eq": "!=",
    $in: "IN",
    "$not:$in": "NOT IN",
    $ilike: "~=",
    "$not:$ilike": "!~=",
    $null: "IS NULL",
    "$not:$null": "IS NOT NULL",
    $gt: ">",
    $gte: ">=",
    $lt: "<",
    $lte: "<=",
    $btw: "BTW",
};
/** Operators which do not take a value, e.g. `filter.id=$null` */
const isValueless = (operator) => operator === "$null" || operator === "$not:$null";
/** Operators which take a comma separated list, e.g. `filter.id=$in:1,2,3` */
const isList = (operator) => operator === "$in" || operator === "$not:$in";
/** Operator which takes two comma separated values, e.g. `filter.id=$btw:1,10` */
const isRange = (operator) => operator === "$btw";
const availableOperators = (operators) => {
    const result = [];
    for (const operator of baseOperators) {
        if (operators.includes(operator)) {
            result.push(operator);
            if (operators.includes("$not") && negatableOperators.includes(operator)) {
                result.push(`$not:${operator}`);
            }
        }
    }
    return result;
};
const parseFilterValue = (raw) => {
    // `$not:` variants first, so `$not:$eq:1` does not get matched as something else
    const operators = Object.keys(operatorLabels).sort((a, b) => b.length - a.length);
    for (const operator of operators) {
        if (isValueless(operator) ? raw === operator : raw.startsWith(`${operator}:`)) {
            return { operator, value: isValueless(operator) ? "" : raw.slice(operator.length + 1) };
        }
    }
    if (!raw.startsWith("$")) {
        return { operator: "$eq", value: raw };
    }
    return null;
};
const parseSearchFilters = (filterFields, searchParams) => {
    const filters = [];
    for (const key of Object.keys(filterFields)) {
        const raw = searchParams.get(`filter.${key}[]`) ?? searchParams.get(`filter.${key}`);
        const parsed = raw ? parseFilterValue(raw) : null;
        if (parsed && availableOperators(filterFields[key].operators).includes(parsed.operator)) {
            filters.push({ key, ...parsed });
        }
    }
    return filters;
};
/**
 * Converts filters to query params. Filters which were removed are cleared, but only when the current
 * query param is one Search can represent, so filters set elsewhere (e.g. by Filter on a field without
 * the operator in `filterFields`) are left intact.
 */
const searchFiltersToParams = (filterFields, filters, searchParams) => {
    // arrays are written by setPartialParams as `filter.key[]=...`
    const params = {};
    for (const key of parseSearchFilters(filterFields, searchParams).map((f) => f.key)) {
        params[`filter.${key}`] = "";
    }
    for (const filter of filters) {
        if (isValueless(filter.operator)) {
            params[`filter.${filter.key}`] = [filter.operator];
        }
        else {
            const values = filter.value.split(",").map((v) => v.trim());
            const value = isList(filter.operator)
                ? values.filter((v) => v !== "").join(",")
                : isRange(filter.operator)
                    ? // both ends are required
                        values.length === 2 && values.every((v) => v !== "")
                            ? values.join(",")
                            : ""
                    : filter.value;
            if (value !== "") {
                params[`filter.${filter.key}`] = [`${filter.operator}:${value}`];
            }
        }
    }
    return params;
};
const Search = ({ searchFields, filterFields, search, setSearch, filters, setFilters, }) => {
    const t = useTranslations();
    const inputRef = useRef(null);
    const [highlighted, setHighlighted] = useState(0);
    const [isFocused, setIsFocused] = useState(false);
    /** Suggestions opened with ctrl+space, shown even before anything is typed */
    const [forced, setForced] = useState(false);
    /** Filters are shown in a box over the content below, otherwise they are collapsed into a single icon */
    const [expanded, setExpanded] = useState(false);
    const collapsed = !expanded && filters.length > 0;
    const currentWord = search.split(" ").pop() ?? "";
    const suggestions = useMemo(() => {
        const word = currentWord.toLowerCase();
        if (word === "" && !forced) {
            return [];
        }
        return Object.entries(filterFields)
            .filter(([key, { operators }]) => availableOperators(operators).length > 0 &&
            !filters.some((f) => f.key === key) &&
            key.toLowerCase().startsWith(word))
            .map(([key]) => key);
    }, [currentWord, filterFields, filters, forced]);
    /**
     * Opened while a filter key is typed or with ctrl+space (also after other text is typed, then only the
     * searched fields are shown), the searched fields are listed at its end
     */
    const isOpen = isFocused && (suggestions.length > 0 || (forced && !!searchFields?.length));
    const addFilter = (key) => {
        const existing = filters.some((f) => f.key === key);
        if (!existing) {
            setFilters([...filters, { key, operator: availableOperators(filterFields[key].operators)[0], value: "" }]);
        }
        setExpanded(true);
        setSearch(search.slice(0, search.length - currentWord.length).trimEnd());
        setHighlighted(0);
        setForced(false);
    };
    const updateFilter = (index, filter) => setFilters(filters.map((f, i) => (i === index ? { ...f, ...filter } : f)));
    const removeFilter = (index) => {
        setFilters(filters.filter((_, i) => i !== index));
        inputRef.current?.focus();
    };
    const onChange = (value) => {
        const word = value.split(" ").pop() ?? "";
        if (word.endsWith(":")) {
            const typed = word.slice(0, -1).toLowerCase();
            const key = Object.keys(filterFields).find((k) => k.toLowerCase() === typed && availableOperators(filterFields[k].operators).length > 0);
            if (key) {
                if (!filters.some((f) => f.key === key)) {
                    setFilters([...filters, { key, operator: availableOperators(filterFields[key].operators)[0], value: "" }]);
                }
                setExpanded(true);
                setSearch(value.slice(0, value.length - word.length).trimEnd());
                return;
            }
        }
        setSearch(value);
        setHighlighted(0);
    };
    const onKeyDown = (e) => {
        if (e.ctrlKey && (e.key === " " || e.code === "Space")) {
            e.preventDefault();
            setForced(true);
            setHighlighted(0);
            return;
        }
        if (isOpen && suggestions.length > 0) {
            if (e.key === "ArrowDown") {
                e.preventDefault();
                setHighlighted((highlighted + 1) % suggestions.length);
                return;
            }
            if (e.key === "ArrowUp") {
                e.preventDefault();
                setHighlighted((highlighted - 1 + suggestions.length) % suggestions.length);
                return;
            }
            if (e.key === "Enter" || e.key === "Tab") {
                e.preventDefault();
                addFilter(suggestions[Math.min(highlighted, suggestions.length - 1)]);
                return;
            }
        }
        if (isOpen) {
            if (e.key === "Escape") {
                e.preventDefault();
                setIsFocused(false);
                setForced(false);
                return;
            }
        }
        if (e.key === "Backspace" && search === "" && expanded && filters.length > 0) {
            e.preventDefault();
            removeFilter(filters.length - 1);
        }
    };
    return (jsx("div", { className: "relative w-full min-w-0 h-6", children: jsxs("div", { className: cx({ "absolute right-0 top-0 z-40 min-w-full w-96 max-w-[calc(100vw-4rem)]": expanded }), onBlur: (e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                    setExpanded(false);
                }
            }, children: [jsxs("div", { className: cx("join-item input input-xs flex w-full gap-1 px-0.5 focus-within:outline-0 focus-within:border-gray-500", expanded ? "h-auto min-h-6 flex-wrap py-0.5 shadow-lg" : "overflow-hidden"), onMouseDown: (e) => {
                        // clicking on filter names or empty space would blur the input and collapse the box
                        if (!e.target.closest("input, select, button")) {
                            e.preventDefault();
                        }
                    }, onClick: (e) => {
                        if (e.target === e.currentTarget) {
                            inputRef.current?.focus();
                        }
                    }, children: [collapsed ? (jsxs("button", { type: "button", className: "inline-flex shrink-0 items-center gap-1 h-4.5 px-1.5 rounded-selector bg-base-200 text-xs font-semibold leading-none cursor-pointer hover:bg-base-300", title: filters.map((f) => f.key).join(", "), onClick: () => {
                                setExpanded(true);
                                inputRef.current?.focus();
                            }, "data-testid": "search-filters-collapsed", children: [jsx(FunnelIcon, { className: "size-3" }), filters.length] })) : (filters.map((filter, i) => (jsx(SearchFilterChip, { filter: filter, operators: availableOperators(filterFields[filter.key]?.operators ?? []), options: filterFields[filter.key]?.pagination?.(), onChange: (f) => updateFilter(i, f), onRemove: () => removeFilter(i) }, filter.key)))), jsx("input", { ref: inputRef, type: "text", name: "search", autoComplete: "off", value: search, onChange: (e) => onChange(e.target.value), onKeyDown: onKeyDown, onFocus: () => setIsFocused(true), onBlur: () => {
                                setIsFocused(false);
                                setForced(false);
                            }, 
                            // daisyUI gives inputs in `.input` full width, which as flex basis wraps the input below the filters
                            className: "grow basis-16 min-w-16 px-1", placeholder: filters.length === 0 ? t("pagination.searchPlaceholder") : undefined })] }), isOpen && (jsxs("ul", { className: "menu menu-xs absolute left-0 top-full mt-1 w-full bg-base-100 rounded-box shadow-lg border border-base-300 z-50", "data-testid": "search-suggestions", children: [suggestions.map((key, i) => (jsx("li", { children: jsx("button", { type: "button", className: cx({ "menu-active": i === highlighted }), onMouseDown: (e) => {
                                    // keep focus in the input so blur does not close the list before click
                                    e.preventDefault();
                                    addFilter(key);
                                }, onMouseEnter: () => setHighlighted(i), children: jsx("span", { className: "font-semibold", children: key }) }) }, key))), searchFields && searchFields.length > 0 && (jsx("li", { className: cx("menu-disabled pointer-events-none", {
                                "border-t border-base-300 mt-1 pt-1": suggestions.length > 0,
                            }), "data-testid": "search-fields", children: jsxs("div", { className: "flex flex-wrap items-center gap-1", children: [jsx(MagnifyingGlassIcon, { className: "size-3 shrink-0 text-base-content/60" }), searchFields.map((field) => {
                                        let fieldLabel = field;
                                        if (fieldLabel === "id") {
                                            fieldLabel = "ID";
                                        }
                                        else if (t.has(`common.${fieldLabel}`)) {
                                            fieldLabel = t(`common.${fieldLabel}`);
                                        }
                                        return (jsx("span", { className: "badge badge-xs badge-ghost", children: fieldLabel }, field));
                                    })] }) }))] }))] }) }));
};
const SearchFilterChip = ({ filter, operators, options, onChange, onRemove, }) => {
    const t = useTranslations();
    // popover is rendered in the top layer, so it is not clipped by the search box overflow
    const id = `search-operator-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
    const popoverRef = useRef(null);
    return (jsxs("span", { className: cx("inline-flex shrink-0 items-center gap-0.5 pl-1.5 pr-0.5 rounded-selector bg-base-200 text-xs leading-none", 
        // many picked values wrap inside the chip instead of overflowing the box
        options && isList(filter.operator) ? "flex-wrap max-w-full min-h-4.5 py-px" : "h-4.5"), "data-testid": `search-filter-${filter.key}`, children: [jsx("span", { className: "font-semibold", children: filter.key }), jsx("button", { type: "button", popoverTarget: id, className: "px-0.5 font-mono text-base-content/60 cursor-pointer hover:text-base-content", style: { anchorName: `--${id}` }, title: t(`pagination.operators.${filter.operator}`), children: operatorLabels[filter.operator] }), jsx("ul", { ref: popoverRef, id: id, popover: "auto", className: "dropdown menu menu-xs open:grid! grid-cols-[auto_1fr] w-max mt-1 p-1 rounded-box bg-base-100 shadow-lg border border-base-300", style: { positionAnchor: `--${id}` }, children: operators.map((operator) => (jsx("li", { className: "col-span-2 grid! grid-cols-subgrid", children: jsxs("button", { type: "button", className: cx("col-span-2 grid-cols-subgrid", { "menu-active": operator === filter.operator }), onClick: () => {
                            // a list or range value does not fit a single value operator, keep only the first one
                            const multiple = (o) => isList(o) || isRange(o);
                            onChange(multiple(filter.operator) && !multiple(operator)
                                ? { operator, value: filter.value.split(",")[0].trim() }
                                : isRange(operator) && !isRange(filter.operator)
                                    ? { operator, value: filter.value.split(",").slice(0, 2).join(",") }
                                    : { operator });
                            popoverRef.current?.hidePopover();
                        }, children: [jsx("span", { className: "font-mono", children: operatorLabels[operator] }), t(`pagination.operators.${operator}`)] }) }, operator))) }), isRange(filter.operator) && (jsx(SearchFilterRange, { filter: filter, onChange: (value) => onChange({ value }), onRemove: onRemove })), !isValueless(filter.operator) && !isRange(filter.operator) && options && (jsx(SearchFilterSelects, { filter: filter, options: options, onChange: (value) => onChange({ value }) })), !isValueless(filter.operator) && !isRange(filter.operator) && !options && (jsx(SearchFilterInput, { value: filter.value, autoFocus: filter.value === "", onChange: (value) => onChange({ value }), onRemove: onRemove, placeholder: isList(filter.operator) ? "1,2,3" : undefined })), jsx("button", { type: "button", className: "btn btn-ghost btn-circle size-4 min-h-0 text-base-content/50 hover:text-error", onClick: onRemove, children: jsx(XMarkIcon, { className: "size-3" }) })] }));
};
const SearchFilterInput = ({ value, autoFocus, onChange, onRemove, placeholder, inputRef, }) => (jsx("input", { ref: inputRef, type: "text", autoFocus: autoFocus, value: value, onChange: (e) => onChange(e.target.value), onKeyDown: (e) => {
        if (e.key === "Backspace" && value === "") {
            e.preventDefault();
            onRemove();
        }
    }, size: Math.max(value.length, 4), placeholder: placeholder, className: "h-3.5 min-w-0 rounded-selector bg-base-100 px-1.5 outline-0" }));
/** Two inputs for `$btw`, the value is kept as `from,to` */
const SearchFilterRange = ({ filter, onChange, onRemove, }) => {
    const [from = "", to = ""] = filter.value.split(",");
    const fromRef = useRef(null);
    return (jsxs(Fragment, { children: [jsx(SearchFilterInput, { value: from, autoFocus: filter.value === "", onChange: (value) => onChange(`${value.replace(/,/g, "")},${to}`), onRemove: onRemove, placeholder: "1", inputRef: fromRef }), jsx("span", { className: "text-base-content/60", children: "\u2013" }), jsx(SearchFilterInput, { value: to, autoFocus: false, onChange: (value) => onChange(`${from},${value.replace(/,/g, "")}`), 
                // backspace in an empty "to" goes back to "from" instead of removing the filter
                onRemove: () => fromRef.current?.focus(), placeholder: "10" })] }));
};
/** One select for `$eq`; for `$in` picked values are listed and one select at the end adds another */
const SearchFilterSelects = ({ filter, options, onChange, }) => {
    const optionValue = options.optionValue ?? ((model) => model.id);
    // picked models are kept, so labels are not refetched by id
    const [models, setModels] = useState({});
    const select = (value, onPick, autoFocus, required) => (jsx(ComboBoxPaginatedFromApi
    // chips are mounted again each time the filters are expanded
    , { 
        // chips are mounted again each time the filters are expanded
        staleTime: 5 * 60 * 1000, minWidth: 200, ...options, size: "xs", required: required, optionValue: optionValue, value: value === null ? null : (models[value] ?? value), autoFocus: autoFocus, onChange: (model) => {
            const picked = model ? `${optionValue(model)}` : "";
            if (model) {
                setModels({ ...models, [picked]: model });
            }
            onPick(picked);
        }, outerClassName: "shrink-0", className: "h-3.5 w-15 min-h-0 rounded-selector border-0 focus-within:outline-0 bg-base-100 px-1.5 text-xs [&_svg]:size-3 [&_input]:w-full [&_input]:min-w-0 [&_input]:truncate" }));
    if (!isList(filter.operator)) {
        return select(filter.value === "" ? null : filter.value, onChange, filter.value === "", filter.operator === "$not:$eq" || filter.operator === "$eq");
    }
    const values = filter.value
        .split(",")
        .map((v) => v.trim())
        .filter((v) => v !== "");
    return (jsxs(Fragment, { children: [values.map((value) => (jsx(SearchFilterValue, { value: value, model: models[value], options: options, onRemove: () => onChange(values.filter((v) => v !== value).join(",")) }, value))), jsx(React__default.Fragment, { children: select(null, (picked) => {
                    if (picked && !values.includes(picked)) {
                        onChange([...values, picked].join(","));
                    }
                }, values.length === 0, ["$not:$eq", "$eq"].indexOf(filter.operator) !== -1) }, values.length)] }));
};
/** Picked `$in` value with a remove button shown on hover */
const SearchFilterValue = ({ value, model, options, onRemove, }) => {
    const optionLabel = options.optionLabel ?? ((model) => model.name);
    const optionValue = options.optionValue ?? ((model) => model.id);
    const { data } = useQuery({
        // same key as SelectPaginatedFromApi uses for fetching by id, so both share the cache
        queryKey: [...options.queryKey, "byId", value],
        queryFn: () => options.queryFn({ "filter.id": [value] }),
        enabled: !model,
        staleTime: Infinity,
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    });
    const found = model ?? data?.data.find((m) => `${optionValue(m)}` === value);
    return (jsxs("span", { className: "group/value relative inline-flex shrink-0 items-center h-3.5 max-w-40 rounded-selector bg-base-100 px-1.5", children: [jsx("span", { className: "truncate", children: found ? optionLabel(found, false) : value }), jsx("button", { type: "button", className: "absolute right-0 inset-y-0 hidden group-hover/value:flex items-center px-0.5 rounded-selector bg-base-100 cursor-pointer text-base-content/50 hover:text-error", onClick: onRemove, children: jsx(XMarkIcon, { className: "size-3" }) })] }));
};

const limits = [10, 20, 50, 100];
const isActionColumn = (column) => typeof column === "object" && column.type === "actions";
const isFunctionColumn = (column) => typeof column === "object" && typeof column.body === "function";
const SearchField = ({ filterFields, searchFields }) => {
    const t = useTranslations();
    const params = useParams();
    const searchParams = useSearchParams();
    const router = useRouter$1();
    const path = usePathname();
    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [filters, setFilters] = useState(() => filterFields ? parseSearchFilters(filterFields, searchParams) : []);
    // keep in sync when the url changes elsewhere (back/forward, links, Filter); filterFields is
    // left out of deps, as it is usually an inline object and would reset unsubmitted input on each render
    useEffect(() => {
        setSearch(searchParams.get("search") || "");
        setFilters(filterFields ? parseSearchFilters(filterFields, searchParams) : []);
    }, [searchParams]);
    return (jsx("div", { className: "w-32 sm:w-52 shrink-0 grow-0", children: jsx("form", { onSubmit: (e) => {
                e.preventDefault();
                router.push(addLocale((path +
                    setPartialParams({
                        search: search.trim(),
                        page: "",
                        ...(filterFields ? searchFiltersToParams(filterFields, filters, searchParams) : {}),
                    }, searchParams)).replace(/^\/(en|lt)\//, "/"), params.locale));
            }, children: jsxs("div", { className: "join flex w-full pr-2", children: [filterFields ? (jsx(Search, { searchFields: searchFields, filterFields: filterFields, search: search, setSearch: setSearch, filters: filters, setFilters: setFilters })) : (jsx("input", { type: "text", value: search, onChange: (e) => setSearch(e.target.value), name: "search", className: "join-item input input-bordered input-xs outline-0 focus:ring-0 w-full focus:outline-0 focus:border-gray-500", placeholder: t("pagination.searchPlaceholder") })), jsx("button", { className: "join-item btn btn-neutral btn-xs uppercase", type: "submit", children: jsx(MagnifyingGlassIcon, { className: "w-4 h-4" }) })] }) }) }));
};
const PaginatedTable = ({ pagination, title, titleAbove, sortEnum, extraHeading, columns, caption, isSearchable = false, searchableShortcuts = [], addNew, bulkActions, addNewText, displayFilters, displayConfig, renderGridItem, rowClickHref, defaultDisplayAs = "list", toolbarClassName, group, filterFields, searchFields, }) => {
    const router = useRouter$1();
    const params = useParams();
    const searchParams = useSearchParams();
    const t = useTranslations();
    const [selected, setSelected] = React__default.useState([]);
    const [displayAs, setDisplayAs] = useState(defaultDisplayAs || "list");
    const store = useMemo(() => displayConfig?.store ?? new LocalStorage(), [displayConfig]);
    const [configName, setConfigName] = useState(displayConfig?.stored?.loadByDefault || "default");
    const { data: paginationConfigs, refetch: refetchPaginationConfigs } = useQuery({
        enabled: !!displayConfig,
        queryKey: ["paginationConfiguration", displayConfig?.name],
        queryFn: async () => (await store?.getConfig(displayConfig.name, columns)) ?? { columns: {}, loadByDefault: "default" },
        initialData: displayConfig?.stored || {},
        refetchOnWindowFocus: false,
        refetchOnReconnect: false,
    });
    const columnsConfigs = paginationConfigs?.columns ?? {};
    columnsConfigs.default = columns.map((c, i) => ({
        name: isActionColumn(c) ? "action" : c.name,
        enabled: !c.hiddenByDefault,
    }));
    if (!columnsConfigs[configName]) {
        columnsConfigs[configName] = columnsConfigs.default;
    }
    const hotKeys = [];
    if (addNew) {
        hotKeys.push({
            key: "n",
            metaKey: true,
            ctrlKey: true,
            description: t("pagination.addNew"),
            callback: () => {
                router.push(addLocale(addNew.replace(/^\/(en|lt)\//, "/"), params.locale));
            },
        });
    }
    const elements = [];
    if (bulkActions && bulkActions?.length > 0) {
        elements.push([{ link: { bulk: "bulk" }, text: "" }]);
    }
    for (const d of displayFilters || []) {
        if (d.filters.some((filter) => getFilterParam(searchParams, filter) !== null)) {
            const filterToDisplay = {};
            d.filters.forEach((filter) => {
                filterToDisplay[`filter.${filter}`] = getFilterParam(searchParams, filter) || "";
            });
            elements.push([{ text: d.name, link: filterToDisplay }]);
        }
    }
    elements.push(...searchableShortcuts);
    const [hover, setHover] = useState(null);
    const groupedData = useMemo(() => {
        const ggg = {};
        if (group) {
            pagination.data.forEach((item) => {
                const g = group.by(item);
                ggg[g] = ggg[g] ?? [];
                ggg[g].push(item);
            });
        }
        else {
            ggg[""] = pagination.data;
        }
        return ggg;
    }, [group, pagination]);
    const lastToggledId = useRef(null);
    const toggleSelected = (id, checked, withShift) => {
        const ids = Object.values(groupedData)
            .flat()
            .map((model) => model.id);
        const from = lastToggledId.current === null ? -1 : ids.indexOf(lastToggledId.current);
        const to = ids.indexOf(id);
        const range = withShift && from !== -1 && to !== -1 ? ids.slice(Math.min(from, to), Math.max(from, to) + 1) : [id];
        setSelected((prev) => checked ? [...prev, ...range.filter((r) => !prev.includes(r))] : prev.filter((r) => !range.includes(r)));
        lastToggledId.current = id;
    };
    return (jsxs(Fragment, { children: [titleAbove && (jsx(Title, { truncate: typeof titleAbove === "string", outerHeight: "h-28", children: titleAbove })), jsxs("div", { "data-testid": "paginate-table", className: "relative h-screen", "data-test-sort": (pagination.meta.sortBy || []).flat().join("-"), onMouseLeave: () => setHover(null), children: [jsxs("div", { className: cx("absolute z-501 top-16 flex items-center flex-end w-full border-b border-b-base-content/5 h-12 max-w-screen sm:max-w-[calc(100vw-var(--sidebar-width))]", toolbarClassName), children: [jsx("h1", { className: `h-16 flex items-center pl-4 my-0 pr-2 font-bold mr-auto ${searchableShortcuts.length > 0 ? "" : "grow"}`, children: title }), jsx(Hotkeys, { id: "paginatedTable", hotKeys: hotKeys }), (elements.length > 0 || (bulkActions && bulkActions?.length > 0)) && (jsx(HeaderResponsivePaginated, { bulkActions: bulkActions ? { actions: bulkActions, setSelected, selected } : undefined, elements: elements })), extraHeading, addNew && (jsxs(Link, { className: "btn uppercase btn-accent gap-2 justify-end  btn-xs mr-2", href: addLocale(addNew, params.locale), "data-testid": "add-new", children: [jsx(PlusIcon, { className: "w-4 h-4" }), " ", jsx("span", { className: "hidden sm:inline", children: addNewText || t("pagination.addNew") })] })), renderGridItem && (jsxs("div", { className: "join mr-2", children: [jsx("button", { className: cx("btn btn-xs join-item", { "btn-active": displayAs === "grid" }), onClick: () => {
                                            setDisplayAs("grid");
                                            if (displayConfig) {
                                                void store?.setConfig(displayConfig.name, { displayAs: "grid" });
                                            }
                                        }, children: jsx(RectangleStackIcon, { className: "size-4" }) }), jsx("button", { className: cx("btn btn-xs join-item", { "btn-active": displayAs === "list" }), onClick: () => {
                                            setDisplayAs("list");
                                            if (displayConfig) {
                                                void store?.setConfig(displayConfig.name, { displayAs: "list" });
                                            }
                                        }, children: jsx(QueueListIcon, { className: "size-4" }) })] })), isSearchable && jsx(SearchField, { searchFields: searchFields, filterFields: filterFields }), displayConfig && (jsx("div", { className: "pr-2", children: jsx(PaginationConfiguration, { disabled: displayAs !== "list", store: store, name: displayConfig.name, configName: configName, columns: columns, configs: { ...paginationConfigs, columns: columnsConfigs }, setConfigName: (name) => setConfigName(name), refresh: () => void refetchPaginationConfigs() }) }))] }), (pagination.meta.withoutCount ? pagination.data.length === 0 : pagination.meta.totalItems === 0) ? (jsxs(Fragment, { children: [caption, jsxs("div", { className: "text-center pt-40", children: [jsxs("span", { className: "text-base-content/", children: [t("pagination.noItems"), " ", jsx("span", { className: "align-middle text-3xl ", children: "\uD83D\uDE3F" })] }), addNew && (searchParams.get("search") || "") === "" && (jsx("p", { className: "mt-4", children: jsxs(Link, { className: "btn uppercase btn-outline", href: addLocale(addNew, params.locale), children: [jsx(PlusIcon, { width: 20 }), " ", addNewText || t("pagination.tryCreatingOne")] }) }))] })] })) : (jsxs(Fragment, { children: [jsx("div", { className: "overflow-x-auto max-h-screen w-screen sm:w-[calc(100vw-var(--sidebar-width))]", children: displayAs === "grid" && renderGridItem ? (jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4 m-4 2xl:grid-cols-4 pt-28 pb-16", children: pagination.data.map((d) => renderGridItem(d)) })) : (jsxs("table", { className: `${styles$5.table} pb-16 table table-xs sm:table-sm md:table-md table-pin-rows table-pin-cols`, children: [jsx("caption", { className: "mt-28", children: caption ?? "" }), jsx("thead", { className: "top-28 [&>tr]:top-28", children: jsxs("tr", { children: [bulkActions && (jsx("th", { children: jsx(IndeterminateCheckbox, { className: "checkbox checkbox-xs", onChange: (e) => {
                                                                setSelected(e.target.checked ? pagination.data.map((model) => model.id) : []);
                                                            }, indeterminate: selected.length > 0 && selected.length < pagination.data.length, checked: pagination.data.every((model) => selected.includes(model.id)) }) })), columnsConfigs[configName].map((item, i) => {
                                                        const column = columns.find((c) => isActionColumn(c) ? "action" === item.name : c.name === item.name);
                                                        if (!column || !item.enabled) {
                                                            return null;
                                                        }
                                                        if (isActionColumn(column)) {
                                                            return (jsx("th", { className: `${styles$5.thead} ${styles$5.colAction} w-12 max-w-24 text-xs` }, `actions-${i}`));
                                                        }
                                                        const [sortBy, sortOrder] = Array.isArray(pagination.meta.sortBy)
                                                            ? pagination.meta.sortBy[0]
                                                            : ["id", "DESC"];
                                                        const Component = column.pin ? "th" : "td";
                                                        if (column.name && Object.values(sortEnum).includes(`${column.name.toString()}:DESC`)) {
                                                            const order = column.name !== sortBy ? "ASC" : sortOrder === "DESC" ? "ASC" : "DESC";
                                                            return (jsx(Component, { className: `${styles$5.thead} text-xs whitespace-nowrap`, children: jsxs(Link, { prefetch: false, "data-testid": `sort-table-${column.name.toString()}-${order.toLowerCase()}`, ...(sortBy === column.name ? { className: "text-primary" } : {}), href: setPartialParams({
                                                                        page: "1",
                                                                        sortBy: column.name === sortBy
                                                                            ? `${column.name.toString()}:${order}`
                                                                            : `${column.name.toString()}:${order === "ASC" ? "DESC" : "ASC"}`,
                                                                    }, searchParams), children: [column.title, jsx("span", { className: "text-[0.5rem]", children: order === "DESC" ? "▲" : "▼" })] }) }, column.name.toString()));
                                                        }
                                                        return (jsx(Component, { className: `${styles$5.thead} text-xs`, children: column.title }, column.title.toString()));
                                                    })] }) }), Object.entries(groupedData).map(([key, entries]) => {
                                            let g = null;
                                            if (group && key !== "") {
                                                g = (jsx("thead", { className: "top-28 [&>tr]:top-28", children: group.render(entries, columnsConfigs[configName].filter((s) => s && s.enabled).length) }));
                                            }
                                            return (jsxs(Fragment$1, { children: [g, jsx("tbody", { children: entries.map((model, o) => (jsxs("tr", { "data-testid": `table-row-${o}`, onClick: rowClickHref
                                                                ? (event) => {
                                                                    const selection = window.getSelection();
                                                                    if (selection && selection.toString().length > 0) {
                                                                        return;
                                                                    }
                                                                    const target = event.nativeEvent.target;
                                                                    if (target.closest("a") ||
                                                                        target.closest(".action-cell") ||
                                                                        target.closest("button") ||
                                                                        target.closest("input")) {
                                                                        return;
                                                                    }
                                                                    let url = addLocale(rowClickHref(model), params.locale);
                                                                    if (!url.includes("?")) {
                                                                        url += "?" + searchParams.toString();
                                                                    }
                                                                    if (event.ctrlKey || event.metaKey || event.button === 1) {
                                                                        window.open(url, "_blank");
                                                                    }
                                                                    else {
                                                                        router.push(url);
                                                                    }
                                                                }
                                                                : undefined, className: cx({
                                                                [styles$5.selectedRow]: selected.includes(model.id),
                                                                [styles$5.rowHref]: rowClickHref,
                                                                [styles$5.rowHover]: hover === model.id,
                                                            }), onMouseEnter: () => setHover(model.id), children: [bulkActions && (jsx("th", { className: "action-cell", children: jsx("input", { type: "checkbox", className: "checkbox checkbox-xs", onMouseDown: (e) => {
                                                                            // prevent text selection on shift+click
                                                                            if (e.shiftKey) {
                                                                                e.preventDefault();
                                                                            }
                                                                        }, onChange: (e) => {
                                                                            toggleSelected(model.id, e.target.checked, e.nativeEvent.shiftKey ?? false);
                                                                        }, checked: selected.includes(model.id) }) })), columnsConfigs[configName].map((item, i) => {
                                                                    const column = columns.find((c) => isActionColumn(c) ? "action" === item.name : c.name === item.name);
                                                                    if (!column || !item.enabled) {
                                                                        return null;
                                                                    }
                                                                    if (isActionColumn(column)) {
                                                                        return (jsx("th", { className: cx("action-cell", styles$5.colAction, column.className ?? "whitespace-nowrap text-right"), children: jsx("div", { className: styles$5.actionCellContent, children: jsx("div", { className: styles$5.moreActionsContainer, children: jsx(MoreActions, { itemClassName: "btn-neutral", rootClassName: "bg-neutral/60 p-1 rounded-field border border-base-300 shadow-lg", actions: column.actions(model) }) }) }) }, `actions-td-${i}`));
                                                                    }
                                                                    const Component = column.pin ? "th" : "td";
                                                                    if (isFunctionColumn(column)) {
                                                                        return (jsx(Component, { className: column.className, children: column.body(model) }, `actions-td-${i}`));
                                                                    }
                                                                    if (column.type === "date") {
                                                                        return (jsx(Component, { className: column.className ?? "text-nowrap", children: model[column.name] &&
                                                                                (column.format ? (jsx(DateTime, { date: model[column.name], format: column.format })) : (jsx(HumanDate, { date: model[column.name] }))) }, `${model.id}-${column.name.toString()}`));
                                                                    }
                                                                    const translatedValue = column.translate
                                                                        ? t(`${column.translate}.${model[column.name]}`)
                                                                        : model[column.name];
                                                                    if (column.type === "code") {
                                                                        return (jsx(Component, { className: column.className, children: model[column.name] && (jsx("div", { className: "badge badge-sm", children: jsx("code", { children: translatedValue }) })) }, column.name.toString()));
                                                                    }
                                                                    return (jsx(Component, { className: column.className, children: column.truncate ? (jsx(TruncateText, { text: translatedValue, length: column.truncate })) : (translatedValue) }, column.name.toString()));
                                                                })] }, key + "-" + o))) })] }, key));
                                        })] })) }), jsx("div", { className: "absolute box-content left-0 bottom-0 w-full h-16 z-1 border-t border-t-base-content/5", children: jsx("div", { className: "bg-base-100", children: jsxs("div", { className: "flex justify-center items-center", children: [!pagination.meta.withoutCount && (jsx("div", { className: `shrink-1 w-60 text-xs pl-4 ${pagination.meta.totalPages > 1 ? "hidden md:block" : ""}`, children: t("pagination.showing", {
                                                    from: (pagination.meta.currentPage - 1) * pagination.meta.itemsPerPage + 1,
                                                    to: Math.min(pagination.meta.currentPage * pagination.meta.itemsPerPage, pagination.meta.totalItems),
                                                    total: pagination.meta.totalItems,
                                                }) })), jsx("div", { className: "grow text-center h-16", children: pagination.meta.withoutCount ? (jsx(NoCountPagination, { nextPageAvailable: pagination.data.length === pagination.meta.itemsPerPage })) : (pagination.meta.totalPages > 1 && jsx(Pagination, { visiblePages: 5, page: pagination.meta })) }), pagination.meta.totalPages > 1 && (jsxs("div", { className: "shrink-1 w-60 hidden md:block text-xs text-right pr-4", children: [jsx("span", { className: "text-gray-400", children: t("pagination.itemsPerPage") }), " ", limits.map((l) => (jsx(LimitLink, { isActive: pagination.meta.itemsPerPage === l, text: l.toString(), href: setPartialParams({ page: "1", limit: `${l}` }, searchParams) }, l)))] }))] }) }) })] }))] })] }));
};
const PAGINATED_IGNORE_ROW_CLICK = "action-cell";
const LimitLink = ({ href, text, isActive }) => (jsx(Link, { prefetch: false, className: `text-gray-400 hover:text-primary-600 mr-1 ${isActive ? "font-bold text-primary-600" : ""}`, href: href, children: text }));
const TableLink = ({ href, children, className, isLink = true, ...rest }) => {
    if (!isLink) {
        return children;
    }
    return (jsxs(Link, { href: addLocale(href, useParams().locale), ...rest, prefetch: false, className: cx(styles$5.link, className, "link link-primary link-hover"), children: [children, " "] }));
};
const FilterLink = ({ children, className, params, href, }) => {
    const t = useTranslations();
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const isFiltering = !Object.entries(params).every(([key, value]) => searchParams.get(key) === value.toString());
    let p = params;
    if (!isFiltering) {
        p = Object.keys(params).reduce((acc, curr) => {
            acc[curr] = "";
            return acc;
        }, {});
    }
    return (jsxs(Fragment, { children: [href ? jsx(TableLink, { href: href, children: children }) : children, "\u00A0", jsx(TableLink, { "data-tooltip-id": TOOLTIP_GLOBAL_ID, "data-tooltip-content": isFiltering ? t("general.filter") : t("general.clearFilter"), href: `${pathname}${setPartialParams(p, searchParams)}`, children: isFiltering ? (jsx(FunnelIcon, { className: cx(className, "inline size-5 text-primary") })) : (jsx(FunnelIcon$1, { className: cx(className, "inline size-5 text-primary") })) })] }));
};
const TruncateText = ({ text, length }) => (jsx("div", { "data-tooltip-id": TOOLTIP_GLOBAL_ID, "data-tooltip-content": text, className: "text-left text-ellipsis overflow-hidden", style: { width: length }, children: text }));

var styles$2 = {};

const PaginatedTableClient = ({ data, isLoading, columns, sortEnum, }) => {
    const t = useTranslations();
    const [paginationOptions, setPaginationOptions] = useState({
        page: 1,
        sortBy: null,
    });
    return (jsx(Fragment, { children: jsx("div", { className: "overflow-x-auto", children: !isLoading && data?.meta?.totalItems === 0 ? (jsx("div", { className: "px-2 text-gray-500", children: t("pagination.noItems") })) : (jsxs(Fragment, { children: [jsxs("table", { className: "table table-xs", children: [jsx("thead", { children: jsx("tr", { className: "top-28", children: columns.map((column, i) => {
                                        if (isActionColumn(column)) {
                                            return (jsx("th", { className: `${styles$2.thead} ${styles$2.colAction} w-12 max-w-24 text-xs` }, `actions-${i}`));
                                        }
                                        const [sortBy, sortOrder] = Array.isArray(data?.meta.sortBy) ? data.meta.sortBy[0] : ["id", "DESC"];
                                        const Component = column.pin ? "th" : "td";
                                        if (column.name &&
                                            Object.values(sortEnum).includes(`${column.name.toString()}:DESC`)) {
                                            const args = {
                                                className: "inline",
                                                width: 10,
                                            };
                                            return (jsx(Component, { className: `${styles$2.thead} text-xs`, children: jsxs("button", { type: "button", "data-testid": `sort-table-${column.name.toString()}-${sortOrder === "DESC" ? "asc" : "desc"}`, ...(sortBy === column.name ? { className: "text-primary" } : {}), onClick: () => {
                                                        setPaginationOptions({
                                                            ...paginationOptions,
                                                            sortBy: `${column.name.toString()}:${sortOrder === "DESC" ? "ASC" : "DESC"}`,
                                                            page: 1,
                                                        });
                                                    }, children: [column.title, sortOrder === "DESC" ? jsx(ChevronDownIcon, { ...args }) : jsx(ChevronUpIcon, { ...args })] }) }, column.name.toString()));
                                        }
                                        return (jsx(Component, { className: `${styles$2.thead} text-xs`, children: column.title }, column.title.toString()));
                                    }) }) }), jsxs("tbody", { children: [isLoading &&
                                        [0, 1, 2, 3, 4, 5].map((d) => (jsx("tr", { className: styles$2.loading, children: columns.map((_, i) => (jsx("td", { children: jsx("div", { className: "skeleton h-4" }) }, i))) }, d))), data?.data.map((model, o) => (jsx("tr", { "data-testid": `table-row-${o}`, children: columns.map((column, i) => {
                                            if (isActionColumn(column)) {
                                                return (jsx("th", { className: cx("action-cell", styles$2.colAction, column.className ?? "whitespace-nowrap text-right"), children: jsx("div", { className: styles$2.actionCellContent, children: jsx("div", { className: styles$2.moreActionsContainer, children: jsx(MoreActions, { actions: column.actions(model) }) }) }) }, `actions-td-${i}`));
                                            }
                                            const Component = column.pin ? "th" : "td";
                                            if (isFunctionColumn(column)) {
                                                return (jsx(Component, { className: column.className, children: column.body(model) }, `actions-td-${i}`));
                                            }
                                            if (column.type === "date") {
                                                return (jsx(Component, { className: column.className ?? "text-nowrap", children: model[column.name] &&
                                                        (column.format ? (jsx(DateTime, { date: model[column.name], format: column.format })) : (jsx(HumanDate, { date: model[column.name] }))) }, `${model.id}-${column.name.toString()}`));
                                            }
                                            const translatedValue = column.translate
                                                ? t(`${column.translate}.${model[column.name]}`)
                                                : model[column.name];
                                            if (column.type === "code") {
                                                return (jsx(Component, { className: column.className, children: model[column.name] && (jsx("div", { className: "badge badge-sm", children: jsx("code", { children: translatedValue }) })) }, column.name.toString()));
                                            }
                                            return (jsx(Component, { className: column.className, children: translatedValue }, column.name.toString()));
                                        }) }, o)))] })] }), data && typeof data?.meta?.totalPages === "number" && data.meta.totalPages > 1 && (jsx("div", { className: "flex", children: jsx(Pagination, { size: "xs", page: data?.meta, visiblePages: 5, onClick: (page) => setPaginationOptions({ ...paginationOptions, page }) }) }))] })) }) }));
};

const Error$1 = ({ key, error, translationId }) => {
    const t = useTranslations();
    return (jsxs("span", { children: [translationId && t.has(`${translationId}.${key}`) && `${t(`${translationId}.${key}`)}: `, error] }));
};
const FormatErrors = ({ errors, translationId }) => {
    const entries = Object.entries(errors);
    if (entries.length === 1 && entries[0][1].length === 1) {
        return jsx(Error$1, { error: entries[0][1][0], translationId: translationId }, entries[0][0]);
    }
    return (jsx("ul", { children: entries
            .map(([key, value]) => value.map((error, i) => (jsx("li", { children: jsx(Error$1, { error: error, translationId: translationId }, key) }, `${key}-${error}-${i}`))))
            .flat() }));
};
const Archive = ({ title, yes, no, message, archive, onClose, formatErrors, translateId, dialogButtons, onSuccess, children, }) => {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();
    const t = useTranslations();
    const [errors, setErrors] = useState(null);
    const doArchive = () => {
        setIsLoading(true);
        const promise = new Promise((resolve, reject) => {
            archive()
                .then((response) => {
                if (isServerError(response)) {
                    setErrors(response);
                    reject(response);
                    return;
                }
                resolve(true);
                onSuccess?.();
                if (onClose) {
                    onClose();
                }
                else {
                    router.back();
                }
            })
                .catch((e) => {
                captureException(e);
                reject(undefined);
                throw e;
            })
                .finally(() => setIsLoading(false));
        });
        void toast.promise(promise, {
            loading: t("general.deleting"),
            success: t("general.deleted"),
            error: (response) => {
                if (response) {
                    return jsx(GeneralErrorsInToast, { errors: response.errors, translateId: translateId, className: "text-gray-500" });
                }
                return t("general.error");
            },
        });
    };
    return (jsxs(ParallelDialog, { dialogButtons: dialogButtons, onClosed: onClose, title: title, children: [jsx(Hotkeys, { id: "archive", hotKeys: [{ key: "Enter", description: t("archive.yes"), callback: doArchive }] }), errors && (jsx("div", { className: "alert alert-error mb-4", children: formatErrors ? formatErrors(errors) : jsx(FormatErrors, { translationId: translateId, errors: errors.errors }) })), message ?? t("archive.message"), jsx("br", {}), jsx("br", {}), children, jsx("div", { className: "w-full text-center", children: jsxs("div", { className: "mx-auto", children: [jsx("button", { onClick: doArchive, className: "btn btn-error uppercase", disabled: isLoading, "data-testid": "button-archive", children: yes ?? t("archive.yes") }), " ", jsx("button", { className: "btn uppercase", onClick: () => (onClose ? onClose() : router.back()), "data-testid": "button-cancel", children: no ?? t("archive.no") })] }) })] }));
};
const ArchiveButtonWithDialog = ({ title, archive, children, formatErrors, onSuccess, }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    return (jsxs(Fragment, { children: [isOpen &&
                createPortal(jsx(Archive, { onSuccess: onSuccess, title: title, archive: async () => {
                        setIsLoading(true);
                        try {
                            return await archive();
                        }
                        finally {
                            setIsLoading(false);
                        }
                    }, onClose: () => setIsOpen(false), formatErrors: formatErrors }), document.body), children(() => setIsOpen(!isOpen), isLoading)] }));
};

var styles$1 = {"sidebar":"Tooltip-module_sidebar__4Rs5S"};

const TOOLTIP_SIDEBAR_ID = "sidebar";
const Badge = ({ badge, className }) => badge ? jsx("span", { className: cx("badge badge-success badge-xs font-bold", className), children: badge }) : null;
const Item = ({ item, active, children, disableTooltip, forceHover, expanded, onClick, }) => (jsx("li", { children: jsxs(Link, { href: item.href || "/", prefetch: false, onClick: item.onClick
            ? (e) => {
                e.preventDefault();
                onClick?.(e);
                item.onClick();
            }
            : onClick, "data-tooltip-id": expanded ? undefined : TOOLTIP_SIDEBAR_ID, "data-tooltip-content": expanded ? undefined : disableTooltip ? undefined : item.name, "aria-description": disableTooltip ? undefined : item.name, className: cx("hover:bg-white/10 text-white/80 hover:text-white", {
            "bg-white/20": active,
            "justify-center items-center": !expanded,
            "bg-white/10 text-white": forceHover,
        }), children: [jsx(item.icon, { className: cx("mx-auto", { "size-5": expanded, "size-7": !expanded }) }), expanded && item.name, jsx(Badge, { badge: item.badge, className: cx({ "absolute top-0 right-0": !expanded }) }), children] }) }));
const SidebarMenu = ({ menu, active, expanded, onClick, }) => (jsx("ul", { className: cx("menu w-full"), children: menu.map((item, i) => {
        if ((typeof item.items === "function" || (Array.isArray(item.items) && item.items.length > 0)) &&
            item.items &&
            !expanded) {
            return (jsx(Popover, { backgroundColor: "bg-nav-popover/95", placement: "right-start", arrowSize: { width: 10, height: 5 }, title: (ref, props, isOpen) => (jsx("div", { ref: ref, ...props, children: jsx(Item, { disableTooltip: true, item: item, onClick: onClick, active: active(item) || (Array.isArray(item.items) && item.items.some((i) => active(i))), forceHover: isOpen }) })), children: (close) => (jsx("div", { "data-theme": "dim", style: { background: "unset" }, children: Array.isArray(item.items) ? (jsx("ul", { className: "menu p-1", children: item.items?.map((sub, i) => (jsx("li", { children: jsxs(Link, { href: sub.href, onClick: (e) => {
                                    close();
                                    onClick?.(e);
                                }, className: "text-white", children: [jsx(sub.icon, { className: "size-5" }), sub.name, jsx(Badge, { badge: sub.badge })] }) }, i))) })) : (item.items()) })) }, `${item.name}-${i}`));
        }
        if (expanded && Array.isArray(item.items) && item.items.length > 0) {
            const isActive = item.items.some((s) => active(s));
            return (jsx("li", { children: jsxs("details", { className: cx({ "rounded-box bg-gradient-to-b from-white/20 to-white/5": isActive }), open: isActive, children: [jsxs("summary", { className: "hover:bg-white/10 text-white/80 hover:text-white", children: [jsx(item.icon, { className: "mx-auto size-5" }), item.name, jsx(Badge, { badge: item.badge })] }), jsx("ul", { children: item.items.map((sub, i) => (jsx(Item, { onClick: onClick, expanded: expanded, item: sub, active: active(sub) }, `${i}-${sub.name}`))) })] }) }, `${item.name}-${i}`));
        }
        return jsx(Item, { onClick: onClick, expanded: expanded, item: item, active: active(item) }, `${item.name}-${i}`);
    }) }));
const SidebarLayout = ({ sidebarExpanded, onExpandChanged, sideChildren, children, menuIcon, icon, className, }) => {
    const [showSidebar, setShowSidebar] = useState(false);
    const screenSize = useScreenSize();
    const [expanded, setMenuExpanded] = React__default.useState(sidebarExpanded ?? false);
    const menuExpanded = expanded || (screenSize === ScreenSize.xs && showSidebar);
    return (jsxs("div", { className: cx("flex flex-row h-full [--sidebar-width:0rem]", className, {
            "sidebar-expanded sm:[--sidebar-width:15rem]": menuExpanded,
            "sm:[--sidebar-width:6rem]": !menuExpanded,
        }), children: [showSidebar && (jsx("div", { className: "sm:hidden absolute left-0 top-0 bg-black/50 w-full h-full", style: { zIndex: 1000 }, onClick: () => setShowSidebar(!expanded) })), jsxs("div", { className: "sm:hidden absolute h-16 flex items-center", style: { zIndex: 1000 }, children: [icon && jsx("span", { onChange: () => setShowSidebar(!showSidebar), children: icon }), jsxs("label", { className: "px-2 sm:hidden text-black ml-2 mr-2 swap swap-rotate", children: [jsx("input", { type: "checkbox", checked: showSidebar, onChange: () => setShowSidebar(!showSidebar) }), jsx("svg", { className: "swap-off fill-current", xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 512 512", children: jsx("path", { d: "M64,384H448V341.33H64Zm0-106.67H448V234.67H64ZM64,128v42.67H448V128Z" }) }), jsx("svg", { className: "swap-on fill-current", xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 512 512", children: jsx("polygon", { points: "400 145.49 366.51 112 256 222.51 145.49 112 112 145.49 222.51 256 112 366.51 145.49 400 256 289.49 366.51 400 400 366.51 289.49 256 400 145.49" }) })] })] }), jsxs("div", { style: { zIndex: 1001 }, className: cx("print:hidden fixed sm:static left-0 top-0 h-full sm:inline-flex transition-[translate] duration-500 ease-in-out", { "-translate-x-60 sm:translate-x-0": !showSidebar }), children: [jsx("div", { className: cx("relative z-50 shrink-0 column-1 py-2 pl-2 h-full justify-center transition-[width] duration-500 ease-in-out overflow-hidden", { "w-60": menuExpanded, "w-24": !menuExpanded }), children: jsxs("div", { className: "rounded-box flex flex-col h-full overflow-auto pt-14 bg-navigation group", children: [jsx("div", { className: "absolute w-full h-18 left-0 top-2 z-1000", children: jsx("div", { className: "rounded-box h-18 ml-2 pl-4 pt-5 bg-gradient-to-b from-[50%] from-navigation to-transparent", children: menuIcon(menuExpanded) }) }), jsx("button", { onClick: () => {
                                        setMenuExpanded(!menuExpanded);
                                        onExpandChanged(!menuExpanded);
                                    }, className: cx("hidden sm:flex absolute top-8 right-0 z-1001 justify-center btn btn-xs btn-circle border-white/40 hover:border-white text-white/70 hover:text-white bg-navigation transition-[translate,opacity] duration-200 ease-in-out group-hover:opacity-100", { "-translate-x-4": expanded, "opacity-0 right-0": !expanded }), children: menuExpanded ? (jsx(ChevronDoubleLeftIcon, { className: "size-4" })) : (jsx(ChevronDoubleRightIcon, { className: "size-4" })) }), sideChildren(menuExpanded, () => setShowSidebar(false))] }) }), jsx(Tooltip, { id: TOOLTIP_SIDEBAR_ID, place: "right", className: styles$1.sidebar })] }), jsx("div", { className: "grow shirk", children: children })] }));
};

var styles = {"field":"Filter-module_field__vtsXb","fieldDate":"Filter-module_fieldDate__tuqgJ"};

const FilterNumberRange = ({ filter, fieldsetClassName, from, to, options, onConvertValueSubmit = (v) => v ?? "", onCovertFromValue = (v) => v ?? 0, }) => {
    const searchParams = useSearchParams();
    const router = useRouter$1();
    const stringValue = getFilterParam(searchParams, filter) ?? "";
    let defaultFromValue = 0;
    let defaultToValue = 0;
    if (/^\$btw:/.test(stringValue)) {
        const splitted = stringValue.replace(/^\$btw:/, "").split(",");
        defaultFromValue = onCovertFromValue(parseFloat(splitted[0]) ?? 0);
        defaultToValue = onCovertFromValue(parseFloat(splitted[1]) ?? 0);
    }
    else if (/^\$gte:/.test(stringValue)) {
        defaultFromValue = onCovertFromValue(parseFloat(stringValue.replace(/^\$gte:/, "")) ?? 0);
    }
    else if (/^\$lte:/.test(stringValue)) {
        defaultToValue = onCovertFromValue(parseFloat(stringValue.replace(/^\$lte:/, "")) ?? 0);
    }
    const submit = () => {
        let value = "";
        if (fromValue && toValue) {
            value = `$btw:${onConvertValueSubmit(fromValue)},${onConvertValueSubmit(toValue)}`;
        }
        else if (fromValue) {
            value = `$gte:${onConvertValueSubmit(fromValue)}`;
        }
        else if (toValue) {
            value = `$lte:${onConvertValueSubmit(toValue)}`;
        }
        router.replace(setPartialParams({ [`filter.${filter}`]: value, page: "" }, searchParams));
    };
    const [[fromValue, toValue], setValues] = useState([
        defaultFromValue,
        defaultToValue,
    ]);
    return (jsxs("div", { className: cx(fieldsetClassName, styles.field, "join"), children: [jsxs("label", { className: "floating-label grow", children: [jsx(NumericFormat, { ...options, placeholder: from, value: fromValue === 0 ? null : fromValue, className: "input input-xs join-item", onValueChange: (values) => setValues((prev) => [values.floatValue ?? null, prev[1]]), onKeyUp: (e) => {
                            if (e.code === "Enter") {
                                submit();
                            }
                        }, onBlur: () => submit() }), jsx("span", { className: "label-text-alt", children: from })] }), jsxs("label", { className: "floating-label grow", children: [jsx(NumericFormat, { placeholder: to, ...options, value: toValue === 0 ? null : toValue, className: "input input-xs join-item", onValueChange: (values) => setValues((prev) => [prev[0], values.floatValue ?? null]), onKeyUp: (e) => {
                            if (e.code === "Enter") {
                                submit();
                            }
                        }, onBlur: () => submit() }), jsx("span", { className: "label-text-alt", children: to })] })] }));
};
const parseDateFromUri = (val) => {
    const btw = val.match(/^\$btw:(.*),(.*)$/);
    if (btw && btw[1]) {
        return btw[1];
    }
    const match = val.match(/^\$(lte|gte|lt|gt):(.*)$/);
    if (match && match[2]) {
        return match[2];
    }
    // filter expression (`filter=`), e.g. `(dates.startDate=$lte:2026-12-18 OR ...) AND ...`: take the first date
    const expression = val.match(/=\$(lte|gte|lt|gt):([0-9-]+)/);
    if (expression && expression[2]) {
        return expression[2];
    }
    return undefined;
};
const FilterDate = ({ filter, fieldsetClassName, label, mode, defaultValue = null, }) => {
    const searchParams = useSearchParams();
    const router = useRouter$1();
    const dateString = parseDateFromUri((filter ? getFilterParam(searchParams, filter) : searchParams.get("filter")) ?? "");
    const defaultDate = (dateString ? parseDateTime(dateString, null) : null) ?? defaultValue;
    const submit = (date) => {
        const params = { page: "" };
        if (date) {
            if (mode === "btw") {
                params[`filter.${filter}`] =
                    `$btw:${format(startOfDay(date), "yyyy-MM-dd HH:mm:ss")},${format(endOfDay(date), "yyyy-MM-dd HH:mm:ss")}`;
            }
            else if (mode === "gte" || mode === "lte") {
                params[`filter.${filter}`] = `$${mode}:${format(startOfDay(date), "yyyy-MM-dd HH:mm:ss")}`;
            }
        }
        router.replace(setPartialParams(typeof mode === "function" ? { ...mode(date), page: "" } : params, searchParams));
    };
    return (jsx("div", { className: cx(fieldsetClassName), children: jsxs("label", { className: "floating-label grow", children: [jsx(DateInput, { placeholder: label, value: defaultDate, size: "xs", className: "join-item", onChange: (date) => submit(date) }), jsx("span", { className: "label-text-alt", children: label.toString() })] }) }));
};
const FilterDateRange = ({ filter, fieldsetClassName, label, required, }) => {
    const searchParams = useSearchParams();
    const router = useRouter$1();
    let defaultFromValue = null;
    let defaultToValue = null;
    if (Array.isArray(filter)) {
        const stringToValue = getFilterParam(searchParams, filter[0]) ?? "";
        if (/^\$gte:/.test(stringToValue)) {
            defaultFromValue = parse(stringToValue.replace(/^\$gte?:/, ""), "yyyy-MM-dd", new Date());
        }
        const stringFromValue = getFilterParam(searchParams, filter[1]) ?? "";
        if (/^\$lte:/.test(stringFromValue)) {
            defaultToValue = parse(stringFromValue.replace(/^\$lte?:/, ""), "yyyy-MM-dd", new Date());
        }
    }
    else {
        const stringValue = getFilterParam(searchParams, filter) ?? "";
        const btw = getBtwDates(stringValue);
        if (btw) {
            defaultFromValue = btw[0];
            defaultToValue = btw[1];
        }
    }
    const submit = ([fromValue, toValue]) => {
        const params = { page: "" };
        if (fromValue && toValue) {
            params[`filter.${filter}`] =
                `$btw:${format(startOfDay(fromValue), "yyyy-MM-dd HH:mm:ss")},${format(endOfDay(toValue), "yyyy-MM-dd HH:mm:ss")}`;
        }
        else {
            params[`filter.${filter}`] = "";
        }
        router.replace(setPartialParams(params, searchParams));
    };
    const [[fromValue, toValue], setValues] = useState([defaultFromValue, defaultToValue]);
    return (jsx("div", { className: cx(fieldsetClassName, styles.fieldDate), children: jsxs("label", { className: "floating-label grow", children: [jsx(DateRangeInput, { onChange: (d) => {
                        setValues([d?.from ?? null, d?.to ?? null]);
                        if (d?.from && d?.to) {
                            submit([d.from, d.to]);
                        }
                    }, displayHelpers: true, placeholder: label, value: { from: fromValue ?? undefined, to: toValue ?? undefined }, size: "xs", required: required }), jsx("span", { className: "label-text-alt", children: label })] }) }));
};
const FilterText = ({ filter, label, fieldsetClassName, isLike, }) => {
    const searchParams = useSearchParams();
    const defaultValue = (getFilterParam(searchParams, filter) || "").replace(/^\$(ilike|eq|in):/, "") || "";
    const router = useRouter$1();
    const submit = (val) => router.replace(setPartialParams({ [`filter.${filter}`]: val === "" ? "" : `${isLike ? "$ilike:" : "$eq:"}${val}`, page: "" }, searchParams));
    return (jsxs("label", { className: cx("floating-label", styles.field, fieldsetClassName), children: [jsx("span", { children: label }), jsx("input", { type: "text", className: "input input-xs", placeholder: label, defaultValue: typeof defaultValue === "string" ? defaultValue : "", onKeyUp: (e) => {
                    if (e.code === "Enter" && e.target instanceof HTMLInputElement) {
                        submit(e.target.value);
                    }
                }, onBlur: (e) => submit(e.target.value) })] }));
};
const FilterPagination = ({ filter, label, queryFn, queryKey, optionLabel, optionValue = (m) => m.id, groupBy, fieldsetClassName, }) => {
    const searchParams = useSearchParams();
    const router = useRouter$1();
    const param = getFilterParam(searchParams, filter);
    const value = param !== null ? (parseInt(param) ?? null) : null;
    return (jsx(ComboBoxPaginatedFromApiField, { label: label, fieldSetClassName: cx(styles.field, fieldsetClassName), name: filter, size: "xs", className: value ? "select-neutral" : undefined, value: value, optionValue: optionValue, portalEnabled: true, minWidth: 200, required: false, queryFn: queryFn, queryKey: queryKey, optionLabel: optionLabel, groupBy: groupBy, onChange: (m) => {
            const value = m ? `${optionValue(m)}` : "";
            if (searchParams.get(filter) === value) {
                return;
            }
            router.replace(setPartialParams({ [`filter.${filter}`]: value, page: "" }, searchParams));
        } }));
};
const FilterSelectOptions = ({ filter, label, options, fieldsetClassName, }) => {
    const searchParams = useSearchParams();
    const defaultValue = getFilterParam(searchParams, filter) || "";
    const router = useRouter$1();
    const [value, setValue] = useState(defaultValue ?? null);
    return (jsxs("label", { className: cx("floating-label", styles.field, fieldsetClassName), children: [jsx("span", { children: label }), jsx(ComboBox, { placeholder: label, name: filter, size: "xs", value: options.find((o) => o.value === value) || null, optionLabel: (option) => option.label, required: false, options: options, onChange: (m) => {
                    setValue(m?.label ?? null);
                    router.replace(setPartialParams({ page: "", [`filter.${filter}`]: m?.value ? `${m.value}` : "" }, searchParams));
                } })] }));
};
const FilterOptionsExpandable = ({ filter, label, options, isVisible, }) => {
    const searchParams = useSearchParams();
    const values = useMemo(() => {
        const value = [];
        if (/^\$in:/.test(getFilterParam(searchParams, filter) || "")) {
            getFilterParam(searchParams, filter)
                ?.replace(/\$in:/, "")
                .split(",")
                .forEach((v) => {
                if (options.some((o) => o.value === v)) {
                    value.push(v);
                }
            });
        }
        else {
            const valuesString = getFilterParam(searchParams, filter) || "";
            if (options.some((o) => o.value === valuesString)) {
                value.push(valuesString);
            }
        }
        return value;
    }, [searchParams, filter, options]);
    if (isVisible) {
        return (jsx(Popover, { showOnHover: true, showOnClick: true, backgroundColor: "bg-base-200", borderColor: "border-base-300", title: (ref, props) => (jsxs("span", { ref: ref, ...props, className: cx("btn btn-xs uppercase gap-0.5", { "btn-neutral": values.length > 0 }), children: [label, " ", jsx(ChevronDoubleDownIcon, { className: "size-3" })] })), children: jsx("div", { className: "overflow-auto max-h-96", children: jsx("ul", { className: "menu menu-sm", children: options.map((option) => (jsx("li", { children: jsx(Link$1, { className: cx({ "bg-base-300/50 font-bold hover:bg-base-300": values.includes(option.value) }), href: setPartialParams({ page: "", [`filter.${filter}`]: getOptionValue(option.value, values) }, searchParams), children: option.label }) }, option.value))) }) }) }));
    }
    return (jsx("li", { children: jsxs("details", { children: [jsxs("summary", { className: cx({ "font-bold": values.length > 0 }), children: [label, values.length > 0 && ` (${values.length})`] }), jsx("ul", { children: options.map((option) => (jsx("li", { children: jsx(Link$1, { className: cx({ "bg-base-300/50 font-bold hover:bg-base-300": values.includes(option.value) }), href: setPartialParams({ page: "", [`filter.${filter}`]: getOptionValue(option.value, values) }, searchParams), children: option.label }) }, option.value))) })] }) }));
};
const FilterOptions = ({ options, isVisible, }) => {
    const searchParams = useSearchParams();
    const isActive = (option) => {
        for (const [key, value] of Object.entries(option.value)) {
            const all = [...searchParams.getAll(key), ...searchParams.getAll(`${key}[]`)];
            for (const v of value) {
                if (!all.includes(v)) {
                    return false;
                }
            }
        }
        return true;
    };
    const isActiveArr = useMemo(() => options.map((o) => isActive(o)), [searchParams, options]);
    const getHref = (i, option) => {
        if (isActiveArr[i]) {
            const v = {};
            Object.keys(option.value).map((key) => {
                v[key] = [];
            });
            return setPartialParams({ page: "", ...v }, searchParams);
        }
        else {
            return setPartialParams({ page: "", ...option.value }, searchParams);
        }
    };
    if (isVisible) {
        return (jsx("div", { className: "join", children: options.map((option, i) => (jsx(Link$1, { href: getHref(i, option), className: cx("btn btn-xs uppercase join-item", { "btn-neutral": isActive(option) }), children: option.label }, option.label))) }));
    }
    return options.map((option, i) => (jsx("li", { children: jsx(Link$1, { className: cx({ "bg-base-300/50 font-bold hover:bg-base-300": isActive(option) }), href: getHref(i, option), children: option.label }) }, option.label)));
};
const getOptionValue = (value, values, { equals } = {}) => {
    let optionValue = "";
    if (equals) {
        optionValue = values[0] === value ? "" : value;
    }
    else {
        if (values.includes(value)) {
            const vals = values.filter((f) => f !== value);
            if (vals.length > 0) {
                optionValue = `$in:${vals.join(",")}`;
            }
        }
        else {
            if (values.length === 0) {
                optionValue = value;
            }
            else {
                optionValue = `$in:${[...values, value].join(",")}`;
            }
        }
    }
    return optionValue;
};
const FilterDateFromTo = ({ filter, fieldsetClassName, from, to, required, }) => {
    const searchParams = useSearchParams();
    const router = useRouter$1();
    let defaultFromValue = null;
    let defaultToValue = null;
    if (Array.isArray(filter)) {
        const stringToValue = getFilterParam(searchParams, filter[0]) ?? "";
        if (/^\$gte:/.test(stringToValue)) {
            defaultFromValue = parse(stringToValue.replace(/^\$gte?:/, ""), "yyyy-MM-dd", new Date());
        }
        const stringFromValue = getFilterParam(searchParams, filter[1]) ?? "";
        if (/^\$lte:/.test(stringFromValue)) {
            defaultToValue = parse(stringFromValue.replace(/^\$lte?:/, ""), "yyyy-MM-dd", new Date());
        }
    }
    else {
        const stringValue = getFilterParam(searchParams, filter) ?? "";
        const btw = getBtwDates(stringValue);
        if (btw) {
            defaultFromValue = btw[0];
            defaultToValue = btw[1];
        }
    }
    const submit = () => {
        const params = { page: "" };
        if (Array.isArray(filter)) {
            params[`filter.${filter[0]}`] = "";
            params[`filter.${filter[1]}`] = "";
            if (fromValue) {
                params[`filter.${filter[0]}`] = `$gte:${format(fromValue, "yyyy-MM-dd")}`;
            }
            if (toValue) {
                params[`filter.${filter[1]}`] = `$lte:${format(toValue, "yyyy-MM-dd")}`;
            }
        }
        else {
            if (fromValue && toValue) {
                params[`filter.${filter}`] =
                    `$btw:${format(startOfDay(fromValue), "yyyy-MM-dd HH:mm:ss")},${format(endOfDay(toValue), "yyyy-MM-dd HH:mm:ss")}`;
            }
            else if (fromValue) {
                params[`filter.${filter}`] = `$gte:${format(fromValue, "yyyy-MM-dd")}`;
            }
            else if (toValue) {
                params[`filter.${filter}`] = `$lte:${format(toValue, "yyyy-MM-dd")}`;
            }
        }
        router.replace(setPartialParams(params, searchParams));
    };
    const [[fromValue, toValue], setValues] = useState([defaultFromValue, defaultToValue]);
    const timeoutRef = useRef(null);
    const handleBlur = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
            submit();
        }, 100);
    };
    const handleFocus = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
            timeoutRef.current = null;
        }
    };
    return (jsxs("div", { className: cx(fieldsetClassName, styles.fieldDate, "join"), children: [jsxs("label", { className: "floating-label grow", children: [jsx(DateInput, { placeholder: from, value: fromValue, size: "xs", className: "join-item", onChange: (date) => setValues((prev) => [date, prev[1]]), onKeyUp: (e) => {
                            if (e.code === "Enter") {
                                submit();
                            }
                        }, required: required, onFocus: handleFocus, onBlur: handleBlur }), jsx("span", { className: "label-text-alt", children: from })] }), jsxs("label", { className: "floating-label grow", children: [jsx(DateInput, { placeholder: to, value: toValue, size: "xs", className: "join-item", onChange: (date) => setValues((prev) => [prev[0], date]), onKeyUp: (e) => {
                            if (e.code === "Enter") {
                                submit();
                            }
                        }, required: required, onFocus: handleFocus, onBlur: handleBlur }), jsx("span", { className: "label-text-alt", children: to })] })] }));
};

var FilterType;
(function (FilterType) {
    FilterType["TEXT"] = "text";
    FilterType["BOOLEAN"] = "boolean";
    FilterType["PAGINATION"] = "pagination";
    FilterType["DATE_RANGE"] = "date-range";
    FilterType["NUMBER_RANGE"] = "number-range";
    FilterType["OPTIONS"] = "options";
})(FilterType || (FilterType = {}));
const getDefaultValues = (searchParams, filter) => {
    const defaultValues = {};
    let filterIsActive = false;
    for (const [k, v] of Array.from(searchParams.entries())) {
        const key = k.endsWith("[]") ? k.slice(0, -2) : k;
        if (!key.startsWith("filter.") || filter[key.substring("filter.".length)] === undefined) {
            continue;
        }
        const value = Array.isArray(v) ? v[0] : v;
        const type = filter[key.substring("filter.".length)]?.type;
        if (type === FilterType.PAGINATION) {
            if (value.startsWith("$in:")) {
                const vals = value.substring("$in:".length).split(",")
                    .map((v) => parseInt(v, 10))
                    .filter((v) => !isNaN(v));
                defaultValues[key.substring("filter.".length)] = vals;
                if (vals.length > 0) {
                    filterIsActive = true;
                }
                continue;
            }
            const val = parseInt(value, 10) || null;
            defaultValues[key.substring("filter.".length)] = val;
            if (val) {
                filterIsActive = true;
            }
        }
        else if (type === FilterType.OPTIONS) {
            if (value) {
                filterIsActive = true;
                defaultValues[key.substring("filter.".length)] = value;
            }
        }
        else if (type === FilterType.BOOLEAN) {
            if (value === "1" || value === "true") {
                defaultValues[key.substring("filter.".length)] = true;
                filterIsActive = true;
            }
            else if (value === "0" || value === "false") {
                defaultValues[key.substring("filter.".length)] = false;
                filterIsActive = true;
            }
        }
        else if (type === FilterType.DATE_RANGE) {
            const btw = value.match(/^\$btw:(.*),(.*)$/);
            if (btw && btw[1] && btw[2]) {
                const from = parseDateTime(btw[1], null) ?? null;
                const to = parseDateTime(btw[2], null) ?? null;
                if (from || to) {
                    filterIsActive = true;
                }
                defaultValues[key.substring("filter.".length)] = [from, to];
            }
            else if (value.startsWith("$gte:") || value.startsWith("$gt:")) {
                const from = parseDateTime(value.split(":")[1], null);
                if (from) {
                    filterIsActive = true;
                }
                defaultValues[key.substring("filter.".length)] = [from, null];
            }
            else if (value.startsWith("$lte:") || value.startsWith("$lt:")) {
                const to = parseDateTime(value.split(":")[1], null);
                if (to) {
                    filterIsActive = true;
                }
                defaultValues[key.substring("filter.".length)] = [null, to];
            }
            else {
                defaultValues[key.substring("filter.".length)] = [null, null];
            }
        }
        else if (type === FilterType.NUMBER_RANGE) {
            const btw = value.match(/^\$btw:(.*),(.*)$/);
            if (btw && btw[1] && btw[2]) {
                const from = parseInt(btw[1], 10) || null;
                const to = parseInt(btw[2], 10) || null;
                if ((typeof from === "number" && isNaN(from)) || (typeof to === "number" && isNaN(to))) {
                    filterIsActive = true;
                }
                defaultValues[key.substring("filter.".length)] = [from, to];
            }
            else {
                const match = value.match(/^\$(gt|gte|lt|lte):\d+$/);
                if (match && match[1] && match[2]) {
                    const from = parseInt(match[2], 10);
                    if (from) {
                        filterIsActive = true;
                    }
                    defaultValues[key.substring("filter.".length)] = ["gt", "gte"].includes(match[1])
                        ? [from, null]
                        : [null, from];
                }
                else {
                    defaultValues[key.substring("filter.".length)] = [null, null];
                }
            }
        }
        else {
            defaultValues[key.substring("filter.".length)] = value;
            if (value && value !== "") {
                filterIsActive = true;
            }
        }
    }
    return { filterIsActive, defaultValues };
};
const FilterButton = ({ className, filter, onSubmitParams, onParseParams, }) => {
    const router = useRouter$1();
    const t = useTranslations();
    const searchParams = useSearchParams();
    const { filterIsActive, defaultValues } = getDefaultValues(searchParams, filter);
    const { handleSubmit, register, setValue, control, getValues, reset } = useForm({
        defaultValues: async () => (onParseParams ? onParseParams(defaultValues) : defaultValues),
    });
    const paginationValues = useRef({});
    const isFirstRender = useRef(true);
    useEffect(() => {
        // on mount the form is filled by async defaultValues; afterwards follow url changes (back/forward, Search,
        // links), clearing filters which are no longer in the url
        if (isFirstRender.current) {
            isFirstRender.current = false;
        }
        else {
            const values = Object.fromEntries(Object.keys(filter).map((key) => [key, undefined]));
            Object.assign(values, defaultValues);
            reset(onParseParams ? onParseParams(values) : values);
        }
        for (const [key, f] of Object.entries(filter)) {
            if (f.type === FilterType.PAGINATION) {
                const ids = (Array.isArray(defaultValues[key]) ? defaultValues[key] : [defaultValues[key]]).filter((itemId) => itemId && !paginationValues.current[key]?.[itemId]);
                if (ids.length > 0) {
                    f.queryFn({ [`filter.${f.idField ?? "id"}`]: [`$in:${ids.join(",")}`] }).then((res) => {
                        paginationValues.current[key] = paginationValues.current[key] ?? {};
                        for (const item of res.data) {
                            const id = item[f.idField ?? "id"];
                            paginationValues.current[key][id.toString()] = f.optionLabel(item);
                        }
                    });
                }
            }
        }
    }, [searchParams]);
    const watched = useWatch({ control });
    return (jsx(Popover, { placement: "bottom-end", popoverClassName: "w-55 sm:w-70 rounded-box!", showOnClick: true, showOnHover: false, borderColor: "border-gray-300", backgroundColor: "bg-gray-200", title: (ref, props) => (jsx("button", { ref: ref, ...props, className: cx("btn btn-xs", { "btn-accent": filterIsActive }, className), children: filterIsActive ? jsx(FunnelIcon$1, { className: "size-4" }) : jsx(FunnelIcon, { className: "size-4" }) })), children: jsxs("form", { className: "px-2 py-3 space-y-2", onSubmit: handleSubmit((v) => {
                const params = { page: "" };
                v = onSubmitParams ? onSubmitParams(v) : v;
                for (const [key, val] of Object.entries(v)) {
                    if (filter[key].type === FilterType.NUMBER_RANGE) {
                        if (Array.isArray(val)) {
                            if (!val[0] && !val[1]) {
                                params[`filter.${key}`] = "";
                            }
                            else if (!val[1]) {
                                params[`filter.${key}`] = `$gte:${val[0]}`;
                            }
                            else if (!val[0]) {
                                params[`filter.${key}`] = `$lte:${val[1]}`;
                            }
                            else {
                                params[`filter.${key}`] = `$btw:${val[0]},${val[1]}`;
                            }
                        }
                    }
                    else if (filter[key].type === FilterType.BOOLEAN) {
                        if (val === true) {
                            params[`filter.${key}`] = "1";
                        }
                        else if (val === false) {
                            params[`filter.${key}`] = "0";
                        }
                        else {
                            params[`filter.${key}`] = "";
                        }
                    }
                    else if (filter[key].type === FilterType.DATE_RANGE) {
                        if (Array.isArray(val)) {
                            const from = val[0] instanceof Date && isValid(val[0]) ? val[0] : undefined;
                            const to = val[1] instanceof Date && isValid(val[1]) ? val[1] : undefined;
                            if (!from && !to) {
                                params[`filter.${key}`] = "";
                            }
                            else if (!from) {
                                params[`filter.${key}`] = `$lte:${format(to, "yyyy-MM-dd")}`;
                            }
                            else if (!to) {
                                params[`filter.${key}`] = `$gte:${format(from, "yyyy-MM-dd")}`;
                            }
                            else {
                                params[`filter.${key}`] =
                                    `$btw:${format(startOfDay(from), "yyyy-MM-dd HH:mm:ss")},${format(endOfDay(to), "yyyy-MM-dd HH:mm:ss")}`;
                            }
                        }
                    }
                    else if (filter[key].type === FilterType.PAGINATION) {
                        if (Array.isArray(val)) {
                            if (val.length === 0) {
                                params[`filter.${key}`] = "";
                            }
                            else {
                                params[`filter.${key}`] = `$in:${val.join(",")}`;
                            }
                        }
                        else {
                            params[`filter.${key}`] = val?.toString() ?? "";
                        }
                    }
                    else {
                        if (!val || val === "") {
                            params[`filter.${key}`] = "";
                        }
                        else {
                            params[`filter.${key}`] = val.toString();
                        }
                    }
                }
                // setPartialParams writes arrays as `filter.key[]=...`
                for (const [key, val] of Object.entries(params)) {
                    if (key.startsWith("filter.") && typeof val === "string" && val !== "") {
                        params[key] = [val];
                    }
                }
                router.replace(setPartialParams(params, searchParams));
            }, (e) => {
                toast.error(t("general.error"));
                console.error(e);
            }), children: [Object.entries(filter).map(([key, v], i) => (jsxs("div", { className: "", children: [v.type === FilterType.TEXT && jsx(TextFormField, { register: register, label: v.label, name: key, size: "sm" }), v.type === FilterType.NUMBER_RANGE && (jsxs("div", { className: "join", children: [jsx(NumberFormField, { className: "join-item", control: control, label: t("general.fromWithArgs", { value: v.label.toLowerCase() }), name: `${key}.0`, size: "sm", options: v.options }), jsx(NumberFormField, { className: "join-item", control: control, label: t("general.toWithArgs", { value: v.label.toLowerCase() }), name: `${key}.1`, size: "sm", options: v.options })] })), v.type === FilterType.DATE_RANGE && (jsxs("div", { className: "join", children: [jsx(DateFormField, { useDate: true, className: "join-item", control: control, label: t("general.fromWithArgs", { value: v.label.toLowerCase() }), name: `${key}.0`, matcher: Array.isArray(watched[key]) && watched[key][1] instanceof Date
                                        ? { after: watched[key][1] }
                                        : undefined, size: "sm" }), jsx(DateFormField, { useDate: true, className: "join-item", control: control, label: t("general.toWithArgs", { value: v.label.toLowerCase() }), name: `${key}.1`, matcher: Array.isArray(watched[key]) && watched[key][0] instanceof Date
                                        ? { before: watched[key][0] }
                                        : undefined, size: "sm" })] })), v.type === FilterType.PAGINATION && (jsx(Watch, { control: control, name: key, render: (keyVal) => (jsxs(Fragment, { children: [jsx(ComboBoxPaginatedFromApiField, { value: null, queryFn: v.queryFn, queryKey: v.queryKey, optionLabel: v.optionLabel, optionValue: v.idField ? (c) => c[v.idField] : undefined, groupBy: v.groupBy, portalEnabled: true, label: v.label, name: key, size: "sm", onChange: (val) => {
                                            if (typeof keyVal === "undefined" || keyVal === null) {
                                                keyVal = [];
                                            }
                                            const id = val[v.idField ?? "id"];
                                            paginationValues.current[key] = paginationValues.current[key] ?? {};
                                            if (!paginationValues.current[key][id.toString()]) {
                                                paginationValues.current[key][id.toString()] = v.optionLabel(val);
                                            }
                                            if (Array.isArray(keyVal)) {
                                                const b = [...keyVal, id];
                                                setValue(key, b);
                                                return;
                                            }
                                            setValue(key, id);
                                        } }), Array.isArray(keyVal) &&
                                        keyVal.length > 0 &&
                                        keyVal.map((val, i) => (jsxs("span", { className: "badge badge-xs", children: [paginationValues.current[key]?.[val] ?? val, jsx("button", { type: "button", onClick: () => {
                                                        if (Array.isArray(keyVal)) {
                                                            const b = [...keyVal];
                                                            b.splice(i, 1);
                                                            setValue(key, b);
                                                        }
                                                        else {
                                                            setValue(key, undefined);
                                                        }
                                                    }, children: jsx(XMarkIcon, { className: "size-3" }) })] }, JSON.stringify(val) + "_" + i)))] })) })), v.type === FilterType.BOOLEAN && (jsxs("div", { className: "join w-full", children: [jsx("button", { type: "button", className: cx("btn grow btn-xs join-item", { "btn-neutral": watched[key] === true }), onClick: () => (watched[key] === true ? setValue(key, undefined) : setValue(key, true)), children: v.label.toUpperCase() }), jsx("button", { onClick: () => (watched[key] === false ? setValue(key, undefined) : setValue(key, false)), className: cx("btn grow btn-xs join-item", { "btn-neutral": watched[key] === false }), type: "button", children: `${t("general.no").toUpperCase()} ${v.label.toUpperCase()}` })] })), v.type === FilterType.OPTIONS && (jsx("div", { className: cx("join w-full", { "join-vertical": Object.entries(v.options ?? {}).length > 2 }), children: Object.entries(v.options ?? {}).map(([value, label]) => (jsx("button", { className: cx("btn grow btn-xs join-item", { "btn-neutral": watched[key] === value }), type: "button", onClick: () => (watched[key] === value ? setValue(key, undefined) : setValue(key, value)), children: label }, value))) }))] }, `${key}-${i}`))), jsx(SaveButton, { className: "btn-sm w-full", children: t("general.filter") })] }) }));
};

export { AlertErrors, Archive, ArchiveButtonWithDialog, Backdrop, BulkActions, BulkDropDownActions, CheckboxField, CheckboxFormField, ComboBox, ComboBoxField, ComboBoxFormField, ComboBoxFromApi, ComboBoxFromApiField, ComboBoxFromApiFormField, ComboBoxOption, ComboBoxPaginatedFromApi, ComboBoxPaginatedFromApiField, ComboBoxPaginatedFromApiFormField, ConfirmSave, DateField, DateFormField, DateInput, DateRangeField, DateRangeInput, DateTime, DateTimeFormField, DateTimePicker, FilterButton, FilterDate, FilterDateFromTo, FilterDateRange, FilterLink, FilterNumberRange, FilterOptions, FilterOptionsExpandable, FilterPagination, FilterSelectOptions, FilterText, FilterType, GeneralErrors, GeneralErrorsInToast, HeaderResponsive, HeaderResponsivePaginated, HumanDate, IndeterminateCheckbox, InputErrors, Label, LoadingComponent, LocalStorage, MoreActions, NoCountPagination, NumberFormField, PAGINATED_IGNORE_ROW_CLICK, PaginatedTable, PaginatedTableClient, Pagination, ParallelDialog, ParallelDialogButtons, Popover, PortalSSR, RadioBoxField, Required, SaveButton, ScreenSize, Search, Select, SelectField, SelectFormField, SelectFromApi, SelectFromApiField, SelectFromApiFormField, SelectOption, SelectPaginatedFromApi, SelectPaginatedFromApiField, SelectPaginatedFromApiFormField, SideDialog, SidebarLayout, SidebarMenu, TOOLTIP_GLOBAL_ID, TOOLTIP_PARALLEL_ID, TOOLTIP_SIDEBAR_ID, TableLink, TextField, TextFormField, TextareaFormField, TimeFormField, TimePicker, Title, Toaster, addServerErrors, getFilterParam, getNextPageParam, getPreviousPageParam, isActionColumn, isFunctionColumn, isParamActive, isServerError, mapToDot, parseSearchFilters, searchFiltersToParams, setPartialParams, useFormSubmit, useHydrated, useScreenSize };
//# sourceMappingURL=index.js.map
