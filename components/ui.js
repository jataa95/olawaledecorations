import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

// "Label (→)" pill button. `dark` inverts it for dark backgrounds.
export function Pill({ href, children, dark = false, external = false, className = "", icon = "right" }) {
  const Icon = icon === "up" ? ArrowUpRight : ArrowRight;
  const cls = `pill group ${dark ? "border-white/15 bg-white/5 text-white hover:bg-white hover:text-ink" : "hover:bg-ink hover:text-white"} ${className}`;
  const inner = (
    <>
      {children}
      <span className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:-rotate-45 ${dark ? "bg-white text-ink group-hover:bg-ink group-hover:text-white" : "bg-ink text-white group-hover:bg-white group-hover:text-ink"}`}>
        <Icon size={14} strokeWidth={2} />
      </span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

// Small label chip, e.g. on project cards.
export function Tag({ children, dark = false }) {
  return (
    <span className={`rounded-full px-3 py-1 text-[11px] font-medium backdrop-blur-md ${dark ? "bg-black/40 text-white" : "bg-white/75 text-ink"}`}>
      {children}
    </span>
  );
}

// Huge clipped word that rises into place (SERVICES, WORK, ...).
export function MegaWord({ children, className = "", as: As = "h2" }) {
  return (
    <As className={`rise overflow-hidden mega whitespace-nowrap pb-[0.06em] ${className}`}>
      <span>{children}</span>
    </As>
  );
}
