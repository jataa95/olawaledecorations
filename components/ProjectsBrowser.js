"use client";

import { useEffect, useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import VideoLightbox from "./VideoLightbox";
import { projects, projectCategories } from "@/data/site";

// Filterable grid of video projects. The filter can be preset with ?c=key.
export default function ProjectsBrowser() {
  const [cat, setCat] = useState("all");
  const [index, setIndex] = useState(null);

  useEffect(() => {
    const read = () => {
      const c = new URLSearchParams(window.location.search).get("c");
      setCat(projectCategories.some((x) => x.key === c) ? c : "all");
    };
    read();
    window.addEventListener("popstate", read);
    return () => window.removeEventListener("popstate", read);
  }, []);

  const list = useMemo(() => (cat === "all" ? projects : projects.filter((p) => p.category === cat)), [cat]);

  const choose = (key) => {
    setCat(key);
    const url = key === "all" ? "/works" : `/works?c=${key}`;
    window.history.replaceState(null, "", url);
  };

  return (
    <>
      <div className="sticky top-20 z-30 -mx-5 mb-12 border-b border-ink/10 bg-white/90 px-5 py-4 backdrop-blur sm:top-24 sm:-mx-10 sm:px-10">
        <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Filter projects">
          {projectCategories.map((c) => {
            const count = c.key === "all" ? projects.length : projects.filter((p) => p.category === c.key).length;
            const on = cat === c.key;
            return (
              <button
                key={c.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => choose(c.key)}
                className={`shrink-0 rounded-full border px-5 py-2 text-sm ${
                  on ? "border-indigo bg-indigo text-white" : "border-ink/15 bg-white text-ink hover:border-indigo"
                }`}
              >
                {c.label} <span className={`ml-1 font-en text-xs ${on ? "text-white/70" : "text-muted"}`}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <li key={p.id} className="fade-in">
            <ProjectCard p={p} onOpen={() => setIndex(i)} />
          </li>
        ))}
      </ul>

      <VideoLightbox items={list} index={index} setIndex={setIndex} />
    </>
  );
}
