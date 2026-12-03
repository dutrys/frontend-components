import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * False during the server render and hydration, true once mounted on the client.
 *
 * Use it to keep client-only state (e.g. a react-query cache that another component already
 * filled) out of the first client render, so it matches the server HTML.
 */
export const useHydrated = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
