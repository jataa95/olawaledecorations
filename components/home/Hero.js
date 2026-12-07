import { site } from "@/data/site";

// Video-only hero. One landscape cut for wider screens and a portrait cut for
// phones; the browser picks the matching <source>. Each file plays forward and
// then in reverse, so the loop has no jump.
export default function Hero() {
  return (
    <section className="relative h-svh min-h-[560px] overflow-hidden bg-coal">
      <h1 className="sr-only">{site.name}: POP ceilings, lighting, walls and facades in {site.city}</h1>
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
        aria-label="A finished hall: gold-lit cove ceiling, crystal chandelier and a panelled TV wall"
      >
        <source src="/hero/hero-tall.mp4" type="video/mp4" media="(max-aspect-ratio: 4/5)" />
        <source src="/hero/hero-wide.mp4" type="video/mp4" />
      </video>
      {/* Light shade at the top only, so the header stays readable. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/45 to-transparent" />
      <a href="#intro" aria-label="Scroll down" className="absolute bottom-6 left-1/2 grid h-11 w-11 -translate-x-1/2 place-items-center rounded-full border border-white/40 text-white/90 backdrop-blur-sm transition-colors hover:bg-white/15">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
      </a>
    </section>
  );
}
