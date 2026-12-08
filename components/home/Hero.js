import HeroIntro from "./HeroIntro";
import { site } from "@/data/site";

// Video-only hero, cut from a walkthrough of a finished duplex and slowed to
// half speed. Wide screens get three portrait panels side by side (1080p, or
// 720p up to 1100px wide); phones get a single portrait cut. Each file loops
// seamlessly through crossfades.
export default function Hero() {
  return (
    <section data-color className="relative h-svh min-h-[560px] overflow-hidden bg-coal">
      <h1 className="sr-only">{site.name}: POP ceilings, lighting, walls and facades in {site.city}</h1>
      <div className="hero-media absolute inset-0">
      <picture>
        <source media="(max-aspect-ratio: 4/5)" srcSet="/hero/hero-tall.webp" />
        <img src="/hero/hero-wide.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        data-hero-video
        aria-label="Walkthrough of a finished duplex: crystal chandeliers, an S-shaped cove ceiling and gold linear lights"
      >
        <source src="/hero/hero-tall.mp4" type="video/mp4" media="(max-aspect-ratio: 4/5)" />
        <source src="/hero/hero-wide-720.mp4" type="video/mp4" media="(max-width: 1100px)" />
        <source src="/hero/hero-wide.mp4" type="video/mp4" />
      </video>
      </div>
      <HeroIntro />
      {/* Light shades top and bottom keep the header and scroll cue readable. */}
      <div className="hero-chrome pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/45 to-transparent" />
      <div className="hero-chrome pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 to-transparent" />
      <a href="#intro" aria-label="Scroll down" className="hero-chrome group absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-white">
        <span className="font-label text-[11px] font-semibold uppercase tracking-[0.24em] text-white/85">Scroll</span>
        <span className="relative block h-14 w-px overflow-hidden bg-white/25">
          <span className="scroll-cue absolute left-0 top-0 block h-1/2 w-full bg-white" />
        </span>
      </a>
    </section>
  );
}
