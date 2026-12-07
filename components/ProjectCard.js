import LoopVideo from "./LoopVideo";

// Portrait video tile with title and description. `onOpen` opens the full clip.
export default function ProjectCard({ p, onOpen, showText = true, className = "" }) {
  return (
    <article className={`group ${className}`}>
      <button
        type="button"
        onClick={onOpen}
        className="relative block aspect-[9/16] w-full overflow-hidden rounded-[12px] bg-ink text-left"
        aria-label={`Play video: ${p.title}`}
      >
        <LoopVideo id={p.id} className="transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 font-en text-[10px] tracking-[0.18em] text-ink uppercase">
          {p.type}
        </span>
        <span className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
          <span className="font-display text-lg leading-tight sm:text-xl">{showText ? "" : p.title}</span>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/70 backdrop-blur-sm transition-colors group-hover:border-rose group-hover:bg-rose">
            <svg viewBox="0 0 12 14" className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true"><path d="M0 0l12 7-12 7z" /></svg>
          </span>
        </span>
      </button>
      {showText && (
        <div className="mt-5">
          <h3 className="font-display text-xl text-ink sm:text-2xl">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-light">{p.text}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-ink/15 px-3 py-0.5 text-[11px] text-ink-light">{t}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
