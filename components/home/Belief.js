"use client";

import { useRef } from "react";
import Image from "next/image";
import useProgress from "../useProgress";

// Pinned statement. Four photos start stacked and tilted in the middle, then
// drift to the corners while the sentence fills in word by word.
const pics = [
  { src: "/images/chandelier-cove.webp", x: -1, y: -1, r: -14 },
  { src: "/images/living-track-lights.webp", x: 1, y: -1, r: 12 },
  { src: "/images/fluted-wall.webp", x: -1, y: 1, r: 10 },
  { src: "/images/kitchen-island.webp", x: 1, y: 1, r: -9 },
];
const words = "Beautiful interiors are built in layers: light, texture and detail, finished by hand from ceiling to floor.".split(" ");
const ease = (t) => 1 - Math.pow(1 - t, 3);
const clamp = (v) => Math.min(1, Math.max(0, v));

export default function Belief() {
  const ref = useRef(null);
  const p = useProgress(ref, "sticky");
  const spread = ease(clamp(p / 0.55));
  const fill = clamp((p - 0.25) / 0.6);

  return (
    <section id="intro" ref={ref} className="relative h-[240svh] bg-paper">
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        {pics.map((c, i) => (
          <div
            key={c.src}
            className="absolute left-1/2 top-1/2 aspect-[4/5] w-[clamp(110px,13vw,190px)] overflow-hidden shadow-[0_20px_50px_-20px_rgba(30,27,24,.45)]"
            style={{
              transform: `translate(-50%,-50%) translate(calc(${c.x * spread} * min(36vw, 520px) + ${c.x * (1 - spread) * 40}px), calc(${c.y * spread} * 30svh + ${c.y * (1 - spread) * 50}px)) rotate(${c.r * (1 - spread * 0.6)}deg)`,
              zIndex: i,
            }}
          >
            <Image src={c.src} alt="" fill sizes="190px" className="object-cover" />
          </div>
        ))}
        <h2 className="wrap relative z-10 max-w-[64rem] text-center text-[clamp(1.7rem,3.8vw,3.5rem)] font-bold uppercase leading-[1.25]" style={{ opacity: clamp((p - 0.15) / 0.12) }}>
          {words.map((w, i) => (
            <span key={i} className="transition-colors duration-300" style={{ color: i / words.length < fill ? "var(--color-ink)" : "var(--color-ash)" }}>
              {w}{" "}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
