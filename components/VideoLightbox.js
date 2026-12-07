"use client";

import { useCallback, useEffect } from "react";

// Full-screen player for a project's full clip, with its description.
export default function VideoLightbox({ items, index, setIndex }) {
  const close = useCallback(() => setIndex(null), [setIndex]);
  const step = useCallback(
    (d) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length, setIndex]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  if (index === null) return null;
  const p = items[index];

  return (
    <div className="fixed inset-0 z-[80] flex flex-col bg-ink/95 text-white backdrop-blur" role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="flex items-center justify-between px-5 py-4 font-en text-xs tracking-[0.2em] sm:px-8">
        <span>{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
        <button type="button" onClick={close} className="py-2 hover:text-rose-light">CLOSE ✕</button>
      </div>
      <div className="flex min-h-0 flex-1 flex-col items-center gap-6 overflow-y-auto px-5 pb-6 sm:px-8 lg:flex-row lg:items-center lg:justify-center lg:gap-16">
        <video
          key={p.id}
          src={`/projects/${p.id}.mp4`}
          poster={`/projects/${p.id}.webp`}
          className="max-h-[68svh] w-auto max-w-full rounded-[12px] bg-black lg:max-h-[82svh]"
          controls
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="w-full max-w-md">
          <p className="label-en !text-rose-light">{p.type}</p>
          <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{p.title}</h2>
          <p className="mt-4 text-white/80">{p.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-white/25 px-3 py-0.5 text-[11px] text-white/80">{t}</li>
            ))}
          </ul>
          <div className="mt-8 flex gap-3 font-en text-xs tracking-[0.2em]">
            <button type="button" onClick={() => step(-1)} className="rounded-full border border-white/30 px-5 py-3 hover:border-white hover:bg-white hover:text-ink">← PREV</button>
            <button type="button" onClick={() => step(1)} className="rounded-full border border-white/30 px-5 py-3 hover:border-white hover:bg-white hover:text-ink">NEXT →</button>
          </div>
        </div>
      </div>
    </div>
  );
}
