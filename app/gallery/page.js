import GalleryWall from "@/components/GalleryWall";
import { projects, works } from "@/data/site";

export const metadata = {
  title: "Gallery",
  description: "Photos and site reels of ceilings, lighting, feature walls, kitchens and facades by Olawale Decorations Ltd.",
};

export default function GalleryPage() {
  return (
    <section className="min-h-svh bg-night pb-28 pt-32 text-white sm:pt-40">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="fade-in mega overflow-hidden whitespace-nowrap">GALLERY</h1>
          <p className="fade-in max-w-[18rem] pb-4 text-[13px] text-white/60">
            {works.length} photos and {projects.length} reels from finished rooms and work in progress. Tap any one to see it larger.
          </p>
        </div>
        <div className="mt-12">
          <GalleryWall />
        </div>
      </div>
    </section>
  );
}
