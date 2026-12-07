import WorkBrowser from "@/components/WorkBrowser";
import { Eyebrow } from "@/components/ui";
import { projects } from "@/data/site";

export const metadata = {
  title: "Work",
  description: "Ceilings, lighting, feature walls, kitchens, facades and fit-outs by Olawale Decorations Ltd., each filmed on site.",
};

export default function WorkPage() {
  return (
    <section className="pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="wrap">
        <Eyebrow className="fade-in">Works</Eyebrow>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="fade-in display">Our projects</h1>
          <p className="fade-in max-w-[20rem] text-[16px] font-medium text-sand lg:pb-3" style={{ animationDelay: ".15s" }}>
            {projects.length} homes, halls, kitchens, facades and shops, each filmed on site by the crew who built it.
          </p>
        </div>
        <div className="mt-12">
          <WorkBrowser />
        </div>
      </div>
    </section>
  );
}
