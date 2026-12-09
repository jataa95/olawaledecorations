"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pause, Play } from "lucide-react";

// Chaptered photo reel: six finished rooms, one per service. It advances on
// its own while on screen, the list beside it tracks the frame, and clicking
// a chapter jumps to it.
const STEP = 4200;
const chapters = [
  { label: "Ceilings", title: "Stepped ceiling with gold light lines", img: "ceiling-gold-lines", href: "/services#ceilings" },
  { label: "Lighting", title: "Track lights over a living room", img: "track-light-living", href: "/services#lighting" },
  { label: "Walls", title: "Fluted TV wall with display shelves", img: "tv-wall-fluted", href: "/services#walls" },
  { label: "Kitchens", title: "Kitchen with a lit plinth", img: "kitchen-plinth", href: "/services#kitchens" },
  { label: "Hospitality", title: "Lounge under lit arches", img: "arches-lounge", href: "/services#interiors" },
  { label: "Exteriors", title: "Duplex facade with light lines", img: "duplex-exterior-grey", href: "/services#exteriors" },
];

export default function Showreel() {
  const box = useRef(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(true);
  const run = playing && visible;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!run || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % chapters.length), STEP);
    return () => clearTimeout(t);
  }, [run, active]);

  return (
    <section data-color className="relative overflow-hidden bg-coal py-24 text-white sm:py-32">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div className="order-2 lg:order-1">
          <p className="eyebrow !text-sand">(Selected rooms)</p>
          <h2 className="mt-4 max-w-[16ch] text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Six rooms, six trades, one crew.
          </h2>
          <ol className="mt-10 border-t border-white/10">
            {chapters.map((c, i) => {
              const on = i === active;
              return (
                <li key={c.label} className="relative border-b border-white/10">
                  <button type="button" onClick={() => setActive(i)} className="flex w-full items-baseline gap-5 py-4 text-left" aria-current={on ? "true" : undefined}>
                    <span className="font-label text-[12px] font-semibold text-sand">0{i + 1}</span>
                    <span className={`text-[clamp(1.3rem,2vw,1.75rem)] font-semibold tracking-[-0.02em] transition-colors duration-300 ${on ? "text-white" : "text-white/35 hover:text-white/70"}`}>{c.label}</span>
                    <span className={`ml-auto hidden font-label text-[14px] transition-opacity duration-300 sm:block ${on ? "text-ash opacity-100" : "opacity-0"}`}>{c.title}</span>
                  </button>
                  <span
                    key={on ? `${active}-${run}` : i}
                    className="absolute -bottom-px left-0 h-px bg-accent"
                    style={on && run ? { animation: `reel-fill ${STEP}ms linear forwards` } : { width: i < active || on ? "100%" : "0%" }}
                  />
                </li>
              );
            })}
          </ol>
          <Link href={chapters[active].href} className="mt-8 inline-flex font-label text-[15px] font-semibold text-accent hover:text-white">
            See our {chapters[active].label.toLowerCase()} work &rarr;
          </Link>
        </div>

        <div ref={box} className="relative order-1 mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden bg-black lg:order-2 lg:h-[min(78svh,760px)] lg:w-auto lg:max-w-none">
          {chapters.map((c, i) => (
            <Image
              key={c.img}
              src={`/photos/${c.img}.webp`}
              alt={c.title}
              fill
              sizes="(min-width: 1024px) 620px, 100vw"
              className={`object-cover transition-[opacity,transform] duration-[1.2s] ease-out ${i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`}
            />
          ))}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16">
            <p className="font-label text-[12px] font-semibold uppercase tracking-[0.12em] text-white/70">0{active + 1} / 0{chapters.length}</p>
            <p className="mt-1 text-[18px] font-semibold">{chapters[active].title}</p>
          </div>
          <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? "Pause the photo reel" : "Play the photo reel"}
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-ink"
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
            </button>
        </div>
      </div>
    </section>
  );
}
