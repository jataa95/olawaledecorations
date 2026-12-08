"use client";

import { useCallback, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { site, waLink } from "@/data/site";

// Full-screen viewer for photos ({src}) and project reels ({id}).
export default function MediaLightbox({ items, index, setIndex }) {
  const close = useCallback(() => setIndex(null), [setIndex]);
  const step = useCallback((d) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length, setIndex]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.__lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.__lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [index, close, step]);

  if (index === null) return null;
  const m = items[index];

  return (
    <div data-color className="fixed inset-0 z-[90] flex flex-col bg-black/95 text-white backdrop-blur" role="dialog" aria-modal="true" aria-label={m.title}>
      <div className="flex items-center justify-between p-4 text-[12px] text-white/60 sm:p-6">
        <span>{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
        <button type="button" onClick={close} aria-label="Close" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white hover:text-ink">
          <X size={18} />
        </button>
      </div>
      <div className="relative min-h-0 flex-1 px-4" onClick={(e) => e.target === e.currentTarget && close()}>
        {m.id ? (
          <video key={m.id} src={`/projects/${m.id}.mp4`} poster={`/projects/${m.id}.webp`} className="mx-auto h-full max-h-full rounded-[12px] bg-black" controls autoPlay muted loop playsInline />
        ) : (
          <Image key={m.src} src={m.src} alt={m.alt ?? m.title} fill sizes="90vw" className="object-contain" />
        )}
      </div>
      <div className="flex items-center justify-between gap-4 p-4 sm:p-6">
        <button type="button" onClick={() => step(-1)} aria-label="Previous" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white hover:text-ink"><ArrowLeft size={16} /></button>
        <div className="min-w-0 text-center">
          <p className="truncate text-[15px] font-medium">{m.title}</p>
          {m.slug ? (
            <Link href={`/work/${m.slug}`} onClick={close} className="mt-1 inline-flex items-center gap-1 text-[12px] text-white/60 hover:text-white">View project <ArrowUpRight size={12} /></Link>
          ) : (
            m.caption && <p className="mt-1 truncate text-[12px] text-white/60">{m.caption}</p>
          )}
          <a href={waLink(`Hello ${site.shortName}, I saw "${m.title}" on your website and I'd like something similar.`)} target="_blank" rel="noreferrer" className="mt-2 block text-[12px] font-semibold text-accent hover:text-white">Want this? Ask us on WhatsApp</a>
        </div>
        <button type="button" onClick={() => step(1)} aria-label="Next" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white hover:text-ink"><ArrowRight size={16} /></button>
      </div>
    </div>
  );
}
