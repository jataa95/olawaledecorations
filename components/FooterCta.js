"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Music2 } from "lucide-react";
import LoopVideo from "./LoopVideo";
import { Pill } from "./ui";
import { nav, site } from "@/data/site";

// Dark closing band on every page: contact pills, big question, a one-line
// WhatsApp message box and the footer links.
export default function FooterCta() {
  const [msg, setMsg] = useState("");
  const send = (e) => {
    e.preventDefault();
    const text = msg.trim() || "Hello Olawale Decorations, I'd like to talk about a project.";
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <footer className="relative bg-gradient-to-b from-night to-ink pt-24 text-white sm:pt-32">
      <div className="wrap">
        <h2 className="rv text-[clamp(2.6rem,6.4vw,6.5rem)] font-medium leading-[1.02] tracking-[-0.045em]">
          <span className="mr-3 inline-flex translate-y-[-0.12em] items-center gap-2 align-middle">
            <span className="relative hidden h-[0.62em] w-[0.62em] overflow-hidden rounded-full sm:inline-block">
              <LoopVideo id="od-26" />
            </span>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-normal tracking-normal transition-colors hover:bg-white hover:text-ink">
              WhatsApp us
            </a>
            <a href={site.phoneHref} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-normal tracking-normal transition-colors hover:bg-white hover:text-ink">
              {site.phone}
            </a>
          </span>
          Have a space worth transforming?
        </h2>

        <form onSubmit={send} className="rv mt-16 flex flex-col gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xs text-[14px] text-white/70">Tell us about the room in a line. It goes straight to our WhatsApp.</p>
          <label className="flex w-full items-center rounded-full border border-white/15 bg-white/5 p-1.5 pl-5 md:max-w-md">
            <span className="sr-only">Your message</span>
            <input
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="e.g. POP ceiling for a living room"
              className="min-w-0 flex-1 bg-transparent text-[14px] text-white outline-none placeholder:text-white/35"
            />
            <button type="submit" className="rounded-full bg-white px-5 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-brand-red hover:text-white">
              Send
            </button>
          </label>
        </form>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 py-8 text-[13px] lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-white/70 transition-colors hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-white/60">
            <span className="flex items-center gap-1.5"><MapPin size={14} /> Abeokuta, Ogun State</span>
            <a href={site.socials.tiktok} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-white"><Music2 size={14} /> TikTok</a>
            <span>© {new Date().getFullYear()} {site.name} · RC {site.rcNumber}</span>
            <Pill href="/contact">Start a project</Pill>
          </div>
        </div>
      </div>
    </footer>
  );
}
