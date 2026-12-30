"use client";

import { useEffect, useState } from "react";

/** Kathmandu local time (NPT, UTC+5:45). Updates once a minute. */
export default function LiveClock() {
  const [label, setLabel] = useState("Kathmandu — --:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kathmandu",
      hour: "2-digit",
      minute: "2-digit",
    });
    const update = () => setLabel(`Kathmandu ${fmt.format(new Date())} NPT`);
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  return <span className="type-data text-muted-foreground">{label}</span>;
}
