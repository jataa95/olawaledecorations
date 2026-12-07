"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Asterisk, X } from "lucide-react";
import Logo from "./Logo";
import LoopVideo from "./LoopVideo";
import { nav, site } from "@/data/site";

// Wordmark on the left (inverts over light/dark sections), and on the right a
// "start a project" button and a menu button that opens a floating link card.
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Link href="/" aria-label="Olawale Decorations, home" className="fixed left-5 top-5 z-50 text-white mix-blend-difference sm:left-8 sm:top-7">
        <Logo mono />
      </Link>

      <div className="fixed right-4 top-4 z-50 flex items-center gap-2 sm:right-6 sm:top-5">
        <Link
          href="/contact"
          aria-label="Start a project"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-ink text-white ring-1 ring-white/15 transition-transform duration-500 hover:rotate-90"
        >
          <Asterisk size={20} strokeWidth={2.5} />
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-card"
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#a9adb2]/70 text-ink backdrop-blur-md transition-colors hover:bg-white"
        >
          {open ? (
            <X size={18} />
          ) : (
            <span className="flex w-4 flex-col items-end gap-[5px]" aria-hidden="true">
              <span className="h-[1.5px] w-4 bg-current" />
              <span className="h-[1.5px] w-2.5 bg-current" />
            </span>
          )}
        </button>
      </div>

      {/* click-away layer */}
      <div onClick={() => setOpen(false)} className={`fixed inset-0 z-40 ${open ? "" : "pointer-events-none"}`} aria-hidden="true" />

      <nav
        id="menu-card"
        aria-label="Main"
        className={`fixed right-4 top-[4.75rem] z-50 w-[min(22rem,calc(100vw-2rem))] origin-top-right rounded-[22px] bg-[#d9dcdf]/85 p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-500 sm:right-6 sm:top-[5.25rem] ${
          open ? "scale-100 opacity-100" : "pointer-events-none scale-90 opacity-0"
        }`}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded-[16px] bg-ink">
          <LoopVideo id="od-45" />
        </div>
        <ul className="px-3 pb-2 pt-4">
          {nav.map((l, i) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <li key={l.href} style={{ transitionDelay: open ? `${80 + i * 40}ms` : "0ms" }} className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}>
                <Link href={l.href} className="group flex items-center justify-between py-0.5 text-[2rem] font-medium leading-[1.2] tracking-[-0.03em] text-ink">
                  <span className={active ? "" : "transition-opacity group-hover:opacity-60"}>
                    {l.label}
                    {active && <span className="ml-2 inline-block h-2 w-2 -translate-y-1 rounded-full bg-brand-red" />}
                  </span>
                  <ArrowUpRight size={16} className="opacity-40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mx-3 flex justify-between border-t border-ink/10 py-3 text-[13px] text-ink/55">
          <a href={site.phoneHref} className="hover:text-ink">{site.phone}</a>
          <span>Abeokuta, Ogun State</span>
        </div>
      </nav>
    </>
  );
}
