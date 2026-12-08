import Link from "next/link";
import LoopVideo from "../LoopVideo";
import { Button, SectionHead } from "../ui";
import { projects, site } from "@/data/site";

// Three behind-the-scenes clips from site, in dark cards.
export default function SiteReels() {
  const reels = projects.filter((p) => p.category === "onsite" && !p.photoOnly).slice(0, 3);
  return (
    <section className="bg-black py-24 text-white sm:py-32">
      <div className="wrap">
        <SectionHead dark eyebrow="On site" title="Latest from site" action={<Button href={site.socials.tiktok} external>Follow on TikTok</Button>} />
        <ul className="mt-12 grid gap-3 md:grid-cols-3 lg:gap-4">
          {reels.map((r) => (
            <li key={r.id} className="rv">
              <Link href={`/work/${r.slug}`} className="group block bg-panel p-2.5">
                <div className="relative aspect-[4/3] overflow-hidden bg-coal">
                  <div className="h-full w-full transition-transform duration-[1.2s] group-hover:scale-[1.04]"><LoopVideo id={r.id} /></div>
                </div>
                <div className="px-1 pb-2 pt-4">
                  <p className="text-[14px] text-sand">{r.type}</p>
                  <h3 className="mt-1 text-[clamp(1.1rem,1.5vw,1.3rem)] font-medium leading-snug">{r.title}</h3>
                  <span className="mt-3 inline-block font-label text-[12px] font-semibold text-accent">See the clip →</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
