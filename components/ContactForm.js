"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";
import { trackLead } from "./ClickTracker";

// Two tabs: a short "say hello" message, or a fuller quote brief with choices.
// Either way the message opens in WhatsApp, ready to send.
const groups = [
  { name: "project", q: "What are we designing?", opts: ["A home", "A renovation", "An office or shop", "An exterior", "Just one room"] },
  { name: "stage", q: "Where is the building at?", opts: ["Under construction", "Newly completed", "Lived in", "Not sure"] },
  { name: "start", q: "When would you like to start?", opts: ["As soon as possible", "In 1–3 months", "Later this year", "Just exploring"] },
];

const label = "font-label text-[12px] font-semibold uppercase text-stone";
const line = "mt-1 w-full border-b border-line bg-transparent py-2.5 text-[17px] outline-none transition-colors placeholder:text-umber/70 focus:border-ink";

export default function ContactForm() {
  const [tab, setTab] = useState("hello");
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const rows = [
      tab === "quote" ? "Hello Olawale Decorations, I'd like a quote." : "Hello Olawale Decorations,",
      "",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      f.get("location") && `Location: ${f.get("location")}`,
      ...(tab === "quote" ? groups.map((g) => f.get(g.name) && `${g.q} ${f.get(g.name)}`) : []),
      "",
      f.get("message"),
    ].filter((l) => typeof l === "string");
    trackLead("whatsapp", "contact-form");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(rows.join("\n"))}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <div>
      <div className="flex gap-8" role="tablist">
        {[["hello", "Say hello"], ["quote", "Get a quote"]].map(([k, l]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            onClick={() => setTab(k)}
            className={`pb-1 text-[clamp(1.3rem,2vw,1.6rem)] font-bold uppercase transition-colors ${tab === k ? "border-b-2 border-ink text-ink" : "border-b-2 border-transparent text-sand hover:text-stone"}`}
          >
            {l}
          </button>
        ))}
      </div>

      <form onSubmit={submit} className="mt-10 space-y-8">
        <div className="grid gap-8 sm:grid-cols-2">
          <label className="block"><span className={label}>Name*</span><input name="name" required autoComplete="name" placeholder="Enter your name" className={line} /></label>
          <label className="block"><span className={label}>Phone / WhatsApp*</span><input name="phone" type="tel" required autoComplete="tel" placeholder="Enter your number" className={line} /></label>
          <label className="block sm:col-span-2"><span className={label}>Location</span><input name="location" placeholder="e.g. Lekki, Lagos" className={line} /></label>
        </div>

        {tab === "quote" &&
          groups.map((g) => (
            <fieldset key={g.name} className="fade-in">
              <legend className={label}>{g.q}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.opts.map((o) => (
                  <label key={o} className="cursor-pointer">
                    <input type="radio" name={g.name} value={o} className="peer sr-only" />
                    <span className="block border border-line px-4 py-2 text-[14px] font-medium text-umber transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-accent">{o}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}

        <label className="block">
          <span className={label}>Message*</span>
          <textarea name="message" required rows={4} placeholder={tab === "quote" ? "Which rooms, roughly how big, and anything you have in mind" : "Write your thoughts"} className={`${line} resize-none`} />
        </label>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <button type="submit" className="btn self-start">
            {tab === "quote" ? "Send the brief" : "Send us a message"} <ArrowRight size={15} />
          </button>
          <p className="max-w-xs text-[13px] text-stone" aria-live="polite">
            {sent ? "WhatsApp opened with your message ready. Just press send." : "Opens in WhatsApp, ready to send to our team."}
          </p>
        </div>
      </form>
    </div>
  );
}
