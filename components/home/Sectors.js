import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "../ui";
import { projectCover, projects, site } from "@/data/site";

// The range of spaces the crew has finished, each linked to a real project.
const sectors = [
  ["Homes", "od-60"],
  ["Restaurants", "ph-arches"],
  ["Lounges & bars", "ph-rooftop"],
  ["Hotels", "od-53"],
  ["Gyms", "ph-gym"],
  ["Retail", "ph-shoes"],
].map(([label, id]) => ({ label, p: projects.find((x) => x.id === id) }));

export default function Sectors() {
  return (
    <section className="bg-coal py-24 text-white sm:py-32">
      <div className="wrap">
        <Eyebrow className="rv !text-sand">Where we work</Eyebrow>
        <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="rv max-w-[14ch] text-[clamp(2.4rem,5.4vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
            From homes to hospitality.
          </h2>
          <p className="rv max-w-[26rem] font-label text-[16px] leading-[1.5] text-ash">
            The same crew and the same finish in a family duplex, a restaurant, a rooftop bar, a hotel, a gym or a shop floor. {site.slogan}
          </p>
        </div>
      </div>
      <ul className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:scroll-px-10 sm:px-10 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible">
        {sectors.map(({ label, p }, i) => (
          <li key={label} className="rv w-[68vw] shrink-0 snap-start sm:w-[40vw] lg:w-auto" style={{ transitionDelay: `${i * 0.06}s` }}>
            <Link href={`/work/${p.slug}`} className="group block">
              <div className="relative aspect-[3/4] overflow-hidden bg-black">
                <Image src={projectCover(p, true)} alt={p.title} fill sizes="(min-width: 1024px) 16vw, 68vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/15 backdrop-blur-md transition-colors group-hover:bg-accent"><ArrowUpRight size={16} /></span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-label text-[12px] font-semibold uppercase tracking-[0.1em] text-white/70">0{i + 1}</p>
                  <p className="mt-1 text-[22px] font-semibold tracking-[-0.02em]">{label}</p>
                </div>
              </div>
              <p className="mt-3 line-clamp-1 font-label text-[14px] text-ash group-hover:text-white">{p.title}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
