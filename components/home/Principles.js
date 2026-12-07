"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import LoopVideo from "../LoopVideo";
import { LogoMark } from "../Logo";

// Large rounded card in the style of a testimonial slider, carrying the
// studio's own principles over project footage.
const slides = [
  { id: "od-41", quote: "You tell us what you want. We listen for what you haven't said yet: how the room is used, where the light falls, how it should feel at night.", by: "Beyond the brief" },
  { id: "od-26", quote: "We plan the ceiling, the lighting and the walls together, so there is room to propose a cove here, a mirror wall there.", by: "Room to propose" },
  { id: "od-30", quote: "No two rooms are the same, so no two designs are. Every project starts fresh, measured on site and drawn around the space.", by: "Always from a blank page" },
];

export default function Principles() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % slides.length), 8000);
    return () => clearInterval(id);
  }, [i]);
  const s = slides[i];

  return (
    <section className="bg-white px-3 pb-28 sm:px-6 sm:pb-40">
      <div className="rv relative mx-auto aspect-[4/5] max-w-[1440px] overflow-hidden rounded-[20px] bg-ink text-white sm:aspect-[16/8]">
        {/* Phones: the portrait clip fills the card. Wider screens: a soft blurred
            reel behind, with the portrait clip framed on the right at its own size. */}
        <video className="absolute inset-0 hidden h-full w-full object-cover opacity-70 sm:block" src="/showreel/showreel-bg.mp4" poster="/showreel/showreel-bg.webp" muted loop playsInline autoPlay preload="none" aria-hidden="true" />
        <div className="absolute inset-0 sm:inset-auto sm:bottom-10 sm:right-10 sm:top-10 sm:aspect-[9/16] sm:overflow-hidden sm:rounded-[14px] sm:shadow-2xl">
          {slides.map((sl, k) => (
            <div key={sl.id} className={`absolute inset-0 transition-opacity duration-1000 ${k === i ? "opacity-100" : "opacity-0"}`}>
              <LoopVideo id={sl.id} />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10 sm:bg-gradient-to-r sm:from-black/70 sm:via-black/30 sm:to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-8 p-6 sm:right-[calc(min(100vw_-_48px,1440px)*0.2813_+_20px)] sm:flex-row sm:items-end sm:justify-between sm:p-10">
          <div className="max-w-2xl">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white">
              <LogoMark className="h-6 w-auto" />
            </span>
            <p key={i} className="fade-in mt-5 font-serif text-[clamp(1.7rem,3.2vw,2.9rem)] leading-[1.08] tracking-[-0.01em]">{s.quote}</p>
            <p className="mt-4 text-[13px]">
              <span className="font-medium">{s.by}</span> <span className="text-white/60">· How we work</span>
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-1.5">
              {slides.map((_, k) => (
                <span key={k} className={`h-[2px] rounded-full transition-all duration-500 ${k === i ? "w-8 bg-white" : "w-4 bg-white/35"}`} />
              ))}
            </div>
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setI((v) => (v + d + slides.length) % slides.length)}
                aria-label={d < 0 ? "Previous" : "Next"}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-colors hover:bg-white hover:text-ink"
              >
                {d < 0 ? <ArrowLeft size={15} /> : <ArrowRight size={15} />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
