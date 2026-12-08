import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import LoopVideo from "@/components/LoopVideo";
import Image from "next/image";
import ProjectCard from "@/components/ProjectCard";
import PhotoGrid from "@/components/PhotoGrid";
import { projects, services, categoryLabel, site, waLink, photo, projectCover } from "@/data/site";

// Which service explains each kind of project.
const serviceFor = { ceilings: "ceilings", living: "interiors", stairs: "lighting", joinery: "kitchens", exteriors: "exteriors", commercial: "interiors", onsite: "interiors" };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.text, openGraph: { images: [projectCover(p)] } };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const service = services.find((s) => s.id === serviceFor[p.category]);
  const same = projects.filter((x) => x.category === p.category && x.id !== p.id);
  const related = [...same, ...projects.filter((x) => x.category !== p.category && x.id !== p.id)].slice(0, 2);

  const specs = [
    ["Category", categoryLabel[p.category]],
    ["Project type", p.type],
    ["Scope", p.tags.slice(0, 2).join(", ")],
    ["Service", service?.category],
    ["Built by", "Our own crew"],
    ["Media", p.photoOnly ? "Photographed on site" : "Filmed on site"],
  ];

  return (
    <>
      <section className="pt-32 sm:pt-40">
        <div className="wrap">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <h1 className="fade-in display max-w-[48rem]">{p.title}</h1>
            <p className="fade-in max-w-[19rem] text-[16px] font-medium text-sand lg:pt-3" style={{ animationDelay: ".15s" }}>{p.tags.join(" · ")}</p>
          </div>

          {/* The full clip, framed over a blurred copy of itself; photo projects
              show their lead photo the same way. */}
          {p.photoOnly ? (
            <div data-color className="fade-in relative mt-10 h-[min(78svh,760px)] overflow-hidden bg-coal" style={{ animationDelay: ".2s" }}>
              <Image src={photo(p.photos[0], true)} alt="" fill sizes="100vw" className="scale-110 object-cover opacity-50 blur-2xl" />
              <Image src={photo(p.photos[0])} alt={`${p.title}, photo 1`} fill preload sizes="100vw" className="object-contain" />
            </div>
          ) : (
          <div data-color className="fade-in relative mt-10 h-[min(78svh,760px)] overflow-hidden bg-coal" style={{ animationDelay: ".2s" }}>
            <div className="absolute inset-0 scale-110 opacity-50 blur-2xl"><LoopVideo id={p.id} eager /></div>
            <video
              className="relative mx-auto h-full w-auto max-w-full bg-black"
              src={`/projects/${p.id}.mp4`}
              poster={`/projects/${p.id}.webp`}
              controls
              muted
              playsInline
              preload="metadata"
              aria-label={`${p.title}, site footage`}
            />
          </div>
          )}

          <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {specs.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[14px] text-stone">{k}</dt>
                <dd className="mt-1 text-[16px] font-medium">({v})</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {p.photos && (p.photoOnly ? p.photos.length > 1 : true) && (
        <section className="pt-20 sm:pt-28">
          <div className="wrap">
            <p className="rv eyebrow">(Photos)</p>
            <div className="rv mt-5"><PhotoGrid names={p.photos} title={p.title} /></div>
          </div>
        </section>
      )}

      <section className="py-20 sm:py-28">
        <div className="wrap grid gap-x-16 gap-y-12 md:grid-cols-2">
          <div className="rv">
            <h2 className="text-[1.6rem] font-medium">Overview</h2>
            <p className="mt-3 text-[16px] text-stone">{p.text}</p>
          </div>
          <div className="rv">
            <h2 className="text-[1.6rem] font-medium">Key features</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-[16px] text-stone marker:text-accent">
              {p.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
          {service && (
            <div className="rv">
              <h2 className="text-[1.6rem] font-medium">The service behind it</h2>
              <p className="mt-3 text-[16px] text-stone">{service.long}</p>
              <Link href={`/services#${service.id}`} className="mt-4 inline-block font-label text-[13px] font-semibold text-accent hover:underline">{service.title} →</Link>
            </div>
          )}
          <div className="rv bg-coal p-7 text-white sm:p-9 md:col-span-2 md:flex md:items-end md:justify-between md:gap-10">
            <div>
              <p className="font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-sand">(Want something like this?)</p>
              <h2 className="mt-3 max-w-[22ch] text-[clamp(1.7rem,2.8vw,2.4rem)] font-semibold leading-[1.08] tracking-[-0.03em]">We can build a {p.title.toLowerCase()} for your space.</h2>
              <p className="mt-3 max-w-[34rem] text-[16px] text-white/70">Send us a photo of your room. We visit, measure and send a clear written quote before any work starts.</p>
            </div>
            <div className="mt-7 flex shrink-0 flex-wrap gap-3 md:mt-0">
              <a href={waLink(`Hello ${site.shortName}, I saw "${p.title}" on your website and I'd like something similar.`)} target="_blank" rel="noreferrer" className="btn">
                Ask about this project <ArrowRight size={15} />
              </a>
              <a href={site.phoneHref} className="inline-flex items-center border border-white/30 px-5 py-3 font-label text-[14px] font-semibold transition-colors hover:bg-white hover:text-ink">Call {site.phone}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="wrap">
          <p className="rv eyebrow text-center">(More projects)</p>
          <h2 className="rv display mt-3 text-center">More projects</h2>
          <ul className="mt-12 grid gap-x-4 gap-y-8 md:grid-cols-2">
            {related.map((r) => <li key={r.id} className="rv"><ProjectCard p={r} /></li>)}
          </ul>
          <div className="mt-12 flex justify-center">
            <Link href={`/work/${next.slug}`} className="group inline-flex items-center gap-3 border-b border-ink pb-1 text-[18px] font-semibold">
              Next: {next.title} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
