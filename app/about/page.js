import Image from "next/image";
import LoopVideo from "@/components/LoopVideo";
import { MegaWord, Pill } from "@/components/ui";
import { site, philosophy } from "@/data/site";

export const metadata = {
  title: "About",
  description: `Olawale Decorations Ltd. (RC ${site.rcNumber}) designs and builds ceilings, lighting, walls, joinery and facades from Abeokuta, Ogun State.`,
};

const crew = [
  { id: "od-43", title: "Setting out", text: "Laser levels and chalk lines before anything is fixed." },
  { id: "od-37", title: "Joinery", text: "Wardrobes and shelving assembled and fitted on site." },
  { id: "od-31", title: "Ceilings", text: "Boards cut on the floor, lifted, lit." },
  { id: "od-38", title: "Finishing", text: "Floors sheeted, walls sprayed, rooms cleaned." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative min-h-[100svh] overflow-hidden bg-night pt-24 text-white">
        <p className="fade-in text-center font-serif text-[clamp(1.2rem,1.8vw,1.6rem)] text-white/80">A design and build company for finished spaces</p>
        <div className="mt-8 grid lg:grid-cols-[1.25fr_1fr]">
          <div className="relative h-[72svh] overflow-hidden lg:rounded-r-[18px]">
            <div className="fade-in absolute inset-0"><LoopVideo id="od-41" eager /></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <h1 className="fade-in absolute bottom-8 left-5 max-w-[34rem] text-[clamp(2.6rem,5.2vw,5rem)] font-medium leading-[1] tracking-[-0.05em] sm:left-8" style={{ animationDelay: ".15s" }}>
              We design rooms that feel finished.
            </h1>
          </div>
          <div className="flex items-end p-5 sm:p-8 lg:pb-8">
            <p className="fade-in max-w-[20rem] text-[13px] leading-relaxed text-white/60" style={{ animationDelay: ".3s" }}>
              Registered in Nigeria (RC {site.rcNumber}) and based in Abeokuta, Ogun State. We work on homes, offices and shops, with one crew from first visit to handover.
            </p>
          </div>
        </div>
      </section>

      <section className="curve-top relative z-10 -mt-20 bg-white pb-24 pt-24 sm:pb-36">
        <div className="wrap">
          <MegaWord className="text-ink">STUDIO</MegaWord>
          <div className="mt-8 flex justify-end">
            <p className="rv max-w-sm text-[14px] leading-relaxed text-ink/60">
              Most jobs start with a ceiling and end with a whole room: the light inside it, the TV wall facing it, the staircase it rises over. Because the same people design and build every part, the finish is the one you were shown.
            </p>
          </div>
          <ul className="mt-20 grid gap-10 md:grid-cols-3 md:gap-6">
            {philosophy.map((p, i) => (
              <li key={p.no} className={`rv ${i === 1 ? "md:mt-20" : i === 2 ? "md:mt-8" : ""}`} style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className="relative aspect-[5/4] overflow-hidden rounded-[14px] bg-fog">
                  <Image src={p.image} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                </div>
                <h3 className="mt-5 text-[1.4rem] font-medium tracking-[-0.03em]">{p.title}</h3>
                <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-ink/55">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-fog py-24 sm:py-36">
        <div className="wrap">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="rv text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-[1] tracking-[-0.045em]">The crew</h2>
            <p className="rv max-w-sm text-[14px] text-ink/60">Our own people on every job, in uniform, from setting out to the last clean.</p>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {crew.map((c, i) => (
              <li key={c.id} className={`rv ${i % 2 ? "lg:mt-16" : ""}`}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[14px] bg-ink"><LoopVideo id={c.id} /></div>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="text-[1.05rem] font-medium tracking-[-0.02em]">{c.title}</h3>
                </div>
                <p className="mt-1 text-[12px] leading-snug text-mute">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="wrap">
          <dl className="grid grid-cols-2 border-t border-ink/10 md:grid-cols-4">
            {[
              ["Company", site.name],
              ["Registration", `RC ${site.rcNumber}`],
              ["Based in", site.city],
              ["Works in", "Homes, offices & shops"],
            ].map(([k, v], i) => (
              <div key={k} className={`rv border-b border-ink/10 py-6 md:border-b-0 ${i % 2 || i === 2 ? "md:border-l md:pl-6" : ""} ${i % 2 ? "border-l pl-4" : ""}`}>
                <dt className="text-[12px] text-mute">{k}</dt>
                <dd className="mt-2 text-[1.15rem] font-medium tracking-[-0.02em]">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-16 flex flex-wrap gap-3">
            <Pill href="/work">See our work</Pill>
            <Pill href="/contact">Book a site visit</Pill>
          </div>
        </div>
      </section>
    </>
  );
}
