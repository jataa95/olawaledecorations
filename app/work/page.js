import WorkBrowser from "@/components/WorkBrowser";
import { Eyebrow } from "@/components/ui";
import { projects } from "@/data/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Work",
  description: "Ceilings, lighting, feature walls, kitchens, facades and fit-outs for homes, restaurants, lounges, hotels and shops by Olawale Decorations Ltd.",
  path: "/work",
  image: "/og/work.jpg",
});

export default function WorkPage() {
  return (
    <section className="pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="wrap">
        <Eyebrow className="fade-in">Works</Eyebrow>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="fade-in display">Our projects</h1>
          <p className="fade-in max-w-[20rem] text-[16px] font-medium text-sand lg:pb-3" style={{ animationDelay: ".15s" }}>
            {projects.length} homes, kitchens, restaurants, lounges, hotels and shops, each filmed or photographed on site by the crew who built it.
          </p>
        </div>
        <div className="mt-12">
          <WorkBrowser />
        </div>
      </div>
    </section>
  );
}
