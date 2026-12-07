import Link from "next/link";
import FooterMessage from "./FooterMessage";
import { LogoMark } from "./Logo";
import { nav, services, site } from "@/data/site";

const head = "font-label text-[12px] font-semibold uppercase tracking-[0.08em] text-sand";
const item = "text-[16px] font-medium text-white/75 transition-colors hover:text-accent";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-[1] overflow-hidden bg-coal text-white">
      <div className="wrap pt-20 sm:pt-28">
        {/* Call to action */}
        <div className="grid gap-12 border-b border-white/10 pb-16 lg:grid-cols-[1.3fr_1fr] lg:gap-20 sm:pb-20">
          <div>
            <p className={head}>(Start a project)</p>
            <h2 className="mt-5 max-w-[14ch] text-[clamp(2.4rem,5.4vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              Have a space in mind? Let&rsquo;s build it.
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className="btn">
                WhatsApp the team
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <a href={site.phoneHref} className="inline-flex items-center border border-white/25 px-5 py-3 font-label text-[14px] font-semibold transition-colors hover:border-white hover:bg-white hover:text-ink">
                Call {site.phone}
              </a>
            </div>
          </div>
          <div className="lg:pt-10">
            <p className={head}>(Quick message)</p>
            <p className="mt-4 text-[15px] text-ash">One line is enough. It opens in WhatsApp, ready to send.</p>
            <div className="mt-4 max-w-md"><FooterMessage /></div>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-10 py-16 sm:grid-cols-4">
          <div>
            <p className={head}>Pages</p>
            <ul className="mt-5 space-y-2">
              {nav.map((l) => <li key={l.href}><Link href={l.href} className={item}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className={head}>Services</p>
            <ul className="mt-5 space-y-2">
              {services.map((s) => <li key={s.id}><Link href={`/services#${s.id}`} className={item}>{s.category}</Link></li>)}
            </ul>
          </div>
          <div>
            <p className={head}>Contact</p>
            <ul className="mt-5 space-y-2 text-[16px] font-medium text-white/75">
              <li><a href={site.phoneHref} className={item}>{site.phone}</a></li>
              <li><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer" className={item}>WhatsApp</a></li>
              <li><a href={site.socials.tiktok} target="_blank" rel="noreferrer" className={item}>TikTok</a></li>
              <li>{site.city}</li>
            </ul>
          </div>
          <div>
            <p className={head}>Company</p>
            <ul className="mt-5 space-y-2 text-[16px] font-medium text-white/75">
              <li>{site.name}</li>
              <li>RC {site.rcNumber}</li>
              <li>{site.tagline}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Wordmark */}
      <div className="wrap" aria-hidden="true">
        <div className="flex items-end gap-[2vw] border-t border-white/10 pt-10">
          <LogoMark className="mb-[1.2vw] h-[7vw] w-auto shrink-0 min-[1440px]:h-[100px]" />
          <p className="select-none text-[clamp(3rem,9.6vw,8.6rem)] font-semibold leading-[0.86] tracking-[-0.045em]">
            Olawale<br /><span className="text-white/35">Decorations</span>
          </p>
        </div>
      </div>

      <div className="wrap">
        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 py-6 text-[13px] font-medium text-sand sm:flex-row sm:justify-between">
          <p>&copy; {year} {site.name} All rights reserved.</p>
          <p>{site.tagline} &middot; {site.city}</p>
        </div>
      </div>
    </footer>
  );
}
