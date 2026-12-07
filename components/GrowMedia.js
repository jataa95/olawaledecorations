"use client";

import { useRef } from "react";
import useProgress from "./useProgress";

// Wraps media that widens from the centre as it scrolls into view.
export default function GrowMedia({ children, from = 0.5, className = "" }) {
  const ref = useRef(null);
  const p = useProgress(ref, "pass");
  const t = Math.min(1, p / 0.5);
  const w = from + (1 - from) * (1 - Math.pow(1 - t, 3));
  return (
    <div ref={ref} className={className}>
      <div className="relative mx-auto overflow-hidden" style={{ width: `${w * 100}%` }}>
        {children}
      </div>
    </div>
  );
}
