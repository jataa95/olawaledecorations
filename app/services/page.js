import Link from "next/link";
import PageHero from "@/components/PageHero";
import LoopVideo from "@/components/LoopVideo";
import ContactBlock from "@/components/ContactBlock";
import Arrow from "@/components/Arrow";
import { services, projects } from "@/data/site";

export const metadata = {
  title: "Services",
  description:
    "POP and false ceilings, lighting design, feature walls, kitchens and wardrobes, full interior fit-outs and exterior finishing in Abeokuta and across Nigeria.",
};

// Example projects linked under each service.
const examples = {
  ceilings: ["od-25", "od-28", "od-39"],
  lighting: ["od-26", "od-41", "od-36"],
  walls: ["od-33", "od-45", "od-29"],
  kitchens: ["od-34", "od-43", "od-37"],
  interiors: ["od-44", "od-42", "od-40"],
  exteriors: ["od-32", "od-24", "od-35"],
};

export default function ServicesPage() {
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
  return (
    <>
      <PageHero
        crumb="SERVICES"
        en="Services"
        label="What we design and build"
        intro="One team for the ceiling, the lighting, the walls and the joinery. Planning them together is what makes a room look finished rather than assembled."
        video="od-25"
      />

      <nav className="sticky top-20 z-30 border-b border-ink/10 bg-white/90 backdrop-blur sm:top-24" aria-label="Services">
        <ul className="container-x flex gap-2 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {services.map((s) => (
            <li key={s.id} className="shrink-0">
              <a href={`#${s.id}`} className="block rounded-full border border-ink/15 px-5 py-2 text-sm text-ink hover:border-indigo hover:bg-indigo hover:text-white">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, i) => (
        <section key={s.id} id={s.id} className={`scroll-mt-40 py-24 sm:py-32 ${i % 2 ? "bg-paper" : ""}`}>
          <div className={`container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-24 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <div className="js-slideup relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[12px] bg-ink">
              <LoopVideo id={s.video} />
            </div>
            <div>
              <p className="js-slideup font-en text-6xl font-light text-rose sm:text-7xl">{String(i + 1).padStart(2, "0")}</p>
              <p className="label-en js-slideup mt-6">{s.category}</p>
              <h2 className="js-slideup mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">{s.title}</h2>
              <p className="js-slideup mt-6 text-ink-light">{s.long}</p>
              <ul className="js-slideup mt-8 grid gap-x-6 border-t border-ink/15 sm:grid-cols-2">
                {s.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-3 border-b border-ink/15 py-3 text-sm text-ink">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rose" /> {pt}
                  </li>
                ))}
              </ul>
              <div className="js-slideup mt-10">
                <p className="text-xs tracking-[0.15em] text-muted">SEE IT IN OUR WORK</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {examples[s.id].map((id) => (
                    <li key={id}>
                      <Link href={`/works?c=${byId[id].category}`} className="block rounded-full bg-white px-4 py-1.5 text-sm text-ink ring-1 ring-ink/10 hover:bg-indigo hover:text-white">
                        {byId[id].title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/contact" className="js-slideup btn btn-dark mt-10 sm:w-72">
                Enquire about this <Arrow />
              </Link>
            </div>
          </div>
        </section>
      ))}

      <ContactBlock />
    </>
  );
}
