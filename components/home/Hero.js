import HeroIntro from "./HeroIntro";
import { site } from "@/data/site";

// Video-only hero. One landscape cut for wider screens and a portrait cut for
// phones; the browser picks the matching <source>. Each file plays forward and
// then in reverse, so the loop has no jump.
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
        aria-label="A finished hall: gold-lit cove ceiling, crystal chandelier and a panelled TV wall"
      >
        <source src="/hero/hero-tall.mp4" type="video/mp4" media="(max-aspect-ratio: 4/5)" />
        <source src="/hero/hero-wide.mp4" type="video/mp4" />
      </video>
      </div>
      <HeroIntro />
      {/* Light shade at the top only, so the header stays readable. */}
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
