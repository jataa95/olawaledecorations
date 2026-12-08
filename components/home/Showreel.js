"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play } from "lucide-react";

// Chaptered showreel: one portrait reel cut from six projects. The list
// beside it tracks the chapter on screen, and clicking a chapter jumps to it.
const LENGTH = 19.9;
const chapters = [
  { at: 0, label: "Ceilings", title: "Marble hall with gold cove ceiling", slug: "marble-hall-with-gold-cove-ceiling" },
  { at: 3.3, label: "Lighting", title: "Crystal cascade stairwell", slug: "crystal-cascade-stairwell" },
  { at: 6.6, label: "Walls", title: "Fluted wall and crystal chandelier", slug: "fluted-wall-and-crystal-chandelier" },
  { at: 9.9, label: "Kitchens", title: "Two-tone kitchen with island", slug: "two-tone-kitchen-with-island" },
  { at: 13.2, label: "Commercial", title: "Hotel reception and lounge", slug: "hotel-reception-and-lounge" },
  { at: 16.1, label: "Exteriors", title: "Duplex with a pool deck", slug: "duplex-with-a-pool-deck" },
];
const end = (i) => (i + 1 < chapters.length ? chapters[i + 1].at : LENGTH);
const chapterAt = (t) => chapters.reduce((a, c, i) => (t >= c.at ? i : a), 0);

export default function Showreel() {
  const vid = useRef(null);
  const raf = useRef(0);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const active = chapterAt(t);

  // Play only while the reel is on screen, and never for reduced motion.
  useEffect(() => {
    const v = vid.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.35 });
    io.observe(v);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, []);

  const tick = () => {
    if (vid.current) setT(vid.current.currentTime);
    raf.current = requestAnimationFrame(tick);
  };
  const onPlay = () => {
    setPlaying(true);
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(tick);
  };
  const onPause = () => {
    setPlaying(false);
    cancelAnimationFrame(raf.current);
  };
  const jump = (i) => {
    const v = vid.current;
    if (!v) return;
    v.currentTime = chapters[i].at + 0.3;
    setT(v.currentTime);
    v.play().catch(() => {});
  };
  const toggle = () => {
    const v = vid.current;
    if (v) v.paused ? v.play().catch(() => {}) : v.pause();
  };

  return (
    <section data-color className="relative overflow-hidden bg-coal py-24 text-white sm:py-32">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div className="order-2 lg:order-1">
          <p className="eyebrow !text-sand">(Showreel)</p>
          <h2 className="mt-4 max-w-[16ch] text-[clamp(2.2rem,4.6vw,4rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            Six projects, one crew, twenty seconds.
          </h2>
          <ol className="mt-10 border-t border-white/10">
            {chapters.map((c, i) => {
              const on = i === active;
              const fill = on ? Math.min(1, Math.max(0, (t - c.at) / (end(i) - c.at))) : i < active ? 1 : 0;
              return (
                <li key={c.label} className="relative border-b border-white/10">
                  <button type="button" onClick={() => jump(i)} className="flex w-full items-baseline gap-5 py-4 text-left" aria-current={on ? "true" : undefined}>
                    <span className="font-label text-[12px] font-semibold text-sand">0{i + 1}</span>
                    <span className={`text-[clamp(1.3rem,2vw,1.75rem)] font-semibold tracking-[-0.02em] transition-colors duration-300 ${on ? "text-white" : "text-white/35 hover:text-white/70"}`}>{c.label}</span>
                    <span className={`ml-auto hidden font-label text-[14px] transition-opacity duration-300 sm:block ${on ? "text-ash opacity-100" : "opacity-0"}`}>{c.title}</span>
                  </button>
                  <span className="absolute -bottom-px left-0 h-px bg-accent" style={{ width: `${fill * 100}%` }} />
                </li>
              );
            })}
          </ol>
          <Link href={`/work/${chapters[active].slug}`} className="mt-8 inline-flex font-label text-[15px] font-semibold text-accent hover:text-white">
            See the {chapters[active].label.toLowerCase()} project &rarr;
          </Link>
        </div>

        <div className="relative order-1 mx-auto aspect-[9/16] w-full max-w-[420px] overflow-hidden bg-black lg:order-2 lg:h-[min(78svh,760px)] lg:w-auto lg:max-w-none">
          <video
            ref={vid}
            className="absolute inset-0 h-full w-full object-cover"
            src="/showreel/showreel.mp4"
            poster="/showreel/showreel.webp"
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={onPlay}
            onPause={onPause}
            aria-label="Showreel: ceilings, lighting, walls, kitchens, a hotel reception and an exterior"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16">
            <p className="font-label text-[12px] font-semibold uppercase tracking-[0.12em] text-white/70">0{active + 1} / 0{chapters.length}</p>
            <p className="mt-1 text-[18px] font-semibold">{chapters[active].title}</p>
          </div>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause showreel" : "Play showreel"}
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-ink"
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
        </div>
      </div>
    </section>
  );
}
