"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Building2, CookingPot, Frame, Layers, Lightbulb, Sofa } from "lucide-react";
import LoopVideo from "../LoopVideo";
import useProgress from "../useProgress";
import { MegaWord } from "../ui";
import { services } from "@/data/site";

// Pinned section: the word SERVICES sits behind a row of circles that slides
// sideways as you scroll down. Hovering (or reaching the centre on phones)
// fills a circle with its video.
const Icons = { Building2, CookingPot, Frame, Layers, Lightbulb, Sofa };
export default function ServicesScroll() {
  const ref = useRef(null);
  const row = useRef(null);
  const p = useProgress(ref, "sticky");
  const [dist, setDist] = useState(0);
  const [vw, setVw] = useState(1440);

  useEffect(() => {
    const measure = () => {
      setVw(window.innerWidth);
      if (row.current) setDist(row.current.scrollWidth - window.innerWidth * 0.5);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const x = vw * 0.6 - p * (dist + vw * 0.6);
  const center = Math.round(p * (services.length - 1));

  return (
    <section ref={ref} className="relative h-[420svh] bg-white">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <MegaWord className="absolute inset-x-0 text-center text-ink">SERVICES</MegaWord>
        <ul ref={row} className="relative flex gap-4 will-change-transform sm:gap-6" style={{ transform: `translate3d(${x}px,0,0)` }}>
          {services.map((s, i) => {
            const Icon = Icons[s.icon] ?? Layers;
            const active = i === center;
            return (
              <li key={s.id} className="shrink-0">
                <Link
                  href={`/services#${s.id}`}
                  className={`group relative flex aspect-square w-[78vw] flex-col items-center justify-center overflow-hidden rounded-full bg-fog px-10 text-center sm:w-[25rem] ${active ? "is-active" : ""}`}
                >
                  <span className="absolute inset-0 scale-110 opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100 group-[.is-active]:max-sm:scale-100 group-[.is-active]:max-sm:opacity-100">
                    <LoopVideo id={s.video} />
                    <span className="absolute inset-0 bg-black/45" />
                  </span>
                  <span className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-[#6d6158] text-white">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <span className="relative mt-6 text-[1.6rem] font-medium tracking-[-0.03em] text-ink transition-colors duration-500 group-hover:text-white group-[.is-active]:max-sm:text-white">{s.title}</span>
                  <span className="relative mt-2 max-w-[16rem] text-[13px] leading-snug text-ink/55 transition-colors duration-500 group-hover:text-white/80 group-[.is-active]:max-sm:text-white/80">{s.text}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="absolute inset-x-0 bottom-8 flex justify-center">
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-ink/10">
            <div className="h-full bg-ink" style={{ width: `${p * 100}%` }} />
          </div>
        </div>
      </div>
    </section>
  );
}

