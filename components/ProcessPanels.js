"use client";

import { useState } from "react";
import Image from "next/image";
import { process } from "@/data/site";

const extra = [
  { img: "/projects/od-43.webp", more: "We come to the site, measure every room, check the ceiling height and the light, and ask how you actually use the space." },
  { img: "/projects/od-54.webp", more: "You get a ceiling and lighting plan, the finishes, and one clear quote with a timeline. Nothing starts until you agree." },
  { img: "/projects/od-38.webp", more: "Our own crew sets out, fixes the POP, runs the wiring, fits the lights and finishes the walls, room by room." },
  { img: "/projects/od-30.webp", more: "We clean up, test every light and switch with you, and walk you through the finished rooms." },
];

// Horizontal accordion: one open panel with a photo, the others as tall
// beige strips with their title set vertically. Stacks on phones.
export default function ProcessPanels() {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-12 flex flex-col gap-0 lg:h-[460px] lg:flex-row">
      {process.map((s, i) => {
        const on = active === i;
        return (
          <button
            key={s.no}
            type="button"
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            aria-expanded={on}
            className={`group relative overflow-hidden border border-line text-left transition-[flex-grow,background-color] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] ${on ? "min-h-[380px] grow-[3.2] bg-coal text-white lg:min-h-0" : "grow bg-beige lg:basis-0"} lg:basis-0`}
          >
            {on ? (
              <>
                <Image src={extra[i].img} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="fade-in object-cover opacity-55" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
                <span className="absolute left-5 top-4 text-[56px] font-semibold leading-none">{s.no}</span>
                <span className="absolute inset-x-5 bottom-5 max-w-md">
                  <span className="block text-[clamp(1.5rem,2.4vw,2rem)] font-semibold uppercase leading-[1.15]">{s.title}</span>
                  <span className="mt-3 block text-[15px] text-ash">{extra[i].more}</span>
                </span>
              </>
            ) : (
              <span className="flex h-full flex-row items-center justify-between gap-4 p-4 lg:flex-col lg:items-stretch">
                <span className="flex items-center justify-between gap-3 text-[13px] font-semibold uppercase lg:w-full">
                  <span className="hidden lg:inline">Process</span>
                  <span>({s.no})</span>
                </span>
                <span className="text-[1.35rem] font-semibold uppercase leading-[1.1] lg:vertical lg:mr-auto lg:text-[2rem]">{s.title}</span>
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
