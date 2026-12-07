import Image from "next/image";
import LoopVideo from "./LoopVideo";

// Dark page opener: a drifting strip of media across the top, a large title
// bottom-left (with an optional count) and a short note bottom-right.
export default function PageHero({ title, count, note, media = [] }) {
  const strip = [...media, ...media];
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-night pb-10 pt-28 text-white sm:pb-14">
      {media.length > 0 && (
        <div className="fade-in overflow-hidden" aria-hidden="true">
          <ul className="marquee flex w-max gap-3" style={{ "--speed": "70s" }}>
            {strip.map((m, i) => (
              <li key={i} className={`relative shrink-0 overflow-hidden rounded-[12px] bg-coal ${i % 3 === 1 ? "h-[34svh] w-[24svh]" : i % 3 === 2 ? "mt-6 h-[28svh] w-[38svh]" : "h-[30svh] w-[22svh]"}`}>
                {m.startsWith("od-") ? <LoopVideo id={m} eager={i < 6} /> : <Image src={m} alt="" fill sizes="30vh" className="object-cover" />}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="wrap mt-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <h1 className="fade-in text-[clamp(3rem,7.5vw,7rem)] font-medium leading-[0.95] tracking-[-0.05em]" style={{ animationDelay: ".15s" }}>
          {title}
          {count != null && <sup className="ml-1 align-super text-[0.22em] font-normal tracking-normal text-white/60">{count}</sup>}
        </h1>
        {note && <p className="fade-in max-w-[19rem] text-[13px] leading-relaxed text-white/60" style={{ animationDelay: ".3s" }}>{note}</p>}
      </div>
    </section>
  );
}
