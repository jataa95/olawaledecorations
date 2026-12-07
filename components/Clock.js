"use client";

import { useEffect, useState } from "react";

// Live local time in Abeokuta (West Africa Time).
export default function Clock({ className = "" }) {
  const [t, setT] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
    const tick = () => setT(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return <span className={`tabular-nums ${className}`} suppressHydrationWarning>{t || "--:--"}</span>;
}
