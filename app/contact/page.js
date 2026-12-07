import Image from "next/image";
import { ArrowUpRight, Clock as ClockIcon, MapPin } from "lucide-react";
import Clock from "@/components/Clock";
import ContactForm from "@/components/ContactForm";
import LoopVideo from "@/components/LoopVideo";
import { MegaWord } from "@/components/ui";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Book a free site visit or send a brief to Olawale Decorations Ltd., Abeokuta, Ogun State.",
};

export default function ContactPage() {
  const cells = [
    { label: "WhatsApp us", value: "Chat with the team", href: `https://wa.me/${site.whatsapp}`, icon: ArrowUpRight },
    { label: "Call the studio", value: site.phone, href: site.phoneHref, icon: ArrowUpRight },
    { label: "Abeokuta, local time", value: <Clock />, icon: MapPin },
    { label: "Follow on TikTok", value: "@olawale_konceptz", href: site.socials.tiktok, icon: ArrowUpRight },
  ];

  return (
    <>
      <section className="flex min-h-[86svh] flex-col justify-between bg-night pb-0 pt-32 text-white sm:pt-40">
        <h1 className="wrap fade-in text-[clamp(3rem,7vw,6.75rem)] font-medium leading-[0.95] tracking-[-0.05em]">Let’s talk about<br />your space.</h1>
        <ul className="wrap mt-16 grid border-t border-white/10 sm:grid-cols-2">
          {cells.map((c, i) => {
            const Icon = c.icon;
            const Tag = c.href ? "a" : "div";
            return (
              <li key={c.label} className={`border-b border-white/10 ${i % 2 ? "sm:border-l sm:pl-8" : "sm:pr-8"}`}>
                <Tag {...(c.href ? { href: c.href, target: c.href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" } : {})} className="group flex items-center justify-between py-6">
                  <span>
                    <span className="block text-[11px] text-white/45">{c.label}</span>
                    <span className="mt-1 block text-[clamp(1.3rem,2vw,1.75rem)] tracking-[-0.02em]">{c.value}</span>
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-colors group-hover:bg-white group-hover:text-ink"><Icon size={15} /></span>
                </Tag>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-white pb-24 pt-20 sm:pb-32">
        <div className="wrap">
          <MegaWord className="text-ink">CONTACT</MegaWord>
          <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <aside>
              <div className="rv relative aspect-[4/5] overflow-hidden rounded-[16px] bg-ink"><LoopVideo id="od-45" /></div>
              <ol className="rv mt-8 border-t border-ink/10">
                {[
                  ["We reply on WhatsApp", "A real person from the crew, not an autoresponder."],
                  ["A free site visit", "We measure, look at the light and talk through ideas."],
                  ["A clear quote", "Design, materials, labour and timeline before work starts."],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-4 border-b border-ink/10 py-4">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-ink/15 text-[11px]">{i + 1}</span>
                    <span>
                      <span className="block text-[14px] font-medium">{t}</span>
                      <span className="block text-[12px] text-mute">{d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </aside>
            <div className="rv"><ContactForm /></div>
          </div>

          <div className="rv relative mt-24 h-[52svh] overflow-hidden rounded-[18px] bg-ink text-white">
            <Image src="/images/living-hall-1.webp" alt="" fill sizes="100vw" className="object-cover opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-6 sm:inset-x-10 sm:bottom-10">
              <div>
                <p className="text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.05em]">Abeokuta</p>
                <p className="mt-3 text-[13px] text-white/75">{site.address ?? "Abeokuta, Ogun State"} · working across Nigeria</p>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address ?? "Abeokuta, Ogun State, Nigeria")}`} target="_blank" rel="noreferrer" className="mt-1 inline-block text-[13px] underline underline-offset-4">Open in Google Maps</a>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1.5 text-[12px] backdrop-blur"><ClockIcon size={12} /> <Clock /></span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
