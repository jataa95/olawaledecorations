"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProjectCard from "./ProjectCard";
import { projects, projectCategories } from "@/data/site";

// Category filter (kept in ?c=) above a two-column grid of project cards.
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
  const list = useMemo(() => (cat === "all" ? projects : projects.filter((p) => p.category === cat)), [cat]);
  const count = (k) => (k === "all" ? projects.length : projects.filter((p) => p.category === k).length);

  const choose = (key) => {
    setCat(key);
    window.history.replaceState(null, "", key === "all" ? "/work" : `/work?c=${key}`);
  };

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {projectCategories.map((c) => (
          <button
            key={c.key}
            type="button"
            onClick={() => choose(c.key)}
            aria-pressed={cat === c.key}
            className={`border px-4 py-2 font-label text-[13px] font-semibold transition-colors ${cat === c.key ? "border-ink bg-ink text-paper" : "border-line text-umber hover:border-ink hover:text-ink"}`}
          >
            {c.label} <sup className="opacity-60">{count(c.key)}</sup>
          </button>
        ))}
      </div>
      <ul key={cat} className="mt-10 grid gap-x-4 gap-y-8 md:grid-cols-2">
        {list.map((p) => (
          <li key={p.id} className="fade-in">
            <ProjectCard p={p} />
          </li>
        ))}
      </ul>
    </>
  );
}
