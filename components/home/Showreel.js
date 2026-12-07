"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import useProgress from "../useProgress";

const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);

// Pinned dark band. Two lines of type slide past while the showreel grows
// from a small frame to the full screen.
export default function Showreel() {
  const ref = useRef(null);
  const vid = useRef(null);
  const [playing, setPlaying] = useState(true);
  const p = useProgress(ref, "sticky");
  const g = ease(clamp(p / 0.62));
  const scale = 0.3 + 0.7 * g;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) vid.current?.pause();
  }, []);

  const toggle = () => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) v.play();
    else v.pause();
  };

  return (
    <section ref={ref} className="relative h-[280svh] bg-coal text-white">
      <div className="sticky top-0 h-svh overflow-hidden">
        <p className="eyebrow absolute left-5 top-24 z-10 !text-white sm:left-10">(Showreel)</p>
        <p
          aria-hidden="true"
          className="absolute top-[20%] z-10 whitespace-nowrap text-[clamp(2.6rem,6.4vw,5.5rem)] font-bold uppercase leading-none"
          style={{ left: `${70 - p * 140}%`, opacity: 1 - g * 0.9 }}
        >
          From bare walls
        </p>
        <p
          aria-hidden="true"
          className="absolute bottom-[18%] z-10 whitespace-nowrap text-[clamp(2.6rem,6.4vw,5.5rem)] font-bold uppercase leading-none"
          style={{ right: `${70 - p * 140}%`, opacity: 1 - g * 0.9 }}
        >
          To finished rooms
        </p>
        <h2 className="sr-only">Showreel: from bare walls to finished rooms</h2>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative h-full w-full overflow-hidden bg-black will-change-transform" style={{ transform: `scale(${scale})` }}>
            <video className="absolute inset-0 h-full w-full object-cover opacity-60" src="/showreel/showreel-bg.mp4" poster="/showreel/showreel-bg.webp" muted loop playsInline autoPlay preload="none" aria-hidden="true" />
            <video
              ref={vid}
              className="relative mx-auto h-full w-auto object-contain"
              src="/showreel/showreel.mp4"
              poster="/showreel/showreel.webp"
              muted
              loop
              playsInline
              autoPlay
              preload="metadata"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              aria-label="Showreel of finished ceilings, lighting and facades"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause showreel" : "Play showreel"}
          className="absolute bottom-6 right-5 z-10 flex h-11 w-11 items-center justify-center bg-paper text-accent sm:right-10"
          style={{ opacity: g }}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </section>
  );
}
