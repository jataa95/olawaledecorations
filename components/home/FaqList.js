"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/site";

// Journal-style list: number, serif question, open/close button.
export default function FaqList({ items = faqs, dark = false }) {
  const [open, setOpen] = useState(null);
  return (
    <ul className={`border-t ${dark ? "border-white/10" : "border-ink/10"}`}>
      {items.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q} className={`rv border-b ${dark ? "border-white/10" : "border-ink/10"}`}>
            <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="group grid w-full grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 text-left sm:grid-cols-[8rem_1fr_auto] sm:py-7">
              <span className={`text-[12px] ${dark ? "text-white/45" : "text-mute"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-[clamp(1.45rem,2.6vw,2.2rem)] leading-tight tracking-[-0.01em] transition-transform duration-500 group-hover:translate-x-1">{f.q}</span>
              <span className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-500 ${on ? "rotate-45 bg-ink text-white" : ""} ${dark ? "border-white/15" : "border-ink/10"}`}>
                <Plus size={15} />
              </span>
            </button>
            <div className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] pb-7" : "grid-rows-[0fr]"}`}>
              <p className={`overflow-hidden pl-[3.5rem] text-[15px] sm:pl-[9rem] sm:pr-24 ${dark ? "text-white/65" : "text-ink/60"}`}>{f.a}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
