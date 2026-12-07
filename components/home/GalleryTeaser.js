"use client";

import { useRef } from "react";
import Image from "next/image";
import useProgress from "../useProgress";
import { Pill } from "../ui";
import { works, projects } from "@/data/site";

// Dark band with a tilted wall of black-and-white pictures drifting in
// opposite directions, and the word GALLERY over it.
const pics = [...works.map((w) => w.src), ...projects.slice(0, 10).map((p) => `/projects/${p.id}.webp`)];
const cols = [0, 1, 2, 3, 4].map((c) => pics.filter((_, i) => i % 5 === c));

export default function GalleryTeaser() {
  const ref = useRef(null);
  const p = useProgress(ref, "pass");
  return (
    <section ref={ref} className="relative overflow-hidden bg-night pb-[18vh] pt-28 text-white">
      <div className="absolute inset-0 opacity-70" aria-hidden="true">
        <div className="absolute left-1/2 top-1/2 flex w-[150vw] -translate-x-1/2 -translate-y-1/2 gap-4" style={{ transform: "translate(-50%,-50%) perspective(1400px) rotateX(24deg) rotateZ(-12deg)" }}>
          {cols.map((col, c) => (
            <div key={c} className="flex flex-1 flex-col gap-4" style={{ transform: `translateY(${(c % 2 ? -1 : 1) * (p - 0.5) * 30}%)` }}>
              {[...col, ...col].map((src, k) => (
                <div key={k} className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-coal">
                  <Image src={src} alt="" fill sizes="25vw" className="object-cover grayscale" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(17,17,18,0.55),rgba(17,17,18,0.92)_75%)]" aria-hidden="true" />
      <div className="relative flex min-h-[90svh] flex-col items-center justify-center text-center">
        <h2 className="rise mega overflow-hidden whitespace-nowrap pb-[0.06em]"><span>GALLERY</span></h2>
        <p className="rv mt-8 max-w-sm px-5 text-white/70">Finished rooms and work in progress, photographed and filmed on site.</p>
        <Pill href="/gallery" dark className="rv mt-8">Open the gallery</Pill>
      </div>
      <div className="curve-top absolute inset-x-0 bottom-0 h-[12vh] bg-white" aria-hidden="true" />
    </section>
  );
}
