"use client";

import { useEffect, useRef, useState } from "react";

// Showreel cut from the project videos (public/showreel/showreel.mp4, 22s, 9:16).
// `at` is when each shot is fully on screen, `id` the project it comes from.
export const shots = [
  { at: 0, id: "od-26", title: "Rounded cove ceiling" },
  { at: 2.2, id: "od-45", title: "Marble hall, gold coves" },
  { at: 4.4, id: "od-30", title: "Living room, track lighting" },
  { at: 6.6, id: "od-28", title: "Cove lines and chandelier" },
  { at: 8.6, id: "od-41", title: "Hallway light lines" },
  { at: 10.6, id: "od-36", title: "Staircase light detail" },
  { at: 12.6, id: "od-42", title: "Lit display wall" },
  { at: 14.6, id: "od-39", title: "Colour-changing coves" },
  { at: 16.6, id: "od-33", title: "Pendants and TV wall" },
  { at: 18.6, id: "od-27", title: "Duplex facade at night" },
];
const LENGTH = 22;

// Desktop: blurred copy of the reel fills the screen, the sharp reel sits in a
// portrait frame on the right with a caption naming each shot.
// Phones: the sharp reel fills the screen behind the headline.
export default function HeroShowreel() {
  const fg = useRef(null);
  const bg = useRef(null);
  const [desk, setDesk] = useState(null); // null until mounted
  const [t, setT] = useState(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const set = () => setDesk(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useEffect(() => {
    if (desk === null) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vids = [fg.current, bg.current].filter(Boolean);
    if (!reduce) vids.forEach((v) => v.play().catch(() => {}));
    let raf;
    const tick = () => {
      const v = fg.current;
      if (v) {
        setT(v.currentTime);
        const b = bg.current;
        if (b && Math.abs(b.currentTime - v.currentTime) > 0.25) b.currentTime = v.currentTime;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // pause when the hero is scrolled away
    const io = new IntersectionObserver(([e]) => {
      if (reduce) return;
      vids.forEach((v) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    });
    if (fg.current) io.observe(fg.current.closest("section") ?? fg.current);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [desk]);

  const current = shots.reduce((acc, s, i) => (t + 0.2 >= s.at ? i : acc), 0);

  const vidProps = { muted: true, loop: true, playsInline: true, preload: "auto", "aria-hidden": true };

  return (
    <>
      {/* Background layer */}
      <div className="absolute inset-0 overflow-hidden bg-ink" aria-hidden="true">
        {desk === false && (
          <video ref={fg} {...vidProps} poster="/showreel/showreel.webp" className="hero-rise h-full w-full object-cover">
            <source src="/showreel/showreel.mp4" type="video/mp4" />
          </video>
        )}
        {desk && (
          <video ref={bg} {...vidProps} poster="/showreel/showreel-bg.webp" className="h-full w-full scale-110 object-cover opacity-70">
            <source src="/showreel/showreel-bg.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/50 lg:bg-gradient-to-r lg:from-ink/95 lg:via-ink/70 lg:to-ink/30" />
      </div>

      {/* Phone caption */}
      {desk === false && (
        <div className="absolute inset-x-5 top-24 z-10 flex gap-1" aria-hidden="true">
          {shots.map((s, i) => (
            <Segment key={s.at} i={i} t={t} />
          ))}
        </div>
      )}

      {/* Desktop framed reel */}
      {desk && (
        <div className="hero-rise absolute right-[var(--edge)] top-1/2 z-10 hidden -translate-y-[46%] lg:block" style={{ animationDelay: "1.4s" }}>
          <div className="relative aspect-[9/16] h-[min(70svh,640px)] overflow-hidden rounded-[18px] bg-ink shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/15">
            <video ref={fg} {...vidProps} poster="/showreel/showreel.webp" className="h-full w-full object-cover">
              <source src="/showreel/showreel.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-x-3 top-3 flex gap-1">
              {shots.map((s, i) => (
                <Segment key={s.at} i={i} t={t} />
              ))}
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 pt-16 text-white">
              <p className="font-en text-[10px] uppercase tracking-[0.25em] text-white/60">
                Our work · {String(current + 1).padStart(2, "0")}/{String(shots.length).padStart(2, "0")}
              </p>
              <p key={current} className="fade-in mt-1 font-display text-xl">{shots[current].title}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Segment({ i, t }) {
  const start = shots[i].at;
  const end = i + 1 < shots.length ? shots[i + 1].at : LENGTH;
  const p = Math.min(1, Math.max(0, (t - start) / (end - start)));
  return (
    <span className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/25">
      <span className="block h-full bg-white" style={{ width: `${p * 100}%` }} />
    </span>
  );
}
