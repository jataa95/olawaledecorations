import GalleryWall from "@/components/GalleryWall";
import { projects, works } from "@/data/site";

const galleryCount = works.length + projects.reduce((n, p) => n + (p.photos?.length ?? 0), 0);
import { Eyebrow } from "@/components/ui";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Gallery",
  description: "Photos of ceilings, lighting, feature walls, kitchens and facades by Olawale Decorations Ltd.",
  path: "/gallery",
  image: "/og/gallery.jpg",
});

export default function GalleryPage() {
  return (
    <section className="pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="wrap">
        <Eyebrow className="fade-in">Gallery</Eyebrow>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="fade-in display">Photos</h1>
          <p className="fade-in max-w-[20rem] text-[16px] font-medium text-sand lg:pb-3" style={{ animationDelay: ".15s" }}>
            {galleryCount} photos from finished rooms and work in progress. Tap any one to see it larger.
          </p>
        </div>
        <div className="mt-12"><GalleryWall /></div>
      </div>
    </section>
  );
}
