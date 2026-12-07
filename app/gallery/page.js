import GalleryWall from "@/components/GalleryWall";
import { Eyebrow } from "@/components/ui";
import { projects, works } from "@/data/site";

export const metadata = {
  title: "Gallery",
  description: "Photos and site reels of ceilings, lighting, feature walls, kitchens and facades by Olawale Decorations Ltd.",
};

export default function GalleryPage() {
  return (
    <section className="pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="wrap">
        <Eyebrow className="fade-in">Gallery</Eyebrow>
        <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="fade-in display">Photos &amp; reels</h1>
          <p className="fade-in max-w-[20rem] text-[16px] font-medium text-sand lg:pb-3" style={{ animationDelay: ".15s" }}>
            {works.length} photos and {projects.length} reels from finished rooms and work in progress. Tap any one to see it larger.
          </p>
        </div>
        <div className="mt-12"><GalleryWall /></div>
      </div>
    </section>
  );
}
