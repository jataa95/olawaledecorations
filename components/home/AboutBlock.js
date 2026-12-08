import Image from "next/image";
import { Button, Eyebrow } from "../ui";
import { site, works } from "@/data/site";

// Reasons to trust the company, all things a visitor can check for themselves.
const proof = [
  {
    k: `RC ${site.rcNumber}`,
    title: "A registered company",
    text: "Incorporated with the Corporate Affairs Commission. You sign with a business that answers for its work.",
  },
  {
    k: "Homes to hospitality",
    title: "Trusted with working spaces",
    text: "A hotel reception, a restaurant, a rooftop bar, a gym and a shoe store, alongside family duplexes and kitchens.",
    img: "/photos/sm/arches-lounge.webp",
  },
  {
    k: "100% real",
    title: "Only our own work",
    text: "Every photo and clip on this site was taken on our own sites. No stock images, no 3D renders.",
  },
  {
    k: "One crew",
    title: "Start to handover",
    text: "The same team designs, builds and finishes. One quote, one schedule, one number to call.",
  },
];

export default function AboutBlock() {
  const strip = [...works, ...works];
  return (
    <section className="bg-paper pb-24 pt-10 sm:pb-32">
      <div className="wrap">
        <Eyebrow className="rv">About us</Eyebrow>
        <div className="mt-3 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="rv display">About</h2>
          <div className="rv sm:pb-3"><Button href="/about">More about us</Button></div>
        </div>
        <p className="rv mt-10 max-w-[56rem] text-[clamp(1.35rem,2.3vw,2rem)] font-medium leading-[1.3]">
          {site.shortName} is a Lagos interior and exterior decoration company. We design and finish complete spaces, from layered POP ceilings and lighting to feature walls, kitchens, wardrobes and facades,{" "}
          <span className="text-stone">planned together so every detail works as one and the room feels finished the day we hand it over.</span>
        </p>
      </div>

      <div className="mt-16 overflow-hidden">
        <div className="marquee flex w-max gap-3" style={{ "--speed": "70s" }}>
          {strip.map((w, i) => (
            <div key={i} className="relative h-[clamp(220px,22vw,300px)] w-[clamp(170px,17vw,240px)] shrink-0 overflow-hidden bg-beige">
              <Image src={w.thumb ?? w.src} alt={i < works.length ? w.alt : ""} fill sizes="240px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="wrap mt-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h3 className="rv max-w-[22ch] text-[clamp(1.8rem,3.2vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">Why clients trust us with their spaces</h3>
          <a href={site.socials.tiktok} target="_blank" rel="noreferrer" className="rv font-label text-[15px] font-semibold text-accent hover:text-accent-dark">
            Watch our jobs on TikTok &rarr;
          </a>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {proof.map((p, i) => (
            <li
              key={p.k}
              className={`rv relative flex min-h-[300px] flex-col justify-between overflow-hidden p-6 ${p.img ? "bg-coal text-white" : "bg-beige"}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              {p.img && (
                <>
                  <Image src={p.img} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover opacity-45" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </>
              )}
              <p className="relative text-[clamp(1.8rem,2.6vw,2.4rem)] font-semibold leading-none tracking-[-0.03em]">{p.k}</p>
              <div className="relative">
                <p className="text-[18px] font-semibold">{p.title}</p>
                <p className={`mt-2 font-label text-[15px] leading-[1.45] ${p.img ? "text-white/80" : "text-stone"}`}>{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
