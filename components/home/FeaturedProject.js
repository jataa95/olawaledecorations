import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Eyebrow } from "../ui";
import { photo, projects, site, waLink } from "@/data/site";

// Case study of the flagship home: a lead photo beside the rest of the set.
const p = projects.find((x) => x.id === "od-60");

export default function FeaturedProject() {
  return (
    <section className="bg-paper pb-24 sm:pb-32">
      <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <Link href={`/work/${p.slug}`} className="rv group relative block aspect-[4/5] overflow-hidden bg-coal lg:aspect-auto lg:min-h-[640px]">
          <div className="relative h-full w-full transition-transform duration-[1.2s] group-hover:scale-[1.03]"><Image src={photo(p.photos[0])} alt={p.title} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" /></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute bottom-5 left-5 inline-flex items-center gap-3 font-label text-[15px] font-semibold text-white">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition-colors group-hover:bg-accent group-hover:text-white"><ArrowUpRight size={18} /></span>
            Step inside
          </span>
        </Link>

        <div className="flex flex-col justify-between gap-10">
          <div>
            <Eyebrow className="rv">Featured project</Eyebrow>
            <h2 className="rv mt-4 text-[clamp(2.2rem,4.4vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.04em]">{p.title}</h2>
            <p className="rv mt-6 max-w-[36rem] text-[17px] leading-[1.55] text-stone">{p.text}</p>
            <ul className="rv mt-6 flex flex-wrap gap-2">
              {p.tags.map((t) => <li key={t} className="border border-line px-3 py-1.5 font-label text-[13px] font-semibold text-umber">{t}</li>)}
            </ul>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {p.photos.slice(1).map((n, i) => (
              <li key={n} className="rv relative aspect-[3/4] overflow-hidden bg-beige" style={{ transitionDelay: `${i * 0.08}s` }}>
                <Image src={photo(n, true)} alt={`${p.title}, photo ${i + 2}`} fill sizes="(min-width: 1024px) 26vw, 50vw" className="object-cover" />
              </li>
            ))}
          </ul>
          <div className="rv flex flex-wrap gap-3">
            <Link href={`/work/${p.slug}`} className="btn">See the full project <ArrowRight size={15} /></Link>
            <a href={waLink(`Hello ${site.shortName}, I saw the "${p.title}" project and I'd like something similar for my home.`)} target="_blank" rel="noreferrer" className="inline-flex items-center border border-ink/20 px-5 py-3 font-label text-[14px] font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-paper">
              Ask for a home like this
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
