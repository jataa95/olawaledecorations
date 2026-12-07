import Link from "next/link";
import LoopVideo from "../LoopVideo";
import { MegaWord, Pill, Tag } from "../ui";
import { projects, categoryLabel } from "@/data/site";

// The word WORK stays pinned in the middle of the screen while project
// reels scroll up over it, staggered left, centre and right.
const pick = ["od-26", "od-44", "od-45", "od-27", "od-41", "od-46"];
const offsets = ["sm:ml-[8%]", "sm:ml-[52%]", "sm:ml-[28%]", "sm:ml-[60%]", "sm:ml-[14%]", "sm:ml-[40%]"];

export default function WorkStack() {
  const items = pick.map((id) => projects.find((p) => p.id === id));
  return (
    <section className="relative bg-white pb-24">
      <div className="sticky top-0 flex h-svh items-center justify-center">
        <MegaWord className="text-center text-ink">WORK</MegaWord>
      </div>
      <ul className="wrap relative z-10 -mt-[60svh] space-y-[18svh]">
        {items.map((p, i) => (
          <li key={p.id} className={`rv w-[78vw] max-w-[22rem] sm:w-[30%] ${offsets[i]} ${i % 2 ? "ml-auto" : ""}`}>
            <Link href={`/work/${p.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[14px] bg-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)]">
                <LoopVideo id={p.id} className="transition-transform duration-1000 group-hover:scale-105" />
                <div className="absolute bottom-3 left-3 flex gap-1.5">
                  <Tag>{p.title}</Tag>
                  <Tag>{categoryLabel[p.category]}</Tag>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative z-10 mt-[22svh] flex justify-center">
        <Pill href="/work">See all {projects.length} projects</Pill>
      </div>
    </section>
  );
}
