"use client";

import { useRef } from "react";
import Image from "next/image";
import useProgress from "../useProgress";
import { Pill } from "../ui";

// Statement that sharpens word by word as it scrolls into view, with small
// inline pictures standing in for the materials it mentions.
const words = [
  "Olawale", "Decorations", "is", "an", "interior", "and", "exterior", "design", "company", "finishing", "homes,", "offices", "and", "shops",
  "from", "the", "first", "site", "visit", "to", "the", "last", "light", "fitting.", "We", "plan", "every", "room", "around", "its",
  { img: "/images/stepped-ceiling.webp" }, "ceiling,", "its", { img: "/images/track-lights-3.webp" }, "light", "and", "its", { img: "/images/mirror-wall-1.webp" },
  "finish,", "so", "the", "space", "feels", "complete,", "considered", "and", "entirely", "yours.",
];

export default function Intro() {
  const ref = useRef(null);
  const p = useProgress(ref, "pass");
  // map progress 0.15..0.55 across the words
  const t = Math.min(1, Math.max(0, (p - 0.12) / 0.4));
  const lit = t * words.length;

  return (
    <section className="curve-top relative z-10 -mt-[45svh] bg-white pb-28 pt-28 sm:pb-40 sm:pt-44">
      <div ref={ref} className="wrap flex flex-col items-center">
        <p className="max-w-[46rem] text-center text-[clamp(1.35rem,2.6vw,2.25rem)] font-medium leading-[1.3] tracking-[-0.025em]">
          {words.map((w, i) => {
            const on = Math.min(1, Math.max(0, lit - i + 1));
            const style = { opacity: 0.12 + 0.88 * on, filter: `blur(${(1 - on) * 4}px)`, transition: "opacity .2s, filter .2s" };
            return typeof w === "string" ? (
              <span key={i} style={style}>{w} </span>
            ) : (
              <span key={i} style={style} className="relative mx-1 inline-block h-[0.8em] w-[1.7em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline">
                <Image src={w.img} alt="" fill sizes="60px" className="object-cover" />
              </span>
            );
          })}
        </p>
        <Pill href="/about" className="rv mt-14">Meet the studio</Pill>
      </div>
    </section>
  );
}
