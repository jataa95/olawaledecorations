import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import LoopVideo from "./LoopVideo";
import { categoryLabel, projectCover } from "@/data/site";

// Project tile. "plain": media with a caption line under it (home page).
// "boxed": media sitting on a beige caption box (work index, related).
// Photo-only projects show their first photo where others play a clip.
export default function ProjectCard({ p, variant = "boxed", className = "", mediaClass = "h-[clamp(280px,30vw,440px)]" }) {
  return (
    <Link href={`/work/${p.slug}`} className={`group block ${className}`}>
      <div className={`relative overflow-hidden bg-coal ${mediaClass}`}>
        <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.04]">
          {p.photoOnly ? (
            <Image src={projectCover(p, true)} alt={p.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          ) : (
            <LoopVideo id={p.id} />
          )}
        </div>
        <span className="absolute bottom-3 left-3 inline-flex translate-y-2 items-center gap-1.5 bg-paper px-3 py-2 font-label text-[12px] font-semibold text-accent opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          See project details <ArrowRight size={13} />
        </span>
      </div>
      {variant === "plain" ? (
        <div className="pt-3">
          <div className="flex justify-between gap-4 text-[15px] font-semibold text-stone">
            <span>{categoryLabel[p.category]}</span>
            <span>{p.type}</span>
          </div>
          <h3 className="mt-1 text-[clamp(1.2rem,1.6vw,1.4rem)] font-medium">{p.title}</h3>
        </div>
      ) : (
        <div className="bg-beige p-4 sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-[17px] font-bold uppercase leading-[1.25] sm:text-[19px]">{p.title}</h3>
            <span className="shrink-0 pt-0.5 text-[14px] font-semibold text-stone">{categoryLabel[p.category]}</span>
          </div>
          <div className="mt-2 flex items-end justify-between gap-4">
            <p className="line-clamp-2 max-w-[28rem] text-[14px] text-sand">{p.text}</p>
            <span className="shrink-0 text-[14px] font-semibold text-umber">{p.type}</span>
          </div>
        </div>
      )}
    </Link>
  );
}
