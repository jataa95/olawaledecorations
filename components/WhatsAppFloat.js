"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site, waLink } from "@/data/site";
import { trackLead } from "./ClickTracker";

// Floating WhatsApp button. On the home page it waits until the hero has
// scrolled away; everywhere it steps aside while the footer is on screen.
// The message names the page the visitor was reading.
export default function WhatsAppFloat() {
  const pathname = usePathname();
  const [past, setPast] = useState(false);
  const [footer, setFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > (pathname === "/" ? window.innerHeight * 0.8 : 240));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const f = document.querySelector("footer");
    const io = f ? new IntersectionObserver(([e]) => setFooter(e.isIntersecting)) : null;
    if (f) io.observe(f);
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
    };
  }, [pathname]);

  const show = past && !footer;
  // Build the message at click time so it names the page being read.
  const open = (e) => {
    e.preventDefault();
    const page = document.title.split("|")[0].trim();
    trackLead("whatsapp", "float");
    window.open(waLink(`Hello ${site.shortName}, I'm on your website (${page}) and I'd like to talk about my space.`), "_blank", "noopener");
  };

  return (
    <a
      href={waLink()}
      onClick={open}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      data-tracked
      tabIndex={show ? 0 : -1}
      className={`group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#25d366] py-3 pl-3 pr-3 text-[#0b2e17] shadow-[0_12px_30px_-10px_rgba(0,0,0,.45)] transition-all duration-500 sm:bottom-7 sm:right-7 sm:pr-5 ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <span className="relative grid h-8 w-8 place-items-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/40 [animation-duration:2.4s] motion-reduce:hidden" />
        <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.8 14.08c-.24.68-1.42 1.3-1.96 1.35-.5.05-.97.24-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.1-1.47-1.1-2.8 0-1.33.7-1.99.95-2.26.24-.27.53-.34.71-.34h.51c.16 0 .38-.06.6.46.24.55.8 1.92.87 2.06.07.14.12.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.9 1.05.93 1.93 1.22 2.2 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.6.75 1.87.89.27.14.45.2.52.32.07.11.07.66-.17 1.32Z" />
        </svg>
      </span>
      <span className="hidden font-label text-[14px] font-semibold sm:block">Chat with us</span>
    </a>
  );
}
