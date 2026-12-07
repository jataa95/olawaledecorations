import { Building2, CookingPot, Frame, Layers, Lightbulb, Plus, Sofa } from "lucide-react";
import Image from "next/image";
import ServiceAccordion from "@/components/ServiceAccordion";
import LoopVideo from "@/components/LoopVideo";
import FaqList from "@/components/home/FaqList";
import { MegaWord, Pill } from "@/components/ui";
import { services, process } from "@/data/site";

export const metadata = {
  title: "Services",
  description: "POP and false ceilings, lighting, feature walls, kitchens and wardrobes, full interior fit-outs and exterior finishing in Abeokuta and across Nigeria.",
};

const Icons = { Building2, CookingPot, Frame, Layers, Lightbulb, Sofa };
const stepMedia = ["/projects/od-43.webp", "/projects/od-25.webp", "/projects/od-38.webp", "/projects/od-30.webp"];
const stepTime = ["Day one", "Within the week", "On site", "Final day"];

export default function ServicesPage() {
  return (
    <>
      <section className="flex min-h-[100svh] flex-col justify-between bg-night pb-10 pt-28 text-white sm:pb-14">
        <div className="wrap"><ServiceAccordion /></div>
        <div className="wrap mt-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h1 className="fade-in text-[clamp(3rem,6.5vw,6.25rem)] font-medium leading-[0.95] tracking-[-0.05em]">Six ways we<br />finish a room.</h1>
          <p className="fade-in max-w-[19rem] text-[13px] leading-relaxed text-white/60">Take one, combine a few, or hand us the whole house. Every job is designed and built by the same crew.</p>
        </div>
      </section>

      <section className="curve-top relative z-10 -mt-16 bg-white pt-24">
        {services.map((s, i) => {
          const Icon = Icons[s.icon] ?? Layers;
          return (
            <article key={s.id} id={s.id} className="wrap grid scroll-mt-24 gap-10 pb-24 sm:pb-36 lg:grid-cols-2 lg:gap-20">
              <div className={`${i % 2 ? "lg:order-2" : ""}`}>
                <div className="rv relative aspect-[4/5] overflow-hidden rounded-[16px] bg-ink lg:sticky lg:top-24">
                  <LoopVideo id={s.video} />
                  <span className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium backdrop-blur">{String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}</span>
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <span className="rv flex h-11 w-11 items-center justify-center rounded-full border border-ink/10"><Icon size={17} strokeWidth={1.6} /></span>
                <h2 className="rv mt-6 text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1] tracking-[-0.045em]">{s.title}</h2>
                <p className="rv mt-5 max-w-lg text-[15px] leading-relaxed text-ink/65">{s.long}</p>
                <ul className="rv mt-8 max-w-lg border-t border-ink/10">
                  {s.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 border-b border-ink/10 py-3 text-[14px]"><Plus size={13} className="text-mute" /> {pt}</li>
                  ))}
                </ul>
                <Pill href="/contact" className="rv mt-10 self-start">Enquire about this</Pill>
              </div>
            </article>
          );
        })}
      </section>

      {/* process timeline */}
      <section className="relative bg-night pb-28 pt-24 text-white sm:pb-40">
        <div className="wrap">
          <MegaWord className="text-center">PROCESS</MegaWord>
          <ol className="relative mt-20">
            <span className="absolute bottom-0 left-4 top-0 w-px bg-white/15 md:left-1/2" aria-hidden="true" />
            {process.map((s, i) => (
              <li key={s.no} className="relative grid gap-8 pb-24 pl-12 md:grid-cols-2 md:gap-24 md:pl-0">
                <span className="absolute left-4 top-2 h-3 w-3 -translate-x-1/2 rounded-full bg-white ring-8 ring-night md:left-1/2" aria-hidden="true" />
                <div className={`rv ${i % 2 ? "md:order-2" : "md:text-right"}`}>
                  <p className="text-[12px] text-white/45">{s.no} · {stepTime[i]}</p>
                  <h3 className="mt-2 text-[clamp(2rem,3.4vw,3rem)] font-medium tracking-[-0.04em]">{s.title}</h3>
                  <p className={`mt-3 max-w-sm text-[14px] leading-relaxed text-white/60 ${i % 2 ? "" : "md:ml-auto"}`}>{s.text}</p>
                </div>
                <div className={`rv relative aspect-[4/3] overflow-hidden rounded-[14px] bg-coal ${i % 2 ? "md:order-1" : ""}`}>
                  <Image src={stepMedia[i]} alt="" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-cover" />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 className="rv text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1] tracking-[-0.045em]">Questions,<br />answered.</h2>
            <p className="rv mt-5 max-w-xs text-[14px] text-ink/60">Anything else? Message us on WhatsApp and a real person from the crew will reply.</p>
          </div>
          <FaqList />
        </div>
      </section>
    </>
  );
}
