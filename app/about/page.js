import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Heading from "@/components/Heading";
import LoopVideo from "@/components/LoopVideo";
import ContactBlock from "@/components/ContactBlock";
import Arrow from "@/components/Arrow";
import { site, philosophy, process, news } from "@/data/site";

export const metadata = {
  title: "About us",
  description: `Olawale Decorations Ltd. (RC ${site.rcNumber}) is an interior and exterior design and build company based in Abeokuta, Ogun State.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="ABOUT"
        en="About us"
        label="Design and build, by one team, from Abeokuta"
        intro={`Olawale Decorations Ltd. is a registered interior and exterior design company (RC ${site.rcNumber}) based in Abeokuta, Ogun State. Our own crew handles every stage on site, from the first POP board to the last light fitting, so the finished room matches the plan.`}
        video="od-31"
      />

      {/* COMPANY */}
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div className="js-slideup relative aspect-[4/5] overflow-hidden rounded-[12px] lg:order-2">
            <Image src="/images/founder.webp" alt="Portrait from the Olawale Decorations team" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
          </div>
          <div className="flex flex-col justify-center">
            <Heading en="Company" label="Who we are" />
            <p className="js-slideup mt-10 font-display text-2xl leading-relaxed text-ink sm:text-3xl">
              We give shape to the ideas you haven’t put into words yet.
            </p>
            <p className="js-slideup mt-6 text-ink-light">
              Most of our work starts with a ceiling and ends with a whole room: the lighting that goes into it, the TV wall
              that faces it, the staircase it rises over. Because the same crew designs and builds every part, nothing gets
              lost between trades, and the finish is the one you were shown.
            </p>
            <dl className="js-slideup mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-[12px] bg-ink/10">
              {[
                ["Company", site.name],
                ["Registration", `RC ${site.rcNumber}`],
                ["Based in", site.city],
                ["Works in", "Homes, offices & retail"],
              ].map(([t, d]) => (
                <div key={t} className="bg-white p-5">
                  <dt className="text-xs tracking-[0.15em] text-muted">{t.toUpperCase()}</dt>
                  <dd className="mt-1 text-ink">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="section bg-paper">
        <div className="container-x">
          <Heading en="Philosophy" label="How we think about a room" />
          <div className="mt-20 space-y-20 sm:mt-28 sm:space-y-28">
            {philosophy.map((p, i) => (
              <article key={p.no} className={`grid items-center gap-10 md:grid-cols-2 md:gap-20 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
                <div className="js-slideup relative aspect-[4/3] overflow-hidden rounded-[12px]">
                  <Image src={p.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="js-slideup">
                  <p className="font-en text-6xl font-light text-rose sm:text-7xl">{p.no}</p>
                  <h3 className="mt-4 font-display text-3xl text-ink sm:text-4xl">{p.title}</h3>
                  <p className="mt-6 text-ink-light">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CREW */}
      <section className="section">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Heading en="The crew" label="The people who build it" />
            <Link href="/works?c=onsite" className="js-slideup inline-flex items-center gap-4 self-start border-b border-ink pb-1 text-sm text-ink hover:gap-6 md:self-auto">
              Behind the scenes <Arrow />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {["od-43", "od-37", "od-40", "od-38"].map((id, i) => (
              <div key={id} className={`js-slideup relative aspect-[9/16] overflow-hidden rounded-[12px] bg-ink ${i % 2 ? "lg:mt-16" : ""}`}>
                <LoopVideo id={id} />
              </div>
            ))}
          </div>
          <p className="js-slideup mt-12 max-w-2xl text-ink-light">
            Setting out with laser levels, fitting wardrobes, spraying final coats: our crew is on site for every stage, in
            uniform, sheeting floors and cleaning up as they go.
          </p>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="section bg-paper-2 scroll-mt-24">
        <div className="container-x">
          <Heading en="How we work" label="Four steps, one team" />
          <ol className="mt-14 grid gap-px overflow-hidden rounded-[12px] bg-periwinkle/30 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((s) => (
              <li key={s.no} className="js-slideup bg-white/80 p-8">
                <p className="font-en text-4xl font-light text-rose">{s.no}</p>
                <p className="mt-4 font-display text-xl text-ink">{s.title}</p>
                <p className="mt-2 text-sm text-ink-light">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* STUDIO */}
      <section id="studio" className="section scroll-mt-24">
        <div className="container-x">
          <Heading en="Studio" label="Visit us" />
          <div className="js-slideup mt-14 grid overflow-hidden rounded-[12px] border border-ink/10 md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto">
              <Image src="/images/living-hall-6.webp" alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-14">
              <p className="label-en">Abeokuta</p>
              <p className="mt-3 font-display text-3xl text-ink">Abeokuta Studio</p>
              <dl className="mt-8 space-y-3 text-sm">
                <div className="flex gap-6"><dt className="w-20 shrink-0 text-muted">Address</dt><dd className="text-ink">{site.address ?? site.city}</dd></div>
                {site.phone && <div className="flex gap-6"><dt className="w-20 shrink-0 text-muted">Tel</dt><dd className="text-ink"><a href={site.phoneHref} className="hover:text-rose">{site.phone}</a></dd></div>}
                {site.hours && <div className="flex gap-6"><dt className="w-20 shrink-0 text-muted">Hours</dt><dd className="text-ink">{site.hours}</dd></div>}
                <div className="flex gap-6"><dt className="w-20 shrink-0 text-muted">Area</dt><dd className="text-ink">Ogun State and across Nigeria</dd></div>
              </dl>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address ?? "Abeokuta, Ogun State, Nigeria")}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-line mt-10 self-start"
              >
                Google Map <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section id="news" className="pb-24 sm:pb-36">
        <div className="container-x grid gap-10 md:grid-cols-[1fr_2fr]">
          <Heading en="News" label="Latest updates" />
          <ul className="js-slideup border-t border-ink/15">
            {news.map((n) => (
              <li key={n.title} className="flex flex-col gap-2 border-b border-ink/15 py-6 sm:flex-row sm:items-center sm:gap-8">
                <span className="font-en text-sm tracking-[0.1em] text-muted">{n.date}</span>
                <span className="w-fit rounded-full bg-rose-light/50 px-3 py-0.5 text-[11px] text-ink">{n.category}</span>
                <span className="text-ink">{n.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBlock />
    </>
  );
}
