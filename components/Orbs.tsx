"use client";

import dynamic from "next/dynamic";

/** Client-only lazy wrapper: react-motion ornaments never touch SSR. */
const SpringOrbs = dynamic(() => import("./SpringOrbs"), { ssr: false });

export default function Orbs() {
  return <SpringOrbs />;
}
