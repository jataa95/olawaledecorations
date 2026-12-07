import Link from "next/link";
import LoopVideo from "./LoopVideo";

// Header band for inner pages: breadcrumb, big title, intro, optional reel.
export default function PageHero({ crumb, en, label, intro, video }) {
  return (
    <section className="bg-paper relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-44">
      <div className="container-x grid items-end gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <nav className="mb-10 font-en text-xs tracking-[0.15em] text-muted" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-ink">HOME</Link> <span className="mx-2">/</span> {crumb}
          </nav>
          <h1 className="hero-text font-display text-6xl leading-none text-ink sm:text-8xl lg:text-[7.5rem]">{en}</h1>
          <p className="hero-text mt-5 text-sm tracking-[0.15em] text-ink-light" style={{ animationDelay: "0.15s" }}>{label}</p>
          {intro && <p className="hero-text mt-10 max-w-xl text-ink-light" style={{ animationDelay: "0.3s" }}>{intro}</p>}
        </div>
        {video && (
          <div className="hero-text relative mx-auto hidden aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[12px] lg:block" style={{ animationDelay: "0.4s" }}>
            <LoopVideo id={video} eager />
          </div>
        )}
      </div>
    </section>
  );
}
