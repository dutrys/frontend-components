import { useParams, usePathname, useSearchParams } from "next/navigation";
import { useRouter } from "next-nprogress-bar";
import {
  FunnelIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  QueueListIcon,
  RectangleStackIcon,
} from "@heroicons/react/24/outline";
import { FunnelIcon as FunnelIconSolid } from "@heroicons/react/24/solid";
import { MoreActions, MoreActionType } from "./MoreAction";
import { NoCountPagination, Pagination } from "./Pagination";
import { useTranslations } from "next-intl";
import React, { Fragment, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import styles from "./PaginatedTable.module.css";
import cx from "classnames";
import { addLocale, Link } from "./Link";
import { Hotkeys } from "../HotKeys";
import { HeaderResponsivePaginated } from "./HeaderResponsivePaginated";
import { PaginationConfiguration } from "./Configuration";
import { LocalStorage, PaginationSettings, StorageInterface } from "./StorageInterface";
import { useQuery } from "@tanstack/react-query";
import { getFilterParam, ResponseMeta, setPartialParams } from "../utils/paginate";
import { IndeterminateCheckbox } from "../form/Input";
import { DateTime } from "../utils/DateTime";
import { HumanDate } from "../utils/HumanDate";
import { TOOLTIP_GLOBAL_ID } from "../utils/Toaster";
import { Title } from "../Title";
import { FilterFields, parseSearchFilters, Search, SearchFilter, searchFiltersToParams } from "./Search";

const limits = [10, 20, 50, 100];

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
export type ColumnType<TModel> =
  | SimpleColumn<TModel>
  | FunctionColumn<TModel>
  | ActionColumn<TModel>
  | DateColumn<TModel>;

export const isActionColumn = <TModel = any,>(column: ColumnType<TModel>): column is ActionColumn<TModel> =>
  typeof column === "object" && (column as any).type === "actions";

export const isFunctionColumn = <TModel = any,>(column: ColumnType<TModel>): column is FunctionColumn<TModel> =>
  typeof column === "object" && typeof (column as any).body === "function";

const SearchField = ({ filterFields, searchFields }: { searchFields?: string[]; filterFields?: FilterFields }) => {
  const t = useTranslations();
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [filters, setFilters] = useState<SearchFilter[]>(() =>
    filterFields ? parseSearchFilters(filterFields, searchParams) : [],
  );
  // keep in sync when the url changes elsewhere (back/forward, links, Filter); filterFields is
  // left out of deps, as it is usually an inline object and would reset unsubmitted input on each render
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setFilters(filterFields ? parseSearchFilters(filterFields, searchParams) : []);
  }, [searchParams]);
  return (
    <div className="w-32 sm:w-52 shrink-0 grow-0">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          router.push(
            addLocale(
              (
                path +
                setPartialParams(
                  {
                    search: search.trim(),
                    page: "",
                    ...(filterFields ? searchFiltersToParams(filterFields, filters, searchParams) : {}),
                  },
                  searchParams,
                )
              ).replace(/^\/(en|lt)\//, "/"),
              params.locale as string,
            ),
          );
        }}
      >
        {/* block level, as inline-flex aligns to the baseline which drops when expanded Search is absolute */}
        <div className="join flex w-full pr-2">
          {filterFields ? (
            <Search
              searchFields={searchFields}
              filterFields={filterFields}
              search={search}
              setSearch={setSearch}
              filters={filters}
              setFilters={setFilters}
            />
          ) : (
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              name="search"
              className="join-item input input-bordered input-xs outline-0 focus:ring-0 w-full focus:outline-0 focus:border-gray-500"
              placeholder={t("pagination.searchPlaceholder")}
            />
          )}
          <button className="join-item btn btn-neutral btn-xs uppercase" type="submit">
            <MagnifyingGlassIcon className="w-4 h-4" />
          </button>
        </div>
      </form>
    </div>
  );
};

