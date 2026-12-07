import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import LoopVideo from "@/components/LoopVideo";
import { Pill, Tag } from "@/components/ui";
import { projects, services, categoryLabel } from "@/data/site";

// Which service explains each kind of project.
const serviceFor = { ceilings: "ceilings", living: "interiors", stairs: "lighting", joinery: "kitchens", exteriors: "exteriors", commercial: "interiors", onsite: "interiors" };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.text, openGraph: { images: [`/projects/${p.id}.webp`] } };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const service = services.find((s) => s.id === serviceFor[p.category]);
  const related = projects.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 2);

  return (
    <>
      {/* full-bleed opener */}
      <section className="relative h-[100svh] overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 scale-110 opacity-60 blur-2xl"><LoopVideo id={p.id} eager /></div>
        <div className="absolute inset-y-0 right-[var(--edge)] hidden w-[min(34vw,26rem)] items-center lg:flex">
          <div className="fade-in relative aspect-[9/16] w-full overflow-hidden rounded-[16px] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
            <LoopVideo id={p.id} eager />
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30 lg:bg-gradient-to-r lg:from-black/70 lg:via-black/30 lg:to-transparent" />
        <div className="wrap absolute inset-x-0 bottom-0 pb-10 sm:pb-14 lg:pr-[30rem]">
          <p className="fade-in flex gap-1.5"><Tag dark>{categoryLabel[p.category]}</Tag><Tag dark>{p.type}</Tag></p>
          <h1 className="fade-in mt-5 text-[clamp(3rem,8vw,8rem)] font-medium leading-[0.92] tracking-[-0.05em]" style={{ animationDelay: ".1s" }}>{p.title}</h1>
          <p className="fade-in mt-6 max-w-md text-[14px] leading-relaxed text-white/75" style={{ animationDelay: ".2s" }}>{p.text}</p>
        </div>
      </section>

      {/* brief + specs */}
      <section className="bg-white py-24 sm:py-32">
        <div className="wrap grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <p className="rv text-[clamp(1.4rem,2.4vw,2.1rem)] font-medium leading-[1.25] tracking-[-0.025em]">{p.text}</p>
          <dl className="rv border-t border-ink/10 text-[13px]">
            {[
              ["Category", categoryLabel[p.category]],
              ["Type", p.type],
              ["Scope", p.tags.join(", ")],
              ["Built by", "Olawale Decorations crew"],
              ["Footage", "Filmed on site"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-ink/10 py-3.5">
                <dt className="text-mute">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* the full film */}
      <section className="bg-white pb-24 sm:pb-32">
        <div className="wrap">
          <div className="rv mx-auto flex max-w-5xl justify-center overflow-hidden rounded-[20px] bg-ink p-4 sm:p-8">
            <video src={`/projects/${p.id}.mp4`} poster={`/projects/${p.id}.webp`} controls muted loop playsInline preload="metadata" className="max-h-[85svh] w-auto rounded-[12px]" aria-label={`Video: ${p.title}`} />
          </div>
          <p className="mt-4 text-center text-[12px] text-mute">Full clip, filmed on site · muted</p>
        </div>
      </section>

      {/* the service behind it */}
      {service && (
        <section className="bg-fog py-24 sm:py-32">
          <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-24">
            <h2 className="rv text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.04em]">{service.title}</h2>
            <div className="rv">
              <p className="text-[15px] leading-relaxed text-ink/70">{service.long}</p>
              <Pill href={`/services#${service.id}`} className="mt-8">About this service</Pill>
            </div>
          </div>
        </section>
      )}

      {/* related */}
      {related.length > 0 && (
        <section className="bg-white py-24">
          <div className="wrap">
            <p className="rv text-[13px] text-mute">More {categoryLabel[p.category].toLowerCase()}</p>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((r) => (
                <li key={r.id} className="rv">
                  <Link href={`/work/${r.slug}`} className="group flex items-center gap-5">
                    <span className="relative aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-[10px] bg-ink"><LoopVideo id={r.id} /></span>
                    <span>
                      <span className="block text-[1.3rem] font-medium tracking-[-0.03em] group-hover:underline">{r.title}</span>
                      <span className="mt-1 block text-[13px] text-mute">{r.tags.slice(0, 2).join(" · ")}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* next project */}
      <section className="bg-white px-3 pb-24 sm:px-6">
        <Link href={`/work/${next.slug}`} className="group relative mx-auto block h-[46svh] max-w-[1440px] overflow-hidden rounded-[20px] bg-ink text-white">
          <span className="absolute inset-0 opacity-70 transition-transform duration-1000 group-hover:scale-105"><LoopVideo id={next.id} /></span>
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <span className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-6 sm:inset-x-10 sm:bottom-10">
            <span>
              <span className="block text-[12px] text-white/60">Next project</span>
              <span className="mt-1 block text-[clamp(2.2rem,6vw,5.5rem)] font-medium leading-none tracking-[-0.05em]">{next.title}</span>
            </span>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight size={18} /></span>
          </span>
        </Link>
      </section>
    </>
  );
}
