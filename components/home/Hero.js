"use client";

import { useRef } from "react";
import Image from "next/image";
import LoopVideo from "../LoopVideo";
import useProgress from "../useProgress";

// Dark opening screen: a huge line of type slides past while project
// photos and reels float up at different speeds. The intro section then
// slides over it with a curved edge.
const cards = [
  { kind: "video", id: "od-26", x: "6%", y: "10%", w: "clamp(7rem,11vw,11rem)", r: -4, s: 0.55 },
  { kind: "image", src: "/images/living-hall-4.webp", x: "70%", y: "38%", w: "clamp(8rem,12vw,12.5rem)", r: 3, s: 0.9 },
  { kind: "video", id: "od-30", x: "28%", y: "66%", w: "clamp(9rem,15vw,15rem)", r: -8, s: 0.75, wide: true },
  { kind: "image", src: "/images/stepped-ceiling.webp", x: "52%", y: "4%", w: "clamp(6rem,8vw,8.5rem)", r: 5, s: 1.15 },
  { kind: "video", id: "od-27", x: "84%", y: "74%", w: "clamp(6.5rem,9vw,9.5rem)", r: -6, s: 1.3 },
  { kind: "image", src: "/images/mirror-wall-2.webp", x: "88%", y: "6%", w: "clamp(5.5rem,7vw,7.5rem)", r: 7, s: 0.6 },
  { kind: "video", id: "od-45", x: "12%", y: "92%", w: "clamp(7rem,10vw,10rem)", r: 4, s: 1.05 },
];

export default function Hero() {
  const ref = useRef(null);
  const p = useProgress(ref, "sticky");
  const line = "Interior & Exterior Design · Ceilings · Lighting · Finishing · ";

  return (
    <section ref={ref} className="relative h-[165svh] bg-night text-white">
      <h1 className="sr-only">Olawale Decorations: interior and exterior design and build in Abeokuta</h1>
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#1d1d1f_0%,#111112_65%)]" />

        {/* huge sliding type */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2" aria-hidden="true" style={{ transform: `translate3d(${-p * 18}vw, -50%, 0)` }}>
          <div className="marquee flex w-max whitespace-nowrap text-[clamp(6rem,17vw,17rem)] font-medium leading-none tracking-[-0.05em]" style={{ "--speed": "55s" }}>
            <span>{line}</span>
            <span>{line}</span>
          </div>
        </div>

        {/* floating media */}
        {cards.map((c, i) => (
          <div
            key={i}
            className="absolute will-change-transform"
            style={{ left: c.x, top: c.y, width: c.w, transform: `translate3d(-50%, calc(-50% - ${p * c.s * 70}vh), 0) rotate(${c.r * (1 - p)}deg) perspective(900px) rotateY(${c.r * 2}deg)` }}
            aria-hidden="true"
          >
            <div className={`fade-in relative overflow-hidden rounded-[10px] bg-coal shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] ${c.wide ? "aspect-[4/3]" : "aspect-[3/4]"}`} style={{ animationDelay: `${0.15 * i}s` }}>
              {c.kind === "video" ? <LoopVideo id={c.id} eager={i < 3} /> : <Image src={c.src} alt="" fill sizes="15vw" className="object-cover" />}
            </div>
          </div>
        ))}

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-[13px] text-white/60 sm:p-8">
          <p className="max-w-[16rem]">Ceilings, lighting, walls and finishes, designed and built by our own crew in Abeokuta.</p>
          <p className="hidden sm:block">(Scroll)</p>
        </div>
      </div>
    </section>
  );
}
