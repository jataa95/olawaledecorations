"use client";

import { useState } from "react";
import Arrow from "./Arrow";
import { services, site } from "@/data/site";

// Enquiry form. There is no server: on submit it writes the enquiry into a
// WhatsApp message (or an email) to the business, whichever is set in data/site.js.
// Until either is set, it copies the message and opens TikTok so it can be sent there.
export default function ContactForm() {
  const [sent, setSent] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      "Hello Olawale Decorations,",
      "",
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      f.get("location") && `Location: ${f.get("location")}`,
      f.get("service") && `Interested in: ${f.get("service")}`,
      f.get("stage") && `Building stage: ${f.get("stage")}`,
      "",
      f.get("message"),
    ].filter((l) => l !== null && l !== false && l !== undefined);
    const text = lines.join("\n");

    if (site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setSent("whatsapp");
    } else if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(text)}`;
      setSent("email");
    } else {
      try {
        await navigator.clipboard.writeText(text);
      } catch {}
      window.open(site.socials.tiktok, "_blank", "noopener");
      setSent("tiktok");
    }
  };

  const field = "w-full rounded-[10px] border border-ink/15 bg-white px-4 py-3.5 text-ink outline-none transition-colors placeholder:text-muted focus:border-indigo";

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2">
      <label className="block">
        <span className="mb-2 block text-sm text-ink">Your name *</span>
        <input name="name" required autoComplete="name" className={field} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-ink">Phone / WhatsApp *</span>
        <input name="phone" required type="tel" autoComplete="tel" className={field} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-ink">Project location</span>
        <input name="location" placeholder="e.g. Abeokuta" className={field} />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm text-ink">What do you need?</span>
        <select name="service" defaultValue="" className={field}>
          <option value="">Choose a service</option>
          {services.map((s) => (
            <option key={s.id}>{s.title}</option>
          ))}
          <option>Not sure yet</option>
        </select>
      </label>
      <fieldset className="sm:col-span-2">
        <legend className="mb-2 block text-sm text-ink">Where is the building at?</legend>
        <div className="flex flex-wrap gap-2">
          {["Under construction", "Newly completed", "Renovating", "Commercial space"].map((s) => (
            <label key={s} className="cursor-pointer">
              <input type="radio" name="stage" value={s} className="peer sr-only" />
              <span className="block rounded-full border border-ink/15 bg-white px-4 py-2 text-sm text-ink transition-colors peer-checked:border-indigo peer-checked:bg-indigo peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-indigo/40">
                {s}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="block sm:col-span-2">
        <span className="mb-2 block text-sm text-ink">Tell us about the space *</span>
        <textarea name="message" required rows={5} placeholder="Rooms, sizes, ideas, timeline…" className={field} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-dark w-full sm:w-auto sm:min-w-72">
          Send enquiry <Arrow />
        </button>
        <p className="mt-4 text-xs text-muted" aria-live="polite">
          {sent === "whatsapp" && "WhatsApp opened with your message. Just press send."}
          {sent === "email" && "Your email app opened with the message ready. Just press send."}
          {sent === "tiktok" && "Your message was copied. Paste it into a TikTok message to @olawale_konceptz and we'll reply there."}
          {!sent && (site.whatsapp ? "Sends through WhatsApp." : site.email ? "Opens your email app." : "We reply fastest on TikTok while our phone line is being set up.")}
        </p>
      </div>
    </form>
  );
}
