"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { faqs } from "@/data/site";

// Dark accordion with numbered rows and orange square toggles. First row starts open.
export function FaqList({ items = faqs }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="space-y-2">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q} className="rv bg-panel">
            <button
              type="button"
              onClick={() => setOpen(on ? -1 : i)}
              aria-expanded={on}
              aria-controls={`faq-${i}`}
              className="grid w-full grid-cols-[3rem_1fr_auto] items-start gap-3 p-4 text-left sm:grid-cols-[8rem_1fr_auto] sm:p-5"
            >
              <span className={`pt-1 text-[18px] font-semibold sm:text-[22px] ${on ? "text-white" : "text-ash"}`}>({String(i + 1).padStart(2, "0")})</span>
              <span className={`text-[clamp(1.15rem,2.2vw,2rem)] font-medium leading-[1.25] ${on ? "text-white" : "text-ash"}`}>{f.q}</span>
              <span className="flex h-8 w-8 items-center justify-center bg-accent text-white">
                <ArrowDown size={16} className={`transition-transform duration-300 ${on ? "rotate-180" : ""}`} />
              </span>
            </button>
            <div id={`faq-${i}`} className={`grid transition-[grid-template-rows] duration-500 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="max-w-2xl px-4 pb-5 pl-[4.75rem] text-[15px] text-sand sm:pl-[10.25rem]">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// Full black FAQ band, used on most pages.
export default function Faq({ items }) {
  return (
    <section className="bg-black py-24 text-white sm:py-32">
      <div className="wrap">
        <p className="rv eyebrow text-center !text-white">(FAQ)</p>
        <h2 className="rv display mt-3 text-center">Question and answer</h2>
        <div className="mx-auto mt-14 max-w-[1360px]">
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}
