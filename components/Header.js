"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { nav, site, waLink } from "@/data/site";

// Fixed bar. On the home page it sits on the hero video in white, then turns
// solid once the hero has scrolled away. Phones get a square menu button.
export default function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight - 90);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const clear = home && !scrolled && !open;

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${clear ? "border-white/15 bg-transparent text-white" : "border-line bg-paper/95 text-ink backdrop-blur"}`}>
      <div className="wrap flex h-[68px] items-center justify-between">
        <Link href="/" aria-label={`${site.shortName}, home`}>
          <Logo mono={clear} />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((l) => {
            const active = l.href === "/" ? home : pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`relative text-[15px] font-semibold transition-colors ${clear ? "text-white/85 hover:text-white" : active ? "text-ink" : "text-umber hover:text-ink"}`}
              >
                {l.label}
                {active && <span className="absolute -bottom-1.5 left-0 h-[2px] w-full bg-accent" />}
              </Link>
            );
          })}
          <a
            href={waLink(`Hello ${site.shortName}, I'd like to book a site visit.`)}
            target="_blank"
            rel="noreferrer"
            className={`ml-2 hidden items-center gap-2 px-4 lg:inline-flex py-2.5 font-label text-[14px] font-semibold transition-colors ${clear ? "bg-white text-ink hover:bg-accent hover:text-white" : "bg-accent text-white hover:bg-accent-dark"}`}
          >
            Book a site visit <ArrowRight size={14} />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className={`flex h-11 w-11 items-center justify-center md:hidden ${clear ? "bg-white text-ink" : "bg-ink text-paper"}`}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="fade-in h-[calc(100svh-68px)] overflow-y-auto bg-paper px-5 pb-8 pt-6 md:hidden">
          <ul>
            {nav.map((l, i) => (
              <li key={l.href} className="border-b border-line">
                <Link href={l.href} className="flex items-baseline justify-between py-4 text-[2rem] font-bold uppercase tracking-[-0.01em]">
                  {l.label}
                  <span className="font-label text-[13px] font-semibold text-sand">({String(i + 1).padStart(2, "0")})</span>
                </Link>
              </li>
            ))}
          </ul>
          <a href={waLink(`Hello ${site.shortName}, I'd like to book a site visit.`)} target="_blank" rel="noreferrer" className="btn mt-8 w-full justify-center">
            Book a site visit on WhatsApp <ArrowRight size={15} />
          </a>
          <a href={site.phoneHref} className="mt-4 block text-center text-[15px] font-semibold text-umber">{site.phone}</a>
        </div>
      )}
    </header>
  );
}
