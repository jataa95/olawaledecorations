import Image from "next/image";
import Link from "next/link";
import HeroShowreel from "@/components/HeroShowreel";
import Heading from "@/components/Heading";
import FeaturedReels from "@/components/FeaturedReels";
import LoopVideo from "@/components/LoopVideo";
import ContactBlock from "@/components/ContactBlock";
import Faq from "@/components/Faq";
import Arrow from "@/components/Arrow";
import { site, services, process, projects, works, faqs } from "@/data/site";

const ticker = ["POP ceilings", "LED coves", "Track lighting", "TV walls", "Mirror walls", "Chandeliers", "Kitchens", "Wardrobes", "Staircases", "Facade lighting"];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative h-svh min-h-[640px] text-white">
        <HeroShowreel />
        <div className="container-x relative flex h-full flex-col justify-end pb-32 sm:pb-36 lg:justify-center lg:pb-16 lg:pr-[28rem]">
          <p className="hero-text label-en !text-rose-light">Interior &amp; exterior designing · Abeokuta</p>
          <h1 className="hero-text mt-6 max-w-4xl font-display text-[2.6rem] leading-[1.12] sm:text-7xl lg:text-[4.25rem] xl:text-[5rem]" style={{ animationDelay: "1.3s" }}>
            Step into the space you’ve been picturing.
          </h1>
          <p className="hero-text mt-6 max-w-xl text-white/85 sm:text-lg" style={{ animationDelay: "1.45s" }}>
            Ceilings, lighting, feature walls and finishes, designed around your home and built by our own crew.
          </p>
          <div className="hero-text mt-10 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "1.6s" }}>
            <Link href="/contact" className="btn border-white bg-white text-ink hover:border-rose hover:bg-rose hover:text-white whitespace-nowrap sm:w-72">
              Book a free site visit <Arrow />
            </Link>
            <Link href="/works" className="btn btn-light whitespace-nowrap sm:w-72">
              Watch our work
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current">
                <svg viewBox="0 0 12 14" className="ml-0.5 h-2 w-2 fill-current" aria-hidden="true"><path d="M0 0l12 7-12 7z" /></svg>
              </span>
            </Link>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 border-t border-white/15 bg-ink/30 backdrop-blur-sm">
          <dl className="container-x grid grid-cols-3 py-4 text-[11px] sm:py-5 sm:text-sm">
            {[
              ["Registered", `RC ${site.rcNumber}`],
              ["One crew", "Design to handover"],
              ["Abeokuta", "Working across Nigeria"],
            ].map(([t, d], i) => (
              <div key={t} className={`${i ? "border-l border-white/15 pl-3 sm:pl-8" : ""}`}>
                <dt className="font-en uppercase tracking-[0.2em] text-white/60">{t}</dt>
                <dd className="mt-1 leading-snug text-white">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden border-b border-ink/10 bg-white py-6" aria-hidden="true">
        <div className="ticker flex w-max gap-10 whitespace-nowrap font-display text-2xl italic text-ink/70 sm:text-3xl">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-10">
              {t} <span className="h-1.5 w-1.5 rounded-full bg-rose" />
            </span>
          ))}
        </div>
      </div>

      {/* INTRO */}
      <section className="section bg-paper">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <p className="label-en js-slideup">Why Olawale Decorations</p>
            <h2 className="js-slideup mt-6 font-display text-[2.1rem] leading-[1.25] text-ink sm:text-5xl lg:text-6xl">
              Not just answering the brief. Going beyond it.
            </h2>
            <p className="js-slideup mt-8 max-w-xl text-ink-light">
              A ceiling is more than a surface and a light is more than a fitting. We look at how a room will be lived in, then
              design the ceiling, the light and the finish together, sometimes in ways you hadn’t pictured yet.
            </p>
            <ul className="mt-12 grid gap-px overflow-hidden rounded-[12px] bg-periwinkle/30 sm:grid-cols-3">
              {[
                ["01", "Designed as one", "Ceiling, lighting and walls planned on a single drawing."],
                ["02", "Built by our crew", "No hand-offs between different contractors."],
                ["03", "Quoted up front", "A clear price and timeline before any work starts."],
              ].map(([n, t, d]) => (
                <li key={n} className="js-slideup bg-white/80 p-6">
                  <p className="font-en text-3xl font-light text-rose">{n}</p>
                  <p className="mt-3 font-display text-lg text-ink">{t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-light">{d}</p>
                </li>
              ))}
            </ul>
            <Link href="/about" className="js-slideup mt-10 inline-flex items-center gap-4 border-b border-ink pb-1 text-sm text-ink hover:gap-6">
              More about us <Arrow />
            </Link>
          </div>
          <div className="js-slideup relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-[12px]">
            <LoopVideo id="od-41" />
            <div className="absolute bottom-4 left-4 right-4 rounded-[10px] bg-white/90 p-4 backdrop-blur">
              <p className="font-display text-lg text-ink">Living, dining and gallery hallway</p>
              <p className="text-xs text-ink-light">Track lighting · slatted TV wall · linear lights</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED WORK */}
      <section className="section overflow-hidden">
        <div className="container-x mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Heading en="Works" label="Recent projects, on film" />
          <div className="js-slideup max-w-md">
            <p className="text-ink-light">Homes, halls and shops we’ve designed and built. Tap any reel to watch it in full.</p>
            <Link href="/works" className="mt-6 inline-flex items-center gap-4 border-b border-ink pb-1 text-sm text-ink hover:gap-6">
              See all {projects.length} projects <Arrow />
            </Link>
          </div>
        </div>
        <div className="js-slideup">
          <FeaturedReels />
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-paper-2">
        <div className="container-x">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Heading en="Services" label="What we do" />
            <p className="js-slideup max-w-md text-ink-light">One team for the ceiling, the lighting, the walls and the joinery, so it all fits together.</p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.id} className="js-slideup" style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
                <Link href={`/services#${s.id}`} className="group relative block aspect-[4/5] overflow-hidden rounded-[12px] bg-ink text-white">
                  <LoopVideo id={s.video} className="opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
                  <span className="absolute left-5 top-5 font-en text-xs tracking-[0.2em] text-white/80">
                    {String(i + 1).padStart(2, "0")} — {s.category.toUpperCase()}
                  </span>
                  <span className="absolute inset-x-5 bottom-5">
                    <span className="block font-display text-2xl sm:text-3xl">{s.title}</span>
                    <span className="mt-2 block text-sm text-white/80">{s.text}</span>
                    <span className="mt-4 inline-flex items-center gap-3 font-en text-xs tracking-[0.2em] group-hover:gap-5">
                      LEARN MORE <Arrow />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden bg-ink py-24 text-white sm:py-36">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <div className="js-slideup relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-[12px] lg:max-w-none">
            <LoopVideo id="od-38" />
            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-en text-[10px] tracking-[0.18em] text-ink">ON SITE</span>
          </div>
          <div className="flex flex-col justify-center">
            <Heading en="Process" label="From first visit to handover" light />
            <ol className="mt-12 border-t border-white/15">
              {process.map((s) => (
                <li key={s.no} className="js-slideup grid grid-cols-[4rem_1fr] gap-4 border-b border-white/15 py-7 sm:grid-cols-[6rem_1fr]">
                  <span className="font-en text-3xl font-light text-rose-light sm:text-4xl">{s.no}</span>
                  <span>
                    <span className="block font-display text-2xl">{s.title}</span>
                    <span className="mt-1 block text-white/70">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <Link href="/contact" className="js-slideup btn btn-light mt-12 self-start sm:w-72">
              Start with a site visit <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* PHOTO MOSAIC */}
      <section className="section">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Heading en="Finished" label="Rooms after handover" />
            <Link href="/works#photos" className="js-slideup inline-flex items-center gap-4 self-start border-b border-ink pb-1 text-sm text-ink hover:gap-6 md:self-auto">
              Photo gallery <Arrow />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2 md:gap-6">
            {works.slice(0, 5).map((w, i) => (
              <Link
                key={w.src}
                href="/works#photos"
                className={`js-slideup group relative overflow-hidden rounded-[12px] ${i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-[4/5]"}`}
              >
                <Image
                  src={w.src}
                  alt={w.alt}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-4 pt-10 text-sm text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {w.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-paper">
        <div className="container-x grid gap-12 md:grid-cols-[1fr_2fr]">
          <div>
            <Heading en="FAQ" label="Questions we often get" />
            <Link href="/contact#faq" className="js-slideup mt-10 inline-flex items-center gap-4 border-b border-ink pb-1 text-sm text-ink hover:gap-6">
              All questions <Arrow />
            </Link>
          </div>
          <div className="js-slideup">
            <Faq items={faqs.slice(0, 4)} />
          </div>
        </div>
      </section>

      <ContactBlock />
    </>
  );
}
