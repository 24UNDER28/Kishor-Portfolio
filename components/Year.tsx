"use client";

import { useSyncExternalStore } from "react";

/**
 * Current year without reading Date during prerender
 * (Cache Components forbids unstable values there).
 * Server snapshot is null; the client snapshot reads the real year.
 */
export default function Year() {
  const year = useSyncExternalStore(
    () => () => {},
    () => new Date().getFullYear(),
    () => null,
  );
  return <>{year ?? "····"}</>;
}
