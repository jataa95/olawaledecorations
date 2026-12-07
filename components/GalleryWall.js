"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import MediaLightbox from "./MediaLightbox";
import { projects, works } from "@/data/site";

// Masonry wall of photos and reels; "All / Photos / Reels" toggle; opens in a lightbox.
const all = [
  ...works.map((w) => ({ kind: "photo", src: w.src, title: w.title, caption: w.caption, alt: w.alt })),
  ...projects.map((p) => ({ kind: "reel", id: p.id, src: `/projects/${p.id}.webp`, title: p.title, slug: p.slug })),
].sort((a, b) => (a.title > b.title ? 1 : -1));

export default function GalleryWall() {
  const [f, setF] = useState("all");
  const [index, setIndex] = useState(null);
  const items = useMemo(() => (f === "all" ? all : all.filter((m) => m.kind === f)), [f]);

  return (
    <>
      <div className="flex gap-1.5">
        {[["all", "All"], ["photo", "Photos"], ["reel", "Reels"]].map(([k, l]) => (
          <button key={k} type="button" onClick={() => setF(k)} aria-pressed={f === k} className={`rounded-full border px-4 py-1.5 text-[12px] font-medium ${f === k ? "border-white bg-white text-ink" : "border-white/15 text-white hover:border-white/50"}`}>
            {l} <sup className="opacity-60">{k === "all" ? all.length : all.filter((m) => m.kind === k).length}</sup>
          </button>
        ))}
      </div>
      <ul key={f} className="mt-10 columns-2 gap-3 sm:columns-3 lg:columns-4">
        {items.map((m, i) => (
          <li key={m.src} className="fade-in mb-3 break-inside-avoid">
            <button type="button" onClick={() => setIndex(i)} className="group relative block w-full overflow-hidden rounded-[10px] bg-coal text-left">
              <Image src={m.src} alt={m.alt ?? m.title} width={720} height={m.kind === "reel" ? 1280 : 960} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" className="h-auto w-full grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/70 to-transparent p-3 pt-10 text-[12px] text-white opacity-0 transition-opacity group-hover:opacity-100">
                <span className="truncate">{m.title}</span>
                {m.kind === "reel" && <Play size={13} className="shrink-0" />}
              </span>
              {m.kind === "reel" && <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur"><Play size={11} /></span>}
            </button>
          </li>
        ))}
      </ul>
      <MediaLightbox items={items} index={index} setIndex={setIndex} />
    </>
  );
}
