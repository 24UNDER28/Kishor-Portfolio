"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

/** Client-only lazy wrapper: react-motion ornaments never touch SSR. */
const SpringOrbs = dynamic(() => import("./SpringOrbs"), { ssr: false });

/**
 * Mount the ornaments only as the preloader curtain lifts, so their
 * mount-once spring entrances are actually visible instead of finishing
 * behind the opaque curtain. A fallback timeout covers a missed event.
 */
export default function Orbs() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const show = () => setReady(true);
    window.addEventListener("portfolio:intro", show, { once: true });
    const fallback = window.setTimeout(show, 3200);
    return () => {
      window.removeEventListener("portfolio:intro", show);
      window.clearTimeout(fallback);
    };
  }, []);

  return ready ? <SpringOrbs /> : null;
}
