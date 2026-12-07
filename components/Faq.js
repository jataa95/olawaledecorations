import { faqs } from "@/data/site";

// Accordion built on <details>, so it works without JavaScript.
export default function Faq({ items = faqs }) {
  return (
    <ul className="border-t border-ink/15">
      {items.map((f) => (
        <li key={f.q} className="border-b border-ink/15">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-xl text-ink marker:hidden sm:text-2xl [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
                <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                <span className="absolute left-0 top-1/2 h-px w-4 rotate-90 bg-current transition-transform duration-300 group-open:rotate-0" />
              </span>
            </summary>
            <p className="max-w-2xl pb-6 text-ink-light">{f.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
