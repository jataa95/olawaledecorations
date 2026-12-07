import Link from "next/link";
import FooterMessage from "./FooterMessage";
import { nav, services, site } from "@/data/site";

const head = "font-label text-[13px] font-semibold uppercase text-white";
const item = "text-[16px] font-semibold text-umber transition-colors hover:text-white";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-[1] overflow-hidden bg-black pt-20 text-white sm:pt-28">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className={head}>(Contact)</p>
            <ul className="mt-4 space-y-1 text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold">
              <li><a href={site.phoneHref} className="text-umber transition-colors hover:text-white">{site.phone}</a></li>
              <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="text-umber transition-colors hover:text-white">WhatsApp the team</a></li>
              <li className="text-umber">{site.city}</li>
            </ul>
          </div>
          <div className="md:pl-6">
            <p className={head}>(Message us)</p>
            <p className="mt-4 text-[14px] text-sand">One line is enough. It opens in WhatsApp, ready to send.</p>
            <div className="mt-3 max-w-md"><FooterMessage /></div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div>
            <p className={head}>(Menu)</p>
            <ul className="mt-4 space-y-1">
              {nav.map((l) => <li key={l.href}><Link href={l.href} className={item}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className={head}>(Services)</p>
            <ul className="mt-4 space-y-1">
              {services.map((s) => <li key={s.id}><Link href={`/services#${s.id}`} className={item}>{s.category}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className={head}>(Company)</p>
            <ul className="mt-4 space-y-1 text-[16px] font-semibold text-umber">
              <li>{site.name}</li>
              <li>RC {site.rcNumber}</li>
              <li>{site.tagline}</li>
            </ul>
          </div>
          <div>
            <p className={head}>(Social media)</p>
            <ul className="mt-4 space-y-1">
              <li><a href={site.socials.tiktok} target="_blank" rel="noreferrer" className={item}>TikTok</a></li>
              <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className={item}>WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <p aria-hidden="true" className="mt-20 select-none whitespace-nowrap text-center text-[19.2vw] font-bold leading-[0.8] tracking-[-0.04em] min-[1440px]:text-[17.5rem]">
          OLAWALE<sup className="text-[0.32em] font-semibold">©</sup>
        </p>
        <div className="flex flex-col gap-2 py-6 text-[13px] font-semibold text-sand sm:flex-row sm:justify-between">
          <p>All rights reserved ©{year} <span className="text-white">{site.name.toUpperCase()}</span></p>
          <p>{site.tagline} · {site.city}</p>
        </div>
      </div>
    </footer>
  );
}
