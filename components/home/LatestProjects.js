import ProjectCard from "../ProjectCard";
import { Button, SectionHead } from "../ui";
import { projects } from "@/data/site";

// Featured projects in rows that alternate wide / narrow.
export default function LatestProjects() {
  const order = ["od-45", "ph-track", "od-51", "ph-dressing", "od-42"];
  const picks = order.map((id) => projects.find((p) => p.id === id));
  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="wrap">
        <SectionHead eyebrow="Projects" title="Latest projects" action={<Button href="/work">See all projects</Button>} />
        <div className="mt-12 grid gap-x-3 gap-y-10 md:grid-cols-12 lg:gap-x-4">
          {picks.map((p, i) => {
            const wide = Math.floor(i / 2) % 2 === 0 ? i % 2 === 0 : i % 2 === 1;
            // An odd one out at the end takes the whole row.
            const span = i === picks.length - 1 && picks.length % 2 ? "md:col-span-12" : wide ? "md:col-span-7" : "md:col-span-5";
            return (
              <ProjectCard key={p.id} p={p} variant="plain" className={`rv ${span}`} mediaClass={i === picks.length - 1 && picks.length % 2 ? "h-[clamp(300px,42vw,620px)]" : "h-[clamp(300px,34vw,500px)]"} />
            );
          })}
        </div>
      </div>
    </section>
  );
}
