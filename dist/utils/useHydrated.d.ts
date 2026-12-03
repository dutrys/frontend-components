/**
 * False during the server render and hydration, true once mounted on the client.
 *
 * Use it to keep client-only state (e.g. a react-query cache that another component already
 * filled) out of the first client render, so it matches the server HTML.
 */
export declare const useHydrated: () => boolean;
//# sourceMappingURL=useHydrated.d.ts.map