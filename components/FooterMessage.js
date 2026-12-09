"use client";

import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";
import { trackLead } from "./ClickTracker";

// One-line message box that opens WhatsApp with the text filled in.
export default function FooterMessage() {
  const send = (e) => {
    e.preventDefault();
    const text = new FormData(e.currentTarget).get("m");
    trackLead("whatsapp", "footer-message");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello Olawale Decorations, ${text}`)}`, "_blank", "noopener");
  };
  return (
    <form onSubmit={send} className="flex items-center border-b border-white/25 focus-within:border-white">
      <label htmlFor="footer-msg" className="sr-only">Your message</label>
      <input id="footer-msg" name="m" required placeholder="Tell us about your room" className="min-w-0 flex-1 bg-transparent py-3 text-[15px] text-white outline-none placeholder:text-white/40" />
      <button type="submit" aria-label="Send on WhatsApp" className="p-2 text-white transition-transform hover:translate-x-1"><ArrowRight size={18} /></button>
    </form>
  );
}
