import Heading from "@/components/Heading";
import PageHero from "@/components/PageHero";
import ProjectsBrowser from "@/components/ProjectsBrowser";
import WorksGrid from "@/components/WorksGrid";
import ContactBlock from "@/components/ContactBlock";
import { projects, works } from "@/data/site";

export const metadata = {
  title: "Works",
  description:
    "Video tours of POP ceilings, lighting, TV walls, kitchens, staircases, exteriors and boutique fit-outs by Olawale Decorations Ltd., Abeokuta.",
};

export default function WorksPage() {
  return (
    <>
      <PageHero
        crumb="WORKS"
        en="Works"
        label={`${projects.length} projects on film, plus finished-room photos`}
        intro="Every reel below is a real job by our crew: ceilings and lighting, living rooms, stairs, kitchens, exteriors and commercial spaces, plus a look behind the scenes. Tap any reel to watch it in full."
        video="od-45"
      />

      <section className="pb-24 pt-4 sm:pb-36">
        <div className="container-x">
          <ProjectsBrowser />
        </div>
      </section>

      <section id="photos" className="section bg-paper-2">
        <div className="container-x">
          <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Heading en="Photos" label="Finished rooms" />
            <p className="js-slideup max-w-md text-ink-light">Stills from completed homes. Tap any photo to see it larger.</p>
          </div>
          <WorksGrid items={works} />
        </div>
      </section>

      <ContactBlock />
    </>
  );
}
