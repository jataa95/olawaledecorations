import LoopVideo from "../LoopVideo";
import { site } from "@/data/site";

// Full-screen hero: three portrait site clips side by side (one on phones),
// darkened, with a very large title and the main call to action.
const clips = ["od-45", "od-26", "od-27"];

export default function Hero() {
  return (
    <section className="relative h-svh min-h-[620px] overflow-hidden bg-coal text-white">
      <div className="absolute inset-0 grid md:grid-cols-3">
        {clips.map((id, i) => (
          <div key={id} className={`relative overflow-hidden ${i ? "hidden md:block" : ""}`}>
            <LoopVideo id={id} eager />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70" />

      <div className="wrap relative flex h-full flex-col justify-between pb-10 pt-[100px] sm:pb-12">
        <h1 className="fade-in text-[clamp(4.2rem,13.6vw,12.5rem)] font-medium leading-[0.95] tracking-[-0.045em]">
          <span className="sr-only">{site.name}: </span>Finished Spaces
        </h1>
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="fade-in max-w-[24rem] text-[18px] font-medium leading-[1.4] sm:text-[20px]" style={{ animationDelay: ".2s" }}>
            Ceilings, lighting, walls and facades, designed and built by one crew from Abeokuta. Bold where it counts, quiet where it matters.
          </p>
          <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="btn fade-in" style={{ animationDelay: ".35s" }}>
            Book a site visit
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
