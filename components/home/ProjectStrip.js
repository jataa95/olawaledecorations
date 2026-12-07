"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Music2 } from "lucide-react";
import { projects, categoryLabel, site } from "@/data/site";

// Arrow-driven strip of project stills with a progress line, linking to
// each project; TikTok handle on the right.
export default function ProjectStrip({ items = projects.slice(4, 16) }) {
  const track = useRef(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = track.current;
    const on = () => setP(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);

  const go = (d) => {
    const el = track.current;
    el.scrollBy({ left: d * el.clientWidth * 0.6, behavior: "smooth" });
  };

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="wrap flex items-center gap-4">
        {[-1, 1].map((d) => (
          <button key={d} type="button" onClick={() => go(d)} aria-label={d < 0 ? "Scroll back" : "Scroll on"} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 transition-colors hover:bg-ink hover:text-white">
            {d < 0 ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
          </button>
        ))}
        <div className="relative h-px flex-1 bg-ink/10">
          <div className="absolute inset-y-0 left-0 bg-ink" style={{ width: `${Math.max(12, p * 100)}%` }} />
        </div>
        <a href={site.socials.tiktok} target="_blank" rel="noreferrer" className="flex shrink-0 items-center gap-1.5 text-[12px] text-ink/70 hover:text-ink">
          <Music2 size={13} /> @olawale_konceptz
        </a>
      </div>
      <ul ref={track} style={{ paddingInline: "var(--edge)", scrollPaddingInline: "var(--edge)" }} className="mt-8 flex snap-x gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" data-lenis-prevent-wheel="false">
        {items.map((pr) => (
          <li key={pr.id} className="w-[62vw] shrink-0 snap-start sm:w-[17rem]">
            <Link href={`/work/${pr.slug}`} className="group block">
              <div className="relative aspect-square overflow-hidden rounded-[10px] bg-fog">
                <Image src={`/projects/${pr.id}.webp`} alt={pr.title} fill sizes="(min-width: 640px) 17rem, 62vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-2.5 flex justify-between gap-3 text-[12px]">
                <span className="truncate font-medium">{pr.title}</span>
                <span className="shrink-0 text-mute">{categoryLabel[pr.category]}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
