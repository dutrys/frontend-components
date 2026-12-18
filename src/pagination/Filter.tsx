import { useSearchParams } from "next/navigation";
import { useRouter } from "next-nprogress-bar";
import cx from "classnames";
import React, { useMemo, useRef, useState } from "react";
import styles from "./Filter.module.css";
import { NumericFormat, NumericFormatProps } from "react-number-format";
import { endOfDay, format, parse, startOfDay } from "date-fns";
import Link from "next/link";
import { ChevronDoubleDownIcon } from "@heroicons/react/24/outline";
import { getFilterParam, PaginateQuery, ResponseMeta, setPartialParams } from "../utils/paginate";
import { ComboBoxPaginatedFromApiField } from "../form/Input";
import { ComboBox } from "../form/ComboBox";
import { Popover } from "../dialog/Popover";
import { DateInput, DateRangeInput } from "../form/DateInput";
import { getBtwDates, parseDateTime } from "../utils/date";

export const FilterNumberRange = ({
  filter,
  fieldsetClassName,
  from,
  to,
  options,
  onConvertValueSubmit = (v) => v ?? "",
  onCovertFromValue = (v) => v ?? 0,
}: {
  fieldsetClassName?: string;
  filter: string;
  from: string;
  to: string;
  options?: NumericFormatProps;
  onConvertValueSubmit: (value: number | null) => string | number;
  onCovertFromValue: (value: number | null) => number;
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const stringValue = getFilterParam(searchParams, filter) ?? "";
  let defaultFromValue = 0;
  let defaultToValue = 0;
  if (/^\$btw:/.test(stringValue)) {
    const splitted = stringValue.replace(/^\$btw:/, "").split(",");
    defaultFromValue = onCovertFromValue(parseFloat(splitted[0]) ?? 0);
    defaultToValue = onCovertFromValue(parseFloat(splitted[1]) ?? 0);
  } else if (/^\$gte:/.test(stringValue)) {
    defaultFromValue = onCovertFromValue(parseFloat(stringValue.replace(/^\$gte:/, "")) ?? 0);
  } else if (/^\$lte:/.test(stringValue)) {
    defaultToValue = onCovertFromValue(parseFloat(stringValue.replace(/^\$lte:/, "")) ?? 0);
  }

  const submit = () => {
    let value = "";
    if (fromValue && toValue) {
      value = `$btw:${onConvertValueSubmit(fromValue)},${onConvertValueSubmit(toValue)}`;
    } else if (fromValue) {
      value = `$gte:${onConvertValueSubmit(fromValue)}`;
    } else if (toValue) {
      value = `$lte:${onConvertValueSubmit(toValue)}`;
    }
    router.replace(setPartialParams({ [`filter.${filter}`]: value, page: "" }, searchParams));
  };

  const [[fromValue, toValue], setValues] = useState<[number | null, number | null]>([
    defaultFromValue,
    defaultToValue,
  ]);

  return (
    <div className={cx(fieldsetClassName, styles.field, "join")}>
      <label className="floating-label grow">
        <NumericFormat
          {...options}
          placeholder={from}
          value={fromValue === 0 ? null : fromValue}
          className="input input-xs join-item"
          onValueChange={(values) => setValues((prev) => [values.floatValue ?? null, prev[1]])}
          onKeyUp={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.code === "Enter") {
              submit();
            }
          }}
          onBlur={() => submit()}
        />
        <span className="label-text-alt">{from}</span>
      </label>
      <label className="floating-label grow">
        <NumericFormat
          placeholder={to}
          {...options}
          value={toValue === 0 ? null : toValue}
          className="input input-xs join-item"
          onValueChange={(values) => setValues((prev) => [prev[0], values.floatValue ?? null])}
          onKeyUp={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.code === "Enter") {
              submit();
            }
          }}
          onBlur={() => submit()}
        />
        <span className="label-text-alt">{to}</span>
      </label>
    </div>
  );
};

