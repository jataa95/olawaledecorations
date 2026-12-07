"use client";

import { useEffect, useRef } from "react";

// Muted looping video that only plays while it is on screen, and never
// for visitors who ask for reduced motion (they see the poster instead).
export default function LoopVideo({ id, className = "", eager = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => {});
        } else v.pause();
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      poster={`/projects/${id}.webp`}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "none"}
      aria-hidden="true"
    >
      <source src={`/projects/${id}-loop.mp4`} type="video/mp4" />
    </video>
  );
}
