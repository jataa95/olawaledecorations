import Image from "next/image";
import { Asterisk, MoreHorizontal } from "lucide-react";
import GrowMedia from "@/components/GrowMedia";
import Faq from "@/components/Faq";
import { Button, Eyebrow, SectionHead } from "@/components/ui";
import { site, philosophy, process } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "About",
  description: `Olawale Decorations Ltd. (RC ${site.rcNumber}) designs and builds ceilings, lighting, walls, joinery and facades from Lagos, Nigeria.`,
  path: "/about",
  image: "/og/about.jpg",
});

const crew = [
  { img: "crew-ceiling", title: "The crew", text: "Our own team, in uniform, on every job" },
  { img: "stone-ceiling-install", title: "Feature ceilings", text: "Shaped, fixed and lit on site" },
  { img: "rooftop-in-progress", title: "Lighting", text: "Light lines set in before the finish" },
  { img: "kitchen-wrapped", title: "Joinery", text: "Kitchens fitted, still in their wrap" },
];
// Where the crew clips sit in the 4 x 2 grid on large screens; the rest are empty cells.
const slots = [null, null, 0, 1, 2, null, null, 3];

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 sm:pt-40">
        <div className="wrap">
          <Eyebrow className="fade-in">About</Eyebrow>
          <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="fade-in display max-w-[40rem]">Rooms built to be lived in</h1>
            <p className="fade-in max-w-[19rem] text-[16px] font-medium text-sand lg:pb-3" style={{ animationDelay: ".15s" }}>
              From Lagos, we turn bare shells into finished homes, offices and shops, one ceiling at a time.
            </p>
          </div>
        </div>
        <div className="wrap mt-14 grid grid-cols-2 items-end gap-4 lg:grid-cols-[1fr_2.4fr_1fr]">
          <p className="order-2 font-label text-[13px] font-bold uppercase leading-snug lg:order-1">Based in<br />({site.city})</p>
          <GrowMedia from={0.62} className="order-1 col-span-2 lg:order-2 lg:col-span-1">
            <div className="relative aspect-[16/10] bg-coal">
              <Image src="/images/marble-hall-tv.webp" alt="Marble hall with a panelled TV wall, gold LED coves and a crystal chandelier" fill preload sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-[center_35%]" />
            </div>
          </GrowMedia>
          <p className="order-3 text-right font-label text-[13px] font-bold uppercase leading-snug">Registered<br />(RC {site.rcNumber})</p>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="wrap grid lg:grid-cols-[1fr_1.4fr]">
          <div />
          <div>
            <p className="rv text-[clamp(1.35rem,2.3vw,2rem)] font-medium leading-[1.3]">
              {site.name} is a design and build company that believes a room is finished when the ceiling, the light and the walls agree. We work on new builds and renovations, homes and businesses, and the same crew that draws the design builds it.
            </p>
            <div className="rv mt-10"><Button href="/work">See all projects</Button></div>
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <SectionHead eyebrow="Manifesto" title="Our manifesto" />
          <div className="rv mt-10 grid gap-8 lg:grid-cols-[6rem_1fr]">
            <svg viewBox="0 0 48 40" className="h-10 w-12 fill-ink" aria-hidden="true"><path d="M0 40V22C0 9 7 2 20 0l2 5C14 8 11 13 11 20h9v20H0Zm26 0V22C26 9 33 2 46 0l2 5c-8 3-11 8-11 15h9v20H26Z" /></svg>
            <blockquote className="max-w-[60rem] text-[clamp(1.6rem,3.3vw,3rem)] font-medium leading-[1.2] tracking-[-0.01em]">
              A ceiling is not decoration added at the end. It is the first thing we draw. The light is drawn with it, and the walls are finished to meet both.
              <footer className="mt-6 font-label text-[15px] font-semibold text-stone">The Olawale Decorations crew</footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <SectionHead eyebrow="Why us" title={<>3 reasons<br />to work with us</>} />
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-4">
            {philosophy.map((p, i) => (
              <li key={p.no} className="rv" style={{ transitionDelay: `${i * 0.08}s` }}>
                <div className="relative aspect-[4/5] overflow-hidden bg-beige">
                  <Image src={p.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <p className="mt-5 font-label text-[13px] font-bold text-stone">({p.no})</p>
                <h3 className="mt-1 text-[1.5rem] font-semibold">{p.title}</h3>
                <p className="mt-2 max-w-sm text-[15px] text-stone">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow className="rv">Process</Eyebrow>
              <h2 className="rv display mt-3">How we<br />work</h2>
            </div>
            <p className="rv text-[clamp(1.2rem,1.9vw,1.5rem)] font-medium leading-[1.35] lg:pt-10">
              One team from first visit to handover. We measure, design, quote, build and finish, so there is never a gap between the person who drew the ceiling and the person who fixes it.
            </p>
          </div>
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((s, i) => (
              <li key={s.no} className="rv bg-white p-5 lg:mt-[calc(var(--i)*48px)]" style={{ "--i": i }}>
                <div className="flex items-center justify-between">
                  <Asterisk size={26} strokeWidth={2.6} />
                  <MoreHorizontal size={18} className="text-stone" />
                </div>
                <h3 className="mt-10 text-[18px] font-medium">{s.title}</h3>
                <p className="mt-2 text-[14px] text-stone">{s.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-black py-24 text-white sm:py-32">
        <div className="wrap">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Eyebrow className="rv !text-white/70">The crew</Eyebrow>
              <h2 className="rv display mt-3">The people<br />on site</h2>
            </div>
            <p className="rv text-[clamp(1.2rem,1.9vw,1.5rem)] font-medium leading-[1.35] text-white/85 lg:pt-10">
              No subcontracted strangers. Our own crew, in uniform, on every job: setting out, ceilings, joinery, wiring and finishing.
            </p>
          </div>
          <ul className="mt-14 grid grid-cols-2 border-l border-t border-white/10 lg:grid-cols-4">
            {slots.map((s, k) => {
              const c = s === null ? null : crew[s];
              return (
                <li key={k} className={`border-b border-r border-white/10 p-2 ${c ? "" : "hidden lg:block"}`}>
                  {c && (
                    <div className="rv">
                      <div className="relative aspect-[4/5] overflow-hidden bg-panel"><Image src={`/photos/sm/${c.img}.webp`} alt={`${c.title}: ${c.text}`} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" /></div>
                      <p className="mt-3 text-[16px] font-medium">{c.title}</p>
                      <p className="text-[13px] text-sand">{c.text}</p>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Faq />
    </>
  );
}
