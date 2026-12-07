"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, LayoutGrid, List } from "lucide-react";
import LoopVideo from "./LoopVideo";
import { projects, projectCategories, categoryLabel } from "@/data/site";

// Filter pills with counts, a grid/list toggle, and the projects in a
// staggered two-column grid or a compact index.
export default function WorkBrowser() {
  // Static HTML renders the full list; the ?c= filter applies once params are known.
  return (
    <Suspense fallback={<Browser initial="all" />}>
      <WithParams />
    </Suspense>
  );
}

function WithParams() {
  const c = useSearchParams().get("c");
  return <Browser initial={projectCategories.some((x) => x.key === c) ? c : "all"} />;
}

function Browser({ initial }) {
  const [cat, setCat] = useState(initial);
  const [view, setView] = useState("grid");

  const list = useMemo(() => (cat === "all" ? projects : projects.filter((p) => p.category === cat)), [cat]);
  const choose = (key) => {
    setCat(key);
    window.history.replaceState(null, "", key === "all" ? "/work" : `/work?c=${key}`);
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects">
          {projectCategories.map((c) => {
            const n = c.key === "all" ? projects.length : projects.filter((p) => p.category === c.key).length;
            const on = cat === c.key;
            return (
              <button key={c.key} type="button" role="tab" aria-selected={on} onClick={() => choose(c.key)} className={`rounded-full border px-4 py-1.5 text-[12px] font-medium transition-colors ${on ? "border-ink bg-ink text-white" : "border-ink/10 hover:border-ink/40"}`}>
                {c.label} <sup className={on ? "text-white/60" : "text-mute"}>{n}</sup>
              </button>
            );
          })}
        </div>
        <div className="flex gap-1.5">
          {[["grid", LayoutGrid], ["list", List]].map(([v, Icon]) => (
            <button key={v} type="button" onClick={() => setView(v)} aria-label={`${v} view`} aria-pressed={view === v} className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${view === v ? "border-ink bg-ink text-white" : "border-ink/10"}`}>
              <Icon size={14} />
            </button>
          ))}
        </div>
      </div>

      {view === "grid" ? (
        <ul key={cat} className="mt-14 grid gap-x-6 gap-y-16 md:grid-cols-2 md:gap-x-10 md:gap-y-24">
          {list.map((p, i) => (
            <li key={p.id} className={`fade-in ${i % 2 ? "md:mt-40" : ""}`}>
              <Link href={`/work/${p.slug}`} className="group block">
                <div className={`relative overflow-hidden rounded-[14px] bg-ink ${i % 3 === 1 ? "aspect-[4/5] md:w-[80%]" : "aspect-[4/5]"}`}>
                  <LoopVideo id={p.id} className="transition-transform duration-1000 group-hover:scale-105" />
                </div>
                <div className="mt-4 grid grid-cols-[1fr_auto_auto] items-baseline gap-6">
                  <h3 className="text-[1.35rem] font-medium tracking-[-0.03em]">{p.title}</h3>
                  <span className="text-[12px] text-mute">{categoryLabel[p.category]}</span>
                  <span className="text-[12px] text-mute">{p.type}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <ul key={cat + "l"} className="mt-14 border-t border-ink/10">
          {list.map((p) => (
            <li key={p.id} className="fade-in border-b border-ink/10">
              <Link href={`/work/${p.slug}`} className="group grid grid-cols-[4rem_1fr_auto] items-center gap-4 py-4 sm:grid-cols-[5rem_1fr_12rem_9rem_auto] sm:gap-8">
                <span className="relative aspect-square overflow-hidden rounded-[8px] bg-fog">
                  <Image src={`/projects/${p.id}.webp`} alt="" fill sizes="80px" className="object-cover" />
                </span>
                <span className="text-[1.15rem] font-medium tracking-[-0.02em] transition-transform group-hover:translate-x-1 sm:text-[1.4rem]">{p.title}</span>
                <span className="hidden text-[13px] text-mute sm:block">{categoryLabel[p.category]}</span>
                <span className="hidden text-[13px] text-mute sm:block">{p.type}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 transition-colors group-hover:bg-ink group-hover:text-white"><ArrowUpRight size={14} /></span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
