"use client";

import { useEffect, useRef } from "react";
import { LogoMark } from "../Logo";
import { site } from "@/data/site";

// First-visit preloader for the home page. The hero video plays in a small
// window while the counter follows how much of it has downloaded; at 100 the
// window opens out to fill the screen. Whether it runs at all is decided by a
// tiny script in the page head (html[data-loading]), so returning visitors
// and reduced-motion users never see it.
const MIN_MS = 1600; // never flash by
const MAX_MS = 7000; // never hold a slow connection hostage
const ENOUGH = 5; // seconds of video buffered counts as ready

export default function HeroIntro() {
  const count = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.loading) return;
    const v = document.querySelector("[data-hero-video]");
    const lenis = window.__lenis;
    lenis?.stop();
    const start = performance.now();
    let shown = 0;
    let raf = 0;
    let done = false;

    const loaded = () => {
      if (!v) return 1;
      if (v.readyState >= 4) return 1;
      let end = 0;
      for (let i = 0; i < v.buffered.length; i++) end = Math.max(end, v.buffered.end(i));
      const need = Math.min(ENOUGH, v.duration || ENOUGH);
      return Math.min(1, end / need);
    };

    const finish = () => {
      done = true;
      setTimeout(() => {
        delete root.dataset.loading;
        try { sessionStorage.setItem("od-intro", "1"); } catch {}
        lenis?.start();
      }, 250);
    };

    const tick = (now) => {
      const t = now - start;
      const target = t > MAX_MS ? 1 : Math.min(loaded(), t / MIN_MS);
      shown += (target - shown) * 0.09;
      if (target === 1 && shown > 0.995) shown = 1;
      const pct = Math.round(shown * 100);
      if (count.current) count.current.textContent = String(pct).padStart(3, "0");
      if (bar.current) bar.current.style.transform = `scaleX(${shown})`;
      if (shown === 1 && !done) finish();
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (!done) {
        delete root.dataset.loading;
        lenis?.start();
      }
    };
  }, []);

  return (
    <div className="hero-intro pointer-events-none absolute inset-0 z-20 text-white" aria-hidden="true">
      <div className="wrap flex h-full flex-col justify-between py-7">
        <div className="flex items-center justify-between font-label text-[12px] font-semibold uppercase tracking-[0.16em] text-white/70">
          <span className="flex items-center gap-2 text-white">
            <LogoMark className="h-4 w-auto" mono />
            {site.shortName}
          </span>
          <span className="hidden sm:block">{site.tagline}</span>
        </div>
        <div>
          <div className="flex items-end justify-between gap-6">
            <p ref={count} className="text-[clamp(4.5rem,13vw,11rem)] font-semibold leading-[0.8] tracking-[-0.05em] tabular-nums">000</p>
            <p className="pb-2 text-right font-label text-[12px] font-semibold uppercase leading-[1.6] tracking-[0.16em] text-white/70">
              Ceilings &middot; Lighting &middot; Walls<br />{site.city}
            </p>
          </div>
          <div className="mt-6 h-px w-full bg-white/15">
            <div ref={bar} className="h-full origin-left scale-x-0 bg-accent" />
          </div>
        </div>
      </div>
    </div>
  );
}
