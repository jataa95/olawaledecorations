import Image from "next/image";
import { site } from "@/data/site";

const message = encodeURIComponent(`Hello ${site.shortName}, I'd like to book a site visit for my space.`);
const steps = [
  { n: "01", t: "Send us your space", d: "Photos, a floor plan or a quick voice note on WhatsApp." },
  { n: "02", t: "We visit and measure", d: "A free site visit to see the room, the light and the ceiling height." },
  { n: "03", t: "Get a clear quote", d: "A written quote and schedule before any work starts." },
];

// Closing call to action over a finished living room, with the three steps
// that follow the first message.
export default function HomeCta() {
  return (
    <section data-color className="relative overflow-hidden bg-coal text-white">
      <div className="absolute inset-0">
        <Image src="/photos/duplex-living.webp" alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-black/65" />
      <div className="wrap relative flex min-h-[92svh] flex-col justify-between gap-16 py-24 sm:py-28">
        <div>
          <p className="rv eyebrow !text-white/75">(Start your project)</p>
          <h2 className="rv mt-5 max-w-[15ch] text-[clamp(2.8rem,7vw,6.4rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            Let&rsquo;s make your space <span className="text-accent">feel finished.</span>
          </h2>
          <div className="rv mt-10 flex flex-wrap gap-3">
            <a href={`https://wa.me/${site.whatsapp}?text=${message}`} target="_blank" rel="noreferrer" className="btn !px-6 !py-4 !text-[15px]">
              Book a free site visit
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
            <a href={site.phoneHref} className="inline-flex items-center border border-white/40 px-6 py-4 font-label text-[15px] font-semibold backdrop-blur-sm transition-colors hover:bg-white hover:text-ink">
              Call {site.phone}
            </a>
          </div>
        </div>
        <ol className="grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.n} className="rv bg-black/40 p-6 backdrop-blur-md" style={{ transitionDelay: `${i * 0.08}s` }}>
              <p className="font-label text-[12px] font-semibold text-accent">{s.n}</p>
              <p className="mt-6 text-[20px] font-semibold tracking-[-0.01em]">{s.t}</p>
              <p className="mt-2 font-label text-[15px] leading-[1.45] text-white/70">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
