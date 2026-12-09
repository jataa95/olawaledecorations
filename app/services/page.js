import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import ProcessPanels from "@/components/ProcessPanels";
import Faq from "@/components/Faq";
import { Button, Eyebrow, SectionHead } from "@/components/ui";
import { process, projects, services, site, waLink } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import JsonLd from "@/components/JsonLd";
import { servicesSchema } from "@/lib/schema";

export const metadata = pageMeta({
  title: "Services",
  description: "POP ceilings, lighting design, feature walls, kitchens and wardrobes, full interior fit-outs and exterior finishing in Lagos and across Nigeria.",
  path: "/services",
  image: "/og/services.jpg",
});

// Mosaic positions for the six cards on large screens (3 columns, 3 rows),
// leaving three cells for text.
const place = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-3 lg:row-start-3",
];

export default function ServicesPage() {
  const stats = [
    ["Services", services.length],
    ["Projects on film", projects.length],
    ["Steps to handover", process.length],
    ["Free site visit", "✓"],
  ];
  return (
    <>
      <JsonLd data={servicesSchema()} />
      <section className="pb-24 pt-32 sm:pb-32 sm:pt-40">
        <div className="wrap">
          <Eyebrow className="fade-in">Service</Eyebrow>
          <h1 className="fade-in display mt-3">Our service</h1>
          <ul className="fade-in mt-12 grid grid-cols-2 gap-4 border-y border-line py-5 sm:grid-cols-4" style={{ animationDelay: ".15s" }}>
            {stats.map(([k, v]) => (
              <li key={k} className="text-center text-[15px] text-stone">
                {k} <span className="text-[18px] font-medium text-ink">({v})</span>
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Link key={s.id} href={`#${s.id}`} className={`rv group block ${place[i]}`}>
                <div className="flex items-center justify-between bg-panel px-4 py-3 text-white">
                  <span className="text-[18px] font-bold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-right text-[18px] font-bold">{s.category}</span>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden bg-coal">
                  <div className="relative h-full w-full transition-transform duration-[1.2s] group-hover:scale-[1.04]"><Image src={s.image.replace("/photos/", "/photos/sm/")} alt={s.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" /></div>
                </div>
              </Link>
            ))}
            <div className="rv hidden flex-col justify-end p-2 lg:col-start-3 lg:row-start-1 lg:flex">
              <p className="text-[clamp(1.2rem,1.7vw,1.5rem)] font-medium leading-[1.35]">
                Take one service, combine a few, or hand us the whole house. Every job is designed and built by the same crew.
              </p>
            </div>
            <div className="rv hidden flex-col justify-center gap-6 p-2 lg:col-start-1 lg:row-start-2 lg:flex">
              <p className="text-[15px] text-stone">Every project starts with a free site visit and a clear quote, before any work begins.</p>
              <div><Button href="/contact">Book a site visit</Button></div>
            </div>
            <div className="rv hidden flex-col justify-center p-2 lg:col-start-2 lg:row-start-3 lg:flex">
              <p className="font-label text-[13px] font-bold uppercase text-stone">(Where)</p>
              <p className="mt-2 text-[1.5rem] font-semibold">{site.city}</p>
              <p className="mt-1 text-[15px] text-stone">and across Nigeria</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <SectionHead eyebrow="Details" title="What's included" />
          <ul className="mt-12 border-t border-line">
            {services.map((s, i) => (
              <li key={s.id} id={s.id} className="rv scroll-mt-24 border-b border-line py-10">
                <div className="grid gap-6 lg:grid-cols-[6rem_1.1fr_1.4fr_1fr]">
                  <span className="font-label text-[14px] font-bold text-stone">({String(i + 1).padStart(2, "0")})</span>
                  <h3 className="text-[clamp(1.6rem,2.4vw,2.1rem)] font-bold uppercase leading-[1.1]">{s.title}</h3>
                  <div>
                    <p className="text-[16px] text-stone">{s.long}</p>
                    <a href={waLink(`Hello ${site.shortName}, I'd like a quote for ${s.title.toLowerCase()}.`)} target="_blank" rel="noreferrer" className="mt-5 inline-block font-label text-[13px] font-semibold text-accent hover:underline">Ask for a {s.category.toLowerCase()} quote on WhatsApp →</a>
                  </div>
                  <ul className="space-y-2">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-[15px] font-medium"><Plus size={15} className="mt-1 shrink-0 text-accent" />{pt}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <SectionHead eyebrow="Process" title="How do we work" />
          <ProcessPanels />
        </div>
      </section>

      <Faq />
    </>
  );
}
