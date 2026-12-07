"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";

// Brief form: text fields plus pill choices. Sends the brief to WhatsApp.
const groups = [
  { name: "project", q: "What are we designing?", opts: ["A home", "A renovation", "An office or shop", "An exterior", "Just one room"] },
  { name: "stage", q: "Where is the building at?", opts: ["Under construction", "Newly completed", "Lived in", "Not sure"] },
  { name: "start", q: "When would you like to start?", opts: ["As soon as possible", "In 1–3 months", "Later this year", "Just exploring"] },
];

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = [
      "Hello Olawale Decorations,",
      "",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      f.get("location") && `Location: ${f.get("location")}`,
      ...groups.map((g) => f.get(g.name) && `${g.q} ${f.get(g.name)}`),
      "",
      f.get("message"),
    ].filter((l) => l !== null && l !== undefined && l !== false).join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };

  const line = "w-full border-b border-ink/15 bg-transparent py-3 text-[15px] outline-none transition-colors placeholder:text-ink/35 focus:border-ink";

  return (
    <form onSubmit={submit} className="space-y-10">
      <div className="grid gap-6 sm:grid-cols-3">
        <input name="name" required placeholder="Your name *" autoComplete="name" className={line} aria-label="Your name" />
        <input name="phone" required type="tel" placeholder="Phone / WhatsApp *" autoComplete="tel" className={line} aria-label="Phone or WhatsApp" />
        <input name="location" placeholder="Location, e.g. Abeokuta" className={line} aria-label="Project location" />
      </div>
      {groups.map((g) => (
        <fieldset key={g.name}>
          <legend className="text-[1.2rem] font-medium tracking-[-0.02em]">{g.q}</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {g.opts.map((o) => (
              <label key={o} className="cursor-pointer">
                <input type="radio" name={g.name} value={o} className="peer sr-only" />
                <span className="block rounded-full border border-ink/12 px-4 py-2 text-[13px] transition-colors hover:border-ink/40 peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-ink/30">{o}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <textarea name="message" required rows={4} placeholder="Tell us about the rooms *" className={`${line} resize-none`} aria-label="Tell us about the rooms" />
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[12px] text-mute" aria-live="polite">
          {sent ? "WhatsApp opened with your brief ready. Just press send." : "Your brief opens in WhatsApp, ready to send to our team."}
        </p>
        <button type="submit" className="group inline-flex items-center gap-3 self-start rounded-full bg-ink py-1.5 pl-6 pr-1.5 text-[14px] font-medium text-white sm:self-auto">
          Send the brief
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:-rotate-45"><ArrowRight size={15} /></span>
        </button>
      </div>
    </form>
  );
}
