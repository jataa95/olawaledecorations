"use client";

import { useEffect, useState } from "react";

// Scroll progress of an element. mode "sticky": 0 when its top reaches the top
// of the viewport, 1 when its bottom reaches the bottom (for pinned sections).
// mode "pass": 0 when its top enters from below, 1 when its bottom leaves at the top.
export default function useProgress(ref, mode = "sticky") {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf;
    const tick = () => {
      const el = ref.current;
      if (el) {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const v = mode === "sticky" ? -r.top / Math.max(1, r.height - vh) : (vh - r.top) / (r.height + vh);
        const c = Math.min(1, Math.max(0, v));
        setP((old) => (Math.abs(old - c) > 0.0005 ? c : old));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ref, mode]);
  return p;
}