export const PaginatedTable = <TModel extends { data: { id: number }[]; meta: ResponseMeta }>({
  pagination,
  title,
  titleAbove,
  sortEnum,
  extraHeading,
  columns,
  caption,
  isSearchable = false,
  searchableShortcuts = [],
  addNew,
  bulkActions,
  addNewText,
  displayFilters,
  displayConfig,
  renderGridItem,
  rowClickHref,
  defaultDisplayAs = "list",
  toolbarClassName,
  group,
  filterFields,
  searchFields,
}: {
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
}) => {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const t = useTranslations();
  const [selected, setSelected] = React.useState<number[]>([]);
  const [displayAs, setDisplayAs] = useState<"list" | "grid">(defaultDisplayAs || "list");

  const store: StorageInterface<TModel["data"][number]> = useMemo(
    () => displayConfig?.store ?? new LocalStorage(),
    [displayConfig],
  );
  const [configName, setConfigName] = useState(displayConfig?.stored?.loadByDefault || "default");

  const { data: paginationConfigs, refetch: refetchPaginationConfigs } = useQuery({
    enabled: !!displayConfig,
    queryKey: ["paginationConfiguration", displayConfig?.name],
    queryFn: async () =>
      (await store?.getConfig(displayConfig!.name, columns)) ?? { columns: {}, loadByDefault: "default" },
    initialData: displayConfig?.stored || {},
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const columnsConfigs: PaginationSettings["columns"] = paginationConfigs?.columns ?? {};
  columnsConfigs.default = columns.map((c, i) => ({
    name: isActionColumn(c) ? "action" : (c.name as string),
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
      description: t("pagination.addNew" as any),
      callback: () => {
        router.push(addLocale(addNew.replace(/^\/(en|lt)\//, "/"), params.locale as string));
      },
    });
  }

  const elements: (
    | { link: Record<string, string>; text: string }[]
    | ((isVisible: boolean) => ReactNode)
    | ReactNode
  )[] = [];

  if (bulkActions && bulkActions?.length > 0) {
    elements.push([{ link: { bulk: "bulk" }, text: "" }]);
  }

  for (const d of displayFilters || []) {
    if (d.filters.some((filter) => getFilterParam(searchParams, filter) !== null)) {
      const filterToDisplay: Record<string, string> = {};
      d.filters.forEach((filter) => {
        filterToDisplay[`filter.${filter}`] = getFilterParam(searchParams, filter) || "";
      });

      elements.push([{ text: d.name, link: filterToDisplay }]);
    }
  }

  elements.push(...searchableShortcuts);

  const [hover, setHover] = useState<number | null>(null);

  const groupedData = useMemo(() => {
    const ggg: Record<string, TModel["data"][number][]> = {};
    if (group) {
      pagination.data.forEach((item) => {
        const g = group.by(item);
        ggg[g] = ggg[g] ?? [];
        ggg[g].push(item);
      });
    } else {
      ggg[""] = pagination.data;
    }
    return ggg;
  }, [group, pagination]);

  const lastToggledId = useRef<number | null>(null);
  const toggleSelected = (id: number, checked: boolean, withShift: boolean) => {
    const ids = Object.values(groupedData)
      .flat()
      .map((model) => model.id);
    const from = lastToggledId.current === null ? -1 : ids.indexOf(lastToggledId.current);
    const to = ids.indexOf(id);
    const range = withShift && from !== -1 && to !== -1 ? ids.slice(Math.min(from, to), Math.max(from, to) + 1) : [id];

    setSelected((prev) =>
      checked ? [...prev, ...range.filter((r) => !prev.includes(r))] : prev.filter((r) => !range.includes(r)),
    );
    lastToggledId.current = id;
  };

  return (
    <>
      {titleAbove && (
        <Title truncate={typeof titleAbove === "string"} outerHeight="h-28">
          {titleAbove}
        </Title>
      )}
      <div
        data-testid="paginate-table"
        className="relative h-screen"
        data-test-sort={(pagination.meta.sortBy || []).flat().join("-")}
        onMouseLeave={() => setHover(null)}
      >
        <div
          className={cx(
            "absolute z-501 top-16 flex items-center flex-end w-full border-b border-b-base-content/5 h-12 max-w-screen sm:max-w-[calc(100vw-var(--sidebar-width))]",
            toolbarClassName,
          )}
        >
          <h1
            className={`h-16 flex items-center pl-4 my-0 pr-2 font-bold mr-auto ${searchableShortcuts.length > 0 ? "" : "grow"}`}
          >
            {title}
          </h1>
          <Hotkeys id="paginatedTable" hotKeys={hotKeys} />

          {(elements.length > 0 || (bulkActions && bulkActions?.length > 0)) && (
            <HeaderResponsivePaginated
              bulkActions={bulkActions ? { actions: bulkActions, setSelected, selected } : undefined}
              elements={elements}
            />
          )}
          {extraHeading}
          {addNew && (
            <Link
              className="btn uppercase btn-accent gap-2 justify-end  btn-xs mr-2"
              href={addLocale(addNew, params.locale as string)}
              data-testid="add-new"
            >
              <PlusIcon className="w-4 h-4" />{" "}
              <span className="hidden sm:inline">{addNewText || t("pagination.addNew")}</span>
            </Link>
          )}
          {renderGridItem && (
            <div className="join mr-2">
              <button
                className={cx("btn btn-xs join-item", { "btn-active": displayAs === "grid" })}
                onClick={() => {
                  setDisplayAs("grid");
                  if (displayConfig) {
                    void store?.setConfig(displayConfig.name, { displayAs: "grid" });
                  }
                }}
              >
                <RectangleStackIcon className="size-4" />
              </button>
              <button
                className={cx("btn btn-xs join-item", { "btn-active": displayAs === "list" })}
                onClick={() => {
                  setDisplayAs("list");
                  if (displayConfig) {
                    void store?.setConfig(displayConfig.name, { displayAs: "list" });
                  }
                }}
              >
                <QueueListIcon className="size-4" />
              </button>
            </div>
          )}
          {isSearchable && <SearchField searchFields={searchFields} filterFields={filterFields} />}

          {displayConfig && (
            <div className="pr-2">
              <PaginationConfiguration
                disabled={displayAs !== "list"}
                store={store}
                name={displayConfig.name}
                configName={configName}
                columns={columns}
                configs={{ ...paginationConfigs, columns: columnsConfigs }}
                setConfigName={(name) => setConfigName(name)}
                refresh={() => void refetchPaginationConfigs()}
              />
            </div>
          )}
        </div>

        {(pagination.meta.withoutCount ? pagination.data.length === 0 : pagination.meta.totalItems === 0) ? (
          <>
            {caption}
            <div className="text-center pt-40">
              <span className="text-base-content/">
                {t("pagination.noItems")} <span className="align-middle text-3xl ">😿</span>
              </span>
              {addNew && (searchParams.get("search") || "") === "" && (
                <p className="mt-4">
                  <Link className="btn uppercase btn-outline" href={addLocale(addNew, params.locale as string)}>
                    <PlusIcon width={20} /> {addNewText || t("pagination.tryCreatingOne")}
                  </Link>
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="overflow-x-auto max-h-screen w-screen sm:w-[calc(100vw-var(--sidebar-width))]">
              {displayAs === "grid" && renderGridItem ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 m-4 2xl:grid-cols-4 pt-28 pb-16">
                  {pagination.data.map((d) => renderGridItem(d))}
                </div>
              ) : (
                <table
                  className={`${styles.table} pb-16 table table-xs sm:table-sm md:table-md table-pin-rows table-pin-cols`}
                >
                  <caption className="mt-28">{caption ?? ""}</caption>
                  <thead className="top-28 [&>tr]:top-28">
                    <tr>
                      {bulkActions && (
                        <th>
                          <IndeterminateCheckbox
                            className="checkbox checkbox-xs"
                            onChange={(e) => {
                              setSelected(e.target.checked ? pagination.data.map((model) => model.id) : []);
                            }}
                            indeterminate={selected.length > 0 && selected.length < pagination.data.length}
                            checked={pagination.data.every((model) => selected.includes(model.id))}
                          />
                        </th>
                      )}
                      {columnsConfigs[configName].map((item, i) => {
                        const column = columns.find((c) =>
                          isActionColumn(c) ? "action" === item.name : (c.name as string) === item.name,
                        );
                        if (!column || !item.enabled) {
                          return null;
                        }
                        if (isActionColumn(column)) {
                          return (
                            <th
                              key={`actions-${i}`}
                              className={`${styles.thead} ${styles.colAction} w-12 max-w-24 text-xs`}
                            ></th>
                          );
                        }

                        const [sortBy, sortOrder] = Array.isArray(pagination.meta.sortBy)
                          ? pagination.meta.sortBy[0]
                          : ["id", "DESC"];
                        const Component: React.ElementType = column.pin ? "th" : "td";
                        if (column.name && Object.values(sortEnum).includes(`${column.name.toString()}:DESC`)) {
                          const order = column.name !== sortBy ? "ASC" : sortOrder === "DESC" ? "ASC" : "DESC";
                          return (
                            <Component
                              key={column.name.toString()}
                              className={`${styles.thead} text-xs whitespace-nowrap`}
                            >
                              <Link
                                prefetch={false}
                                data-testid={`sort-table-${column.name.toString()}-${order.toLowerCase()}`}
                                {...(sortBy === column.name ? { className: "text-primary" } : {})}
                                href={setPartialParams(
                                  {
                                    page: "1",
                                    sortBy:
                                      column.name === sortBy
                                        ? `${column.name.toString()}:${order}`
                                        : `${column.name.toString()}:${order === "ASC" ? "DESC" : "ASC"}`,
                                  },
                                  searchParams,
                                )}
                              >
                                {column.title}
                                <span className="text-[0.5rem]">{order === "DESC" ? "▲" : "▼"}</span>
                              </Link>
                            </Component>
                          );
                        }

                        return (
                          <Component key={column.title.toString()} className={`${styles.thead} text-xs`}>
                            {column.title}
                          </Component>
                        );
                      })}
                    </tr>
                  </thead>
                  {Object.entries(groupedData).map(([key, entries]) => {
                    let g: React.ReactNode = null;
                    if (group && key !== "") {
                      g = (
                        <thead className="top-28 [&>tr]:top-28">
                          {group.render(entries, columnsConfigs[configName].filter((s) => s && s.enabled).length)}
                        </thead>
                      );
                    }

                    return (
                      <Fragment key={key}>
                        {g}
                        <tbody>
                          {entries.map((model: TModel["data"][number], o: number) => (
                            <tr
                              key={key + "-" + o}
                              data-testid={`table-row-${o}`}
                              onClick={
                                rowClickHref
                                  ? (event) => {
                                      const selection = window.getSelection();
                                      if (selection && selection.toString().length > 0) {
                                        return;
                                      }
                                      const target = event.nativeEvent.target as HTMLElement;
                                      if (
                                        target.closest("a") ||
                                        target.closest(".action-cell") ||
                                        target.closest("button") ||
                                        target.closest("input")
                                      ) {
                                        return;
                                      }

                                      let url = addLocale(rowClickHref(model), params.locale as string);
                                      if (!url.includes("?")) {
                                        url += "?" + searchParams.toString();
                                      }

                                      if (event.ctrlKey || event.metaKey || event.button === 1) {
                                        window.open(url, "_blank");
                                      } else {
                                        router.push(url);
                                      }
                                    }
                                  : undefined
                              }
                              className={cx({
                                [styles.selectedRow]: selected.includes(model.id),
                                [styles.rowHref]: rowClickHref,
                                [styles.rowHover]: hover === model.id,
                              })}
                              onMouseEnter={() => setHover(model.id)}
                            >
                              {bulkActions && (
                                <th className="action-cell">
                                  <input
                                    type="checkbox"
                                    className="checkbox checkbox-xs"
                                    onMouseDown={(e) => {
                                      // prevent text selection on shift+click
                                      if (e.shiftKey) {
                                        e.preventDefault();
                                      }
                                    }}
                                    onChange={(e) => {
                                      toggleSelected(
                                        model.id,
                                        e.target.checked,
                                        (e.nativeEvent as MouseEvent).shiftKey ?? false,
                                      );
                                    }}
                                    checked={selected.includes(model.id)}
                                  />
                                </th>
                              )}
                              {columnsConfigs[configName].map((item, i) => {
                                const column = columns.find((c) =>
                                  isActionColumn(c) ? "action" === item.name : (c.name as string) === item.name,
                                );
                                if (!column || !item.enabled) {
                                  return null;
                                }
                                if (isActionColumn(column)) {
                                  return (
                                    <th
                                      key={`actions-td-${i}`}
                                      className={cx(
                                        "action-cell",
                                        styles.colAction,
                                        column.className ?? "whitespace-nowrap text-right",
                                      )}
                                    >
                                      <div className={styles.actionCellContent}>
                                        <div className={styles.moreActionsContainer}>
                                          <MoreActions
                                            itemClassName="btn-neutral"
                                            rootClassName="bg-neutral/60 p-1 rounded-field border border-base-300 shadow-lg"
                                            actions={column.actions(model)}
                                          />
                                        </div>
                                      </div>
                                    </th>
                                  );
                                }

                                const Component: React.ElementType = column.pin ? "th" : "td";
                                if (isFunctionColumn(column)) {
                                  return (
                                    <Component key={`actions-td-${i}`} className={column.className}>
                                      {column.body(model)}
                                    </Component>
                                  );
                                }
                                if (column.type === "date") {
                                  return (
                                    <Component
                                      key={`${model.id}-${column.name.toString()}`}
                                      className={column.className ?? "text-nowrap"}
                                    >
                                      {model[column.name] &&
                                        (column.format ? (
                                          <DateTime date={model[column.name] as string} format={column.format} />
                                        ) : (
                                          <HumanDate date={model[column.name] as string} />
                                        ))}
                                    </Component>
                                  );
                                }

                                const translatedValue = column.translate
                                  ? t(`${column.translate}.${model[column.name]}` as any)
                                  : (model[column.name] as string);
                                if (column.type === "code") {
                                  return (
                                    <Component key={column.name.toString()} className={column.className}>
                                      {model[column.name] && (
                                        <div className="badge badge-sm">
                                          <code>{translatedValue}</code>
                                        </div>
                                      )}
                                    </Component>
                                  );
                                }
                                return (
                                  <Component key={column.name.toString()} className={column.className}>
                                    {column.truncate ? (
                                      <TruncateText text={translatedValue} length={column.truncate} />
                                    ) : (
                                      translatedValue
                                    )}
                                  </Component>
                                );
                              })}
                            </tr>
                          ))}
                        </tbody>
                      </Fragment>
                    );
                  })}
                </table>
              )}
            </div>
            <div className="absolute box-content left-0 bottom-0 w-full h-16 z-1 border-t border-t-base-content/5">
              <div className="bg-base-100">
                <div className="flex justify-center items-center">
                  {!pagination.meta.withoutCount && (
                    <div
                      className={`shrink-1 w-60 text-xs pl-4 ${pagination.meta.totalPages > 1 ? "hidden md:block" : ""}`}
                    >
                      {t("pagination.showing", {
                        from: (pagination.meta.currentPage - 1) * pagination.meta.itemsPerPage + 1,
                        to: Math.min(
                          pagination.meta.currentPage * pagination.meta.itemsPerPage,
                          pagination.meta.totalItems,
                        ),
                        total: pagination.meta.totalItems,
                      })}
                    </div>
                  )}
                  <div className="grow text-center h-16">
                    {pagination.meta.withoutCount ? (
                      <NoCountPagination nextPageAvailable={pagination.data.length === pagination.meta.itemsPerPage} />
                    ) : (
                      pagination.meta.totalPages > 1 && <Pagination visiblePages={5} page={pagination.meta} />
                    )}
                  </div>
                  {pagination.meta.totalPages > 1 && (
                    <div className="shrink-1 w-60 hidden md:block text-xs text-right pr-4">
                      <span className="text-gray-400">{t("pagination.itemsPerPage")}</span>{" "}
                      {limits.map((l) => (
                        <LimitLink
                          isActive={pagination.meta.itemsPerPage === l}
                          key={l}
                          text={l.toString()}
                          href={setPartialParams({ page: "1", limit: `${l}` }, searchParams)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export const PAGINATED_IGNORE_ROW_CLICK = "action-cell";

const LimitLink = ({ href, text, isActive }: { href: string; text: string; isActive: boolean }) => (
  <Link
    prefetch={false}
    className={`text-gray-400 hover:text-primary-600 mr-1 ${isActive ? "font-bold text-primary-600" : ""}`}
    href={href}
  >
    {text}
  </Link>
);

export const TableLink = ({
  href,
  children,
  className,
  isLink = true,
  ...rest
}: {
  className?: string;
  href: string;
  children: ReactNode;
  isLink?: boolean;
}) => {
  if (!isLink) {
    return children;
  }
  return (
    <Link
      href={addLocale(href, useParams().locale as string)}
      {...rest}
      prefetch={false}
      className={cx(styles.link, className, "link link-primary link-hover")}
    >
      {children}{" "}
    </Link>
  );
};

export const FilterLink = ({
  children,
  className,
  params,
  href,
}: {
  className: string;
  children?: string;
  params: Record<string, string | number>;
  href?: string;
}) => {
  const t = useTranslations();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const isFiltering = !Object.entries(params).every(([key, value]) => searchParams.get(key) === value.toString());
  let p = params;
  if (!isFiltering) {
    p = Object.keys(params).reduce(
      (acc, curr) => {
        acc[curr] = "";
        return acc;
      },
      {} as Record<string, string>,
    );
  }

  return (
    <>
      {href ? <TableLink href={href}>{children}</TableLink> : children}&nbsp;
      <TableLink
        data-tooltip-id={TOOLTIP_GLOBAL_ID}
        data-tooltip-content={isFiltering ? t("general.filter") : t("general.clearFilter")}
        href={`${pathname}${setPartialParams(p, searchParams)}`}
      >
        {isFiltering ? (
          <FunnelIcon className={cx(className, "inline size-5 text-primary")} />
        ) : (
          <FunnelIconSolid className={cx(className, "inline size-5 text-primary")} />
        )}
      </TableLink>
    </>
  );
};

const TruncateText = ({ text, length }: { text: string; length: number }) => (
  <div
    data-tooltip-id={TOOLTIP_GLOBAL_ID}
    data-tooltip-content={text}
    className="text-left text-ellipsis overflow-hidden"
    style={{ width: length }}
  >
    {text}
  </div>
);
