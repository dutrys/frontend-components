const PADDING_CLASS_RE = /^(?:[\w-]+:)*!?p-(?:\d+(?:\.\d+)?|px|\[[^\]]+\])$/;

export const hasPaddingClass = (className: string | undefined | null): boolean =>
  (className ?? "")
    .split(/\s+/)
    .filter(Boolean)
    .some((cls) => PADDING_CLASS_RE.test(cls));