const parseDateFromUri = (val: string) => {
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

export const FilterDate = ({
  filter,
  fieldsetClassName,
  label,
  mode,
  defaultValue = null,
}: {
  mode: "btw" | "gte" | "lte" | ((date: Date | null) => Record<string, string | string[]>);
  fieldsetClassName?: string;
  filter?: string;
  label: string;
  defaultValue?: Date | null;
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const dateString = parseDateFromUri(
    (filter ? getFilterParam(searchParams, filter) : searchParams.get("filter")) ?? "",
  );
  const defaultDate: Date | null =
    (dateString ? (parseDateTime(dateString, null) as Date | null) : null) ?? defaultValue;

  const submit = (date: Date | null) => {
    const params: Record<string, string | string[]> = { page: "" };
    if (date) {
      if (mode === "btw") {
        params[`filter.${filter}`] =
          `$btw:${format(startOfDay(date), "yyyy-MM-dd HH:mm:ss")},${format(endOfDay(date), "yyyy-MM-dd HH:mm:ss")}`;
      } else if (mode === "gte" || mode === "lte") {
        params[`filter.${filter}`] = `$${mode}:${format(startOfDay(date), "yyyy-MM-dd HH:mm:ss")}`;
      }
    }

    router.replace(setPartialParams(typeof mode === "function" ? { ...mode(date), page: "" } : params, searchParams));
  };

  return (
    <div className={cx(fieldsetClassName)}>
      <label className="floating-label grow">
        <DateInput
          placeholder={label}
          value={defaultDate}
          size="xs"
          className="join-item"
          onChange={(date) => submit(date)}
        />
        <span className="label-text-alt">{label.toString()}</span>
      </label>
    </div>
  );
};

export const FilterDateRange = ({
  filter,
  fieldsetClassName,
  label,
  required,
}: {
  fieldsetClassName?: string;
  filter: string | [string, string];
  label: string;
  required?: boolean;
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  let defaultFromValue: Date | null = null;
  let defaultToValue: Date | null = null;
  if (Array.isArray(filter)) {
    const stringToValue = getFilterParam(searchParams, filter[0]) ?? "";
    if (/^\$gte:/.test(stringToValue)) {
      defaultFromValue = parse(stringToValue.replace(/^\$gte?:/, ""), "yyyy-MM-dd", new Date());
    }
    const stringFromValue = getFilterParam(searchParams, filter[1]) ?? "";
    if (/^\$lte:/.test(stringFromValue)) {
      defaultToValue = parse(stringFromValue.replace(/^\$lte?:/, ""), "yyyy-MM-dd", new Date());
    }
  } else {
    const stringValue = getFilterParam(searchParams, filter) ?? "";
    const btw = getBtwDates(stringValue);
    if (btw) {
      defaultFromValue = btw[0];
      defaultToValue = btw[1];
    }
  }

  const submit = ([fromValue, toValue]: [Date | null, Date | null]) => {
    const params: Record<string, string> = { page: "" };

    if (fromValue && toValue) {
      params[`filter.${filter}`] =
        `$btw:${format(startOfDay(fromValue), "yyyy-MM-dd HH:mm:ss")},${format(endOfDay(toValue), "yyyy-MM-dd HH:mm:ss")}`;
    } else {
      params[`filter.${filter}`] = "";
    }

    router.replace(setPartialParams(params, searchParams));
  };

  const [[fromValue, toValue], setValues] = useState<[Date | null, Date | null]>([defaultFromValue, defaultToValue]);

  return (
    <div className={cx(fieldsetClassName, styles.fieldDate)}>
      <label className="floating-label grow">
        <DateRangeInput
          onChange={(d) => {
            setValues([d?.from ?? null, d?.to ?? null]);
            if (d?.from && d?.to) {
              submit([d.from, d.to]);
            }
          }}
          displayHelpers
          placeholder={label}
          value={{ from: fromValue ?? undefined, to: toValue ?? undefined }}
          size="xs"
          required={required}
        />
        <span className="label-text-alt">{label}</span>
      </label>
    </div>
  );
};

export const FilterText = ({
  filter,
  label,
  fieldsetClassName,
  isLike,
}: {
  fieldsetClassName?: string;
  filter: string;
  label: string;
  isLike?: boolean;
}) => {
  const searchParams = useSearchParams();
  const defaultValue = (getFilterParam(searchParams, filter) || "").replace(/^\$(ilike|eq|in):/, "") || "";
  const router = useRouter();

  const submit = (val: string) =>
    router.replace(
      setPartialParams(
        { [`filter.${filter}`]: val === "" ? "" : `${isLike ? "$ilike:" : "$eq:"}${val}`, page: "" },
        searchParams,
      ),
    );

  return (
    <label className={cx("floating-label", styles.field, fieldsetClassName)}>
      <span>{label}</span>
      <input
        type="text"
        className="input input-xs"
        placeholder={label}
        defaultValue={typeof defaultValue === "string" ? defaultValue : ""}
        onKeyUp={(e: React.KeyboardEvent<HTMLInputElement>) => {
          if (e.code === "Enter" && e.target instanceof HTMLInputElement) {
            submit(e.target.value);
          }
        }}
        onBlur={(e) => submit(e.target.value)}
      />
    </label>
  );
};

export const FilterPagination = <T extends { data: unknown[]; meta: ResponseMeta }>({
  filter,
  label,
  queryFn,
  queryKey,
  optionLabel,
  optionValue = (m) => (m as { id: number }).id,
  groupBy,
  fieldsetClassName,
}: {
  filter: string;
  fieldsetClassName?: string;
  label: string;
  queryKey: ReadonlyArray<unknown>;
  queryFn: (query: Omit<PaginateQuery<unknown>, "sortBy">) => Promise<T>;
  optionLabel: (model: T["data"][number]) => string;
  optionValue?: (model: T["data"][number]) => string | number;
  groupBy?: (model: T["data"][number]) => string;
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const param = getFilterParam(searchParams, filter);
  const value = param !== null ? (parseInt(param) ?? null) : null;
  return (
    <ComboBoxPaginatedFromApiField<T>
      label={label}
      fieldSetClassName={cx(styles.field, fieldsetClassName)}
      name={filter}
      size="xs"
      className={value ? "select-neutral" : undefined}
      value={value}
      optionValue={optionValue}
      portalEnabled
      minWidth={200}
      required={false}
      queryFn={queryFn}
      queryKey={queryKey}
      optionLabel={optionLabel}
      groupBy={groupBy}
      onChange={(m) => {
        const value = m ? `${optionValue(m)}` : "";
        if (searchParams.get(filter) === value) {
          return;
        }
        router.replace(setPartialParams({ [`filter.${filter}`]: value, page: "" }, searchParams));
      }}
    />
  );
};

export const FilterSelectOptions = ({
  filter,
  label,
  options,
  fieldsetClassName,
}: {
  fieldsetClassName?: string;
  filter: string;
  label: string;
  options: { label: string; value: string }[];
}) => {
  const searchParams = useSearchParams();
  const defaultValue = getFilterParam(searchParams, filter) || "";
  const router = useRouter();
  const [value, setValue] = useState<string | null>(defaultValue ?? null);

  return (
    <label className={cx("floating-label", styles.field, fieldsetClassName)}>
      <span>{label}</span>
      <ComboBox<{ label: string; value: string }>
        placeholder={label}
        name={filter}
        size="xs"
        value={options.find((o) => o.value === value) || null}
        optionLabel={(option) => option.label}
        required={false}
        options={options}
        onChange={(m) => {
          setValue(m?.label ?? null);
          router.replace(
            setPartialParams({ page: "", [`filter.${filter}`]: m?.value ? `${m.value}` : "" }, searchParams),
          );
        }}
      />
    </label>
  );
};

export const FilterOptionsExpandable = ({
  filter,
  label,
  options,
  isVisible,
}: {
  isVisible: boolean;
  fieldsetClassName?: string;
  filter: string;
  label: string;
  options: { label: string; value: string }[];
}) => {
  const searchParams = useSearchParams();
  const values = useMemo(() => {
    const value: string[] = [];
    if (/^\$in:/.test(getFilterParam(searchParams, filter) || "")) {
      getFilterParam(searchParams, filter)
        ?.replace(/\$in:/, "")
        .split(",")
        .forEach((v) => {
          if (options.some((o) => o.value === v)) {
            value.push(v);
          }
        });
    } else {
      const valuesString = getFilterParam(searchParams, filter) || "";
      if (options.some((o) => o.value === valuesString)) {
        value.push(valuesString);
      }
    }
    return value;
  }, [searchParams, filter, options]);

  if (isVisible) {
    return (
      <Popover
        showOnHover
        showOnClick
        backgroundColor="bg-base-200"
        borderColor="border-base-300"
        title={(ref, props) => (
          <span
            ref={ref}
            {...props}
            className={cx("btn btn-xs uppercase gap-0.5", { "btn-neutral": values.length > 0 })}
          >
            {label} <ChevronDoubleDownIcon className="size-3" />
          </span>
        )}
      >
        <div className="overflow-auto max-h-96">
          <ul className="menu menu-sm">
            {options.map((option) => (
              <li key={option.value}>
                <Link
                  className={cx({ "bg-base-300/50 font-bold hover:bg-base-300": values.includes(option.value) })}
                  href={setPartialParams(
                    { page: "", [`filter.${filter}`]: getOptionValue(option.value, values) },
                    searchParams,
                  )}
                >
                  {option.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Popover>
    );
  }

  return (
    <li>
      <details>
        <summary className={cx({ "font-bold": values.length > 0 })}>
          {label}
          {values.length > 0 && ` (${values.length})`}
        </summary>
        <ul>
          {options.map((option) => (
            <li key={option.value}>
              <Link
                className={cx({ "bg-base-300/50 font-bold hover:bg-base-300": values.includes(option.value) })}
                href={setPartialParams(
                  { page: "", [`filter.${filter}`]: getOptionValue(option.value, values) },
                  searchParams,
                )}
              >
                {option.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </li>
  );
};

export const FilterOptions = ({
  options,
  isVisible,
}: {
  isVisible: boolean;
  fieldsetClassName?: string;
  options: { label: string; value: Record<string, string[]> }[];
}) => {
  const searchParams = useSearchParams();

  const isActive = (option: { label: string; value: Record<string, string[]> }) => {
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

  const getHref = (i: number, option: { label: string; value: Record<string, string[]> }) => {
    let href: string;
    if (isActiveArr[i]) {
      const v: Record<string, []> = {};
      Object.keys(option.value).map((key) => {
        v[key] = [];
      });
      return setPartialParams({ page: "", ...v }, searchParams);
    } else {
      return setPartialParams({ page: "", ...option.value }, searchParams);
    }
  };

  if (isVisible) {
    return (
      <div className="join">
        {options.map((option, i) => (
          <Link
            key={option.label}
            href={getHref(i, option)}
            className={cx("btn btn-xs uppercase join-item", { "btn-neutral": isActive(option) })}
          >
            {option.label}
          </Link>
        ))}
      </div>
    );
  }

  return options.map((option, i) => (
    <li key={option.label}>
      <Link
        className={cx({ "bg-base-300/50 font-bold hover:bg-base-300": isActive(option) })}
        href={getHref(i, option)}
      >
        {option.label}
      </Link>
    </li>
  ));
};

const getOptionValue = (value: string, values: string[], { equals }: { equals?: boolean } = {}) => {
  let optionValue = "";

  if (equals) {
    optionValue = values[0] === value ? "" : value;
  } else {
    if (values.includes(value)) {
      const vals = values.filter((f) => f !== value);
      if (vals.length > 0) {
        optionValue = `$in:${vals.join(",")}`;
      }
    } else {
      if (values.length === 0) {
        optionValue = value;
      } else {
        optionValue = `$in:${[...values, value].join(",")}`;
      }
    }
  }
  return optionValue;
};

export const FilterDateFromTo = ({
  filter,
  fieldsetClassName,
  from,
  to,
  required,
}: {
  fieldsetClassName?: string;
  filter: string | [string, string];
  from: string;
  to: string;
  required?: boolean;
}) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  let defaultFromValue: Date | null = null;
  let defaultToValue: Date | null = null;
  if (Array.isArray(filter)) {
    const stringToValue = getFilterParam(searchParams, filter[0]) ?? "";
    if (/^\$gte:/.test(stringToValue)) {
      defaultFromValue = parse(stringToValue.replace(/^\$gte?:/, ""), "yyyy-MM-dd", new Date());
    }
    const stringFromValue = getFilterParam(searchParams, filter[1]) ?? "";
    if (/^\$lte:/.test(stringFromValue)) {
      defaultToValue = parse(stringFromValue.replace(/^\$lte?:/, ""), "yyyy-MM-dd", new Date());
    }
  } else {
    const stringValue = getFilterParam(searchParams, filter) ?? "";
    const btw = getBtwDates(stringValue);
    if (btw) {
      defaultFromValue = btw[0];
      defaultToValue = btw[1];
    }
  }

  const submit = () => {
    const params: Record<string, string> = { page: "" };
    if (Array.isArray(filter)) {
      params[`filter.${filter[0]}`] = "";
      params[`filter.${filter[1]}`] = "";

      if (fromValue) {
        params[`filter.${filter[0]}`] = `$gte:${format(fromValue, "yyyy-MM-dd")}`;
      }
      if (toValue) {
        params[`filter.${filter[1]}`] = `$lte:${format(toValue, "yyyy-MM-dd")}`;
      }
    } else {
      if (fromValue && toValue) {
        params[`filter.${filter}`] =
          `$btw:${format(startOfDay(fromValue), "yyyy-MM-dd HH:mm:ss")},${format(endOfDay(toValue), "yyyy-MM-dd HH:mm:ss")}`;
      } else if (fromValue) {
        params[`filter.${filter}`] = `$gte:${format(fromValue, "yyyy-MM-dd")}`;
      } else if (toValue) {
        params[`filter.${filter}`] = `$lte:${format(toValue, "yyyy-MM-dd")}`;
      }
    }

    router.replace(setPartialParams(params, searchParams));
  };

  const [[fromValue, toValue], setValues] = useState<[Date | null, Date | null]>([defaultFromValue, defaultToValue]);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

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

  return (
    <div className={cx(fieldsetClassName, styles.fieldDate, "join")}>
      <label className="floating-label grow">
        <DateInput
          placeholder={from}
          value={fromValue}
          size="xs"
          className="join-item"
          onChange={(date) => setValues((prev) => [date, prev[1]])}
          onKeyUp={(e) => {
            if (e.code === "Enter") {
              submit();
            }
          }}
          required={required}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        <span className="label-text-alt">{from}</span>
      </label>
      <label className="floating-label grow">
        <DateInput
          placeholder={to}
          value={toValue}
          size="xs"
          className="join-item"
          onChange={(date) => setValues((prev) => [prev[0], date])}
          onKeyUp={(e) => {
            if (e.code === "Enter") {
              submit();
            }
          }}
          required={required}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        <span className="label-text-alt">{to}</span>
      </label>
    </div>
  );
};
