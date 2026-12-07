import Image from "next/image";
import { Button, Eyebrow } from "../ui";
import { projects, services, process, works } from "@/data/site";

// About intro, a running strip of photos and four honest counters.
export default function AboutBlock() {
  const stats = [
    { n: services.length, sup: "services", text: "Under one roof." },
    { n: projects.length, sup: "projects", text: "Filmed on site, shown here." },
    { n: process.length, sup: "steps", text: "From first visit to handover." },
    { n: 1, sup: "crew", text: "Ours, on every job." },
  ];
  const strip = [...works, ...works];
  return (
    <section className="bg-paper pb-24 pt-10 sm:pb-32">
      <div className="wrap">
        <Eyebrow className="rv">About us</Eyebrow>
        <div className="mt-3 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="rv display">About</h2>
          <div className="rv sm:pb-3"><Button href="/about">More about us</Button></div>
        </div>
        <p className="rv mt-10 max-w-[52rem] text-[clamp(1.35rem,2.3vw,2rem)] font-medium leading-[1.3]">
          Every room has a rhythm. We listen before we draw. From Abeokuta, our crew designs and builds ceilings, lighting, walls and facades that are made to be lived under, not just photographed.
        </p>
      </div>

      <div className="mt-16 overflow-hidden">
        <div className="marquee flex w-max gap-3" style={{ "--speed": "70s" }}>
          {strip.map((w, i) => (
            <div key={i} className="relative h-[clamp(220px,22vw,300px)] w-[clamp(170px,17vw,240px)] shrink-0 overflow-hidden bg-beige">
              <Image src={w.src} alt={i < works.length ? w.alt : ""} fill sizes="240px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <ul className="wrap mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {stats.map((s, i) => (
          <li key={s.sup} className="rv flex aspect-[1.25] flex-col justify-between bg-beige p-5 sm:p-6" style={{ transitionDelay: `${i * 0.08}s` }}>
            <p className="flex items-start gap-1 text-[clamp(3.2rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.03em]">
              {s.n}
              <sup className="mt-2 text-[12px] font-semibold tracking-normal">({s.sup})</sup>
            </p>
            <p className="font-label text-[15px] font-semibold text-stone">{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
