import { useSyncExternalStore } from "react";
import { toLocalISODate } from "./format";

const subscribe = () => () => {};
const getToday = () => toLocalISODate(new Date());
const getServerToday = () => null;

/**
 * Today's date as YYYY-MM-DD, or null while prerendering. Pages are built
 * ahead of time, so anything date-based has to wait for the browser or it
 * would show the build date.
 */
export const useToday = () =>
  useSyncExternalStore<string | null>(subscribe, getToday, getServerToday);
