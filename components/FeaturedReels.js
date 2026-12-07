"use client";

import { useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import VideoLightbox from "./VideoLightbox";
import Arrow from "./Arrow";
import { projects } from "@/data/site";

// Swipeable row of featured video projects for the home page.
export default function FeaturedReels() {
  const items = projects.filter((p) => p.featured);
  const [index, setIndex] = useState(null);
  const track = useRef(null);

  const go = (dir) => {
    const el = track.current;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <div>
      <ul
        ref={track}
        style={{ paddingInline: "var(--edge)", scrollPaddingInline: "var(--edge)" }}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p, i) => (
          <li key={p.id} className="w-[72vw] shrink-0 snap-start sm:w-[38vw] lg:w-[22rem]">
            <ProjectCard p={p} onOpen={() => setIndex(i)} showText={false} />
            <p className="mt-4 text-sm text-ink-light">{p.text}</p>
          </li>
        ))}
      </ul>
      <div className="container-x mt-8 flex gap-3">
        {[-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => go(d)}
            aria-label={d < 0 ? "Previous projects" : "Next projects"}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-ink/20 text-ink hover:border-indigo hover:bg-indigo hover:text-white"
          >
            <Arrow className={d < 0 ? "rotate-180" : ""} />
          </button>
        ))}
      </div>
      <VideoLightbox items={items} index={index} setIndex={setIndex} />
    </div>
  );
}
