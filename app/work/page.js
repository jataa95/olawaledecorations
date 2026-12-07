import PageHero from "@/components/PageHero";
import WorkBrowser from "@/components/WorkBrowser";
import { MegaWord } from "@/components/ui";
import { projects } from "@/data/site";

export const metadata = {
  title: "Work",
  description: "Ceilings, lighting, living rooms, staircases, kitchens, exteriors and shop fit-outs by Olawale Decorations Ltd., filmed on site.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        title="Rooms we have finished"
        count={projects.length}
        note="Homes, halls, kitchens, facades and shops across Ogun State, each one filmed on site by the crew who built it."
        media={["od-26", "/images/living-hall-4.webp", "od-30", "od-45", "/images/stepped-ceiling.webp", "od-27", "od-41", "/images/mirror-wall-2.webp"]}
      />
      <section className="curve-top relative z-10 -mt-16 bg-white pb-32 pt-20">
        <div className="wrap">
          <MegaWord className="text-ink">WORK</MegaWord>
          <div className="mt-10">
            <WorkBrowser />
          </div>
        </div>
      </section>
    </>
  );
}
